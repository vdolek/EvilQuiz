---
paths:
  - 'src/**'
---

# Code

- Prefer clean, readable code to exhaustive correctness: no check of what the types already rule
  out, no `try`/`catch` that only rethrows.
- No function, hook or component for a single call site; a helper folds into its only consumer.
- No machinery before a caller needs it; a one-line comment marks what is deferred.
- Function components and hooks only.
- A lint or type finding is fixed in the code, never by relaxing a rule.
- One component per file, named as the file. A page is `<Name>Page.tsx` in `src/app/pages/`.
- Derive a value during render; an effect only synchronizes with something outside React.
- A dependency change is the owner's decision first.
