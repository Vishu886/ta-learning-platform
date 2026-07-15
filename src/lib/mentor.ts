/** Split lesson markdown into mentor sections by ## headings. */
export type LessonSection = {
  id: string;
  title: string;
  body: string;
};

const SECTION_ORDER = [
  "Explanation",
  "Analogy",
  "Visual analogy",
  "Game example",
  "Real game example",
  "Mini project",
  "Homework",
  "Quiz",
  "Interview prompts",
  "Interview questions",
  "Common mistakes",
  "Industry tips",
  "Tips & Tricks",
  "Tips & tricks",
  "References",
  "Steps",
  "Portfolio criteria",
];

function slug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function parseLessonSections(content: string): LessonSection[] {
  const lines = content.split(/\r?\n/);
  const sections: LessonSection[] = [];
  let current: LessonSection | null = null;

  for (const line of lines) {
    const match = /^##\s+(.+)$/.exec(line);
    if (match) {
      if (current) sections.push(current);
      const title = match[1]!.trim();
      current = { id: slug(title), title, body: "" };
      continue;
    }
    if (current) {
      current.body += (current.body ? "\n" : "") + line;
    }
  }
  if (current) sections.push(current);

  // Prefer known mentor order; append unknown sections at end
  const byTitle = new Map(sections.map((s) => [s.title.toLowerCase(), s]));
  const ordered: LessonSection[] = [];
  for (const title of SECTION_ORDER) {
    const found = byTitle.get(title.toLowerCase());
    if (found) {
      ordered.push(found);
      byTitle.delete(title.toLowerCase());
    }
  }
  for (const rest of byTitle.values()) ordered.push(rest);
  return ordered.length > 0
    ? ordered
    : [{ id: "content", title: "Lesson", body: content }];
}

export function quizIdForLesson(lessonId: string): string {
  return `quiz-${lessonId}`;
}
