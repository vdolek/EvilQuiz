# ADR — záznamy rozhodnutí

ADR (architecture decision record) zapisuje jedno významné rozhodnutí: co platí, proč a z čeho se
vybíralo. Co už říká jiný dokument nebo pravidlo, neopisuje a odkazuje na to.

## Pravidla

- Významné je rozhodnutí, které určuje tvar aplikace nebo způsob práce a jehož změna by se dotkla
  víc míst než jednoho souboru.
- Nové nebo změněné významné rozhodnutí má ADR ve stejném pull requestu jako změna sama.
- ADR vzniká ze šablony [0000-sablona.md](0000-sablona.md) a píše se česky.
- Vlastní ADR je `ZKR-NNNN-slug.md`, kde `ZKR` je zkratka repozitáře a slug je bez diakritiky.
  Číslo se píše s pomlčkou.
- Čísla jdou od 0001 v jedné řadě pro platná i zrušená ADR. Číslo se nemění a znovu nepoužívá.
- Změněné rozhodnutí je nové ADR a původní dostane stav `Nahrazeno ZKR-NNNN`. Rozhodnutí, které
  přestalo platit bez náhrady, dostane stav `Zrušeno`. Upřesnění, které rozhodnutí nemění, se zapíše
  do stávajícího ADR.
- Nahrazené nebo zrušené ADR se přesune do `superseded/`. Mění se v něm jen stav v hlavičce a odkazy.
  V rejstříku stojí v oddílu `Zrušená a nahrazená` pod platnými.
- Platné ADR říká jen to, co platí. Co bylo zrušeno nebo rozhodnuto jinak, v něm zůstane jednou větou
  ve *Zvažovaných alternativách*.
- Když nové ADR nahradí jen část staršího, dotčený bod se ze staršího odstraní.
- ADR říká jen to, co je známé. Co známé není, tak označí.
- Vlastní ADR mluví jen o tomto repozitáři. ADR neobsahuje osobní údaje ani tajemství, příklady jsou
  smyšlené.

## Společná ADR

- Složka [shared/](shared/README.md) drží společná ADR `SHR-NNNN-slug.md` s vlastní řadou čísel;
  nahrazená a zrušená jsou v `shared/superseded/`.
- Mění se jen ve společném základu. Kopie se needituje.
- Společné ADR má pod nadpisem poznámku, že se needituje, a pole **Platí pro** se štítky.
- Repozitář s kopií má v `tags.json` štítky, které odebírá, a dostává každé společné ADR, které má
  aspoň jeden z nich.

## Pole

- **Datum rozhodnutí** je den, kdy rozhodnutí vstoupilo do větve `master`.
- **Oblast** je jedna z oblastí níže.
- **Důvod** říká, odkud je důvod rozhodnutí:
  - `doložený`: je zapsaný ve zdrojích ADR;
  - `potvrzený vlastníkem`: řekl ho nebo potvrdil vlastník a v repozitáři jinde není;
  - `odvozený`: nikde zapsaný není. ADR ho odvozuje z kódu a souvislostí a označuje to.

## Oblasti

Oblast určuje téma rozhodnutí, ne místo, kde se projeví:

- Produkt a rozsah: k čemu aplikace je a co nedělá
- Architektura: vrstvy, procesy, stack
- Data: schéma, úložiště, enumerace, export
- API a integrace: smlouva API, vnější zdroje
- Frontend a UI: vzhled, ovládání, podporované prohlížeče, hlášení chyb
- Bezpečnost a přihlášení: přihlášení, hlavičky, vyhledávače, tajemství, výměna klíčů, zranitelnosti
- Testování a kvalita: rozsah testů, styl kódu, lint
- CI, verze a závislosti: brána CI, oprávnění workflow, číslování a publikace image, balíčky
- Nasazení a provoz: image, proxy, prostředí, dohled
- Telemetrie: logy a trasy
- Práce s AI: pull requesty, review, štítky, plán, kresba, snímky, instrukce
- Dokumentace a pravidla repozitáře: ADR, jazyk, veřejnost repozitáře

## Rejstřík

