# ADR-0051: Výkon se neměří a dohled s upozorněními se zatím neřeší

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-26
- **Oblast:** Nasazení a provoz
- **Důvod:** odvozený

## Kontext

Aplikace nemá telemetrii ([ADR-0032](0032-nic-neopousti-prohlizec.md)). Obraz má kontrolu stavu na
`/healthz` ([ADR-0029](0029-obraz-s-nginx.md)). Důvod rozhodnutí zapsaný není.

## Rozhodnutí

- Výkon se neměří a nemá stanovené meze.
- Dohled nad běžící aplikací a upozornění na výpadek se zatím neřeší.

## Zvažované alternativy

- Měření výkonu v CI nebo v prohlížeči: vlastník ho nezavádí. Důvod zapsaný není.
- Dohled nad `/healthz` s upozorněním: odložený, ne zamítnutý.

## Důsledky

- Na zpomalení ani na výpadek tento repozitář neupozorní.

## Zdroje

- [Dockerfile](../../Dockerfile), [deploy/nginx/default.conf](../../deploy/nginx/default.conf)
- Rozhodnutí vlastníka z 2026-12-26, mimo repozitář
