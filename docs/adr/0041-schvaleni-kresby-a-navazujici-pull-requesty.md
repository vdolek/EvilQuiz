# ADR-0041: Kresbu obrazovky schvaluje vlastník před kódem a větší práce jde navazujícími pull requesty

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-26
- **Oblast:** Práce s AI
- **Důvod:** odvozený

## Kontext

Práce na aplikaci má od 2026-11-29 ustálený postup. Pravidla z něj říkala jen část: že obrazovka
vzniká napřed na canvasu ([ADR-0015](0015-design-canvas.md)) a že nejasnost je otázka položená před
prací ([ADR-0034](0034-zmeny-pokynu-a-otazky.md)). Dva kroky se dodržovaly, aniž byly zapsané: kresbu
schvaloval vlastník dřív, než vznikl kód, a větší práce šla řadou pull requestů, z nichž každý
navazoval na předchozí. Vlastník 2026-12-26 zadal zapsat postup do pravidel.

## Rozhodnutí

- Kresbu obrazovky na canvasu schvaluje vlastník dřív, než podle ní vznikne kód.
- Práce, která stojí na dosud nesloučeném pull requestu, jde novým pull requestem založeným na jeho
  větvi. Každý pull request má dál jedno téma ([ADR-0043](0043-revize-pred-predanim.md)).
- Práce nad jedno téma, nebo větší, než jde naráz zkontrolovat, končí vždy řadou pull requestů.
  Vlastník je dostane společně v pořadí slučování.
- Plán větší změny a skládání oprav určuje [ADR-0045](0045-plan-opravy-a-meze-samostatnosti.md).
- Pravidla jsou v [.claude/rules/screens.md](../../.claude/rules/screens.md)
  a v [.claude/rules/github.md](../../.claude/rules/github.md).

## Zvažované alternativy

- Kód podle neschválené kresby: nikde zapsané není. Odvozeno: canvas je závazný v hodnotách, takže
  o podobě obrazovky má vlastník rozhodnout dřív, než podle ní vznikne kód.
- Jeden pull request na celou větší práci: vylučuje ho pravidlo jednoho tématu
  ([ADR-0043](0043-revize-pred-predanim.md)).
- Čekat s další částí na sloučení předchozí: nikde zapsané není. Odvozeno: práce nemá stát na revizi
  a každá část se má dát revidovat zvlášť.

## Důsledky

- Změna obrazovky čeká na vlastníka dvakrát: na schválení kresby a na revizi pull requestu.
- Navazující pull request ukazuje jen svou část změny a slučuje se až po tom, na kterém stojí.
- Oprava ve spodním pull requestu se musí přenést do všech, které na něm stojí.

## Zdroje

- [.claude/rules/screens.md](../../.claude/rules/screens.md), [.claude/rules/github.md](../../.claude/rules/github.md)
- PR #3 (`068470b`), PR #4 (`cdb2630`), PR #14 (`db4b5b7`), PR #15 (`69218a9`), PR #16 (`eaf2c82`),
  PR #17 (`ba816d3`), PR #18 (`8aa514d`), PR #24 (`0acb1ed`), PR #25 (`02a87e4`), PR #26 (`951de22`),
  PR #27 (`09c8b84`), PR #28 (`437e854`), PR #29 (`7cedee8`), PR #30 (`de3a2a1`), PR #31 (`9856b1e`):
  popis každého říká, na který pull request navazuje
- Zadání vlastníka z 2026-11-29, 2026-11-30, 2026-12-26 a 2026-12-27, mimo repozitář
