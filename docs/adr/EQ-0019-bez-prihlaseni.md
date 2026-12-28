# EQ-0019: Aplikace nemá přihlášení ani účty

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Bezpečnost a přihlášení
- **Důvod:** potvrzený vlastníkem

## Kontext

Aplikace nemá backend ([EQ-0006](EQ-0006-spa-bez-backendu.md)) a mimo prohlížeč nic neukládá
([EQ-0010](EQ-0010-indexeddb-a-dexie.md)). Otázky pocházejí ze zveřejněných testů.

## Rozhodnutí

- Aplikace nemá přihlášení, účty, role ani ochranu obsahu. Sama přístup nijak neomezuje.
- Celá aplikace je veřejně dostupná bez přihlášení.
- Uživatelská data chrání jen to, že jsou v prohlížeči uživatele.

## Zvažované alternativy

- Přihlášení: v historii repozitáře se neobjevuje. Na serveru není co chránit.

## Důsledky

- Na serveru nejsou hesla, tokeny ani osobní údaje a není co spravovat.
- Lidé, kteří sdílejí jeden prohlížeč, sdílejí i historii odpovědí.
- Synchronizace mezi zařízeními by vyžadovala přihlášení i backend, tedy nová rozhodnutí.

## Zdroje

- PR #1 (`8b8cdbc`)
- [CLAUDE.md](../../CLAUDE.md), [README.md](../../README.md)
- [.claude/rules/data.md](../../.claude/rules/data.md)
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
