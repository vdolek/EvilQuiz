# ADR-0026: Jedna brána CI platí pro pull requesty, `master` i vydání; do `master` vede jen schválený pull request

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** CI, verze a závislosti
- **Důvod:** doložený

## Kontext

Obraz se publikuje z větve `master` a z vydání. Má vzniknout jen z commitu, který prošel stejnými
kontrolami jako pull request.

## Rozhodnutí

- `CI.yml` běží na každém pull requestu: limity pokynů pro AI, formát, lint, build, jednotkové testy
  a E2E. Lokálně dělá totéž `pnpm verify`.
- `Docker.yml` volá `CI.yml` jako první job. Obraz se sestaví až po jeho úspěchu.
- Ruleset větve `master` žádá pull request schválený vlastníkem kódu a úspěšnou kontrolu
  „Lint, Build and Test“. Větev nejde smazat ani přepsat.
- Slučuje se jen metodou squash. Zprávu commitu tvoří název pull requestu a zprávy jeho
  commitů ([ADR-0042](0042-jazyk-textu.md)).

## Zvažované alternativy

- Kroky CI zopakované ve workflow pro obraz: komentář v `Docker.yml` volí volání, aby `master`
  i vydání prošly stejnými kroky jako pull request.
- Merge commit nebo rebase: v nastavení repozitáře jsou vypnuté. Důvod zapsaný není.

## Důsledky

- Každý commit v `master` odpovídá jednomu pull requestu a nese jeho popis.
- Publikace obrazu trvá o běh CI déle.
- Sestavení obrazu samo typy nekontroluje; spoléhá na CI (komentář v `Dockerfile`).

## Zdroje

- [.github/workflows/CI.yml](../../.github/workflows/CI.yml),
  [.github/workflows/Docker.yml](../../.github/workflows/Docker.yml)
- [Dockerfile](../../Dockerfile), [CODEOWNERS](../../.github/CODEOWNERS)
- [.claude/rules/github.md](../../.claude/rules/github.md)
- [src/package.json](../../src/package.json): `verify`
- PR #1 (`8b8cdbc`)
- Nastavení repozitáře na GitHubu: ruleset `master`, způsob slučování
