# ADR-0040: Významná rozhodnutí se zapisují jako ADR, česky a ve stejném pull requestu jako změna

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-26
- **Oblast:** Dokumentace a pravidla repozitáře
- **Důvod:** potvrzený vlastníkem

## Kontext

Pokyny pro AI říkají, co platí, ne proč ([ADR-0055](0055-delka-pokynu-jen-na-soubor.md)). Zdůvodnění změn bylo
v popisech pull requestů a část rozhodnutí vlastníka nebyla v repozitáři zapsaná vůbec. Vlastník
zadal sepsat rozhodnutí, která dnes platí, s jejich důvody a zvažovanými alternativami.

## Rozhodnutí

- Významná rozhodnutí o aplikaci jsou v `docs/adr/`, jeden soubor na rozhodnutí podle
  [šablony](0000-sablona.md), s rejstříkem v [README.md](README.md).
- Významné je rozhodnutí, které určuje tvar aplikace nebo způsob práce a jehož změna by se dotkla
  víc než jednoho souboru.
- Záznamy jsou česky a uvádějí i důvod rozhodnutí. Pravidla psaní to pro ADR výslovně dovolují
  ([.claude/rules/writing.md](../../.claude/rules/writing.md)).
- Pull request, který přináší nové významné rozhodnutí nebo mění stávající, obsahuje i jeho ADR.
  Pravidlo je v [.claude/rules/workflow.md](../../.claude/rules/workflow.md).
- Záznam neopisuje dokumentaci, která už existuje; odkazuje na ni.
- Záznamy 0001 až 0039 vznikly zpětně 2026-12-26 z kódu, historie a rozhodnutí vlastníka.
  Rozhodnutí, která do té doby přestala platit, vlastní záznam nemají.

## Zvažované alternativy

- Důvody přímo v pravidlech pro AI: pravidla to vylučují ([ADR-0055](0055-delka-pokynu-jen-na-soubor.md)).
- Jen popisy pull requestů: rozhodnutí učiněná mimo ně v nich chybí a platný stav se z nich musí
  skládat.

## Důsledky

- Důvody mají jedno místo a pravidla zůstávají krátká.
- Záznamy je třeba udržovat. Zda je rozhodnutí významné, posuzuje autor pull requestu a vlastník při
  revizi.
- Odvozené důvody zpětných záznamů vlastník 2026-12-26 potvrdil. Kde důvod není znám vůbec, zůstává
  záznam `odvozený` a říká to, dokud ho vlastník nedoplní.

## Zdroje

- [README.md](README.md), [0000-sablona.md](0000-sablona.md)
- [.claude/rules/workflow.md](../../.claude/rules/workflow.md),
  [.claude/rules/writing.md](../../.claude/rules/writing.md)
- Zadání vlastníka z 2026-12-26, mimo repozitář
