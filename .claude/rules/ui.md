---
paths:
  - 'src/**'
---

# UI

- Every screen is first-class on both desktop and mobile.
- The design canvas (`screens.md`) is binding on values; code follows it, never the other way round.
  A replaced board is titled `Nahrazeno – …`.
- Components are our own `Eq` primitives in `src/app/components/eq/`; a screen composes them and adds
  no styles of its own. A primitive is added when a screen needs it. A library only does
  layout and positioning (`@floating-ui/react`); modal and date stay native.
- Styles are CSS Modules, one beside each component. The design tokens, fonts included, are in
  `src/app/styles/tokens.css`.
- Mobile first: the base rules are the phone layout, `@media (min-width: 48rem)` adds the desktop
  one.
- No horizontal scroll at 360 px. A control takes the size the canvas draws; a control the canvas
  does not draw is at least `--eq-touch-target`.
- Light theme only.
- Icons are our own set in `src/app/components/eq/EqIcon.tsx`.
