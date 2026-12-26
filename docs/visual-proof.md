# Snímky v pull requestu

Pull request, který mění obrazovku, nese snímky každé změněné obrazovky ve velikosti pro desktop
(1440×900) a pro mobil (390×844). Obrázky nejsou součástí diffu: leží na osiřelé větvi `docs/images`
v adresáři `pull-request/<číslo>/`.

1. V `src/` sestav a spusť produkční build: `pnpm build`, potom `pnpm preview` na pozadí.
2. Pořiď snímky, jedno `<název>=<cesta>` na obrazovku:

   ```
   pnpm screenshots /tmp/shots/<větev> home=/ not-found=/neexistuje
   ```

   Nenulový návratový kód znamená, že stránka vyhodila chybu; obrazovka se opraví dřív, než se cokoli
   pushne. `EVILQUIZ_URL` nasměruje skript na jiný server.
3. Otevři pull request, v těle zatím bez obrázků.
4. Z kořene repozitáře pushni obrázky a vypiš blok pro oddíl Screenshots:

   ```
   .github/scripts/push-pr-images.sh <číslo> /tmp/shots/<větev>
   ```

   Odkazy míří na větev `docs/images`, ne na commit. Nový push souboru stejného jména tak obrázek
   v těle vymění.
5. Vypsané řádky vlož beze změny pod `## Screenshots` v anglické části těla, nic dalšího v tom oddílu
   není. V české části se obrázky neopakují. Každá adresa vrací 200 a každý řádek se vykreslí jako
   obrázek; jinak se tělo napíše znovu.
