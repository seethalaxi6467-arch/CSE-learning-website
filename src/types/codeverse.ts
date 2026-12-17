export type AppView = 'home' | 'courses' | 'quiz' | 'materials' | 'dashboard';

export type CourseCategory = 'Systems' | 'Web Engineering' | 'AI & Data';

export interface CourseModule {
  id: string;
  title: string;
  duration: string;
  summary: string;
  codeSnippet: string;
  keyTakeaway: string;
}

export interface Course {
  id: string;
  title: string;
  shortName: string;
  category: CourseCategory;
  level: 'Foundation' | 'Intermediate' | 'Advanced';
  durationHours: number;
  moduleCount: number;
  description: string;
  accentHex: string;
  codeLang: string;
  previewCode: string;
  outcomes: string[];
  modules: CourseModule[];
}

export interface QuizQuestion {
  id: string;
  courseId: string;
  courseName: string;
  difficulty: 'Core' | 'Applied' | 'Deep Dive';
  prompt: string;
  codeBlock?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  category: CourseCategory;
  format: 'Reference Guide' | 'Complexity Sheet' | 'Architecture Note';
  readMinutes: number;
  summary: string;
  sections: {
    heading: string;
    body: string;
    code?: string;
  }[];
}

export interface StudentProject {
  id: string;
  title: string;
  studentName: string;
  university: string;
  track: string;
  techStack: string[];
  summary: string;
  impactMetric: string;
  imageUrl: string;
  architectureNotes: string[];
  repositorySlug: string;
  sampleCode: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  outcome: string;
  quote: string;
}

export interface StudentUser {
  name: string;
  email: string;
  university: string;
  focusTrack: CourseCategory;
  joinedDate: string;
}

export interface QuizAttempt {
  id: string;
  courseId: string;
  courseName: string;
  score: number;
  total: number;
  accuracyPercent: number;
  completedAt: string;
}
