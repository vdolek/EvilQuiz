# ADR-0002: Správná je vždy oficiální odpověď, na zastaralou nebo spornou upozorní komentář

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Produkt a rozsah
- **Důvod:** potvrzený vlastníkem

## Kontext

Testy vznikaly v letech 2019 až 2026. Některé oficiální odpovědi mezitím zastaraly novelou nebo změnou
ve funkci, jiné jsou chybné nebo sporné. Při psaní komentářů se to ukázalo u 51 otázek ze 770.

## Rozhodnutí

- Za správnou aplikace vždy bere odpověď, kterou označil zdrojový test (`correct` v `questions.json`).
  Kvíz, cvičný test i statistiky hodnotí podle ní.
- Kde je oficiální odpověď zastaralá nebo sporná, říká to pole `warning` komentáře. Aplikace ho
  ukazuje jako poznámku „Pozor“ a seznam otázek podle něj umí filtrovat.

## Zvažované alternativy

- Opravit správnou odpověď podle dnešního stavu: vlastník to 2026-11-29 odmítl. Aplikace má zdroj
  reprodukovat věrně a posouzení nechat na uživateli.

## Důsledky

- Odpověď správná podle dnešního práva se u takové otázky vyhodnotí jako chyba. Poznámka „Pozor“ to
  vysvětlí až po odpovědi.
- Upozornění zastarávají se změnami práva. Postup, kdo a kdy je obnovuje, určený není.

## Zdroje

- PR #14 (`db4b5b7`), PR #16 (`eaf2c82`)
- [src/app/content/content.ts](../../src/app/content/content.ts): `Question.correct`, `QuestionComment.warning`
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
