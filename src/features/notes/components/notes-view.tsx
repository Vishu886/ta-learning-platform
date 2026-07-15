"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { Search } from "lucide-react";
import { TipsAndReferences } from "@/components/shared/tips-and-references";
import { useDatabase } from "@/components/providers/database-provider";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { knowledgeNotes } from "@/lib/curriculum";
import { getDb } from "@/lib/db";
import { withBasePath } from "@/lib/paths";
import { cn } from "@/lib/utils";

export function NotesView() {
  const { status } = useDatabase();
  const search = useSearchParams();
  const noteParam = search.get("note");
  const [query, setQuery] = useState("");
  const [manualId, setManualId] = useState<string | null>(null);

  const activeId =
    manualId ??
    (noteParam && knowledgeNotes.some((n) => n.id === noteParam)
      ? noteParam
      : (knowledgeNotes[0]?.id ?? ""));

  const seededNotes = useLiveQuery(async () => {
    if (status !== "ready") return null;
    return getDb()
      .notes.filter((n) => n.deletedAt === null)
      .toArray();
  }, [status]);

  const folders = useMemo(() => {
    const map = new Map<string, typeof knowledgeNotes>();
    for (const note of knowledgeNotes) {
      const list = map.get(note.folder) ?? [];
      list.push(note);
      map.set(note.folder, list);
    }
    return [...map.entries()];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return knowledgeNotes;
    return knowledgeNotes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.tags.some((t) => t.includes(q)) ||
        n.folder.toLowerCase().includes(q),
    );
  }, [query]);

  const active =
    knowledgeNotes.find((n) => n.id === activeId) ??
    filtered[0] ??
    knowledgeNotes[0];

  if (status !== "ready") {
    return (
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-8 md:px-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 md:px-6 md:py-10">
      <header className="space-y-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Knowledge base
        </p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">Notes</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Textbook-style notes with beginner → advanced readings, reference figures,
          interview prompts, and tips.{" "}
          {seededNotes ? `${seededNotes.length} notes synced locally.` : null}
        </p>
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes, tags, folders…"
          />
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.35fr]">
        <aside className="space-y-4">
          {folders.map(([folder, notes]) => {
            const visible = notes.filter((n) => filtered.some((f) => f.id === n.id));
            if (visible.length === 0) return null;
            return (
              <div key={folder} className="space-y-2">
                <p className="px-1 text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  {folder}
                </p>
                {visible.map((note) => (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => setManualId(note.id)}
                    className={cn(
                      "w-full rounded-xl border px-3 py-3 text-left text-sm transition-colors",
                      active?.id === note.id
                        ? "border-foreground/30 bg-muted/40"
                        : "hover:bg-muted/20",
                    )}
                  >
                    <span className="font-medium">{note.title}</span>
                    <span className="mt-1 flex flex-wrap gap-1">
                      {note.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-[10px]">
                          {tag}
                        </Badge>
                      ))}
                    </span>
                  </button>
                ))}
              </div>
            );
          })}
        </aside>

        {active ? (
          <article className="space-y-5 rounded-2xl border bg-card p-5 md:p-6">
            <div className="space-y-2">
              <Badge variant="secondary">{active.folder}</Badge>
              <h3 className="font-display text-3xl tracking-tight">{active.title}</h3>
            </div>

            {active.imageUrl ? (
              <figure className="overflow-hidden rounded-xl border bg-[#0b1220]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(active.imageUrl)}
                  alt={active.title}
                  className="h-auto w-full"
                />
                {active.imageCaption ? (
                  <figcaption className="border-t px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                    {active.imageCaption}
                  </figcaption>
                ) : null}
              </figure>
            ) : null}

            {(
              [
                ["Beginner", active.beginner],
                ["Intermediate", active.intermediate],
                ["Advanced", active.advanced],
              ] as const
            ).map(([label, body]) => (
              <section key={label} className="space-y-2">
                <h4 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  {label}
                </h4>
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </section>
            ))}

            <section className="space-y-2">
              <h4 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                Diagram
              </h4>
              <pre className="overflow-x-auto rounded-xl border bg-muted/20 p-4 text-xs text-teal-200/90">
                {active.diagram}
              </pre>
            </section>

            <section className="space-y-2">
              <h4 className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                Interview questions
              </h4>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {active.interviewQuestions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </section>

            <TipsAndReferences tips={active.tipsAndTricks} references={active.references} />
          </article>
        ) : null}
      </div>
    </div>
  );
}
