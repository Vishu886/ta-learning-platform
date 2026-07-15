import { buildFlashcardBank } from "@/lib/curriculum/flashcard-bank";
import { createEntity } from "../repository";
import type { Card, Deck } from "../types";
import { dueNow, slugify } from "./helpers";

const DECK_META: Record<string, { description: string; tags: string[] }> = {
  "Technical Artist": {
    description: "Role, budgets, tools craft, portfolio & interview habits.",
    tags: ["ta", "foundations"],
  },
  "Meshes & Texturing": {
    description: "Normals, UVs, texel density, POT textures, LODs, atlases.",
    tags: ["meshes", "texturing"],
  },
  Unity: {
    description: "URP, import, batching, Addressables, Frame Debugger.",
    tags: ["unity"],
  },
  Shaders: {
    description: "PBR, Graph/HLSL, transparency, variants — teen-clear → TA depth.",
    tags: ["shaders"],
  },
  "Lighting & Look-dev": {
    description: "Forward/deferred, shadows, probes, look-dev timing.",
    tags: ["lighting"],
  },
  VFX: {
    description: "Overdraw, juice/feedback, particles, Niagara vocabulary.",
    tags: ["vfx"],
  },
  Optimization: {
    description: "Measure first — draws, memory, mobile, profiling tools.",
    tags: ["optimization"],
  },
  "Tools & Pipelines": {
    description: "Validation, naming, Python/C#, git, Houdini HDAs, builds.",
    tags: ["pipeline", "tools"],
  },
  Unreal: {
    description: "Nanite, Lumen, materials, Niagara, PCG, Insights.",
    tags: ["unreal"],
  },
  "Design Literacy": {
    description: "Systems, meaningful play, fairness — shelf-book literacy for TAs.",
    tags: ["design"],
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
