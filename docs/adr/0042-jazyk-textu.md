# ADR-0042: Dokumentace a rozhraní jsou česky, kód a historie gitu anglicky, texty na GitHubu v obou jazycích

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-26
- **Oblast:** Dokumentace a pravidla repozitáře
- **Důvod:** potvrzený vlastníkem

## Kontext

Texty v repozitáři i na GitHubu byly do 2026-12-26 anglicky, česky jen rozhraní a záznamy
o rozhodnutích ([ADR-0038](0038-jazyk-a-styl-textu.md)). Vlastník chce mít kód a historii gitu
anglicky a to, co běžně čte, pro své pohodlí i česky.

## Rozhodnutí

- Česky je dokumentace včetně záznamů o rozhodnutích a texty rozhraní.
- Anglicky je kód s komentáři, konfigurace, hlášení skriptů, názvy kroků workflow, pokyny pro AI
  (`CLAUDE.md` a `.claude/`), zprávy commitů a názvy pull requestů.
- Popisy pull requestů, komentáře a ostatní texty na GitHubu jsou nejdřív anglicky a pod oddělovačem
  `---` totéž česky. Česká část popisu pull requestu začíná nadpisem s českým názvem.
- Zpráva commitu v `master` se skládá z názvu pull requestu a zpráv jeho commitů, ne z popisu. Určuje
  to nastavení repozitáře.
- Licence a dosavadní historie commitů a pull requestů zůstávají, jak jsou.
- Text říká, co platí, nejmenším počtem slov. Zdůvodnění změny patří do zprávy commitu.
- Pravidlo je v [.claude/rules/writing.md](../../.claude/rules/writing.md).

## Zvažované alternativy

- Vše anglicky kromě rozhraní a záznamů o rozhodnutích: platilo do 2026-12-26
  ([ADR-0038](0038-jazyk-a-styl-textu.md)).
- Popis pull requestu jako zpráva commitu v `master`: platilo do 2026-12-26. Do historie by se dostala
  i česká část.
- Přeložit i licenci a historii: vlastník je z překladu vyňal.

## Důsledky

- Popisy a komentáře jsou dvakrát delší a obě verze se musí měnit společně.
- Pull requesty, které zakládá Dependabot, zůstávají jen anglicky.
- Dokumentace je krátká a důvody v ní většinou nejsou. Hledají se ve zprávách commitů, v popisech
  pull requestů a v ADR.

## Zdroje

- [.claude/rules/writing.md](../../.claude/rules/writing.md)
- [.github/pull_request_template.md](../../.github/pull_request_template.md),
  [.github/code_review_template.md](../../.github/code_review_template.md)
- Nastavení repozitáře na GitHubu: zpráva commitu při metodě squash
- Rozhodnutí vlastníka z 2026-12-26, mimo repozitář
