# ADR-0008: Stack tvoří Vite, React s React Compilerem, striktní TypeScript, React Router a pnpm

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Architektura
- **Důvod:** odvozený

## Kontext

Stack vybral vlastník při založení repozitáře. Důvody jednotlivých voleb zapsané nejsou, s výjimkou
verze TypeScriptu.

## Rozhodnutí

- Sestavení dělá Vite. Rozhraní je React s React Compilerem; memoizuje kompilátor, ruční memoizaci
  zakazuje lint ([ADR-0024](0024-lint-a-typy.md)). Komponenty jsou jen funkční.
- TypeScript běží ve striktním režimu a drží se na verzi 6.0, dokud `typescript-eslint`
  nepodporuje TypeScript 7.
- Směruje React Router; trasy jsou v `routes.ts`.
- Správce balíčků je pnpm ve verzi z `packageManager`, Node.js podle `src/.node-version`. Balíčky mají
  přesné verze ([ADR-0057](0057-presne-verze-balicku.md)).

## Zvažované alternativy

- TanStack Router: vlastník zvolil React Router. Důvod zapsaný není.
- TypeScript 7: odložen, protože ho `typescript-eslint` nepodporuje (PR #1).
- Jiný sestavovací nástroj, framework nebo správce balíčků: nikde zapsané nejsou.

## Důsledky

- Povýšení TypeScriptu čeká na `typescript-eslint`. Dependabot ho navrhne jako samostatný pull
  request ([ADR-0028](0028-zavislosti.md)).
- Verze Node.js a pnpm jsou každá na jednom místě; CI, Dockerfile i hook pro AI je čtou odtud.
- Kód nesmí ručně memoizovat (`useMemo`, `useCallback`, `memo`).

## Zdroje

- PR #1 (`8b8cdbc`)
- [src/package.json](../../src/package.json), [src/.node-version](../../src/.node-version)
- [src/tsconfig.base.json](../../src/tsconfig.base.json), [src/vite.config.ts](../../src/vite.config.ts)
- [src/app/shell/routes.ts](../../src/app/shell/routes.ts)
- [.claude/rules/code.md](../../.claude/rules/code.md)
- Rozhodnutí vlastníka z 2026-11-29, mimo repozitář
