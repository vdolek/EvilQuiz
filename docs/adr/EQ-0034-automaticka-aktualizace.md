# EQ-0034: Aplikace se aktualizuje sama, jakmile není na obrazovce kvíz ani cvičný test

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-29
- **Oblast:** Architektura
- **Důvod:** potvrzený vlastníkem

## Kontext

Každý nový image je nová verze, i když se změnily jen knihovny ([EQ-0012](EQ-0012-verze-sestaveni.md)).
Aplikace proto nabízela aktualizaci skoro při každém otevření a uživatel ji musel potvrdit tlačítkem.
Nová verze se projeví až po znovunačtení stránky.

## Rozhodnutí

- Nová verze se stáhne na pozadí a použije se hned, bez výzvy. Stránka se přitom sama načte znovu.
- Dokud je v některé kartě na obrazovce rozehraný kvíz nebo cvičný test, aktualizace čeká. Použije
  se, jakmile skončí nebo z něj uživatel odejde.
- Kvíz nebo test odložený odchodem na jinou stránku aktualizaci nebrání. Je uložený a pokračuje se
  v něm ([EQ-0011](EQ-0011-denik-odpovedi-a-rozpracovane-behy.md)).
- Aktualizace čeká i na zavření okna s nečekanou chybou, protože jeho podrobnosti jinde nejsou.
- Karty se domlouvají přes Web Locks: kvíz, test a okno s chybou drží sdílený zámek, aktualizace si
  bere výhradní. Po aktivaci nové verze se načtou znovu všechny karty.
- Otevřená aplikace hledá novou verzi každou hodinu a při návratu do popředí.

## Zvažované alternativy

- Výzva s volbami „Aktualizovat“ a „Později“: stav od PR #1 do tohoto rozhodnutí. Vlastník nechce
  aktualizaci potvrzovat.
- Použít novou verzi až při dalším otevření: vlastník chce aktualizaci hned.
- `registerType: 'autoUpdate'`: stránka by se načetla znovu i uprostřed kvízu.
- Hledat novou verzi jen při načtení: tak to bylo do PR #28. Aplikace, která zůstala otevřená, se
  o nové verzi nedozvěděla.
- Automatický test aktualizace: vlastník ho nechtěl (PR #34).

## Důsledky

- Mimo kvíz a test se stránka může načíst znovu během používání. Neuložený stav obrazovky, například
  otevřené okno nebo výběr kategorií před spuštěním kvízu, se ztratí.
- Zapomenutá karta s rozehraným kvízem nebo testem zdrží aktualizaci ve všech kartách.

## Zdroje

- PR #28 (`437e854`), PR #34 (`b932521`)
- [src/app/pwa/autoUpdate.ts](../../src/app/pwa/autoUpdate.ts)
- [src/app/pwa/updateHold.ts](../../src/app/pwa/updateHold.ts)
- [src/vite.config.ts](../../src/vite.config.ts): `VitePWA`
- Zadání vlastníka z 2026-12-29, mimo repozitář
