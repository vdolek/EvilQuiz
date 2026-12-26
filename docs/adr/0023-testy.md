# ADR-0023: Testy hlídají logiku a data, ne značkování; jedno chování se testuje na jedné vrstvě

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Testování a kvalita
- **Důvod:** odvozený

## Kontext

Vlastník nechce testy přehánět (2026-11-29). Proč, zapsáno není.

## Rozhodnutí

- Co se testuje a co ne, říká [.claude/rules/tests.md](../../.claude/rules/tests.md).
- Jednotkové a komponentové testy běží ve Vitestu s Testing Library. Datová vrstva se testuje nad
  `fake-indexeddb`, nikdy nad mockovanou databází.
- Playwright pokrývá jen to, co ukáže až produkční build: service worker, offline režim a tok přes
  víc stránek. Běží proti náhledovému serveru v projektech desktop a mobile, oba v Chromiu.
- Tvar obsahu hlídá vlastní test.

## Zvažované alternativy

- Cíl pokrytí: žádný stanovený není.
- Automatický test aktualizace service workeru: vlastník ho nechtěl (PR #34).
- Test hotového obrazu s nginx: vlastník ho 2026-11-29 nechtěl.
- E2E v jiném prohlížeči než v Chromiu: vlastník ho nechce
  ([ADR-0049](0049-podporovane-prohlizece.md)).

## Důsledky

- Testů je málo a mají co hlídat. Chyby vzhledu chytá jen kontrola snímků
  ([ADR-0025](0025-snimky-v-pull-requestu.md)).
- Konfiguraci nginx a chování v Safari a na iOS neověřuje žádný automatický test.
- Nestabilní test se opravuje, nepřeskakuje (PR #48).

## Zdroje

- [.claude/rules/tests.md](../../.claude/rules/tests.md)
- PR #1 (`8b8cdbc`), PR #34 (`b932521`), PR #48 (`ddd5a58`)
- [src/vite.config.ts](../../src/vite.config.ts): `test`
- [src/playwright.config.ts](../../src/playwright.config.ts), [src/e2e/](../../src/e2e/)
- [src/app/test/setup.ts](../../src/app/test/setup.ts)
- [src/app/content/content.test.ts](../../src/app/content/content.test.ts)
- Rozhodnutí vlastníka z 2026-11-29, mimo repozitář
