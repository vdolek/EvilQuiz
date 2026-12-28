# EQ-0009: Otázky a komentáře jsou statický JSON v balíčku aplikace

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Data
- **Důvod:** odvozený

## Kontext

Zdrojem jsou PDF 22 minulých testů (1 320 pozic otázek) a metodika, stažené ze stránek Justiční
akademie. Otázky se mezi testy opakují. Aplikace nemá server, ze kterého by obsah načítala
([EQ-0006](EQ-0006-spa-bez-backendu.md)).

## Rozhodnutí

- Zdrojová PDF leží beze změny v `docs/sources/`.
- Testy a metodika v `docs/sources/` jsou převzaté; licence repozitáře se na ně nevztahuje.
- Data jsou v `src/app/content/`: `tests.json` (22 testů), `questions.json` (770 otázek po sloučení
  shodných, každá se seznamem testů a pozic, kde padla) a `comments.json` (komentář ke každé
  otázce). Čtou se jen přes `content.ts`.
- Kategorie jsou právě oblasti metodiky. Kód z banky otázek zůstává u výskytu.
- Znění je doslovné; opravené jsou jen zjevné překlepy. Otázky, jejichž možnosti na sebe odkazují,
  nesou `fixedOrder` a jejich možnosti se nemíchají.
- Otázka má osmimístné hexadecimální ID. Odkazují na něj uložené odpovědi i adresy detailu.
- Skript, kterým se PDF převedla, v repozitáři není. Tvar dat hlídá test.

## Zvažované alternativy

- Nechat opakované otázky zvlášť: vlastník 2026-11-29 zvolil sloučení se seznamem výskytů.
- Původní značky a kódy kategorií z testů: vlastník zvolil jen sedm oblastí metodiky.
- Uložit i převodní skript: vlastník chtěl v repozitáři jen JSON. Důvod zapsaný není.

## Důsledky

- Změna obsahu je změna kódu: jde přes pull request a vydání.
- Nový test se musí převést znovu. Postup zapsaný není.
- Změní-li se ID otázky, uložené odpovědi k ní ztratí vazbu; kód takové položky přeskakuje. Jak ID
  vzniká a zda přežije opravu znění, repozitář neříká.
- Obsah je největší část staženého balíčku; má vlastní chunk ([EQ-0024](EQ-0024-cache-a-chunky.md)).

## Zdroje

- PR #12 (`09b3bc3`), PR #13 (`ffcd40f`), PR #14 (`db4b5b7`)
- [src/app/content/content.ts](../../src/app/content/content.ts),
  [src/app/content/content.test.ts](../../src/app/content/content.test.ts)
- [docs/sources/](../sources/)
- Rozhodnutí vlastníka z 2026-11-29, mimo repozitář