| ADR | Rozhodnutí | Oblast | Datum | Stav |
| --- | --- | --- | --- | --- |
| [0001](0001-ucel-a-rozsah.md) | Aplikace slouží k procvičování otázek z minulých písemných testů na právní čekatele | Produkt a rozsah | 2026-11-29 | Platí |
| [0002](0002-oficialni-odpoved.md) | Správná je vždy oficiální odpověď, na zastaralou nebo spornou upozorní komentář | Produkt a rozsah | 2026-11-29 | Platí |
| [0003](0003-nekonecny-kviz.md) | Kvíz je nekonečný, otázky vybírá váženě a chybnou vrací | Produkt a rozsah | 2026-12-24 | Platí |
| [0004](0004-cvicny-test.md) | Cvičný test se řídí metodikou hodnocení písemného testu | Produkt a rozsah | 2026-11-30 | Platí |
| [0005](0005-vyrazene-a-tezke-otazky.md) | Otázky se z testování vyřazují a jako těžké označují jen ručně | Produkt a rozsah | 2026-12-03 | Platí |
| [0006](0006-spa-bez-backendu.md) | Aplikace je jednostránková, bez backendu, a servíruje se jako statické soubory | Architektura | 2026-11-29 | Platí |
| [0007](0007-pwa-a-offline.md) | Aplikace je instalovatelná PWA, funguje offline a novou verzi nabízí výzvou | Architektura | 2026-11-30 | Platí |
| [0008](0008-stack.md) | Stack tvoří Vite, React s React Compilerem, striktní TypeScript, React Router a pnpm | Architektura | 2026-11-29 | Platí |
| [0009](0009-struktura-repozitare.md) | Projekt aplikace žije v `src/`, kořen patří repozitáři jako celku | Architektura | 2026-11-29 | Platí |
| [0010](0010-obsah-jako-json.md) | Otázky a komentáře jsou statický JSON v balíčku aplikace | Data | 2026-11-29 | Platí |
| [0011](0011-indexeddb-a-dexie.md) | Uživatelská data žijí jen v IndexedDB a čtou se přes datovou vrstvu nad Dexie | Data | 2026-11-29 | Platí |
| [0012](0012-denik-odpovedi-a-rozpracovane-behy.md) | Odpovědi tvoří deník; rozpracovaný kvíz a test i jejich výsledky se ukládají | Data | 2026-12-04 | Platí |
| [0013](0013-verze-sestaveni.md) | Verzi sestavení ukazuje rozhraní a vrací ji `GET /version` | CI, verze a závislosti | 2026-12-25 | Platí |
| [0014](0014-vlastni-komponenty.md) | Rozhraní tvoří vlastní komponenty `Eq` nad CSS Modules a tokeny, v jediném světlém vzhledu | Frontend a UI | 2026-11-29 | Platí |
| [0015](0015-design-canvas.md) | Každá obrazovka se nejdřív nakreslí na design canvas, jediný a závazný zdroj návrhu | Práce s AI | 2026-12-24 | Platí |
| [0016](0016-desktop-i-mobil.md) | Desktop i mobil jsou rovnocenné; rozložení je mobile first s jediným breakpointem | Frontend a UI | 2026-11-29 | Platí |
| [0017](0017-stabilni-rozlozeni.md) | Obsah obrazovky se při změně stavu nepohne | Frontend a UI | 2026-11-30 | Platí |
| [0018](0018-trasy-url-a-klavesy.md) | Trasy jsou česky, filtry žijí v URL a kvíz i test jdou ovládat klávesnicí | Frontend a UI | 2026-11-29 | Platí |
| [0019](0019-ikony-aplikace.md) | Ikony aplikace vznikají při sestavení z jediného SVG loga | Frontend a UI | 2026-12-08 | Platí |
| [0020](0020-bez-prihlaseni.md) | Aplikace nemá přihlášení ani účty | Bezpečnost a přihlášení | 2026-11-29 | Platí |
| [0021](0021-csp-a-bezpecnostni-hlavicky.md) | Přísnou CSP a bezpečnostní hlavičky posílá nginx v image; TLS končí před ním | Bezpečnost a přihlášení | 2026-11-29 | Nahrazeno [ADR-0054](0054-nejprisnejsi-bezpecnostni-hlavicky.md) |
| [0022](0022-opravneni-workflow.md) | Workflow běží s nejmenšími oprávněními a image nese attestation | CI, verze a závislosti | 2026-11-29 | Platí |
| [0023](0023-testy.md) | Testy hlídají logiku a data, ne značkování; jedno chování se testuje na jedné vrstvě | Testování a kvalita | 2026-11-29 | Platí |
| [0024](0024-lint-a-typy.md) | Pravidla kódu vynucuje ESLint a striktní TypeScript; nález se opravuje v kódu | Testování a kvalita | 2026-11-29 | Platí |
| [0025](0025-snimky-v-pull-requestu.md) | Pull request, který mění obrazovku, nese snímky desktopu i mobilu z větve `docs/images` | Práce s AI | 2026-11-29 | Platí |
| [0026](0026-brana-ci.md) | Jedna brána CI platí pro pull requesty, `master` i vydání; do `master` vede jen schválený pull request | CI, verze a závislosti | 2026-11-29 | Platí |
| [0027](0027-publikace-image-a-verze.md) | Image se publikuje do GHCR: `edge` z větve `master`, číslované verze z GitHub Release | CI, verze a závislosti | 2026-12-25 | Platí |
| [0028](0028-zavislosti.md) | Závislosti aktualizuje Dependabot týdně, ve skupinách a s odkladem; o jejich změně rozhoduje vlastník | CI, verze a závislosti | 2026-12-14 | Platí |
| [0029](0029-image-s-nginx.md) | Image je neprivilegovaný nginx, který servíruje statický build na portu 8080 | Nasazení a provoz | 2026-11-29 | Platí |
| [0030](0030-automaticke-nasazeni.md) | Publikovaný image se nasazuje sám: `edge` na staging, vydání do produkce | Nasazení a provoz | 2026-12-24 | Platí |
| [0031](0031-cache-a-chunky.md) | Soubory s hashem v názvu se cachují natrvalo, vstupní soubory se vždy ověřují a obsah i knihovny mají vlastní chunk | Nasazení a provoz | 2026-11-30 | Platí |
| [0032](0032-nic-neopousti-prohlizec.md) | Aplikace záměrně nemá žádnou telemetrii a z prohlížeče nic neodchází | Telemetrie | 2026-11-29 | Platí |
| [0033](0033-pokyny-pro-ai.md) | Pokyny pro AI tvoří `CLAUDE.md` jako mapa a krátká pravidla v `.claude/rules/`, jejichž délku hlídá CI | Práce s AI | 2026-11-29 | Nahrazeno [ADR-0055](0055-delka-pokynu-jen-na-soubor.md) |
| [0034](0034-zmeny-pokynu-a-otazky.md) | Pokyny pro AI mění jen vlastník a nejasnost je otázka položená před prací | Práce s AI | 2026-11-29 | Platí |
| [0035](0035-ai-a-pull-requesty.md) | AI pracuje přes pull requesty; reviduje, schvaluje a slučuje jen vlastník | Práce s AI | 2026-11-29 | Nahrazeno [ADR-0043](0043-revize-pred-predanim.md) |
| [0036](0036-hook-a-nastroje-pro-ai.md) | Repozitář nese pro AI jen pravidla, hook, který připraví vzdálené prostředí, a nastavení lokálního náhledu | Práce s AI | 2026-11-29 | Platí |
| [0037](0037-komentare-od-ai.md) | Studijní komentáře píše AI a každý ověřuje druhý, nezávislý agent proti zdrojům | Práce s AI | 2026-11-29 | Platí |
| [0038](0038-jazyk-a-styl-textu.md) | Texty v repozitáři a na GitHubu jsou anglicky, rozhraní česky; píše se stručně | Dokumentace a pravidla repozitáře | 2026-11-29 | Nahrazeno [ADR-0042](0042-jazyk-textu.md) |
| [0039](0039-verejny-repozitar-a-licence.md) | Repozitář je veřejný, software proprietární a do repozitáře nepatří osobní údaje ani tajné hodnoty | Dokumentace a pravidla repozitáře | 2026-11-29 | Platí |
| [0040](0040-zaznamy-o-rozhodnutich.md) | Významná rozhodnutí se zapisují jako ADR, česky a ve stejném pull requestu jako změna | Dokumentace a pravidla repozitáře | 2026-12-26 | Platí |
| [0041](0041-schvaleni-kresby-a-navazujici-pull-requesty.md) | Kresbu obrazovky schvaluje vlastník před kódem a větší práce jde navazujícími pull requesty | Práce s AI | 2026-12-26 | Platí |
| [0042](0042-jazyk-textu.md) | Dokumentace a rozhraní jsou česky, kód a historie gitu anglicky, texty na GitHubu v obou jazycích | Dokumentace a pravidla repozitáře | 2026-12-26 | Platí |
| [0043](0043-revize-pred-predanim.md) | AI pracuje přes pull requesty a před předáním je zreviduje; schvaluje a slučuje jen vlastník | Práce s AI | 2026-12-26 | Platí |
| [0044](0044-stitky-stavu-pull-requestu.md) | Stav pull requestu od AI ukazuje jeden štítek; přepíná ho AI a doplňuje workflow | Práce s AI | 2026-12-26 | Platí |
| [0045](0045-plan-opravy-a-meze-samostatnosti.md) | Větší změna má schválený plán, opravy patří do původních commitů a běžnou závislost smí AI přidat sama | Práce s AI | 2026-12-26 | Platí |
| [0046](0046-akce-na-commit-a-tydenni-edge.md) | Akce v CI jsou připnuté na commit, `edge` se týdně sestaví znovu a vydání nečte sdílenou cache | CI, verze a závislosti | 2026-12-26 | Platí |
| [0047](0047-zranitelnosti-a-tajemstvi.md) | Zranitelnosti a tajemství hlídají funkce GitHubu | Bezpečnost a přihlášení | 2026-12-26 | Platí |
| [0048](0048-vymena-klicu-a-tokenu.md) | Klíče a tokeny se mění jen při podezření na únik nebo při vypršení | Bezpečnost a přihlášení | 2026-12-26 | Platí |
| [0049](0049-podporovane-prohlizece.md) | Podporují se poslední verze Chrome, Edge a Safari, testy běží jen v Chromiu | Frontend a UI | 2026-12-26 | Platí |
| [0050](0050-bez-pozadavku-na-pristupnost.md) | Aplikace nemusí splňovat žádnou přístupnost | Frontend a UI | 2026-12-26 | Platí |
| [0051](0051-vykon-a-dohled.md) | Výkon se neměří a dohled s upozorněními se zatím neřeší | Nasazení a provoz | 2026-12-26 | Platí |
| [0052](0052-bezpecnostni-funkce-z-oficialnich-knihoven.md) | Bezpečnostní funkce se berou z oficiálních knihoven | Bezpečnost a přihlášení | 2026-12-26 | Platí |
| [0053](0053-prohlizec-pro-ai.md) | AI zkouší v prohlížeči přes rozšíření Claude in Chrome | Práce s AI | 2026-12-28 | Platí |
| [0054](0054-nejprisnejsi-bezpecnostni-hlavicky.md) | Bezpečnostní hlavičky začínají zákazem všeho a nese je každá odpověď | Bezpečnost a přihlášení | 2026-12-27 | Platí |
| [0055](0055-delka-pokynu-jen-na-soubor.md) | Pokyny pro AI jsou `CLAUDE.md` a krátká pravidla a CI hlídá jen délku jednoho souboru | Práce s AI | 2026-12-27 | Platí |
| [0056](0056-bez-exportu-dat-uzivatele.md) | Aplikace záměrně nenabízí export dat uživatele | Data | 2026-12-28 | Platí |
| [0057](0057-presne-verze-balicku.md) | `package.json` jmenuje přesné verze balíčků a aplikace žádá Node.js 26 | CI, verze a závislosti | 2026-12-28 | Platí |
| [0058](0058-zakaz-vyhledavacu.md) | Aplikace zakazuje indexování všem vyhledávačům | Bezpečnost a přihlášení | 2026-12-28 | Platí |
| [0059](0059-snimky-pred-a-po.md) | Popis pull requestu končí tabulkou snímků před změnou a po ní | Práce s AI | 2026-12-28 | Platí |
| [0060](0060-okno-pro-necekane-chyby.md) | Nečekaná chyba otevře okno s popisem a podrobnostmi ke zkopírování | Frontend a UI | 2026-12-28 | Platí |
| [0061](0061-token-nasazeni-v-prostredi.md) | Token nasazení je secret prostředí `docker-home`, které smí použít jen větev `master` | Bezpečnost a přihlášení | 2026-12-28 | Platí |
| [0062](0062-pripnute-zakladni-image.md) | Základní image jsou připnuté na tag a digest; obojí posouvá Dependabot | CI, verze a závislosti | 2026-12-28 | Platí |
