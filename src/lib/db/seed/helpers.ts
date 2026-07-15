import type { LessonBlock, Reference, TipTrick } from "@/lib/curriculum/types";
import { journalTemplate } from "@/lib/curriculum/journal-template";

export const dueNow = () => new Date().toISOString();

function formatTips(tips: TipTrick[]): string {
  if (!tips?.length) return "_See industry tips above._";
  return tips
    .map(
      (t) =>
        `- **${t.tip}** — ${t.why}${
          t.references?.length
            ? ` (${t.references.map((r) => r.title).join(", ")})`
            : ""
        }`,
    )
    .join("\n");
}

function formatRefs(refs: Reference[]): string {
  if (!refs?.length) return "- Official engine docs for this topic";
  return refs
    .map((r) => `- [${r.title}](${r.url ?? "#"}) (${r.type}${r.author ? ` · ${r.author}` : ""})`)
    .join("\n");
}

/** Encode mentor lesson sections as markdown for IndexedDB Lesson.content. */
export function lessonToMarkdown(lesson: LessonBlock): string {
  const homework = lesson.homework.map((h) => `- ${h}`).join("\n");
  const interview = lesson.interviewQs.map((q) => `- ${q}`).join("\n");
  const mistakes = lesson.commonMistakes.map((m) => `- ${m}`).join("\n");
  const tips = lesson.industryTips.map((t) => `- ${t}`).join("\n");
  const quizPreview = lesson.quiz
    .map(
      (item, i) =>
        `${i + 1}. **${item.q}**\n   - Options: ${item.options.join(" | ")}\n   - Answer: ${item.answer}`,
    )
    .join("\n");

  return `# ${lesson.title}

> Topic path: \`${lesson.topicPath}\` · ~${lesson.estimatedMinutes} min

## Explanation
${lesson.explanation}

## Visual analogy
${lesson.analogy}

## Real game example
${lesson.gameExample}

## Mini project
${lesson.miniProject}

## Homework
${homework}

## Quiz
Use the linked quiz in Mentor/Quiz to check understanding.

${quizPreview}

## Interview questions
${interview}

## Common mistakes
${mistakes}

## Industry tips
${tips}

## Tips & tricks
${formatTips(lesson.tipsAndTricks)}

## References
${formatRefs(lesson.references)}
`;
}

export function knowledgeNoteToMarkdown(note: {
  title: string;
  beginner: string;
  intermediate: string;
  advanced: string;
  diagram: string;
  imageUrl?: string;
  imageCaption?: string;
  interviewQuestions: string[];
  examples: string[];
  tipsAndTricks?: TipTrick[];
  references?: Reference[];
}): string {
  const interview = note.interviewQuestions.map((q) => `- ${q}`).join("\n");
  const examples = note.examples.map((e) => `- ${e}`).join("\n");
  const figure = note.imageUrl
    ? `\n## Reference figure\n![${note.title}](${note.imageUrl})\n${note.imageCaption ?? ""}\n`
    : "";

  return `# ${note.title}

## Beginner
${note.beginner}

## Intermediate
${note.intermediate}

## Advanced
${note.advanced}
${figure}
## Diagram
\`\`\`
${note.diagram}
\`\`\`

## Interview questions
${interview}

## Examples
${examples}

## Tips & tricks
${formatTips(note.tipsAndTricks ?? [])}

## References
${formatRefs(note.references ?? [])}
`;
}

export function weekToDescription(week: {
  objectives: string[];
  topics: string[];
  resources: { title: string; url?: string; type: string }[];
  exercises: string[];
  miniProject: string;
  portfolioPiece: string;
  revisionDay: string;
  interviewQuestions: string[];
  expectedOutcome: string;
  estimatedHours: number;
  tipsAndTricks?: TipTrick[];
  references?: Reference[];
}): string {
  return [
    `**Expected outcome:** ${week.expectedOutcome}`,
    `**Estimated hours:** ${week.estimatedHours} (~3h/day)`,
    "",
    "### Objectives",
    ...week.objectives.map((o) => `- ${o}`),
    "",
    "### Topics",
    ...week.topics.map((t) => `- ${t}`),
    "",
    "### Resources",
    ...week.resources.map(
      (r) => `- ${r.title} (${r.type})${r.url ? ` — ${r.url}` : ""}`,
    ),
    "",
    "### Exercises",
    ...week.exercises.map((e) => `- ${e}`),
    "",
    `### Mini project\n${week.miniProject}`,
    "",
    `### Portfolio piece\n${week.portfolioPiece}`,
    "",
    `### Revision day\n${week.revisionDay}`,
    "",
    "### Interview questions",
    ...week.interviewQuestions.map((q) => `- ${q}`),
    "",
    "### Tips & tricks",
    formatTips(week.tipsAndTricks ?? []),
    "",
    "### References",
    formatRefs(week.references ?? []),
  ].join("\n");
}

export function projectToChallengePrompt(project: {
  brief: string;
  steps: string[];
  portfolioCriteria: string[];
  conceptIntroduced: string;
  tipsAndTricks?: TipTrick[];
  references?: Reference[];
}): string {
  return [
    "## Mentor brief",
    project.brief,
    "",
    `**Concept introduced:** ${project.conceptIntroduced}`,
    "",
    "## Guided steps (explain → wait → review)",
    ...project.steps.map(
      (step, i) =>
        `${i + 1}. ${step}\n   - *Mentor:* Explain the task, then pause for you to execute before the next step.`,
    ),
    "",
    "## Portfolio criteria",
    ...project.portfolioCriteria.map((c) => `- ${c}`),
    "",
    "## Tips & tricks",
    formatTips(project.tipsAndTricks ?? []),
    "",
    "## References",
    formatRefs(project.references ?? []),
  ].join("\n");
}

export function journalTemplateMarkdown(): string {
  const fields = journalTemplate.fields
    .map(
      (f) =>
        `### ${f.label}\n${f.helper ? `_${f.helper}_\n` : ""}${
          f.type === "textarea" ? "\n\n" : "- "
        }`,
    )
    .join("\n");
  const prompts = journalTemplate.reflectionPrompts.map((p) => `- ${p}`).join("\n");
  return `# ${journalTemplate.title}

${journalTemplate.description}

${fields}

## Reflection prompts
${prompts}
`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
