# ADR-0043: AI pracuje přes pull requesty a před předáním je zreviduje; schvaluje a slučuje jen vlastník

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-26
- **Oblast:** Práce s AI
- **Důvod:** odvozený

## Kontext

Změny v repozitáři píše AI a repozitář má jednoho vlastníka kódu. Do 2026-12-26 revidoval jen vlastník
([ADR-0035](0035-ai-a-pull-requesty.md)). Vlastník rozhodl, že před předáním proběhne code review
a security review. Proč, zapsáno není; odvozeno: vlastník má dostat změnu, ve které už jsou nalezené
chyby opravené.

## Rozhodnutí

- AI nikdy nepushuje do `master`. Práce jde z větve přes pull request.
- Pull request má jedno téma a otevírá se rovnou k revizi. Tělo vyplňuje šablonu a název i popis
  odpovídají diffu.
- Každý samostatný logický celek je commit a hned se pushuje. Dokumentace se mění ve stejném commitu
  jako kód.
- Pull request, který mění chování, projde před předáním vlastníkovi code review. Přepracování projde
  code review nad vlastním diffem.
- Security review má každý pull request, který mění uložená data, vykreslování Markdownu, obraz,
  nasazení, tajemství, workflow, skript nebo hook. Řada pull requestů ho má jednou, nad celou řadou.
- Nálezy se opraví před předáním. Výsledek zapíše komentář podle
  [šablony](../../.github/code_review_template.md).
- Změna obrazovky jde napřed přes canvas ([ADR-0015](0015-design-canvas.md)) a její pull request nese
  snímky ([ADR-0025](0025-snimky-v-pull-requestu.md)).
- AI neslučuje a neuzavírá konverzace v revizi. Obojí dělá vlastník; jeho schválení žádá i ruleset
  ([ADR-0026](0026-brana-ci.md)).
- Plnou bránou je CI na GitHubu. Lokálně běží jen kontrola odpovídající změně.
- Úplná pravidla jsou v [.claude/rules/github.md](../../.claude/rules/github.md), citlivé oblasti
  aplikace v [CLAUDE.md](../../CLAUDE.md).

## Zvažované alternativy

- Revize jen vlastníkem: platila do 2026-12-26 ([ADR-0035](0035-ai-a-pull-requesty.md)).
- Přímé commity do `master` nebo sloučení po zeleném CI bez vlastníka: pravidla i ruleset to vylučují.
  Změnu by před sloučením neviděl člověk.

## Důsledky

- Každá změna čeká na vlastníka a předání trvá o revizi déle.
- Revizi pouští AI sama podle pravidla. CI její proběhnutí nekontroluje, dokládá ho jen komentář.
- Revize od AI nenahrazuje schválení vlastníkem.
- Do `master` se z pull requestu dostane jen název a zprávy commitů. Zdůvodnění změny proto patří do
  nich.
- Větší práce se dělí do navazujících pull requestů
  ([ADR-0041](0041-schvaleni-kresby-a-navazujici-pull-requesty.md)).

## Zdroje

- [.claude/rules/github.md](../../.claude/rules/github.md)
- [.github/pull_request_template.md](../../.github/pull_request_template.md),
  [.github/code_review_template.md](../../.github/code_review_template.md)
- [CODEOWNERS](../../.github/CODEOWNERS)
- PR #1 (`8b8cdbc`)
- Nastavení repozitáře na GitHubu: ruleset `master`
- Rozhodnutí vlastníka z 2026-12-26, mimo repozitář
