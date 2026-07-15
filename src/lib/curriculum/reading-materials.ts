import {
  bookCiteToReference,
  formatBookCite,
  furtherReadingForWeek,
  type BookPageCite,
} from "./book-library";
import { figuresForTopics, type CurriculumFigure } from "./diagrams";
import { lessons } from "./lessons";
import { knowledgeNotes } from "./knowledge-notes";
import {
  primersForTopics,
  synthesizeTopicReading,
  type TopicPrimer,
} from "./topic-chapters";
import type { Reference, WeekPlan } from "./types";

export type BookCheck = { q: string; a: string };

export type WeekChapter = {
  id: string;
  week: number;
  month: number;
  chapterTitle: string;
  estimatedHours: number;
  difficulty: WeekPlan["difficulty"];
  /** Opening essay for the chapter. */
  prologue: string;
  /** Day-by-day style study plan (book “how to use this chapter”). */
  syllabusDays: string[];
  sections: Array<{
    title: string;
    reading: string;
    analogy: string;
    workedExample: string;
    checkQuestions: BookCheck[];
  }>;
  figures: CurriculumFigure[];
  exercises: string[];
  miniProject: string;
  portfolioPiece: string;
  interviewQuestions: string[];
  revisionDay: string;
  /** Deep links into Mentor / Notes. */
  furtherStudy: Array<{
    label: string;
    href: string;
    kind: "mentor" | "notes" | "syllabus" | "roadmap";
  }>;
  /** Page-cited shelf from local TA study books. */
  furtherReading: BookPageCite[];
  resources: WeekPlan["resources"];
  tipsAndTricks: WeekPlan["tipsAndTricks"];
  references: WeekPlan["references"];
  expectedOutcome: string;
};

function scoreLesson(week: WeekPlan, lessonTitle: string, topicPath: string): number {
  const hay = `${week.title} ${week.topics.join(" ")}`.toLowerCase();
  const needle = `${lessonTitle} ${topicPath}`.toLowerCase();
  let score = 0;
  for (const part of needle.split(/[\s/]+/).filter((p) => p.length > 3)) {
    if (hay.includes(part)) score += 1;
  }
  return score;
}

