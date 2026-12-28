# ADR-0025: Pull request, který mění obrazovku, nese snímky desktopu i mobilu z větve `docs/images`

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Práce s AI
- **Důvod:** potvrzený vlastníkem

## Kontext

Vzhled obrazovek nehlídají testy ([ADR-0023](0023-testy.md)) a návrh není v repozitáři
([ADR-0015](0015-design-canvas.md)). Revize má vidět výsledek v obou variantách.

## Rozhodnutí

- Pull request, který mění obrazovku, nese snímek každé změněné obrazovky ve velikosti pro desktop
  a pro mobil. Stav před změnou a místo v popisu určuje
  [ADR-0059](0059-snimky-pred-a-po.md).
- Snímky pořizuje skript z produkčního buildu. Selže, když stránka vyhodí chybu.
- Obrázky nejsou součástí diffu. Leží na osiřelé větvi `docs/images` a tělo pull requestu na ně
  odkazuje přes větev, ne přes commit.
- Postup popisuje [docs/visual-proof.md](../visual-proof.md).

## Zvažované alternativy

- Odkaz na konkrétní commit: platil do 2026-12-26, kdy vlastník zvolil odkaz na větev. Důvod zapsaný
  není.
- Obrázky v hlavní větvi nebo nahrané ručně do GitHubu: nikde zapsané nejsou.

## Důsledky

- Větev `docs/images` jen roste. Ruleset ji chrání před smazáním a přepsáním historie, aby staré
  odkazy platily.
- Nový push souboru stejného jména vymění obrázek i v těle pull requestu. Původní snímek zůstává jen
  v historii větve.
- Snímky pořizuje autor změny. V pull requestu jsou jediným dokladem vzhledu.

## Zdroje

- [docs/visual-proof.md](../visual-proof.md)
- PR #4 (`cdb2630`)
- [src/scripts/screenshots.ts](../../src/scripts/screenshots.ts),
  [.github/scripts/push-pr-images.sh](../../.github/scripts/push-pr-images.sh)
- [.claude/rules/screens.md](../../.claude/rules/screens.md)
- Nastavení repozitáře na GitHubu: ruleset `docs/images`
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
