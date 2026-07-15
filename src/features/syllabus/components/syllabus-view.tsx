"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BookMarked, BookOpen } from "lucide-react";
import { BookChapterView } from "@/components/shared/book-chapter-view";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { buildSyllabus, getChapterByWeekId } from "@/lib/curriculum/syllabus";
import { withBasePath } from "@/lib/paths";
import { cn } from "@/lib/utils";

export function SyllabusView() {
  const search = useSearchParams();
  const initialWeek = search.get("week") ?? "week-01";
  const syllabus = useMemo(() => buildSyllabus(), []);
  const [query, setQuery] = useState("");
  const [activeWeekId, setActiveWeekId] = useState(initialWeek);

  const chapter = getChapterByWeekId(activeWeekId) ?? syllabus.months[0]?.chapters[0];

  const filteredMonths = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return syllabus.months;
    return syllabus.months
      .map((month) => ({
        ...month,
        chapters: month.chapters.filter(
          (c) =>
            c.chapterTitle.toLowerCase().includes(q) ||
            c.sections.some((s) => s.title.toLowerCase().includes(q)) ||
            `week ${c.week}`.includes(q),
        ),
      }))
      .filter((m) => m.chapters.length > 0);
  }, [query, syllabus.months]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Study book
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          {syllabus.title}
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">{syllabus.subtitle}</p>
        <div className="relative max-w-md">
          <BookOpen className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters…"
          />
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.4fr]">
        <aside className="max-h-[75vh] space-y-4 overflow-y-auto pr-1">
          {filteredMonths.map((month) => (
            <div key={month.month} className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  {month.title}
                </p>
                <span className="text-[11px] text-muted-foreground">~{month.hours}h</span>
              </div>
              {month.chapters.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveWeekId(ch.id)}
                  className={cn(
                    "w-full rounded-xl border px-3 py-3 text-left text-sm transition-colors",
                    activeWeekId === ch.id
                      ? "border-foreground/30 bg-muted/40"
                      : "hover:bg-muted/20",
                  )}
                >
                  <span className="font-medium">
                    Ch.{ch.week} · {ch.chapterTitle}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {ch.expectedOutcome}
                  </span>
                </button>
              ))}
            </div>
          ))}

          <div className="space-y-2 border-t pt-4">
            <p className="flex items-center gap-2 px-1 text-xs tracking-[0.16em] text-muted-foreground uppercase">
              <BookMarked className="size-3.5" />
              Appendix
            </p>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>{syllabus.appendix.mentorLessons.length} mentor lessons</p>
              <p>{syllabus.appendix.notes.length} knowledge notes</p>
              <p>{syllabus.appendix.books.length} study-shelf books</p>
              <Link
                href={withBasePath("/mentor/")}
                className="inline-block underline-offset-2 hover:underline"
              >
                Open Mentor path →
              </Link>
              <br />
              <Link
                href={withBasePath("/notes/")}
                className="inline-block underline-offset-2 hover:underline"
              >
                Open Notes →
              </Link>
              <br />
              <Link
                href={withBasePath("/roadmap/")}
                className="inline-block underline-offset-2 hover:underline"
              >
                Open Roadmap →
              </Link>
            </div>
            <div className="space-y-2 pt-3">
              <p className="px-1 text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                Study shelf
              </p>
              {syllabus.appendix.books.map(({ book, focusPages }) => (
                <div key={book.id} className="rounded-lg border px-3 py-2 text-[11px] leading-relaxed">
                  <p className="font-medium text-foreground/90">{book.shortCite}</p>
                  <p className="text-muted-foreground">{book.author}</p>
                  <p className="mt-1 text-muted-foreground">Focus: {focusPages}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1 pt-2">
              {syllabus.appendix.notes.slice(0, 8).map((n) => (
                <Badge key={n.id} variant="outline" className="text-[10px]">
                  {n.title}
                </Badge>
              ))}
            </div>
          </div>
        </aside>

        <div className="rounded-2xl border bg-card p-5 md:p-6">
          {chapter ? <BookChapterView chapter={chapter} /> : null}
        </div>
      </div>
    </div>
  );
}
