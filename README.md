# TA Learning Platform

Offline-first Technical Artist learning platform — portfolio, knowledge base, study tracker, and career dashboard. Built as an installable PWA with all data stored locally in IndexedDB.

**Live site:** `https://<username>.github.io/ta-learning-platform/`

## Features (roadmap)

- Portfolio & public pages
- Learning hub with roadmap, courses, and study timer
- Knowledge base with markdown, tags, and backlinks
- Flashcards (SM-2 spaced repetition) and quizzes
- Interview prep and engine-specific challenges
- Project kanban, goals, calendar, analytics, achievements
- Fully offline PWA, deployable free on GitHub Pages

## Tech stack

- Next.js (static export) · React · TypeScript
- Tailwind CSS · shadcn/ui
- IndexedDB (Dexie.js) · PWA (Serwist / Turbopack)
- GitHub Pages via GitHub Actions

## Progressive Web App

- Service worker precaches the app shell (Serwist)
- Web app manifest at `/manifest.webmanifest`
- Install prompt on supported browsers
- Offline fallback page at `/~offline`
- Local IndexedDB continues to work fully offline

Install tips:
- **Chrome / Edge:** install icon in the address bar after first visit on HTTPS or localhost
- **iPhone / iPad:** Share → Add to Home Screen
- **Desktop:** use the Install app banner when shown

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Service worker registration is most reliable after a production build (`npm run build`) served over HTTPS or localhost.

On first load the app creates an IndexedDB database (`ta-learning-platform`) and seeds a Technical Artist curriculum. Use **Settings** to export/import JSON backups or restore seed content.

## Production build

```bash
npm run build
```

Static files are exported to `out/`. In production, the app is served under `/ta-learning-platform` (GitHub Pages base path).

## Deploy to GitHub Pages

1. Create a GitHub repository named `ta-learning-platform`.
2. Push this project to the `main` branch.
3. In repository **Settings → Pages**, set source to **GitHub Actions**.
4. Push to `main` — the workflow in `.github/workflows/deploy.yml` builds and deploys automatically.

## Project structure

```
src/
  app/           # Route pages (static shells)
  components/    # UI, layout, shared
  config/        # Site config, navigation
  features/      # Domain modules (added per phase)
  lib/           # Utilities, DB, sync
  stores/        # Ephemeral UI state (Zustand)
```

## License

Private — personal learning platform for Vishal Thakur.
