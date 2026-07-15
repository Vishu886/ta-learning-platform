import { DB_VERSION, getDb } from "../db";
import { settingsRepo } from "../repositories";
import { buildSeedData, SEED_VERSION } from "./curriculum";

const SEEDED_KEY = "seed.appliedVersion";

export async function isSeedApplied(): Promise<boolean> {
  const version = await settingsRepo.get<number>(SEEDED_KEY);
  return typeof version === "number" && version >= 1;
}

/**
 * Insert missing seed IDs. When SEED_VERSION advances, also refresh
 * seed-owned curriculum text (roadmap/lessons/notes/courses) plus
 * flashcards, decks, quizzes, questions, interviews, challenges, and
 * projects so installs pick up textbook study aids without a full wipe.
 */
export async function ensureSeedCompleteness(): Promise<void> {
  const db = getDb();
  const seed = buildSeedData();
  const applied = await settingsRepo.get<number>(SEEDED_KEY);
  const shouldRefreshCurriculum =
    typeof applied === "number" && applied < SEED_VERSION;

  const fillMissing = async <T extends { id: string }>(
    table: { toArray: () => Promise<T[]>; bulkPut: (rows: T[]) => Promise<unknown> },
    rows: T[],
  ) => {
    const existing = await table.toArray();
    const ids = new Set(existing.map((row) => row.id));
    const missing = rows.filter((row) => !ids.has(row.id));
    if (missing.length > 0) {
      await table.bulkPut(missing);
    }
  };

  /** Overwrite content fields for known seed ids while preserving user progress fields where possible. */
  const refreshById = async <T extends { id: string }>(
    table: {
      toArray: () => Promise<T[]>;
      bulkPut: (rows: T[]) => Promise<unknown>;
    },
    rows: T[],
    merge: (existing: T, incoming: T) => T,
  ) => {
    const existing = await table.toArray();
    const map = new Map(existing.map((row) => [row.id, row]));
    const updates: T[] = [];
    for (const incoming of rows) {
      const prev = map.get(incoming.id);
      if (!prev) {
        updates.push(incoming);
        continue;
      }
      updates.push(merge(prev, incoming));
    }
    if (updates.length > 0) {
      await table.bulkPut(updates);
    }
  };

  await fillMissing(db.portfolioItems, seed.portfolioItems);
  await fillMissing(db.roadmapNodes, seed.roadmapNodes);
  await fillMissing(db.courses, seed.courses);
  await fillMissing(db.lessons, seed.lessons);
  await fillMissing(db.noteFolders, seed.noteFolders);
  await fillMissing(db.notes, seed.notes);
  await fillMissing(db.decks, seed.decks);
  await fillMissing(db.cards, seed.cards);
  await fillMissing(db.quizzes, seed.quizzes);
  await fillMissing(db.questions, seed.questions);
  await fillMissing(db.interviewQuestions, seed.interviewQuestions);
  await fillMissing(db.challenges, seed.challenges);
  await fillMissing(db.projects, seed.projects);
  await fillMissing(db.resources, seed.resources);
  await fillMissing(db.achievements, seed.achievements);
  await fillMissing(db.tasks, seed.tasks);
  await fillMissing(db.goals, seed.goals);
  await fillMissing(db.journalEntries, seed.journalEntries);
  await fillMissing(db.mentorProgress, seed.mentorProgress);

  if (shouldRefreshCurriculum) {
    await refreshById(db.roadmapNodes, seed.roadmapNodes, (existing, incoming) => ({
      ...incoming,
      status: existing.status,
      createdAt: existing.createdAt,
      deletedAt: existing.deletedAt,
      updatedAt: new Date().toISOString(),
    }));
    await refreshById(db.lessons, seed.lessons, (existing, incoming) => ({
      ...incoming,
      completed: existing.completed,
      createdAt: existing.createdAt,
      deletedAt: existing.deletedAt,
      updatedAt: new Date().toISOString(),
    }));
    await refreshById(db.notes, seed.notes, (existing, incoming) => ({
      ...incoming,
      createdAt: existing.createdAt,
      deletedAt: existing.deletedAt,
      updatedAt: new Date().toISOString(),
    }));
    await refreshById(db.courses, seed.courses, (existing, incoming) => ({
      ...incoming,
      createdAt: existing.createdAt,
      deletedAt: existing.deletedAt,
      updatedAt: new Date().toISOString(),
    }));
    await refreshById(db.decks, seed.decks, (existing, incoming) => ({
      ...incoming,
      createdAt: existing.createdAt,
      deletedAt: existing.deletedAt,
      updatedAt: new Date().toISOString(),
    }));
    await refreshById(db.cards, seed.cards, (existing, incoming) => ({
      ...incoming,
      bookmarked: existing.bookmarked,
      interval: existing.interval,
      easeFactor: existing.easeFactor,
      repetitions: existing.repetitions,
      dueDate: existing.dueDate,
      createdAt: existing.createdAt,
      deletedAt: existing.deletedAt,
      updatedAt: new Date().toISOString(),
    }));
    await refreshById(db.quizzes, seed.quizzes, (existing, incoming) => ({
      ...incoming,
      createdAt: existing.createdAt,
      deletedAt: existing.deletedAt,
      updatedAt: new Date().toISOString(),
    }));
    await refreshById(db.questions, seed.questions, (existing, incoming) => ({
      ...incoming,
      createdAt: existing.createdAt,
      deletedAt: existing.deletedAt,
      updatedAt: new Date().toISOString(),
    }));
    await refreshById(db.interviewQuestions, seed.interviewQuestions, (existing, incoming) => ({
      ...incoming,
      yourAnswer: existing.yourAnswer,
      confidence: existing.confidence,
      createdAt: existing.createdAt,
      deletedAt: existing.deletedAt,
      updatedAt: new Date().toISOString(),
    }));
    await refreshById(db.challenges, seed.challenges, (existing, incoming) => ({
      ...incoming,
      createdAt: existing.createdAt,
      deletedAt: existing.deletedAt,
      updatedAt: new Date().toISOString(),
    }));
    await refreshById(db.projects, seed.projects, (existing, incoming) => ({
      ...incoming,
      status: existing.status,
      progress: existing.progress,
      createdAt: existing.createdAt,
      deletedAt: existing.deletedAt,
      updatedAt: new Date().toISOString(),
    }));
  }

  await settingsRepo.set(SEEDED_KEY, SEED_VERSION);
}

