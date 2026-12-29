# EQ-0007: Aplikace je instalovatelná PWA a funguje offline

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-30
- **Oblast:** Architektura
- **Důvod:** potvrzený vlastníkem

## Kontext

Vlastník zadal PWA s offline režimem od prvního commitu (2026-11-29). Chce aplikaci používat na
telefonu jako aplikaci: nainstalovanou na plochu a funkční i bez připojení.

## Rozhodnutí

- `vite-plugin-pwa` (Workbox) generuje manifest a service worker. Ten při instalaci uloží celý build
  včetně obsahu, takže aplikace pak běží bez připojení.
- Jak se aplikace aktualizuje, určuje [EQ-0034](EQ-0034-automaticka-aktualizace.md).

## Zvažované alternativy

- Jiné varianty zapsané nejsou.

## Důsledky

- Offline režim začíná až po první návštěvě s připojením. Mimo `localhost` service worker vyžaduje HTTPS.
- Service worker existuje jen v produkčním buildu; proti němu běží i E2E test offline režimu
  ([EQ-0021](EQ-0021-testy.md)).
- Adresu `/version` service worker neobsluhuje, odpovídá na ni server.

## Zdroje

- PR #1 (`8b8cdbc`)
- [src/vite.config.ts](../../src/vite.config.ts): `VitePWA`
- [src/e2e/smoke.spec.ts](../../src/e2e/smoke.spec.ts)
- [README.md](../../README.md)
- Zadání vlastníka z 2026-11-29, mimo repozitář
- Důvod instalace a offline režimu potvrdil vlastník 2026-12-26, mimo repozitář
