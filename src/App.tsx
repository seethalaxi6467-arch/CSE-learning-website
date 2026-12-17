import { useEffect, useMemo, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Cpu,
  Layers,
  Play,
  Search,
  Terminal,
} from 'lucide-react';
import {
  AI_LAB_IMAGE,
  COURSES,
  STUDENT_PROJECTS,
  TESTIMONIALS,
  WEB_ARCH_IMAGE,
} from './data/codeverseData';
import {
  AppView,
  Course,
  CourseCategory,
  QuizAttempt,
  StudentProject,
  StudentUser,
} from './types/codeverse';
import { Navbar } from './components/Navbar';
import { HeroCanvas3D } from './components/HeroCanvas3D';
import { CourseModal } from './components/CourseModal';
import { QuizLab } from './components/QuizLab';
import { StudyMaterials } from './components/StudyMaterials';
import { LearningDashboard } from './components/LearningDashboard';
import { ProjectModal } from './components/ProjectModal';
import { AuthModal } from './components/AuthModal';

const STORAGE_KEYS = {
  user: 'codeverse_user_v1',
  enrolled: 'codeverse_enrolled_v1',
  modules: 'codeverse_modules_v1',
  quizzes: 'codeverse_quizzes_v1',
  bookmarks: 'codeverse_bookmarks_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const AI_STAGES = [
  {
    id: 'tensor',
    label: '01. Tensor Architecture & Autograd',
    courseId: 'machine-learning',
    summary:
      'Build computational graphs from raw NumPy and PyTorch tensors. Understand reverse-mode differentiation and Jacobians without hiding behind high-level abstractions.',
    formula: '∇L(W) = (∂L / ∂ŷ) · (∂ŷ / ∂W)',
  },
  {
    id: 'attention',
    label: '02. Transformer Self-Attention',
    courseId: 'machine-learning',
    summary:
      'Implement multi-head Query-Key-Value projections, causal masking, and rotary positional encodings powering modern foundation models.',
    formula: 'Attn(Q, K, V) = softmax(QKᵀ / √d_k)V',
  },
  {
    id: 'agents',
    label: '03. Heuristic Search & AI Agents',
    courseId: 'artificial-intelligence',
    summary:
      'Bridge classical A* optimal graph search and Bayesian reasoning with deterministic tool-use loops and vector retrieval pipelines.',
    formula: 'f(n) = g(n) + h(n) · admissible bound',
  },
];

