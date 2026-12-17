import { CheckCircle2, Code2, X } from 'lucide-react';
import { StudentProject } from '../types/codeverse';

interface ProjectModalProps {
  project: StudentProject;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
    >
      <div className="w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-slate-700/60 bg-[#070c1b] shadow-2xl flex flex-col">
        <div className="px-6 py-5 border-b border-slate-800 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-cyan-400">
              {project.studentName} · {project.university}
            </p>
            <h2 id="project-modal-title" className="font-display text-2xl font-bold text-white mt-1">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project architecture"
            className="w-10 h-10 rounded-lg border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-6 rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
              <img
                src={project.imageUrl}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full min-h-[220px] object-cover"
              />
            </div>

            <div className="md:col-span-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <p className="text-xs text-slate-400">{project.techStack.join(' · ')}</p>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {project.summary}
                </p>
                <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/60">
                  <p className="text-xs text-slate-400">Measured Benchmark</p>
                  <p className="font-mono text-sm font-semibold text-cyan-300 mt-1 tabular-nums">
                    {project.impactMetric}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-800/80">
            <h3 className="font-display text-lg font-semibold text-white">System Architecture</h3>
            <ul className="space-y-2.5">
              {project.architectureNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Code2 className="w-4 h-4 text-blue-400" />
              <span className="font-mono">{project.repositorySlug}</span>
            </div>
            <pre className="p-4 rounded-xl border border-slate-800 bg-[#03060f] font-mono text-xs sm:text-sm text-cyan-100 overflow-x-auto leading-relaxed">
              <code>{project.sampleCode}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
