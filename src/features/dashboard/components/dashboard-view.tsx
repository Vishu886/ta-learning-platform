"use client";

import { useLiveQuery } from "dexie-react-hooks";
import Link from "next/link";
import { ArrowRight, BookMarked, Flame, UserRound } from "lucide-react";
import { useDatabase } from "@/components/providers/database-provider";
import { StudyHeatmap } from "@/components/shared/study-heatmap";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getDb } from "@/lib/db";
import {
  buildHeatmap,
  computeCurrentStreak,
  computeLongestStreak,
  formatDuration,
  totalFocusMinutes,
  weeklyFocusMinutes,
} from "@/lib/streaks";
import { getTotalXp, levelFromXp, xpProgressInLevel } from "@/lib/xp";
import { cn } from "@/lib/utils";

export function DashboardView() {
  const { status } = useDatabase();

  const data = useLiveQuery(async () => {
    if (status !== "ready") return null;
    const db = getDb();
    const [sessions, roadmap, cardsDueSoon, notes] = await Promise.all([
      db.studySessions.filter((s) => s.deletedAt === null).toArray(),
      db.roadmapNodes.filter((n) => n.deletedAt === null).toArray(),
      db.cards
        .filter((c) => c.deletedAt === null)
        .toArray()
        .then((cards) => {
          const now = Date.now();
          return cards.filter((c) => new Date(c.dueDate).getTime() <= now).length;
        }),
      db.notes.filter((n) => n.deletedAt === null).count(),
    ]);

    const completed = roadmap.filter((n) => n.status === "completed").length;
    const current =
      roadmap.find((n) => n.status === "in_progress") ??
      roadmap.sort((a, b) => a.sortOrder - b.sortOrder)[0];
    const totalXp = await getTotalXp();
    const levelInfo = xpProgressInLevel(totalXp);

    return {
      sessions,
      completed,
      roadmapTotal: roadmap.length,
      current,
      cardsDueSoon,
      notes,
      totalXp,
      level: levelFromXp(totalXp),
      levelInfo,
    };
  }, [status]);

  if (!data) {
    return (
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-8 md:px-6">
        <Skeleton className="h-10 w-56" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  const streak = computeCurrentStreak(data.sessions);
  const longest = computeLongestStreak(data.sessions);
  const week = weeklyFocusMinutes(data.sessions);
  const total = totalFocusMinutes(data.sessions);
  const heatmap = buildHeatmap(data.sessions);
  const recent = [...data.sessions]
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt))
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 md:px-6 md:py-10">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Dashboard
          </p>
          <h2 className="font-display text-4xl tracking-tight md:text-5xl">
            Learning overview
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Track focus time, streaks, topic progress, and what to study next.
          </p>
        </div>
        <Link href="/mentor/" className={cn(buttonVariants(), "gap-2")}>
          <UserRound className="size-4" />
          Open mentor
        </Link>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Current streak", value: `${streak} days` },
          { label: "This week", value: formatDuration(week) },
          { label: "All-time focus", value: formatDuration(total) },
          { label: "Level", value: `Lv. ${data.level}` },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border bg-card p-4">
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p className="mt-1 text-2xl font-semibold">{stat.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4 rounded-2xl border bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold">Study heatmap</h3>
            <Badge variant="secondary">Best streak {longest}d</Badge>
          </div>
          <StudyHeatmap cells={heatmap} />
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                XP {data.totalXp} · Level progress {data.levelInfo.current}/
                {data.levelInfo.next}
              </span>
              <span>{data.levelInfo.percent}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-teal-500 transition-all"
                style={{ width: `${data.levelInfo.percent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border bg-card p-5">
          <div className="flex items-center gap-2">
            <Flame className="size-4 text-teal-400" />
            <h3 className="font-semibold">Now</h3>
          </div>
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground uppercase">Current topic</p>
            <p className="font-display text-xl tracking-tight">
              {data.current?.title ?? "No topic"}
            </p>
            <p className="text-sm text-muted-foreground">
              Roadmap {data.completed}/{data.roadmapTotal} complete
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">Cards due</p>
              <p className="text-lg font-semibold">{data.cardsDueSoon}</p>
            </div>
            <div className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">Notes</p>
              <p className="text-lg font-semibold">{data.notes}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/flashcards/"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Review cards
            </Link>
            <Link
              href="/syllabus/"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1")}
            >
              <BookMarked className="size-3.5" />
              Syllabus
            </Link>
            <Link
              href="/roadmap/"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1")}
            >
              Roadmap
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Recent sessions</h3>
          <Link
            href="/sessions/"
            className="text-sm text-muted-foreground underline-offset-4 hover:underline"
          >
            View all
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No focus sessions logged yet. Your first save unlocks streaks and XP.
          </p>
        ) : (
          <div className="space-y-2">
            {recent.map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between gap-3 border-b py-3"
              >
                <div>
                  <p className="font-medium">{session.topic}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(session.startedAt).toLocaleString()}
                  </p>
                </div>
                <Badge variant="secondary">
                  {formatDuration(session.focusMinutes)}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
