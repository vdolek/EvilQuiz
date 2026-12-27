# ADR-0036: Repozitář nese pro AI jen pravidla, hook, který připraví vzdálené prostředí, a nastavení lokálního náhledu

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Práce s AI
- **Důvod:** odvozený

## Kontext

Relace AI běží i ve vzdáleném kontejneru, který začíná bez nainstalovaných závislostí. Rozsah
nastavení pro AI zvolil vlastník při založení repozitáře; proč právě takový, zapsáno není.

## Rozhodnutí

- `.claude/settings.json` registruje jediný hook, při startu relace. Jeho skript ve vzdáleném
  prostředí nainstaluje pnpm ve verzi z `package.json`, závislosti a prohlížeč pro Playwright. Na
  lokálním stroji nedělá nic a jde pustit opakovaně.
- `.claude/launch.json` říká, jak spustit vývojový server pro náhled aplikace.
- `.claude/settings.json` povoluje bez dotazu jen čtení pull requestů přes GitHub.
- Repozitář nedefinuje vlastní agenty, skilly, příkazy, další hooky ani další oprávnění nástrojů.
- Lokální stav AI se necommituje (`.gitignore`).

## Zvažované alternativy

- Vlastní agenti, skilly nebo další automatizace: vlastník 2026-11-29 zvolil nastavení bez nich.
  Důvod zapsaný není.
- Příprava prostředí ručně v každé relaci: hook ji dělá sám (komentář ve skriptu).

## Důsledky

- Relace ve vzdáleném prostředí může hned pouštět `pnpm verify`.
- Postup práce drží jen pravidla ([ADR-0055](0055-delka-pokynu-jen-na-soubor.md),
  [ADR-0034](0034-zmeny-pokynu-a-otazky.md),
  [ADR-0041](0041-schvaleni-kresby-a-navazujici-pull-requesty.md)
  a [ADR-0043](0043-revize-pred-predanim.md)). Jejich dodržení hlídá revize a CI.
- Jedinou automatizací postupu je workflow, které doplňuje štítky stavu pull requestu
  ([ADR-0044](0044-stitky-stavu-pull-requestu.md)).
- Hook potřebuje síť k registru balíčků.

## Zdroje

- PR #1 (`8b8cdbc`)
- [.claude/settings.json](../../.claude/settings.json)
- [.claude/hooks/session-start.sh](../../.claude/hooks/session-start.sh)
- [.claude/launch.json](../../.claude/launch.json),
  [popis formátu](https://code.claude.com/docs/en/desktop#configure-preview-servers)
- [.gitignore](../../.gitignore)
- Rozhodnutí vlastníka z 2026-11-29 a 2026-12-27, mimo repozitář
