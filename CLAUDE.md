# EvilQuiz

A quiz app for practising test questions. A React single-page application with no backend: every
piece of data lives in the user's browser, and the app is an installable PWA that works offline.

Node.js per `.node-version`, pnpm per `packageManager` in `package.json`. Vite, React, TypeScript,
CSS Modules over design tokens, React Router, Dexie over IndexedDB, vite-plugin-pwa. Served as
static files by nginx from the Docker image.

## Source map

- `src/main.tsx` mounts the router and the PWA update prompt.
- `src/app/` the routes, the layout and the route error page.
- `src/pages/` one component per route.
- `src/components/eq/` the `Eq` primitives every screen is built from.
- `src/styles/` the design tokens and the base styles.
- `src/data/` the IndexedDB database and everything that reads or writes it.
- `src/pwa/` the service worker registration.
- `e2e/` the Playwright tests, run against the production build on desktop and mobile.
- `nginx/` the server configuration of the image.
- `docs/design/` the canvas exports of the screens.

The rules are in `.claude/rules/` and load themselves — always, or when a file in their area is read.

## Commands

- `pnpm dev` — run at `http://localhost:5173`
- `pnpm build` — type-check and build into `dist/`
- `pnpm lint` / `pnpm format` / `pnpm format:check` — lint / format / verify formatting
- `pnpm test` — unit and component tests; `pnpm test <file>` runs one file
- `pnpm e2e` — Playwright tests against `pnpm preview` of the last `pnpm build`
- `pnpm ai-check` — verify the AI instruction length limits
- `pnpm verify` — all of the above
