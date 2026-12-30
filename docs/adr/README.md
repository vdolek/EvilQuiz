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
| [EQ-0001](EQ-0001-ucel-a-rozsah.md) | Aplikace slouží k procvičování otázek z minulých písemných testů na právní čekatele | Produkt a rozsah | 2026-11-29 | Platí |
| [EQ-0002](EQ-0002-oficialni-odpoved.md) | Správná je vždy oficiální odpověď, na zastaralou nebo spornou upozorní komentář | Produkt a rozsah | 2026-11-29 | Platí |
| [EQ-0003](EQ-0003-nekonecny-kviz.md) | Kvíz je nekonečný, otázky vybírá váženě a chybnou vrací | Produkt a rozsah | 2026-12-30 | Platí |
| [EQ-0004](EQ-0004-cvicny-test.md) | Cvičný test se řídí metodikou hodnocení písemného testu | Produkt a rozsah | 2026-11-30 | Platí |
| [EQ-0005](EQ-0005-vyrazene-a-tezke-otazky.md) | Otázky se z testování vyřazují a jako těžké označují jen ručně | Produkt a rozsah | 2026-12-03 | Platí |
| [EQ-0006](EQ-0006-spa-bez-backendu.md) | Aplikace je jednostránková, bez backendu, a servíruje se jako statické soubory | Architektura | 2026-11-29 | Platí |
| [EQ-0007](EQ-0007-pwa-a-offline.md) | Aplikace je instalovatelná PWA a funguje offline | Architektura | 2026-11-30 | Platí |
| [EQ-0008](EQ-0008-struktura-repozitare.md) | Projekt aplikace žije v `src/`, kořen patří repozitáři jako celku | Architektura | 2026-11-29 | Platí |
| [EQ-0009](EQ-0009-obsah-jako-json.md) | Otázky a komentáře jsou statický JSON v balíčku aplikace | Data | 2026-11-29 | Platí |
| [EQ-0010](EQ-0010-indexeddb-a-dexie.md) | Uživatelská data žijí jen v IndexedDB a čtou se přes datovou vrstvu nad Dexie | Data | 2026-11-29 | Platí |
| [EQ-0011](EQ-0011-denik-odpovedi-a-rozpracovane-behy.md) | Odpovědi tvoří deník; rozpracovaný kvíz a test i jejich výsledky se ukládají | Data | 2026-12-04 | Platí |
| [EQ-0012](EQ-0012-verze-sestaveni.md) | Verzi sestavení ukazuje rozhraní a nginx ji vrací jako soubor | CI, verze a závislosti | 2026-12-25 | Platí |
| [EQ-0013](EQ-0013-vlastni-komponenty.md) | Komponenty `Eq` mají styly v CSS Modules, jediný světlý vzhled a systémové písmo | Frontend a UI | 2026-11-29 | Platí |
| [EQ-0014](EQ-0014-design-canvas.md) | Design canvas v Claude je jediný a závazný zdroj návrhu | Práce s AI | 2026-12-24 | Platí |
| [EQ-0015](EQ-0015-desktop-i-mobil.md) | Desktop i mobil jsou rovnocenné; rozložení je mobile first s jediným breakpointem | Frontend a UI | 2026-11-29 | Platí |
| [EQ-0016](EQ-0016-stabilni-rozlozeni.md) | Obsah obrazovky se při změně stavu nepohne | Frontend a UI | 2026-11-30 | Platí |
| [EQ-0017](EQ-0017-trasy-url-a-klavesy.md) | Trasy jsou česky, filtry žijí v URL a kvíz i test jdou ovládat klávesnicí | Frontend a UI | 2026-11-29 | Platí |
| [EQ-0018](EQ-0018-ikony-aplikace.md) | Ikony aplikace vznikají při sestavení z jediného SVG loga | Frontend a UI | 2026-12-08 | Platí |
| [EQ-0019](EQ-0019-bez-prihlaseni.md) | Aplikace nemá přihlášení ani účty | Bezpečnost a přihlášení | 2026-11-29 | Platí |
| [EQ-0021](EQ-0021-testy.md) | Testy běží ve Vitestu nad `fake-indexeddb` a v Playwrightu nad produkčním sestavením | Testování a kvalita | 2026-11-29 | Platí |
| [EQ-0022](EQ-0022-lint-a-typy.md) | Lint navíc zakazuje ruční memoizaci, importy přes `../` a výchozí exporty | Testování a kvalita | 2026-11-29 | Platí |
| [EQ-0023](EQ-0023-image-s-nginx.md) | Image je neprivilegovaný nginx, který servíruje statický build na portu 8080 | Nasazení a provoz | 2026-11-29 | Platí |
| [EQ-0024](EQ-0024-cache-a-chunky.md) | Soubory s hashem v názvu se cachují natrvalo, vstupní soubory se vždy ověřují a obsah i knihovny mají vlastní chunk | Nasazení a provoz | 2026-11-30 | Platí |
| [EQ-0025](EQ-0025-nic-neopousti-prohlizec.md) | Aplikace záměrně nemá žádnou telemetrii a z prohlížeče nic neodchází | Telemetrie | 2026-11-29 | Platí |
| [EQ-0028](EQ-0028-hook-a-nastroje-pro-ai.md) | Repozitář nese pro AI jen pravidla, hook, který připraví vzdálené prostředí, a nastavení lokálního náhledu | Práce s AI | 2026-11-29 | Platí |
| [EQ-0029](EQ-0029-komentare-od-ai.md) | Studijní komentáře píše AI a každý ověřuje druhý, nezávislý agent proti zdrojům | Práce s AI | 2026-11-29 | Platí |
| [EQ-0031](EQ-0031-nejprisnejsi-bezpecnostni-hlavicky.md) | Bezpečnostní hlavičky posílá nginx v image ze souboru `security-headers.inc` | Bezpečnost a přihlášení | 2026-12-27 | Platí |
| [EQ-0032](EQ-0032-bez-exportu-dat-uzivatele.md) | Aplikace záměrně nenabízí export dat uživatele | Data | 2026-12-28 | Platí |
| [EQ-0033](EQ-0033-okno-pro-necekane-chyby.md) | Okno pro nečekané chyby nemá variantu pro API a otevře ho i neúspěšný zápis do databáze | Frontend a UI | 2026-12-28 | Platí |
| [EQ-0034](EQ-0034-automaticka-aktualizace.md) | Aplikace se aktualizuje sama, jakmile není na obrazovce kvíz ani cvičný test | Architektura | 2026-12-29 | Platí |

