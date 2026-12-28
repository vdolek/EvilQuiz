# EQ-0004: Cvičný test se řídí metodikou hodnocení písemného testu

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-30
- **Oblast:** Produkt a rozsah
- **Důvod:** potvrzený vlastníkem

## Kontext

Metodika určuje podobu písemného testu: 60 otázek ze sedmi oblastí v daných počtech, 60 minut, jedna
správná odpověď ze čtyř, bod za správnou odpověď. Do dalšího kola se postupuje podle pořadí, ale
nepostoupí nikdo s úspěšností pod 80 %.

## Rozhodnutí

- Cvičný test losuje pro každou oblast počet otázek podle metodiky (20, 5, 5, 5, 10, 10, 5) a trvá
  60 minut. Po vypršení času se odevzdá sám.
- Uspěje se s 80 % bodů, tedy se 48 z 60.
- Správné odpovědi se ukážou až po odevzdání. Do té doby jde odpověď změnit nebo zrušit. Odevzdání
  s nezodpovězenými otázkami se napřed zeptá.
- Vyřazené otázky se nelosují. Zbude-li v oblasti méně otázek, než žádá metodika, je test kratší
  a hranice se počítá z jeho skutečné délky.

## Zvažované alternativy

- Start bez úvodní obrazovky a odevzdání bez dotazu: vlastník 2026-11-29 zvolil úvodní obrazovku
  a dotaz jen při nezodpovězených otázkách.
- Tlačítka „Předchozí“ a „Další“ nad otázkou: vlastník je 2026-11-30 odmítl, zůstávají pod odpověďmi
  ([EQ-0016](EQ-0016-stabilni-rozlozeni.md)).
- Jiná pravidla než z metodiky: cvičný test má skutečný test napodobit.

## Důsledky

- Změní-li se metodika, mění se počty v `content.ts` a konstanty v `practice.ts`.
- Aplikace zná jen spodní hranici 80 %. Postup podle pořadí uchazečů modelovat nemůže.
- Odpovědi z testu se zapisují do historie s režimem `test` a počítají se do statistik
  ([EQ-0011](EQ-0011-denik-odpovedi-a-rozpracovane-behy.md)).

## Zdroje

- [docs/sources/Metodika_hodnoceni_testu_.pdf](../sources/Metodika_hodnoceni_testu_.pdf)
- PR #17 (`ba816d3`), PR #24 (`0acb1ed`), PR #26 (`951de22`), PR #30 (`de3a2a1`), PR #31 (`9856b1e`)
- [src/app/content/content.ts](../../src/app/content/content.ts): `categories`
- [src/app/practice/practice.ts](../../src/app/practice/practice.ts): `drawTest`, `passShare`,
  `testMinutes`, `testCounts`, `scoreTest`
- Rozhodnutí vlastníka z 2026-11-29 a 2026-11-30, mimo repozitář
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
