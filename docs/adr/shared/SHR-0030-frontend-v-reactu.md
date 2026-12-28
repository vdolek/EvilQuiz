# SHR-0030: Frontend v Reactu staví Vite, s React Compilerem, React Routerem a pnpm

> Společné ADR. Needituje se tady, mění se ve společném základu.

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-11-29
- **Oblast:** Architektura
- **Důvod:** odvozený
- **Platí pro:** `react`

## Kontext

Stack vybral vlastník. Důvody jednotlivých voleb zapsané nejsou, s výjimkou verze TypeScriptu.

## Rozhodnutí

- Sestavení dělá Vite. Rozhraní je React s React Compilerem; memoizuje kompilátor, ruční memoizaci
  (`useMemo`, `useCallback`, `memo`) zakazuje lint. Komponenty jsou jen funkční.
- TypeScript běží ve striktním režimu a drží se na verzi 6.0, dokud `typescript-eslint`
  nepodporuje TypeScript 7.
- Směruje React Router.
- Správce balíčků je pnpm ve verzi z `packageManager`, Node.js podle `.node-version`. Balíčky mají
  přesné verze.

## Zvažované alternativy

- TanStack Router: vlastník zvolil React Router. Důvod zapsaný není.
- TypeScript 7: odložen, protože ho `typescript-eslint` nepodporuje.
- Jiný sestavovací nástroj, framework nebo správce balíčků: nikde zapsané nejsou.

## Důsledky

- Povýšení TypeScriptu čeká na `typescript-eslint`. Dependabot ho navrhne jako samostatný pull
  request.
- Verzi pnpm z `packageManager` čtou CI, `Dockerfile` i hook pro AI. Verzi z `.node-version` čte CI;
  image má Node.js ve svém tagu, takže se verze mění na obou místech.
- Komponenty jsou [vlastní](SHR-0033-vlastni-komponenty.md) a knihovny přicházejí
  [z npm](SHR-0035-knihovny-prohlizece-z-npm.md).

## Zdroje

- [React Compiler](https://react.dev/learn/react-compiler)
- [Vite](https://vite.dev/guide/)
- [React Router](https://reactrouter.com/)
- Rozhodnutí vlastníka z 2026-11-29, mimo repozitář
