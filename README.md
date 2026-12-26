# EvilQuiz

Aplikace na procvičování testových otázek. Jednostránková aplikace v Reactu bez backendu: všechna
data zůstávají v prohlížeči (IndexedDB), aplikace se instaluje jako PWA a funguje offline. Rozhraní
je česky a počítá stejně s desktopem i mobilem.

> **Proprietární software, všechna práva vyhrazena.** Repozitář je veřejný ke čtení, ne k použití.
> Neuděluje se žádné právo software spouštět, kopírovat, měnit ani šířit; viz
> [LICENSE.txt](LICENSE.txt). Před jakýmkoli použitím se zeptejte.

## Stack

Vite, React s React Compilerem, TypeScript, CSS Modules nad designovými tokeny s vlastními
komponentami, React Router, Dexie nad IndexedDB, vite-plugin-pwa (Workbox). Vitest s Testing Library,
Playwright. ESLint a Prettier.

Mapa projektu a konvence: [CLAUDE.md](CLAUDE.md) a `.claude/rules/` (anglicky). Rozhodnutí a jejich
důvody: [docs/adr/](docs/adr/README.md).

## Místní vývoj

Předpoklady: Node.js podle `src/.node-version` (nejméně 22.18) a pnpm podle `packageManager`
v `src/package.json` (`npm install --global pnpm`; pnpm se pak samo přepne na připnutou verzi).

Projekt aplikace je `src/`; všechny příkazy se pouštějí odtud.

```
cd src
pnpm install
pnpm exec playwright install chromium-headless-shell   # jednou, kvůli pnpm e2e
pnpm dev                                               # http://localhost:5173
pnpm verify                                            # vše, co běží v CI
```

Service worker je jen v produkčním buildu: `pnpm build && pnpm preview` ho servíruje na
`http://localhost:4173`.

## Docker

Větev `master` publikuje `ghcr.io/vdolek/evilquiz:edge` a `:master-<sha>`; GitHub Release `vX.Y.Z`
publikuje `:X.Y.Z`, `:X.Y`, `:X` a `:latest`. Každé pondělí se `edge` sestaví znovu bez cache, aby
dostal opravy základních obrazů; `latest` je dostane s dalším vydáním. Obraz je nginx, který servíruje statický build na portu
8080. Na `/healthz` odpovídá kontrole stavu a na `/version` vrací verzi, commit a datum sestavení.
Build z větve `master` má verzi `<poslední vydání>-edge.<počet commitů od něj>`. TLS končí před
obrazem; mimo `localhost` potřebuje service worker HTTPS.

```
docker build -t evilquiz .   # z kořene repozitáře
docker run --rm -p 8080:8080 evilquiz
```

`deploy/docker-compose.yml` spouští publikovaný obraz za reverzní proxy, na které končí TLS. Značku
obrazu a port hostitele určuje `deploy/.env` (v `.gitignore`; klíče popisuje `deploy/.env.example`).

```
cd deploy
cp .env.example .env
docker compose up -d
```

Klíče a tokeny, jejich výměnu a co se jí rozbije, popisuje [deploy/README.md](deploy/README.md).
