# ADR-0027: Obraz se publikuje do GHCR: `edge` z větve `master`, číslované verze z GitHub Release

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-25
- **Oblast:** CI, verze a závislosti
- **Důvod:** odvozený

## Kontext

Aplikace se dodává jako obraz kontejneru ([ADR-0029](0029-obraz-s-nginx.md)). Značky obrazu jsou
z 2026-11-29, číslování sestavení z 2026-12-25. Důvod schématu zapsaný není; odvozeno: odlišit
průběžný stav větve od vydané verze.

## Rozhodnutí

- Push do `master` publikuje značky `edge` a `master-<sha>`.
- GitHub Release `vX.Y.Z` publikuje značky `X.Y.Z`, `X.Y`, `X` a `latest`.
- Verze sestavení je u vydání číslo jeho značky, u jiného sestavení
  `<poslední vydání>-edge.<počet commitů od něj>` a u místního `0.0.0`. `package.json` verzi nenese.
- Obraz nese štítky licence a dodavatele a atestaci původu
  ([ADR-0022](0022-opravneni-workflow.md)).

## Zvažované alternativy

- Verze vedená v `package.json`: nepoužívá se, verzi určuje značka vydání. Důvod zapsaný není.

## Důsledky

- Vydání vzniká ručně, vytvořením GitHub Release, a je zároveň schválením nasazení do produkce
  ([ADR-0030](0030-automaticke-nasazeni.md)). Kdy vzniká a jak se volí číslo, repozitář neurčuje.
- Výpočet verze potřebuje celou historii a aspoň jednu značku `v*`.
- `latest` ukazuje na poslední vydání, ne na `master`.
- Verzi ukazuje aplikace i `GET /version` ([ADR-0013](0013-verze-sestaveni.md)).

## Zdroje

- PR #1 (`8b8cdbc`), PR #57 (`7252ae8`)
- [.github/workflows/Docker.yml](../../.github/workflows/Docker.yml)
- [Dockerfile](../../Dockerfile), [src/vite.config.ts](../../src/vite.config.ts)
- [README.md](../../README.md): oddíl Docker
