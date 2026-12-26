# ADR-0018: Trasy jsou česky, filtry žijí v URL a kvíz i test jdou ovládat klávesnicí

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Frontend a UI
- **Důvod:** odvozený

## Kontext

Aplikace má pět hlavních sekcí a seznamy s hledáním a filtry, ze kterých se odchází na detail a zpět.
Klávesové zkratky schválil vlastník 2026-11-29.

## Rozhodnutí

- Trasy jsou česky (`/otazky`, `/kviz`, `/cvicny-test`, `/historie`). Detail otázky a výsledky mají
  adresu s ID. Definuje je `routes.ts`.
- Hledání, filtry a počet načtených položek seznamu jsou v query řetězci. Návrat z detailu obnoví
  hledání i posun stránky.
- Každá trasa má svůj název v titulku dokumentu.
- Klávesy v kvízu a v testu: `1` až `4` odpověď, `Enter` a `→` další, `←` předchozí, v kvízu `T`
  značka těžké. Zkratky mlčí v textovém poli a pod otevřeným dialogem.

## Zvažované alternativy

- Stav filtrů mimo URL: PR #16 volí URL bez zdůvodnění. Odvozeno: adresa jde uložit a tlačítko Zpět
  vrátí seznam tak, jak byl.
- Anglické trasy: nikde zapsané nejsou. Odvozeno: adresy jsou součástí českého rozhraní.

## Důsledky

- Názvy tras a parametrů jsou rozhraní pro záložky a odkazy. Jejich změna rozbije uložené adresy.
- Zkratky nejsou jediná cesta: každou akci jde provést i tlačítkem.

## Zdroje

- PR #16 (`eaf2c82`), PR #17 (`ba816d3`), PR #27 (`09c8b84`), PR #36 (`2ecdfb1`), PR #38 (`9a7b705`),
  PR #57 (`7252ae8`)
- [src/app/shell/routes.ts](../../src/app/shell/routes.ts)
- [src/app/practice/keys.ts](../../src/app/practice/keys.ts)
- [src/app/pages/QuestionsPage.tsx](../../src/app/pages/QuestionsPage.tsx)
- Rozhodnutí vlastníka z 2026-11-29, mimo repozitář
