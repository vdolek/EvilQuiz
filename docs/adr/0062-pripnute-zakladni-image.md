# ADR-0062: Základní image jsou připnuté na tag a digest; obojí posouvá Dependabot

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-28
- **Oblast:** CI, verze a závislosti
- **Důvod:** potvrzený vlastníkem

## Kontext

Základní image v `Dockerfile` byly připnuté na tag verze ([ADR-0028](0028-zavislosti.md)).
Tag může přesunout registr nebo ten, kdo image spravuje. Co commit sestaví, tak neurčoval jen
repozitář.

## Rozhodnutí

- Každý základní image v `Dockerfile` je zapsaný jako `název:tag@sha256:digest`. Digest patří
  indexu pro všechny platformy.
- Nový tag i nový digest pod stejným tagem přináší pull request Dependabota.
- Základní image navrhuje Dependabot bez odkladu, při nejbližším týdenním běhu. Ostatní závislosti
  mají odklad dál ([ADR-0028](0028-zavislosti.md)).
- Řádek `# syntax=docker/dockerfile:1` zůstává na tagu.

Připnutí na digest a jeho posouvání Dependabotem rozhodl vlastník. Zrušení odkladu vzešlo z revize
kódu a vybral ho Claude; vlastník ho potvrzuje sloučením pull requestu. Důvod: odklad se počítá od
posledního odeslání tagu, takže nový digest často odesílaného tagu by přišel pozdě nebo nikdy.

## Zvažované alternativy

- Jen tag verze: platil do tohoto rozhodnutí. Nový základní image přišel s každým sestavením sám,
  bez pull requestu.
- Odklad sedm dní i pro základní image: platil do tohoto rozhodnutí.

## Důsledky

- Dvě sestavení téhož commitu mají stejný základ.
- Bezpečnostní oprava základního image se do image dostane, až vlastník sloučí pull request
  Dependabota. Bezpečnostní aktualizace Dependabot pro Docker nepodporuje, oprava přichází jako
  běžná aktualizace verze.
- Týdenní sestavení `edge` nový základní image nepřináší
  ([ADR-0046](0046-akce-na-commit-a-tydenni-edge.md)). Balíčky pro něj zamyká `pnpm-lock.yaml`
  a systémové balíčky `Dockerfile` neinstaluje. Ověří jen, že `master` projde CI a sestaví se od
  začátku.
- Čerstvě odeslaný základní image se navrhne, i když ještě neměl čas ukázat chybu nebo podvržení.
  CI pull requestu image nesestavuje, zachytit je může jen vlastník při slučování.
- Změnu samotného digestu Dependabot k 2026-12-28 navrhuje, dokumentace GitHubu ji ale nepopisuje.
  Zdrojový kód Dependabota má přepínač, který ji vypne; zda ho GitHub zapne, není známo. Opravy pod
  stejným tagem by pak přestaly přicházet.
- Řádek `# syntax` Dependabot nečte, zpracovává jen řádky `FROM`. Tag `1` se dál posouvá sám.

## Zdroje

- [Dockerfile](../../Dockerfile), [.github/dependabot.yml](../../.github/dependabot.yml),
  [.github/workflows/weekly-edge.yml](../../.github/workflows/weekly-edge.yml)
- [GitHub: Dependabot supported ecosystems and repositories](https://docs.github.com/en/code-security/reference/supply-chain-security/supported-ecosystems-and-repositories)
- [GitHub: Dependabot options reference, `cooldown`](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#cooldown-)
- Zdrojový kód Dependabota:
  [popis pro Docker](https://github.com/dependabot/dependabot-core/blob/main/docker/README.md),
  [`update_checker.rb`](https://github.com/dependabot/dependabot-core/blob/main/docker/lib/dependabot/docker/update_checker.rb),
  [`file_parser.rb`](https://github.com/dependabot/dependabot-core/blob/main/docker/lib/dependabot/docker/file_parser.rb)
- Rozhodnutí vlastníka z 2026-12-28, mimo repozitář
