# EQ-0031: Bezpečnostní hlavičky posílá nginx v image ze souboru `security-headers.inc`

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-27
- **Oblast:** Bezpečnost a přihlášení
- **Důvod:** doložený

## Kontext

Aplikace je statická a načítá jen vlastní soubory. Do tohoto rozhodnutí CSP povolovala vše z vlastního
původu a hlavičky nesla jen `location`, která je sama vložila ([EQ-0020](superseded/EQ-0020-csp-a-bezpecnostni-hlavicky.md)).

## Rozhodnutí

Sadu hlaviček, CSP, zákaz rámování a HSTS na proxy určuje
[SHR-0018](shared/SHR-0018-bezpecnostni-hlavicky.md). Aplikace CSP nijak nerozšiřuje.

- Hlavičky jsou v `deploy/nginx/security-headers.inc`, každá `add_header` na jednom řádku. Soubor
  vkládá jen `server`; díky `add_header_inherit merge` ho `location` s vlastní hlavičkou nepřepíše.
  Potřebuje nginx 1.29.3 nebo novější.
- Image mluví HTTP, TLS končí na reverzní proxy.
- Komentáře k otázkám se renderují z Markdownu (`react-markdown`) bez surového HTML.
- Změna vykreslování Markdownu má i `/security-review`
  ([SHR-0002](shared/SHR-0002-pull-requesty-review-a-slucovani.md)).

## Zvažované alternativy

- `default-src 'self'` s výjimkami: platilo do tohoto rozhodnutí ([EQ-0020](superseded/EQ-0020-csp-a-bezpecnostni-hlavicky.md)). Povolovalo i druhy zdrojů, které aplikace
  nepoužívá, třeba rámce a média.
- `'unsafe-inline'` pro styly a `data:` a `blob:` pro obrázky: byly v první verzi. PR #7 je
  odstranil, protože je aplikace nepoužívá.
- HSTS v image: image TLS neukončuje, hlavička patří vrstvě před ním (potvrdil vlastník).

## Důsledky

- Kód nesmí používat inline styl ani skript a nesmí načítat nic z cizího původu; prohlížeč by to
  zablokoval.
- Zalomená hodnota hlavičky vede za proxy k chybě 502 a bez proxy k zablokování obrázků (PR #6).
- Nový druh zdroje, třeba video nebo rámec, potřebuje vlastní direktivu v CSP.
- Konfiguraci nginx nehlídá žádný automatický test; E2E běží proti náhledovému serveru Vite
  ([EQ-0021](EQ-0021-testy.md)).

## Zdroje

- PR #72 (`6c12f67`)
- Rozhodnutí vlastníka z 2026-12-27, mimo repozitář
- [Dokumentace `add_header_inherit`](https://nginx.org/en/docs/http/ngx_http_headers_module.html#add_header_inherit)
- PR #6 (`e4d43ba`), PR #7 (`335e49d`)
- [deploy/nginx/security-headers.inc](../../deploy/nginx/security-headers.inc),
  [deploy/nginx/default.conf](../../deploy/nginx/default.conf)
- [src/app/components/eq/EqMarkdown.tsx](../../src/app/components/eq/EqMarkdown.tsx)
- [deploy/README.md](../../deploy/README.md): TLS před image
