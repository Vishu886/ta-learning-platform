import { DB_VERSION, getDb } from "./db";
import type { DatabaseDump } from "./types";

export async function exportDatabase(): Promise<DatabaseDump> {
  const db = getDb();

  const [
    settings,
    portfolioItems,
    roadmapNodes,
    courses,
    lessons,
    noteFolders,
    notes,
    decks,
    cards,
    reviews,
    quizzes,
    questions,
    quizAttempts,
    interviewQuestions,
    mockSessions,
    challenges,
    challengeAttempts,
    projects,
    projectTasks,
    goals,
    tasks,
    calendarEvents,
    studySessions,
    xpEvents,
    achievements,
    resources,
    journalEntries,
    mentorProgress,
  ] = await Promise.all([
    db.settings.toArray(),
    db.portfolioItems.toArray(),
    db.roadmapNodes.toArray(),
    db.courses.toArray(),
    db.lessons.toArray(),
    db.noteFolders.toArray(),
    db.notes.toArray(),
    db.decks.toArray(),
    db.cards.toArray(),
    db.reviews.toArray(),
    db.quizzes.toArray(),
    db.questions.toArray(),
    db.quizAttempts.toArray(),
    db.interviewQuestions.toArray(),
    db.mockSessions.toArray(),
    db.challenges.toArray(),
    db.challengeAttempts.toArray(),
    db.projects.toArray(),
    db.projectTasks.toArray(),
    db.goals.toArray(),
    db.tasks.toArray(),
    db.calendarEvents.toArray(),
    db.studySessions.toArray(),
    db.xpEvents.toArray(),
    db.achievements.toArray(),
    db.resources.toArray(),
    db.journalEntries.toArray(),
    db.mentorProgress.toArray(),
  ]);

  return {
    version: DB_VERSION,
    exportedAt: new Date().toISOString(),
    settings,
    portfolioItems,
    roadmapNodes,
    courses,
    lessons,
    noteFolders,
    notes,
    decks,
    cards,
    reviews,
    quizzes,
    questions,
    quizAttempts,
    interviewQuestions,
    mockSessions,
    challenges,
    challengeAttempts,
    projects,
    projectTasks,
    goals,
    tasks,
    calendarEvents,
    studySessions,
    xpEvents,
    achievements,
    resources,
    journalEntries,
    mentorProgress,
  };
}

export async function importDatabase(dump: DatabaseDump): Promise<void> {
  if (!dump || typeof dump.version !== "number") {
    throw new Error("Invalid backup file.");
  }

  const db = getDb();

  await db.transaction("rw", db.tables, async () => {
    await Promise.all(db.tables.map((table) => table.clear()));

    await db.settings.bulkPut(dump.settings ?? []);
    await db.portfolioItems.bulkPut(dump.portfolioItems ?? []);
    await db.roadmapNodes.bulkPut(dump.roadmapNodes ?? []);
    await db.courses.bulkPut(dump.courses ?? []);
    await db.lessons.bulkPut(dump.lessons ?? []);
    await db.noteFolders.bulkPut(dump.noteFolders ?? []);
    await db.notes.bulkPut(dump.notes ?? []);
    await db.decks.bulkPut(dump.decks ?? []);
    await db.cards.bulkPut(dump.cards ?? []);
    await db.reviews.bulkPut(dump.reviews ?? []);
    await db.quizzes.bulkPut(dump.quizzes ?? []);
    await db.questions.bulkPut(dump.questions ?? []);
    await db.quizAttempts.bulkPut(dump.quizAttempts ?? []);
    await db.interviewQuestions.bulkPut(dump.interviewQuestions ?? []);
    await db.mockSessions.bulkPut(dump.mockSessions ?? []);
    await db.challenges.bulkPut(dump.challenges ?? []);
    await db.challengeAttempts.bulkPut(dump.challengeAttempts ?? []);
    await db.projects.bulkPut(dump.projects ?? []);
    await db.projectTasks.bulkPut(dump.projectTasks ?? []);
    await db.goals.bulkPut(dump.goals ?? []);
    await db.tasks.bulkPut(dump.tasks ?? []);
    await db.calendarEvents.bulkPut(dump.calendarEvents ?? []);
    await db.studySessions.bulkPut(dump.studySessions ?? []);
    await db.xpEvents.bulkPut(dump.xpEvents ?? []);
    await db.achievements.bulkPut(dump.achievements ?? []);
    await db.resources.bulkPut(dump.resources ?? []);
    await db.journalEntries.bulkPut(dump.journalEntries ?? []);
    await db.mentorProgress.bulkPut(dump.mentorProgress ?? []);
  });
}

export function downloadJson(filename: string, data: unknown): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export async function readJsonFile(file: File): Promise<DatabaseDump> {
  const text = await file.text();
  return JSON.parse(text) as DatabaseDump;
}
