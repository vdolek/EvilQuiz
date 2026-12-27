# EvilQuiz

Aplikace na procvičování testových otázek. Jednostránková aplikace v Reactu bez backendu: všechna
data zůstávají v prohlížeči (IndexedDB), aplikace se instaluje jako PWA a funguje offline. Rozhraní
je česky a počítá stejně s desktopem i mobilem.

> **Proprietární software, všechna práva vyhrazena.** Repozitář je veřejný ke čtení, ne k použití.
> Neuděluje se žádné právo software spouštět, kopírovat, měnit ani šířit; viz
> [LICENSE.txt](LICENSE.txt). Před jakýmkoli použitím se zeptejte.

## Technologie

Vite, React s React Compilerem, TypeScript, CSS Modules nad designovými tokeny s vlastními
komponentami, React Router, Dexie nad IndexedDB, vite-plugin-pwa (Workbox). Vitest s Testing Library,
Playwright. ESLint a Prettier. Statický build servíruje nginx.

Mapa projektu a příkazy: [CLAUDE.md](CLAUDE.md); konvence: `.claude/rules/` (anglicky); rozhodnutí
a jejich důvody: [docs/adr/](docs/adr/README.md). Nasazení: [deploy/README.md](deploy/README.md).

## Rozvržení repozitáře

- `src/` projekt aplikace: kód, testy a konfigurace nástrojů.
- `deploy/` popis nasazení, ukázkový Compose a konfigurace nginx.
- `docs/` rozhodnutí, podklady otázek a postupy.
- `.github/` workflow, šablony a skripty.

## Lokální vývoj

### Předpoklady

Node.js podle `src/.node-version` (nejméně 26) a pnpm podle `packageManager` v `src/package.json`
(`npm install --global pnpm`; pnpm se pak samo přepne na připnutou verzi).

### Sestavení a spuštění

Projekt aplikace je `src/`; všechny příkazy se pouštějí odtud.

```
cd src
pnpm install
pnpm dev                                               # http://localhost:5173
```

Service worker je jen v produkčním buildu: `pnpm build && pnpm preview` ho servíruje na
`http://localhost:4173`.

### Testy

```
pnpm exec playwright install chromium-headless-shell   # jednou, kvůli pnpm e2e
pnpm verify                                            # vše, co běží v CI
```