export async function applySeed(force = false): Promise<void> {
  const db = getDb();
  const already = await isSeedApplied();
  if (already && !force) {
    await ensureSeedCompleteness();
    return;
  }

  const seed = buildSeedData();

  await db.transaction(
    "rw",
    [
      db.settings,
      db.portfolioItems,
      db.roadmapNodes,
      db.courses,
      db.lessons,
      db.noteFolders,
      db.notes,
      db.decks,
      db.cards,
      db.quizzes,
      db.questions,
      db.interviewQuestions,
      db.challenges,
      db.projects,
      db.resources,
      db.achievements,
      db.tasks,
      db.goals,
      db.journalEntries,
      db.mentorProgress,
    ],
    async () => {
      if (force) {
        await Promise.all([
          db.portfolioItems.clear(),
          db.roadmapNodes.clear(),
          db.courses.clear(),
          db.lessons.clear(),
          db.noteFolders.clear(),
          db.notes.clear(),
          db.decks.clear(),
          db.cards.clear(),
          db.quizzes.clear(),
          db.questions.clear(),
          db.interviewQuestions.clear(),
          db.challenges.clear(),
          db.projects.clear(),
          db.resources.clear(),
          db.achievements.clear(),
          db.tasks.clear(),
          db.goals.clear(),
          db.journalEntries.clear(),
          db.mentorProgress.clear(),
        ]);
      }

      await db.portfolioItems.bulkPut(seed.portfolioItems);
      await db.roadmapNodes.bulkPut(seed.roadmapNodes);
      await db.courses.bulkPut(seed.courses);
      await db.lessons.bulkPut(seed.lessons);
      await db.noteFolders.bulkPut(seed.noteFolders);
      await db.notes.bulkPut(seed.notes);
      await db.decks.bulkPut(seed.decks);
      await db.cards.bulkPut(seed.cards);
      await db.quizzes.bulkPut(seed.quizzes);
      await db.questions.bulkPut(seed.questions);
      await db.interviewQuestions.bulkPut(seed.interviewQuestions);
      await db.challenges.bulkPut(seed.challenges);
      await db.projects.bulkPut(seed.projects);
      await db.resources.bulkPut(seed.resources);
      await db.achievements.bulkPut(seed.achievements);
      await db.tasks.bulkPut(seed.tasks);
      await db.goals.bulkPut(seed.goals);
      await db.journalEntries.bulkPut(seed.journalEntries);
      await db.mentorProgress.bulkPut(seed.mentorProgress);

      await settingsRepo.set(SEEDED_KEY, SEED_VERSION);
      await settingsRepo.set("seed.appliedAt", new Date().toISOString());
      await settingsRepo.set("db.schemaVersion", DB_VERSION);
      await settingsRepo.set("profile.name", "Vishal Thakur");
      await settingsRepo.set("profile.role", "Technical Artist");
      await settingsRepo.set("profile.email", "thakurv886@gmail.com");
      await settingsRepo.set("mentor.mode", "lesson");
      await settingsRepo.set("mentor.currentLessonId", mentorLessonsDefaultId(seed));
    },
  );
}

function mentorLessonsDefaultId(seed: ReturnType<typeof buildSeedData>): string {
  return seed.lessons.find((l) => l.courseId === "course-mentor-path")?.id ?? "lesson-fundamentals";
}
