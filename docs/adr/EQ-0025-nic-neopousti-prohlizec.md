# EQ-0025: Aplikace záměrně nemá žádnou telemetrii a z prohlížeče nic neodchází

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Telemetrie
- **Důvod:** potvrzený vlastníkem

## Kontext

Pravidlo datové vrstvy říká, že nic neopouští prohlížeč. Aplikace nemá backend, který by data přijal
([EQ-0006](EQ-0006-spa-bez-backendu.md)). Telemetrie chybí záměrně: aplikace je zatím jednorázová
a čistě frontendová.

## Rozhodnutí

- Aplikace neodesílá analytiku, hlášení chyb ani měření používání. Kód neobsahuje žádné volání ven
  a CSP ho nedovolí ([EQ-0031](EQ-0031-nejprisnejsi-bezpecnostni-hlavicky.md)).
- Provozní signály image jsou `/healthz`, `/version` a přístupový log nginx.

## Zvažované alternativy

- Analytika nebo hlášení chyb z prohlížeče: vlastník je zatím záměrně nezavádí. V historii
  repozitáře se neobjevují.

## Důsledky

- Vlastník neví, kolik lidí aplikaci používá ani jaké chyby v prohlížeči nastávají. Dozví se je jen
  od uživatelů.
- Telemetrie by znamenala změnit pravidlo o datech, CSP i tento záznam.
- Přístupový log nginx zapisuje požadavky. Jak dlouho se drží, určuje nasazení; ukázkové nasazení
  log rotuje.

## Zdroje

- PR #1 (`8b8cdbc`)
- [.claude/rules/data.md](../../.claude/rules/data.md)
- [deploy/nginx/security-headers.inc](../../deploy/nginx/security-headers.inc),
  [deploy/nginx/default.conf](../../deploy/nginx/default.conf)
- [deploy/docker-compose.yml](../../deploy/docker-compose.yml)
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
