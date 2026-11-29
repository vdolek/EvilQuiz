# Tests

- A test guards non-trivial logic (an algorithm, parsing, scoring, a schema upgrade), a data
  function or a fixed bug. One behaviour is tested on one layer.
- Never a test asserting markup, CSS classes, texts or layout for their own sake, a pass-through
  read or write, or what the compiler or a lint rule enforces.
- Every page has one smoke render test and a test of each logic it owns, observed through the
  rendered output with Testing Library queries by role and name.
- A test of `src/app/data/` runs on `fake-indexeddb`, never on a mocked `db`.
- Playwright covers what only the production build shows: the service worker, offline use, a
  flow across pages. It runs on the desktop and the mobile project.
