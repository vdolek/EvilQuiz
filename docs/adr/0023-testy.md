# ADR-0023: Testy běží ve Vitestu nad `fake-indexeddb` a v Playwrightu nad produkčním sestavením

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Testování a kvalita
- **Důvod:** odvozený

## Kontext

Vlastník nechce testy přehánět (2026-11-29). Proč, zapsáno není.

## Rozhodnutí

Co se testuje, určuje [SHR-0011](shared/SHR-0011-kod-a-testy.md) a
[.claude/rules/tests.md](../../.claude/rules/tests.md).

- Jednotkové a komponentové testy běží ve Vitestu s Testing Library. Datová vrstva běží nad
  `fake-indexeddb`.
- Playwright pokrývá service worker, offline režim a tok přes víc stránek. Běží proti náhledovému
  serveru v projektech desktop a mobile, oba v Chromiu.
- Tvar obsahu hlídá vlastní test.
- Nestabilní test se opravuje, nepřeskakuje. Cíl pokrytí stanovený není.
- Snímky do pull requestu pořizuje `src/scripts/screenshots.ts` z produkčního sestavení.

## Zvažované alternativy

- Automatický test aktualizace service workeru: vlastník ho nechtěl (PR #34).
- Test hotového image s nginx: vlastník ho 2026-11-29 nechtěl.

## Důsledky

- Konfiguraci nginx a chování v Safari a na iOS neověřuje žádný automatický test.

## Zdroje

- [.claude/rules/tests.md](../../.claude/rules/tests.md)
- PR #1 (`8b8cdbc`), PR #34 (`b932521`), PR #48 (`ddd5a58`)
- [src/vite.config.ts](../../src/vite.config.ts): `test`
- [src/playwright.config.ts](../../src/playwright.config.ts), [src/e2e/](../../src/e2e/)
- [src/app/test/setup.ts](../../src/app/test/setup.ts)
- [src/app/content/content.test.ts](../../src/app/content/content.test.ts)
- [src/scripts/screenshots.ts](../../src/scripts/screenshots.ts)
- Rozhodnutí vlastníka z 2026-11-29, mimo repozitář