const WEB_STACK_TABS = [
  {
    id: 'html-css',
    label: 'HTML & CSS',
    headline: 'Intrinsic Grid & Fluid Design Systems',
    summary:
      'Compose accessible semantic landmarks, container queries, and 60fps GPU-composited transitions without layout thrashing.',
    code: `.architecture-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));\n  gap: 1.5rem;\n}\n\n.panel-surface {\n  transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);\n}`,
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    headline: 'Event Loop, Closures & Async Control',
    summary:
      'Master microtask scheduling, AbortController cancellation, and memory-safe functional composition inside the V8 runtime.',
    code: `async function searchTracks(query, signal) {\n  const response = await fetch(\`/api/tracks?q=\${encodeURIComponent(query)}\`, {\n    signal,\n  });\n  if (!response.ok) throw new Error('Track query failed');\n  return response.json();\n}`,
  },
  {
    id: 'react',
    label: 'React',
    headline: 'Concurrent UI & Custom Persistence Hooks',
    summary:
      'Design clean single-source-of-truth components using derived render state, deferred queries, and isolated WebGL lifecycle refs.',
    code: `export function TrackSearch({ courses }: { courses: Course[] }) {\n  const [query, setQuery] = useState('');\n  const deferred = useDeferredValue(query);\n  const matches = courses.filter((c) =>\n    c.title.toLowerCase().includes(deferred.toLowerCase())\n  );\n  return <CourseGrid items={matches} />;\n}`,
  },
];

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | CourseCategory>('All');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(null);
  const [quizTrackId, setQuizTrackId] = useState<string>('all');
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Interactive homepage section controls
  const [activeAiStage, setActiveAiStage] = useState(0);
  const [activeWebTab, setActiveWebTab] = useState(0);
  const [previewTab, setPreviewTab] = useState<'momentum' | 'mastery' | 'modules'>('momentum');

  // Persisted student state
  const [user, setUser] = useState<StudentUser | null>(() => readStorage(STORAGE_KEYS.user, null));
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.enrolled, ['c-programming', 'react', 'machine-learning'])
  );
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.modules, ['c-1', 'react-1', 'ml-1'])
  );
  const [quizHistory, setQuizHistory] = useState<QuizAttempt[]>(() =>
    readStorage(STORAGE_KEYS.quizzes, [])
  );
  const [bookmarkedMaterialIds, setBookmarkedMaterialIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.bookmarks, ['mat-dsa-complexity', 'mat-transformer-math'])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } catch {
      // ignore storage quota errors
    }
  }, [user]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.enrolled, JSON.stringify(enrolledCourseIds));
    } catch {
      // ignore
    }
  }, [enrolledCourseIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.modules, JSON.stringify(completedModuleIds));
    } catch {
      // ignore
    }
  }, [completedModuleIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.quizzes, JSON.stringify(quizHistory));
    } catch {
      // ignore
    }
  }, [quizHistory]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarkedMaterialIds));
    } catch {
      // ignore
    }
  }, [bookmarkedMaterialIds]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesCat = categoryFilter === 'All' || course.category === categoryFilter;
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.outcomes.some((o) => o.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, categoryFilter]);

  const handleToggleModule = (courseId: string, moduleId: string) => {
    setEnrolledCourseIds((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
    setCompletedModuleIds((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const handleEnrollCourse = (courseId: string) => {
    setEnrolledCourseIds((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
  };

  const handleLaunchCourseQuiz = (courseId: string) => {
    setQuizTrackId(courseId);
    setActiveView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordQuizAttempt = (attempt: QuizAttempt) => {
    setQuizHistory((prev) => [attempt, ...prev]);
  };

  const handleToggleBookmark = (materialId: string) => {
    setBookmarkedMaterialIds((prev) =>
      prev.includes(materialId) ? prev.filter((id) => id !== materialId) : [...prev, materialId]
    );
  };

  const openCourseById = (courseId: string) => {
    const found = COURSES.find((c) => c.id === courseId);
    if (found) setSelectedCourse(found);
  };

  const renderCoursesCatalog = (isDedicatedPage: boolean) => (
    <section
      id="courses-catalog"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-400 mb-2">Core Curriculum</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-balance">
            {isDedicatedPage
              ? 'All 9 CSE Engineering Tracks'
              : 'Featured Programming & AI Courses'}
          </h2>
          <p className="text-slate-300 mt-3 text-base leading-relaxed">
            Structured from bare-metal C pointers to React interfaces and Transformer neural
            architectures. Search any track to inspect modules and source code.
          </p>
        </div>

        {/* Live Search Input */}
        <div className="relative w-full lg:w-80 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search C++, Python, React, AI..."
            aria-label="Search courses"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 bg-[#070d1f] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
          />
        </div>
      </div>

      {/* Interactive Category Segmented Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-slate-800 bg-[#070c1b]">
          {(['All', 'Systems', 'Web Engineering', 'AI & Data'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-400 tabular-nums">
          Showing {filteredCourses.length} of {COURSES.length} tracks
        </span>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center space-y-4">
          <p className="text-slate-200 font-medium">
            No courses matched "{searchQuery}" in {categoryFilter}.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategoryFilter('All');
            }}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 cursor-pointer"
          >
            Show All 9 Courses
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const doneCount = course.modules.filter((m) =>
              completedModuleIds.includes(m.id)
            ).length;
            const progressPct = Math.round((doneCount / course.modules.length) * 100);
            const isEnrolled = enrolledCourseIds.includes(course.id);

            return (
              <article
                key={course.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  {/* Unboxed quiet metadata line */}
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                    <span>
                      {course.category} · {course.level}
                    </span>
                    <span className="tabular-nums font-mono text-slate-300">
                      {course.moduleCount} modules · {course.durationHours}h
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{course.title}</h3>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  {/* Clean code preview surface */}
                  <pre className="p-3.5 rounded-xl border border-slate-800/90 bg-[#03060f] font-mono text-[11px] text-cyan-200/90 overflow-x-auto leading-relaxed">
                    <code>{course.previewCode}</code>
                  </pre>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-800/70">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      {isEnrolled ? 'Enrolled' : 'Curriculum Ready'}
                    </span>
                    <span className="font-mono text-cyan-300 tabular-nums">
                      {progressPct}% complete
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${progressPct}%`,
                        backgroundColor: course.accentHex,
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedCourse(course)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600/90 to-violet-600/90 hover:from-blue-500 hover:to-violet-500 transition-all cursor-pointer"
                    >
                      <span>Open Syllabus</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleLaunchCourseQuiz(course.id)}
                      className="px-3.5 py-2.5 rounded-lg text-xs font-semibold text-slate-200 border border-slate-700 hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer"
                    >
                      Quiz
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#040711] text-slate-100 bg-tech-grid">
        <Navbar
          activeView={activeView}
          onNavigate={setActiveView}
          user={user}
          onOpenAuth={() => setAuthModalOpen(true)}
        />

        <main className="flex-1">
          {activeView === 'courses' && renderCoursesCatalog(true)}

          {activeView === 'quiz' && (
            <QuizLab
              initialCourseId={quizTrackId}
              quizHistory={quizHistory}
              onRecordAttempt={handleRecordQuizAttempt}
            />
          )}

          {activeView === 'materials' && (
            <StudyMaterials
              bookmarkedIds={bookmarkedMaterialIds}
              onToggleBookmark={handleToggleBookmark}
            />
          )}

          {activeView === 'dashboard' && (
            <LearningDashboard
              user={user}
              enrolledCourseIds={enrolledCourseIds}
              completedModuleIds={completedModuleIds}
              quizHistory={quizHistory}
              bookmarkedMaterialIds={bookmarkedMaterialIds}
              onOpenCourse={(course) => setSelectedCourse(course)}
              onNavigate={setActiveView}
              onOpenAuth={() => setAuthModalOpen(true)}
            />
          )}

          {activeView === 'home' && (
            <>
              {/* 1. Cinematic Hero Section */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 space-y-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                  {/* Left Focal Copy */}
                  <div className="lg:col-span-6 space-y-7">
                    <p className="text-sm font-medium text-cyan-400">
                      CODEVERSE – Future of Technology · Computer Science & Engineering
                    </p>

                    <h1
                      className="font-display font-bold tracking-tight text-white text-balance leading-[1.08]"
                      style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.85rem)' }}
                    >
                      Learn. Code. Innovate.{' '}
                      <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                        Transform the Future.
                      </span>
                    </h1>

                    <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                      An interactive engineering platform built for CSE students. Master bare-metal
                      C and C++, scalable Java and React systems, and foundational Artificial
                      Intelligence with hands-on code labs and architectural diagnostics.
                    </p>

                    {/* Animated CTA Buttons */}
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <motion.button
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          const el = document.getElementById('courses-catalog');
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-blue-950/60 transition-all cursor-pointer whitespace-nowrap"
                      >
                        <span>Explore 9 CSE Courses</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setQuizTrackId('all');
                          setActiveView('quiz');
                        }}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-100 border border-slate-700/80 bg-slate-900/60 hover:border-cyan-400/60 hover:bg-slate-800/80 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Play className="w-4 h-4 text-cyan-400" />
                        <span>Launch Quiz Lab</span>
                      </motion.button>
                    </div>
                  </div>

                  {/* Right Interactive 3D Neural Core */}
                  <div className="lg:col-span-6">
                    <HeroCanvas3D />
                  </div>
                </div>

                {/* Full-width 4-Column KPI Strip below Hero Split */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-4 border-t border-slate-800/80">
                  <div className="p-4 sm:p-5 rounded-xl border border-slate-800/70 bg-[#060b19]/70">
                    <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      9 Tracks
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Systems, Web, and AI/ML curricula
                    </p>
                  </div>
                  <div className="p-4 sm:p-5 rounded-xl border border-slate-800/70 bg-[#060b19]/70">
                    <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      115 Modules
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Annotated source code & memory labs
                    </p>
                  </div>
                  <div className="p-4 sm:p-5 rounded-xl border border-slate-800/70 bg-[#060b19]/70">
                    <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      100% Interactive
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Timed diagnostics & Markdown guides
                    </p>
                  </div>
                  <div className="p-4 sm:p-5 rounded-xl border border-slate-800/70 bg-[#060b19]/70">
                    <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      18,400+
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      CSE students building portfolio projects
                    </p>
                  </div>
                </div>
              </section>

              {/* 2. Featured Programming Courses (with live search & filters) */}
              {renderCoursesCatalog(false)}

              {/* 3. AI and Machine Learning Spotlight */}
              <motion.section
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
              >
                <div className="glass-panel rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                  <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 min-h-[280px]">
                    <img
                      src={AI_LAB_IMAGE}
                      alt="Multi-layered artificial intelligence neural tensor architecture"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#040711]/90 via-[#040711]/25 to-transparent"
                    />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs text-cyan-300 font-medium">
                          Artificial Intelligence & Machine Learning
                        </p>
                        <p className="font-display text-lg font-semibold text-white mt-0.5">
                          From Heuristic Search to Transformer Weights
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs font-medium text-violet-400">
                        <Cpu className="w-4 h-4" />
                        <span>AI & Machine Learning Track</span>
                      </div>
                      <h2 className="font-display text-3xl font-bold text-white text-balance">
                        Engineer Intelligence From First Principles
                      </h2>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        Inspect every layer of modern machine learning—from gradient backpropagation
                        to multi-head self-attention and autonomous A* search agents.
                      </p>
                    </div>

                    {/* Interactive Stage Selector */}
                    <div className="space-y-3">
                      {AI_STAGES.map((stage, idx) => {
                        const isActive = idx === activeAiStage;
                        return (
                          <button
                            key={stage.id}
                            type="button"
                            onClick={() => setActiveAiStage(idx)}
                            className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                              isActive
                                ? 'border-violet-500/60 bg-violet-600/15'
                                : 'border-slate-800/90 bg-slate-900/40 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-sm sm:text-base font-semibold text-white">
                                {stage.label}
                              </span>
                              <span className="font-mono text-xs text-cyan-300 hidden sm:inline">
                                {stage.formula}
                              </span>
                            </div>
                            {isActive && (
                              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                                {stage.summary}
                              </p>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => openCourseById(AI_STAGES[activeAiStage].courseId)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 transition-all cursor-pointer"
                      >
                        <span>Open AI / ML Syllabus</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLaunchCourseQuiz('machine-learning')}
                        className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-200 border border-slate-700 hover:border-cyan-400/50 transition-colors cursor-pointer"
                      >
                        Attempt ML Diagnostic
                      </button>
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* 4. Web Development Section */}
              <motion.section
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs font-medium text-cyan-400">
                        <Terminal className="w-4 h-4" />
                        <span>Web Engineering Architecture</span>
                      </div>
                      <h2 className="font-display text-3xl font-bold text-white text-balance">
                        Modern Frontend Systems Without Abstraction Gaps
                      </h2>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        Switch between HTML & CSS layout mechanics, V8 JavaScript async pipelines,
                        and React 19 concurrent architectures.
                      </p>
                    </div>

                    {/* Interactive Web Stack Switcher */}
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-slate-800 bg-[#070c1b]">
                        {WEB_STACK_TABS.map((tab, idx) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveWebTab(idx)}
                            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              activeWebTab === idx
                                ? 'bg-cyan-600 text-white'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      <div className="glass-panel rounded-2xl p-5 space-y-3">
                        <h3 className="font-display text-lg font-semibold text-white">
                          {WEB_STACK_TABS[activeWebTab].headline}
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {WEB_STACK_TABS[activeWebTab].summary}
                        </p>
                        <pre className="p-4 rounded-xl border border-slate-800 bg-[#03060f] font-mono text-xs text-cyan-100 overflow-x-auto leading-relaxed">
                          <code>{WEB_STACK_TABS[activeWebTab].code}</code>
                        </pre>
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => openCourseById(WEB_STACK_TABS[activeWebTab].id)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                          >
                            <span>Inspect {WEB_STACK_TABS[activeWebTab].label} Course</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 min-h-[300px]">
                    <img
                      src={WEB_ARCH_IMAGE}
                      alt="Isometric glassmorphism web engineering workspace"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#040711]/90 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-xs text-cyan-300 font-medium">
                        HTML & CSS · JavaScript · React 19
                      </p>
                      <p className="font-display text-xl font-semibold text-white mt-1">
                        Production UI Engineering & Runtime Mastery
                      </p>
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* 5. Interactive Learning Dashboard Preview */}
              <motion.section
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
              >
                <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-8">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-2 text-xs font-medium text-cyan-400 mb-2">
                        <Layers className="w-4 h-4" />
                        <span>Live Telemetry Workspace</span>
                      </div>
                      <h2 className="font-display text-3xl font-bold text-white">
                        Interactive Learning Dashboard Preview
                      </h2>
                      <p className="text-sm sm:text-base text-slate-300 mt-2">
                        Every lesson you complete and every quiz diagnostic you finish updates your
                        personal engineering mastery profile in real time.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveView('dashboard');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all shrink-0 cursor-pointer"
                    >
                      <span>Open Full Dashboard</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Interactive Preview Tab Controls */}
                  <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl border border-slate-800 bg-[#050916] w-fit">
                    {(
                      [
                        { id: 'momentum', label: 'Weekly Momentum' },
                        { id: 'mastery', label: 'Skill Mastery' },
                        { id: 'modules', label: 'Active Modules' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPreviewTab(tab.id)}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          previewTab === tab.id
                            ? 'bg-blue-600 text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {previewTab === 'momentum' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/50 space-y-2">
                        <p className="text-xs text-slate-400">Enrolled Engineering Tracks</p>
                        <p className="font-display text-3xl font-bold text-white tabular-nums">
                          {enrolledCourseIds.length} Active
                        </p>
                        <p className="text-xs text-cyan-400">Persisted across your sessions</p>
                      </div>
                      <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/50 space-y-2">
                        <p className="text-xs text-slate-400">Lessons Completed</p>
                        <p className="font-display text-3xl font-bold text-white tabular-nums">
                          {completedModuleIds.length} Modules
                        </p>
                        <p className="text-xs text-violet-400">
                          Click any course syllabus to advance
                        </p>
                      </div>
                      <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/50 space-y-2">
                        <p className="text-xs text-slate-400">Bookmarked Study Guides</p>
                        <p className="font-display text-3xl font-bold text-white tabular-nums">
                          {bookmarkedMaterialIds.length} Saved
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveView('materials');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="text-xs text-cyan-400 hover:text-cyan-300 font-medium cursor-pointer"
                        >
                          Open Study Materials →
                        </button>
                      </div>
                    </div>
                  )}

                  {previewTab === 'mastery' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {COURSES.slice(0, 6).map((course) => {
                        const done = course.modules.filter((m) =>
                          completedModuleIds.includes(m.id)
                        ).length;
                        const pct = Math.round((done / course.modules.length) * 100);
                        return (
                          <div
                            key={course.id}
                            className="p-4 rounded-xl border border-slate-800 bg-slate-900/45 space-y-2"
                          >
                            <div className="flex items-center justify-between text-sm">
                              <span className="font-semibold text-white">{course.title}</span>
                              <span className="font-mono text-xs text-cyan-300 tabular-nums">
                                {pct}%
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{ width: `${pct}%`, backgroundColor: course.accentHex }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {previewTab === 'modules' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {COURSES.filter((c) => enrolledCourseIds.includes(c.id))
                        .slice(0, 3)
                        .map((course) => (
                          <div
                            key={course.id}
                            className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 flex flex-col justify-between gap-4"
                          >
                            <div>
                              <p className="text-xs text-slate-400">
                                {course.category} · {course.level}
                              </p>
                              <h3 className="font-display text-lg font-semibold text-white mt-1">
                                {course.title}
                              </h3>
                              <p className="text-xs text-slate-300 mt-1">
                                Next: {course.modules[0].title}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setSelectedCourse(course)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Resume Module</span>
                            </button>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </motion.section>

              {/* 6. Student Project Showcase */}
              <motion.section
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="max-w-2xl">
                    <p className="text-sm font-medium text-cyan-400 mb-2">Student Engineering Lab</p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-balance">
                      Capstone Projects Built on Codeverse
                    </h2>
                    <p className="text-slate-300 mt-3 text-base">
                      Explore production hardware, compiler, and neural control prototypes engineered
                      by senior CSE cohorts.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {STUDENT_PROJECTS.map((project) => (
                    <article
                      key={project.id}
                      className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#050915] via-transparent to-transparent"
                          />
                        </div>

                        <div className="p-6 space-y-3">
                          <p className="text-xs text-slate-400">
                            {project.studentName} · {project.track}
                          </p>
                          <h3 className="font-display text-xl font-bold text-white leading-snug">
                            {project.title}
                          </h3>
                          <p className="text-sm text-slate-300 leading-relaxed">{project.summary}</p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-3 border-t border-slate-800/80 space-y-4">
                        <p className="font-mono text-xs text-cyan-300 tabular-nums">
                          {project.impactMetric}
                        </p>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs text-slate-400 truncate">
                            {project.techStack.join(' · ')}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-slate-800 hover:bg-blue-600 transition-colors shrink-0 cursor-pointer"
                          >
                            <Code2 className="w-3.5 h-3.5" />
                            <span>Inspect</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.section>

              {/* 7. Attributable Student Testimonials */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-cyan-400 mb-2">Verified Outcomes</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                    Engineers Who Built Their Edge Here
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TESTIMONIALS.map((item) => (
                    <blockquote
                      key={item.id}
                      className="glass-panel rounded-2xl p-6 flex flex-col justify-between gap-6"
                    >
                      <div className="space-y-4">
                        <p className="text-xs font-semibold text-cyan-400">{item.outcome}</p>
                        <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                          “{item.quote}”
                        </p>
                      </div>
                      <footer className="pt-4 border-t border-slate-800/80">
                        <p className="font-display text-sm font-semibold text-white">{item.name}</p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {item.role} · {item.organization}
                        </p>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </section>
            </>
          )}
        </main>

        {/* Premium Footer */}
        <footer className="border-t border-slate-800/80 bg-[#03060f]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-3">
              <span className="font-display text-xl font-bold tracking-tight text-white block">
                CODEVERSE
              </span>
              <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                Future of Technology. An engineering education platform spanning low-level systems,
                modern web architecture, and applied artificial intelligence.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Platform
              </p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('courses');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    All 9 CSE Courses
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('quiz');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Interactive Quiz Lab
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('materials');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Study Materials
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('dashboard');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Learning Dashboard
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Quick Course Jump
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-400">
                {COURSES.map((course) => (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    {course.shortName}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
              <span>© 2026 CODEVERSE – Future of Technology. All rights reserved.</span>
              <span>Built for Computer Science & Engineering cohorts.</span>
            </div>
          </div>
        </footer>

        {/* Interactive Modals */}
        {selectedCourse && (
          <CourseModal
            course={selectedCourse}
            completedModuleIds={completedModuleIds}
            isEnrolled={enrolledCourseIds.includes(selectedCourse.id)}
            onToggleModule={handleToggleModule}
            onEnroll={handleEnrollCourse}
            onStartQuiz={handleLaunchCourseQuiz}
            onClose={() => setSelectedCourse(null)}
          />
        )}

        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}

        {authModalOpen && (
          <AuthModal
            currentUser={user}
            onAuthenticate={setUser}
            onSignOut={() => setUser(null)}
            onClose={() => setAuthModalOpen(false)}
          />
        )}
      </div>
    </MotionConfig>
  );
}
