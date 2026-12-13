# Kurogane Forge

A four-page template for a three-smith Japanese ironwork and Damascus chef-knife studio in
Sanjō, Niigata. Static HTML, CSS and vanilla JavaScript with one vendored three.js r160 scene.
No build step, no package manager, no external requests.

Live: https://k74zs6.csb.app/ · Editor: https://codesandbox.io/s/k74zs6

## Pages

| File | What it does |
| --- | --- |
| `index.html` | A full-bleed 3D scroll-through forge: the camera flies a spline past suspended Damascus blades, an anvil with a lit coal brazier, a quench trough of oil, a live hearth, and a final mounted blade. Centred monolith title, a quench-oil depth gauge poured by scroll, heat-treat toasts at four points in the cycle, and a non-blocking Web Audio forge chime. |
| `blades.html` | The bench: 18 Damascus knives with form chips, dual-handle range sliders (length mm / HRC), halftone hover on every blade, a dialog that becomes a bottom sheet under 820 px, pagination, a real skeleton on first paint, and an empty state with reset. |
| `metallurgy.html` | A scrubbable thermal field on the blade (heat map with per-cell hover readouts), an ASCII cross-section of the folded billet with a fold stepper, a forged mask badge whose eyes follow the pointer, alloy notes in popovers plus term tooltips, and a keyboard-scrollable carousel of five quench finishes. |
| `commission.html` | A three-step commission form (blade, handle, contact) with a live summary and price estimate, switches for the octagonal bog-oak handle and the saya, an accordion care FAQ, and validation on blur and submit with a success panel. |

## Structure

```
index.html · blades.html · metallurgy.html · commission.html
sandbox.config.json            {"template":"static"}
assets/css/fonts.css           @font-face declarations
assets/css/base.css            tokens, header, drawer, footer, buttons, toasts, tooltip, popover
assets/css/pages.css           home world, chapters, gauge, bench, dialog
assets/css/metallurgy.css      lab, ASCII, mask, alloys, carousel
assets/css/commission.css      stepper, form, switches, summary, FAQ
assets/fonts/*.woff2           Switzer (4 weights), Commit Mono (2 weights)
assets/js/site.js              header, drawer, reveals, toasts, tooltips, Web Audio, year
assets/js/forge.js             the three.js scene, camera spline, particles, camera API
assets/js/index.js             scroll → camera, gauge, heat-treat log, sound prompt
assets/js/blade-art.js         the single SVG blade renderer used everywhere
assets/js/blades.js            filters, sliders, paging, dialog
assets/js/metallurgy.js        thermal field, ASCII folds, eyes, popovers, carousel
assets/js/commission.js        stepper, switches, summary, validation
assets/vendor/three.module.min.js   three.js r160 (MIT)
```

Serve the folder as static files — `python3 -m http.server` inside it is enough — or open
`index.html` directly. ES modules require a server.

## Design

60 % deep indigo forge `#0B0F1A` with indigo `#101725` panels, 30 % cool steel `#E2E8F0` as the
alternating band (the whole blades page and the home facts band), 10 % molten vermilion `#EF4444`
for primary actions and heat, arc cyan `#22D3EE` for secondary accents and instrument marks.
No warm cream, no beige, no terracotta.

Type is Switzer for everything that speaks, Commit Mono only where a number is an instrument
reading: temperatures, millimetres, HRC, layer counts, prices.

The 3D world is drawn from primitives, canvas textures and shaders generated in the page: the
blades are lofted from a cross-section with a procedural lamination texture, the anvil and trough
are composed meshes, the embers and steam are GPU point systems, and the environment map is a
painted equirectangular canvas used as `scene.environment`. Nothing is a photograph, nothing is a
stock illustration, and no external asset is fetched.

## Interaction and accessibility

- Scroll drives the camera through a nine-point Catmull-Rom spline with damped easing; the oil
  gauge, the four heat-treat toasts and the chime all read the same progress value.
- `prefers-reduced-motion`: the scene renders one still frame, reveals fail open, scroll-behavior
  is set to auto, and audio is still opt-in only.
- Sound starts muted; the prompt is non-blocking (bottom corner, dismissible, remembered in
  sessionStorage), and the header toggle works on all four pages.
- Drawer traps Tab, closes on Escape, on link click and on resize to desktop; body scroll locks.
- Bench filters are buttons with `aria-pressed`; the sliders are native range inputs with
  `aria-valuetext`; the grid announces its count politely; paging has `aria-current`.
- The blade detail dialog traps focus, restores it to the card that opened it, closes on Escape
  or a backdrop click, and turns into a bottom sheet on small screens.
- The fold stepper and stage buttons use `aria-pressed`; the thermal field canvas carries an
  updated `aria-label`; hover readouts are mirrored in a live region.
- Popovers set `transform-origin` to their trigger, close on Escape and on scroll-away.
- Commission validation runs on blur and submit, only re-checks while typing once a field has
  shown an error, and the submit button disables while "Sending…".
- Every interactive target is at least 40–44 px; focus rings are 2 px cyan.

## Verified

Headless Chromium, 1440×900, 390×844 and 844×390, all four pages: zero console errors, zero
horizontal overflow, both fonts loaded, every control exercised (drawer, sound, gauge, toasts,
chips, both range sliders, pagination, skeleton, empty state, dialog, stage buttons, scrub, folds,
eyes, popover, tooltip, carousel, stepper, switches, validation, success, accordion) and all
internal links return 200.
