export type JournalFieldType = "text" | "textarea" | "number" | "tags" | "select";

export type JournalField = {
  id: string;
  label: string;
  type: JournalFieldType;
  placeholder?: string;
  required?: boolean;
  options?: string[];
  helper?: string;
};

/** Daily learning journal — captures mentor loop + production reflexes. */
export const journalTemplate: {
  title: string;
  description: string;
  fields: JournalField[];
  reflectionPrompts: string[];
} = {
  title: "TA Daily Learning Journal",
  description:
    "Log what you studied, what broke, what you measured, and what you will teach tomorrow. This becomes interview ammunition and a personal wiki over 12 months.",
  fields: [
    {
      id: "date",
      label: "Date",
      type: "text",
      placeholder: "YYYY-MM-DD",
      required: true,
    },
    {
      id: "focusMinutes",
      label: "Focused minutes",
      type: "number",
      placeholder: "180",
      required: true,
      helper: "Aim ~3h/day on the year roadmap.",
    },
    {
      id: "topics",
      label: "Topics covered",
      type: "tags",
      placeholder: "shaders, URP, profiling",
      required: true,
    },
    {
      id: "lessonOrWeek",
      label: "Lesson / roadmap week",
      type: "text",
      placeholder: "lesson-shader-graph or week-12",
    },
    {
      id: "whatILearned",
      label: "What I learned (simple words)",
      type: "textarea",
      placeholder: "Explain it like you are mentoring a junior artist…",
      required: true,
    },
    {
      id: "analogy",
      label: "Analogy I will reuse",
      type: "textarea",
      placeholder: "e.g. Draw calls are restaurant orders to the kitchen…",
    },
    {
      id: "handsOn",
      label: "What I built / measured",
      type: "textarea",
      placeholder: "Scene, shader, capture, HDA, notebook — include numbers",
      required: true,
    },
    {
      id: "mistakes",
      label: "Mistakes & dead ends",
      type: "textarea",
      placeholder: "What burned time? What will Future-You avoid?",
    },
    {
      id: "profilerNotes",
      label: "Profiler / frame capture notes",
      type: "textarea",
      placeholder: "CPU vs GPU bound? Batches? Overdraw? ms numbers?",
    },
    {
      id: "interviewDrill",
      label: "Interview question practiced",
      type: "textarea",
      placeholder: "Prompt + your spoken answer summary",
    },
    {
      id: "confidence",
      label: "Confidence (1–5)",
      type: "select",
      options: ["1", "2", "3", "4", "5"],
      required: true,
    },
    {
      id: "tomorrow",
      label: "Tomorrow’s next step",
      type: "textarea",
      placeholder: "One concrete next lesson, refactor, or portfolio polish",
      required: true,
    },
    {
      id: "mood",
      label: "Energy / blockers",
      type: "select",
      options: ["sharp", "steady", "tired", "blocked"],
    },
  ],
  reflectionPrompts: [
    "Could I teach today’s concept in 90 seconds without jargon?",
    "Did I change one production habit (naming, budgets, capture evidence)?",
    "Is there a portfolio screenshot or GIF from today worth keeping?",
    "What reference (docs/tutorial) actually unlocked understanding?",
  ],
};

export type JournalEntryValues = Record<string, string | number | string[]>;
