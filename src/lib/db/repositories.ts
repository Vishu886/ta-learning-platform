import { getDb } from "./db";
import { createEntity, notDeleted, softDelete, upsertEntity } from "./repository";
import type {
  Achievement,
  Card,
  Challenge,
  Course,
  Deck,
  Goal,
  InterviewQuestion,
  JournalEntry,
  Lesson,
  MentorProgress,
  Note,
  NoteFolder,
  PortfolioItem,
  Project,
  Question,
  Quiz,
  QuizAttempt,
  Resource,
  RoadmapNode,
  SettingRecord,
  StudySession,
  Task,
} from "./types";

type TableLike<T> = {
  get: (id: string) => Promise<T | undefined>;
  put: (item: T) => Promise<unknown>;
};

function asTable<T>(table: unknown): TableLike<T> {
  return table as TableLike<T>;
}

export const settingsRepo = {
  async get<T = unknown>(key: string): Promise<T | undefined> {
    const row = await getDb().settings.get(key);
    return row?.value as T | undefined;
  },
  async set(key: string, value: unknown): Promise<void> {
    const record: SettingRecord = {
      key,
      value,
      updatedAt: new Date().toISOString(),
    };
    await getDb().settings.put(record);
  },
  async getAll(): Promise<SettingRecord[]> {
    return getDb().settings.toArray();
  },
};

export const portfolioRepo = {
  async list(): Promise<PortfolioItem[]> {
    const items = await getDb().portfolioItems.toArray();
    return notDeleted(items).sort((a, b) => a.sortOrder - b.sortOrder);
  },
  async put(data: Parameters<typeof createEntity<PortfolioItem>>[0]) {
    return upsertEntity(
      asTable<PortfolioItem>(getDb().portfolioItems),
      createEntity<PortfolioItem>(data),
    );
  },
  async remove(id: string) {
    await softDelete(asTable<PortfolioItem>(getDb().portfolioItems), id);
  },
};

export const roadmapRepo = {
  async list(): Promise<RoadmapNode[]> {
    return notDeleted(await getDb().roadmapNodes.toArray()).sort(
      (a, b) => a.sortOrder - b.sortOrder,
    );
  },
  async put(data: Parameters<typeof createEntity<RoadmapNode>>[0]) {
    return upsertEntity(
      asTable<RoadmapNode>(getDb().roadmapNodes),
      createEntity<RoadmapNode>(data),
    );
  },
  async update(node: RoadmapNode) {
    return upsertEntity(asTable<RoadmapNode>(getDb().roadmapNodes), node);
  },
  async remove(id: string) {
    await softDelete(asTable<RoadmapNode>(getDb().roadmapNodes), id);
  },
};

export const courseRepo = {
  async list(): Promise<Course[]> {
    return notDeleted(await getDb().courses.toArray()).sort(
      (a, b) => a.sortOrder - b.sortOrder,
    );
  },
  async put(data: Parameters<typeof createEntity<Course>>[0]) {
    return upsertEntity(
      asTable<Course>(getDb().courses),
      createEntity<Course>(data),
    );
  },
};

export const lessonRepo = {
  async list(): Promise<Lesson[]> {
    return notDeleted(await getDb().lessons.toArray()).sort(
      (a, b) => a.sortOrder - b.sortOrder,
    );
  },
  async listByCourse(courseId: string): Promise<Lesson[]> {
    return notDeleted(
      await getDb().lessons.where("courseId").equals(courseId).toArray(),
    ).sort((a, b) => a.sortOrder - b.sortOrder);
  },
  async put(data: Parameters<typeof createEntity<Lesson>>[0]) {
    return upsertEntity(
      asTable<Lesson>(getDb().lessons),
      createEntity<Lesson>(data),
    );
  },
  async update(lesson: Lesson) {
    return upsertEntity(asTable<Lesson>(getDb().lessons), lesson);
  },
};

