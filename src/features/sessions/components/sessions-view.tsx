"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { useDatabase } from "@/components/providers/database-provider";
import { StudyHeatmap } from "@/components/shared/study-heatmap";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { studySessionRepo } from "@/lib/db";
import {
  buildHeatmap,
  computeCurrentStreak,
  formatDuration,
  totalFocusMinutes,
  weeklyFocusMinutes,
} from "@/lib/streaks";

export function SessionsView() {
  const { status } = useDatabase();

  const sessions = useLiveQuery(async () => {
    if (status !== "ready") return undefined;
    return studySessionRepo.list();
  }, [status]);

  if (status === "loading" || sessions === undefined) {
    return (
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-8 md:px-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  const streak = computeCurrentStreak(sessions);
  const weekMinutes = weeklyFocusMinutes(sessions);
  const totalMinutes = totalFocusMinutes(sessions);
  const heatmap = buildHeatmap(sessions);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Study log
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          Study sessions
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Every saved focus block feeds streaks, heatmaps, and learning velocity.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Current streak</p>
          <p className="mt-1 text-2xl font-semibold">{streak} days</p>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">This week</p>
          <p className="mt-1 text-2xl font-semibold">{formatDuration(weekMinutes)}</p>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">All time</p>
          <p className="mt-1 text-2xl font-semibold">{formatDuration(totalMinutes)}</p>
        </div>
      </section>

      <section className="space-y-3 rounded-2xl border bg-card p-5">
        <h3 className="font-semibold">Focus heatmap</h3>
        <StudyHeatmap cells={heatmap} />
      </section>

      <section className="space-y-3">
        <h3 className="font-semibold">Recent sessions</h3>
        {sessions.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No sessions yet. Start one from Learn.
          </p>
        ) : (
          <div className="space-y-2">
            {sessions.slice(0, 30).map((session) => (
              <div
                key={session.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3"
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
