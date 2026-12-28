# Kurogane Studio — Curved 3D Ribbon Portfolio (React 18 + Vite 5)

A **pure black void**, a **receding perspective floor grid**, and an **infinite S-curved 3D ribbon of eight
featured works** that you drag, scroll or swipe through. Twenty-three clicks and nothing more: four tiny
corner entries, a crisp `#FFFFFF` project sheet with neighbour slivers and a rotating scroll ring, and two
central **dark-aperture** modals with a chromatic glass-ring transition.

Every photograph is real, licence-free Pexels photography pinned with `&fm=jpg`; every word, project and
studio detail is original. The only colour on screen comes from the project cards themselves — the void is
`#000000`, the chrome is `#FFFFFF`, everything else is a hairline.

> **Tagline:** A black void, a grid that never moves, and eighteen works that do.
> **Reference feeling:** the spatial, cursor-led portfolio rhythm of studio sites like Jesper Landberg —
> re-imagined from scratch as an original brand, layout, codebase and copy set.

| | |
|---|---|
| **Live preview** | **https://nm4rl6.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/nm4rl6 |
| **Sandbox ID** | `nm4rl6` (create-only static sandbox; 4 files, 368,826 chars — fonts are WOFF2 data URIs inside the CSS, photos are remote Pexels URLs, rings are an inline SVG data URI) |
| **Stack** | React 18.3.1 · React DOM 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7 · plain CSS (4 stylesheets, one bundled file) · zero runtime dependencies beyond React |
| **Routes** | Single canvas — `FEATURED` (3D ribbon) ⇄ `FULL` (18-work index), plus project sheet, PROFILE and CONTACT modals |
| **Source folder** | `templates/kurogane-ribbon-react/` |
| **Build** | `npm install && npm run build` → `dist/` (deployed as `{"template":"static"}` through the CodeSandbox Define API — see `kurogane-verify/deploy.py`) |
| **Verification harness** | `kurogane-verify/` — `verify.mjs` (staged Playwright suite), `verify-modals.mjs`, `livecheck-ribbon.mjs`, `livecheck-ui.mjs`, `liveshot.mjs`, `liveshot-sheet.mjs`, `deploy.py`, `serve.mjs`, `runv.sh` |
| **Verification** | **375 / 375 automated checks passed, 0 failed** across `1440×900` (desktop 76 + reduced 87), `390×844` (80), `844×390` (85) and the live `csb.app` build (47) — 0 application console/page errors, 0 px horizontal overflow everywhere |
| **Screenshots** | `downloads/kurogane-ribbon-react-live.png` (1440×900, live home from `nm4rl6`) · `downloads/kurogane-ribbon-react-sheet.png` (1440×900, live white project sheet from `nm4rl6`) |
| **Archive** | No `.zip` produced for this build (per brief) |

---

## 1 · What was built

**Kurogane Studio** (黒鉄, “black iron”) is a fictional independent design studio working where architecture,
image and identity meet — founded Kyoto 2016, 24 international awards, 11 countries exhibited, with a second
room in Lisbon. The portfolio carries **18 works**: 8 featured on the 3D ribbon and all 18 on the full index.

The build follows the **lean rule**: no info-heavy sections, no 12-card grids, no calculators, no FAQ
accordions, no walls of text. The whole site is one spatial canvas with five layers:

| Layer | What it is | File |
|---|---|---|
| **Void** | `#000000` with a barely-there centre lift (`#0a0a0b → #000`) and 5 % film grain | `styles/base.css` (`.void`) |
| **Floor grid** | Fixed `position: fixed` receding perspective plane (`perspective: 620px`, `rotateX(76.5deg)`, 90 px repeating white hairlines, masked to the horizon) + a soft horizon line + eight blurred card reflections that sit beneath the grid | `components/Ribbon.jsx` + `styles/ribbon.css` |
| **3D ribbon** | Eight rounded cards on a genuine CSS 3D S-curve (`perspective: 1500px`, `preserve-3d`, per-card `translate3d` + `rotateY`) with momentum physics, cursor bulge and plane tilt | `components/Ribbon.jsx` |
| **White sheet** | Full-height `#FFFFFF` project sheet that clip-path expands from the clicked card; sticky left column, four stacked full-bleed photos on the right, neighbour slivers, rotating scroll-progress ring | `components/ProjectSheet.jsx` |
| **FULL index** | Centred 18-row typographic index with a cursor-tracking floating preview thumbnail | `components/FullIndex.jsx` |
| **Aperture modals** | PROFILE and CONTACT open as a frosted-black central panel inside three chromatic SVG rings that iris outward | `components/ApertureModal.jsx`, `ProfileModal.jsx`, `ContactModal.jsx` |

Four tiny corner entries (all caps, Inter 600 11 px, letter-spacing .17em; KUROGANE in Space Grotesk 700
13 px tracking .24em) stay fixed above everything except the sheet and modals:

- **Top-left `KUROGANE`** — resets the view: closes sheet/modal, returns to FEATURED, and animates the ribbon back to `01`.
- **Top-right `PROFILE`** — aperture modal 01: two-sentence bio, **24** international awards, 11 countries, 2016, and four links.
- **Bottom-left `FEATURED / FULL`** — two-state toggle; the inactive word sits at 36 % opacity.
- **Bottom-right `CONTACT`** — aperture modal 02: 3-field inquiry form with validation and success state.

A tiny mono counter (`01 / 08`) sits at top-centre, and `DRAG · SCROLL · ← →` at bottom-centre on desktop.

---

## 2 · Design system

### Palette — colour only in the photographs

