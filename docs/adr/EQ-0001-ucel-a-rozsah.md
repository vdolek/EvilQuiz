# EQ-0001: Aplikace slouží k procvičování otázek z minulých písemných testů na právní čekatele

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Produkt a rozsah
- **Důvod:** potvrzený vlastníkem

## Kontext

Justiční akademie zveřejňuje minulé písemné testy z výběrových řízení na právní čekatele, s označenými
správnými odpověďmi, a metodiku jejich hodnocení. Vlastník zadal aplikaci, se kterou se dá na tento
test připravit.

## Rozhodnutí

- Obsahem je 22 testů z let 2019 až 2026 a metodika hodnocení. Jiný obsah aplikace nemá.
- Aplikace nabízí procházení a hledání otázek se studijním komentářem, nekonečný kvíz, cvičný test
  podle metodiky, historii odpovědí a statistiky.
- Rozhraní je jen česky, bez vrstvy pro překlady.
- Aplikace je pro jednoho člověka v jednom prohlížeči: nemá účty, sdílení ani synchronizaci
  ([EQ-0006](EQ-0006-spa-bez-backendu.md), [EQ-0019](EQ-0019-bez-prihlaseni.md)).

## Zvažované alternativy

- Hvězdičky u otázek a export a import dat: vlastník je 2026-11-29 odmítl. Důvod zapsaný není.
- Rozhraní ve více jazycích: vlastník rozhodl, že bude jen česky, protože český je i celý obsah.

## Důsledky

- Rozsah určuje zdroj. Nový test znamená doplnit data i komentáře
  ([EQ-0009](EQ-0009-obsah-jako-json.md), [EQ-0029](EQ-0029-komentare-od-ai.md)).
- Texty rozhraní jsou přímo v komponentách. Další jazyk by znamenal projít všechny obrazovky.
- Data zůstávají v jednom prohlížeči ([EQ-0010](EQ-0010-indexeddb-a-dexie.md)).

## Zdroje

- PR #12 (`09b3bc3`), PR #13 (`ffcd40f`), PR #16 (`eaf2c82`), PR #17 (`ba816d3`), PR #18 (`8aa514d`)
- [README.md](../../README.md), [CLAUDE.md](../../CLAUDE.md)
- [.claude/rules/writing.md](../../.claude/rules/writing.md): texty rozhraní česky, bez i18n
- [docs/sources/](../sources/)
- Zadání vlastníka z 2026-11-29, mimo repozitář
- Důvod jediného jazyka potvrdil vlastník 2026-12-26, mimo repozitář