### Zrušená a nahrazená

| ADR | Rozhodnutí | Oblast | Datum | Stav |
| --- | --- | --- | --- | --- |
| [EQ-0020](superseded/EQ-0020-csp-a-bezpecnostni-hlavicky.md) | Přísnou CSP a bezpečnostní hlavičky posílá nginx v image; TLS končí před ním | Bezpečnost a přihlášení | 2026-11-29 | Nahrazeno [EQ-0031](EQ-0031-nejprisnejsi-bezpecnostni-hlavicky.md) |
| [EQ-0026](superseded/EQ-0026-pokyny-pro-ai.md) | Pokyny pro AI tvoří `CLAUDE.md` jako mapa a krátká pravidla v `.claude/rules/`, jejichž délku hlídá CI | Práce s AI | 2026-11-29 | Nahrazeno [SHR-0019](shared/SHR-0019-delka-instrukci.md) |
| [EQ-0027](superseded/EQ-0027-ai-a-pull-requesty.md) | AI pracuje přes pull requesty; reviduje, schvaluje a slučuje jen vlastník | Práce s AI | 2026-11-29 | Nahrazeno [SHR-0002](shared/SHR-0002-pull-requesty-review-a-slucovani.md) |
| [EQ-0030](superseded/EQ-0030-jazyk-a-styl-textu.md) | Texty v repozitáři a na GitHubu jsou anglicky, rozhraní česky; píše se stručně | Dokumentace a pravidla repozitáře | 2026-11-29 | Nahrazeno [SHR-0001](shared/SHR-0001-jazyk-a-styl-textu.md) |
