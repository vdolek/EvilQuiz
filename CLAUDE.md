# EvilQuiz

A quiz app for practising test questions. A React single-page application with no backend: every
piece of data lives in the user's browser, and the app is an installable PWA that works offline.

Node.js per `src/.node-version`, pnpm per `packageManager` in `src/package.json`. Vite, React,
TypeScript, CSS Modules over design tokens, React Router, Dexie over IndexedDB, vite-plugin-pwa.
Served as static files by nginx from the Docker image.

## Repository map

`src/` is the application project: `package.json`, the tool configurations, `index.html`, `public/`
and the code. Everything outside it belongs to the repository as a whole.

- `src/app/main.tsx` mounts the router and installs the automatic PWA update.
- `src/app/shell/` the routes, the layout, the route error page and the error dialog.
- `src/app/pages/` one component per route.
- `src/app/components/eq/` the `Eq` primitives every screen is built from.
- `src/app/styles/` the design tokens and the base styles.
- `src/app/content/` the questions of the past tests and their comments as JSON, read through
  `content.ts`.
- `src/app/data/` the IndexedDB database and everything that reads or writes it.
- `src/app/practice/` the quiz selection, the practice test draw and scoring, and the keyboard shortcuts.
- `src/app/pwa/` the service worker registration.
- `src/e2e/` the Playwright tests, run against the production build on desktop and mobile.
- `deploy/nginx/` the server configuration of the image.
- `docs/visual-proof.md` how a pull request gets its screenshots.
- `docs/adr/` the records of the significant decisions (ADR), in Czech, indexed in its `README.md`.

The rules are in `.claude/rules/` and load themselves — always, or when a file in their area is read.

## Project rules

- `/security-review` (`github.md`) also covers stored data and Markdown rendering.
- The repository is public.

## Commands

Run everything from `src/`.

- `pnpm dev` — run at `http://localhost:5173`
- `pnpm build` — type-check and build into `dist/`
- `pnpm lint` / `pnpm format` / `pnpm format:check` — lint / format / verify formatting
- `pnpm test` — unit and component tests; `pnpm test <file>` runs one file
- `pnpm e2e` — Playwright tests against `pnpm preview` of the last `pnpm build`
- `pnpm ai-check` — verify the AI instruction length limits
- `pnpm verify` — all of the above
- `pnpm screenshots <dir> <name>=<path>…` — desktop and mobile screenshots for a pull request,
  against `pnpm preview` of the last `pnpm build`
