---
paths:
  - 'src/app/data/**'
---

# Data

All data lives in IndexedDB through the Dexie database in `src/app/data/db.ts`. Nothing leaves the
browser.

- A component never touches `db`. It reads through a hook in `src/app/data/` built on `useLiveQuery`
  and writes through a function there.
- A table has a TypeScript type per row and is declared on the database class.
- A schema change adds a new `version()` with its `upgrade()` where existing rows change; a
  released version is never edited or removed.
- A test of `src/app/data/` runs on `fake-indexeddb`, never on a mocked `db`.
- `localStorage` holds no data, only a per-device preference.
