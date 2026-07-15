import { buildInterviewBank } from "@/lib/curriculum/interview-expand";
import { createEntity } from "../repository";
import type { InterviewCategory, InterviewQuestion } from "../types";

function mapCategory(category: string): InterviewCategory {
  if (category === "unreal") return "unreal";
  const allowed: InterviewCategory[] = [
    "hr",
    "technical",
    "unity",
    "technical_artist",
    "shader",
    "coding",
    "behavioral",
    "unreal",
  ];
  return allowed.includes(category as InterviewCategory)
    ? (category as InterviewCategory)
    : "technical";
}

export function buildInterviewSeed(): InterviewQuestion[] {
  return buildInterviewBank().map((item) =>
    createEntity({
      id: item.id,
      category: mapCategory(item.category),
      prompt: item.prompt,
      sampleAnswer: item.sampleAnswer,
      yourAnswer: "",
      confidence: 1,
      tags: item.tags,
    }),
  );
}
