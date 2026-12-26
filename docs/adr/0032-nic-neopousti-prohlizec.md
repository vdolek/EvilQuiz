# ADR-0032: Z prohlížeče nic neodchází, aplikace proto nemá žádnou telemetrii

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Telemetrie
- **Důvod:** odvozený

## Kontext

Pravidlo datové vrstvy říká, že nic neopouští prohlížeč. Aplikace nemá backend, který by data přijal
([ADR-0006](0006-spa-bez-backendu.md)). Výslovné rozhodnutí o telemetrii nikde zapsané není; tento
záznam popisuje, co z pravidla plyne.

## Rozhodnutí

- Aplikace neodesílá analytiku, hlášení chyb ani měření používání. Kód neobsahuje žádné volání ven
  a CSP ho nedovolí ([ADR-0021](0021-csp-a-bezpecnostni-hlavicky.md)).
- Provozní signály obrazu jsou `/healthz`, `/version` a přístupový log nginx.

## Zvažované alternativy

- Analytika nebo hlášení chyb z prohlížeče: v historii repozitáře se neobjevují. Zda je vlastník
  odmítl, nebo se o nich jen nerozhodovalo, zapsáno není.

## Důsledky

- Vlastník neví, kolik lidí aplikaci používá ani jaké chyby v prohlížeči nastávají. Dozví se je jen
  od uživatelů.
- Telemetrie by znamenala změnit pravidlo o datech, CSP i tento záznam.
- Přístupový log nginx zapisuje požadavky. Jak dlouho se drží, určuje nasazení; ukázkové nasazení
  log rotuje.

## Zdroje

- [.claude/rules/data.md](../../.claude/rules/data.md)
- [deploy/nginx/security-headers.inc](../../deploy/nginx/security-headers.inc),
  [deploy/nginx/default.conf](../../deploy/nginx/default.conf)
- [deploy/docker-compose.yml](../../deploy/docker-compose.yml)
