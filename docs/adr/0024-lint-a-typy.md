# ADR-0024: Lint navíc zakazuje ruční memoizaci, importy přes `../` a výchozí exporty

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Testování a kvalita
- **Důvod:** potvrzený vlastníkem

## Kontext

Pravidla pro kód stála jen v pokynech pro AI. Část z nich umí zkontrolovat ESLint.

## Rozhodnutí

ESLint, Prettier a opravu nálezů určuje [SHR-0022](shared/SHR-0022-lint-a-format-typescriptu.md).

- Lint dále zakazuje ruční memoizaci, importy přes `../` a výchozí exporty v `app/`.
- TypeScript má zapnuté striktní volby nad rámec `strict`.
- Velké verze jdou u npm v Dependabotu ve skupinách `react`, `lint` a `test`.

## Zvažované alternativy

- Jiné varianty zapsané nejsou.

## Důsledky

- `code.md` nese jen to, co stroj nezkontroluje. Memoizuje React Compiler.

## Zdroje

- PR #9 (`c6f24c5`)
- [src/eslint.config.ts](../../src/eslint.config.ts), [src/tsconfig.base.json](../../src/tsconfig.base.json)
- [.claude/rules/code.md](../../.claude/rules/code.md)
- [src/package.json](../../src/package.json): `lint`, `format:check`
- [.github/dependabot.yml](../../.github/dependabot.yml)
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
