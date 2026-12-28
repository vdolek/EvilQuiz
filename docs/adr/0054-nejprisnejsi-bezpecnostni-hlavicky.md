# ADR-0054: Bezpečnostní hlavičky začínají zákazem všeho a nese je každá odpověď

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-27
- **Oblast:** Bezpečnost a přihlášení
- **Důvod:** doložený

## Kontext

Aplikace je statická a načítá jen vlastní soubory. Do tohoto rozhodnutí CSP povolovala vše z vlastního
původu a hlavičky nesla jen `location`, která je sama vložila ([ADR-0021](0021-csp-a-bezpecnostni-hlavicky.md)).

## Rozhodnutí

- Hlavičky jsou v `deploy/nginx/security-headers.inc` a nese je každá odpověď, i chybová.
- CSP začíná zákazem všeho (`default-src 'none'`) a z vlastního původu povoluje jen druhy zdrojů,
  které aplikace může potřebovat: skripty, styly, obrázky, písma, spojení, manifest a service worker.
  Inline styly a skripty ani zdroje `data:` a `blob:` nedovoluje.
- Vložení do rámce zakazuje CSP (`frame-ancestors 'none'`) i `X-Frame-Options`.
- `Cross-Origin-Opener-Policy` a `Cross-Origin-Resource-Policy` jsou `same-origin`, `Referrer-Policy`
  je `no-referrer`, `X-Content-Type-Options` je `nosniff`.
- `Permissions-Policy` vypíná funkce prohlížeče, které aplikace nepoužívá: kameru, mikrofon, polohu,
  snímání obrazovky, senzory, platby a zařízení přes USB, HID, MIDI a sériový port.
- Každá direktiva `add_header` je na jednom řádku.
- Image mluví HTTP. TLS končí na reverzní proxy před ním; HSTS image neposílá.
- Komentáře k otázkám se renderují z Markdownu bez surového HTML.

## Zvažované alternativy

- `default-src 'self'` s výjimkami: platilo do tohoto rozhodnutí ([ADR-0021](0021-csp-a-bezpecnostni-hlavicky.md)). Povolovalo i druhy zdrojů, které aplikace
  nepoužívá, třeba rámce a média.
- `'unsafe-inline'` pro styly a `data:` a `blob:` pro obrázky: byly v první verzi. PR #7 je
  odstranil, protože je aplikace nepoužívá.
- HSTS v image: image TLS neukončuje, hlavička patří vrstvě před ním (potvrdil vlastník).

## Důsledky

- Kód nesmí používat inline styl ani skript a nesmí načítat nic z cizího původu; prohlížeč by to
  zablokoval.
- Zalomená hodnota hlavičky vede za proxy k chybě 502 a bez proxy k zablokování obrázků (PR #6).
- Nový druh zdroje, třeba video nebo rámec, potřebuje vlastní direktivu v CSP.
- Soubor vkládá jen `server`. Díky `add_header_inherit merge` ho `location` s vlastní hlavičkou
  nepřepíše. Direktiva potřebuje nginx 1.29.3 nebo novější.
- Konfiguraci nginx nehlídá žádný automatický test; E2E běží proti náhledovému serveru Vite
  ([ADR-0023](0023-testy.md)).

## Zdroje

- PR #72 (`6c12f67`)
- Rozhodnutí vlastníka z 2026-12-27, mimo repozitář
- [Dokumentace `add_header_inherit`](https://nginx.org/en/docs/http/ngx_http_headers_module.html#add_header_inherit)
- PR #6 (`e4d43ba`), PR #7 (`335e49d`)
- [deploy/nginx/security-headers.inc](../../deploy/nginx/security-headers.inc),
  [deploy/nginx/default.conf](../../deploy/nginx/default.conf)
- [src/app/components/eq/EqMarkdown.tsx](../../src/app/components/eq/EqMarkdown.tsx)
- [deploy/README.md](../../deploy/README.md): TLS před image
