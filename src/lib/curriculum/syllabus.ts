import { yearRoadmap } from "./year-roadmap";
import { lessons } from "./lessons";
import { knowledgeNotes } from "./knowledge-notes";
import { buildWeekChapter, type WeekChapter } from "./reading-materials";
import { STUDY_BOOKS, syllabusBibliography, type StudyBook } from "./book-library";
import { monthTitle } from "./month-titles";

export type SyllabusMonth = {
  month: number;
  title: string;
  theme: string;
  hours: number;
  weekRange: string;
  chapters: WeekChapter[];
};

export type SyllabusToc = {
  title: string;
  subtitle: string;
  totalWeeks: number;
  totalHours: number;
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
    const first = weeks[0]?.week;
    const last = weeks.at(-1)?.week;
    months.push({
      month,
      theme: monthTitle(month),
      title: `Part ${month} — ${monthTitle(month)}`,
      hours: weeks.reduce((s, w) => s + w.estimatedHours, 0),
      weekRange:
        first != null && last != null
          ? first === last
            ? `Week ${first}`
            : `Weeks ${first}–${last}`
          : "",
      chapters,
    });
  }

  const totalHours = months.reduce((s, m) => s + m.hours, 0);

  return {
    title: "Technical Artist Study Book",
    subtitle:
      "12-part year syllabus · 52 chapters · teen-clear teaching, TA-depth level-ups · cite book + page",
    totalWeeks: yearRoadmap.length,
    totalHours,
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
