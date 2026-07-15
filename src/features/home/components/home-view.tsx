"use client";

import { useLiveQuery } from "dexie-react-hooks";
import Link from "next/link";
import { ArrowRight, Flame, NotebookPen, Sparkles } from "lucide-react";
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
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(45,212,191,0.12),_transparent_55%),linear-gradient(180deg,rgba(20,20,20,0.2),transparent)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center gap-8 px-4 py-16 md:px-6 md:py-24">
          <div className="animate-in fade-in slide-in-from-bottom-2 space-y-5 duration-700">
            <Badge variant="secondary" className="w-fit rounded-full">
              {siteConfig.role}
            </Badge>
            <h1 className="font-display max-w-4xl text-5xl leading-[0.95] tracking-tight md:text-7xl">
              {siteConfig.author}
            </h1>
            <p className="max-w-xl text-base text-muted-foreground md:text-lg">
              {siteConfig.tagline} Your personal Technical Artist university —
              mentor lessons, 12-month roadmap, knowledge base, and interview banks
              all stored offline in IndexedDB.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/mentor/" className={cn(buttonVariants(), "gap-2")}>
                Open mentor
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/syllabus/"
                className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
              >
                Open syllabus
              </Link>
              <Link
                href="/portfolio/"
                className={buttonVariants({ variant: "outline" })}
              >
                View portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 md:px-6 md:py-14">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            <div key={stat.label} className="border-b border-border/70 py-3">
              <p className="text-xs tracking-wide text-muted-foreground uppercase">
                {stat.label}
              </p>
              <p className="mt-2 truncate text-xl font-semibold">{stat.value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-teal-400" />
              <h2 className="font-display text-2xl tracking-tight">About</h2>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {siteConfig.about}
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Flame className="size-4 text-teal-400" />
              <h2 className="font-display text-2xl tracking-tight">Quick nav</h2>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {quickNavItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 border-b px-1 py-3 text-sm transition-colors hover:text-foreground"
                  >
                    <Icon className="size-4 text-teal-400" />
                    <span>{item.title}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl tracking-tight">Featured portfolio</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Recent shipped experiments and environments.
              </p>
            </div>
            <Link
              href="/portfolio/"
              className="text-sm text-muted-foreground underline-offset-4 hover:underline"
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
            <div className="grid gap-4 md:grid-cols-2">
              {data.featured.map((item) => (
                <Link
                  key={item.id}
                  href={`/portfolio/?id=${item.id}`}
                  className="group space-y-3 border-b py-4 transition-colors hover:border-foreground/30"
                >
                  <Badge variant="secondary">{item.category}</Badge>
                  <h3 className="font-display text-2xl tracking-tight group-hover:text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.summary}</p>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-5">
          <div className="flex items-center gap-2">
            <NotebookPen className="size-4 text-teal-400" />
            <h2 className="font-display text-2xl tracking-tight">Latest notes</h2>
          </div>
          {!data ? (
            <Skeleton className="h-24 w-full" />
          ) : (
            <div className="grid gap-3 md:grid-cols-3">
              {data.notes.map((note) => (
                <Link
                  key={note.id}
                  href="/notes/"
                  className="rounded-xl border bg-card/40 p-4 transition-colors hover:bg-muted/30"
                >
                  <p className="font-medium">{note.title}</p>
                  <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                    {note.body.replace(/[#*`>\-\[\]]/g, "").slice(0, 120)}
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
