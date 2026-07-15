"use client";

import Link from "next/link";
import { TipsAndReferences } from "@/components/shared/tips-and-references";
import { Badge } from "@/components/ui/badge";
import type { WeekChapter } from "@/lib/curriculum/reading-materials";
import { withBasePath } from "@/lib/paths";

export function BookChapterView({
  chapter,
  compact = false,
}: {
  chapter: WeekChapter;
  compact?: boolean;
}) {
  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">Chapter {chapter.week}</Badge>
          <Badge variant="outline">Month {chapter.month}</Badge>
          <Badge variant="outline">{chapter.difficulty}</Badge>
          <Badge variant="outline">~{chapter.estimatedHours}h</Badge>
        </div>
        <h3 className="font-display text-3xl tracking-tight md:text-4xl">
          {chapter.chapterTitle}
        </h3>
        <p className="text-sm text-muted-foreground">
          Outcome: {chapter.expectedOutcome}
        </p>
      </header>

      <section className="space-y-3">
        <h4 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
          Chapter opening
        </h4>
        <div className="space-y-3 text-sm leading-relaxed whitespace-pre-wrap text-foreground/90">
          {chapter.prologue.replace(/^# .+\n\n/, "")}
        </div>
      </section>

      <section className="space-y-3">
        <h4 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
          How to study this chapter
        </h4>
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          {chapter.syllabusDays.map((d) => (
            <li key={d}>{d.replace(/^Day \d+ — /, "")}</li>
          ))}
        </ol>
      </section>

      {chapter.figures.length > 0 ? (
        <section className="space-y-4">
          <h4 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
            Reference figures
          </h4>
          <div className="grid gap-4">
            {chapter.figures.map((fig) => (
              <figure
                key={fig.id}
                className="overflow-hidden rounded-xl border bg-[#0b1220]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(fig.src)}
                  alt={fig.title}
                  className="h-auto w-full"
                />
                <figcaption className="border-t px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                  <span className="font-medium text-teal-200/90">{fig.title}. </span>
                  {fig.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {chapter.sections.map((section) => (
        <section key={section.title} className="space-y-4 border-t pt-6">
          <h4 className="font-display text-2xl tracking-tight">{section.title}</h4>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
            {section.reading}
          </p>
          <div className="rounded-xl border bg-muted/20 p-4 text-sm leading-relaxed">
            <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
              Analogy
            </p>
            <p className="mt-2 text-muted-foreground">{section.analogy}</p>
          </div>
          <div className="rounded-xl border border-teal-500/20 bg-teal-500/5 p-4 text-sm leading-relaxed">
            <p className="text-xs tracking-[0.16em] text-teal-200/80 uppercase">
              Worked example
            </p>
            <p className="mt-2 text-muted-foreground">{section.workedExample}</p>
          </div>
          {!compact ? (
            <div className="space-y-2">
              <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                Check your understanding
              </p>
              <ul className="space-y-3">
                {section.checkQuestions.map((item) => (
                  <li key={item.q} className="rounded-lg border p-3 text-sm">
                    <p className="font-medium">{item.q}</p>
                    <p className="mt-1 text-muted-foreground">{item.a}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ))}

      <section className="space-y-3 border-t pt-6">
        <h4 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
          Labs & exercises
        </h4>
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          {chapter.exercises.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border p-4 text-sm">
          <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
            Mini project
          </p>
          <p className="mt-2 leading-relaxed">{chapter.miniProject}</p>
        </div>
        <div className="rounded-xl border p-4 text-sm">
          <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
            Portfolio piece
          </p>
          <p className="mt-2 leading-relaxed">{chapter.portfolioPiece}</p>
        </div>
      </section>

      <section className="space-y-2">
        <h4 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
          Interview prompts
        </h4>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {chapter.interviewQuestions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h4 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
          Further study
        </h4>
        <div className="flex flex-wrap gap-2">
          {chapter.furtherStudy.map((link) => (
            <Link
              key={link.href}
              href={withBasePath(link.href)}
              className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-muted/40"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      {chapter.furtherReading.length > 0 ? (
        <section className="space-y-3 border-t pt-6">
          <h4 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
            Further reading (book + pages)
          </h4>
          <p className="text-xs text-muted-foreground">
            Paraphrase into your own notes — don’t paste long copyrighted passages. Prefer Holistic
            3rd edition when it overlaps older Unity survey PDFs.
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {chapter.furtherReading.map((c) => {
              const pages =
                c.pageEnd && c.pageEnd !== c.page
                  ? `pp. ${c.page}–${c.pageEnd}`
                  : `p. ${c.page}`;
              return (
                <li key={`${c.bookId}-${c.page}-${c.note}`} className="rounded-lg border p-3">
                  <p className="font-medium text-foreground/90">
                    {c.bookId === "epta"
                      ? "Essential Programming for the Technical Artist"
                      : c.bookId === "hgd3"
                        ? "Holistic Game Development with Unity, 3rd ed."
                        : c.bookId === "rop"
                          ? "Rules of Play"
                          : "The Game Designer’s Playlist"}{" "}
                    ({pages})
                  </p>
                  <p className="mt-1">{c.note}</p>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <TipsAndReferences tips={chapter.tipsAndTricks} references={chapter.references} />
    </article>
  );
}
