# ADR-0019: Ikony aplikace vznikají při sestavení z jediného SVG loga

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-08
- **Oblast:** Frontend a UI
- **Důvod:** doložený

## Kontext

Favicon, logo v hlavičce a ikony pro plochu se rozcházely: ikona pro Apple a maskovatelná ikona měly
menší dlaždici na plochém okraji (PR #41) a úvodní obrazovka Androidu ukazovala čtvercovou ikonu
(PR #42).

## Rozhodnutí

- Jediným zdrojem je `src/public/favicon.svg`. Obrázky PNG se v repozitáři nedrží; při sestavení je
  renderují `vite.config.ts` a `pwa-assets.config.ts`.
- Maskovatelné ikony mají menší obrázek. Největší z nich je plochá v barvě pozadí manifestu.
- Vzhled a důvody jednotlivých voleb popisuje [docs/app-icons.md](../app-icons.md).

## Zvažované alternativy

- Druhý zdrojový soubor pro ikony na plochu: zavedl ho PR #41, PR #42 ho odstranil ve prospěch
  jediného zdroje.
- Jedna maskovatelná ikona s gradientem pro všechny velikosti: úvodní obrazovka Androidu ji kreslí
  bez masky, takže je vidět čtverec ([docs/app-icons.md](../app-icons.md)).

## Důsledky

- Změna loga je úprava jednoho souboru.
- Render závisí na textové podobě SVG. Sestavení selže, když v něm nenajde skupinu, kterou zmenšuje.
- Pod hustotou zhruba 2,6× je na úvodní obrazovce Androidu slabě vidět hrana ikony (PR #42).

## Zdroje

- [docs/app-icons.md](../app-icons.md)
- PR #41 (`ba9e4d3`), PR #42 (`aec1384`)
- [src/vite.config.ts](../../src/vite.config.ts), [src/pwa-assets.config.ts](../../src/pwa-assets.config.ts)
