import { lessons, projects } from "@/lib/curriculum";
import { createEntity } from "../repository";
import type { Course, Lesson } from "../types";
import { lessonToMarkdown, projectToChallengePrompt, slugify } from "./helpers";

const PILLAR_META: Record<
  string,
  { category: string; difficulty: Course["difficulty"]; hours: number }
> = {
  Fundamentals: { category: "Fundamentals", difficulty: "beginner", hours: 8 },
  Unity: { category: "Unity", difficulty: "beginner", hours: 10 },
  Rendering: { category: "Rendering", difficulty: "intermediate", hours: 10 },
  Shaders: { category: "Shaders", difficulty: "intermediate", hours: 12 },
  "Shader Graph": { category: "Shaders", difficulty: "intermediate", hours: 10 },
  HLSL: { category: "Shaders", difficulty: "advanced", hours: 12 },
  "VFX Graph": { category: "VFX", difficulty: "intermediate", hours: 10 },
  Particles: { category: "VFX", difficulty: "intermediate", hours: 8 },
  Lighting: { category: "Rendering", difficulty: "intermediate", hours: 8 },
  Optimization: { category: "Optimization", difficulty: "advanced", hours: 10 },
  Profiling: { category: "Optimization", difficulty: "advanced", hours: 8 },
  "Editor Scripting": { category: "Tooling", difficulty: "intermediate", hours: 10 },
  Python: { category: "Scripting", difficulty: "intermediate", hours: 8 },
  "C#": { category: "Scripting", difficulty: "intermediate", hours: 10 },
  Git: { category: "Pipeline", difficulty: "beginner", hours: 6 },
  "Build Pipeline": { category: "Pipeline", difficulty: "intermediate", hours: 8 },
  "Asset Pipeline": { category: "Pipeline", difficulty: "intermediate", hours: 8 },
  "Procedural Generation": {
    category: "Procedural",
    difficulty: "advanced",
    hours: 10,
  },
  Houdini: { category: "Houdini", difficulty: "advanced", hours: 14 },
  Unreal: { category: "Unreal", difficulty: "intermediate", hours: 12 },
  Niagara: { category: "Unreal", difficulty: "advanced", hours: 10 },
  Materials: { category: "Unreal", difficulty: "intermediate", hours: 8 },
  PCG: { category: "Unreal", difficulty: "advanced", hours: 8 },
  Portfolio: { category: "Career", difficulty: "intermediate", hours: 8 },
  "Interview Preparation": {
    category: "Career",
    difficulty: "intermediate",
    hours: 10,
  },
};

function difficultyFromProject(value: string): Course["difficulty"] {
  if (value.includes("expert")) return "expert";
  if (value.includes("advanced")) return "advanced";
  if (value.includes("intermediate")) return "intermediate";
  return "beginner";
}

export function buildCoursesSeed(): { courses: Course[]; lessons: Lesson[] } {
  const courses: Course[] = [];
  const lessonEntities: Lesson[] = [];

  const pillars = [...new Set(lessons.map((l) => l.topicPath.split("/")[0]!))];

  pillars.forEach((pillar, index) => {
    const meta = PILLAR_META[pillar] ?? {
      category: pillar,
      difficulty: "intermediate" as const,
      hours: 8,
    };
    const courseId = `course-${slugify(pillar)}`;
    const pillarLessons = lessons
      .filter((l) => l.topicPath.startsWith(`${pillar}/`))
      .sort((a, b) => a.order - b.order);

    courses.push(
      createEntity({
        id: courseId,
        title: `${pillar} — Mentor Track`,
        description: `Guided mentor lessons for ${pillar}: explanation, analogies, game examples, mini projects, homework, quizzes, interview prompts, mistakes, and industry tips.`,
        category: meta.category,
        difficulty: meta.difficulty,
        estimatedHours: meta.hours,
        sortOrder: index,
      }),
    );

    pillarLessons.forEach((lesson, lessonIndex) => {
      lessonEntities.push(
        createEntity({
          id: lesson.id,
          courseId,
          title: lesson.title,
          content: lessonToMarkdown(lesson),
          completed: false,
          sortOrder: lessonIndex,
        }),
      );
    });
  });

  const projectsCourseId = "course-build-20-projects";
  courses.push(
    createEntity({
      id: projectsCourseId,
      title: "Build 20 Portfolio Projects",
      description:
        "Dungeon Raider–style guided builds: mentor explains the task, you execute, then review against portfolio criteria. Progressive beginner → production TA.",
      category: "Projects",
      difficulty: "beginner",
      estimatedHours: 120,
      sortOrder: courses.length,
    }),
  );

  projects
    .slice()
    .sort((a, b) => a.order - b.order)
    .forEach((project, index) => {
      lessonEntities.push(
        createEntity({
          id: `lesson-${project.id}`,
          courseId: projectsCourseId,
          title: `${String(project.order).padStart(2, "0")}. ${project.title}`,
          content: `# ${project.title}

## Explanation
${project.brief}

## Visual analogy
Treat this like a mentor session: one step at a time. Do not skip ahead until the current step is playable or reviewable.

## Real game example
Concept focus: **${project.conceptIntroduced}**

## Mini project
Complete the full guided build below and package it for portfolio review.

## Homework
- Record a 20–30s capture of the best moments
- Write a short README: problem, approach, metrics
- List three things you would improve next sprint

## Quiz
Self-check: Can you explain every pipeline choice to a producer in plain language?

## Interview questions
- Walk me through this project as if I am a hiring TA lead.
- Where did you spend the performance budget?
- What would break if an artist duplicated your materials carelessly?

## Common mistakes
- Shipping pretty screenshots without a playable loop
- Skipping documentation and import settings
- Ignoring portfolio criteria until the end

## Industry tips
- Ship a vertical slice early; iterate from feedback
- Measure before polishing
- Keep a changelog of art-tech decisions

## Guided steps
${projectToChallengePrompt(project)}

**Difficulty:** ${project.difficulty}
`,
          completed: false,
          sortOrder: index,
        }),
      );
    });

  // Ensure difficulty metadata for projects course scales with content
  const mid = projects[Math.floor(projects.length / 2)];
  const projectsCourse = courses.find((c) => c.id === projectsCourseId);
  if (projectsCourse && mid) {
    projectsCourse.difficulty = difficultyFromProject(mid.difficulty);
  }

  return { courses, lessons: lessonEntities };
}
