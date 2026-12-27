# ADR-0057: `package.json` jmenuje přesné verze balíčků a aplikace žádá Node.js 26

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-28
- **Oblast:** CI, verze a závislosti
- **Důvod:** potvrzený vlastníkem

## Kontext

Verze balíčků určoval `package.json` rozsahem a přesnou verzi jen zámek `pnpm-lock.yaml`. `engines`
žádalo Node.js 22.18, ačkoli sestavení i CI běží na verzi 26.

## Rozhodnutí

- `package.json` jmenuje přesnou verzi každého balíčku. `savePrefix: ''` v `pnpm-workspace.yaml`
  zajistí, že ji tak zapíše i `pnpm add`.
- `engines` žádá Node.js `>=26`, `.node-version` je `26` a `packageManager` jmenuje přesnou verzi pnpm.
- Verze posouvá Dependabot ([ADR-0028](0028-zavislosti.md)).

## Zvažované alternativy

- Rozsah v `package.json` a přesná verze jen v `pnpm-lock.yaml`: platilo do tohoto rozhodnutí.
  Odvozeno: `package.json` pak neříká, co se používá.

## Důsledky

- Každá aktualizace mění i `package.json`.
- Na Node.js starším než 26 instalace varuje.

## Zdroje

- [src/package.json](../../src/package.json), [src/pnpm-workspace.yaml](../../src/pnpm-workspace.yaml),
  [src/.node-version](../../src/.node-version)
- [.claude/rules/frontend.md](../../.claude/rules/frontend.md)
- Rozhodnutí vlastníka z 2026-12-27, mimo repozitář
