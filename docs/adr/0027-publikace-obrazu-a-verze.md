# ADR-0027: Obraz se publikuje do GHCR: `edge` z větve `master`, číslované verze z GitHub Release

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-25
- **Oblast:** CI, verze a závislosti
- **Důvod:** potvrzený vlastníkem

## Kontext

Aplikace se dodává jako obraz kontejneru ([ADR-0029](0029-obraz-s-nginx.md)). Značky obrazu jsou
z 2026-11-29, číslování sestavení z 2026-12-25. Schéma má odlišit průběžný stav větve od vydané
verze.

## Rozhodnutí

- Push do `master` publikuje značky `edge` a `master-<sha>`. `edge` se navíc každý týden sestaví
  znovu bez cache a vydání cache nečte ([ADR-0046](0046-akce-na-commit-a-tydenni-edge.md)).
- GitHub Release `vX.Y.Z` publikuje značky `X.Y.Z`, `X.Y`, `X` a `latest`. Vydání vytváří vlastník
  ručně, když chce verzi nasadit do produkce.
- Verze sestavení je u vydání číslo jeho značky, u jiného sestavení
  `<poslední vydání>-edge.<počet commitů od něj>` a u místního `0.0.0`. `package.json` verzi nenese.
- Obraz nese štítky licence a dodavatele a atestaci původu
  ([ADR-0022](0022-opravneni-workflow.md)).

## Zvažované alternativy

- Verze vedená v `package.json`: nepoužívá se, verzi určuje značka vydání. Důvod zapsaný není.

## Důsledky

- Vydání je zároveň schválením nasazení do produkce ([ADR-0030](0030-automaticke-nasazeni.md)).
  Jak se volí číslo verze, repozitář neurčuje.
- Výpočet verze potřebuje celou historii a aspoň jednu značku `v*`.
- `latest` ukazuje na poslední vydání, ne na `master`.
- Verzi ukazuje aplikace i `GET /version` ([ADR-0013](0013-verze-sestaveni.md)).

## Zdroje

- PR #1 (`8b8cdbc`), PR #57 (`7252ae8`)
- [.github/workflows/Docker.yml](../../.github/workflows/Docker.yml)
- [Dockerfile](../../Dockerfile), [src/vite.config.ts](../../src/vite.config.ts)
- [deploy/README.md](../../deploy/README.md): oddíl Tagy v registru
- Důvod a to, kdo a kdy vydává, potvrdil vlastník 2026-12-26, mimo repozitář
