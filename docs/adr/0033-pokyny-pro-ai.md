# ADR-0033: Pokyny pro AI tvoří `CLAUDE.md` jako mapa a krátká pravidla v `.claude/rules/`, jejichž délku hlídá CI

- **Stav:** Nahrazeno [ADR-0055](0055-delka-pokynu-jen-na-soubor.md)
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Práce s AI
- **Důvod:** potvrzený vlastníkem

## Kontext

Kód, dokumentaci i pull requesty v repozitáři píše AI (Claude Code) podle zadání vlastníka. Pokyny
se načítají do každé relace. Krátké pokyny se do ní vejdou celé a snáz se drží v souladu s kódem. Proč
byly limity právě 80 a 160 řádků, zapsáno není.

## Rozhodnutí

- [CLAUDE.md](../../CLAUDE.md) nese popis aplikace, mapu repozitáře a příkazy.
- Pravidla jsou v `.claude/rules/`, jeden soubor na oblast. Načítají se vždy, nebo až při čtení souboru z cest uvedených v jejich hlavičce.
- Pravidlo říká, co dělat, a tím končí. Neuvádí důvod, historii ani stav. Žije v jednom souboru
  a ostatní na něj odkazují.
- Délku omezuje `.claude/instruction-limits.json`: 80 řádků na soubor a 218 celkem
  ([ADR-0045](0045-plan-opravy-a-meze-samostatnosti.md)). Kontroluje to `pnpm ai-check` v CI. Nový soubor pravidel zvedá celkový limit o svou délku; jinak se limit
  nezvedá a zkracuje se jinde.
- Jak se pokyny píšou, říká [.claude/rules/instructions.md](../../.claude/rules/instructions.md).

## Zvažované alternativy

- Jeden dlouhý soubor nebo pravidla s odůvodněním: pravidla je vylučují, aby pokyny zůstaly krátké.

## Důsledky

- Důvody rozhodnutí v pokynech nejsou. Nesou je popisy pull requestů a tyto záznamy
  ([ADR-0040](0040-zaznamy-o-rozhodnutich.md)).
- Nové pravidlo často znamená zkrátit jiné.
- Příliš dlouhé pokyny shodí CI stejně jako chyba lintu.
- Co umí zkontrolovat lint, v pravidlech nestojí ([ADR-0024](0024-lint-a-typy.md)).

## Zdroje

- PR #1 (`8b8cdbc`), PR #9 (`c6f24c5`)
- [CLAUDE.md](../../CLAUDE.md), [.claude/rules/](../../.claude/rules/)
- [.claude/instruction-limits.json](../../.claude/instruction-limits.json)
- [.github/scripts/check-instruction-limits.ts](../../.github/scripts/check-instruction-limits.ts)
- [.github/workflows/CI.yml](../../.github/workflows/CI.yml)
- Důvod potvrdil vlastník 2026-12-26, mimo repozitář
