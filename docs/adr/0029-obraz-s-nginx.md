# ADR-0029: Obraz je neprivilegovaný nginx, který servíruje statický build na portu 8080

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Nasazení a provoz
- **Důvod:** odvozený

## Kontext

Aplikace je statická ([ADR-0006](0006-spa-bez-backendu.md)) a provozuje se v kontejneru za reverzní
proxy, která ukončuje TLS. Důvod volby nginx a neprivilegovaného obrazu zapsaný není.

## Rozhodnutí

- `Dockerfile` má dva stupně: první aplikaci sestaví, druhý ji servíruje neprivilegovaným nginx na
  portu 8080.
- nginx vrací `index.html` pro neznámé cesty, komprimuje, odpovídá na `/healthz` pro kontrolu běhu
  a na `/version` ([ADR-0013](0013-verze-sestaveni.md)). Hlavičky řeší
  [ADR-0021](0021-csp-a-bezpecnostni-hlavicky.md), cache [ADR-0031](0031-cache-a-chunky.md).
- Obraz má `HEALTHCHECK` nad `/healthz` a nese `LICENSE.txt`.
- Aplikace běží v kořeni domény; cestu pod prefixem nepodporuje.
- `deploy/docker-compose.yml` je ukázkové nasazení publikovaného obrazu. Kontejneru odebírá všechny
  capabilities a zakazuje získání nových práv.

## Zvažované alternativy

- Jiný webový server nebo hosting bez kontejneru: nikde zapsané nejsou.
- Typová kontrola při sestavení obrazu: vynechaná, commit už zkontrolovalo CI (komentář v `Dockerfile`).

## Důsledky

- Kontejner nemá stav a jde kdykoli nahradit jinou verzí.
- HTTPS musí zajistit vrstva před obrazem; bez něj mimo `localhost` nefunguje service worker.
- Licence putuje s obrazem, protože obraz je ve veřejném registru bez repozitáře kolem sebe
  (komentář v `Dockerfile`).
- Nasazení pod cestou by vyžadovalo změnit sestavení i konfiguraci nginx.

## Zdroje

- PR #1 (`8b8cdbc`), PR #40 (`77add53`)
- [Dockerfile](../../Dockerfile), [.dockerignore](../../.dockerignore)
- [deploy/nginx/default.conf](../../deploy/nginx/default.conf)
- [deploy/docker-compose.yml](../../deploy/docker-compose.yml), [deploy/.env.example](../../deploy/.env.example)
- [README.md](../../README.md): oddíl Docker
