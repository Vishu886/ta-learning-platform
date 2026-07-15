import { projects } from "@/lib/curriculum";
import { createEntity } from "../repository";
import type { Challenge, ChallengeType, Project, ProjectTask } from "../types";
import { projectToChallengePrompt } from "./helpers";

function challengeType(concept: string, title: string): ChallengeType {
  const hay = `${concept} ${title}`.toLowerCase();
  if (hay.includes("houdini") || hay.includes("hda")) return "houdini";
  if (hay.includes("unreal") || hay.includes("niagara") || hay.includes("pcg"))
    return "unreal";
  if (hay.includes("shader") || hay.includes("hlsl") || hay.includes("material"))
    return "shader";
  if (hay.includes("c#") || hay.includes("python") || hay.includes("script"))
    return "coding";
  return "unity";
}

function mapDifficulty(
  value: string,
): Challenge["difficulty"] {
  if (value.includes("expert")) return "expert";
  if (value.includes("advanced")) return "advanced";
  if (value.includes("intermediate")) return "intermediate";
  return "beginner";
}

export function buildChallengesSeed(): Challenge[] {
  return projects.map((project) =>
    createEntity({
      id: `chal-${project.id}`,
      type: challengeType(project.conceptIntroduced, project.title),
      title: project.title,
      prompt: projectToChallengePrompt(project),
      difficulty: mapDifficulty(project.difficulty),
      tags: ["portfolio", "guided", `order-${project.order}`],
      solutionNotes:
        "Mentor review: check portfolio criteria, metrics evidence, and README clarity before marking complete.",
    }),
  );
}

export function buildProjectsSeed(): {
  projects: Project[];
  projectTasks: ProjectTask[];
} {
  const projectEntities: Project[] = [];
  const projectTasks: ProjectTask[] = [];

  projects.forEach((project, index) => {
    const projectId = `kanban-${project.id}`;
    projectEntities.push(
      createEntity({
        id: projectId,
        title: project.title,
        description: `${project.brief}\n\nConcept: ${project.conceptIntroduced}`,
        status: index === 0 ? "in_progress" : "backlog",
        priority: index < 3 ? "high" : index < 10 ? "medium" : "low",
        labels: ["portfolio", mapDifficulty(project.difficulty)],
        progress: 0,
        deadline: null,
      }),
    );

    project.steps.forEach((step, stepIndex) => {
      projectTasks.push(
        createEntity({
          id: `pt-${project.id}-${stepIndex + 1}`,
          projectId,
          title: step,
          done: false,
          sortOrder: stepIndex,
        }),
      );
    });
  });

  return { projects: projectEntities, projectTasks };
}
