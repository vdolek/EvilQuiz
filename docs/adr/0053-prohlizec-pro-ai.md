# ADR-0053: AI zkouší v prohlížeči přes rozšíření Claude in Chrome

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-28
- **Oblast:** Práce s AI
- **Důvod:** potvrzený vlastníkem

## Kontext

AI má k prohlížeči dvě cesty: rozšíření v Chromu vlastníka a prohlížeč zabudovaný v aplikaci Claude.
Zabudovaný vlastníkovi spolehlivě nefunguje a volbu musel pokaždé upřesnit.

## Rozhodnutí

- Cokoli AI zkouší ručně v prohlížeči, tedy běžící aplikaci, produkci nebo jiný web, jde přes
  rozšíření Claude in Chrome.
- Když rozšíření není dostupné, AI to řekne a tu část nechá nevyzkoušenou.
- Testů v Playwrightu a snímků do pull requestu se to netýká, běží dál ve vlastním Chromiu.
- Pravidlo je v [browser.md](../../.claude/rules/browser.md).

## Zvažované alternativy

- Zabudovaný prohlížeč jako výchozí nebo náhradní: vlastníkovi spolehlivě nefunguje.

## Důsledky

- Rozšíření pracuje v Chromu vlastníka, s jeho přihlášením, a potřebuje, aby Chrome běžel.
- Ve vzdáleném prostředí bez rozšíření zůstane ruční zkouška neudělaná.

## Zdroje

- [.claude/rules/browser.md](../../.claude/rules/browser.md)
- Rozhodnutí vlastníka z 2026-12-27, mimo repozitář
