# EQ-0023: Image je neprivilegovaný nginx, který servíruje statický build na portu 8080

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Nasazení a provoz
- **Důvod:** odvozený

## Kontext

Aplikace je statická ([EQ-0006](EQ-0006-spa-bez-backendu.md)) a provozuje se v kontejneru za reverzní
proxy, která ukončuje TLS. Důvod volby nginx a neprivilegovaného image zapsaný není.

## Rozhodnutí

- `Dockerfile` má dva stupně: první aplikaci sestaví, druhý ji servíruje neprivilegovaným nginx na
  portu 8080.
- nginx vrací `index.html` pro neznámé cesty, komprimuje, odpovídá na `/healthz` pro kontrolu běhu
  a na `/version` ([EQ-0012](EQ-0012-verze-sestaveni.md)). Hlavičky řeší
  [EQ-0031](EQ-0031-nejprisnejsi-bezpecnostni-hlavicky.md), cache [EQ-0024](EQ-0024-cache-a-chunky.md).
- Image má `HEALTHCHECK` nad `/healthz` a nese `LICENSE.txt`.
- Aplikace běží v kořeni domény; cestu pod prefixem nepodporuje.
- `deploy/docker-compose.yml` je ukázkové nasazení publikovaného image. Kontejneru odebírá všechny
  capabilities a zakazuje získání nových práv.
- Repozitář nasazení jen spouští. Prostředí, proxy ani doménu nepopisuje.

## Zvažované alternativy

- Jiný webový server nebo hosting bez kontejneru: nikde zapsané nejsou.
- Typová kontrola při sestavení image: vynechaná, commit už zkontrolovalo CI (komentář v `Dockerfile`).

## Důsledky

- Kontejner nemá stav a jde kdykoli nahradit jinou verzí.
- HTTPS musí zajistit vrstva před image; bez něj mimo `localhost` nefunguje service worker.
- Licence putuje s image, protože image je ve veřejném registru bez repozitáře kolem sebe
  (komentář v `Dockerfile`).
- Nasazení pod cestou by vyžadovalo změnit sestavení i konfiguraci nginx.
- Týdenní sestavení `edge` opravy základního image nepřináší: balíčky zamyká `pnpm-lock.yaml`
  a `Dockerfile` systémové balíčky neinstaluje. Ověří jen, že `master` projde CI a sestaví se od
  začátku.
- Výkon se neměří a nemá stanovené meze. Dohled nad `/healthz` s upozorněním je odložený, ne
  zamítnutý.

## Zdroje

- PR #1 (`8b8cdbc`), PR #40 (`77add53`)
- [Dockerfile](../../Dockerfile), [.dockerignore](../../.dockerignore)
- [deploy/nginx/default.conf](../../deploy/nginx/default.conf)
- [deploy/docker-compose.yml](../../deploy/docker-compose.yml), [deploy/.env.example](../../deploy/.env.example)
- [deploy/README.md](../../deploy/README.md)
