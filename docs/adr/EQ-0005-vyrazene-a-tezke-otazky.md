# EQ-0005: Otázky se z testování vyřazují a jako těžké označují jen ručně

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-03
- **Oblast:** Produkt a rozsah
- **Důvod:** odvozený

## Kontext

Vlastník chtěl mít možnost otázku z testování vyřadit (2026-11-30) a otázku označit jako těžkou
a procvičovat jen takové (2026-12-03). Proč, zapsáno není.

## Rozhodnutí

- Vyřazená otázka se neobjeví v kvízu ani v losu cvičného testu a nepočítá se do statistik. Její
  dosavadní odpovědi zůstávají v historii. Vyřazení se potvrzuje, vrácení ne.
- „Těžká“ je ruční značka bez potvrzení. Kvíz umí běžet jen na těžkých otázkách; cvičný test značka
  neovlivňuje. Vyřazení má před značkou přednost.
- Aplikace sama otázky nevyřazuje ani neoznačuje a značku sama neruší.
- Smazání historie vyřazení i značky zachová, pokud uživatel nezapne příslušný přepínač
  ([EQ-0011](EQ-0011-denik-odpovedi-a-rozpracovane-behy.md)).

## Zvažované alternativy

- Automatické označení po opakované chybě: nezavedeno. Podle návrhu, který vlastník 2026-12-03
  schválil, chyby pokrývá režim kvízu „jen chyby“.
- Automatické zrušení značky po správných odpovědích: vlastník ho 2026-12-03 odmítl.
- Poznámka nebo důvod u vyřazení: vlastník 2026-11-30 zvolil vyřazení bez nich.

## Důsledky

- Statistiky i délka cvičného testu závisejí na tom, co uživatel vyřadil
  ([EQ-0004](EQ-0004-cvicny-test.md)).
- Značky jsou další uživatelská data vázaná na prohlížeč ([EQ-0010](EQ-0010-indexeddb-a-dexie.md)).

## Zdroje

- PR #31 (`9856b1e`), PR #38 (`9a7b705`), PR #39 (`4f98454`)
- [src/app/data/exclusions.ts](../../src/app/data/exclusions.ts),
  [src/app/data/hardQuestions.ts](../../src/app/data/hardQuestions.ts)
- Rozhodnutí vlastníka z 2026-11-30 a 2026-12-03, mimo repozitář
