import type { Reference } from "./types";

/**
 * Local study-shelf books incorporated into week readings.
 * Citations use: *(Book Title, p. N)* or *(Book Title, 3rd ed., p. N)*.
 * Page numbers refer to printed book pages from the editions listed here.
 */

export type StudyBook = {
  id: string;
  shortCite: string;
  title: string;
  author: string;
  edition?: string;
  year: number;
  whyForTA: string;
};

export const STUDY_BOOKS: StudyBook[] = [
  {
    id: "epta",
    shortCite: "Essential Programming for the Technical Artist",
    title: "Essential Programming for the Technical Artist",
    author: "Chris Roda",
    year: 2024,
    whyForTA:
      "Programming mindset for artists: guerrilla tools vs tools-team craft, languages TAs actually touch, automation, files/JSON, GUIs, regex for naming/pipelines.",
  },
  {
    id: "hgd3",
    shortCite: "Holistic Game Development with Unity, 3rd ed.",
    title: "Holistic Game Development with Unity",
    author: "Penny de Byl",
    edition: "3rd ed.",
    year: 2019,
    whyForTA:
      "Unity-flavored bridge of art + scripts: engine main loop, meshes/normals/UVs, power-of-two textures, LOD/culling optimization tricks, atlases.",
  },
  {
    id: "rop",
    shortCite: "Rules of Play",
    title: "Rules of Play: Game Design Fundamentals",
    author: "Katie Salen & Eric Zimmerman",
    year: 2004,
    whyForTA:
      "Systems thinking for collaborating with designers: meaningful play, games-as-systems, emergence, magic circle — how art tools shape player experience.",
  },
  {
    id: "gdp",
    shortCite: "The Game Designer’s Playlist",
    title: "The Game Designer’s Playlist",
    author: "Zack Hiwiller",
    year: 2019,
    whyForTA:
      "Playable systems literacy: simplicity vs complexity, fairness of randomness, mechanics-as-message — useful when TAs build prototyping toys and VFX feedback.",
  },
];

export type BookPageCite = {
  bookId: StudyBook["id"];
  /** Printed page number (or start of a short range). */
  page: number;
  /** Optional end page for a range. */
  pageEnd?: number;
  note: string;
};

export function formatBookCite(cite: BookPageCite): string {
  const book = STUDY_BOOKS.find((b) => b.id === cite.bookId);
  if (!book) return `(Unknown source, p. ${cite.page})`;
  const ed = book.edition ? `, ${book.edition}` : "";
  const pages =
    cite.pageEnd && cite.pageEnd !== cite.page
      ? `pp. ${cite.page}–${cite.pageEnd}`
      : `p. ${cite.page}`;
  return `(${book.shortCite}${ed}, ${pages})`;
}

/** Inline markdown citation helper used inside readings. */
export function cite(bookId: BookPageCite["bookId"], page: number, pageEnd?: number): string {
  return `*${formatBookCite({ bookId, page, pageEnd, note: "" })}*`;
}

export function bookCiteToReference(cite: BookPageCite): Reference {
  const book = STUDY_BOOKS.find((b) => b.id === cite.bookId)!;
  const pages =
    cite.pageEnd && cite.pageEnd !== cite.page
      ? `pp. ${cite.page}–${cite.pageEnd}`
      : `p. ${cite.page}`;
  return {
    title: `${book.title}${book.edition ? ` (${book.edition})` : ""} — ${cite.note} (${pages})`,
    author: book.author,
    type: "book",
  };
}

/**
 * Curated “Further reading” shelves by roadmap month (1–12).
 * Prefer Holistic 3rd ed. over older PDFDrive edition where topics overlap.
 */
