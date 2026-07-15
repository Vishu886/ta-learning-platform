"use client";

import { useLiveQuery } from "dexie-react-hooks";
import Link from "next/link";
import { ArrowRight, Flame, NotebookPen, Sparkles, Wand2 } from "lucide-react";
import { useDatabase } from "@/components/providers/database-provider";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { quickNavItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getDb } from "@/lib/db";
import { computeCurrentStreak } from "@/lib/streaks";
import { cn } from "@/lib/utils";

export function HomeView() {
  const { status } = useDatabase();

  const data = useLiveQuery(async () => {
    if (status !== "ready") return null;
    const db = getDb();
    const [roadmap, sessions, portfolio, notes] = await Promise.all([
      db.roadmapNodes.filter((n) => n.deletedAt === null).toArray(),
      db.studySessions.filter((s) => s.deletedAt === null).toArray(),
      db.portfolioItems
        .filter((p) => p.deletedAt === null)
        .toArray()
        .then((items) =>
          items.sort((a, b) => a.sortOrder - b.sortOrder).filter((p) => p.featured),
        ),
      db.notes
        .filter((n) => n.deletedAt === null)
        .toArray()
        .then((items) =>
          items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 3),
        ),
    ]);

    const completedTopics = roadmap.filter((n) => n.status === "completed").length;
    const inProgress = roadmap.find((n) => n.status === "in_progress");
    const focusMinutes = sessions.reduce((sum, s) => sum + s.focusMinutes, 0);

    return {
      completedTopics,
      roadmapTotal: roadmap.length,
      focusHours: (focusMinutes / 60).toFixed(1),
      currentTopic: inProgress?.title ?? "Technical Artist Foundations",
      streakDays: computeCurrentStreak(sessions),
      featured: portfolio.slice(0, 2),
      notes,
    };
  }, [status]);

  return (
    <div className="relative">
      <section className="relative isolate min-h-[88vh] overflow-hidden border-b border-border/60">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,color-mix(in_oklch,var(--signal)_18%,transparent),transparent_50%),radial-gradient(ellipse_at_90%_20%,color-mix(in_oklch,var(--foreground)_6%,transparent),transparent_45%)]"
        />
        <div aria-hidden className="surface-grid pointer-events-none absolute inset-0 opacity-40" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent"
        />

        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end gap-10 px-4 pb-16 pt-24 md:justify-center md:px-6 md:pb-24 md:pt-20">
          <div className="animate-in fade-in slide-in-from-bottom-3 space-y-6 duration-700 fill-mode-both">
            <p className="eyebrow text-signal">{siteConfig.role}</p>
            <h1 className="font-display max-w-5xl text-6xl leading-[0.9] text-foreground md:text-8xl">
              {siteConfig.author}
            </h1>
            <p className="max-w-lg text-base text-muted-foreground md:text-lg">
              {siteConfig.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/mentor/" className={cn(buttonVariants({ size: "lg" }), "gap-2")}>
                Open mentor
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/practice/"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "gap-2")}
              >
                <Wand2 className="size-4" />
                Practice Labs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 md:px-6 md:py-16">
        <section className="animate-in fade-in slide-in-from-bottom-2 grid gap-6 delay-100 duration-700 fill-mode-both sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Current streak",
              value: data ? `${data.streakDays} day${data.streakDays === 1 ? "" : "s"}` : "—",
            },
            {
              label: "Hours studied",
              value: data ? `${data.focusHours}h` : "—",
            },
            {
              label: "Roadmap progress",
              value: data ? `${data.completedTopics}/${data.roadmapTotal}` : "—",
            },
            {
              label: "Current topic",
              value: data?.currentTopic ?? "—",
            },
          ].map((stat) => (
            <div key={stat.label} className="border-b border-border/50 pb-4">
              <p className="eyebrow">{stat.label}</p>
              <p className="mt-3 truncate font-display text-2xl tracking-tight">{stat.value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-signal" />
              <h2 className="section-title">About</h2>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {siteConfig.about}
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Flame className="size-4 text-signal" />
              <h2 className="section-title">Quick nav</h2>
            </div>
            <div className="grid gap-1 sm:grid-cols-2">
              {quickNavItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center gap-3 border-b border-border/40 px-1 py-3 text-sm transition-colors hover:border-signal/40 hover:text-foreground"
                  >
                    <Icon className="size-4 text-signal opacity-80 transition-opacity group-hover:opacity-100" />
                    <span>{item.title}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="section-title">Featured portfolio</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Recent shipped experiments and environments.
              </p>
            </div>
            <Link
              href="/portfolio/"
              className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-signal hover:underline"
            >
              See all
            </Link>
          </div>

          {!data ? (
            <div className="grid gap-4 md:grid-cols-2">
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-40 w-full" />
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {data.featured.map((item) => (
                <Link
                  key={item.id}
                  href={`/portfolio/?id=${item.id}`}
                  className="group space-y-3 border-b border-border/50 pb-6 transition-colors hover:border-signal/50"
                >
                  <Badge variant="secondary" className="rounded-md">
                    {item.category}
                  </Badge>
                  <h3 className="font-display text-3xl tracking-tight transition-colors group-hover:text-signal">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <NotebookPen className="size-4 text-signal" />
            <h2 className="section-title">Latest notes</h2>
          </div>
          {!data ? (
            <Skeleton className="h-24 w-full" />
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {data.notes.map((note) => (
                <Link
                  key={note.id}
                  href="/notes/"
                  className="group space-y-2 border-b border-border/50 pb-4 transition-colors hover:border-signal/40"
                >
                  <p className="font-medium transition-colors group-hover:text-signal">
                    {note.title}
                  </p>
                  <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                    {note.body.replace(/[#*`>\-\[\]]/g, "").slice(0, 140)}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
