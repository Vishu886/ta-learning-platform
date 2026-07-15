# TA Learning Platform

Offline-first Technical Artist learning platform — personal mentor, 12-month curriculum, knowledge base, flashcards, quizzes, interview banks, and portfolio tracking. Built as an installable PWA with all data stored locally in IndexedDB.

**Live site:** https://vishu886.github.io/ta-learning-platform/

## What is seeded

On first load (and via Settings → restore seed), IndexedDB receives:

- **52-week / 12-month roadmap** (~3h/day) with objectives, topics, resources, exercises, mini projects, portfolio pieces, revision days, interview prompts
- **Mentor courses + lessons** for every curriculum pillar (Fundamentals → Interview Prep) with Explanation / Analogy / Game example / Mini project / Homework / Quiz / Interview / Mistakes / Tips
- **Build 20 Projects** guided course + matching Challenges
- **Knowledge base notes** (Beginner → Advanced) plus Learning Journal template
- **Quiz banks** per mentor lesson + month-aligned topic quizzes with explanations
- **Interview banks** (Unity / Unreal / TA / Shader / Coding / HR / Behavioral + expansions)
- **Flashcard decks** (textbook-style study aids with Why-TAs-care backs + book+page citations)
- Goals, daily mentor tasks, and milestone achievements

## Personal Mentor

Open **Mentor** (`/mentor/`) for:

- Mentor rules and recommended next lesson
- Section-by-section lesson player with check-understanding prompts
- Mark complete → linked quiz attempt (weak tags feed the mentor dashboard)
- Progress summary + links into Roadmap / Courses / Flashcards / Interview / Notes

## Tech stack

- Next.js static export · React · TypeScript
- Tailwind CSS · shadcn/ui
- IndexedDB (Dexie.js) · PWA (Serwist)
- GitHub Pages via GitHub Actions (`basePath`: `/ta-learning-platform`)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000/ta-learning-platform](http://localhost:3000/ta-learning-platform) (basePath applies in production; local may vary by Next config).

Use **Settings** to export/import JSON backups or force-restore seed (`SEED_VERSION` bumps fill missing IDs via `ensureSeedCompleteness`).

## Production build

```bash
npm run build
```

Static files export to `out/` and deploy under `/ta-learning-platform`.

## Project structure

```
src/
  app/                 # Routes (including /mentor)
  features/            # Mentor, courses, notes, flashcards, quiz, interview…
  lib/curriculum/      # Source curriculum banks
  lib/db/seed/         # IndexedDB seed modules composed into SEED_VERSION
```

## License

Private — personal learning platform for Vishal Thakur.
