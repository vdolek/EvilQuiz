# Nasazení

Image a jeho spuštění. Jak se publikovaný image nasazuje sám, říká
[ADR-0030](../docs/adr/0030-automaticke-nasazeni.md).

## Tagy v registru

- Větev `master` publikuje `ghcr.io/vdolek/evilquiz:edge` a `:master-<sha>`.
- GitHub Release `vX.Y.Z` publikuje `:X.Y.Z`, `:X.Y`, `:X` a `:latest`.
- Každé pondělí se `edge` sestaví znovu bez cache, aby dostal opravy základních image; `latest` je
  dostane s dalším vydáním.

Build z větve `master` má verzi `<poslední vydání>-edge.<počet commitů od něj>`.

## Image

Image je nginx, který servíruje statický build na portu 8080. Na `/healthz` odpovídá kontrole stavu
a na `/version` vrací verzi, commit a datum sestavení. TLS končí před ním; mimo `localhost` potřebuje
service worker HTTPS.

Sestavení a spuštění z repozitáře:

```
docker build -t evilquiz .   # z kořene repozitáře
docker run --rm -p 8080:8080 evilquiz
```

## Compose

`docker-compose.yml` je ukázkové nasazení: spouští publikovaný image za reverzní proxy, na které končí
TLS. Tag image a port hostitele určuje `.env` (v `.gitignore`; klíče popisuje `.env.example`).

```
cd deploy
cp .env.example .env
docker compose up -d
```

## Klíče a tokeny

Mění se jen při podezření na únik nebo při vypršení
([ADR-0048](../docs/adr/0048-vymena-klicu-a-tokenu.md)). Workflow používají dva tokeny. Aplikace, obraz
ani `deploy/.env` žádný klíč nemají a stažení obrazu přihlášení nepotřebuje.

### `DOCKER_HOME_TOKEN`

Fine-grained personal access token v secrets tohoto repozitáře (Settings → Secrets and variables →
Actions). Workflow `Update docker-home` jím spouští nasazení v cílovém repozitáři, který je uvedený
v [docker-home.yml](../.github/workflows/docker-home.yml).

Při podezření na únik nejdřív starý token smažte (krok 4). Jinak se maže až po ověření nového.

1. Na GitHubu v Settings → Developer settings → Personal access tokens → Fine-grained tokens
   vytvořte nový token: přístup jen k cílovému repozitáři, oprávnění _Actions: Read and write_.
2. Vložte ho jako novou hodnotu secretu `DOCKER_HOME_TOKEN`.
3. Spusťte ručně workflow `Update docker-home` z větve `master` s verzí `edge`. Úspěšný běh token
   ověří a znovu spustí nasazení `edge` do zkušebního prostředí.
4. Smažte starý token.

Co se rozbije: od smazání nebo vypršení starého tokenu do uložení nového workflow
`Update docker-home` selže a nová verze se nenasadí do zkušebního prostředí ani do produkce. Obrazy se
publikují dál a nasazené verze běží. Zmeškané nasazení se dožene ručním spuštěním workflow s verzí
`edge` nebo s číslem vydání bez `v`.

### `GITHUB_TOKEN`

GitHub ho vydá každému jobu a po jeho skončení zneplatní. Nikde se neukládá a ručně se nemění. Workflow
`Docker` se jím přihlašuje do GHCR, workflow `Agent state` jím mění štítky a píše komentáře.
