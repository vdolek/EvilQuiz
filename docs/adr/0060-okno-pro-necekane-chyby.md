# ADR-0060: Okno pro nečekané chyby nemá variantu pro API a otevře ho i neúspěšný zápis do databáze

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-28
- **Oblast:** Frontend a UI
- **Důvod:** potvrzený vlastníkem

## Kontext

Chyby, které nikdo nezachytil, se jen zapsaly do konzole prohlížeče. Chybu při vykreslení stránky
ukázala vlastní stránka „Něco se pokazilo“ bez podrobností.

## Rozhodnutí

Okno, kdy se otevře a co nese, určuje [SHR-0026](shared/SHR-0026-okno-pro-necekane-chyby.md).

- Okno otevře i chyba při vykreslení; na místě toho, co se nevykreslilo, je pod oknem hláška
  s tlačítkem „Načíst stránku znovu“.
- Neúspěšný zápis do databáze v prohlížeči okno otevře.
- Aplikace nemá API, takže okno nemá variantu pro odpověď 5xx, ID trasy ani požadavek.
- Když kopírování selže, podrobnosti se rozbalí a tlačítko to řekne.
- Z prohlížeče se chyby nikam neposílají.

## Zvažované alternativy

- Jiné varianty zapsané nejsou.

## Důsledky

- Pád rozložení má po zavření okna jen hlášku s tlačítkem, bez navigace.

## Zdroje

- [src/app/shell/unexpectedError.ts](../../src/app/shell/unexpectedError.ts),
  [src/app/shell/errorReport.ts](../../src/app/shell/errorReport.ts)
- [.claude/rules/frontend.md](../../.claude/rules/frontend.md)
- Schválený návrh vzhledu a rozhodnutí vlastníka z 2026-12-27, mimo repozitář
