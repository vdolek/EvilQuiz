# ADR-0030: Publikovaný obraz se nasazuje sám: `edge` do zkušebního prostředí, vydání do produkce

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-24
- **Oblast:** Nasazení a provoz
- **Důvod:** doložený

## Kontext

Po publikaci obrazu čekalo nasazení na další plánovaný běh aktualizací (PR #53).

## Rozhodnutí

- Po úspěšném běhu workflow `Docker` z větve `master` nebo z vydání se spustí workflow nasazení. Předá
  dál jméno aplikace a verzi: `edge` z větve `master`, číslo verze z vydání.
- `edge` jde do zkušebního prostředí, vydání do produkce.
- Tento repozitář nasazení jen spouští. Prostředí, proxy ani doménu nepopisuje.
- Workflow jde spustit i ručně se zvolenou verzí.

## Zvažované alternativy

- Čekat na plánovaný běh aktualizací: nová verze se nasadila se zpožděním (PR #53).
- Pobídnout po publikaci plánovaný nástroj aktualizací: zavedl to PR #53. PR #54 to nahradil, protože
  čerstvý obraz mohl minout.

## Důsledky

- Každý commit v `master` míří do zkušebního prostředí a každé vydání do produkce, bez dalšího
  schválení.
- Chybí-li secret nebo vyprší-li token, workflow nasazení selže. Publikace obrazu tím dotčená není.
- Ruční spuštění s číslem verze nasadí zvolené vydání.

## Zdroje

- PR #53 (`4783b23`), PR #54 (`b28fe69`)
- Workflow nasazení ve složce [.github/workflows/](../../.github/workflows/)
