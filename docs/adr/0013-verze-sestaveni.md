# ADR-0013: Verzi sestavení ukazuje rozhraní a vrací ji `GET /version`

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-25
- **Oblast:** API a integrace
- **Důvod:** potvrzený vlastníkem

## Kontext

Z běžící aplikace ani z nasazeného obrazu nešlo poznat, ze kterého commitu pochází. Vlastník chce mít
možnost ověřit, co je nasazené a co má uživatel v prohlížeči.

## Rozhodnutí

- Sestavení nese `version`, `commit`, `committedAt` a `builtAt`. Časy jsou ISO 8601 v UTC.
- `GET /version` je vrací jako JSON. V obrazu je to soubor sestavení, který nginx servíruje bez cache
  a mimo service worker. Vývojový a náhledový server vracejí stejný JSON. Místní sestavení zná jen
  verzi `0.0.0`, ostatní pole jsou `null`.
- Rozhraní ukazuje verzi malým textem vpravo dole, na telefonu na konci Přehledu nad lištou záložek.
  Klepnutí otevře dialog s commitem a daty.
- Jak verze vzniká, říká [ADR-0027](0027-publikace-obrazu-a-verze.md).
- Jiné strojové rozhraní obraz nemá, kromě `/healthz` pro kontrolu běhu
  ([ADR-0029](0029-obraz-s-nginx.md)). Aplikace sama žádné API nevolá.

## Zvažované alternativy

- Verze jen v rozhraní, nebo jen na adrese: PR #57 zavádí obojí. Jiné varianty zapsané nejsou.
- `/version` jako trasa aplikace: odpovídá server, ne aplikace, kterou drží service worker
  (komentář ve `vite.config.ts`, test v `smoke.spec.ts`).

## Důsledky

- Každý nový obraz má jinou verzi a datum sestavení. Změní se tím build, takže se otevřeným klientům
  nabídne aktualizace, i když se kód nezměnil (riziko uvedené v PR #57).
- Nasazení jde ověřit dotazem na `/version`.

## Zdroje

- PR #57 (`7252ae8`), PR #58 (`5ffe3d7`)
- [src/app/build.ts](../../src/app/build.ts), [src/vite.config.ts](../../src/vite.config.ts)
- [deploy/nginx/default.conf](../../deploy/nginx/default.conf)
- [src/app/shell/AppVersion.tsx](../../src/app/shell/AppVersion.tsx)
- [src/e2e/smoke.spec.ts](../../src/e2e/smoke.spec.ts)
- [deploy/README.md](../../deploy/README.md)
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
