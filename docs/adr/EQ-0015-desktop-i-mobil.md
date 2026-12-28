# EQ-0015: Desktop i mobil jsou rovnocenné; rozložení je mobile first s jediným breakpointem

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Frontend a UI
- **Důvod:** odvozený

## Kontext

Vlastník žádá, aby každá obrazovka byla plně použitelná na desktopu i na telefonu (2026-11-29). Proč,
zapsáno není.

## Rozhodnutí

- Každá změna obrazovky se navrhuje a kontroluje v obou variantách.
- Základní pravidla CSS jsou rozložení pro telefon; `@media (min-width: 48rem)` přidává desktop. Jiný
  breakpoint není a kód rozložení podle šířky nevětví.
- Hlavní navigace je na desktopu v hlavičce, na telefonu v pevné spodní liště záložek.
- Úplná pravidla, včetně šířky 360 px, bezpečných okrajů a velikosti ovládacích prvků, jsou
  v [.claude/rules/ui.md](../../.claude/rules/ui.md).

## Zvažované alternativy

- Víc breakpointů nebo větvení podle šířky v kódu: pravidlo je vylučuje. Důvod zapsaný není.
- Nejmenší dotyková plocha pro každý ovládací prvek: původní znění pravidla. Na žádost vlastníka má
  přednost velikost, kterou kreslí canvas (PR #16).

## Důsledky

- Každá obrazovka se kreslí, snímá a testuje dvakrát ([EQ-0014](EQ-0014-design-canvas.md),
  [SHR-0025](shared/SHR-0025-snimky-pred-a-po.md), [EQ-0021](EQ-0021-testy.md)).
- Šířky mezi telefonem a desktopem vlastní návrh nemají.

## Zdroje

- PR #1 (`8b8cdbc`), PR #11 (`e68dc69`), PR #16 (`eaf2c82`)
- [.claude/rules/ui.md](../../.claude/rules/ui.md)
- [src/app/shell/AppLayout.tsx](../../src/app/shell/AppLayout.tsx)
- [src/playwright.config.ts](../../src/playwright.config.ts)
- Rozhodnutí vlastníka z 2026-11-29, mimo repozitář
