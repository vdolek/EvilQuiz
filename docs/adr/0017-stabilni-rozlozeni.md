# ADR-0017: Obsah obrazovky se při změně stavu nepohne

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-30
- **Oblast:** Frontend a UI
- **Důvod:** potvrzený vlastníkem

## Kontext

Po výběru odpovědi v kvízu obsah poskočil. Vlastník si toho všiml a chce, aby se při změně stavu
nepohnulo nic na žádné obrazovce.

## Rozhodnutí

- Změna stavu obrazovky nemění polohu ani rozměr toho, co na ní zůstává.
- Dnes to drží: vyhrazené místo pro posuvník; stejná velikost otázky v kvízu před odpovědí i po ní;
  odhalená možnost v rámečku tlačítka se značkou místo čísla; tabulkové číslice; pevné šířky sloupců
  historie; „Předchozí“ v kvízu vždy na stejném místě; přepínač „Těžká“ všude stejně vysoký.
- Každá změna stavu se na posun kontroluje na desktopu i na mobilu.

## Zvažované alternativy

- Pruh „Správně“ nebo „Špatně“ po odpovědi: PR #20 ho odstranil. Výsledek ukazují barvy možností.
- Viditelné popisky „Tvoje odpověď“ a „Správná odpověď“: vlastník zvolil popisky jen pro čtečky (PR #35).
- Pruh nad otázkou pro skok na aktuální otázku: vlastník ho 2026-12-01 odmítl, protože posouvá rozložení.
- „Předchozí“ a „Další“ ve cvičném testu nad otázkou: vlastník to 2026-11-30 odmítl.

## Důsledky

- Místo pro obsah, který přijde později, se vyhrazuje předem. Nový prvek se musí vejít do stálého místa.
- Kontrola je ruční, podle snímků. Automatický test posunu není.

## Zdroje

- PR #20 (`83e013c`), PR #22 (`aee110a`), PR #35 (`9ab5467`), PR #37 (`3fc6f6a`), PR #39 (`4f98454`)
- [src/app/styles/base.css](../../src/app/styles/base.css)
- Rozhodnutí vlastníka z 2026-11-30 a 2026-12-01, mimo repozitář
