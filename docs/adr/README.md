# Záznamy o rozhodnutích (ADR)

Významná rozhodnutí o této aplikaci, která dnes platí. Jeden soubor na rozhodnutí, podle
[šablony](0000-sablona.md).

## Jak záznam vzniká

- Významné je rozhodnutí, které určuje tvar aplikace nebo způsob práce a jehož změna by se dotkla víc
  než jednoho souboru.
- Nové nebo změněné významné rozhodnutí dostane ADR ve stejném pull requestu jako změna sama
  ([ADR-0040](0040-zaznamy-o-rozhodnutich.md)).
- Nový záznam dostane další volné číslo a soubor `NNNN-kratky-nazev.md`. Čísla se nemění
  a nepoužívají znovu.
- Změní-li se rozhodnutí, vznikne nový záznam a starý dostane stav `Nahrazeno ADR-NNNN`. Upřesnění,
  které rozhodnutí nemění, se zapíše do stávajícího záznamu.
- Rozhodnutí, které přestalo platit bez náhrady, dostane stav `Zrušeno`.
- Záznam neopisuje, co už říká jiný dokument nebo pravidlo. Odkazuje na ně.
- Rejstřík níže se upravuje ve stejném pull requestu.

## Pole záznamu

- **Datum rozhodnutí** je den, kdy rozhodnutí v dnešní podobě vstoupilo do větve `master`.
- **Oblast** je jedna z oblastí rejstříku.
- **Důvod** říká, odkud je důvod rozhodnutí:
  - `doložený`: je zapsaný v repozitáři, v commitu nebo v pull requestu, na který záznam odkazuje;
  - `potvrzený vlastníkem`: sdělil ho nebo potvrdil vlastník a v repozitáři zapsaný není;
  - `odvozený`: nikde zapsaný není. Záznam říká jen to, co plyne z kódu a okolností, a označuje to.
- **Zdroje**: `PR #N` je pull request tohoto repozitáře. V závorce je commit, kterým se sloučil do
  větve `master`.

## Rejstřík

### Produkt a rozsah

- [ADR-0001](0001-ucel-a-rozsah.md): Aplikace slouží k procvičování otázek z minulých písemných testů
  na právní čekatele
- [ADR-0002](0002-oficialni-odpoved.md): Správná je vždy oficiální odpověď, na zastaralou nebo
  spornou upozorní komentář
- [ADR-0003](0003-nekonecny-kviz.md): Kvíz je nekonečný, otázky vybírá váženě a chybnou vrací
- [ADR-0004](0004-cvicny-test.md): Cvičný test se řídí metodikou hodnocení písemného testu
- [ADR-0005](0005-vyrazene-a-tezke-otazky.md): Otázky se z testování vyřazují a jako těžké označují
  jen ručně

### Architektura

- [ADR-0006](0006-spa-bez-backendu.md): Aplikace je jednostránková, bez backendu, a servíruje se jako
  statické soubory
- [ADR-0007](0007-pwa-a-offline.md): Aplikace je instalovatelná PWA, funguje offline a novou verzi
  nabízí výzvou
- [ADR-0008](0008-stack.md): Stack tvoří Vite, React s React Compilerem, striktní TypeScript, React
  Router a pnpm
- [ADR-0009](0009-struktura-repozitare.md): Projekt aplikace žije v `src/`, kořen patří repozitáři
  jako celku

### Data

- [ADR-0010](0010-obsah-jako-json.md): Otázky a komentáře jsou statický JSON v balíčku aplikace
- [ADR-0011](0011-indexeddb-a-dexie.md): Uživatelská data žijí jen v IndexedDB a čtou se přes datovou
  vrstvu nad Dexie
- [ADR-0012](0012-denik-odpovedi-a-rozpracovane-behy.md): Odpovědi tvoří deník; rozpracovaný kvíz
  a test i jejich výsledky se ukládají

### API a integrace

- [ADR-0013](0013-verze-sestaveni.md): Verzi sestavení ukazuje rozhraní a vrací ji `GET /version`

### Frontend a UI

- [ADR-0014](0014-vlastni-komponenty.md): Rozhraní tvoří vlastní komponenty `Eq` nad CSS Modules
  a tokeny, v jediném světlém vzhledu
- [ADR-0015](0015-design-canvas.md): Každá obrazovka se nejdřív nakreslí na design canvas, jediný
  a závazný zdroj návrhu
- [ADR-0016](0016-desktop-i-mobil.md): Desktop i mobil jsou rovnocenné; rozložení je mobile first
  s jediným breakpointem
- [ADR-0017](0017-stabilni-rozlozeni.md): Obsah obrazovky se při změně stavu nepohne
- [ADR-0018](0018-trasy-url-a-klavesy.md): Trasy jsou česky, filtry žijí v URL a kvíz i test jdou
  ovládat klávesnicí
