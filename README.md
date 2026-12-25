# EvilQuiz

A quiz app for practising test questions. A React single-page application with no backend: all
data stays in the browser (IndexedDB), and the app installs as a PWA and works offline. The UI is
Czech and built for desktop and mobile alike.

> **Proprietary — all rights reserved.** This repository is public to read, not to use. No right to
> run, copy, modify or distribute the software is granted; see [LICENSE.txt](LICENSE.txt) and ask
> before you use anything.

## Stack

Vite, React with React Compiler, TypeScript, CSS Modules over design tokens with our own components,
React Router, Dexie over IndexedDB, vite-plugin-pwa (Workbox). Vitest with Testing Library,
Playwright. ESLint and Prettier.

Project map and conventions: [CLAUDE.md](CLAUDE.md) and `.claude/rules/`.

## Local development

Prerequisites: Node.js per `src/.node-version` (at least 22.18) and pnpm per `packageManager` in
`src/package.json` (`npm install --global pnpm`; pnpm then switches itself to the pinned version).

The application project is `src/`; run every command from there.

```
cd src
pnpm install
pnpm exec playwright install chromium-headless-shell   # once, for pnpm e2e
pnpm dev                                               # http://localhost:5173
pnpm verify                                            # everything CI runs
```

The service worker exists only in the production build: `pnpm build && pnpm preview` serves it at
`http://localhost:4173`.

## Docker

`master` publishes `ghcr.io/vdolek/evilquiz:edge` and `:master-<sha>`; a GitHub Release `vX.Y.Z`
publishes `:X.Y.Z`, `:X.Y`, `:X` and `:latest`. The image is nginx serving the static build on port
8080, with `/healthz` for health checks and `/version` for the version, the commit and the build date.
A build from `master` is versioned `<last release>-edge.<commits since>`. TLS is terminated in front of it; a service worker needs
HTTPS outside `localhost`.

```
docker build -t evilquiz .   # from the repository root
docker run --rm -p 8080:8080 evilquiz
```

`deploy/docker-compose.yml` runs the published image behind a reverse proxy that terminates TLS.
`deploy/.env` (gitignored, `deploy/.env.example`
documents the keys) picks the image tag and the host port.

```
cd deploy
cp .env.example .env
docker compose up -d
```