export const noteFolderRepo = {
  async list(): Promise<NoteFolder[]> {
    return notDeleted(await getDb().noteFolders.toArray()).sort(
      (a, b) => a.sortOrder - b.sortOrder,
    );
  },
  async put(data: Parameters<typeof createEntity<NoteFolder>>[0]) {
    return upsertEntity(
      asTable<NoteFolder>(getDb().noteFolders),
      createEntity<NoteFolder>(data),
    );
  },
};

export const noteRepo = {
  async list(): Promise<Note[]> {
    return notDeleted(await getDb().notes.toArray()).sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt),
    );
  },
  async put(data: Parameters<typeof createEntity<Note>>[0]) {
    return upsertEntity(asTable<Note>(getDb().notes), createEntity<Note>(data));
  },
  async remove(id: string) {
    await softDelete(asTable<Note>(getDb().notes), id);
  },
};

export const deckRepo = {
  async list(): Promise<Deck[]> {
    return notDeleted(await getDb().decks.toArray());
  },
  async put(data: Parameters<typeof createEntity<Deck>>[0]) {
    return upsertEntity(asTable<Deck>(getDb().decks), createEntity<Deck>(data));
  },
};

export const cardRepo = {
  async list(): Promise<Card[]> {
    return notDeleted(await getDb().cards.toArray());
  },
  async listByDeck(deckId: string): Promise<Card[]> {
    return notDeleted(
      await getDb().cards.where("deckId").equals(deckId).toArray(),
    );
  },
  async put(data: Parameters<typeof createEntity<Card>>[0]) {
    return upsertEntity(asTable<Card>(getDb().cards), createEntity<Card>(data));
  },
  async update(card: Card) {
    return upsertEntity(asTable<Card>(getDb().cards), card);
  },
};

export const quizRepo = {
  async list(): Promise<Quiz[]> {
    return notDeleted(await getDb().quizzes.toArray());
  },
  async put(data: Parameters<typeof createEntity<Quiz>>[0]) {
    return upsertEntity(asTable<Quiz>(getDb().quizzes), createEntity<Quiz>(data));
  },
};

export const questionRepo = {
  async list(): Promise<Question[]> {
    return notDeleted(await getDb().questions.toArray());
  },
  async listByQuiz(quizId: string): Promise<Question[]> {
    return notDeleted(
      await getDb().questions.where("quizId").equals(quizId).toArray(),
    );
  },
  async put(data: Parameters<typeof createEntity<Question>>[0]) {
    return upsertEntity(
      asTable<Question>(getDb().questions),
      createEntity<Question>(data),
    );
  },
};

export const quizAttemptRepo = {
  async list(): Promise<QuizAttempt[]> {
    return notDeleted(await getDb().quizAttempts.toArray()).sort((a, b) =>
      b.completedAt.localeCompare(a.completedAt),
    );
  },
  async listByQuiz(quizId: string): Promise<QuizAttempt[]> {
    return notDeleted(
      await getDb().quizAttempts.where("quizId").equals(quizId).toArray(),
    );
  },
  async put(data: Parameters<typeof createEntity<QuizAttempt>>[0]) {
    return upsertEntity(
      asTable<QuizAttempt>(getDb().quizAttempts),
      createEntity<QuizAttempt>(data),
    );
  },
};

export const interviewRepo = {
  async list(): Promise<InterviewQuestion[]> {
    return notDeleted(await getDb().interviewQuestions.toArray());
  },
  async put(data: Parameters<typeof createEntity<InterviewQuestion>>[0]) {
    return upsertEntity(
      asTable<InterviewQuestion>(getDb().interviewQuestions),
      createEntity<InterviewQuestion>(data),
    );
  },
  async update(question: InterviewQuestion) {
    return upsertEntity(
      asTable<InterviewQuestion>(getDb().interviewQuestions),
      question,
    );
  },
};
export const challengeRepo = {
  async list(): Promise<Challenge[]> {
    return notDeleted(await getDb().challenges.toArray());
  },
  async put(data: Parameters<typeof createEntity<Challenge>>[0]) {
    return upsertEntity(
      asTable<Challenge>(getDb().challenges),
      createEntity<Challenge>(data),
    );
  },
};

