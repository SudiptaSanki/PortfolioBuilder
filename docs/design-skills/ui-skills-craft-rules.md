# UI Skills Engineering Craft Rules (`ui-skills.com`)

Distilled directly from `better-ui` (jakubkrehel), `transitions-ds` (Jakubantalik), `improve-animations` (emilkowalski), and `frontend-design` (anthropics) on 2026-12-24 — active on all builds right now.

---

## 1. Visual Surface & Icon Polish (`better-ui`)
- **Concentric border radii**: Where nested surfaces share even padding (`<= 24px`), `outerRadius = innerRadius + padding + borderWidth`. Past `24px` or asymmetric padding, keep distinct radius tokens.
- **Optical alignment**: Give buttons `2px` less padding on their icon side; nudge play triangles slightly toward their point.
- **Shadows for elevation, borders for structure**: Use layered transparent `box-shadow` for elevation. Keep borders for dividers, table cells, selected states, and form inputs (3:1 contrast). Add `border: 1px solid transparent` under shadow rings for forced-colors mode.
- **Pure monochrome image outlines**: Inset `1px` outline on content photos using `oklch(0 0 0 / 0.1)` (light) or `oklch(1 0 0 / 0.1)` (dark) — never tinted neutrals or accent colors. Skip transparent artwork/logos.
- **Hover only on hover-capable pointers**: Wrap hover-only styles in `@media (hover: hover)` so touch devices never latch `:hover` after tap. Add `-webkit-tap-highlight-color: transparent` on custom pressed states.
- **Contain scroll inside overlays**: Add `overscroll-behavior: contain` to every scrollable `<dialog>`, drawer, menu, and side panel.
- **Match icon stroke to text weight**: One icon library per surface (`lucide.dev`), `1.5px` stroke at weight 400 up to `2.5px` at weight 700, always `currentColor` (never hardcoded hex fills/strokes).

## 2. Motion & State Recipes (`transitions-ds` + `improve-animations`)
- **No `ease-in` on UI opens / no `scale(0)`**: Use crisp ease-out or spring curves; never start modals/popovers from `scale(0)`.
- **Origin-aware, exit faster than enter**: Dropdowns/popovers grow from trigger (`250ms` open, `150ms` close). Dialogs scale gently from center; sheets slide from their edge.
- **Instant focus rings**: `:focus-visible` ring appears immediately, never tweened.
- **Interruptible state changes**: Prefer `grid-template-rows` for accordions, FLIP for sorted lists, and gentle blur+opacity cross-fades for icon/text swaps (copy button, loading button with locked width).
- **Frequency-calibrated motion**: High-frequency actions (keyboard nav, tabs, list hover) stay ultra-snappy or instant; save theatrical choreography for one orchestrated moment per page.

## 3. Core Playbook Rules (`ui-skills.com`)
- `aspect-ratio` on every image/video/canvas container (Zero-CLS).
- `text-wrap: balance` on headings, `text-wrap: pretty` on body copy.
- `font-variant-numeric: tabular-nums` on every price, date, year, table, or counter.
- Minimum `44×44px` touch targets on every button, tab, icon link, and nav control.

## 4. Anti-Default Typography & Copy (`frontend-design`)
- Don't mechanically accent a single word inside every headline, spam `ALL-CAPS` eyebrows above every heading, or add `01 / 02 / 03` to non-sequential lists.
- Don't mechanically append `→` to every link/button or chain meta strings with middle dots (`A · B · C`) everywhere.
- Spend boldness in **one** memorable place; keep everything around it calm and disciplined.