| Token | Value | Role |
|---|---|---|
| `--bg` / body | `#000000` | The void, floor, page — 100 % of chrome | 
| `--fg` | `#FFFFFF` | Corner nav, card titles, arrow buttons |
| `--ink` | `#0A0A0A` | Ink on the white sheet |
| void lift | `radial-gradient(120% 86% at 50% 42%, #0a0a0b, #040404 44%, #000 74%)` | Barely-there depth |
| hairlines | `rgba(255,255,255,.10–.26)` on black · `rgba(0,0,0,.08–.20)` on white | Grid lines, meta rows, index dividers |
| chromatic accent | `#FF3D81 → #FFB347 → #5CF2C8 → #4D7CFF → #B16BFF` | Aperture rings + gradient `em` words only |

No warm cream, no terracotta, no tinted background panels. Card images supply every hue on the screen.

### Typography — self-hosted WOFF2, zero CDN

`src/fonts.css` (151,554 bytes) holds four `@font-face` rules, each a **WOFF2 data URI** (latin subset):
no Google Fonts request, no third-party font call, works offline and inside the static CodeSandbox build.

| Family | File | Byte size | Licence | Role |
|---|---|---|---|---|
| **Space Grotesk** | variable 400–700 | 22,288 B | SIL OFL 1.1 | KUROGANE wordmark, card titles, sheet titles, index titles, modal headings, stats |
| **Inter** | variable 400–600 | 48,368 B | SIL OFL 1.1 | Corner nav, body, buttons, form fields |
| **Commit Mono** | 400 · 700 | 21,284 B · 21,024 B | SIL OFL 1.1 | Counter, kickers, captions, meta labels, ring numeral, sliver labels |

### Tokens

```
--font-display: 'Space Grotesk'; --font-body: 'Inter'; --font-mono: 'Commit Mono';
--pad-x: 30px (22 ≤900 · 18 ≤700 · 20 short-landscape); --pad-y: 26px (20 · 18 · 13);
--cw: 352px (300 · 236 · 276); --ch: 440px (384 · 316 · 298);
--ease: cubic-bezier(.22,.78,.2,1); --ease-io: cubic-bezier(.76,0,.24,1);
card radius 22px (20 ≤900 · 18 ≤700/landscape) · sheet panels 26px (22 ≤600) · pills for buttons/counters.
```

---

## 3 · Architecture & file tree

```
templates/kurogane-ribbon-react/
├── README.md                    ← this file (deep analytic, typo-tolerant)
├── index.html                   ← meta/OG/theme-color #000000, inline SVG K favicon, #root
├── package.json / package-lock.json
├── vite.config.js               ← base './', react plugin, cssCodeSplit:false, assetsInlineLimit:0
├── sandbox.config.json          ← {"template":"static"}
├── dist/                        ← vite build: index.html + assets/index-*.js + assets/style-*.css
└── src/
    ├── main.jsx                 ← StrictMode root; imports fonts.css + 4 stylesheets
    ├── fonts.css                ← Space Grotesk / Inter / Commit Mono (WOFF2 data URIs)
    ├── App.jsx                  ← state machine: mode (featured|full), ribbon index, active sheet, modal;
    │                              global keyboard (← → / Escape), reset, focus hand-back
    ├── data/
    │   └── projects.js          ← photo(id, w) &fm=jpg helper; STUDIO; PROJECTS (18 works × 4 photos);
    │                              FEATURED (first 8); pad2 helper
    ├── hooks/
    │   └── useReducedMotion.js  ← live matchMedia('(prefers-reduced-motion: reduce)') listener
    ├── components/
    │   ├── Ribbon.jsx           ← floor grid + reflections + 3D S-ribbon + physics/rAF loop + apiRef
    │   ├── FullIndex.jsx        ← 18-row index + floating cursor preview (hover devices)
    │   ├── ProjectSheet.jsx     ← white sheet: WAAPI clip expand, sticky column, slivers, ring, mobile nav
    │   ├── ApertureModal.jsx    ← shared dark-aperture shell: rings, focus trap, Escape, backdrop, restore
    │   ├── ProfileModal.jsx     ← bio, 24 awards, stats, links, handoff buttons
    │   └── ContactModal.jsx     ← controlled form, validation, aria-live status, success state
    └── styles/
        ├── base.css             ← tokens, reset, void+grain, corner nav, counter, breakpoints, reduced-motion
        ├── ribbon.css           ← floor grid, reflections, 3D stage/cards, hover states, hint
        ├── index-sheet.css      ← FULL index + preview, sheet, slivers, progress ring, fades
        └── modal.css            ← aperture veil, chromatic ring plate, iris, glass panel, forms, stats
```

State is tiny and local: `App` owns `mode`, `idx` (ribbon centre), `active` (`{index, rect, source}` for the
sheet), and `modal` (`'profile' | 'contact'`). `Ribbon` exposes an imperative `apiRef` (`go`, `reset`,
`snapTo`, `current`, `getPos`) and drives **all 60 fps motion through refs and direct style writes** — React
never re-renders during drag, wheel or hover physics. Only the top counter re-renders when the centred card
changes.

---

## 4 · The 3D ribbon — mechanics

Every card `i ∈ [0,7]` sits at `(x, y, z, rotateY)` around a continuous float `pos` (in card units). The
loop is unbounded; each card wraps its offset into `[-4, 4)`.

