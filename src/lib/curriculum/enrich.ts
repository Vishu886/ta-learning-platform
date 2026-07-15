import { bookCiteToReference, furtherReadingForMonth } from "./book-library";
import { figureForNoteId } from "./diagrams";
import { primersForTopics } from "./topic-chapters";
import { refsForTopics, tipsForTopics } from "./tips-index";
import type {
  KnowledgeNote,
  KnowledgeNoteInput,
  LessonBlock,
  LessonBlockInput,
  ProjectBrief,
  ProjectBriefInput,
  Reference,
  TipTrick,
  WeekPlan,
  WeekPlanInput,
} from "./types";

function deepenProse(existing: string, appendix: string): string {
  if (existing.includes(appendix.slice(0, 48))) return existing;
  return `${existing.trim()}\n\n${appendix.trim()}`;
}

function mergeTips(existing: TipTrick[] | undefined, generated: TipTrick[]): TipTrick[] {
  const out: TipTrick[] = [...(existing ?? [])];
  const seen = new Set(out.map((t) => t.tip));
  for (const tip of generated) {
    if (!seen.has(tip.tip)) {
      out.push(tip);
      seen.add(tip.tip);
    }
  }
  return out.slice(0, 5);
}

function mergeRefs(existing: Reference[] | undefined, generated: Reference[]): Reference[] {
  const map = new Map<string, Reference>();
  for (const ref of [...(existing ?? []), ...generated]) {
    map.set(ref.url ?? ref.title, ref);
  }
  return [...map.values()].slice(0, 8);
}

function normalizeResourceType(type: string): Reference["type"] {
  const t = type.toLowerCase();
  if (t.includes("video")) return "video";
  if (t.includes("book")) return "book";
  if (t.includes("tool")) return "tool";
  if (t.includes("article") || t.includes("blog") || t.includes("course")) return "article";
  return "docs";
}

const TOPIC_RESOURCE_BANK: Record<string, Reference[]> = {
  unity: [
    {
      title: "Unity Manual",
      url: "https://docs.unity3d.com/Manual/index.html",
      type: "docs",
    },
    {
      title: "Unity Learn",
      url: "https://learn.unity.com/",
      type: "article",
    },
  ],
  shader: [
    {
      title: "Catlike Coding — Rendering",
      url: "https://catlikecoding.com/unity/tutorials/rendering/",
      type: "article",
      author: "Jasper Flick",
    },
    {
      title: "LearnOpenGL — Shaders",
      url: "https://learnopengl.com/Getting-started/Shaders",
      type: "article",
    },
  ],
  unreal: [
    {
      title: "Unreal Engine Documentation",
      url: "https://dev.epicgames.com/documentation/unreal-engine/",
      type: "docs",
    },
  ],
  houdini: [
    {
      title: "SideFX — Houdini for Games",
      url: "https://www.sidefx.com/docs/houdini/games/index.html",
      type: "docs",
    },
  ],
  profiling: [
    {
      title: "Unity Profiler",
      url: "https://docs.unity3d.com/Manual/Profiler.html",
      type: "docs",
    },
    {
      title: "RenderDoc",
      url: "https://renderdoc.org/",
      type: "tool",
    },
  ],
  vfx: [
    {
      title: "Unity Visual Effect Graph",
      url: "https://docs.unity3d.com/Packages/com.unity.visualeffectgraph@latest",
      type: "docs",
    },
  ],
  lighting: [
    {
      title: "LearnOpenGL — Lighting",
      url: "https://learnopengl.com/Lighting/Basic-Lighting",
      type: "article",
    },
  ],
  default: [
    {
      title: "Unity Manual",
      url: "https://docs.unity3d.com/Manual/index.html",
      type: "docs",
    },
    {
      title: "RenderDoc",
      url: "https://renderdoc.org/",
      type: "tool",
    },
  ],
};

