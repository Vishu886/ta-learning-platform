"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import {
  Brain,
  CheckCircle2,
  GraduationCap,
  MessageSquare,
  RefreshCw,
} from "lucide-react";
import { TipsAndReferences } from "@/components/shared/tips-and-references";
import { useDatabase } from "@/components/providers/database-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { interviewBank, lessons } from "@/lib/curriculum";
import {
  mentorProgressRepo,
  settingsRepo,
  type MentorProgress,
} from "@/lib/db";
import { cn } from "@/lib/utils";

type MentorMode = "lesson" | "revision" | "interview";

type QuizPhase = "teach" | "ask" | "feedback" | "done";

function scoreAnswer(answer: string, expected: string, options: string[]): number {
  const normalized = answer.trim().toLowerCase();
  if (!normalized) return 0;
  if (normalized === expected.toLowerCase()) return 100;
  const matchedOption = options.find((o) => o.toLowerCase() === normalized);
  if (matchedOption === expected) return 100;
  if (expected.toLowerCase().includes(normalized) && normalized.length > 8) return 70;
  if (normalized.includes(expected.toLowerCase().slice(0, 12))) return 60;
  const overlap = expected
    .toLowerCase()
    .split(/\W+/)
    .filter((w) => w.length > 3 && normalized.includes(w)).length;
  if (overlap >= 2) return 50;
  return 25;
}

