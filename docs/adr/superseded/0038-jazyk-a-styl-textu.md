# ADR-0038: Texty v repozitáři a na GitHubu jsou anglicky, rozhraní česky; píše se stručně

- **Stav:** Nahrazeno [SHR-0001](../shared/SHR-0001-jazyk-a-styl-textu.md)
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Dokumentace a pravidla repozitáře
- **Důvod:** odvozený

## Kontext

Repozitář je veřejný, aplikace je pro české uživatele a texty píše AI. Proč je repozitář anglicky
a proč je styl takto úsporný, zapsáno není.

## Rozhodnutí

- Vše, co se commituje, a každý zápis na GitHub je anglicky: kód, komentáře, dokumentace, commity
  i pull requesty. Texty rozhraní jsou česky.
- Výjimkou jsou záznamy o rozhodnutích, které jsou česky
  ([SHR-0006](../shared/SHR-0006-zaznamy-rozhodnuti.md)).
- Text říká, co platí, nejmenším počtem slov. Zdůvodnění změny patří do zprávy commitu.
- Styl určuje [.claude/rules/writing.md](../../../.claude/rules/writing.md).

## Zvažované alternativy

- Česká dokumentace a commity: nikde zapsané nejsou. Důvod volby angličtiny zapsaný není.

## Důsledky

- Dokumentace je krátká a důvody v ní většinou nejsou. Hledají se v popisech pull requestů a v ADR.
- Repozitář je dvojjazyčný: anglický text a české rozhraní, obsah a ADR.

## Zdroje

- [.claude/rules/writing.md](../../../.claude/rules/writing.md)
- PR #1 (`8b8cdbc`)
