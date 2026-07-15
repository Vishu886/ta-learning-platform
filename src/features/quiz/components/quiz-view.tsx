"use client";

import { useMemo, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useDatabase } from "@/components/providers/database-provider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  questionRepo,
  quizAttemptRepo,
  quizRepo,
  type Question,
  type Quiz,
} from "@/lib/db";
import { cn } from "@/lib/utils";

function QuizRunner({
  quiz,
  questions,
}: {
  quiz: Quiz;
  questions: Question[];
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    total: number;
    weakTags: string[];
  } | null>(null);

  const answered = Object.keys(answers).length;
  const percent = questions.length
    ? Math.round((answered / questions.length) * 100)
    : 0;

  async function submit() {
    let score = 0;
    const weakTags: string[] = [];
    for (const question of questions) {
      const given = answers[question.id] ?? "";
      if (given === question.correctAnswer) score += 1;
      else weakTags.push(...question.tags);
    }
    const uniqueWeak = [...new Set(weakTags)];
    await quizAttemptRepo.put({
      quizId: quiz.id,
      score,
      total: questions.length,
      answers,
      weakTags: uniqueWeak,
      completedAt: new Date().toISOString(),
    });
    setResult({ score, total: questions.length, weakTags: uniqueWeak });
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 md:px-6">
      <Link
        href="/quiz/"
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "gap-2")}
      >
        <ArrowLeft className="size-4" />
        All quizzes
      </Link>
      <header className="space-y-2">
        <h2 className="font-display text-3xl tracking-tight">{quiz.title}</h2>
        <p className="text-sm text-muted-foreground">{quiz.description}</p>
        <Progress value={percent} />
      </header>

      <div className="space-y-4">
        {questions.map((question, index) => {
          const chosen = answers[question.id];
          const correct = submitted && chosen === question.correctAnswer;
          const wrong = submitted && chosen && chosen !== question.correctAnswer;
          return (
            <div key={question.id} className="space-y-3 rounded-xl border p-4">
              <p className="text-sm font-medium">
                {index + 1}. {question.prompt}
              </p>
              <div className="space-y-2">
                {question.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    disabled={submitted}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [question.id]: option }))
                    }
                    className={cn(
                      "block w-full rounded-lg border px-3 py-2 text-left text-sm",
                      chosen === option && "border-foreground/40 bg-muted/40",
                      submitted &&
                        option === question.correctAnswer &&
                        "border-teal-500/50 bg-teal-500/10",
                      wrong &&
                        chosen === option &&
                        "border-red-500/40 bg-red-500/10",
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
              {submitted ? (
                <p className="whitespace-pre-line text-xs leading-relaxed text-muted-foreground">
                  {correct ? "Correct. " : "Review: "}
                  {question.explanation}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      {!submitted ? (
        <Button
          disabled={answered < questions.length}
          onClick={() => void submit()}
        >
          Submit attempt
        </Button>
      ) : result ? (
        <div className="space-y-3 rounded-xl border p-4">
          <p className="font-medium">
            Score: {result.score}/{result.total} (
            {Math.round((result.score / Math.max(1, result.total)) * 100)}%)
          </p>
          {result.weakTags.length ? (
            <div className="flex flex-wrap gap-1">
              {result.weakTags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No weak tags — strong pass.</p>
          )}
          <Link href="/mentor/" className={buttonVariants({ variant: "outline" })}>
            Back to Mentor
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export function QuizView() {
  const { status } = useDatabase();
  const searchParams = useSearchParams();
  const quizId = searchParams.get("id");

  const data = useLiveQuery(async () => {
    if (status !== "ready") return null;
    const [quizzes, questions] = await Promise.all([
      quizRepo.list(),
      questionRepo.list(),
    ]);
    return { quizzes, questions };
  }, [status]);

  const selected = useMemo(() => {
    if (!data || !quizId) return null;
    const quiz = data.quizzes.find((q) => q.id === quizId);
    if (!quiz) return null;
    return {
      quiz,
      questions: data.questions.filter((q) => q.quizId === quiz.id),
    };
  }, [data, quizId]);

  if (!data) {
    return (
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-8 md:px-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (selected) {
    return <QuizRunner quiz={selected.quiz} questions={selected.questions} />;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Practice
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">Quizzes</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Mentor lesson checks plus month-aligned topic quizzes — real multiple
          choice with explanations. Attempts stay local; weak tags feed Mentor.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {[...data.quizzes]
          .sort((a, b) => {
            const aMonth = a.tags.some((t) => t.startsWith("month-")) ? 0 : 1;
            const bMonth = b.tags.some((t) => t.startsWith("month-")) ? 0 : 1;
            if (aMonth !== bMonth) return aMonth - bMonth;
            return a.title.localeCompare(b.title);
          })
          .map((quiz) => {
          const count = data.questions.filter((q) => q.quizId === quiz.id).length;
          const isMonth = quiz.tags.some((t) => t.startsWith("month-"));
          return (
            <Link
              key={quiz.id}
              href={`/quiz/?id=${quiz.id}`}
              className="space-y-2 rounded-2xl border bg-card p-5 transition-colors hover:border-foreground/20"
            >
              <div className="flex flex-wrap gap-1">
                {isMonth ? (
                  <Badge variant="secondary">12-month plan</Badge>
                ) : (
                  <Badge variant="outline">Mentor</Badge>
                )}
                {quiz.tags
                  .filter((t) => t === "beginner" || t === "intermediate" || t === "advanced")
                  .map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
              </div>
              <h3 className="font-display text-2xl tracking-tight">{quiz.title}</h3>
              <p className="text-sm text-muted-foreground">{quiz.description}</p>
              <p className="text-xs text-muted-foreground">{count} questions</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