function relatedLessons(week: WeekPlan) {
  return [...lessons]
    .map((l) => ({ lesson: l, score: scoreLesson(week, l.title, l.topicPath) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.lesson);
}

function relatedNotes(week: WeekPlan) {
  const hay = `${week.title} ${week.topics.join(" ")}`.toLowerCase();
  return knowledgeNotes
    .filter((n) => {
      const blob = `${n.title} ${n.folder} ${n.tags.join(" ")}`.toLowerCase();
      return week.topics.some((t) => blob.includes(t.toLowerCase().slice(0, 5))) ||
        hay.split(/\s+/).some((w) => w.length > 4 && blob.includes(w));
    })
    .slice(0, 4);
}

function collectPrimers(week: WeekPlan): TopicPrimer[] {
  const matched = primersForTopics(week.topics);
  const usedTitles = new Set(matched.map((m) => m.title));
  const out = [...matched];

  for (const topic of week.topics) {
    const already = primersForTopics([topic]);
    if (already.length === 0) {
      const synth = synthesizeTopicReading(topic, week.title);
      if (!usedTitles.has(synth.title)) {
        out.push(synth);
        usedTitles.add(synth.title);
      }
    } else {
      for (const p of already) {
        if (!usedTitles.has(p.title)) {
          out.push(p);
          usedTitles.add(p.title);
        }
      }
    }
  }

  // Guarantee at least one dense section
  if (out.length === 0) {
    out.push(synthesizeTopicReading(week.title, week.title));
  }
  return out.slice(0, 5);
}

/** Build a textbook-style chapter for one week of the year plan. */
export function buildWeekChapter(week: WeekPlan): WeekChapter {
  const primers = collectPrimers(week);
  const figures = figuresForTopics([week.title, ...week.topics]);
  const mentorLessons = relatedLessons(week);
  const notes = relatedNotes(week);

  const furtherReading = furtherReadingForWeek(week.week, week.month);
  const shelfPreview = furtherReading
    .slice(0, 2)
    .map((c) => formatBookCite(c))
    .join("; ");

  const prologue = `# Chapter ${week.week} — ${week.title}

This chapter is written like a technical art study book — explain it clearly enough for a curious 15-year-old, then level up into production TA language (budgets, draw calls, pipelines, artist tools).

**Learning outcome:** ${week.expectedOutcome}

Finish able to explain ideas to a producer in plain language, demonstrate them in-engine, and defend cost/quality with a capture. Plan roughly **${week.estimatedHours} hours** (~3h/day focus blocks).

## Why this matters in production
${primers[0]?.reading.split("\n\n")[0] ?? ""}

Defects around *${week.topics.slice(0, 3).join(", ")}* are classic ship risks. Treat the mini-project as your lab: evidence or it didn’t happen.

## Study shelf (cite book + page)
Skim: ${shelfPreview || "see Further reading below"}. Prefer Holistic **3rd edition** when that book overlaps older Unity surveys.`;

  const syllabusDays = [
    `Day 1 — Read sections & figures; skim Mentor lessons (${mentorLessons.map((l) => l.title).join(", ") || "related mentor path"}). Journal 5 vocabulary terms. Peek Further reading pages.`,
    `Day 2 — Hands-on lab for primary topic “${week.topics[0]}”. Take before screenshots. “Try this in Unity…” note in journal.`,
    `Day 3 — Continue build toward: ${week.miniProject}. Capture Frame Debugger or relevant inspector evidence.`,
    `Day 4 — Polish, measure, write portfolio WIP note: ${week.portfolioPiece}`,
    `Day 5 — Revision: ${week.revisionDay}. Answer interview prompts aloud. Create 5 flashcards from mistakes. Cite one book page you actually used.`,
  ];

  const sections = primers.map((p) => ({
    title: p.title,
    reading: p.reading,
    analogy: p.analogy,
    workedExample: p.workedExample,
    checkQuestions: p.checkQuestions,
  }));

  const furtherStudy: WeekChapter["furtherStudy"] = [
    {
      label: `Roadmap: Week ${week.week}`,
      href: `/roadmap/`,
      kind: "roadmap" as const,
    },
    ...mentorLessons.map((l) => ({
      label: `Mentor: ${l.title}`,
      href: `/mentor/?lesson=${encodeURIComponent(l.id)}`,
      kind: "mentor" as const,
    })),
    ...notes.map((n) => ({
      label: `Notes: ${n.title}`,
      href: `/notes/?note=${encodeURIComponent(n.id)}`,
      kind: "notes" as const,
    })),
    {
      label: "Open full syllabus TOC",
      href: `/syllabus/?week=${encodeURIComponent(week.id)}`,
      kind: "syllabus" as const,
    },
  ];

  const exercises = [
    ...week.exercises,
    ...week.topics.slice(0, 2).map(
      (t) =>
        `Textbook drill: explain ${t} like you’re teaching a 15-year-old, then recreate it in-engine and photograph the result.`,
    ),
    ...(furtherReading[0]
      ? [
          `Shelf drill: open ${formatBookCite(furtherReading[0])} and write five flashcards in your own words (no long copy-paste).`,
        ]
      : []),
  ];

  const bookRefs: Reference[] = furtherReading.map(bookCiteToReference);
  const references = (() => {
    const map = new Map<string, Reference>();
    for (const ref of [...week.references, ...bookRefs]) {
      map.set(ref.url ?? ref.title, ref);
    }
    return [...map.values()];
  })();

  return {
    id: week.id,
    week: week.week,
    month: week.month,
    chapterTitle: week.title,
    estimatedHours: week.estimatedHours,
    difficulty: week.difficulty,
    prologue,
    syllabusDays,
    sections,
    figures,
    exercises,
    miniProject: week.miniProject,
    portfolioPiece: week.portfolioPiece,
    interviewQuestions: week.interviewQuestions,
    revisionDay: week.revisionDay,
    furtherStudy,
    furtherReading,
    resources: week.resources,
    tipsAndTricks: week.tipsAndTricks,
    references,
    expectedOutcome: week.expectedOutcome,
  };
}

/** Plain markdown dump for IndexedDB seed descriptions. */
export function weekChapterToMarkdown(chapter: WeekChapter): string {
  const sections = chapter.sections
    .map(
      (s) => `## ${s.title}

${s.reading}

### Analogy
${s.analogy}

### Worked example
${s.workedExample}

### Check your understanding
${s.checkQuestions.map((c) => `- **Q:** ${c.q}\n  - **A:** ${c.a}`).join("\n")}
`,
    )
    .join("\n");

  const figures = chapter.figures
    .map((f) => `- ![${f.title}](${f.src})\n  ${f.caption}`)
    .join("\n");

  const days = chapter.syllabusDays.map((d) => `- ${d}`).join("\n");
  const ex = chapter.exercises.map((e) => `- ${e}`).join("\n");
  const interview = chapter.interviewQuestions.map((q) => `- ${q}`).join("\n");
  const further = chapter.furtherStudy.map((f) => `- [${f.label}](${f.href})`).join("\n");
  const shelf = chapter.furtherReading
    .map((c) => `- ${formatBookCite(c)} — ${c.note}`)
    .join("\n");
  const tips = chapter.tipsAndTricks
    .map((t) => `- **${t.tip}** — ${t.why}`)
    .join("\n");
  const refs = chapter.references
    .map((r) => `- ${r.url ? `[${r.title}](${r.url})` : r.title}${r.author ? ` — ${r.author}` : ""} (${r.type})`)
    .join("\n");
  const resources = chapter.resources
    .map((r) => `- ${r.url ? `[${r.title}](${r.url})` : r.title} (${r.type})`)
    .join("\n");

  return `${chapter.prologue}

## How to study this chapter
${days}

## Reference figures
${figures}

${sections}

## Labs & exercises
${ex}

## Mini project
${chapter.miniProject}

## Portfolio piece
${chapter.portfolioPiece}

## Interview prompts
${interview}

## Further study
${further}

## Further reading (book + pages)
${shelf || "- (no shelf entries)"}

## Tips
${tips || "- Capture before/after evidence for every non-trivial change."}

## Resources
${resources}

## References
${refs}
`;
}

export function buildAllWeekChapters(weeks: WeekPlan[]): WeekChapter[] {
  return weeks.map(buildWeekChapter);
}
