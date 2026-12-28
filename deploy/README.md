# Nasazení

Image a jeho spuštění. Jak se publikovaný image nasazuje sám, říká
[SHR-0009](../docs/adr/shared/SHR-0009-produkce-a-staging.md).

## Image

Sestavuje se z `Dockerfile` v kořeni repozitáře: `node` sestaví statický build a neprivilegovaný
nginx ho servíruje na portu 8080. `HEALTHCHECK` volá `/healthz` přes `wget` z busyboxu, mimo proxy
z prostředí. `/version` vrací verzi, commit a datum sestavení.

Sestavení a spuštění z repozitáře:

```
docker build -t evilquiz .   # z kořene repozitáře
docker run --rm -p 8080:8080 evilquiz
```

## Tagy v registru

- Větev `master` publikuje `ghcr.io/vdolek/evilquiz:edge` a `:master-<sha>`.
- GitHub Release `vX.Y.Z` publikuje `:X.Y.Z`, `:X.Y`, `:X` a `:latest`.
- Každé pondělí se `edge` sestaví znovu bez cache. Nový základní image tím nedostane: `Dockerfile` ho
  připíná na digest a posouvá ho sloučený pull request od Renovate
  ([SHR-0028](../docs/adr/shared/SHR-0028-pripnute-zakladni-image.md)). `latest` ho dostane s dalším
  vydáním.

Build z větve `master` má verzi `<poslední vydání>-edge.<počet commitů od něj>`.

## Konfigurace

Aplikace nemá žádnou proměnnou prostředí ani tajemství. `.env` pro Compose určuje jen tag image
(`EVILQUIZ_TAG`, výchozí `latest`) a port hostitele (`EVILQUIZ_PORT`, výchozí `8080`).

## Výměna klíčů a tokenů

Mění se jen při podezření na únik nebo při vypršení
([SHR-0013](../docs/adr/shared/SHR-0013-zranitelnosti-a-klice.md)). Workflow používají dva tokeny
a klíč GitHub App. Aplikace, image ani `deploy/.env` žádný klíč nemají a stažení image přihlášení
nepotřebuje.

### `DOCKER_HOME_TOKEN`

Fine-grained personal access token v secrets prostředí `docker-home` tohoto repozitáře (Settings →
Environments → docker-home). Workflow `Update docker-home` jím spouští nasazení v cílovém repozitáři,
který je uvedený v [docker-home.yml](../.github/workflows/docker-home.yml).

Prostředí zakládá vlastník ručně a povoluje v něm jen větev `master` (Deployment branches and tags →
Selected branches and tags → `master`). Secret repozitáře stejného jména existovat nesmí: přečetl by
ho workflow z kterékoli větve ([SHR-0027](../docs/adr/shared/SHR-0027-token-nasazeni-v-prostredi.md)).

Při podezření na únik nejdřív starý token smažte (krok 4). Jinak se maže až po ověření nového.

1. Na GitHubu v Settings → Developer settings → Personal access tokens → Fine-grained tokens
   vytvořte nový token: přístup jen k cílovému repozitáři, oprávnění _Actions: Read and write_.
2. Vložte ho jako novou hodnotu secretu `DOCKER_HOME_TOKEN` v prostředí `docker-home`.
3. Spusťte ručně workflow `Update docker-home` z větve `master` s verzí `edge`. Úspěšný běh token
   ověří a znovu spustí nasazení `edge` na staging.
4. Smažte starý token.

Co se rozbije: od smazání nebo vypršení starého tokenu do uložení nového workflow
`Update docker-home` selže a nová verze se nenasadí na staging ani do produkce. Image se
publikují dál a nasazené verze běží. Zmeškané nasazení se dožene ručním spuštěním workflow s verzí
`edge` nebo s číslem vydání bez `v`.

### `AUTOMERGE_APP_PRIVATE_KEY`

Privátní klíč GitHub App, přes kterou workflow `Renovate merge` slučuje pull requesty. Je to secret
prostředí `automerge` a vedle něj je variable `AUTOMERGE_APP_CLIENT_ID`. Prostředí povoluje jen větev
`master`.

V nastavení App vygenerujte nový klíč (_Generate a private key_), nahraďte jím secret v každém
prostředí `automerge`, které App používá, a starý klíč zrušte. Při úniku zrušte starý hned po
vygenerování nového, až potom měňte secrety. Dokud secret neplatí, pull requesty od Renovate se samy
neslučují.

### `GITHUB_TOKEN`

GitHub ho vydá každému jobu a po jeho skončení zneplatní. Nikde se neukládá a ručně se nemění. Workflow
`Docker` se jím přihlašuje do GHCR, workflow `Agent state` jím mění štítky a píše komentáře
a workflow `Renovate merge` jím čte kontroly.

## Reverzní proxy

TLS končí před image na reverzní proxy; image mluví HTTP. Mimo `localhost` potřebuje service worker
HTTPS.

## Sondy

`/healthz` odpovídá `200`, když nginx běží.

## Stack Compose

`docker-compose.yml` je ukázkové nasazení: spouští publikovaný image za reverzní proxy. Proměnné drží
`.env` vedle něj (je v `.gitignore`, klíče popisuje `.env.example`).

```
cp .env.example .env
docker compose up -d
```
