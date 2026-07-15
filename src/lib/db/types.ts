/** Shared fields on every syncable record. */
export type BaseEntity = {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type SettingRecord = {
  key: string;
  value: unknown;
  updatedAt: string;
};

export type PortfolioItem = BaseEntity & {
  title: string;
  summary: string;
  description: string;
  category: string;
  skills: string[];
  lessonsLearned: string[];
  imageUrls: string[];
  videoUrls: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  sortOrder: number;
};

export type RoadmapStatus = "not_started" | "in_progress" | "completed" | "skipped";
export type Difficulty = "beginner" | "intermediate" | "advanced" | "expert";

export type RoadmapNode = BaseEntity & {
  title: string;
  description: string;
  parentId: string | null;
  dependsOn: string[];
  status: RoadmapStatus;
  estimatedHours: number;
  difficulty: Difficulty;
  resourceIds: string[];
  projectIds: string[];
  sortOrder: number;
};

export type Course = BaseEntity & {
  title: string;
  description: string;
  category: string;
  difficulty: Difficulty;
  estimatedHours: number;
  sortOrder: number;
};

export type Lesson = BaseEntity & {
  courseId: string;
  title: string;
  content: string;
  completed: boolean;
  sortOrder: number;
};

export type NoteFolder = BaseEntity & {
  name: string;
  parentId: string | null;
  sortOrder: number;
};

export type Note = BaseEntity & {
  title: string;
  body: string;
  folderId: string | null;
  tags: string[];
  pinned: boolean;
};

export type Attachment = BaseEntity & {
  noteId: string | null;
  name: string;
  mimeType: string;
  blob: Blob;
};

export type Deck = BaseEntity & {
  title: string;
  description: string;
  tags: string[];
};

export type Card = BaseEntity & {
  deckId: string;
  front: string;
  back: string;
  tags: string[];
  bookmarked: boolean;
  interval: number;
  easeFactor: number;
  repetitions: number;
  dueDate: string;
};

export type Review = BaseEntity & {
  cardId: string;
  quality: number;
  reviewedAt: string;
};

export type QuestionType =
  | "multiple_choice"
  | "true_false"
  | "code"
  | "image"
  | "practical";

export type Quiz = BaseEntity & {
  title: string;
  description: string;
  tags: string[];
};

export type Question = BaseEntity & {
  quizId: string;
  type: QuestionType;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  imageUrl: string | null;
  codeLanguage: string | null;
  tags: string[];
};

export type QuizAttempt = BaseEntity & {
  quizId: string;
  score: number;
  total: number;
  answers: Record<string, string>;
  weakTags: string[];
  completedAt: string;
};

export type InterviewCategory =
  | "hr"
  | "technical"
  | "unity"
  | "unreal"
  | "technical_artist"
  | "shader"
  | "coding"
  | "behavioral";

export type InterviewQuestion = BaseEntity & {
  category: InterviewCategory;
  prompt: string;
  sampleAnswer: string;
  yourAnswer: string;
  confidence: number;
  tags: string[];
};

export type MockSession = BaseEntity & {
  category: InterviewCategory | "mixed";
  questionIds: string[];
  notes: string;
  score: number | null;
  durationMinutes: number;
  completedAt: string | null;
};

export type ChallengeType =
  | "coding"
  | "shader"
  | "unity"
  | "houdini"
  | "unreal";

export type Challenge = BaseEntity & {
  type: ChallengeType;
  title: string;
  prompt: string;
  difficulty: Difficulty;
  tags: string[];
  solutionNotes: string;
};

export type ChallengeAttempt = BaseEntity & {
  challengeId: string;
  notes: string;
  completed: boolean;
  completedAt: string | null;
};

export type ProjectStatus = "backlog" | "in_progress" | "completed";
export type Priority = "low" | "medium" | "high" | "urgent";

export type Project = BaseEntity & {
  title: string;
  description: string;
  status: ProjectStatus;
  priority: Priority;
  labels: string[];
  progress: number;
  deadline: string | null;
};

export type ProjectTask = BaseEntity & {
  projectId: string;
  title: string;
  done: boolean;
  sortOrder: number;
};

export type GoalPeriod = "daily" | "weekly" | "monthly";

export type Goal = BaseEntity & {
  title: string;
  description: string;
  period: GoalPeriod;
  target: number;
  current: number;
  unit: string;
  completed: boolean;
};

export type TaskRecurrence = "none" | "daily" | "weekly" | "monthly";

export type Task = BaseEntity & {
  title: string;
  description: string;
  recurrence: TaskRecurrence;
  dueDate: string | null;
  completed: boolean;
  completedAt: string | null;
};

export type CalendarEvent = BaseEntity & {
  title: string;
  description: string;
  startAt: string;
  endAt: string;
  allDay: boolean;
};

export type StudySession = BaseEntity & {
  topic: string;
  startedAt: string;
  endedAt: string | null;
  focusMinutes: number;
  notes: string;
};

export type XpEvent = BaseEntity & {
  source: string;
  amount: number;
  meta: Record<string, unknown>;
};

export type Achievement = BaseEntity & {
  code: string;
  title: string;
  description: string;
  unlockedAt: string | null;
};

export type Resource = BaseEntity & {
  title: string;
  url: string;
  type: string;
  tags: string[];
  read: boolean;
  notes: string;
};

export type JournalEntry = BaseEntity & {
  date: string;
  focusMinutes: number;
  topics: string[];
  lessonOrWeek: string;
  whatILearned: string;
  analogy: string;
  handsOn: string;
  mistakes: string;
  profilerNotes: string;
  interviewDrill: string;
  confidence: number;
  tomorrow: string;
  mood: string;
  values: Record<string, string | number | string[]>;
};

export type MentorProgressStatus = "locked" | "available" | "in_progress" | "completed";

export type MentorProgress = BaseEntity & {
  lessonId: string;
  status: MentorProgressStatus;
  quizScore: number | null;
  weakTags: string[];
  homeworkDone: boolean;
  lastAnswer: string;
  notes: string;
};

export type DatabaseDump = {
  version: number;
  exportedAt: string;
  settings: SettingRecord[];
  portfolioItems: PortfolioItem[];
  roadmapNodes: RoadmapNode[];
  courses: Course[];
  lessons: Lesson[];
  noteFolders: NoteFolder[];
  notes: Note[];
  decks: Deck[];
  cards: Card[];
  reviews: Review[];
  quizzes: Quiz[];
  questions: Question[];
  quizAttempts: QuizAttempt[];
  interviewQuestions: InterviewQuestion[];
  mockSessions: MockSession[];
  challenges: Challenge[];
  challengeAttempts: ChallengeAttempt[];
  projects: Project[];
  projectTasks: ProjectTask[];
  goals: Goal[];
  tasks: Task[];
  calendarEvents: CalendarEvent[];
  studySessions: StudySession[];
  xpEvents: XpEvent[];
  achievements: Achievement[];
  resources: Resource[];
  journalEntries: JournalEntry[];
  mentorProgress: MentorProgress[];
};
