import { lessons } from "@/lib/curriculum";
import { createEntity } from "../repository";
import type { Question, Quiz } from "../types";
import { slugify } from "./helpers";

export function buildQuizzesSeed(): { quizzes: Quiz[]; questions: Question[] } {
  const quizzes: Quiz[] = [];
  const questions: Question[] = [];

  for (const lesson of lessons) {
    const quizId = `quiz-${lesson.id.replace(/^lesson-/, "")}`;
    const pillar = lesson.topicPath.split("/")[0] ?? "General";

    quizzes.push(
      createEntity({
        id: quizId,
        title: `Check: ${lesson.title}`,
        description: `Mentor quiz after "${lesson.title}" (${lesson.topicPath}).`,
        tags: [slugify(pillar), "mentor", lesson.id],
      }),
    );

    lesson.quiz.forEach((item, index) => {
      const isTF =
        item.options.length === 2 &&
        item.options.map((o) => o.toLowerCase()).includes("true") &&
        item.options.map((o) => o.toLowerCase()).includes("false");

      questions.push(
        createEntity({
          id: `q-${lesson.id}-${index + 1}`,
          quizId,
          type: isTF ? "true_false" : "multiple_choice",
          prompt: item.q,
          options: item.options,
          correctAnswer: item.answer,
          explanation: item.explain,
          imageUrl: null,
          codeLanguage: null,
          tags: [slugify(pillar), lesson.id],
        }),
      );
    });
  }

  // Pillar compilation quizzes
  const pillars = [...new Set(lessons.map((l) => l.topicPath.split("/")[0]!))];
  pillars.forEach((pillar) => {
    const quizId = `quiz-pillar-${slugify(pillar)}`;
    const pillarLessons = lessons.filter((l) =>
      l.topicPath.startsWith(`${pillar}/`),
    );
    quizzes.push(
      createEntity({
        id: quizId,
        title: `${pillar} — Pillar Review`,
        description: `Mixed questions spanning the ${pillar} mentor track.`,
        tags: [slugify(pillar), "pillar-review"],
      }),
    );

    let qi = 0;
    for (const lesson of pillarLessons) {
      for (const item of lesson.quiz.slice(0, 2)) {
        qi += 1;
        questions.push(
          createEntity({
            id: `q-pillar-${slugify(pillar)}-${qi}`,
            quizId,
            type: "multiple_choice",
            prompt: item.q,
            options: item.options,
            correctAnswer: item.answer,
            explanation: item.explain,
            imageUrl: null,
            codeLanguage: null,
            tags: [slugify(pillar), "pillar-review"],
          }),
        );
      }
    }
  });

  return { quizzes, questions };
}
