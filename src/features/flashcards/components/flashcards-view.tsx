"use client";

import { useMemo, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useDatabase } from "@/components/providers/database-provider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cardRepo, deckRepo, type Card } from "@/lib/db";

function reviewCard(card: Card, quality: number): Card {
  // Lightweight SM-2-ish update for local study
  let { interval, easeFactor, repetitions } = card;
  if (quality < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 3;
    else interval = Math.round(interval * easeFactor);
    repetitions += 1;
  }
  easeFactor = Math.max(
    1.3,
    easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
  );
  const due = new Date();
  due.setDate(due.getDate() + Math.max(1, interval));
  return {
    ...card,
    interval,
    easeFactor,
    repetitions,
    dueDate: due.toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function FlashcardsView() {
  const { status } = useDatabase();
  const searchParams = useSearchParams();
  const deckId = searchParams.get("deck");
  const [flipped, setFlipped] = useState(false);
  const [index, setIndex] = useState(0);

  const data = useLiveQuery(async () => {
    if (status !== "ready") return null;
    const [decks, cards] = await Promise.all([deckRepo.list(), cardRepo.list()]);
    return { decks, cards };
  }, [status]);

  const activeDeck = data?.decks.find((d) => d.id === deckId) ?? data?.decks[0];
  const deckCards = useMemo(() => {
    if (!data || !activeDeck) return [];
    return data.cards
      .filter((c) => c.deckId === activeDeck.id)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }, [data, activeDeck]);

  const card = deckCards[index] ?? null;

  if (!data) {
    return (
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-8 md:px-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!deckId || !activeDeck) {
    return (
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 md:px-6 md:py-10">
        <header className="space-y-3">
          <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Spaced repetition
          </p>
          <h2 className="font-display text-4xl tracking-tight md:text-5xl">
            Flashcards
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Textbook-style study aids across the 12-month plan — clear fronts,
            friendly backs with “Why TAs care,” plus book+page citations where a
            shelf idea applies. Spaced repetition, stored locally.
          </p>
        </header>
        <div className="grid gap-4 md:grid-cols-2">
          {data.decks.map((deck) => {
            const count = data.cards.filter((c) => c.deckId === deck.id).length;
            return (
              <Link
                key={deck.id}
                href={`/flashcards/?deck=${deck.id}`}
                className="space-y-2 rounded-2xl border bg-card p-5 transition-colors hover:border-foreground/20"
              >
                <h3 className="font-display text-2xl tracking-tight">{deck.title}</h3>
                <p className="text-sm text-muted-foreground">{deck.description}</p>
                <p className="text-xs text-muted-foreground">{count} cards</p>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/flashcards/" className={buttonVariants({ variant: "ghost", size: "sm" })}>
          All decks
        </Link>
        <Badge variant="secondary">
          {index + 1}/{deckCards.length || 0}
        </Badge>
      </div>
      <header className="space-y-2">
        <h2 className="font-display text-3xl tracking-tight">{activeDeck.title}</h2>
        <p className="text-sm text-muted-foreground">{activeDeck.description}</p>
      </header>

      {card ? (
        <button
          type="button"
          onClick={() => setFlipped((v) => !v)}
          className="flex min-h-56 w-full flex-col justify-center rounded-2xl border bg-card p-6 text-left transition-colors hover:border-foreground/20"
        >
          <p className="mb-3 text-xs tracking-wide text-muted-foreground uppercase">
            {flipped ? "Answer" : "Prompt"}
          </p>
          <p className="whitespace-pre-line text-lg leading-relaxed">
            {flipped ? card.back : card.front}
          </p>
          <div className="mt-4 flex flex-wrap gap-1">
            {card.tags.slice(0, 4).map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </button>
      ) : (
        <p className="text-sm text-muted-foreground">No cards in this deck.</p>
      )}

      {card ? (
        <div className="flex flex-wrap gap-2">
          {[
            { label: "Again", q: 1 },
            { label: "Hard", q: 3 },
            { label: "Good", q: 4 },
            { label: "Easy", q: 5 },
          ].map((item) => (
            <Button
              key={item.label}
              variant={item.q === 4 ? "default" : "outline"}
              size="sm"
              onClick={() => {
                void cardRepo.update(reviewCard(card, item.q)).then(() => {
                  setFlipped(false);
                  setIndex((v) => (v + 1) % Math.max(1, deckCards.length));
                });
              }}
            >
              {item.label}
            </Button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
