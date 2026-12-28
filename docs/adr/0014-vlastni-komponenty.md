# ADR-0014: Komponenty `Eq` mají styly v CSS Modules, jediný světlý vzhled a systémové písmo

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Frontend a UI
- **Důvod:** potvrzený vlastníkem

## Kontext

Založení repozitáře použilo knihovnu komponent shadcn/ui s Tailwind CSS (PR #1).

## Rozhodnutí

Vlastní komponenty bez knihovny vzhledu určuje [SHR-0033](shared/SHR-0033-vlastni-komponenty.md).

- Obrazovka se skládá z primitiv `Eq` v `src/app/components/eq/` a vlastní styly nepřidává.
  Primitivum vzniká, až ho obrazovka potřebuje.
- Styly jsou CSS Modules, jeden soubor vedle komponenty. Každá barva, písmo a rozměr je
  proměnná z `tokens.css`.
- Cizí knihovna smí jen rozložit a umístit prvky. Datum zůstává nativní. Ikony jsou vlastní sada.
- Vzhled je jediný, světlý. Písmo je systémové, bez závislosti na fontu.
- Úplná pravidla jsou v [.claude/rules/ui.md](../../.claude/rules/ui.md).

## Zvažované alternativy

- shadcn/ui, Radix, Tailwind CSS, lucide-react a font Geist: použil je PR #1, odstranil PR #2.
- Tmavý režim podle systému: byl v PR #1. Vlastník zvolil jediný světlý vzhled; důvod zapsaný není.
- Webový font: vlastník zvolil systémové písmo (PR #15); důvod zapsaný není.

## Důsledky

- Každý ovládací prvek se píše a udržuje v repozitáři.
- Chování prvků (fokus, klávesnice) si aplikace řeší sama; opírá se o nativní prvky. Požadavky na
  přístupnost nemá ([SHR-0016](shared/SHR-0016-podporovane-prohlizece.md)).
- Vzhled se mění v tokenech, ne po komponentách.
- Knihovna na umístění prvků nainstalovaná není.

## Zdroje

- PR #2 (`1b60b9a`), PR #15 (`69218a9`)
- [.claude/rules/ui.md](../../.claude/rules/ui.md)
- [src/app/styles/tokens.css](../../src/app/styles/tokens.css)
- [src/app/components/eq/](../../src/app/components/eq/)
- Rozhodnutí vlastníka z 2026-11-29, mimo repozitář
