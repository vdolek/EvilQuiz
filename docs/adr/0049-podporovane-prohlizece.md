# ADR-0049: Podporují se poslední verze Chrome, Edge a Safari, testy běží jen v Chromiu

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-26
- **Oblast:** Testování a kvalita
- **Důvod:** odvozený

## Kontext

E2E testy běží jen v Chromiu ([ADR-0023](0023-testy.md)). Které prohlížeče aplikace podporuje, zapsáno
nebylo. Důvod výběru zapsaný není.

## Rozhodnutí

- Podporují se poslední verze Chrome, Edge a Safari, včetně Safari na iPhonu.
- Automatické testy běží jen v Chromiu.

## Zvažované alternativy

- Testy i v jádru Safari (WebKit): vlastník zvolil jen Chromium. Důvod zapsaný není.
- Firefox a starší verze prohlížečů: mezi podporovanými nejsou. Důvod zapsaný není.

## Důsledky

- Chybu, která je jen v Safari, žádný automatický test nezachytí.

## Zdroje

- [src/playwright.config.ts](../../src/playwright.config.ts)
- Rozhodnutí vlastníka z 2026-12-26, mimo repozitář
