# ADR-0060: Nečekaná chyba otevře okno s popisem a podrobnostmi ke zkopírování

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-28
- **Oblast:** Frontend a UI
- **Důvod:** potvrzený vlastníkem

## Kontext

Chyby, které nikdo nezachytil, se jen zapsaly do konzole prohlížeče. Chybu při vykreslení stránky
ukázala vlastní stránka „Něco se pokazilo“ bez podrobností.

## Rozhodnutí

- Okno otevře výjimka, kterou v prohlížeči nikdo nezachytil, odmítnutý příslib bez obsluhy a chyba
  při vykreslení. Na místě toho, co se nevykreslilo, je pod oknem hláška s tlačítkem „Načíst stránku
  znovu“.
- Výpadek připojení, vypršený časový limit, přerušený požadavek a nenačtený chunk okno neotevřou.
  Neúspěšný zápis do databáze ho otevře.
- Okno má nadpis „Něco se pokazilo“, jednu větu o tom, co se stalo, rozbalovací „Podrobnosti“,
  „Kopírovat“, „Zavřít“ a „Načíst stránku znovu“.
- Podrobnosti nesou chybu, stránku, čas, verzi, prohlížeč a výpis volání. Parametry adres nenesou ani
  text chyby a výpis volání.
- Když kopírování selže, podrobnosti se rozbalí a tlačítko to řekne.
- Aplikace nemá API ([ADR-0006](0006-spa-bez-backendu.md)), takže okno nemá variantu pro odpověď 5xx,
  ID trasy ani požadavek.
- Dokud je okno otevřené, další chyba ho nezmění.
- Chyby z prohlížeče se nikam neposílají ([ADR-0032](0032-nic-neopousti-prohlizec.md)).

## Zvažované alternativy

- Vlastní stránka chyby: platila dosud. Zahodila, co bylo na stránce, a neřekla, co se stalo.
- Otevírat okno i při výpadku připojení: na mobilu je běžný a aplikace funguje offline.

## Důsledky

- Text výjimky může obsahovat hodnotu, se kterou kód pracoval; uživatel ho před odesláním vidí.
- Pád rozložení má po zavření okna jen hlášku s tlačítkem, bez navigace.

## Zdroje

- [src/app/shell/unexpectedError.ts](../../src/app/shell/unexpectedError.ts),
  [src/app/shell/errorReport.ts](../../src/app/shell/errorReport.ts)
- [.claude/rules/frontend.md](../../.claude/rules/frontend.md)
- Schválený návrh vzhledu a rozhodnutí vlastníka z 2026-12-27, mimo repozitář
