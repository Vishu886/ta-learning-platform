import type { Reference } from "./types";

/**
 * Local study-shelf books incorporated into week readings.
 * Print books cite printed pages: *(Book Title, p. N)* / *(…, 3rd ed., pp. N–M)*.
 * Web books (Book of Shaders) cite chapters: *(The Book of Shaders, ch. 05)*.
 */

export type StudyBook = {
  id: string;
  shortCite: string;
  title: string;
  author: string;
  edition?: string;
  year: number;
  whyForTA: string;
  /** Landing page for web books / companion sites. */
  url?: string;
  /** How `page`/`pageEnd` on cites should be spoken. */
  citeStyle?: "page" | "chapter";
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
  {
    id: "bos",
    shortCite: "The Book of Shaders",
    title: "The Book of Shaders",
    author: "Patricio Gonzalez Vivo & Jen Lowe",
    year: 2015,
    url: "https://thebookofshaders.com/",
    citeStyle: "chapter",
    whyForTA:
      "Gentlest path into fragment-shader thinking: uniforms, shaping functions, colors, shapes, matrices, patterns, noise — perfect before/while Unity Shader Graph & HLSL.",
  },
];

export type BookPageCite = {
  bookId: StudyBook["id"];
  /**
   * Printed page (page-style books) or chapter number (chapter-style web books).
   * Book of Shaders chapters: 0 preface, 2 hello world, 5 shaping, 6 colors, 7 shapes, 9 patterns, 10 random, 11 noise…
   */
  page: number;
  /** Optional end page / end chapter for a short range. */
  pageEnd?: number;
  note: string;
  /** Optional deep link override (defaults from book.url + chapter for BoS). */
  url?: string;
};

function formatChapter(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

function citeLocator(book: StudyBook, cite: BookPageCite): string {
  if (book.citeStyle === "chapter") {
    const start = formatChapter(cite.page);
    if (cite.pageEnd != null && cite.pageEnd !== cite.page) {
      return `ch. ${start}–${formatChapter(cite.pageEnd)}`;
    }
    return `ch. ${start}`;
  }
  if (cite.pageEnd && cite.pageEnd !== cite.page) {
    return `pp. ${cite.page}–${cite.pageEnd}`;
  }
  return `p. ${cite.page}`;
}

export function bookChapterUrl(book: StudyBook, chapter: number): string | undefined {
  if (!book.url) return undefined;
  if (book.citeStyle !== "chapter") return book.url;
  const base = book.url.replace(/\/$/, "");
  return `${base}/${formatChapter(chapter)}/`;
}

export function formatBookCite(cite: BookPageCite): string {
  const book = STUDY_BOOKS.find((b) => b.id === cite.bookId);
  if (!book) return `(Unknown source, p. ${cite.page})`;
  const ed = book.edition ? `, ${book.edition}` : "";
  return `(${book.shortCite}${ed}, ${citeLocator(book, cite)})`;
}

/** Inline markdown citation helper used inside readings. */
export function cite(bookId: BookPageCite["bookId"], page: number, pageEnd?: number): string {
  return `*${formatBookCite({ bookId, page, pageEnd, note: "" })}*`;
}

export function bookCiteToReference(cite: BookPageCite): Reference {
  const book = STUDY_BOOKS.find((b) => b.id === cite.bookId)!;
  const locator = citeLocator(book, cite);
  const url =
    cite.url ??
    (book.citeStyle === "chapter" ? bookChapterUrl(book, cite.page) : book.url);
  return {
    title: `${book.title}${book.edition ? ` (${book.edition})` : ""} — ${cite.note} (${locator})`,
    author: book.author,
    type: "book",
    url,
  };
}

/**
 * Curated “Further reading” shelves by roadmap month (1–12).
 * Prefer Holistic 3rd ed. over older PDFDrive edition where topics overlap.
 * Book of Shaders chapters pull from https://thebookofshaders.com/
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
      {
        bookId: "bos",
        page: 0,
        note: "What is a shader? — teen-clear first words before Unity",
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
      {
        bookId: "bos",
        page: 1,
        pageEnd: 2,
        note: "Getting started + Hello World fragment",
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
      {
        bookId: "bos",
        page: 5,
        pageEnd: 7,
        note: "Shaping functions, colors, shapes — build intuition before Graph",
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
      {
        bookId: "bos",
        page: 8,
        pageEnd: 9,
        note: "Matrices & patterns — tiling, UV space literacy",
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
      {
        bookId: "bos",
        page: 10,
        pageEnd: 11,
        note: "Random & noise — the math behind dissolve, wind, dither",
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
      {
        bookId: "bos",
        page: 3,
        pageEnd: 4,
        note: "Uniforms & running shaders — how live parameters reach pixels",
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
      {
        bookId: "bos",
        page: 12,
        note: "Cellular noise — organic breakup for foam, rocks, camouflage",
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
      {
        bookId: "bos",
        page: 5,
        note: "Revisit shaping functions when authoring tool-preview gradients",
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
      {
        bookId: "bos",
        page: 11,
        pageEnd: 12,
        note: "Noise → cellular: procedural textures without huge bitmaps",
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
      {
        bookId: "bos",
        page: 2,
        note: "Show a Book-of-Shaders-style experiment in your reel (hello → pattern)",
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
    {
      book: STUDY_BOOKS[4]!,
      focusPages:
        "https://thebookofshaders.com/ — ch. 00–02 (start), 03–04 (uniforms), 05–09 (drawing), 10–12 (noise); open the interactive examples",
    },
  ];
}
