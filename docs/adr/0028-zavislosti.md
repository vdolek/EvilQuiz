# ADR-0028: Závislosti aktualizuje Dependabot týdně, ve skupinách a s odkladem; o jejich změně rozhoduje vlastník

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-14
- **Oblast:** CI, verze a závislosti
- **Důvod:** potvrzený vlastníkem

## Kontext

Dependabot běží od založení repozitáře. Do 2026-12-14 otevíral drobné aktualizace po jednotlivých
balíčcích nebo malých skupinách. PR #49 je spojil, aby bylo méně pull requestů ke schválení.

## Rozhodnutí

- Dependabot hlídá balíčky npm, základní image v `Dockerfile` a GitHub Actions. Běží jednou týdně
  a aktualizaci navrhne nejdřív sedm dní po jejím vydání, základní image bez odkladu
  ([ADR-0062](0062-pripnute-zakladni-image.md)).
- Aktualizace minor a patch jdou v jednom pull requestu na ekosystém. Major jdou zvlášť; u npm ve
  skupinách `react`, `lint` a `test`.
- Základní image a akce byly připnuté na tag verze. Na tag a digest připíná image
  [ADR-0062](0062-pripnute-zakladni-image.md), na commit připíná akce
  [ADR-0046](0046-akce-na-commit-a-tydenni-edge.md).
- Přidat, odebrat nebo vyměnit závislost bylo napřed rozhodnutí vlastníka. U udržované a široce
  používané závislosti to nahradil
  [ADR-0045](0045-plan-opravy-a-meze-samostatnosti.md).
- Pull requesty Dependabota schvaluje a slučuje vlastník jako každé jiné
  ([ADR-0026](0026-brana-ci.md)).

## Zvažované alternativy

- Pull request na každou aktualizaci: stav před PR #49.
- Připnutí základních image na digest: PR #8 nechal tagy verzí, důvod zapsaný není. Platí od
  [ADR-0062](0062-pripnute-zakladni-image.md).
- Automatické slučování aktualizací: vlastník ho 2026-12-14 odložil. Zamítnuté není, zavedené také ne.

## Důsledky

- Aktualizace mimo základní image dorazí nejdřív týden po vydání. Bezpečnostní aktualizace odklad
  nemají (PR #49).
- Skupinový pull request spojuje nesouvisející balíčky; selže-li kvůli jednomu, stojí všechny.
- Jak se do image dostane oprava základního image, říká [ADR-0062](0062-pripnute-zakladni-image.md).

## Zdroje

- [.github/dependabot.yml](../../.github/dependabot.yml)
- PR #8 (`d273605`), PR #49 (`7a87b2b`)
- [.claude/rules/code.md](../../.claude/rules/code.md)
- [Dockerfile](../../Dockerfile), [.github/workflows/](../../.github/workflows/)
- Rozhodnutí vlastníka z 2026-11-29 a 2026-12-14, mimo repozitář
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
