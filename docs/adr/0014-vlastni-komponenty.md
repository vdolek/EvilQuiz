# ADR-0014: Rozhraní tvoří vlastní komponenty `Eq` nad CSS Modules a tokeny, v jediném světlém vzhledu

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Frontend a UI
- **Důvod:** potvrzený vlastníkem

## Kontext

Založení repozitáře použilo knihovnu komponent shadcn/ui s Tailwind CSS (PR #1). Vlastník nechce být
knihovnou omezený ani ji ohýbat.

## Rozhodnutí

- Aplikace nepoužívá knihovnu komponent ani stylů. Obrazovka se skládá z primitiv `Eq`
  v `src/app/components/eq/` a vlastní styly nepřidává. Primitivum vzniká, až ho obrazovka potřebuje.
- Styly jsou CSS Modules, jeden soubor vedle komponenty. Každá barva, písmo a rozměr je proměnná
  z `tokens.css`.
- Knihovna smí jen polohovat plovoucí prvky. Modální okno a datum zůstávají nativní. Ikony jsou
  vlastní sada.
- Vzhled je jediný, světlý. Písmo je systémové, bez závislosti na fontu.
- Úplná pravidla jsou v [.claude/rules/ui.md](../../.claude/rules/ui.md).

## Zvažované alternativy

- shadcn/ui, Radix, Tailwind CSS, lucide-react a font Geist: použil je PR #1, odstranil PR #2.
- Tmavý režim podle systému: byl v PR #1. Vlastník zvolil jediný světlý vzhled; důvod zapsaný není.
- Webový font: vlastník zvolil systémové písmo (PR #15); důvod zapsaný není.

## Důsledky

- Každý ovládací prvek se píše a udržuje v repozitáři. Primitiv je dnes 77.
- Chování prvků (fokus, klávesnice) si aplikace řeší sama; opírá se o nativní prvky. Požadavky na
  přístupnost nemá ([ADR-0050](0050-bez-pozadavku-na-pristupnost.md)).
- Vzhled se mění v tokenech, ne po komponentách.
- Knihovna pro plovoucí prvky, kterou pravidlo dovoluje, zatím nainstalovaná není.

## Zdroje

- PR #2 (`1b60b9a`), PR #15 (`69218a9`)
- [.claude/rules/ui.md](../../.claude/rules/ui.md)
- [src/app/styles/tokens.css](../../src/app/styles/tokens.css)
- [src/app/components/eq/](../../src/app/components/eq/)
- Rozhodnutí vlastníka z 2026-11-29, mimo repozitář
