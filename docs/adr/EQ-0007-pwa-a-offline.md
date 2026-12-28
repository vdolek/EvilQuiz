# EQ-0007: Aplikace je instalovatelná PWA, funguje offline a novou verzi nabízí výzvou

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-30
- **Oblast:** Architektura
- **Důvod:** potvrzený vlastníkem

## Kontext

Vlastník zadal PWA s offline režimem od prvního commitu (2026-11-29). Chce aplikaci používat na
telefonu jako aplikaci: nainstalovanou na plochu a funkční i bez připojení. Způsob aktualizace dostal
dnešní podobu 2026-11-30 (PR #28, PR #34).

## Rozhodnutí

- `vite-plugin-pwa` (Workbox) generuje manifest a service worker. Ten při instalaci uloží celý build
  včetně obsahu, takže aplikace pak běží bez připojení.
- Nová verze se neaktivuje sama (`registerType: 'prompt'`). Aplikace ukáže výzvu s volbami
  „Aktualizovat“ a „Později“.
- Otevřená aplikace hledá novou verzi každou hodinu a při návratu do popředí.
- „Aktualizovat“ aktivuje čekající service worker a stránku načte znovu, až je aktivní. Funguje to
  i na stránce, kterou zatím žádný service worker neřídí.

## Zvažované alternativy

- Aktualizace bez výzvy: PR ji nezmiňují. Důvod volby výzvy zapsaný není.
- Hledat novou verzi jen při načtení: tak to bylo do PR #28. Nainstalovaná aplikace, která zůstala
  otevřená, novou verzi nenabídla nikdy.
- Automatický test aktualizace: vlastník ho nechtěl (PR #34). Aktualizace se ověřila ručně na dvou
  po sobě jdoucích buildech.

## Důsledky

- Každý nový image nabídne otevřeným klientům aktualizaci, i když se kód nezměnil
  ([EQ-0012](EQ-0012-verze-sestaveni.md)).
- Offline režim začíná až po první návštěvě s připojením. Mimo `localhost` service worker vyžaduje HTTPS.
- Service worker existuje jen v produkčním buildu; proti němu běží i E2E test offline režimu
  ([EQ-0021](EQ-0021-testy.md)).
- Adresu `/version` service worker neobsluhuje, odpovídá na ni server.

## Zdroje

- PR #1 (`8b8cdbc`), PR #28 (`437e854`), PR #34 (`b932521`)
- [src/vite.config.ts](../../src/vite.config.ts): `VitePWA`
- [src/app/pwa/UpdatePrompt.tsx](../../src/app/pwa/UpdatePrompt.tsx)
- [src/e2e/smoke.spec.ts](../../src/e2e/smoke.spec.ts)
- [README.md](../../README.md)
- Zadání vlastníka z 2026-11-29, mimo repozitář
- Důvod instalace a offline režimu potvrdil vlastník 2026-12-26, mimo repozitář
