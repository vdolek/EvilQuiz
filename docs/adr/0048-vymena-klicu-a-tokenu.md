# ADR-0048: Klíče a tokeny se mění jen při podezření na únik nebo při vypršení

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-26
- **Oblast:** Bezpečnost a přihlášení
- **Důvod:** odvozený

## Kontext

Nasazení spouští token uložený v secrets GitHubu ([ADR-0061](0061-token-nasazeni-v-prostredi.md)). Kdy
a jak se mění, zapsáno nebylo. Důvod rozhodnutí zapsaný není.

## Rozhodnutí

- Klíč nebo token se vymění při podezření na únik a při vypršení. Pravidelná výměna není.
- Postup výměny každého z nich a co se jí rozbije, je v [deploy/README.md](../../deploy/README.md).
- S novým klíčem nebo tokenem přibude ve stejném pull requestu i jeho postup.

## Zvažované alternativy

- Pravidelná výměna: vlastník ji nezavádí. Důvod zapsaný není.

## Důsledky

- Únik, o kterém se neví, ukončí až vypršení.
- Vypršení se pozná podle workflow nasazení, které selže
  ([ADR-0030](0030-automaticke-nasazeni.md)).

## Zdroje

- [deploy/README.md](../../deploy/README.md)
- Workflow ve složce [.github/workflows/](../../.github/workflows/)
- Rozhodnutí vlastníka z 2026-12-26, mimo repozitář
