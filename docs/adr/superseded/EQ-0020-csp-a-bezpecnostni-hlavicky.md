# EQ-0020: Přísnou CSP a bezpečnostní hlavičky posílá nginx v image; TLS končí před ním

- **Stav:** Nahrazeno [EQ-0031](../EQ-0031-nejprisnejsi-bezpecnostni-hlavicky.md)
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Bezpečnost a přihlášení
- **Důvod:** doložený

## Kontext

Aplikace je statická a načítá jen vlastní soubory. První podoba hlaviček měla hodnotu CSP zalomenou
přes víc řádků (PR #6) a povolovala i to, co aplikace nepoužívá (PR #7).

## Rozhodnutí

- Hlavičky jsou v `deploy/nginx/security-headers.inc`: CSP omezená na vlastní původ
  (`default-src 'self'`) se zákazem vložení do rámce, dále `X-Content-Type-Options`,
  `Referrer-Policy`, `Cross-Origin-Opener-Policy` a `Permissions-Policy`.
- CSP nedovoluje inline styly ani skripty a nedovoluje zdroje `data:` a `blob:`.
- Každá direktiva `add_header` je na jednom řádku.
- Image mluví HTTP. TLS končí na reverzní proxy před ním; HSTS image neposílá.
- Komentáře k otázkám se renderují z Markdownu bez surového HTML.

## Zvažované alternativy

- `'unsafe-inline'` pro styly a `data:` a `blob:` pro obrázky: byly v první verzi. PR #7 je
  odstranil, protože je aplikace nepoužívá.
- HSTS v image: image TLS neukončuje, hlavička patří vrstvě před ním (potvrdil vlastník).

## Důsledky

- Kód nesmí používat inline styl ani skript a nesmí načítat nic z cizího původu; prohlížeč by to
  zablokoval.
- Zalomená hodnota hlavičky vede za proxy k chybě 502 a bez proxy k zablokování obrázků (PR #6).
- Hlavičky nese jen `location`, která soubor vkládá. Nová `location` ho musí vložit také.
- Konfiguraci nginx nehlídá žádný automatický test; E2E běží proti náhledovému serveru Vite
  ([EQ-0021](../EQ-0021-testy.md)).

## Zdroje

- PR #6 (`e4d43ba`), PR #7 (`335e49d`)
- [deploy/nginx/security-headers.inc](../../../deploy/nginx/security-headers.inc),
  [deploy/nginx/default.conf](../../../deploy/nginx/default.conf)
- [src/app/components/eq/EqMarkdown.tsx](../../../src/app/components/eq/EqMarkdown.tsx)
- [deploy/README.md](../../../deploy/README.md): TLS před image