| Quantity | Formula | desktop 1440×900 | short landscape | mobile ≤700 |
|---|---|---|---|---|
| **offset** | `d = (((i − pos + 4) mod 8) + 8) mod 8 − 4` | — | — | — |
| **X** | `d · spacing` | 408 px (`min(408, 29.5vw)`) | 318 px | `min(256, 66vw)` = 256 px |
| **Y (S-curve)** | `sin(1.05 · d) · yAmp` | 54 px | 24 px | 18 px |
| **Z (depth)** | `−(|d| · zStep + d² · zSq)` | 232 · 46 | 150 · 22 | 118 · 26 |
| **facing** | `rotateY(−d · 13°)` | 13° | 13° | 11° |
| **opacity** | `clamp(1 − max(0, |d| − 1.7) · 0.6, 0, 1)` | 0.82 at d=±2 | same | same |
| **visible cutoff** | `|d| > maxVis` → `visibility:hidden` | 2.55 | 2.55 | 2.02 |
| **dim veil** | `--dim = min(.34, max(0, (|d| − .35) · .15))`, cleared on `:hover` | — | — | — |

Stage: `.stage { perspective: 1500px; perspective-origin: 50% 44% }` (mobile 1100 px / 50 % 43 %),
`.ribbon { transform-style: preserve-3d }`, cards centred at `left/top 50% / 47%` (46 % mobile) with
`translate3d(x, y, z) rotateY(ry)` written each frame. Card `zIndex = 100 − round(|d|·10)`.

**Continuous loop:** `pos` has no bounds — index = `((round(pos) mod 8) + 8) mod 8`; when a card crosses
`d = ±4` it is hidden (`visibility:hidden`) and re-enters from the far side without a visible jump.

### Physics & input

| Input | Behaviour |
|---|---|
| **Pointer move** | Smooth pointer `(px, py) → (spx, spy)` with damping `1 − e^(−7.5·dt)`; tilts the whole ribbon plane `rotateX((spy·2−1)·−3.2°)` / `rotateY((spx·2−1)·4.2°)` via CSS custom properties `--tilt-x/y` on `.ribbon` (also mirrored to `data-tilt-x/y` for tests) |
| **Cursor bulge** | For each card, screen-space distance from pointer to card centre → `bulge = e^(−dist²/σ²) · 42px` (σ 250 px; mobile 11 px / σ 130 px). `translateZ(+bulge)` pulls the card towards the viewer while `translateY(−bulge·0.26)` lifts its bottom edge; nearby cards catch a smaller share — reads as a soft magnetic bulge under the cursor |
| **Drag (pointer)** | `pointerdown` stores `startPos`; move → `pos = startPos − dx / (spacing · 0.94)`, so 1 px of hand = 1 px of ribbon. Velocity is EMA-smoothed `vel = .55·vel + .45·inst`; on release inertia keeps flowing and decays with friction `vel *= e^(−3.1·dt)`, capped ±11 cards/s. Drags > 6 px suppress the click (`suppressClickUntil = now + 180ms`); cursor switches `grab → grabbing` |
| **Wheel / trackpad** | Non-passive `wheel` listener; `delta = |Δy| ≥ |Δx| ? Δy : Δx`; `amount = clamp(raw · .0026, ±2.4)`; immediate `pos += .5·amount` plus impulse `vel += 8.5·amount` (cap ±10) → smooth momentum settle. Locked while a sheet or modal is open so the sheet scrolls normally |
| **Keyboard** | Global `←` / `→` step the ribbon by one card with a 520 ms ease-out-cubic tween; blocked while sheet/modal open. Inside the sheet `←` / `→` change project; `Escape` closes |
| **`apiRef.reset()`** | Tweens to the nearest multiple of 8 (≈ 480–950 ms) — used by KUROGANE |
| **`apiRef.snapTo(i)`** | Instant nearest-wrap placement — used when closing a sheet so the ribbon matches the project you last read |

### Hover states (verified in Playwright)

Hovering any card (the hit button covers the whole card):

- arrow button: `translate3d(4px, −4px, 0) scale(1.16)`, inverts from white/black to black/white ring
  (`box-shadow 0 0 0 1px rgba(255,255,255,.68)`);
- image: `scale(1.06)` over 1.15 s with a slight saturation lift; the per-card dim veil drops to `0`;
- **floor reflection**: `refl[i].classList.add('is-hot')` → opacity `.92`, `blur(11px) saturate(1.95) brightness(1.38)`;
  other reflections stay at `0.33·max(0, 1 − |d|/2.45)`. Moving away clears it.

### Floor grid & reflections

`.floor` is a fixed band (`64vh`, `58vh` mobile, `68vh` short landscape) with `perspective: 620px;
perspective-origin: 50% 0%`. Inside:

1. `.floor__refl` — eight blurred pills (`mix-blend-mode: screen`, `blur(18px) saturate(1.5) brightness(.82)`,
   122 px tall, masked to an ellipse) aligned to each card's X by the same rAF loop. They only show through
   the grid lines beneath the cards — the grid plane is painted above them.
2. `.floor__plane` — `rotateX(76.5deg)` plane, `transform-origin: 50% 0`, two `repeating-linear-gradient`
   line sets every 90 px (white 20 % / 17 %), masked from the horizon down, `opacity .86`.
3. `.floor__horizon` — a single 1 px hairline gradient at the vanishing line.
4. `.floor__fade` — top/bottom/radial black fades so the plane emerges from the void.

Because the grid is fixed and never transforms with `pos`, the cards glide above a stationary floor.

### Reduced motion on the ribbon

