# Nasazení

`docker-compose.yml` je ukázkové nasazení publikovaného obrazu; spuštění popisuje
[README.md](../README.md#docker). Jak se obraz nasazuje sám, říká
[ADR-0030](../docs/adr/0030-automaticke-nasazeni.md).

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
