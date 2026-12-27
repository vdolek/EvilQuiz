# ADR-0052: Bezpečnostní funkce se berou z oficiálních knihoven

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-26
- **Oblast:** Bezpečnost a přihlášení
- **Důvod:** odvozený

## Kontext

Pravidlo zavedl PR #63. Důvod zapsaný není; odvozeno: chyba ve vlastním bezpečnostním kódu se snadno
přehlédne a rozšířenou knihovnu prověřuje víc lidí.

## Rozhodnutí

- Kryptografie, ověřování podpisů a parsování, na kterém stojí bezpečnostní rozhodnutí, se berou
  z oficiálních a běžně používaných knihoven. Vlastní se nepíšou.
- Aplikace dnes žádnou kryptografii ani ověřování podpisů nemá. Nemá přihlášení
  ([ADR-0020](0020-bez-prihlaseni.md)) ani backend ([ADR-0006](0006-spa-bez-backendu.md)).
- Komentáře k otázkám převádí z Markdownu knihovna `react-markdown`, bez surového HTML
  ([ADR-0054](0054-nejprisnejsi-bezpecnostni-hlavicky.md)).

## Zvažované alternativy

- Vlastní implementace: pravidlo ji vylučuje. Jiné varianty zapsané nejsou.

## Důsledky

- Nová bezpečnostní funkce znamená závislost. Kdy ji AI smí přidat sama, říká
  [ADR-0045](0045-plan-opravy-a-meze-samostatnosti.md).
- Zranitelnosti v knihovnách hlídá GitHub ([ADR-0047](0047-zranitelnosti-a-tajemstvi.md)).

## Zdroje

- PR #63 (`a0c403f`)
- [.claude/rules/code.md](../../.claude/rules/code.md)
- [src/app/components/eq/EqMarkdown.tsx](../../src/app/components/eq/EqMarkdown.tsx)