export function MentorView() {
  const { status } = useDatabase();
  const search = useSearchParams();
  const lessonParam = search.get("lesson");
  const paramLessonIndex = lessons.findIndex((l) => l.id === lessonParam);
  const [mode, setMode] = useState<MentorMode>("lesson");
  const [manualLessonIndex, setManualLessonIndex] = useState<number | null>(null);
  const lessonIndex =
    manualLessonIndex ?? (paramLessonIndex >= 0 ? paramLessonIndex : 0);
  const [phase, setPhase] = useState<QuizPhase>("teach");
  const [quizIndex, setQuizIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [lastScore, setLastScore] = useState<number | null>(null);
  const [sessionScores, setSessionScores] = useState<number[]>([]);
  const [interviewIndex, setInterviewIndex] = useState(0);

  const progressRows = useLiveQuery(async () => {
    if (status !== "ready") return null;
    return mentorProgressRepo.list();
  }, [status]);

  const lesson = lessons[lessonIndex] ?? lessons[0];
  const quiz = lesson?.quiz[quizIndex];
  const progressByLesson = useMemo(() => {
    const map = new Map<string, MentorProgress>();
    for (const row of progressRows ?? []) map.set(row.lessonId, row);
    return map;
  }, [progressRows]);

  const completedCount = [...progressByLesson.values()].filter(
    (p) => p.status === "completed",
  ).length;
  const avgScore =
    sessionScores.length === 0
      ? null
      : Math.round(sessionScores.reduce((a, b) => a + b, 0) / sessionScores.length);

  const weakAreas = useMemo(() => {
    const tags = new Map<string, number>();
    for (const row of progressByLesson.values()) {
      for (const tag of row.weakTags) {
        tags.set(tag, (tags.get(tag) ?? 0) + 1);
      }
    }
    return [...tags.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([tag]) => tag);
  }, [progressByLesson]);

  const nextHomework = lesson?.homework[0] ?? "Review flashcards for this topic.";

  const interviewPool = useMemo(() => {
    const cat = lesson?.topicPath.toLowerCase().includes("unreal")
      ? "unreal"
      : lesson?.topicPath.toLowerCase().includes("shader")
        ? "shader"
        : lesson?.topicPath.toLowerCase().includes("unity")
          ? "unity"
          : "technical_artist";
    const filtered = interviewBank.filter((q) => q.category === cat);
    return filtered.length > 0 ? filtered : interviewBank.slice(0, 40);
  }, [lesson]);

  const interviewItem = interviewPool[interviewIndex % interviewPool.length];

  async function persistProgress(partial: Partial<MentorProgress>) {
    if (!lesson) return;
    const existing = progressByLesson.get(lesson.id);
    const base =
      existing ??
      ({
        id: `mp-${lesson.id}`,
        lessonId: lesson.id,
        status: "available" as const,
        quizScore: null,
        weakTags: [],
        homeworkDone: false,
        lastAnswer: "",
        notes: "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        deletedAt: null,
      } satisfies MentorProgress);

    await mentorProgressRepo.update({
      ...base,
      ...partial,
      updatedAt: new Date().toISOString(),
    });
    await settingsRepo.set("mentor.currentLessonId", lesson.id);
  }

  function goToLesson(index: number) {
    setManualLessonIndex(index);
    setPhase("teach");
    setQuizIndex(0);
    setAnswer("");
    setLastScore(null);
    setSessionScores([]);
  }

  async function submitAnswer() {
    if (!lesson || !quiz) return;
    const score = scoreAnswer(answer, quiz.answer, quiz.options);
    setLastScore(score);
    setSessionScores((prev) => [...prev, score]);
    setPhase("feedback");

    const weakTags =
      score < 70
        ? Array.from(
            new Set([
              ...(progressByLesson.get(lesson.id)?.weakTags ?? []),
              lesson.topicPath.split("/")[0] ?? "general",
            ]),
          )
        : (progressByLesson.get(lesson.id)?.weakTags ?? []);

    await persistProgress({
      status: "in_progress",
      lastAnswer: answer,
      weakTags,
      quizScore: Math.round(
        [...sessionScores, score].reduce((a, b) => a + b, 0) / (sessionScores.length + 1),
      ),
    });
  }

  async function nextQuizOrFinish() {
    if (!lesson) return;
    if (quizIndex + 1 < lesson.quiz.length) {
      setQuizIndex((i) => i + 1);
      setAnswer("");
      setLastScore(null);
      setPhase("ask");
      return;
    }

    const finalScore =
      sessionScores.length === 0
        ? lastScore ?? 0
        : Math.round(sessionScores.reduce((a, b) => a + b, 0) / sessionScores.length);

    await persistProgress({
      status: "completed",
      quizScore: finalScore,
      homeworkDone: false,
    });

    // Unlock next lesson
    const next = lessons[lessonIndex + 1];
    if (next) {
      const nextExisting = progressByLesson.get(next.id);
      if (nextExisting && nextExisting.status === "locked") {
        await mentorProgressRepo.update({
          ...nextExisting,
          status: "available",
          updatedAt: new Date().toISOString(),
        });
      } else if (!nextExisting) {
        await mentorProgressRepo.put({
          id: `mp-${next.id}`,
          lessonId: next.id,
          status: "available",
          quizScore: null,
          weakTags: [],
          homeworkDone: false,
          lastAnswer: "",
          notes: "",
        });
      }
    }

    setPhase("done");
  }

  if (status !== "ready" || !lesson) {
    return (
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-8 md:px-6">
        <Skeleton className="h-10 w-56" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 md:px-6 md:py-10">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Permanent TA Mentor
          </p>
          <h2 className="font-display text-4xl tracking-tight md:text-5xl">Mentor</h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            One concept at a time — explanation, analogy, quiz, and production tips with real
            references. Modes: Lesson, Revision, Mock Interview.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["lesson", "Lesson", GraduationCap],
              ["revision", "Revision", RefreshCw],
              ["interview", "Mock Interview", MessageSquare],
            ] as const
          ).map(([id, label, Icon]) => (
            <Button
              key={id}
              size="sm"
              variant={mode === id ? "default" : "outline"}
              className="gap-2"
              onClick={() => setMode(id)}
            >
              <Icon className="size-4" />
              {label}
            </Button>
          ))}
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Topics done", value: `${completedCount}/${lessons.length}` },
          { label: "Session score", value: avgScore == null ? "—" : `${avgScore}%` },
          { label: "Next homework", value: nextHomework.slice(0, 42) + (nextHomework.length > 42 ? "…" : "") },
          {
            label: "Weak areas",
            value: weakAreas.length ? weakAreas.join(", ") : "None yet",
          },
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl border bg-card/60 p-4">
            <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
              {stat.label}
            </p>
            <p className="mt-2 text-sm font-medium leading-snug">{stat.value}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.35fr]">
        <aside className="space-y-2">
          <p className="px-1 text-xs tracking-[0.16em] text-muted-foreground uppercase">
            Curriculum
          </p>
          <div className="max-h-[70vh] space-y-1 overflow-y-auto pr-1">
            {lessons.map((item, index) => {
              const row = progressByLesson.get(item.id);
              const done = row?.status === "completed";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToLesson(index)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border px-3 py-3 text-left text-sm transition-colors",
                    lesson.id === item.id
                      ? "border-foreground/30 bg-muted/40"
                      : "hover:bg-muted/20",
                  )}
                >
                  <span className="mt-0.5 text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="font-medium">{item.title}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {item.topicPath} · {item.estimatedMinutes}m
                    </span>
                  </span>
                  {done ? <CheckCircle2 className="size-4 shrink-0 text-teal-400" /> : null}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="space-y-5">
          {mode === "lesson" || mode === "revision" ? (
            <article className="space-y-5 rounded-2xl border bg-card p-5 md:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{lesson.topicPath}</Badge>
                <Badge variant="outline">~{lesson.estimatedMinutes}m</Badge>
                {mode === "revision" ? <Badge variant="outline">Revision</Badge> : null}
              </div>
              <h3 className="font-display text-3xl tracking-tight">{lesson.title}</h3>

              {phase === "teach" || mode === "revision" ? (
                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <div className="whitespace-pre-wrap">{lesson.explanation}</div>
                  <div className="rounded-xl border border-dashed border-border/80 bg-muted/15 p-4">
                    <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                      Analogy
                    </p>
                    <p className="mt-2 text-foreground">{lesson.analogy}</p>
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                      Game example
                    </p>
                    <p className="mt-2">{lesson.gameExample}</p>
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                      Mini project
                    </p>
                    <p className="mt-2">{lesson.miniProject}</p>
                  </div>
                  <TipsAndReferences
                    tips={lesson.tipsAndTricks}
                    references={lesson.references}
                  />
                  {mode === "lesson" ? (
                    <Button
                      className="gap-2"
                      onClick={() => {
                        setPhase("ask");
                        setQuizIndex(0);
                        void persistProgress({ status: "in_progress" });
                      }}
                    >
                      <Brain className="size-4" />
                      Check understanding
                    </Button>
                  ) : null}
                </div>
              ) : null}

              {mode === "lesson" && phase === "ask" && quiz ? (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      Question {quizIndex + 1} / {lesson.quiz.length}
                    </p>
                    <Progress
                      value={Math.round(((quizIndex + 1) / lesson.quiz.length) * 100)}
                    />
                  </div>
                  <h4 className="text-lg font-medium text-foreground">{quiz.q}</h4>
                  <div className="flex flex-wrap gap-2">
                    {quiz.options.map((option) => (
                      <Button
                        key={option}
                        size="sm"
                        variant={answer === option ? "default" : "outline"}
                        onClick={() => setAnswer(option)}
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                  <Textarea
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Or type your answer in your own words…"
                    rows={3}
                  />
                  <Button disabled={!answer.trim()} onClick={() => void submitAnswer()}>
                    Submit answer
                  </Button>
                </div>
              ) : null}

              {mode === "lesson" && phase === "feedback" && quiz ? (
                <div className="space-y-4">
                  <Badge variant={lastScore != null && lastScore >= 70 ? "secondary" : "outline"}>
                    Score: {lastScore}%
                  </Badge>
                  <p className="text-sm">
                    <span className="font-medium text-foreground">Correct: </span>
                    {quiz.answer}
                  </p>
                  <p className="text-sm text-muted-foreground">{quiz.explain}</p>
                  <Button onClick={() => void nextQuizOrFinish()}>Continue</Button>
                </div>
              ) : null}

              {mode === "lesson" && phase === "done" ? (
                <div className="space-y-4">
                  <p className="text-sm text-foreground">
                    Lesson complete. Session average:{" "}
                    <strong>
                      {sessionScores.length
                        ? Math.round(
                            sessionScores.reduce((a, b) => a + b, 0) / sessionScores.length,
                          )
                        : 0}
                      %
                    </strong>
                  </p>
                  <div>
                    <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                      Homework
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                      {lesson.homework.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setPhase("teach");
                        setQuizIndex(0);
                        setSessionScores([]);
                      }}
                    >
                      Review lesson
                    </Button>
                    {lessonIndex + 1 < lessons.length ? (
                      <Button onClick={() => goToLesson(lessonIndex + 1)}>
                        Next lesson
                      </Button>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </article>
          ) : (
            <article className="space-y-5 rounded-2xl border bg-card p-5 md:p-6">
              <Badge variant="secondary">Mock interview</Badge>
              <h3 className="font-display text-2xl tracking-tight">
                {interviewItem?.prompt}
              </h3>
              <Textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Speak it out loud, then summarize here…"
                rows={5}
              />
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => {
                    setLastScore(answer.trim() ? 80 : 0);
                  }}
                >
                  Reveal sample answer
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setInterviewIndex((i) => i + 1);
                    setAnswer("");
                    setLastScore(null);
                  }}
                >
                  Next question
                </Button>
              </div>
              {lastScore != null ? (
                <div className="rounded-xl border bg-muted/20 p-4 text-sm text-muted-foreground">
                  <p className="font-medium text-foreground">Sample answer</p>
                  <p className="mt-2">{interviewItem?.sampleAnswer}</p>
                </div>
              ) : null}
              <TipsAndReferences tips={lesson.tipsAndTricks} compact />
            </article>
          )}

          <section className="rounded-2xl border bg-card/50 p-5">
            <h4 className="font-display text-xl tracking-tight">Progress table</h4>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                  <tr className="border-b">
                    <th className="py-2 pr-3 font-medium">Topic</th>
                    <th className="py-2 pr-3 font-medium">Status</th>
                    <th className="py-2 pr-3 font-medium">Score</th>
                    <th className="py-2 font-medium">Homework</th>
                  </tr>
                </thead>
                <tbody>
                  {lessons.map((item) => {
                    const row = progressByLesson.get(item.id);
                    return (
                      <tr key={item.id} className="border-b border-border/50">
                        <td className="py-2 pr-3">{item.title}</td>
                        <td className="py-2 pr-3 capitalize text-muted-foreground">
                          {row?.status ?? "locked"}
                        </td>
                        <td className="py-2 pr-3 text-muted-foreground">
                          {row?.quizScore == null ? "—" : `${row.quizScore}%`}
                        </td>
                        <td className="py-2 text-muted-foreground">
                          {row?.homeworkDone ? "Done" : item.homework[0]?.slice(0, 36) ?? "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
