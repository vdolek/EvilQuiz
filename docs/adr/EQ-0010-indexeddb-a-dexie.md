# EQ-0010: Uživatelská data žijí jen v IndexedDB a čtou se přes datovou vrstvu nad Dexie

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Data
- **Důvod:** odvozený

## Kontext

Bez backendu ([EQ-0006](EQ-0006-spa-bez-backendu.md)) musí odpovědi a rozpracované běhy přežít zavření
aplikace i práci offline. Dexie vybral vlastník při založení repozitáře.

## Rozhodnutí

- Všechna uživatelská data jsou v databázi IndexedDB `evilquiz`, definované přes Dexie
  v `src/app/data/db.ts`. Nic z nich neopouští prohlížeč.
- Pravidla vrstvy jsou v [.claude/rules/data.md](../../.claude/rules/data.md): komponenta nesahá na
  `db`, schéma se mění jen novou verzí a `localStorage` data nenese.
- Při otevření databáze aplikace požádá prohlížeč o trvalé úložiště.
- Export ([EQ-0032](EQ-0032-bez-exportu-dat-uzivatele.md)), import ani synchronizace dat nejsou.
- Změna uložených dat má i `/security-review`
  ([SHR-0002](shared/SHR-0002-pull-requesty-review-a-slucovani.md)).

## Zvažované alternativy

- `localStorage` pro data: pravidlo ho vylučuje. Důvod zapsaný není.
- IndexedDB bez knihovny nebo jiná knihovna: nikde zapsané nejsou.
- Export a import dat: vlastník je 2026-11-29 odmítl ([EQ-0001](EQ-0001-ucel-a-rozsah.md)).

## Důsledky

- Data jsou vázaná na prohlížeč, zařízení a adresu aplikace. Vymazání dat prohlížeče nebo změna
  adresy je ztratí a obnovit je nejde.
- Každá změna schématu přidává verzi, takže starší instalace se povýší samy. Dnes má schéma verzi 8.
- Čtení přes `useLiveQuery` se po zápisu obnoví samo, i z jiné karty.
- Testy datové vrstvy běží na `fake-indexeddb` ([EQ-0021](EQ-0021-testy.md)).

## Zdroje

- PR #1 (`8b8cdbc`), PR #17 (`ba816d3`)
- [.claude/rules/data.md](../../.claude/rules/data.md)
- [src/app/data/db.ts](../../src/app/data/db.ts)
- Rozhodnutí vlastníka z 2026-11-29, mimo repozitář