`prefers-reduced-motion: reduce` (JS hook + `data-reduced` on `<html>` and `.app`) disables pointer tilt,
cursor bulge, tweening and inertia: mouse/touch drag and wheel update `pos` directly, releasing the pointer
stops the ribbon instantly, hover does not scale arrow/image (colour/reflection state still marks the card).
`prefers-reduced-motion` alone also collapses every CSS animation/transition to `0.001ms`.

---

## 5 · The white project sheet

Clicking a card (or an index row) sets `active = { index, rect }` and mounts `ProjectSheet`.

- **Expansion** — `useLayoutEffect` builds `inset(top right bottom left round 22px)` from the clicked
  element's `getBoundingClientRect()` and runs a Web Animations API `el.animate([…, {clipPath:'inset(0 0 0 0 round 0)'}],
  { duration: 660, easing: 'cubic-bezier(.76,0,.24,1)' })` on the white `.sheet`. Under reduced motion the
  WAAPI call is skipped and the sheet appears instantly. Neighbour slides play a 320 ms opacity fade instead.
- **Layout (≥ 900 px)** — `.sheet` is the scroll container (`overflow-y:auto`, white `#FFFFFF`, ink `#0A0A0A`).
  Sticky top bar 62 px (KUROGANE button · `01 / 18` mono counter · `CLOSE ×` pill that rotates the × on hover).
  `.sheet-grid` = `minmax(380px, 41%) 1fr`:
  - **Left (sticky, `top: 62px`, full viewport height, centred)** — mono kicker `SELECTED WORK — 01`, title
    (Space Grotesk 500, `clamp(46px, 5.4vw, 84px)`, line-height .9, tracking −.048em, balanced), one-sentence
    brief, 2×2 `<dl>` meta (YEAR · DISCIPLINE · PLACE · TAGS) with hairlines, and an underlined
    `START A PROJECT ↗` **external arrow** (`mailto:studio@kurogane.studio?subject=Project enquiry — …`).
  - **Right (scrolls)** — four stacked full-bleed Pexels photographs in alternating aspect ratios
    (5/4 · 4/3 · 5/4 · 4/3), each with a numbered mono caption (`01 EXTERIOR — NORTH FACADE`), on a `#f3f3f0`
    ground; ends with `NEXT — 02 / Chromatic Bloom` + black pill `VIEW NEXT WORK →`.
- **Neighbour slivers** — fixed 44 px strips on the left/right edges (grow to 56 px on hover), each showing
  the neighbouring project's cover photograph under a dark gradient, with the project number, vertical
  title and arrow (`writing-mode: vertical-rl`; left label rotated 180°). Clicking slides to the previous or
  next project (wraps 01 ↔ 18); `aria-label` names the neighbour. On ≤ 900 px they slim to 24 px, hide the
  title, and in-flow `← previous · next →` pills appear under the left block.
- **Rotating scroll progress ring** — fixed bottom-left (`left: 62px; bottom: 24px`; mobile `34px/18px`), a
  46 px frosted-white disc with an SVG ring: track circle `r=19` (`stroke rgba(0,0,0,.14)`) and an arc circle
  with `stroke-dasharray = 2πr ≈ 119.38`. On every scroll frame: `progress = scrollTop / (scrollHeight − clientHeight)`;
  `--off = 119.38 · (1 − progress)` (arc length), `--spin = progress · 300°` (the arc rotates around the ring
  like a dial), `data-progress` written for tests, and `.is-scrolling` pulses the disc for 520 ms after
  scroll stops. The project number sits at the ring's centre.
- **Keyboard & focus** — `Escape`, `←`, `→`; focus moves to `CLOSE` on open and is restored to the card/row
  that opened the sheet on close. Scroll resets to top on every neighbour slide.
- **Closing** — sets `active = null`; if the closed project is featured (01–08) the ribbon snaps to that
  project's index so the card you read is the card in front.

---

## 6 · FULL index & cursor-tracked preview

`FULL` swaps the ribbon for `.full` — a scrollable black canvas with a 1060 px centred column:

- Header (`INDEX — 18 WORKS` / `2023 — 2026`), then **18 row buttons** — mono number, Space Grotesk title
  `clamp(24px, 3vw, 42px)`, mono discipline, year, and a 32 px arrow circle.
- The list fades in with a single `fullIn` on the container (rows carry no per-row animation, keeping 18 text rows cheap on low-end renderers). On hover/focus: the hovered title slides **12 px right**, its
  arrow circle inverts white, and every other row dims to **opacity .30** via
  `:has(.frow:hover) .frow:not(:hover)`.
- **Floating preview** — a 264×336 rounded card (`position: fixed`) that appears on row hover/focus with
  `opacity 0 → 1` (320 ms) and an image `scale(1.1 → 1)` settle. Its `translate3d(x, y)` is rewritten on
  every `pointermove`: `x = cursorX + 30` (flips to `cursorX − 294` near the right edge), `y = cursorY − 175`
  clamped to the viewport, with a ±2.2° tilt toward the cursor side. Caption pill reads `03 REDLINE 01`.
  On ≤ 820 px (or touch devices without hover) the preview is hidden; tapping a row opens its sheet directly.
- Clicking a row opens the white sheet with the same clip-path expansion (the row rectangle is the origin).
- Soft top/bottom black fades let rows dissolve under the corner bars; `KUROGANE` from FULL returns to
  FEATURED at `01 / 08`.

---

## 7 · Dark-aperture modals (PROFILE · CONTACT)

Both modals share `ApertureModal`:

- **Veil** — full-screen `rgba(0,0,0,.58 → .92)` radial darken + `backdrop-filter: blur(9px) saturate(.9)`,
  fading in over 0.5 s (`veilIn`). Clicking the veil closes.
