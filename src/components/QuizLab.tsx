import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Timer, XCircle } from 'lucide-react';
import { COURSES, QUIZ_QUESTIONS } from '../data/codeverseData';
import { QuizAttempt } from '../types/codeverse';

interface QuizLabProps {
  initialCourseId?: string;
  quizHistory: QuizAttempt[];
  onRecordAttempt: (attempt: QuizAttempt) => void;
}

export function QuizLab({ initialCourseId = 'all', quizHistory, onRecordAttempt }: QuizLabProps) {
  const [selectedTrack, setSelectedTrack] = useState<string>(initialCourseId);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    setSelectedTrack(initialCourseId);
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setCorrectCount(0);
    setFinished(false);
    setElapsedSeconds(0);
  }, [initialCourseId]);

  const activeQuestions = useMemo(() => {
    if (selectedTrack === 'all') return QUIZ_QUESTIONS;
    const filtered = QUIZ_QUESTIONS.filter((q) => q.courseId === selectedTrack);
    return filtered.length > 0 ? filtered : QUIZ_QUESTIONS;
  }, [selectedTrack]);

  useEffect(() => {
    if (finished) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finished, selectedTrack]);

  const currentQuestion = activeQuestions[currentIdx];

  const handleTrackChange = (trackId: string) => {
    setSelectedTrack(trackId);
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setCorrectCount(0);
    setFinished(false);
    setElapsedSeconds(0);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null || isSubmitted) return;
    setIsSubmitted(true);
    if (selectedOption === currentQuestion.correctIndex) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < activeQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      const finalScore = correctCount;
      const total = activeQuestions.length;
      const trackLabel =
        selectedTrack === 'all'
          ? 'Full CSE Diagnostic'
          : COURSES.find((c) => c.id === selectedTrack)?.title ?? 'CSE Track';

      onRecordAttempt({
        id: `attempt-${Date.now()}`,
        courseId: selectedTrack,
        courseName: trackLabel,
        score: finalScore,
        total,
        accuracyPercent: Math.round((finalScore / total) * 100),
        completedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
      });
      setFinished(true);
    }
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-400 mb-2">Interactive Assessment Engine</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white text-balance">
            CSE Technical Quiz Lab
          </h1>
          <p className="text-slate-300 mt-3 text-base leading-relaxed">
            Test memory models, async execution, React rendering, and transformer mathematics with
            instant architectural explanations.
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm text-slate-300 tabular-nums">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/70">
            <Timer className="w-4 h-4 text-cyan-400" />
            <span>Elapsed: {formatTimer(elapsedSeconds)}</span>
          </div>
          <div className="px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/70">
            <span>
              Score: {correctCount} / {activeQuestions.length}
            </span>
          </div>
        </div>
      </div>

      {/* Track Filter Buttons */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl border border-slate-800/90 bg-[#070c1b]">
        <button
          type="button"
          onClick={() => handleTrackChange('all')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedTrack === 'all'
              ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
          }`}
        >
          All 9 Tracks
        </button>
        {COURSES.map((course) => (
          <button
            key={course.id}
            type="button"
            onClick={() => handleTrackChange(course.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedTrack === course.id
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
            }`}
          >
            {course.shortName}
          </button>
        ))}
      </div>

      {/* Main Quiz Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 glass-panel rounded-2xl p-6 sm:p-8">
          {finished ? (
            <div className="py-8 text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-cyan-400" />
              </div>
              <div>
                <p className="text-sm text-cyan-400 font-medium">Assessment Complete</p>
                <h2 className="font-display text-3xl font-bold text-white mt-1 tabular-nums">
                  {correctCount} of {activeQuestions.length} Correct (
                  {Math.round((correctCount / activeQuestions.length) * 100)}%)
                </h2>
                <p className="text-slate-400 text-sm mt-2 tabular-nums">
                  Time taken: {formatTimer(elapsedSeconds)} · Saved to your Learning Dashboard
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => handleTrackChange(selectedTrack)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake Assessment</span>
                </button>
                {selectedTrack !== 'all' && (
                  <button
                    type="button"
                    onClick={() => handleTrackChange('all')}
                    className="px-5 py-2.5 rounded-lg text-sm font-semibold text-slate-200 border border-slate-700 hover:bg-slate-800/70 transition-colors cursor-pointer"
                  >
                    Try Full 9-Course Challenge
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Question Meta */}
              <div className="flex items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="text-cyan-400 font-semibold">{currentQuestion.courseName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.difficulty}</span>
                </div>
                <span className="text-xs text-slate-400 tabular-nums">
                  Question {currentIdx + 1} of {activeQuestions.length}
                </span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                {currentQuestion.prompt}
              </h2>

              {currentQuestion.codeBlock && (
                <pre className="p-4 rounded-xl border border-slate-800 bg-[#03060f] font-mono text-xs sm:text-sm text-cyan-100 overflow-x-auto leading-relaxed">
                  <code>{currentQuestion.codeBlock}</code>
                </pre>
              )}

              {/* Answer Options */}
              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;

                  let styleClass =
                    'border-slate-800 bg-slate-900/50 text-slate-200 hover:border-slate-600';
                  if (isSubmitted) {
                    if (isCorrect) {
                      styleClass = 'border-emerald-500/70 bg-emerald-500/15 text-emerald-100';
                    } else if (isSelected && !isCorrect) {
                      styleClass = 'border-rose-500/70 bg-rose-500/15 text-rose-100';
                    } else {
                      styleClass = 'border-slate-800/60 bg-slate-900/30 text-slate-400';
                    }
                  } else if (isSelected) {
                    styleClass = 'border-blue-500 bg-blue-600/20 text-white';
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isSubmitted}
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-4 cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs text-slate-400 mt-0.5 shrink-0">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="text-sm sm:text-base">{option}</span>
                      </div>

                      {isSubmitted && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      )}
                      {isSubmitted && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation after check */}
              {isSubmitted && (
                <div className="p-4 rounded-xl border border-slate-700/70 bg-slate-900/80 space-y-1">
                  <p className="text-xs font-semibold text-cyan-400">
                    {selectedOption === currentQuestion.correctIndex
                      ? 'Verified Correct'
                      : 'Architectural Breakdown'}
                  </p>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              {/* Action Controls */}
              <div className="pt-2 flex items-center justify-between gap-4">
                <div className="h-1.5 flex-1 max-w-xs rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300"
                    style={{
                      width: `${((currentIdx + (isSubmitted ? 1 : 0)) / activeQuestions.length) * 100}%`,
                    }}
                  />
                </div>

                {!isSubmitted ? (
                  <button
                    type="button"
                    disabled={selectedOption === null}
                    onClick={handleCheckAnswer}
                    className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    Verify Answer
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 transition-all cursor-pointer"
                  >
                    <span>
                      {currentIdx + 1 < activeQuestions.length ? 'Next Question' : 'Finish Quiz'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Recent Quiz History */}
        <aside className="lg:col-span-4 glass-panel rounded-2xl p-6 space-y-5">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">Recent Attempts</h3>
            <p className="text-xs text-slate-400 mt-1">
              Completed quizzes are automatically logged to your student profile.
            </p>
          </div>

          {quizHistory.length === 0 ? (
            <div className="p-5 rounded-xl border border-slate-800/80 bg-slate-900/40 text-sm text-slate-400">
              Complete any track diagnostic to record your first accuracy benchmark.
            </div>
          ) : (
            <div className="space-y-3">
              {quizHistory.slice(0, 5).map((attempt) => (
                <div
                  key={attempt.id}
                  className="p-3.5 rounded-xl border border-slate-800/80 bg-slate-900/50 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-100 truncate">
                      {attempt.courseName}
                    </p>
                    <p className="text-xs text-slate-400 tabular-nums mt-0.5">
                      {attempt.completedAt} · {attempt.score}/{attempt.total} correct
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-cyan-300 tabular-nums shrink-0">
                    {attempt.accuracyPercent}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