function resourcesForTopics(topics: string[]): Reference[] {
  const hay = topics.join(" ").toLowerCase();
  const keys = Object.keys(TOPIC_RESOURCE_BANK).filter(
    (key) => key !== "default" && hay.includes(key),
  );
  const picked = keys.length > 0 ? keys : ["default"];
  const map = new Map<string, Reference>();
  for (const key of picked) {
    for (const ref of TOPIC_RESOURCE_BANK[key] ?? []) {
      map.set(ref.url ?? ref.title, ref);
    }
  }
  return [...map.values()].slice(0, 4);
}

export function enrichLesson(lesson: LessonBlockInput): LessonBlock {
  const topicKey = `${lesson.topicPath} ${lesson.title}`;
  const primers = primersForTopics([lesson.title, lesson.topicPath]);
  let explanation = lesson.explanation;
  for (const primer of primers.slice(0, 2)) {
    explanation = deepenProse(
      explanation,
      `## Textbook reading — ${primer.title}\n\n${primer.reading}\n\n**Analogy:** ${primer.analogy}\n\n**Worked example:** ${primer.workedExample}`,
    );
  }
  return {
    ...lesson,
    explanation,
    tipsAndTricks: mergeTips(lesson.tipsAndTricks, tipsForTopics(topicKey)),
    references: mergeRefs(lesson.references, refsForTopics(topicKey)),
  };
}

export function enrichWeek(week: WeekPlanInput): WeekPlan {
  const topicKey = `${week.title} ${week.topics.join(" ")}`;
  const normalizedResources: Reference[] = week.resources.map((r) => ({
    title: r.title,
    url: r.url,
    author: r.author,
    type: normalizeResourceType(r.type),
  }));
  const withUrls = normalizedResources.map((r) => {
    if (r.url) return r;
    const bank = resourcesForTopics([...week.topics, week.title]);
    const match = bank.find((b) => b.title.toLowerCase().includes(r.title.toLowerCase().slice(0, 8)));
    return match ? { ...r, url: match.url } : { ...r, ...(bank[0] ?? {}) };
  });
  const resources = mergeRefs(withUrls, resourcesForTopics([...week.topics, week.title]));
  const bookRefs = furtherReadingForMonth(week.month).map(bookCiteToReference);
  return {
    ...week,
    resources,
    tipsAndTricks: mergeTips(week.tipsAndTricks, tipsForTopics(topicKey)),
    references: mergeRefs(week.references, [...refsForTopics(topicKey), ...bookRefs]),
  };
}

export function enrichNote(note: KnowledgeNoteInput): KnowledgeNote {
  const topicKey = `${note.folder} ${note.title} ${note.tags.join(" ")}`;
  const primers = primersForTopics([note.title, note.folder, ...note.tags]);
  const primer = primers[0];
  const figure = figureForNoteId(note.id);

  let beginner = note.beginner;
  let intermediate = note.intermediate;
  let advanced = note.advanced;

  if (primer) {
    beginner = deepenProse(
      beginner,
      `### Study notes\n${primer.reading.split("\n\n")[0]}\n\n**Analogy:** ${primer.analogy}`,
    );
    intermediate = deepenProse(
      intermediate,
      `### Going deeper\n${primer.reading.split("\n\n").slice(1).join("\n\n") || primer.reading}\n\n**Worked example:** ${primer.workedExample}`,
    );
    advanced = deepenProse(
      advanced,
      `### Mastery checks\n${primer.checkQuestions.map((c) => `- ${c.q} → ${c.a}`).join("\n")}`,
    );
  }

  return {
    ...note,
    beginner,
    intermediate,
    advanced,
    imageUrl: note.imageUrl ?? figure?.src,
    imageCaption: note.imageCaption ?? figure?.caption,
    tipsAndTricks: mergeTips(note.tipsAndTricks, tipsForTopics(topicKey)),
    references: mergeRefs(note.references, refsForTopics(topicKey)),
  };
}

export function enrichProject(project: ProjectBriefInput): ProjectBrief {
  const topicKey = `${project.title} ${project.conceptIntroduced} ${project.difficulty}`;
  return {
    ...project,
    tipsAndTricks: mergeTips(project.tipsAndTricks, tipsForTopics(topicKey)),
    references: mergeRefs(project.references, refsForTopics(topicKey)),
  };
}