- **Chromatic glass rings** — `.aperture-rings` is a centred 800 px plate drawn as **one inline SVG data URI**
  (three thin circles stroked with pink→amber→mint→blue→violet linear gradients). On open the whole plate irises:
  `ringOpen` 0.95 s from `scale(.42) rotate(−55°)` + `opacity 0` to `scale(1) rotate(0)` + `opacity 1`.
  Inside it a radial-gradient **iris** disc scales in (`irisIn` 0.9 s) and a thin white **glass rim**
  sweeps in (`glassSweep` 1.15 s). The rings peek out above, below and beside the panel.
- **Panel** — 720 px max, rounded 26 px (22 px ≤ 600), frosted black gradient
  `rgba(30,30,34,.86) → rgba(4,4,5,.97)` with `backdrop-filter: blur(14px) saturate(1.2)`, 1 px white/16
  border, layered shadow, a screen-blended **sheen** (white streak + pink top glow + blue bottom glow), and
  `apertureIn` entry (opacity + `translate: 0 22px → 0`, 0.62 s).
- **Behaviour** — focus moves to the close button (fixed rotate-on-hover ×), Tab/Shift+Tab are trapped
  inside the panel, `Escape` closes, focus returns to the trigger, body never scrolls behind.

### PROFILE — `PROFILE — APERTURE 01`

- Title `Kurogane Studio` (second word in the chromatic gradient text), **two-sentence bio**:
  *“Kurogane is an independent design studio working where architecture, image and identity meet. Since 2016
  we have made spatial, editorial and digital work for clients who care how a thing feels in the hand and on
  the screen.”*
- Stats strip: **24** International awards · **11** Countries exhibited · **2016** Founded in Kyoto.
- Links: INSTAGRAM ↗ · BEHANCE ↗ · LINKEDIN ↗ (generic platform homepages, new tab) · EMAIL ↗ (mailto).
- Actions: `VIEW FULL INDEX` (closes and switches to FULL) · `START A PROJECT` (hands off to CONTACT).

### CONTACT — `CONTACT — APERTURE 02`

- Title `Start a conversation`; line “Tell us what you are making. Every inquiry reaches a person, not a queue.”
- Fields: **NAME**, **EMAIL**, **PROJECT / MESSAGE** (textarea) + white pill `SEND INQUIRY ↗`.
- Validation (`noValidate`, on submit + live re-validation as errors are fixed):

