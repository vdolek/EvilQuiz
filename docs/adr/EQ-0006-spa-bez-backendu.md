# EQ-0006: Aplikace je jednostránková, bez backendu, a servíruje se jako statické soubory

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Architektura
- **Důvod:** potvrzený vlastníkem

## Kontext

Obsahem je neměnná sada otázek, uživatelská data jsou odpovědi jednoho člověka. Vlastník zadal
aplikaci bez serverové části.

## Rozhodnutí

- Aplikace je jednostránková aplikace v Reactu. Sestavení jsou statické soubory, které servíruje
  nginx z image ([EQ-0023](EQ-0023-image-s-nginx.md)).
- Není žádný aplikační server, serverová databáze ani API. Obsah je součástí balíčku
  ([EQ-0009](EQ-0009-obsah-jako-json.md)), uživatelská data jsou v prohlížeči
  ([EQ-0010](EQ-0010-indexeddb-a-dexie.md)).
- Za běhu aplikace nevolá nic mimo vlastní původ.

## Zvažované alternativy

- Backend s účty a synchronizací: v historii repozitáře se neobjevuje. Pro jednoho uživatele
  a neměnný obsah server nic nepřináší a jeho provoz něco stojí.

## Důsledky

- Provoz je statický hosting. Aplikace může běžet offline ([EQ-0007](EQ-0007-pwa-a-offline.md)).
- Data jsou vázaná na prohlížeč a nepřenesou se jinam.
- Nový obsah znamená nové vydání aplikace.
- Vlastník nevidí, jak se aplikace používá ([EQ-0025](EQ-0025-nic-neopousti-prohlizec.md)).

## Zdroje

- PR #1 (`8b8cdbc`)
- [CLAUDE.md](../../CLAUDE.md), [README.md](../../README.md)
- [.claude/rules/data.md](../../.claude/rules/data.md)
- Zadání vlastníka z 2026-11-29, mimo repozitář
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
