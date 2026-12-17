import { useState } from 'react';
import { Check, CheckCircle2, Copy, Play, X } from 'lucide-react';
import { Course } from '../types/codeverse';

interface CourseModalProps {
  course: Course;
  completedModuleIds: string[];
  isEnrolled: boolean;
  onToggleModule: (courseId: string, moduleId: string) => void;
  onEnroll: (courseId: string) => void;
  onStartQuiz: (courseId: string) => void;
  onClose: () => void;
}

export function CourseModal({
  course,
  completedModuleIds,
  isEnrolled,
  onToggleModule,
  onEnroll,
  onStartQuiz,
  onClose,
}: CourseModalProps) {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeModule = course.modules[activeModuleIndex] ?? course.modules[0];
  const completedCount = course.modules.filter((m) => completedModuleIds.includes(m.id)).length;
  const progressPct = Math.round((completedCount / course.modules.length) * 100);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeModule.codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
    >
      <div className="w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl border border-slate-700/60 bg-[#070c1b] shadow-2xl flex flex-col">
        {/* Top bar */}
        <div className="px-6 py-5 border-b border-slate-800/80 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
              <span>{course.category}</span>
              <span aria-hidden="true">·</span>
              <span>{course.level}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{course.durationHours}h Total</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-cyan-300">{progressPct}% Completed</span>
            </div>
            <h2 id="course-modal-title" className="font-display text-2xl font-bold text-white truncate">
              {course.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close course workspace"
            className="w-10 h-10 rounded-lg border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Two-zone interactive learning layout */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left rail: Module curriculum */}
          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-800/80 p-6 space-y-5">
            <div>
              <p className="text-sm text-slate-300 leading-relaxed">{course.description}</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Course Outcomes
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {course.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Interactive Modules</span>
                <span className="tabular-nums">
                  {completedCount} / {course.modules.length} Done
                </span>
              </div>
              <div className="space-y-2">
                {course.modules.map((mod, idx) => {
                  const isSelected = idx === activeModuleIndex;
                  const isDone = completedModuleIds.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveModuleIndex(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-600/15 border-blue-500/50 text-white'
                          : 'bg-slate-900/50 border-slate-800/80 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">{mod.title}</span>
                        <span className="text-xs text-slate-400 tabular-nums shrink-0">
                          {isDone ? 'Completed' : mod.duration}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right stage: Active Lesson Code & Controls */}
          <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-6 bg-[#050915]">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-cyan-400 font-medium">
                    Active Lesson · {activeModule.duration}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white mt-0.5">
                    {activeModule.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleModule(course.id, activeModule.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    completedModuleIds.includes(activeModule.id)
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : 'bg-slate-800/90 border-slate-700 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  {completedModuleIds.includes(activeModule.id)
                    ? 'Lesson Completed'
                    : 'Mark Lesson Complete'}
                </button>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeModule.summary}
              </p>

              {/* Code Window */}
              <div className="rounded-xl border border-slate-800 bg-[#03060f] overflow-hidden">
                <div className="px-4 py-2.5 border-b border-slate-800/90 flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-400">{course.codeLang}</span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Snippet</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 text-xs sm:text-sm font-mono text-cyan-100 overflow-x-auto leading-relaxed">
                  <code>{activeModule.codeSnippet}</code>
                </pre>
              </div>

              {/* Key engineering insight */}
              <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/50">
                <p className="text-xs font-semibold text-blue-400 mb-1">Key Engineering Principle</p>
                <p className="text-sm text-slate-200">{activeModule.keyTakeaway}</p>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
              {!isEnrolled ? (
                <button
                  type="button"
                  onClick={() => onEnroll(course.id)}
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all cursor-pointer"
                >
                  Enroll in Track
                </button>
              ) : (
                <span className="text-sm text-emerald-400 font-medium">
                  Enrolled in your Learning Dashboard
                </span>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartQuiz(course.id);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-slate-100 border border-slate-700 hover:border-cyan-400/60 hover:bg-slate-800/70 transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 text-cyan-400" />
                <span>Take {course.shortName} Quiz</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
