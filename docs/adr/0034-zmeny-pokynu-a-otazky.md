# ADR-0034: Pokyny pro AI mění jen vlastník a nejasnost je otázka položená před prací

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Práce s AI
- **Důvod:** potvrzený vlastníkem

## Kontext

AI pracuje podle pokynů, které sama dokáže upravit, a zadání doplňuje vlastním úsudkem. Pravidla
tomu dávají meze: pokyny mají vyjadřovat vůli vlastníka, ne stav kódu.

## Rozhodnutí

- `CLAUDE.md` a `.claude/**` se mění jen na výslovnou žádost vlastníka.
- Kód, který pokynu odporuje, je otázka na vlastníka, ne důvod pokyn upravit.
- Co je nejasné, je otázka na vlastníka, položená dřív, než práce pokračuje.
- O čem rozhoduje předem vlastník, říká [ADR-0045](0045-plan-opravy-a-meze-samostatnosti.md).
- Pravidla jsou v [.claude/rules/instructions.md](../../.claude/rules/instructions.md)
  a v [.claude/rules/code.md](../../.claude/rules/code.md).

## Zvažované alternativy

- AI upravuje pokyny sama podle toho, co při práci zjistí: pokyny by pak popisovaly stav kódu, ne
  vůli vlastníka.

## Důsledky

- Změny pokynů jdou dohledat k žádosti vlastníka; pull requesty jeho souhlas uvádějí (PR #9, PR #13,
  PR #16, PR #17).
- Práce stojí, dokud vlastník neodpoví.
- Rozpor mezi kódem a pokynem trvá, dokud ho vlastník nerozhodne.

## Zdroje

- [.claude/rules/instructions.md](../../.claude/rules/instructions.md)
- [.claude/rules/code.md](../../.claude/rules/code.md)
- PR #9 (`c6f24c5`), PR #13 (`ffcd40f`), PR #16 (`eaf2c82`), PR #17 (`ba816d3`)
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