| Field | Rule | Message |
|---|---|---|
| name | required, ≥ 2 chars | `Please tell us your name.` / `A name needs at least 2 characters.` |
| email | required, `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | `An email address is required.` / `Enter a valid email, like name@studio.com.` |
| message | required, ≥ 10 chars | `Tell us a little about the project.` / `A few more words, please (at least 10 characters).` |

- Errors: red field ring + 10 px mono message (`role="alert"`, `aria-invalid`, `aria-describedby`), focus
  jumps to the first invalid field, and an `aria-live` status announces `Please check N fields.`.
- Success: form is replaced by the gradient check mark, `Inquiry received.`, “Thank you, {firstName}. We read
  everything ourselves and reply within two working days — usually sooner.” and `SEND ANOTHER` (resets to a
  blank form). There is no network call — the demo never sends anything anywhere.

---

## 8 · Responsive behaviour

| Range | Ribbon | Sheet | Full index | Modals |
|---|---|---|---|---|
| **≥ 1440 × 900** reference | cards 352×440, 5 visible, hint shown | 41 / 59 two-column, sticky left, 44 px slivers | 1060 px column, preview on hover | 720 px panel, rings 780 px |
| **≤ 900 px** | cards 300×384 | single column; slivers 24 px; in-flow prev/next pills | tighter rows | — |
| **≤ 820 px** | — | — | hover preview hidden | — |
| **≤ 700 px (390 × 844)** | cards 236×316, perspective 1100, spacing 256, hint hidden, 3 cards in view (swipeable) | stacked; title `clamp(42px, 11vw, 64px)`; 34 px text gutters clear of slivers; 24 px slivers; 40 px ring at 34 / 18 px | 3-column rows (no + year hidden? discipline/year hidden), 18 rows scroll | panel padding 22 px, stats 28 px, max-height `100dvh − 32px` |
| **≤ 600 px** | — | — | — | panel radius 22 px, tighter type |
| **short landscape (≤ 520 px height, 844 × 390)** | cards 276×298, spacing 318, hint hidden | single column with compact 46 px top bar, title `clamp(36px, 8vh, 52px)` | rows scroll | panel padding 22/30, max-height `100vh − 24px` |

All four viewports were verified at **0 px horizontal overflow** on the home canvas, inside the sheet, and
inside the full index.

---

## 9 · Content model — 18 projects, 72 photographs

Every project has `no`, `slug`, `title`, `discipline`, `year`, `place`, `featured`, a one-sentence `brief`,
three `tags`, and a `gallery` of four `{ id, alt, cap }` Pexels photos (the first is the cover).
All 72 URLs were requested with `&fm=jpg` and verified **HTTP 200 / image/jpeg** (71 of 72 ≥ 15 KB; one
minimal studio chair shot is 8.7 KB at w=600) and loaded in Chromium (`naturalWidth > 0`).

| # | Slug | Title | Discipline | Year | Place | Ribbon | Pexels IDs (cover · gallery 2–4) |
|---|---|---|---|---|---|---|---|
| 01 | `obsidian-house` | Obsidian House | Architecture | 2025 | Mexico City | ★ | 21415155 · 4328661 · 17330516 · 32863065 |
| 02 | `chromatic-bloom` | Chromatic Bloom | Fashion | 2025 | Lagos | ★ | 38130821 · 38130815 · 31651941 · 34695305 |
| 03 | `redline-01` | Redline 01 | Automotive | 2024 | Modena | ★ | 11205815 · 24589327 · 9661417 · 37277133 |
| 04 | `vessel-no-9` | Vessel No. 9 | Objects | 2025 | Kanazawa | ★ | 31197303 · 220987 · 4258560 · 10705509 |
| 05 | `night-market-radio` | Night Market Radio | Motion | 2024 | Tokyo | ★ | 36835756 · 30970419 · 3048516 · 38212557 |
| 06 | `tidewater-pavilion` | Tidewater Pavilion | Architecture | 2023 | Jeju | ★ | 29867241 · 37727310 · 20196001 · 8807023 |
| 07 | `paper-moon-records` | Paper Moon Records | Brand | 2024 | Lisbon | ★ | 7605678 · 7605675 · 38666684 · 40909453 |
| 08 | `casa-lumen` | Casa Lumen | Interiors | 2025 | Puglia | ★ | 31594912 · 8571666 · 32734920 · 6044705 |
| 09 | `aeriform-chair` | Aeriform Chair | Objects | 2024 | Copenhagen | — | 16531702 · 14391918 · 7602918 · 36123562 |
| 10 | `salt-and-cedar` | Salt & Cedar | Hospitality | 2023 | Kyoto | — | 20104485 · 15626998 · 8894884 · 37307284 |
| 11 | `mono-no-4` | Mono No. 4 | Brand | 2025 | Seoul | — | 34063100 · 3091203 · 3964837 · 3964649 |
| 12 | `glasshouse-sessions` | Glasshouse Sessions | Film | 2024 | Rotterdam | — | 38485789 · 13884872 · 13230724 · 28288046 |
| 13 | `atelier-kaze` | Atelier Kaze | Fashion | 2023 | Antwerp | — | 3965556 · 8516199 · 36731191 · 8030149 |
| 14 | `blackwater-bathhouse` | Blackwater Bathhouse | Interiors | 2024 | Helsinki | — | 6667423 · 35355284 · 15528970 · 7598373 |
| 15 | `drift-study` | Drift Study | Motion | 2025 | Online | — | 39368428 · 30506569 · 19579937 · 30669135 |
| 16 | `the-iron-garden` | The Iron Garden | Architecture | 2023 | Osaka | — | 2225322 · 31486503 · 31786212 · 20637213 |
| 17 | `cobalt-apartments` | Cobalt Apartments | Architecture | 2024 | Madrid | — | 15053773 · 31693076 · 36537092 · 35399994 |
| 18 | `scent-object-02` | Scent Object 02 | Objects | 2025 | Grasse | — | 35237609 · 30981935 · 36779952 · 30990131 |

Image URL pattern: `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w={w}&fm=jpg`
(cover renders at w=1100 on the ribbon, first sheet photo at w=1600, remaining sheet photos at w=1300, hover
preview at w=800, reflections at w=500).

---

## 10 · Verification

Harness lives in `kurogane-verify/`; the local static server (`serve.mjs`, port 4398) serves `dist/`.

```sh
# local staged suites (VIEW = desktop | mobile | landscape | reduced; STAGE = ribbon | sheet | full | modals | all)
VIEW=desktop STAGE=ribbon ./runv.sh verify.mjs
VIEW=desktop STAGE=sheet  ./runv.sh verify.mjs
VIEW=desktop STAGE=full   ./runv.sh verify.mjs
VIEW=mobile  STAGE=all    ./runv.sh verify.mjs          # or per stage
VIEW=desktop ./runv.sh verify-modals.mjs                # desktop modals, normal motion
# live: part 1 normal motion for the ribbon physics, part 2 reduced motion for the heavy UI frames
URL=https://nm4rl6.csb.app/ ./runv.sh livecheck-ribbon.mjs
URL=https://nm4rl6.csb.app/ ./runv.sh livecheck-ui.mjs
URL=https://nm4rl6.csb.app/ ./runv.sh liveshot.mjs; URL=https://nm4rl6.csb.app/ ./runv.sh liveshot-sheet.mjs
```

| Suite | Checks | Result |
|---|---|---|
| `verify-desktop-ribbon.json` (1440×900) | 38 | **38 / 38** |
| `verify-desktop-sheet.json` (1440×900) | 25 | **25 / 25** |
| `verify-desktop-full.json` (1440×900) | 13 | **13 / 13** |
| *desktop normal-motion aperture modals* | — | see environment note: identical modal verified normal-motion at 390×844 (**22 / 22**) & 844×390 (**22 / 22**), reduced at 1440×900 (**20 / 20**), live UI suite (**29 / 29** incl. modals) |
| `verify-mobile-ribbon.json` (390×844) | 26 | **26 / 26** |
| `verify-mobile-sheet.json` (390×844) | 23 | **23 / 23** |
| `verify-mobile-full.json` (390×844) | 9 | **9 / 9** |
| `verify-mobile-modals.json` (390×844) | 22 | **22 / 22** |
| `verify-landscape-ribbon.json` (844×390) | 27 | **27 / 27** |
| `verify-landscape-sheet.json` (844×390) | 23 | **23 / 23** |
| `verify-landscape-full.json` (844×390) | 13 | **13 / 13** |
| `verify-landscape-modals.json` (844×390) | 22 | **22 / 22** |
| `verify-reduced-*.json` (1440×900 reduced motion) | 87 (ribbon 29 · sheet 25 · full 13 · modals 20) | **87 / 87** |
| `verify-live-ribbon.json` + `verify-live-ui.json` (https://nm4rl6.csb.app/) | 47 (ribbon 18 · UI + modals 29) | **47 / 47** |

What the suites assert, among others:

- **Home / ribbon** — pure `#000` body, 0 px overflow, 8/8 ribbon images, 3 self-hosted font families active,
  no CDN font links, centre card at `translate3d(0,0,0) rotateY(0)`, neighbours receding in Z and rotating
  inward, opposite S-curve bend, `perspective` + `preserve-3d`, floor plane fixed with repeating-gradient
  lines and perspective, reflection pills alive, counter `01/08`, corner boxes in the four corners.
