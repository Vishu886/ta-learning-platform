import { buildFlashcardBank } from "@/lib/curriculum/flashcard-bank";
import { createEntity } from "../repository";
import type { Card, Deck } from "../types";
import { dueNow, slugify } from "./helpers";

const DECK_META: Record<string, { description: string; tags: string[] }> = {
  "Technical Artist": {
    description: "Role, pipelines, budgets, tooling, and production craft.",
    tags: ["ta", "career"],
  },
  Unity: {
    description: "URP/HDRP, batching, Prefabs, Addressables, Frame Debugger.",
    tags: ["unity"],
  },
  Shaders: {
    description: "PBR, Shader Graph, HLSL vocabulary for daily look-dev.",
    tags: ["shaders"],
  },
  Unreal: {
    description: "Materials, Niagara, Nanite, PCG interview/ops cards.",
    tags: ["unreal"],
  },
  Optimization: {
    description: "Draw calls, memory, shadows, mobile tilers, profiling habits.",
    tags: ["optimization"],
  },
};

export function buildDecksSeed(): { decks: Deck[]; cards: Card[] } {
  const bank = buildFlashcardBank();
  const deckNames = [...new Set(bank.map((c) => c.deck))];

  const decks: Deck[] = deckNames.map((name) => {
    const meta = DECK_META[name] ?? {
      description: `${name} flashcards for TA study.`,
      tags: [slugify(name)],
    };
    return createEntity({
      id: `deck-${slugify(name)}`,
      title: name,
      description: meta.description,
      tags: meta.tags,
    });
  });

  const deckIdByName = new Map(decks.map((d) => [d.title, d.id]));

  const cards: Card[] = bank.map((item) =>
    createEntity({
      id: item.id,
      deckId: deckIdByName.get(item.deck) ?? decks[0]!.id,
      front: item.front,
      back: item.back,
      tags: item.tags,
      bookmarked: false,
      interval: 0,
      easeFactor: 2.5,
      repetitions: 0,
      dueDate: dueNow(),
    }),
  );

  return { decks, cards };
}