- [ADR-0019](0019-ikony-aplikace.md): Ikony aplikace vznikají při sestavení z jediného SVG loga

### Bezpečnost a přihlášení

- [ADR-0020](0020-bez-prihlaseni.md): Aplikace nemá přihlášení ani účty
- [ADR-0021](0021-csp-a-bezpecnostni-hlavicky.md): Přísnou CSP a bezpečnostní hlavičky posílá nginx
  v obrazu; TLS končí před ním
- [ADR-0022](0022-opravneni-workflow.md): Workflow běží s nejmenšími oprávněními a obraz nese atestaci
  původu

### Testování a kvalita

- [ADR-0023](0023-testy.md): Testy hlídají logiku a data, ne značkování; jedno chování se testuje na
  jedné vrstvě
- [ADR-0024](0024-lint-a-typy.md): Pravidla kódu vynucuje ESLint a striktní TypeScript; nález se
  opravuje v kódu
- [ADR-0025](0025-snimky-v-pull-requestu.md): Pull request, který mění obrazovku, nese snímky desktopu
  i mobilu z větve `docs/images`

### CI, verze a závislosti

- [ADR-0026](0026-brana-ci.md): Jedna brána CI platí pro pull requesty, `master` i vydání; do `master`
  vede jen schválený pull request
- [ADR-0027](0027-publikace-obrazu-a-verze.md): Obraz se publikuje do GHCR: `edge` z větve `master`,
  číslované verze z GitHub Release
- [ADR-0028](0028-zavislosti.md): Závislosti aktualizuje Dependabot týdně, ve skupinách a s odkladem;
  o jejich změně rozhoduje vlastník

### Nasazení a provoz

- [ADR-0029](0029-obraz-s-nginx.md): Obraz je neprivilegovaný nginx, který servíruje statický build na
  portu 8080
- [ADR-0030](0030-automaticke-nasazeni.md): Publikovaný obraz se nasazuje sám: `edge` do zkušebního
  prostředí, vydání do produkce
- [ADR-0031](0031-cache-a-chunky.md): Soubory s hashem v názvu se cachují natrvalo, vstupní soubory se
  vždy ověřují a obsah i knihovny mají vlastní chunk

### Telemetrie

- [ADR-0032](0032-nic-neopousti-prohlizec.md): Aplikace záměrně nemá žádnou telemetrii a z prohlížeče
  nic neodchází

### Práce s AI

- [ADR-0033](0033-pokyny-pro-ai.md): Pokyny pro AI tvoří `CLAUDE.md` jako mapa a krátká pravidla
  v `.claude/rules/`, jejichž délku hlídá CI
- [ADR-0034](0034-zmeny-pokynu-a-otazky.md): Pokyny pro AI mění jen vlastník a nejasnost je otázka
  položená před prací
- [ADR-0035](0035-ai-a-pull-requesty.md): AI pracuje přes pull requesty; reviduje, schvaluje a slučuje
  jen vlastník (nahrazeno ADR-0043)
- [ADR-0036](0036-hook-a-nastroje-pro-ai.md): Repozitář nese pro AI jen pravidla a jeden hook, který
  připraví vzdálené prostředí
- [ADR-0037](0037-komentare-od-ai.md): Studijní komentáře píše AI a každý ověřuje druhý, nezávislý
  agent proti zdrojům
- [ADR-0041](0041-schvaleni-kresby-a-navazujici-pull-requesty.md): Kresbu obrazovky schvaluje vlastník
  před kódem a větší práce jde navazujícími pull requesty
- [ADR-0043](0043-revize-pred-predanim.md): AI pracuje přes pull requesty a před předáním je zreviduje;
  schvaluje a slučuje jen vlastník
- [ADR-0044](0044-stitky-stavu-pull-requestu.md): Stav pull requestu od AI ukazuje jeden štítek;
  přepíná ho AI a doplňuje workflow

### Dokumentace a pravidla repozitáře

- [ADR-0038](0038-jazyk-a-styl-textu.md): Texty v repozitáři a na GitHubu jsou anglicky, rozhraní
  česky; píše se stručně (nahrazeno ADR-0042)
- [ADR-0039](0039-verejny-repozitar-a-licence.md): Repozitář je veřejný, software proprietární a do
  repozitáře nepatří osobní údaje ani tajné hodnoty
- [ADR-0040](0040-zaznamy-o-rozhodnutich.md): Významná rozhodnutí se zapisují jako ADR, česky a ve
  stejném pull requestu jako změna
- [ADR-0042](0042-jazyk-textu.md): Dokumentace a rozhraní jsou česky, kód a historie gitu
  anglicky, texty na GitHubu v obou jazycích
