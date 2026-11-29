---
paths:
  - 'src/**'
---

# UI

- Every screen is first-class on both desktop and mobile. A change to a screen is designed and
  checked in both.
- Mobile first: the unprefixed Tailwind classes are the phone layout, `md:` adds the desktop one.
  No other breakpoint, never branch layout in code by viewport.
- No horizontal scroll at 360 px. Touch targets at least 44 px (`min-h-11`).
- Fixed and sticky edges respect `env(safe-area-inset-*)`.
- A screen composes the shadcn/ui primitives in `src/components/ui/`. A missing one is added with
  the shadcn CLI; a generated primitive changes only to fix it.
- Colours, radii and fonts come from the theme variables in `src/index.css`; no literal colour.
  The theme follows the system light or dark mode.
- Icons come from `lucide-react`.
- A tooltip or hover never carries information alone.
