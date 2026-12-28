# ADR-0046: Akce v CI jsou připnuté na commit, `edge` se týdně sestaví znovu a vydání nečte sdílenou cache

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-26
- **Oblast:** CI, verze a závislosti
- **Důvod:** potvrzený vlastníkem

## Kontext

Workflow mají přístup k tokenům a publikují image. Akce byly připnuté na tag verze
([ADR-0028](0028-zavislosti.md)). Oprava základního image se do `edge` dostala až se změnou
v `master` a vrstvy mohla dál držet cache.

## Rozhodnutí

- Každá akce ve workflow je připnutá na commit, s verzí v komentáři. Novou verzi přináší
  Dependabot.
- `edge` se v pondělí v 03:17 UTC sestaví z `master` bez cache. Základní image určuje digest
  v `Dockerfile` ([ADR-0062](0062-pripnute-zakladni-image.md)).
- Plán drží vlastní workflow `weekly-edge.yml`, které volá `Docker.yml`.
- Vydání sdílenou cache nečte ani do ní nezapisuje.
- Sestavení z jedné větve čekají ve frontě, takže se žádné neztratí a starší commit
  nepřepíše novější `edge`.

## Zvažované alternativy

- Akce na tagu verze: platilo od 2026-11-29. Odvozeno: tag může vydavatel přesunout.
- Vydání se sdílenou cache: platilo do tohoto rozhodnutí. Do cache může zapsat kterékoli workflow
  repozitáře.
- Plán přímo v `Docker.yml`: GitHub vypne workflow s plánem po 60 dnech bez aktivity v repozitáři;
  s ním by přestala vycházet i vydání.
- Týdenní sestavení i pro `latest`: neplatí, produkci mění jen vydání
  ([ADR-0030](0030-automaticke-nasazeni.md)).

## Důsledky

- Týdenní sestavení opravy základních image nepřináší ([ADR-0062](0062-pripnute-zakladni-image.md)).
  Když na stagingu běží vydání ze stejného commitu, týdenní `edge` ho nenahradí.
- Po 60 dnech bez aktivity se týdenní sestavení zastaví, dokud ho někdo znovu nezapne.
- Sestavení vydání trvá déle.

## Zdroje

- Rozhodnutí vlastníka z 2026-12-26, mimo repozitář
- [.github/workflows/CI.yml](../../.github/workflows/CI.yml),
  [.github/workflows/Docker.yml](../../.github/workflows/Docker.yml),
  [.github/workflows/weekly-edge.yml](../../.github/workflows/weekly-edge.yml)
