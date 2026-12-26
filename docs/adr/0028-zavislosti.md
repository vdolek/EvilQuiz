# ADR-0028: Závislosti aktualizuje Dependabot týdně, ve skupinách a s odkladem; o jejich změně rozhoduje vlastník

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-14
- **Oblast:** CI, verze a závislosti
- **Důvod:** potvrzený vlastníkem

## Kontext

Dependabot běží od založení repozitáře. Do 2026-12-14 otevíral drobné aktualizace po jednotlivých
balíčcích nebo malých skupinách. PR #49 je spojil, aby bylo méně pull requestů ke schválení.

## Rozhodnutí

- Dependabot hlídá balíčky npm, základní obrazy v `Dockerfile` a GitHub Actions. Běží jednou týdně
  a aktualizaci navrhne nejdřív sedm dní po jejím vydání.
- Aktualizace minor a patch jdou v jednom pull requestu na ekosystém. Major jdou zvlášť; u npm ve
  skupinách `react`, `lint` a `test`.
- Základní obrazy jsou připnuté na značku verze, ne na digest. Akce byly také na značce; na commit
  je připíná [ADR-0046](0046-akce-na-commit-a-tydenni-edge.md).
- Přidat, odebrat nebo vyměnit závislost bylo napřed rozhodnutí vlastníka. U udržované a široce
  používané závislosti to nahradil
  [ADR-0045](0045-plan-opravy-a-meze-samostatnosti.md).
- Pull requesty Dependabota schvaluje a slučuje vlastník jako každé jiné
  ([ADR-0026](0026-brana-ci.md)).

## Zvažované alternativy

- Pull request na každou aktualizaci: stav před PR #49.
- Připnutí základních obrazů na digest: PR #8 nechává značky verzí. Důvod zapsaný není.
- Automatické slučování aktualizací: vlastník ho 2026-12-14 odložil. Zamítnuté není, zavedené také ne.

## Důsledky

- Aktualizace dorazí nejdřív týden po vydání. Bezpečnostní aktualizace odklad nemají (PR #49).
- Skupinový pull request spojuje nesouvisející balíčky; selže-li kvůli jednomu, stojí všechny.
- Značka verze základního obrazu se posouvá. Dvě sestavení téhož commitu mohou mít jiný základ.

## Zdroje

- [.github/dependabot.yml](../../.github/dependabot.yml)
- PR #8 (`d273605`), PR #49 (`7a87b2b`)
- [.claude/rules/code.md](../../.claude/rules/code.md)
- [Dockerfile](../../Dockerfile), [.github/workflows/](../../.github/workflows/)
- Rozhodnutí vlastníka z 2026-11-29 a 2026-12-14, mimo repozitář
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
