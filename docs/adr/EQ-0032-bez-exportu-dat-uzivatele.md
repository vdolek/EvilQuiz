# EQ-0032: Aplikace záměrně nenabízí export dat uživatele

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-28
- **Oblast:** Data
- **Důvod:** potvrzený vlastníkem

## Kontext

Uživatelská data žijí jen v prohlížeči ([EQ-0010](EQ-0010-indexeddb-a-dexie.md)). Export by byl jediná
cesta, jak je přenést jinam nebo je mít stranou.

## Rozhodnutí

- Aplikace nenabízí export dat uživatele, a to záměrně.
- Data žijí jen v prohlížeči. Vymazání dat prohlížeče nebo změna zařízení je ztratí.

## Zvažované alternativy

- Export a import dat: vlastník je 2026-11-29 odmítl ([EQ-0001](EQ-0001-ucel-a-rozsah.md)).

## Důsledky

- Ztracenou historii a rozpracované běhy nejde obnovit.
- Nové zařízení začíná s prázdnými daty.

## Zdroje

- [.claude/rules/data.md](../../.claude/rules/data.md), [src/app/data/db.ts](../../src/app/data/db.ts)
- Rozhodnutí vlastníka z 2026-11-29 a 2026-12-27, mimo repozitář