- **Cursor physics** — pointer tilt sign/magnitude, hovered-card Z bulge > 12 px (≈ 42 px on desktop) larger
  than its neighbours, flip of tilt when the cursor crosses the screen.
- **Hover** — arrow matrix `scale 1.16` + translate (4, −4), white→black-ring inversion, image zoom
  `1.057`, dim veil removed, `refl-1.is-hot` opacity .92 + `saturate(1.95)`, clears on leave.
- **Momentum** — wheel moves the ribbon and continues after the event (mid vs settle), drag follows 1:1 and
  keeps inertia, counters follow, reset returns `01/08`, arrow keys step ±1.
- **Sheet** — white `rgb(255,255,255)` ground, title/brief/meta/mailto, 4/4 photos ≥ 1200 px, `01 / 18`,
  WAAPI clip-path expansion (`inset(…)` → `inset(0)`, 660 ms), sticky column pinned at `top: 62px`, ring
  progress + `--off` + `--spin` + `.is-scrolling`, stable after settle, sliver labels, next/prev/arrow
  navigation, scroll reset to top, close, Escape, ribbon snap, reduced-motion skip.
- **FULL** — 18 rows, pressed toggle state, 0 px overflow, preview `.is-on` with loaded image at translate3d,
  caption `03 REDLINE 01`, cursor tracking, other rows at opacity 0.3, arrow invert, fade-out on leave, row →
  sheet (`Mono No. 4`, `11 / 18`, 4 images), close back to FULL, KUROGANE → FEATURED `01/08`.
- **Aperture modals** — `ringOpen · irisIn · glassSweep · apertureIn · veilIn` all present, SVG data-URI ring
  plate, panel frosted glass, focus lands on close, focus trap over 9 Tabs, Escape closes, focus restore,
  backdrop click closes, two-sentence bio, `24` awards, 4 links, panel fits viewport; contact 3 empty errors
  + `Please check 3 fields.` + focus to name, email/message rules, success `Thank you, Muse.`, `SEND ANOTHER`
  resets, Close dismisses, Profile → Contact handoff, zero app console/page errors.
- **Reduced motion** — `data-reduced="1"`, zero tilt/bulge, no image/arrow scale, drag moves but no inertia,
  wheel/arrow keys step, instant reset, zero WAAPI calls on sheet open, ring progress still tracks scroll,
  modal animation durations `< 0.001s`.

**Environment note:** the shared 4 GB headless-shell container intermittently failed to spawn renderer threads
(`pthread_create: Resource temporarily unavailable`) or aborted heavy 1440×900 software-composited animation
frames while other parallel builds were running; the harness retry wrapper (`runv.sh`) and per-stage runs
(`STAGE=…`) were used to get clean passes. The desktop **normal-motion** aperture-modal case in `verify-modals.mjs`
(1440×900 with the full-screen blur veil + animated chromatic rings under SwiftShader) kept aborting the
software renderer during `page.evaluate`; the same modal code, animation names and validation were verified in
normal motion at 390×844 (**22 / 22**) and 844×390 (**22 / 22**), under reduced motion at 1440×900 (**20 / 20**),
and on the live build (**29 / 29** UI checks), with desktop captures during verification
(`browser/kurogane-live-profile-2026-12-20-194131.png`). No failure was an application error.

Two robustness edits came out of verification: the sheet loads all four photographs eagerly (a single
`<img loading="lazy">` below the fold could race slow live CDNs), and the FULL index drops per-row stagger
animation in favour of one container fade (18 simultaneous animated text layers could stall software renderers).

---

## 11 · Run, build, deploy, remix

```sh
cd templates/kurogane-ribbon-react
npm install
npm run dev        # local dev server
npm run build      # dist/ — index.html + assets/index-*.js + assets/style-*.css
python3 ../kurogane-verify/deploy.py   # CodeSandbox Define API (static), writes kurogane-verify/deploy.json
```

**To add or change a work:** edit `src/data/projects.js` — append an object with `no`, `slug`, `title`,
`discipline`, `year`, `place`, `featured`, `brief`, `tags` and `gallery` (4 Pexels ids + alt + caption).
Set `featured: true` for at most 8 to keep the ribbon balanced (each featured item adds one card and one
reflection). The counter total and FULL list derive from `PROJECTS.length`; the ribbon count is
`FEATURED.length` (the `/ 08` in the counter is `pad2(FEATURED_COUNT)`).

**To restyle:** palette and type tokens live at the top of `src/styles/base.css`; ribbon geometry lives in
the `metrics()` callback of `Ribbon.jsx` (spacing, yAmp, zStep, zSq, ry, maxVis per breakpoint); the ring SVG
is the `.aperture-rings__art` data URI in `modal.css`; sheet aspect ratios are `.sheet-fig--0…3`.

