# EQ-0024: Soubory s hashem v názvu se cachují natrvalo, vstupní soubory se vždy ověřují a obsah i knihovny mají vlastní chunk

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-30
- **Oblast:** Nasazení a provoz
- **Důvod:** doložený

## Kontext

Nové vydání se má ke klientům dostat hned, ale nemá znovu stahovat, co se nezměnilo. Celá aplikace
byla jeden chunk o 420 kB (gzip), který se po každém vydání stahoval znovu (PR #29).

## Rozhodnutí

- Soubory v `/assets/` mají hash obsahu v názvu a cachují se na rok jako neměnné. Hlavička nemá
  `always`, aby se necachovala odpověď 404.
- `index.html`, service worker, manifest, ikony a `/version` se vždy ověřují (`no-cache`), aby se
  nové vydání dostalo k service workeru.
- Build dělí kód na tři chunky: obsah, knihovny a kód aplikace.

## Zvažované alternativy

- Jediný chunk: stav před PR #29.
- `always` u cache souborů v `/assets/`: PR #7 ho odstranil; chybějící soubor by se cachoval na rok.

## Důsledky

- Vydání, které mění jen kód aplikace, stáhne kolem 33 kB místo 420 kB (PR #29).
- Build hlásí chunky nad 500 kB. Obsah a knihovny jsou tak velké z povahy věci (PR #29).
- Chunk aplikace se mění s každým sestavením, protože nese verzi
  ([EQ-0012](EQ-0012-verze-sestaveni.md)).

## Zdroje

- PR #7 (`335e49d`), PR #29 (`7cedee8`)
- [deploy/nginx/default.conf](../../deploy/nginx/default.conf)
- [src/vite.config.ts](../../src/vite.config.ts): `codeSplitting`
