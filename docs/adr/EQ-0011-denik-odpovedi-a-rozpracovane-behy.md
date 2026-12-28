# EQ-0011: Odpovědi tvoří deník; rozpracovaný kvíz a test i jejich výsledky se ukládají

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-04
- **Oblast:** Data
- **Důvod:** doložený

## Kontext

Rozpracovaný cvičný test se ztratil při znovunačtení, při přechodu jinam nebo když telefon aplikaci
na pozadí zavřel (PR #24). Odevzdaný test zmizel, jakmile uživatel stránku opustil (PR #30). Kvíz
se choval stejně (PR #36, PR #39).

## Rozhodnutí

- Tabulka `answers` má řádek na každou odpověď: otázka, zvolená možnost v původním pořadí,
  správnost, režim a čas. Řádky se nemění. Stav otázky a statistiky se počítají z poslední odpovědi
  na otázku.
- `runningTests` a `runningQuizzes` drží nejvýš jeden rozpracovaný test a jeden kvíz s pořadím
  možností a dosavadními odpověďmi. Ukládá se každá změna. Test pokračuje s běžícím časem.
- `testResults` a `quizResults` drží odevzdané testy a ukončené kvízy s aspoň jednou odpovědí.
  Výsledek jde znovu otevřít na vlastní adrese.
- Uložení výsledku a odpovědí a smazání rozpracovaného běhu je jedna transakce.
- „Smazat historii“ maže odpovědi i výsledky testů a kvízů. Vyřazení a značky těžkých maže jen se
  zapnutým přepínačem. Rozpracovaný běh nemaže.

## Zvažované alternativy

- Držet běh jen v paměti stránky: původní stav, běh se ztrácel (PR #24, PR #36).
- Ukládat jen souhrny místo jednotlivých odpovědí: nikde zapsané není. Historie odpovědí je funkce
  aplikace (PR #18).

## Důsledky

- Deník roste s každou odpovědí a statistiky ho čtou celý. Chování při velkém počtu odpovědí se
  zatím neřešilo.
- Je-li běh otevřený ve dvou kartách, změna se uloží jen do téhož běhu. Karta svůj běh zahodí, když
  ho jiná ukončí nebo nahradí.
- Uložené běhy a výsledky odkazují na ID otázek ([EQ-0009](EQ-0009-obsah-jako-json.md)).

## Zdroje

- PR #17 (`ba816d3`), PR #18 (`8aa514d`), PR #24 (`0acb1ed`), PR #30 (`de3a2a1`), PR #31 (`9856b1e`),
  PR #36 (`2ecdfb1`), PR #39 (`4f98454`)
- [src/app/data/db.ts](../../src/app/data/db.ts), [src/app/data/answers.ts](../../src/app/data/answers.ts)
- [src/app/data/runningTest.ts](../../src/app/data/runningTest.ts),
  [src/app/data/runningQuiz.ts](../../src/app/data/runningQuiz.ts)
- [src/app/data/testResults.ts](../../src/app/data/testResults.ts),
  [src/app/data/quizResults.ts](../../src/app/data/quizResults.ts)
