# ADR-0015: Každá obrazovka se nejdřív nakreslí na design canvas, jediný a závazný zdroj návrhu

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-24
- **Oblast:** Frontend a UI
- **Důvod:** potvrzený vlastníkem

## Kontext

Bez knihovny komponent ([ADR-0014](0014-vlastni-komponenty.md)) potřebuje každá obrazovka vlastní
návrh. Návrhy vznikají na design canvasu v Claude; tak to vlastník zadal 2026-11-29. Do 2026-12-24
repozitář držel statické exporty canvasu.

## Rozhodnutí

- Obrazovka se před kódem nakreslí na canvas, ve variantě pro desktop (1440 px) a pro mobil (390 px).
- Kresbu schvaluje vlastník dřív, než podle ní vznikne kód
  ([ADR-0041](0041-schvaleni-kresby-a-navazujici-pull-requesty.md)).
- Canvas je závazný v hodnotách. Kód ho následuje, nikdy naopak.
- Deska, kterou nahradila novější kresba, nese v názvu předponu „Nahrazeno – “. Ostatní desky platí.
- Repozitář návrhy ani jejich exporty nedrží. Jediným zdrojem je canvas.

## Zvažované alternativy

- Exporty canvasu v repozitáři: vedl je od PR #15, PR #56 je odstranil. Export se musel obnovovat při
  každé změně obrazovky a mohl se s canvasem rozejít.
- Navrhovat přímo v kódu: pravidlo to vylučuje. Důvod zapsaný není.

## Důsledky

- Návrh není v repozitáři ani v jeho historii. Kdo nemá přístup ke canvasu, vidí jen kód a snímky
  v pull requestech ([ADR-0025](0025-snimky-v-pull-requestu.md)).
- Canvas je jediná kopie návrhů. Jeho záloha určená není.
- Změna obrazovky má tři kroky: kresba na canvasu, schválení vlastníka, kód.

## Zdroje

- PR #2 (`1b60b9a`), PR #15 (`69218a9`), PR #56 (`beea53e`)
- [.claude/rules/screens.md](../../.claude/rules/screens.md),
  [.claude/rules/ui.md](../../.claude/rules/ui.md)
- Rozhodnutí vlastníka z 2026-11-29 a 2026-12-24, mimo repozitář
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
