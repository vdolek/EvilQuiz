# ADR-0024: Pravidla kódu vynucuje ESLint a striktní TypeScript; nález se opravuje v kódu

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Testování a kvalita
- **Důvod:** potvrzený vlastníkem

## Kontext

Pravidla pro kód stála jen v pokynech pro AI. Část z nich umí zkontrolovat ESLint.

## Rozhodnutí

- ESLint běží s typovými pravidly a bez tolerance varování. Formát drží Prettier.
- Co lint zkontrolovat umí, je jeho chybou a v pokynech už nestojí: zákaz vypínat pravidla
  komentářem, zákaz komentářů `@ts-`, zákaz ruční memoizace, zákaz importů přes `../` a zákaz
  výchozích exportů v `app/`.
- TypeScript má zapnuté striktní volby nad rámec `strict`.
- Nález lintu nebo typů se opraví v kódu, nikdy uvolněním pravidla.

## Zvažované alternativy

- Pravidla jen jako text v pokynech: stav před PR #9. Pravidlo, které hlídá stroj, nejde přehlédnout
  a nezabírá místo v pokynech ([ADR-0055](0055-delka-pokynu-jen-na-soubor.md)).
- Výjimka komentářem v kódu: konfigurace ji dělá neúčinnou.

## Důsledky

- Pravidlo nejde obejít v jednom souboru. Výjimka znamená změnit konfiguraci.
- Důvod zákazu ruční memoizace je v konfiguraci: memoizuje React Compiler.
- `code.md` nese jen to, co stroj nezkontroluje.

## Zdroje

- PR #9 (`c6f24c5`)
- [src/eslint.config.ts](../../src/eslint.config.ts), [src/tsconfig.base.json](../../src/tsconfig.base.json)
- [.claude/rules/code.md](../../.claude/rules/code.md)
- [src/package.json](../../src/package.json): `lint`, `format:check`
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
