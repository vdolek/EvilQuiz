# ADR-0030: Publikovaný obraz se nasazuje sám: `edge` do zkušebního prostředí, vydání do produkce

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-24
- **Oblast:** Nasazení a provoz
- **Důvod:** potvrzený vlastníkem

## Kontext

Po publikaci obrazu čekalo nasazení na další plánovaný běh aktualizací (PR #53). Vlastník chce, aby
schválením nasazení do produkce bylo samo vydání verze a nasazení po něm už proběhlo automaticky.
Zkušební prostředí stojí vedle produkce, aby se nové funkce zkoušely odděleně a nezasahovaly do
produkce, kterou vlastník skutečně používá.

## Rozhodnutí

- Po úspěšném běhu workflow `Docker` z větve `master` nebo z vydání se spustí workflow nasazení. Předá
  dál jméno aplikace a verzi: `edge` z větve `master`, číslo verze z vydání.
- `edge` jde do zkušebního prostředí, vydání do produkce. Mezi vydáním a nasazením není další
  schválení.
- Tento repozitář nasazení jen spouští. Prostředí, proxy ani doménu nepopisuje.
- Workflow jde spustit i ručně se zvolenou verzí.

## Zvažované alternativy

- Čekat na plánovaný běh aktualizací: nová verze se nasadila se zpožděním (PR #53).
- Pobídnout po publikaci plánovaný nástroj aktualizací: zavedl to PR #53. PR #54 to nahradil, protože
  čerstvý obraz mohl minout.
- Ruční schválení nasazení do produkce: vlastník ho nechce. Schválením je vydání verze.

## Důsledky

- Každý commit v `master` míří do zkušebního prostředí a každé vydání do produkce.
- Kdo vytvoří vydání, schvaluje tím nasazení do produkce
  ([ADR-0027](0027-publikace-obrazu-a-verze.md)).
- Chybí-li secret nebo vyprší-li token, workflow nasazení selže. Publikace obrazu tím dotčená není.
- Ruční spuštění s číslem verze nasadí zvolené vydání.

## Zdroje

- PR #53 (`4783b23`), PR #54 (`b28fe69`)
- Workflow nasazení ve složce [.github/workflows/](../../.github/workflows/)
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
