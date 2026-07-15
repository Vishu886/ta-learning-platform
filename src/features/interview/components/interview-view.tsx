"use client";

import { useMemo, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { useDatabase } from "@/components/providers/database-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { interviewRepo, type InterviewCategory, type InterviewQuestion } from "@/lib/db";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<InterviewCategory | "all"> = [
  "all",
  "unity",
  "unreal",
  "technical_artist",
  "shader",
  "coding",
  "technical",
  "hr",
  "behavioral",
];

export function InterviewView() {
  const { status } = useDatabase();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showSample, setShowSample] = useState(false);

  const data = useLiveQuery(async () => {
    if (status !== "ready") return null;
    return interviewRepo.list();
  }, [status]);

  const filtered = useMemo(() => {
    if (!data) return [];
    return category === "all"
      ? data
      : data.filter((q) => q.category === category);
  }, [data, category]);

  const active: InterviewQuestion | null =
    filtered.find((q) => q.id === activeId) ?? filtered[0] ?? null;

  if (!data) {
    return (
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-8 md:px-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Career
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          Interview Prep
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Substantial locally seeded banks across Unity, Unreal, TA, shaders,
          coding, HR, and behavioral. Practice aloud, then compare samples.
        </p>
        <p className="text-xs text-muted-foreground">{data.length} questions seeded</p>
      </header>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setActiveId(null);
              setShowSample(false);
            }}
            className={cn(
              "rounded-full border px-3 py-1 text-xs",
              category === cat ? "bg-muted" : "hover:bg-muted/40",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.3fr]">
        <aside className="max-h-[70vh] space-y-2 overflow-y-auto">
          {filtered.map((question) => (
            <button
              key={question.id}
              type="button"
              onClick={() => {
                setActiveId(question.id);
                setShowSample(false);
              }}
              className={cn(
                "w-full rounded-xl border px-3 py-3 text-left text-sm",
                active?.id === question.id
                  ? "border-foreground/30 bg-muted/40"
                  : "hover:bg-muted/20",
              )}
            >
              <Badge variant="outline" className="mb-2">
                {question.category}
              </Badge>
              <p className="line-clamp-2">{question.prompt}</p>
            </button>
          ))}
        </aside>

        <article className="space-y-4 rounded-2xl border bg-card p-5 md:p-6">
          {active ? (
            <>
              <Badge variant="secondary">{active.category}</Badge>
              <h3 className="font-display text-2xl tracking-tight">
                {active.prompt}
              </h3>
              <Textarea
                value={active.yourAnswer}
                onChange={(e) =>
                  void interviewRepo.update({
                    ...active,
                    yourAnswer: e.target.value,
                    updatedAt: new Date().toISOString(),
                  })
                }
                placeholder="Your answer (speak first, then type bullets)…"
                rows={6}
              />
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Button
                    key={n}
                    size="sm"
                    variant={active.confidence === n ? "default" : "outline"}
                    onClick={() =>
                      void interviewRepo.update({
                        ...active,
                        confidence: n,
                        updatedAt: new Date().toISOString(),
                      })
                    }
                  >
                    Conf {n}
                  </Button>
                ))}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowSample((v) => !v)}
                >
                  {showSample ? "Hide sample" : "Show sample"}
                </Button>
              </div>
              {showSample ? (
                <div className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground whitespace-pre-wrap">
                  {active.sampleAnswer}
                </div>
              ) : null}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">No questions in category.</p>
          )}
        </article>
      </div>
    </div>
  );
}
