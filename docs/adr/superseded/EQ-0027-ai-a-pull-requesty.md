# EQ-0027: AI pracuje přes pull requesty; reviduje, schvaluje a slučuje jen vlastník

- **Stav:** Nahrazeno [SHR-0002](../shared/SHR-0002-pull-requesty-review-a-slucovani.md)
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Práce s AI
- **Důvod:** potvrzený vlastníkem

## Kontext

Změny v repozitáři píše AI. Repozitář má jednoho vlastníka kódu. Každou změnu má před sloučením vidět
a schválit člověk.

## Rozhodnutí

- AI nikdy nepushuje do `master`. Práce jde z větve přes pull request.
- Pull request má jedno téma a otevírá se rovnou k revizi. Tělo vyplňuje šablonu a název i popis
  odpovídají diffu.
- Každý samostatný logický celek je commit a hned se pushuje. Dokumentace se mění ve stejném commitu
  jako kód.
- Změna obrazovky jde napřed přes canvas ([EQ-0014](../EQ-0014-design-canvas.md)) a její pull request nese
  snímky ([SHR-0025](../shared/SHR-0025-snimky-pred-a-po.md)).
- AI neslučuje a neuzavírá konverzace v revizi. Obojí dělá vlastník; jeho schválení žádá i ruleset
  ([SHR-0002](../shared/SHR-0002-pull-requesty-review-a-slucovani.md)).
- Plnou bránou je CI na GitHubu. Lokálně běží `pnpm verify`, nebo kontrola odpovídající změně.
- Automatická revize kódu není nastavená. Reviduje vlastník.
- Úplná pravidla jsou v [.claude/rules/github.md](../../../.claude/rules/github.md).

## Zvažované alternativy

- Přímé commity do `master` nebo sloučení po zeleném CI bez vlastníka: pravidla i ruleset to vylučují.
  Změnu by před sloučením neviděl člověk.

## Důsledky

- Každá změna čeká na vlastníka.
- Popis pull requestu je i zprávou commitu v `master`, takže nese zdůvodnění změny.
- Větší práce se dělí do navazujících pull requestů
  ([SHR-0003](../shared/SHR-0003-plan-kresba-a-rada-pull-requestu.md)).

## Zdroje

- [.claude/rules/github.md](../../../.claude/rules/github.md)
- [.github/pull_request_template.md](../../../.github/pull_request_template.md)
- [CODEOWNERS](../../../.github/CODEOWNERS)
- PR #1 (`8b8cdbc`)
- Nastavení repozitáře na GitHubu: ruleset `master`
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