export const projectRepo = {
  async list(): Promise<Project[]> {
    return notDeleted(await getDb().projects.toArray());
  },
  async put(data: Parameters<typeof createEntity<Project>>[0]) {
    return upsertEntity(
      asTable<Project>(getDb().projects),
      createEntity<Project>(data),
    );
  },
};

export const taskRepo = {
  async list(): Promise<Task[]> {
    return notDeleted(await getDb().tasks.toArray());
  },
  async put(data: Parameters<typeof createEntity<Task>>[0]) {
    return upsertEntity(asTable<Task>(getDb().tasks), createEntity<Task>(data));
  },
  async update(task: Task) {
    return upsertEntity(asTable<Task>(getDb().tasks), task);
  },
};

export const goalRepo = {
  async list(): Promise<Goal[]> {
    return notDeleted(await getDb().goals.toArray());
  },
  async put(data: Parameters<typeof createEntity<Goal>>[0]) {
    return upsertEntity(asTable<Goal>(getDb().goals), createEntity<Goal>(data));
  },
  async update(goal: Goal) {
    return upsertEntity(asTable<Goal>(getDb().goals), goal);
  },
};

export const studySessionRepo = {
  async list(): Promise<StudySession[]> {
    return notDeleted(await getDb().studySessions.toArray()).sort((a, b) =>
      b.startedAt.localeCompare(a.startedAt),
    );
  },
  async put(data: Parameters<typeof createEntity<StudySession>>[0]) {
    return upsertEntity(
      asTable<StudySession>(getDb().studySessions),
      createEntity<StudySession>(data),
    );
  },
};

export const resourceRepo = {
  async list(): Promise<Resource[]> {
    return notDeleted(await getDb().resources.toArray());
  },
  async put(data: Parameters<typeof createEntity<Resource>>[0]) {
    return upsertEntity(
      asTable<Resource>(getDb().resources),
      createEntity<Resource>(data),
    );
  },
};

export const achievementRepo = {
  async list(): Promise<Achievement[]> {
    return notDeleted(await getDb().achievements.toArray());
  },
  async put(data: Parameters<typeof createEntity<Achievement>>[0]) {
    return upsertEntity(
      asTable<Achievement>(getDb().achievements),
      createEntity<Achievement>(data),
    );
  },
};

export const journalRepo = {
  async list(): Promise<JournalEntry[]> {
    return notDeleted(await getDb().journalEntries.toArray()).sort((a, b) =>
      b.date.localeCompare(a.date),
    );
  },
  async put(data: Parameters<typeof createEntity<JournalEntry>>[0]) {
    return upsertEntity(
      asTable<JournalEntry>(getDb().journalEntries),
      createEntity<JournalEntry>(data),
    );
  },
  async update(entry: JournalEntry) {
    return upsertEntity(asTable<JournalEntry>(getDb().journalEntries), entry);
  },
  async remove(id: string) {
    await softDelete(asTable<JournalEntry>(getDb().journalEntries), id);
  },
};

export const mentorProgressRepo = {
  async list(): Promise<MentorProgress[]> {
    return notDeleted(await getDb().mentorProgress.toArray());
  },
  async getByLesson(lessonId: string): Promise<MentorProgress | undefined> {
    const rows = await mentorProgressRepo.list();
    return rows.find((row) => row.lessonId === lessonId);
  },
  async put(data: Parameters<typeof createEntity<MentorProgress>>[0]) {
    return upsertEntity(
      asTable<MentorProgress>(getDb().mentorProgress),
      createEntity<MentorProgress>(data),
    );
  },
  async update(row: MentorProgress) {
    return upsertEntity(asTable<MentorProgress>(getDb().mentorProgress), row);
  },
};
