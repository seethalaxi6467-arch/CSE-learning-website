import { useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, CheckCircle2, GraduationCap, Layers } from 'lucide-react';
import { COURSES, STUDY_MATERIALS } from '../data/codeverseData';
import { AppView, Course, QuizAttempt, StudentUser } from '../types/codeverse';

interface LearningDashboardProps {
  user: StudentUser | null;
  enrolledCourseIds: string[];
  completedModuleIds: string[];
  quizHistory: QuizAttempt[];
  bookmarkedMaterialIds: string[];
  onOpenCourse: (course: Course) => void;
  onNavigate: (view: AppView) => void;
  onOpenAuth: () => void;
}

const WEEKLY_DATA = [
  { day: 'Mon', hours: 2.2 },
  { day: 'Tue', hours: 3.1 },
  { day: 'Wed', hours: 1.8 },
  { day: 'Thu', hours: 3.8 },
  { day: 'Fri', hours: 2.9 },
  { day: 'Sat', hours: 4.4 },
  { day: 'Sun', hours: 3.5 },
];

export function LearningDashboard({
  user,
  enrolledCourseIds,
  completedModuleIds,
  quizHistory,
  bookmarkedMaterialIds,
  onOpenCourse,
  onNavigate,
  onOpenAuth,
}: LearningDashboardProps) {
  const [trackView, setTrackView] = useState<'enrolled' | 'all'>('enrolled');

  const totalModules = useMemo(
    () => COURSES.reduce((sum, c) => sum + c.modules.length, 0),
    []
  );
  const overallProgress = Math.round((completedModuleIds.length / Math.max(totalModules, 1)) * 100);

  const averageAccuracy = useMemo(() => {
    if (quizHistory.length === 0) return 0;
    const sum = quizHistory.reduce((acc, q) => acc + q.accuracyPercent, 0);
    return Math.round(sum / quizHistory.length);
  }, [quizHistory]);

  const displayedCourses = useMemo(() => {
    if (trackView === 'all') return COURSES;
    const enrolled = COURSES.filter((c) => enrolledCourseIds.includes(c.id));
    return enrolled.length > 0 ? enrolled : COURSES.slice(0, 3);
  }, [trackView, enrolledCourseIds]);

  const savedMaterials = useMemo(
    () => STUDY_MATERIALS.filter((m) => bookmarkedMaterialIds.includes(m.id)),
    [bookmarkedMaterialIds]
  );

  const totalWeeklyHours = WEEKLY_DATA.reduce((sum, d) => sum + d.hours, 0).toFixed(1);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-cyan-400">
            {user ? `${user.university} · ${user.focusTrack} Track` : 'Student Progress Workspace'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            {user ? `Welcome back, ${user.name}` : 'Engineering Learning Dashboard'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
            Track completed modules across all 9 CSE courses, monitor quiz accuracy, and resume your
            active technical tracks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {!user && (
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all cursor-pointer"
            >
              Sign In to Sync Profile
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold text-slate-100 border border-slate-700 hover:border-cyan-400/60 hover:bg-slate-800/70 transition-colors cursor-pointer"
          >
            Launch Quiz Lab
          </button>
        </div>
      </div>

      {/* 4-column KPI Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-panel rounded-2xl p-6 space-y-2">
          <p className="text-xs font-medium text-slate-400">Enrolled Tracks</p>
          <p className="font-display text-3xl font-bold text-white tabular-nums">
            {enrolledCourseIds.length} <span className="text-base font-normal text-slate-400">/ 9</span>
          </p>
          <p className="text-xs text-cyan-400">Active curriculum pathways</p>
        </div>

        <div className="glass-panel rounded-2xl p-6 space-y-2">
          <p className="text-xs font-medium text-slate-400">Modules Completed</p>
          <p className="font-display text-3xl font-bold text-white tabular-nums">
            {completedModuleIds.length}{' '}
            <span className="text-base font-normal text-slate-400">/ {totalModules}</span>
          </p>
          <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden mt-1">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 space-y-2">
          <p className="text-xs font-medium text-slate-400">Quiz Accuracy</p>
          <p className="font-display text-3xl font-bold text-white tabular-nums">
            {quizHistory.length > 0 ? `${averageAccuracy}%` : '—'}
          </p>
          <p className="text-xs text-slate-400 tabular-nums">
            Across {quizHistory.length} recorded attempt{quizHistory.length === 1 ? '' : 's'}
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6 space-y-2">
          <p className="text-xs font-medium text-slate-400">Weekly Focus</p>
          <p className="font-display text-3xl font-bold text-white tabular-nums">
            {totalWeeklyHours}h
          </p>
          <p className="text-xs text-violet-400">7-day coding & lab cadence</p>
        </div>
      </div>

      {/* Main Split: Active Course Progress + Weekly Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Course Progress Matrix */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-cyan-400" />
              <h2 className="font-display text-xl font-semibold text-white">Course Progress</h2>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900/90 border border-slate-800">
              <button
                type="button"
                onClick={() => setTrackView('enrolled')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  trackView === 'enrolled'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Enrolled ({enrolledCourseIds.length})
              </button>
              <button
                type="button"
                onClick={() => setTrackView('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  trackView === 'all' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                All 9 Courses
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {displayedCourses.map((course) => {
              const done = course.modules.filter((m) => completedModuleIds.includes(m.id)).length;
              const pct = Math.round((done / course.modules.length) * 100);
              return (
                <div
                  key={course.id}
                  className="p-4 rounded-xl border border-slate-800/90 bg-slate-900/45 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-semibold text-white truncate">
                        {course.title}
                      </span>
                      <span className="font-mono text-xs text-cyan-300 tabular-nums shrink-0">
                        {pct}% ({done}/{course.modules.length})
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: course.accentHex,
                        }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenCourse(course)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white border border-slate-700 hover:border-cyan-400/60 hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
                  >
                    <span>Resume</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Weekly Study Chart + Saved Materials + Quiz Log */}
        <div className="lg:col-span-5 space-y-6">
          {/* Weekly Study Chart */}
          <div className="glass-panel rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-violet-400" />
                <h2 className="font-display text-lg font-semibold text-white">Weekly Study Cadence</h2>
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {totalWeeklyHours} hrs total
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 items-end h-36 pt-4">
              {WEEKLY_DATA.map((item) => {
                const heightPct = Math.round((item.hours / 5) * 100);
                return (
                  <div key={item.day} className="flex flex-col items-center gap-2 h-full justify-end">
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      {item.hours}h
                    </span>
                    <div className="w-full max-w-[32px] flex-1 flex items-end">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-blue-600 via-violet-500 to-cyan-400"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-400">{item.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bookmarked Study Materials */}
          <div className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-cyan-400" />
                <h3 className="font-display text-lg font-semibold text-white">Saved Guides</h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('materials')}
                className="text-xs font-medium text-cyan-400 hover:text-cyan-300 cursor-pointer"
              >
                Browse Library
              </button>
            </div>

            {savedMaterials.length === 0 ? (
              <p className="text-sm text-slate-400">
                Bookmark study materials in the Reference Library for fast access before exams.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {savedMaterials.map((mat) => (
                  <li
                    key={mat.id}
                    className="p-3 rounded-xl border border-slate-800/80 bg-slate-900/45 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-100 truncate">{mat.title}</p>
                      <p className="text-xs text-slate-400">{mat.courseName}</p>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
