# ADR-0035: AI pracuje přes pull requesty; reviduje, schvaluje a slučuje jen vlastník

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Práce s AI
- **Důvod:** odvozený

## Kontext

Změny v repozitáři píše AI. Repozitář má jednoho vlastníka kódu. Proč je postup nastavený právě
takto, zapsáno není; odvozeno: každou změnu má před sloučením vidět a schválit člověk.

## Rozhodnutí

- AI nikdy nepushuje do `master`. Práce jde z větve přes pull request.
- Pull request má jedno téma a otevírá se rovnou k revizi. Tělo vyplňuje šablonu a název i popis
  odpovídají diffu.
- Každý samostatný logický celek je commit a hned se pushuje. Dokumentace se mění ve stejném commitu
  jako kód.
- Změna obrazovky jde napřed přes canvas ([ADR-0015](0015-design-canvas.md)) a její pull request nese
  snímky ([ADR-0025](0025-snimky-v-pull-requestu.md)).
- AI neslučuje a neuzavírá konverzace v revizi. Obojí dělá vlastník; jeho schválení žádá i ruleset
  ([ADR-0026](0026-brana-ci.md)).
- Plnou bránou je CI na GitHubu. Lokálně běží `pnpm verify`, nebo kontrola odpovídající změně.
- Automatická revize kódu není nastavená. Reviduje vlastník.
- Úplná pravidla jsou v [.claude/rules/github.md](../../.claude/rules/github.md).

## Zvažované alternativy

- Přímé commity do `master` nebo sloučení po zeleném CI bez vlastníka: pravidla i ruleset to vylučují.
  Důvod zapsaný není.

## Důsledky

- Každá změna čeká na vlastníka.
- Popis pull requestu je i zprávou commitu v `master`, takže nese zdůvodnění změny.
- Větší práce se dělí do navazujících pull requestů (například PR #13 až #18).

## Zdroje

- [.claude/rules/github.md](../../.claude/rules/github.md)
- [.github/pull_request_template.md](../../.github/pull_request_template.md)
- [CODEOWNERS](../../CODEOWNERS)
- PR #1 (`8b8cdbc`)
- Nastavení repozitáře na GitHubu: ruleset `master`
