import Dexie, { type EntityTable } from "dexie";
import type {
  Achievement,
  Attachment,
  CalendarEvent,
  Card,
  Challenge,
  ChallengeAttempt,
  Course,
  Deck,
  Goal,
  InterviewQuestion,
  JournalEntry,
  Lesson,
  MentorProgress,
  MockSession,
  Note,
  NoteFolder,
  PortfolioItem,
  Project,
  ProjectTask,
  Question,
  Quiz,
  QuizAttempt,
  Resource,
  Review,
  RoadmapNode,
  SettingRecord,
  StudySession,
  Task,
  XpEvent,
} from "./types";

export const DB_NAME = "ta-learning-platform";
export const DB_VERSION = 2;

export class TaDatabase extends Dexie {
  settings!: EntityTable<SettingRecord, "key">;
  portfolioItems!: EntityTable<PortfolioItem, "id">;
  roadmapNodes!: EntityTable<RoadmapNode, "id">;
  courses!: EntityTable<Course, "id">;
  lessons!: EntityTable<Lesson, "id">;
  noteFolders!: EntityTable<NoteFolder, "id">;
  notes!: EntityTable<Note, "id">;
  attachments!: EntityTable<Attachment, "id">;
  decks!: EntityTable<Deck, "id">;
  cards!: EntityTable<Card, "id">;
  reviews!: EntityTable<Review, "id">;
  quizzes!: EntityTable<Quiz, "id">;
  questions!: EntityTable<Question, "id">;
  quizAttempts!: EntityTable<QuizAttempt, "id">;
  interviewQuestions!: EntityTable<InterviewQuestion, "id">;
  mockSessions!: EntityTable<MockSession, "id">;
  challenges!: EntityTable<Challenge, "id">;
  challengeAttempts!: EntityTable<ChallengeAttempt, "id">;
  projects!: EntityTable<Project, "id">;
  projectTasks!: EntityTable<ProjectTask, "id">;
  goals!: EntityTable<Goal, "id">;
  tasks!: EntityTable<Task, "id">;
  calendarEvents!: EntityTable<CalendarEvent, "id">;
  studySessions!: EntityTable<StudySession, "id">;
  xpEvents!: EntityTable<XpEvent, "id">;
  achievements!: EntityTable<Achievement, "id">;
  resources!: EntityTable<Resource, "id">;
  journalEntries!: EntityTable<JournalEntry, "id">;
  mentorProgress!: EntityTable<MentorProgress, "id">;

  constructor() {
    super(DB_NAME);

    this.version(1).stores({
      settings: "key, updatedAt",
      portfolioItems: "id, category, featured, updatedAt, deletedAt, sortOrder",
      roadmapNodes: "id, parentId, status, updatedAt, deletedAt, sortOrder",
      courses: "id, category, updatedAt, deletedAt, sortOrder",
      lessons: "id, courseId, completed, updatedAt, deletedAt, sortOrder",
      noteFolders: "id, parentId, updatedAt, deletedAt, sortOrder",
      notes: "id, folderId, pinned, updatedAt, deletedAt, *tags",
      attachments: "id, noteId, updatedAt, deletedAt",
      decks: "id, updatedAt, deletedAt, *tags",
      cards: "id, deckId, dueDate, bookmarked, updatedAt, deletedAt, *tags",
      reviews: "id, cardId, reviewedAt, updatedAt, deletedAt",
      quizzes: "id, updatedAt, deletedAt, *tags",
      questions: "id, quizId, type, updatedAt, deletedAt, *tags",
      quizAttempts: "id, quizId, completedAt, updatedAt, deletedAt",
      interviewQuestions: "id, category, confidence, updatedAt, deletedAt, *tags",
      mockSessions: "id, category, completedAt, updatedAt, deletedAt",
      challenges: "id, type, difficulty, updatedAt, deletedAt, *tags",
      challengeAttempts: "id, challengeId, completed, updatedAt, deletedAt",
      projects: "id, status, priority, deadline, updatedAt, deletedAt, *labels",
      projectTasks: "id, projectId, done, updatedAt, deletedAt, sortOrder",
      goals: "id, period, completed, updatedAt, deletedAt",
      tasks: "id, recurrence, completed, dueDate, updatedAt, deletedAt",
      calendarEvents: "id, startAt, endAt, updatedAt, deletedAt",
      studySessions: "id, startedAt, endedAt, topic, updatedAt, deletedAt",
      xpEvents: "id, source, createdAt, updatedAt, deletedAt",
      achievements: "id, code, unlockedAt, updatedAt, deletedAt",
      resources: "id, type, read, updatedAt, deletedAt, *tags",
    });

    this.version(2).stores({
      journalEntries: "id, date, updatedAt, deletedAt",
      mentorProgress: "id, lessonId, status, updatedAt, deletedAt",
    });
  }
}

let dbInstance: TaDatabase | null = null;

/** Singleton DB — only safe in the browser. */
export function getDb(): TaDatabase {
  if (typeof window === "undefined") {
    throw new Error("IndexedDB is only available in the browser.");
  }
  if (!dbInstance) {
    dbInstance = new TaDatabase();
  }
  return dbInstance;
}

export function resetDbInstance(): void {
  dbInstance = null;
}
