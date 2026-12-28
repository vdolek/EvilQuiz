# ADR-0058: Aplikace zakazuje indexování všem vyhledávačům

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-28
- **Oblast:** Bezpečnost a přihlášení
- **Důvod:** potvrzený vlastníkem

## Kontext

Produkční web je veřejně dostupný, celá aplikace je bez přihlášení a vyhledávačům nic neříkala.

## Rozhodnutí

- Každá odpověď aplikace, i chybová, nese `X-Robots-Tag: noindex, nofollow`.
- Hlavička stojí u bezpečnostních hlaviček ([ADR-0054](0054-nejprisnejsi-bezpecnostni-hlavicky.md))
  a dává ji nginx v image.
- `robots.txt` aplikace nemá a žádná adresa se v něm nezakazuje.
- Platí i pro produkci, dokud vlastník nerozhodne jinak.

## Zvažované alternativy

- `Disallow: /` v `robots.txt`: vyhledávač by stránku nenačetl, hlavičku by nepřečetl a adresu, na
  kterou odkazuje jiný web, by mohl dál uvádět.
- Značka `meta name="robots"`: platí jen pro HTML.
- Nechat aplikaci dohledatelnou: vlastník ji zatím ve vyhledávačích nechce.

## Důsledky

- Už zaindexovaná adresa zmizí, až ji vyhledávač znovu načte.
- Hlavičku respektují vyhledávače, které pravidla dodržují. Přístup neomezuje.
- Konfiguraci nginx neověřuje žádný automatický test ([ADR-0023](0023-testy.md)).

## Zdroje

- [deploy/nginx/security-headers.inc](../../deploy/nginx/security-headers.inc)
- [Google: Robots meta tag a X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- Rozhodnutí vlastníka z 2026-12-27, mimo repozitář
