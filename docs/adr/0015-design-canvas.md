# ADR-0015: Design canvas v Claude je jediný a závazný zdroj návrhu

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-24
- **Oblast:** Práce s AI
- **Důvod:** potvrzený vlastníkem

## Kontext

Každá obrazovka potřebuje vlastní návrh. Vlastník 2026-11-29 zadal, že návrhy vznikají na design
canvasu v Claude. Do 2026-12-24 repozitář držel statické exporty canvasu.

## Rozhodnutí

Kresbu před kódem a její schválení určuje [SHR-0003](shared/SHR-0003-plan-kresba-a-rada-pull-requestu.md).

- Návrhy vznikají na design canvasu v Claude.
- Canvas je závazný v hodnotách. Kód ho následuje, nikdy naopak.
- Deska, kterou nahradila novější kresba, nese v názvu předponu „Nahrazeno – “. Ostatní desky platí.
- Repozitář návrhy ani jejich exporty nedrží. Jediným zdrojem je canvas.

## Zvažované alternativy

- Exporty canvasu v repozitáři: vedl je od PR #15, PR #56 je odstranil. Export se musel obnovovat při
  každé změně obrazovky a mohl se s canvasem rozejít.
- Navrhovat přímo v kódu: pravidlo to vylučuje. Důvod zapsaný není.

## Důsledky

- Návrh není v repozitáři ani v jeho historii. Kdo nemá přístup ke canvasu, vidí jen kód a snímky
  v pull requestech ([SHR-0025](shared/SHR-0025-snimky-pred-a-po.md)).
- Canvas je jediná kopie návrhů. Jeho záloha určená není.

## Zdroje

- PR #2 (`1b60b9a`), PR #15 (`69218a9`), PR #56 (`beea53e`)
- [.claude/rules/screens.md](../../.claude/rules/screens.md),
  [.claude/rules/ui.md](../../.claude/rules/ui.md)
- Rozhodnutí vlastníka z 2026-11-29 a 2026-12-24, mimo repozitář
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
