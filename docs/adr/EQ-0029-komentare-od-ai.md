# EQ-0029: Studijní komentáře píše AI a každý ověřuje druhý, nezávislý agent proti zdrojům

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Práce s AI
- **Důvod:** potvrzený vlastníkem

## Kontext

Každá ze 770 otázek potřebovala krátké vysvětlení oficiální odpovědi. Vlastník žádal komentáře bez
smyšlenek, opřené o spolehlivé a ověřené zdroje, nejlépe o předpis nebo oficiální web.

## Rozhodnutí

- Komentář ke každé otázce napsal jeden agent AI. Druhý, nezávislý agent ho znovu zkontroloval, zdroj
  po zdroji.
- Předpisy se četly ve znění platném v den testu i dnes. Obecné znalosti pocházejí z oficiálních webů
  nebo z Wikipedie. Logické úlohy nesou řešení bez zdrojů.
- Komentář je krátký Markdown se seznamem zdrojů. Kde je oficiální odpověď zastaralá nebo sporná,
  nese upozornění ([EQ-0002](EQ-0002-oficialni-odpoved.md)).
- Před plným během vlastník schválil vzorek komentářů.
- Otázky z PDF do JSON převedla také AI ([EQ-0009](EQ-0009-obsah-jako-json.md)).

## Zvažované alternativy

- Komentáře psané ručně nebo od AI bez druhé kontroly: nikde zapsané nejsou. Druhá kontrola odpovídá
  na požadavek ověřených zdrojů.

## Důsledky

- Správnost komentářů stojí na dvojí kontrole AI. Člověk četl jen vzorek, který byl v pořádku; celou
  sadu nečetl.
- 15 komentářů se opírá o zdroj slabší než předpis (PR #14).
- Odkazy stárnou. Kontrola 299 stránek našla jednu chybnou adresu (PR #25); pravidelná kontrola
  určená není.
- Komentáře popisují právo k listopadu 2026. Se změnami práva se samy neobnoví.

## Zdroje

- PR #13 (`ffcd40f`), PR #14 (`db4b5b7`), PR #25 (`02a87e4`)
- [src/app/content/content.ts](../../src/app/content/content.ts): `QuestionComment`
- [src/app/content/content.test.ts](../../src/app/content/content.test.ts)
- Zadání vlastníka z 2026-11-29, mimo repozitář
- Rozsah lidské kontroly potvrdil vlastník 2026-12-26, mimo repozitář
