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
- `CLAUDE.md` a `.claude/**` chrání jen pravidlo. Hook, který by úpravu bez souhlasu odmítl,
  aplikace nemá: potřeboval by PowerShell, který jinak nepoužívá.

## Zvažované alternativy

- Vlastní agenti, skilly nebo další automatizace: vlastník 2026-11-29 zvolil nastavení bez nich.
  Důvod zapsaný není.
- Příprava prostředí ručně v každé relaci: hook ji dělá sám (komentář ve skriptu).

## Důsledky

- Relace ve vzdáleném prostředí může hned pouštět `pnpm verify`.
- Postup práce drží jen pravidla ([SHR-0019](shared/SHR-0019-delka-instrukci.md),
  [SHR-0005](shared/SHR-0005-instrukce-pro-ai.md),
  [SHR-0003](shared/SHR-0003-plan-kresba-a-rada-pull-requestu.md)
  a [SHR-0002](shared/SHR-0002-pull-requesty-review-a-slucovani.md)). Jejich dodržení hlídá revize a CI.
- Jedinou automatizací postupu je workflow, které doplňuje štítky stavu pull requestu
  ([SHR-0004](shared/SHR-0004-stitky-stavu-pull-requestu.md)).
- Hook potřebuje síť k registru balíčků.

## Zdroje

- PR #1 (`8b8cdbc`)
- [.claude/settings.json](../../.claude/settings.json)
- [.claude/hooks/session-start.sh](../../.claude/hooks/session-start.sh)
- [.claude/launch.json](../../.claude/launch.json),
  [popis formátu](https://code.claude.com/docs/en/desktop#configure-preview-servers)
- [.gitignore](../../.gitignore)
- Rozhodnutí vlastníka z 2026-11-29 a 2026-12-27, mimo repozitář
