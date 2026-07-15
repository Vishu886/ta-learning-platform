import { figuresForTopics, type CurriculumFigure } from "./diagrams";
import { lessons } from "./lessons";
import { knowledgeNotes } from "./knowledge-notes";
import {
  primersForTopics,
  synthesizeTopicReading,
  type TopicPrimer,
} from "./topic-chapters";
import type { WeekPlan } from "./types";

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
  furtherStudy: Array<{ label: string; href: string; kind: "mentor" | "notes" | "syllabus" }>;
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

  const prologue = `# Chapter ${week.week} — ${week.title}

This chapter is written like a technical art study book: read the sections, study the figures, work the example, then prove mastery with exercises and check questions.

**Learning outcome:** ${week.expectedOutcome}

You should finish this chapter able to explain the ideas to a producer in plain language, demonstrate them in-engine, and defend cost/quality tradeoffs with a capture. Plan roughly **${week.estimatedHours} hours** across the week (~3h/day focus blocks).

## Why this matters in production
${primers[0]?.reading.split("\n\n")[0] ?? ""}

Defects around *${week.topics.slice(0, 3).join(", ")}* are classic ship risks. Treat the mini-project as your lab: evidence or it did not happen.`;

  const syllabusDays = [
    `Day 1 — Read sections & figures; skim Mentor lessons (${mentorLessons.map((l) => l.title).join(", ") || "related mentor path"}). Journal 5 vocabulary terms.`,
    `Day 2 — Hands-on lab for primary topic “${week.topics[0]}”. Take before screenshots.`,
    `Day 3 — Continue build toward: ${week.miniProject}. Capture Frame Debugger or relevant inspector evidence.`,
    `Day 4 — Polish, measure, write portfolio WIP note: ${week.portfolioPiece}`,
    `Day 5 — Revision: ${week.revisionDay}. Answer interview prompts aloud. Create 5 flashcards from mistakes.`,
  ];

  const sections = primers.map((p) => ({
    title: p.title,
    reading: p.reading,
    analogy: p.analogy,
    workedExample: p.workedExample,
    checkQuestions: p.checkQuestions,
  }));

  const furtherStudy: WeekChapter["furtherStudy"] = [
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
        `Textbook drill: explain ${t} with a diagram on paper, then recreate the idea in-engine and photograph the result.`,
    ),
  ];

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
    resources: week.resources,
    tipsAndTricks: week.tipsAndTricks,
    references: week.references,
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
  const tips = chapter.tipsAndTricks
    .map((t) => `- **${t.tip}** — ${t.why}`)
    .join("\n");
  const refs = chapter.references
    .map((r) => `- ${r.url ? `[${r.title}](${r.url})` : r.title} (${r.type})`)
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
