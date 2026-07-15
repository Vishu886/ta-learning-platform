export type Reference = {
  title: string;
  url?: string;
  author?: string;
  type: "docs" | "article" | "video" | "book" | "tool";
};

export type TipTrick = {
  tip: string;
  why: string;
  references: Reference[];
};

export type LessonBlock = {
  id: string;
  title: string;
  order: number;
  topicPath: string; // e.g. "Fundamentals/Rendering"
  explanation: string; // markdown
  analogy: string;
  gameExample: string;
  miniProject: string;
  homework: string[];
  quiz: { q: string; options: string[]; answer: string; explain: string }[];
  interviewQs: string[];
  commonMistakes: string[];
  industryTips: string[];
  tipsAndTricks: TipTrick[];
  references: Reference[];
  estimatedMinutes: number;
};

export type WeekPlan = {
  id: string;
  month: number; // 1-12
  week: number; // 1-52 overall
  title: string;
  objectives: string[];
  topics: string[];
  resources: Reference[];
  exercises: string[];
  miniProject: string;
  portfolioPiece: string;
  estimatedHours: number;
  revisionDay: string;
  interviewQuestions: string[];
  difficulty: "beginner" | "intermediate" | "advanced" | "expert";
  expectedOutcome: string;
  tipsAndTricks: TipTrick[];
  references: Reference[];
};

export type KnowledgeNote = {
  id: string;
  folder: string;
  title: string;
  beginner: string;
  intermediate: string;
  advanced: string;
  diagram: string;
  /** Optional reference figure under /public/curriculum */
  imageUrl?: string;
  imageCaption?: string;
  interviewQuestions: string[];
  examples: string[];
  tags: string[];
  tipsAndTricks: TipTrick[];
  references: Reference[];
};

export type ProjectBrief = {
  id: string;
  order: number;
  title: string;
  conceptIntroduced: string;
  difficulty: string;
  brief: string;
  steps: string[];
  portfolioCriteria: string[];
  tipsAndTricks: TipTrick[];
  references: Reference[];
};

export type InterviewItem = {
  id: string;
  category:
    | "hr"
    | "technical"
    | "unity"
    | "technical_artist"
    | "shader"
    | "coding"
    | "behavioral"
    | "unreal";
  difficulty: number; // 1-10
  prompt: string;
  sampleAnswer: string;
  tags: string[];
  tipsAndTricks?: TipTrick[];
  references?: Reference[];
};

export type FlashItem = {
  id: string;
  deck: string;
  front: string;
  back: string;
  tags: string[];
};

/** Source shapes before tips/references are attached. */
export type LessonBlockInput = Omit<LessonBlock, "tipsAndTricks" | "references"> & {
  tipsAndTricks?: TipTrick[];
  references?: Reference[];
};

export type WeekPlanInput = Omit<WeekPlan, "tipsAndTricks" | "references" | "resources"> & {
  resources: Array<{ title: string; url?: string; type: string; author?: string }>;
  tipsAndTricks?: TipTrick[];
  references?: Reference[];
};

export type KnowledgeNoteInput = Omit<KnowledgeNote, "tipsAndTricks" | "references"> & {
  tipsAndTricks?: TipTrick[];
  references?: Reference[];
};

export type ProjectBriefInput = Omit<ProjectBrief, "tipsAndTricks" | "references"> & {
  tipsAndTricks?: TipTrick[];
  references?: Reference[];
};
