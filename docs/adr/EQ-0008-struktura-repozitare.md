# EQ-0008: Projekt aplikace žije v `src/`, kořen patří repozitáři jako celku

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Architektura
- **Důvod:** doložený

## Kontext

Po založení ležely `package.json`, konfigurace nástrojů a kód v kořeni vedle workflow, Dockerfile
a pokynů pro AI.

## Rozhodnutí

- `src/` je projekt aplikace: `package.json`, lockfile, konfigurace nástrojů, `index.html`, `public/`,
  kód v `src/app/` a E2E testy v `src/e2e/`. Příkazy se pouštějí z `src/`.
- Kořen drží jen to, co se týká repozitáře jako celku: `.github/`, `.claude/`, `deploy/`, `docs/`,
  Dockerfile a licenci.
- Kód v `src/app/` je členěný podle rolí. Mapu vede [CLAUDE.md](../../CLAUDE.md).
- Mezi složkami se importuje přes alias `@/`. Komponenta má vlastní soubor stejného jména; stránka je
  `<Name>Page.tsx` v `src/app/pages/`.

## Zvažované alternativy

- Vše v kořeni: stav po PR #1. PR #3 projekt přesunul, aby kořen držel jen to, co se týká celého
  repozitáře.

## Důsledky

- CI, Dockerfile, Dependabot i hook pro AI pracují se `src/` jako s pracovním adresářem.
- Prettier a ESLint běží jen nad `src/`. V souborech mimo něj, tedy v dokumentaci, workflow
  a konfiguraci nginx, kontroluje CI jen odkazy na ADR a délku instrukcí.

## Zdroje

- PR #3 (`068470b`), PR #9 (`c6f24c5`)
- [CLAUDE.md](../../CLAUDE.md): mapa repozitáře
- [.claude/rules/code.md](../../.claude/rules/code.md)
- [src/eslint.config.ts](../../src/eslint.config.ts): `no-restricted-imports`
