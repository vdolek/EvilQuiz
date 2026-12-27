# ADR-0022: Workflow běží s nejmenšími oprávněními a obraz nese atestaci původu

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Bezpečnost a přihlášení
- **Důvod:** doložený

## Kontext

Workflow sestavují kód z pull requestů a publikují obraz do veřejného registru. PR #8 je zpřísnil.

## Rozhodnutí

- Výchozí oprávnění workflow je `contents: read`. Zápis do `packages`, `attestations` a `id-token`
  má jen job, který obraz publikuje. Workflow nasazení nemá oprávnění žádná, workflow štítků jen
  `pull-requests: write`, `issues: write` a `checks: read` ([ADR-0044](0044-stitky-stavu-pull-requestu.md)).
- Každý checkout má `persist-credentials: false`.
- Publikovaný obraz dostane atestaci původu sestavení, uloženou na GitHubu.
- Nasazení spouští token ze secretu, omezený na spouštění akcí
  ([ADR-0030](0030-automaticke-nasazeni.md)).

## Zvažované alternativy

- Oprávnění k zápisu na úrovni celého workflow: stav před PR #8.
- Akce na značce verze: PR #8 ji výslovně nechal. Připnutí na commit zavádí
  [ADR-0046](0046-akce-na-commit-a-tydenni-edge.md).

## Důsledky

- Nový job si o potřebná oprávnění musí říct sám.
- Původ obrazu jde ověřit příkazem z komentáře v `Docker.yml`.

## Zdroje

- PR #8 (`d273605`), PR #54 (`b28fe69`)
- [.github/workflows/CI.yml](../../.github/workflows/CI.yml),
  [.github/workflows/Docker.yml](../../.github/workflows/Docker.yml)