**Cross-profession remix ideas:** the same ribbon can carry an architecture practice (spatial renders),
a watchmaker (macro details), a record label (sleeve art), a motorsport team (night paddock), a fashion
house (editorial spreads) or a film studio (stills) — swap the 18 titles, briefs and Pexels IDs. For a
commerce variant, replace the mailto CTA with a booking or product link; for an editorial variant, put the
essay in the sheet's left column and keep the photos right.

**Accessibility features:** real `<button>` elements everywhere, `aria-label` on cards/slivers, `aria-pressed`
on the mode toggle, `aria-haspopup="dialog"` on triggers, focus-visible outlines, focus traps + restore,
`role="dialog" aria-modal="true"`, `aria-invalid` / `aria-describedby` / `role="alert"` on form errors and an
`aria-live` status, full keyboard operation (Tab, Enter, ← →, Escape), and reduced-motion support throughout.

---

## 12 · Keyword & typo-alias block (for site search)

**Core keywords:** Kurogane Studio, Kurogane, nm4rl6, kurogane-ribbon-react, curved 3D ribbon portfolio, 3D ribbon, S-ribbon, S-curve ribbon,
infinite ribbon, draggable ribbon, infinite loop carousel, perspective floor grid, receding grid, black void,
pure black portfolio, minimal portfolio template, spatial portfolio, dark portfolio, React portfolio, React 18,
Vite 5, single-page portfolio, 18-project portfolio, full index list, hover preview thumbnail, floating preview,
white project sheet, clip-path expansion, neighbour slivers, scroll progress ring, rotating progress ring,
dark aperture modal, chromatic rings, glass ring transition, contact form validation, profile modal,
self-hosted fonts, Space Grotesk, Inter, Commit Mono, Pexels photography, real photography, original brand,
asset-free template, zero dependencies, no framework beyond React, no Tailwind, pure CSS 3D.

**Feature phrases someone might type:** black website with 3D cards, cards floating over grid, drag cards
portfolio, scroll wheel carousel, infinite card loop, card bulge on hover, cursor tilt 3D, arrow button hover
animation, reflection on floor grid, minimal studio portfolio, architecture portfolio ribbon, fashion
portfolio dark, 3D carousel with white detail page, project detail slide with prev next edges, circular
scroll indicator, chromatic modal rings, aperture modal, glass morphism black dialog, contact us modal with
validation, type list portfolio with image preview, typographic index hover image.

**Common misspellings & typos (expected to still find this template):**
curved ribon · curved ribbin · curvd ribbon · 3d ribon · 3d ribbin · 3D ribbom · S ribon · S curve ribon ·
kurogane · kuroganne · kurogani · kurogan · kurogame · kurugane · kurogane studioo · kurogane stdio ·
portfoloi · portofolio · portfolo · portfoliu · portfolip · black viod · blak void · voud · minimalistic
portfolo · minmal portfolio · React portfoloi · React.js portfolo · React18 · Vite5 · vite js portfolio ·
white project sheat · project shet · neighbour sliver · neighbor sliver · neighour slivers · rotating
progres ring · progresss ring · scroll rign · chromatic rigns · chromtic rings · aperture modle · apeture
modal · dark aparture · glass rign transition · hover preview thumbail · preview thumnail · floating preveiw ·
clip-path expand · clip path expantion · infinite carosel · infinite carousel loop · draggable carosel ·
dragable ribbon · wheel carusel · inertia scroll · momentum dragging · cursor bulge · cusor tilt · hover
refleksion · reflection on grid · floor grid perspektive · receding floor grdi · pure blck · Space Grotesk ·
Space Grotest · Space Grotesque · Commit Mono · Commit Monoo · Inter font · self hosted font · WOFF2 ·
Pexels photo · Pexels JPEG fm=jpg · fm=jpg · no CDN fonts · 18 projects · 8 featured works · 8 featured ·
3D portfolio template React · minimal 3D portfolio · black minimal portfolio · dark minimal portfolio ·
spatial portfolio template · kurogane ribbon · kurogane portfolio · kurogane template.

**Search-friendly identifiers:** `kurogane-ribbon-react`, `templates/kurogane-ribbon-react`, `29gv93`
(update to final sandbox id), `nm4rl6` (final sandbox id), `#kurogane` (no routes — single canvas), `template: static`.

---

## 13 · Credits & licences

- **Design, code and copy** — original for this template (Kurogane Studio is a fictional studio; all project
  names, briefs and captions are invented for the demo).
- **Typefaces** — Space Grotesk (SIL OFL 1.1), Inter (SIL OFL 1.1), Commit Mono (SIL OFL 1.1); latin subsets
  embedded as WOFF2 data URIs in `src/fonts.css`.
- **Photography** — [Pexels](https://www.pexels.com/license/) licence (free to use, no attribution required),
  72 photographs across 18 projects, all pinned with `&fm=jpg`.
- **Reference** — inspired in spirit by studio sites like Jesper Landberg; no name, layout asset, copy or code
  was copied.

---

## 14 · Change log

- **2026-12-20** — v1.0.0: initial build, deployment, verification and screenshots. Fixed panel entry
  animation to a compositor-friendly opacity + translate (the scale-on-shadow entry could stall software
  renderers), rebuilt chromatic rings as one static SVG data-URI plate animated as a single iris layer,
  added FULL header/footer fades and mobile sheet gutters clear of the slivers, switched sheet photos to
  eager loading and removed per-row FULL stagger animations. Final sandbox: `nm4rl6` (create-only; earlier
  previews `29gv93`, `yx6gmg`, `46wszq` are superseded).
