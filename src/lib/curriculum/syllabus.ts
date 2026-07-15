import { yearRoadmap } from "./year-roadmap";
import { lessons } from "./lessons";
import { knowledgeNotes } from "./knowledge-notes";
import { buildWeekChapter, type WeekChapter } from "./reading-materials";
import { STUDY_BOOKS, syllabusBibliography, type StudyBook } from "./book-library";

export type SyllabusMonth = {
  month: number;
  title: string;
  hours: number;
  chapters: WeekChapter[];
};

export type SyllabusToc = {
  title: string;
  subtitle: string;
  months: SyllabusMonth[];
  appendix: {
    mentorLessons: Array<{ id: string; title: string; topicPath: string; minutes: number }>;
    notes: Array<{ id: string; title: string; folder: string }>;
    books: Array<{
      book: StudyBook;
      focusPages: string;
    }>;
  };
};

export function buildSyllabus(): SyllabusToc {
  const months: SyllabusMonth[] = [];
  for (let month = 1; month <= 12; month++) {
    const weeks = yearRoadmap.filter((w) => w.month === month);
    const chapters = weeks.map(buildWeekChapter);
    months.push({
      month,
      title: `Part ${month} — Month ${month}`,
      hours: weeks.reduce((s, w) => s + w.estimatedHours, 0),
      chapters,
    });
  }

  return {
    title: "Technical Artist Study Book",
    subtitle:
      "12-part year syllabus · 52 chapters · teen-clear teaching, TA-depth level-ups · cite book + page",
    months,
    appendix: {
      mentorLessons: lessons.map((l) => ({
        id: l.id,
        title: l.title,
        topicPath: l.topicPath,
        minutes: l.estimatedMinutes,
      })),
      notes: knowledgeNotes.map((n) => ({
        id: n.id,
        title: n.title,
        folder: n.folder,
      })),
      books: syllabusBibliography(),
    },
  };
}

export function getChapterByWeekId(weekId: string): WeekChapter | undefined {
  const week = yearRoadmap.find((w) => w.id === weekId);
  return week ? buildWeekChapter(week) : undefined;
}

export { STUDY_BOOKS };
