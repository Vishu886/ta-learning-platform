"use client";

import { useMemo, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useDatabase } from "@/components/providers/database-provider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { challengeRepo, getDb, type Challenge } from "@/lib/db";
import { cn } from "@/lib/utils";

export function ChallengesView() {
  const { status } = useDatabase();
  const searchParams = useSearchParams();
  const selectedId = searchParams.get("id");
  const [step, setStep] = useState(0);

  const data = useLiveQuery(async () => {
    if (status !== "ready") return null;
    const [challenges, attempts] = await Promise.all([
      challengeRepo.list(),
      getDb().challengeAttempts.filter((a) => a.deletedAt === null).toArray(),
    ]);
    return { challenges, attempts };
  }, [status]);

  const active = useMemo(() => {
    if (!data) return null;
    return data.challenges.find((c) => c.id === selectedId) ?? null;
  }, [data, selectedId]);

  if (!data) {
    return (
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-8 md:px-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (active) {
    const steps = active.prompt
      .split(/\n(?=\d+\.\s)/)
      .map((s) => s.trim())
      .filter(Boolean);
    const guided =
      steps.length > 1
        ? steps
        : active.prompt.split("\n\n").filter((s) => s.trim());
    const current = guided[Math.min(step, guided.length - 1)] ?? active.prompt;
    const attempt = data.attempts.find((a) => a.challengeId === active.id);

    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 md:px-6">
        <Link
          href="/challenges/"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          All challenges
        </Link>
        <header className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{active.type}</Badge>
            <Badge variant="outline">{active.difficulty}</Badge>
          </div>
          <h2 className="font-display text-3xl tracking-tight">{active.title}</h2>
          <p className="text-sm text-muted-foreground">
            Mentor cadence: explain → you build → review. Do not skip ahead.
          </p>
        </header>

        <article className="space-y-4 rounded-2xl border bg-card p-5 md:p-6">
          <p className="text-xs tracking-wide text-muted-foreground uppercase">
            Step {Math.min(step + 1, guided.length)} / {guided.length}
          </p>
          <div className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
            {current}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={step === 0}
              onClick={() => setStep((v) => Math.max(0, v - 1))}
            >
              Previous
            </Button>
            <Button
              size="sm"
              disabled={step >= guided.length - 1}
              onClick={() => setStep((v) => Math.min(guided.length - 1, v + 1))}
            >
              Next (after you finish)
            </Button>
            <Button
              variant={attempt?.completed ? "outline" : "default"}
              size="sm"
              onClick={async () => {
                const db = getDb();
                const existing = data.attempts.find(
                  (a) => a.challengeId === active.id,
                );
                const now = new Date().toISOString();
                if (existing) {
                  await db.challengeAttempts.put({
                    ...existing,
                    completed: !existing.completed,
                    completedAt: !existing.completed ? now : null,
                    updatedAt: now,
                  });
                } else {
                  await db.challengeAttempts.put({
                    id: `ca-${active.id}`,
                    createdAt: now,
                    updatedAt: now,
                    deletedAt: null,
                    challengeId: active.id,
                    notes: "",
                    completed: true,
                    completedAt: now,
                  });
                }
              }}
            >
              {attempt?.completed ? (
                <>
                  <CheckCircle2 className="mr-1 size-4" /> Completed
                </>
              ) : (
                "Mark project complete"
              )}
            </Button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Portfolio builds
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          Challenges
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          20 guided portfolio projects with Dungeon Raider–style mentoring.
          For live coding drills, open{" "}
          <Link href="/practice/" className="text-teal-400 hover:underline">
            Practice Labs
          </Link>{" "}
          (Shader Lab + Python Lab).
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {data.challenges.map((challenge: Challenge) => {
          const done = data.attempts.some(
            (a) => a.challengeId === challenge.id && a.completed,
          );
          return (
            <Link
              key={challenge.id}
              href={`/challenges/?id=${challenge.id}`}
              className="space-y-2 rounded-2xl border bg-card p-5 transition-colors hover:border-foreground/20"
            >
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">{challenge.type}</Badge>
                <Badge variant="outline">{challenge.difficulty}</Badge>
                {done ? (
                  <Badge variant="outline" className="gap-1">
                    <CheckCircle2 className="size-3" /> Done
                  </Badge>
                ) : null}
              </div>
              <h3 className="font-display text-2xl tracking-tight">
                {challenge.title}
              </h3>
              <p className="line-clamp-3 text-sm text-muted-foreground">
                {challenge.prompt.slice(0, 180)}…
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
