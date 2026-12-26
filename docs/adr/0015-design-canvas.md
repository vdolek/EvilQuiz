# ADR-0015: Každá obrazovka se nejdřív nakreslí na design canvas, jediný a závazný zdroj návrhu

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-24
- **Oblast:** Frontend a UI
- **Důvod:** odvozený

## Kontext

Bez knihovny komponent ([ADR-0014](0014-vlastni-komponenty.md)) potřebuje každá obrazovka vlastní
návrh. Návrhy vznikají na design canvasu v Claude; tak to vlastník zadal 2026-11-29. Do 2026-12-24
repozitář držel statické exporty canvasu.

## Rozhodnutí

- Obrazovka se před kódem nakreslí na canvas, ve variantě pro desktop (1440 px) a pro mobil (390 px).
- Canvas je závazný v hodnotách. Kód ho následuje, nikdy naopak.
- Repozitář návrhy ani jejich exporty nedrží. Jediným zdrojem je canvas.

## Zvažované alternativy

- Exporty canvasu v repozitáři: vedl je od PR #15, PR #56 je odstranil. Důvod zapsaný není; odvozeno:
  export se musel obnovovat při každé změně obrazovky a mohl se s canvasem rozejít.
- Navrhovat přímo v kódu: pravidlo to vylučuje. Důvod zapsaný není.

## Důsledky

- Návrh není v repozitáři ani v jeho historii. Kdo nemá přístup ke canvasu, vidí jen kód a snímky
  v pull requestech ([ADR-0025](0025-snimky-v-pull-requestu.md)).
- Canvas je jediná kopie návrhů. Jeho záloha určená není.
- Změna obrazovky má dva kroky: canvas, potom kód.

## Zdroje

- PR #2 (`1b60b9a`), PR #15 (`69218a9`), PR #56 (`beea53e`)
- [.claude/rules/ui.md](../../.claude/rules/ui.md)
- Rozhodnutí vlastníka z 2026-11-29 a 2026-12-24, mimo repozitář
