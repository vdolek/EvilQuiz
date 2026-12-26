# ADR-0045: Větší změna má schválený plán, opravy patří do původních commitů a běžnou závislost smí AI přidat sama

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-26
- **Oblast:** Práce s AI
- **Důvod:** potvrzený vlastníkem

## Kontext

Pravidla neříkala, jak začíná větší změna, kam patří oprava z review ani co se smí vytáhnout do
pomocné funkce. O každé závislosti rozhodoval předem vlastník ([ADR-0028](0028-zavislosti.md)).
Zpráva commitu v `master` se skládá ze zpráv commitů pull requestu ([ADR-0042](0042-jazyk-textu.md)).

## Rozhodnutí

- Funkce nebo větší změna začíná plánem se všemi otázkami najednou. Implementace začne po jeho
  schválení a dělá ji jiný model než plán.
- Oprava z review se složí do commitu, který opravuje. Vlastní commit má jen oprava, která stojí
  sama. Větve navazujících pull requestů se přeskládají.
- Závislost, která je udržovaná a široce používaná, smí AI přidat sama. O jiné rozhoduje předem
  vlastník, stejně jako o změně uložených dat, při které se data ztratí, o změně bezpečnostních
  hlaviček a o přepsání něčeho, co funguje.
- Pomocná funkce, hook nebo komponenta smí mít jedno místo použití, když pojmenuje krok nebo
  výsledek.
- Celkový limit délky pokynů je 218 řádků ([ADR-0033](0033-pokyny-pro-ai.md)). Zvedl se o řádky
  pravidel, která vlastník schválil.
- Pravidla jsou v [workflow.md](../../.claude/rules/workflow.md),
  [github.md](../../.claude/rules/github.md) a [code.md](../../.claude/rules/code.md).

## Zvažované alternativy

- Opravné commity navrch: opravný commit zakrývá, co změna je, a dostal by se do zprávy v `master`.
- O každé závislosti rozhoduje předem vlastník: platilo do tohoto rozhodnutí.
- Žádná funkce, hook ani komponenta pro jediné místo použití: platilo do tohoto rozhodnutí.

## Důsledky

- Větev pull requestu mění historii a pushuje se s `--force-with-lease`.
- Oprava dole v řadě znamená přeskládat všechny větve nad ní.
- Kdy je změna větší a kdy je závislost široce používaná, je na úsudku AI. Vlastník to vidí v pull
  requestu.

## Zdroje

- [.claude/rules/](../../.claude/rules/),
  [.claude/instruction-limits.json](../../.claude/instruction-limits.json)
- Rozhodnutí vlastníka z 2026-12-26, mimo repozitář
