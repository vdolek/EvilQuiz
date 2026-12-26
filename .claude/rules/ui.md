---
paths:
  - 'src/**'
---

# UI

- Every screen is first-class on both desktop and mobile. A change to a screen is designed and
  checked in both.
- A screen is drawn on the design canvas in Claude first, in a desktop (1440 px) and a mobile
  (390 px) variant, and the owner approves the drawing before code. The canvas is binding on
  values; code follows it, never the other way round. A replaced board is titled `Nahrazeno – …`.
- No component or styling library. Components are our own `Eq` primitives in
  `src/app/components/eq/`; a screen composes them and adds no styles of its own. A primitive is added
  when a screen needs it. A library only positions floating elements (`@floating-ui/react`);
  modal and date stay native.
- Styles are CSS Modules, one beside each component. Every colour, font and size is a variable
  from `src/app/styles/tokens.css`; no literal value, no inline style.
- Mobile first: the base rules are the phone layout, `@media (min-width: 48rem)` adds the desktop
  one. No other breakpoint, never branch layout in code by viewport.
- No horizontal scroll at 360 px. A control takes the size the canvas draws; a control the canvas
  does not draw is at least `--eq-touch-target`.
- Fixed and sticky edges respect `env(safe-area-inset-*)`.
- Light theme only.
- Icons are our own set in `src/app/components/eq/EqIcon.tsx`, holding only the icons the app uses.
- A tooltip or hover never carries information alone.
