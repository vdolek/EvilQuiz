# ADR-0039: Repozitář je veřejný, software proprietární a do repozitáře nepatří osobní údaje ani tajné hodnoty

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Dokumentace a pravidla repozitáře
- **Důvod:** potvrzený vlastníkem

## Kontext

Kód je veřejně na GitHubu a obraz ve veřejném registru. Vlastník chce repozitář veřejný, protože
neobsahuje nic tajného a protože chce mít historii veřejně na GitHubu. Licence k tomu říká, že
zveřejnění slouží pohodlí držitele práv a těch, které oprávnil.

## Rozhodnutí

- Repozitář i obraz jsou veřejné ke čtení. [LICENSE.txt](../../LICENSE.txt) neuděluje právo software
  spouštět, kopírovat, měnit ani šířit a výslovně zakazuje použít ho k trénování modelů strojového učení.
- Licence je v kořeni repozitáře a v obrazu; README na ni upozorňuje hned v úvodu.
- Osobní údaje do repozitáře nepatří ([.claude/rules/github.md](../../.claude/rules/github.md)).
- Tajné hodnoty se necommitují: soubory `.env` jsou ignorované a tokeny jsou v secrets GitHubu.

## Zvažované alternativy

- Soukromý repozitář: vlastník chce veřejnou historii a repozitář nic tajného neobsahuje.
- Otevřená licence: nikde zapsaná není. Licence jen říká, že veřejná dostupnost není nabídka ani
  svolení.

## Důsledky

- Veřejné je vše, co se commituje, včetně popisů pull requestů, snímků a těchto záznamů. Repozitář
  smí zůstat veřejný jen, dokud v něm nic tajného není.
- Licence se vztahuje jen na původní dílo držitele práv. Testy a metodika v `docs/sources/` jsou
  převzaté.
- Příspěvek zvenčí licence podmiňuje výhradní licencí pro držitele práv.

## Zdroje

- [LICENSE.txt](../../LICENSE.txt), [README.md](../../README.md)
- [.claude/rules/github.md](../../.claude/rules/github.md)
- [.gitignore](../../.gitignore), [Dockerfile](../../Dockerfile)
- PR #1 (`8b8cdbc`)
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
