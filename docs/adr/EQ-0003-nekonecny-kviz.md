# EQ-0003: Kvíz je nekonečný, otázky vybírá váženě a chybnou vrací

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-30
- **Oblast:** Produkt a rozsah
- **Důvod:** odvozený

## Kontext

Kvíz je hlavní způsob učení: otázka, okamžité vyhodnocení, komentář. Sada má 770 otázek v sedmi
kategoriích. Základ kvízu je z 2026-11-29, poslední režim přibyl 2026-12-30.

## Rozhodnutí

- Kvíz nemá pevnou délku. Skončí tlačítkem „Ukončit kvíz“, nebo když ve zvoleném výběru nezbude otázka.
- Výběr tvoří kategorie a režim: všechny otázky, jen nezodpovězené, jen chyby (poslední odpověď
  špatně), jen někdy chybné (aspoň jedna odpověď špatně, v kvízu i cvičném testu), jen těžké.
  Z výsledku kvízu jde spustit kolo jeho chyb.
- Další otázka se losuje s vahou 3 pro nezodpovězenou, 5 pro naposledy chybnou a 1 pro naposledy
  správnou. Posledních deset otázek se neopakuje, pokud to výběr dovolí. Chybně zodpovězená otázka
  se vrátí jako pátá další, má-li výběr víc než pět otázek.
- V režimu „jen nezodpovězené“ zůstává otázka zodpovězená v tomto kvízu špatně ve výběru, dokud ji
  uživatel nezodpoví správně. Odpověď ze cvičného testu se počítá jako zodpovězení.
- V režimu „jen někdy chybné“ správná odpověď vyřadí otázku z výběru tohoto kvízu; další kvíz ji má
  znovu.
- Možnosti se ukazují v náhodném pořadí, kromě otázek s `fixedOrder`. Po odpovědi se hned ukáže
  správná možnost, poznámka „Pozor“, komentář a zdroje.
- K předchozím otázkám běhu se jde vrátit; jsou jen pro čtení.
- Ukončený kvíz s aspoň jednou odpovědí uloží výsledek a ukáže ho. Výsledek nemá hranici úspěšnosti.

## Zvažované alternativy

- Kvíz pevné délky: vlastník 2026-11-29 zvolil nekonečný. Důvod zapsaný není.
- Návrat chybné otázky jen jednou v režimu „jen nezodpovězené“: vlastník 2026-12-24 zvolil návrat
  až do správné odpovědi.
- Otázky v režimu „jen někdy chybné“ se vracejí, dokud uživatel kvíz neukončí: vlastník 2026-12-30
  zvolil vyřazení po správné odpovědi.
- Pruh nad otázkou pro skok zpět na aktuální otázku: vlastník ho 2026-12-01 odmítl, protože posouvá
  rozložení ([EQ-0016](EQ-0016-stabilni-rozlozeni.md)).
- Potvrzení při ukončení kvízu a hranice úspěšnosti ve výsledku: vlastník 2026-12-04 zvolil kvíz bez nich.
- Jak vznikly váhy 3, 5 a 1, okno deseti otázek a návrat po pěti: PR #17 je uvádí bez zdůvodnění.

## Důsledky

- Otázky, které uživatel neumí, vidí častěji.
- Výběr nepracuje s časem od poslední odpovědi.
- Váhy a konstanty určují, jak se uživatel učí. Jejich změnu hlídají testy výběru.

## Zdroje

- PR #17 (`ba816d3`), PR #36 (`2ecdfb1`), PR #38 (`9a7b705`), PR #39 (`4f98454`), PR #55 (`cef64d3`)
- [src/app/practice/practice.ts](../../src/app/practice/practice.ts),
  [src/app/practice/practice.test.ts](../../src/app/practice/practice.test.ts)
- [src/app/pages/QuizPage.tsx](../../src/app/pages/QuizPage.tsx)
- Rozhodnutí vlastníka z 2026-11-29, 2026-12-01, 2026-12-04, 2026-12-24 a 2026-12-30, mimo repozitář