export function furtherReadingForMonth(month: number): BookPageCite[] {
  const byMonth: Record<number, BookPageCite[]> = {
    // Month 1 — Foundations
    1: [
      {
        bookId: "epta",
        page: 5,
        pageEnd: 14,
        note: "Role of programming in TA life; Rule #1 & guerrilla vs tools team",
      },
      {
        bookId: "hgd3",
        page: 17,
        pageEnd: 26,
        note: "How game engines work & the main loop",
      },
      {
        bookId: "rop",
        page: 50,
        pageEnd: 55,
        note: "Games as systems (objects, attributes, relationships, environment)",
      },
    ],
    2: [
      {
        bookId: "hgd3",
        page: 62,
        pageEnd: 72,
        note: "Game art asset primer & power-of-two textures",
      },
      {
        bookId: "hgd3",
        page: 91,
        pageEnd: 94,
        note: "Polygons and normals",
      },
      {
        bookId: "epta",
        page: 15,
        pageEnd: 17,
        note: "Programming strategies: task ID, one line at a time",
      },
    ],
    3: [
      {
        bookId: "hgd3",
        page: 13,
        pageEnd: 16,
        note: "Texture, UV mapping, color, specular & shaders as surface programs",
      },
      {
        bookId: "hgd3",
        page: 27,
        pageEnd: 46,
        note: "Scripting primer (logic, functions, variables) for Unity TAs",
      },
      {
        bookId: "epta",
        page: 18,
        pageEnd: 23,
        note: "Languages TAs meet: Python, HLSL/GLSL, C#",
      },
    ],
    4: [
      {
        bookId: "hgd3",
        page: 17,
        pageEnd: 26,
        note: "Engine managers (graphics/physics/input) framing URP work",
      },
      {
        bookId: "rop",
        page: 33,
        pageEnd: 39,
        note: "Meaningful play: action → outcome must be discernable & integrated",
      },
      {
        bookId: "gdp",
        page: 1,
        pageEnd: 11,
        note: "Simplicity birthing complexity (Go) — system elegance for tools",
      },
    ],
    5: [
      {
        bookId: "hgd3",
        page: 62,
        pageEnd: 68,
        note: "Art assets in engine; conditioning & reuse mindset",
      },
      {
        bookId: "epta",
        page: 7,
        pageEnd: 13,
        note: "Pipeline / look-dev / VFX discipline expectations",
      },
      {
        bookId: "hgd3",
        page: 137,
        pageEnd: 146,
        note: "Optimizing game space: poly reduction, LOD, billboards",
      },
    ],
    6: [
      {
        bookId: "hgd3",
        page: 153,
        pageEnd: 157,
        note: "Sprites & texture atlases (batching cousins)",
      },
      {
        bookId: "epta",
        page: 20,
        pageEnd: 21,
        note: "HLSL/GLSL & C# as TA-facing languages",
      },
      {
        bookId: "rop",
        page: 150,
        pageEnd: 155,
        note: "Magic circle framing — tools define play space boundaries",
      },
    ],
    7: [
      {
        bookId: "hgd3",
        page: 138,
        pageEnd: 146,
        note: "LOD, culling, fog, texture tricks for budgeted worlds",
      },
      {
        bookId: "epta",
        page: 12,
        pageEnd: 13,
        note: "Lighting, rendering & look-dev programming expectations",
      },
      {
        bookId: "gdp",
        page: 13,
        pageEnd: 28,
        note: "Randomness, agency & fairness — useful for VFX & proc noise UX",
      },
    ],
    8: [
      {
        bookId: "epta",
        page: 5,
        pageEnd: 7,
        note: "MVP & Rule #1 when scripting editor tools",
      },
      {
        bookId: "epta",
        page: 303,
        pageEnd: 311,
        note: "File processing strategy & JSON for pipeline data",
      },
      {
        bookId: "epta",
        page: 350,
        pageEnd: 358,
        note: "GUI tooling mindset (who/what/where/when)",
      },
    ],
    9: [
      {
        bookId: "epta",
        page: 18,
        pageEnd: 23,
        note: "Language map: when Python vs C# vs shading languages",
      },
      {
        bookId: "hgd3",
        page: 27,
        pageEnd: 57,
        note: "Scripting objects & arrays as TA glue language",
      },
      {
        bookId: "epta",
        page: 464,
        pageEnd: 482,
        note: "Regular expressions for naming & path hygiene",
      },
    ],
    10: [
      {
        bookId: "gdp",
        page: 1,
        pageEnd: 11,
        note: "Elegant simple rules → vast possibility space",
      },
      {
        bookId: "rop",
        page: 156,
        pageEnd: 165,
        note: "Games as emergent systems — procedural content warning lights",
      },
      {
        bookId: "gdp",
        page: 101,
        pageEnd: 115,
        note: "Challenging complexity without drowning players (or artists)",
      },
    ],
    11: [
      {
        bookId: "epta",
        page: 10,
        pageEnd: 11,
        note: "Procedural world-building expectations for TAs",
      },
      {
        bookId: "hgd3",
        page: 25,
        pageEnd: 26,
        note: "Procedural generation as runtime art manipulation",
      },
      {
        bookId: "rop",
        page: 50,
        pageEnd: 55,
        note: "Formal vs experiential systems when porting tools to UE",
      },
    ],
    12: [
      {
        bookId: "epta",
        page: 7,
        pageEnd: 10,
        note: "Pipeline discipline & shipping hygiene",
      },
      {
        bookId: "epta",
        page: 445,
        pageEnd: 456,
        note: "PEP 8 / naming conventions as team contracts",
      },
      {
        bookId: "gdp",
        page: 67,
        pageEnd: 82,
        note: "Mechanics as message — show your tools’ values in the reel",
      },
      {
        bookId: "rop",
        page: 33,
        pageEnd: 39,
        note: "Discernable outcomes for portfolio case studies",
      },
    ],
  };

  const m = Math.min(12, Math.max(1, month));
  return byMonth[m] ?? byMonth[1]!;
}

/** @deprecated Prefer furtherReadingForMonth — kept for call-site clarity with week objects. */
export function furtherReadingForWeek(week: number, month?: number): BookPageCite[] {
  if (month != null) return furtherReadingForMonth(month);
  // Approximate 4-week months; clamp so weeks 49–52 still map to month 12.
  return furtherReadingForMonth(Math.min(12, Math.ceil(week / 4.34)));
}

/** Bibliography block for Syllabus appendix. */
export function syllabusBibliography(): Array<{
  book: StudyBook;
  focusPages: string;
}> {
  return [
    {
      book: STUDY_BOOKS[0]!,
      focusPages: "Ch. 2–5, 14, 16, 19 (esp. pp. 5–23, 303–311, 350–358, 464–482)",
    },
    {
      book: STUDY_BOOKS[1]!,
      focusPages: "Ch. 1–2 (esp. pp. 13–27, 62–72, 91–94, 137–146, 153–157)",
    },
    {
      book: STUDY_BOOKS[2]!,
      focusPages: "Unit 1 Systems & Meaningful Play; Magic Circle; Emergent Systems (esp. pp. 33–39, 50–55, 150–165)",
    },
    {
      book: STUDY_BOOKS[3]!,
      focusPages: "Ch. 1–2, 6, 9 (esp. pp. 1–28, 67–82, 101–115)",
    },
  ];
}
