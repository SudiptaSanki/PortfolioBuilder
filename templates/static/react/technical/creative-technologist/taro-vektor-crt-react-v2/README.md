# Taro Vektor v2, Creative Technologist and Shader Engineer. Scrollable CRT Phosphor Portfolio (React 18 + Vite 5.4 + Three.js r170 + lucide-react)

**Taro Vektor v2** is the full scrollable portfolio in `templates/taro-vektor-crt-react-v2/`. It supersedes the
one-screen v1 (`templates/taro-vektor-crt-react/`, left completely untouched) as the proper, connected
portfolio: one continuous page from the CRT hero through Selected work, Archive, Field notes, Studio and
Contact, with smooth anchor navigation and a live active state on the paper-white corner index card.

Everything that made v1 recognisable is still here: the **full-bleed CRT RGB phosphor WebGL backdrop** with the
giant `TARO / VEKTOR` wordmark baked into its GLSL shader, the **paper-white collapsible corner index card**,
the **520 ms hold-to-switch view mode** (`G` shortcut) that morphs **Ledger ↔ Index Grid**, Lucide icons,
self-hosted fonts, the seven original projects and their seven hand-authored SVG plates. What changed is the
flow: instead of locking a visitor into one viewport and hiding Studio, Notes and Contact behind modal sheets,
v2 reads like a real portfolio website that scrolls from top to bottom.

> **Hook:** *One quiet page, from the glowing tube down to a prepared brief.*

| | |
|---|---|
| **Live preview** | **https://3tqklv.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/3tqklv |
| **Sandbox ID** | `3tqklv`, create-only static sandbox, **5 files / 965,046 chars** (`index.html`, `assets/index-C6olwwaB.js`, `assets/style-CmjLDcCF.css`, `assets/three-BYD0tANS.js`, `sandbox.config.json`) |
| **Source folder** | `templates/taro-vektor-crt-react-v2/` |
| **Old v1 folder** | `templates/taro-vektor-crt-react/`, **not edited** (previous master zips never break) |
| **Stack** | React 18.3.1, ReactDOM 18.3.1, Vite 5.4.21, @vitejs/plugin-react 4.7.0, **Three.js 0.170.0**, **lucide-react ^0.468.0** (tree-shaken), hand-written CSS in one 285 kB bundle. No router, no animation library, no analytics. |
| **Type** | **Azeret Mono** (display and headings, variable 400 to 800, one 26 kB WOFF2), **IBM Plex Mono** (body and interface, 400/500/600/700, four ~15 kB WOFF2), self-hosted as data URIs in `src/fonts.css`, zero CDN requests |
| **Sections** | `#work` (hero + selected work list), `#archive`, `#notes`, `#studio`, `#contact`, plus footer |
| **Build** | `npm install && npm run build` → `dist/` (`base: './'`, CSS in one file, Three.js split into its own vendor chunk, `assetsInlineLimit` 100 MB) |
| **Verification harness** | `/workspace/taro-v2-verify/`: `verify.mjs` (150 to 155 assertions per profile), `run.sh`, `run-profile.sh`, `run-live.sh`, `deploy.py`, `deliver-shots.mjs`, `recapture-scroll.mjs`, `stitch.py`, `look.mjs`, `logs-*.txt`, JSON reports `verify-local-*.json` + `verify-live-*.json` |
| **Local checks** | **606 / 606 PASS**: desktop `1440×900` (155), mobile `390×844` (151), landscape `844×390` (150), desktop `prefers-reduced-motion: reduce` (150). 0 failed, 0 app console/page/request errors, **0 px horizontal overflow**, **CLS at load = 0.000** |
| **Live checks** | **606 / 606 PASS** on **https://3tqklv.csb.app/**, same four profiles (155 / 151 / 150 / 150), **CLS at load = 0.000**, including WebGL boot, scroll flow and active nav, hold-to-switch, both drawers, archive, inline contact validation, `?no-webgl` fallback |
| **Delivery screenshots** | `downloads/taro-vektor-v2-live.png` (1440×900 live hero above the fold) · `downloads/taro-vektor-v2-scroll.png` (1440×3725 live Archive, Field notes and Studio, stitched) · `downloads/taro-vektor-v2-mobile.png` (390×844 live ledger with the contrast scrim) · bonuses `downloads/taro-vektor-v2-hover.png`, `-grid.png`, `-project.png`, `-notes-drawer.png`, `-mobile-hero.png` |
| **Archive** | No `.zip` created (consistent with the current workflow). |

---

## 1. What v2 changes (supersedes `taro-vektor-crt-react`)

Muse's note on v1: *"Now make it properly for a proper portfolio how people will is this proper scrolling,
connection need to made."* and, for v1, *"Same goes for it."* v2 answers both with a connected scroll and a
brutal anti-slop sweep.

| v1 behaviour | v2 behaviour |
|---|---|
| One viewport screen; page scroll only on short screens | Real vertical document with five anchored sections; smooth anchor scrolling; `scroll-margin-top` clears the compact card |
| Nav `WORK / ARCHIVE / NOTES / STUDIO / CONTACT` either swapped the view or opened a modal | Nav links are real anchors (`href="#archive"` etc.); the active link is tracked while scrolling and becomes an inverted block cursor with an amber square |
| Studio, Notes and Contact hid behind centered modal sheets | Full inline sections on the page; Notes read inline with a 5-paragraph preview, and the full essay opens in the `<dialog>` drawer |
| Contact was a modal | Inline validated brief form in `#contact` (copy email, prepared brief, `mailto:` draft, Copy brief), reachable from `#contact`, the card email link, and every drawer's "Commission similar" button |
| Fixed top meta bar with tagline, location and a ticking `JST` clock | Removed (no decorative telemetry). Location and working style live in the hero, Studio and Contact prose |
| `3 ONGOING PROJECTS` badge, `PHOSPHOR LEDGER — 07 WORKS` labels, `01` to `07` numbering, `A — B` and `A · B` metadata | Removed. Works are identified by title, discipline and year only |
| Full ALL-CAPS tracked microtype everywhere | Sentence case UI copy throughout; zero CSS `text-transform: uppercase`; only the seven project names stay in their display caps |
| v1 em dashes and middle dots in copy | All copy rewritten in plain, specific first-person prose with no em dashes, en dashes, middle dots or arrow glyphs |
| No archive beyond the seven projects | `#archive` adds eight experiments, tools and studies (each opens the same detail drawer) plus "What I take on" and "Stack and tools" |
| Bright phosphor behind ledger rows; `SOFTWARE` read faint on mobile | `.band--work` carries a dedicated dark scrim gradient (0.74 to 0.94 alpha on phones and short screens), rows use solid ink colours (`#f2f0eb` / `#c9c7c1`), mobile rows are two lines at 17 px / 13 px, and the whole backdrop dims through a scroll-driven `.crt-veil` |
| Fixed bottom bar with hint, credit and hold dial | The hold dial now sits in the Selected work header next to its state text and the `G` hint; the footer carries navigation and "Back to top" |

**Borrowed craft (read-only, packs untouched):** two restrained ideas from `component-packs/` shaped the
scroll work. The `grid-template-rows: 1fr ↔ 0fr` accordion mechanic from
`component-packs/2026-12-19-cinematic-3d-shaders-pack/modules/expandable-ledger-row.json` drives the collapsible
index card, and the `grain-dissolve-reveal` idea from
`component-packs/2026-12-14-non-slop-effects-pack` became `Reveal.jsx`, a quiet blur + rise + fade on section
entry with no layout effect. No pack file or `effects-shelf/` file was edited.

---

## 2. Page anatomy and connected scroll flow

```
.crt-canvas / .crt-fallback   fixed full-viewport WebGL CRT backdrop (z 0)
.crt-veil                     fixed graphite veil, opacity driven by scroll (z 1)
.index-card                   fixed paper card, top-left on wide desktop, top bar when compact (z 60)
main (z 10)
  section#work                hero (100 svh) + #work-list band (ledger / grid)
  section#archive             hairline list of 8 items + capabilities + stack
  section#notes               3 inline field notes (each opens the note drawer)
  section#studio              narrative, availability, process, experience, collaborators and talks
  section#contact             direct email + inline validated brief form
footer                        credit + Work/Archive/Notes/Studio/Contact + Back to top
.hover-plate                  fixed lower-left preview plate, ledger hover on wide desktop (z 20)
dialog.modal--drawer × 2      detail drawer (project or archive) and note drawer
```

### Scroll sequence

1. **Hero (`#work` top, 100 svh).** The CRT backdrop is at full brightness (veil 0). The paper index card is
   open on wide desktop and collapsed to a 56 px bar on phones and short screens. Bottom-aligned hero copy:
   `h1` "I build real-time graphics and quiet light installations." (Azeret Mono 700, 30 to 52 px,
   `text-wrap: balance`), a lede naming Taro and the practice, and a **Scroll** cue with a single travelling
   amber dot on a 34 px hairline.
2. **Selected work (`#work-list`).** Scrolling dims the shader through `.crt-veil` (opacity climbs to 0.6 at
   one viewport and 0.82 beyond). The band adds its own dark scrim. Heading "Selected work", the lede, the
   **HoldSwitch** ("Ledger view / Hold to switch to the grid" or the reverse) and the `or press G` hint, then
   either the **Ledger** or the **Index Grid**. The view switch never locks page scroll.
3. **Archive (`#archive`).** Eight hairline rows (Year, Work, Kind) that open the detail drawer, then "What I
   take on" (4 capabilities) and "Stack and tools".
4. **Field notes (`#notes`).** Three inline entries (date, title, a 1 to 2 sentence excerpt). Clicking an
   entry opens the full 5-paragraph essay in the right/bottom drawer.
5. **Studio (`#studio`).** Practice narrative (3 paragraphs), the availability line "Open for one commission in
   Q1 2027.", a "Start a commission" link to `#contact`, "How a commission runs" (4 named steps), "Experience"
   (3 roles with tabular years), and "Collaborators and talks" (text + 3 talks).
6. **Contact (`#contact`).** Direct email link and Copy email button, the availability line and a short note,
   then the inline form (Name, Email, What are you making?). Submitting a valid form prepares a brief and
   `mailto:` draft; nothing is sent from the page.
7. **Footer.** "Taro Vektor, independent practice, 2026. No trackers, no analytics." plus jump-back links.

### Anchor and active-state mechanics

- `html { scroll-behavior: smooth; scroll-padding-top: 24px }`; `section[id]` and `#work-list` use
  `scroll-margin-top: 24px` on wide desktop, `78px` below 1180 px and `72px` on short viewports so headings
  always clear the compact card. Reduced motion sets `scroll-behavior: auto`.
- A throttled `scroll` listener in `App.jsx` computes the active section at 38 % of the viewport height (plus a
  bottom-of-page override to `contact`), and writes `--veil` on `:root`.
- Clicking **Work** while already near the top skips the hero and scrolls straight to `#work-list`
  (`preventDefault` + `scrollIntoView`). Any other nav click uses the native anchor. On compact layouts a nav
  click collapses the card.
- `aria-current="true"` is set on the active `.card-link`. Styling: dark block with paper text and a 6 px amber
  square, like a terminal cursor sitting on the current section.

---

## 3. Anti-AI-slop sweep (per Muse's steering update)

Checked against `tools/design-skills/unslop-design-indicators.md`, `tools/design-skills/humanizer/SKILL.md` and
`tools/design-skills/ui-skills-craft-rules.md`. The harness asserts the machine-checkable items on every profile.

| Steering item | What v2 does |
|---|---|
| No fake telemetry, availability hype, coordinates or KPI strips | Clock, top meta bar, ongoing badge and count label removed. Availability is one plain sentence: "Open for one commission in Q1 2027." No stat strip anywhere. |
| No tracked-out ALL-CAPS eyebrows | Zero `text-transform: uppercase` rules in `main.css`; harness scans every heading, paragraph, link, button, label and span and asserts 0 uppercase computed styles. Drawer labels are plain "Project" / "Field note". |
| No decorative `01 / 02 / 03` on lists | Index numbers removed from ledger rows, grid cards, archive rows and the drawer header. Harness asserts no heading starts with a number. |
| No `A · B · C` or `WORD — fragment` chains | All copy rewritten. Harness scans visible text for `·`, `—`, `–` and `→` and asserts 0. Disciplines and years are separate grid columns. |
| No arrows on every button/link | Lucide `ArrowUpRight` appears only as a hover affordance on ledger rows, grid hover via underline, note previews and ghost Prev/Next; `Mail`, `Copy`, `Check`, `Chevron` used where they mean something. Footer and card links are plain text. |
| No generic SaaS-card boxes | Ledger, archive, capabilities, notes, studio, timeline, talks and footer are hairline-ruled rows on whitespace. Index Grid cards are unboxed plates with captions (harness asserts `border-width: 0` and transparent background). The only bordered surfaces are inputs, buttons, the note/prepared panels and the paper card. |
| Readable contrast, especially the mobile ledger scrim | Solid text colours, not alpha washes. `.band--work` gradient scrim 0.74 to 0.94 alpha on mobile/short screens. Harness measures title contrast ≥ 10:1 and discipline contrast ≥ 7:1 against graphite, and asserts the mobile scrim alpha. |
| Humanized copy | Every headline and paragraph rewritten first-person, concrete and uneven in rhythm. Removed triads-as-default, one-line closers, "not X but Y", em dashes, sales language and inflated significance. Example: "Finding a 1990s broadcast monitor is easy enough. Getting one serviced is another matter." |
| Full connected vertical scroll, CRT shader and Hold-to-Switch kept | Yes. See sections 2, 4 and 7. |

---

## 4. Visual system

### Colour, 60 / 30 / 10

| Role | Tokens | Notes |
|---|---|---|
| **60 % CRT graphite and phosphor field** | `--bg #050607`, `--panel #0b0d0f`, teal/amber/cobalt glow fields inside the shader texture | Deep cool near-black, never pure #000 and never warm cream |
| **30 % neutral paper** | `--paper #f2efea`, `--paper-ink #0b0c0d`, `--paper-ink-2 #3a3936` | Index card, ledger hover strip, solid primary buttons, plate tag, chip |
| **10 % signal colour** | `--amber #ffb35c` (hold ring, focus rings, active square, scroll dot, active archive year), `--mint #6cf5c2` (availability dot, prepared brief), phosphor triad `#ff5a4a / #7dffa8 / #5b8cff` | Triad lives in the shader and the seven plates; UI chrome stays monochrome apart from the two signals |
| Text ink | `--ink #f2f0eb`, `--ink-2 #c9c7c1`, `--ink-3 #9d9b95` | Solid hex values, not `rgba()` washes |
| Lines | `--line rgba(242,240,235,0.16)`, `--line-strong rgba(242,240,235,0.34)` | Dividers and structure only |

### Typography

- **Azeret Mono** (Displaay Type Foundry, SIL OFL 1.1): hero `h1`, section `h2`, ledger and grid titles,
  archive titles, note titles, dialog titles, process titles, buttons in `--display`. One variable WOFF2.
- **IBM Plex Mono** (IBM / Bold Monday, SIL OFL 1.1): body copy at 15 px / 1.65 to 1.72, lede at 15.5 px,
  labels at 13 px, meta at 12 to 13.5 px. This is a technical practice, so mono is the right voice; sizes were
  raised from v1's 9 to 12 px microtype for readability.
- Self-hosted only. `main.jsx` waits for the faces (with a 900 ms cap) before the first React render, so there
  is no FOUT shift (CLS 0.000 on all eight runs).
- `text-wrap: balance` on every heading; `text-wrap: pretty` on body copy, ledes and excerpts;
  `font-variant-numeric: tabular-nums` via `.tnum` on years, dates, talk years, timeline years, the `G` key and
  the availability figures.

### Radii, plates and imagery

- `--r-card: 12px` on the index card with `padding: 5px`, `border: 1px` and inner radius `--r-card-inner: 6px`
  (12 = 6 + 5 + 1, concentric). Buttons, links and inputs use 6 to 10 px tokens appropriate to their padding.
- Every `.plate` is `aspect-ratio: 16 / 10`, `overflow: hidden`, radius `--r-plate: 8px`, and carries a 1 px
  inset `oklch(1 0 0 / 0.1)` outline through `.plate::after`.
- Seven procedural SVG plates, one composition per project, unchanged from v1 (chroma RGB fields, halide halo,
  twelve lumen bands, understory dot cloud, soft error tape bars, kiln glazes, night signal spectrum).
  Unique gradient IDs come from `useId()` so the same project can sit in the hover plate, the grid and the
  drawer at once.
- Drawers use `--r-sheet: 16px`; inner dialog media uses `--r-media: 8px`. Archive items have no plate; their
  drawer is typographic.
- Scroll reveal: `.reveal` starts at `opacity: 0; transform: translateY(10px); filter: blur(4px)` and resolves
  over 520 to 620 ms with an optional 60 to 80 ms stagger. Transform and filter only, so no CLS.

---

## 5. CRT backdrop and the scroll veil

The shader engine in `src/three/crtBackdrop.js` is carried over intact from v1:

1. Offscreen 1280×800 canvas texture: `#040506` base, three radial phosphor fields, giant blurred `TARO` and
   `VEKTOR` in Azeret Mono 800 (two blur passes), redrawn once `document.fonts.ready` resolves.
2. Cover-fit sampling of the 16:10 texture to any viewport aspect.
3. Subtle barrel curvature (`c *= 1 + 0.022 * dot(c, c)`).
4. Chromatic convergence error with pointer-driven lens warp and RGB split; pointer speed raises `uMouseAmp`
   from 0.15 toward 1.0 and decays at 2.6/s.
5. Six-tap phosphor bloom breathing at `sin(t * 0.42)`, exposure lift ×1.55 and warm/cool breathing mix.
6. Sub-pixel RGB aperture grille at a 4.5 CSS px period, 3 px scanlines, faint diagonal shadow mask.
7. Rolling refresh bar, tube flicker, film grain, CRT vignette, deep low end.
8. `prefers-reduced-motion`: one static frame, `uTime = 0`, `uMouseAmp = 0`, rAF loop never starts.
9. WebGL unavailable or `?no-webgl`: engine returns `failed: true`, `html.no-webgl` hides the canvas and shows
   the CSS `.crt-fallback` gradient and scanlines.
10. `sample()` reads the framebuffer for the harness; the engine pauses on `visibilitychange` and resizes with
    DPR capped at 1.5.

**New in v2:** `<div class="crt-veil">` sits between the fixed canvas (z 0) and the page (z 10). Its opacity
comes from the scroll listener on `:root` as `--veil`: 0 until 45 % of a viewport, 0.6 at one viewport, then
climbing to 0.82. The hero therefore sits on full phosphor, and the reading sections get a quiet, faintly moving
wordmark behind them. The CSS transition is intentionally absent because the value is already written per
animation frame.

---

## 6. Mechanics, every control works

### 6.1 Index card
- Fixed top-left on wide desktop (`min-width: 1180px` and `min-height: 620px`), 340 px wide, starts open.
  Below that, a compact bar docked at 8 px from the top edge, `min(360px, 100vw - 16px)` wide (full width on
  phones), starts collapsed and scrolls internally if expanded (`overscroll-behavior: contain`).
- `Index` / `Hide` toggle with `aria-expanded` and `aria-controls="card-body"`; `grid-template-rows: 1fr ↔ 0fr`
  accordion over 280 ms ease-out, `opacity` over 180 ms. Collapsed body is `inert` and `aria-hidden="true"`.
- Five anchor links, active state as described in section 2. Email link at the foot goes to `#contact`.
- Compact layouts collapse the card after any nav click.

### 6.2 Ledger and hover plate
- Seven `<button>` rows, 58 px tall on desktop, 68 px two-line on phones. Columns: title (Azeret 600 18 px),
  discipline (IBM Plex 13.5 px, `#c9c7c1`), tabular year, hover arrow.
- Hover (inside `@media (hover: hover)`) flips the row to paper white with dark ink, slides in the Lucide
  `ArrowUpRight`, and raises the fixed lower-left `.hover-plate` (paper title tag, 16:10 plate, oklch outline).
  Leaving clears it. On touch devices the preview plate is `display: none` and the arrow stays at 55 % opacity
  as an affordance.
- Click, Enter or Space opens the detail drawer. Focus-visible gives the paper inversion plus an amber ring.

### 6.3 Hold-to-switch view mode (Ledger ↔ Index Grid)
- Press and hold the dial (or focus it and hold Space/Enter) for **520 ms**. An SVG ring fills via
  `stroke-dashoffset` on rAF, the Lucide `Ellipsis` and `LayoutGrid` icons crossfade, the label switches between
  "Ledger view" and "Grid view", and the hint flips between "Hold to switch to the grid" and "Hold to return to
  the ledger". Release early: the ring eases back and nothing changes.
- On completion the current panel leaves in 130 ms, the other mounts and animates in: ledger rows 320 ms
  staggered 26 ms, grid cards 440 ms spring staggered 38 ms. The dial pulses 460 ms spring.
- **`G`** toggles instantly from anywhere except while typing in a field or while a drawer is open.
- **Index Grid:** 3 columns at ≥ 700 px, 2 columns below; each item is an unboxed plate plus caption (title,
  discipline left, tabular year right). Hover underlines the title and zooms the plate 3 %.
- Switching views never changes page scroll position and never adds a scroll lock. Verified by scrolling to
  Archive while in Grid view.

### 6.4 Detail drawer (projects and archive items)
- One component, `DetailDialog.jsx`, driven by `items` (`PROJECTS` or `ARCHIVE`), `index` and `mode`.
- Native `<dialog>` via `showModal()` (focus trap, inert background). Right sheet `min(560px, 100vw)` at all
  widths above 640 px; bottom sheet `100vw × min(90dvh, 760px)` at 640 px and below.
- Enter: 400 ms `cubic-bezier(0.32, 0.72, 0, 1)` slide plus 220 ms opacity. Exit: 170 ms transform / 140 ms
  opacity. Reduced motion collapses both to 0.001 ms.
- Header: plain label ("Project" or the archive item's kind) and a 44 px close button that takes focus on open.
- Body: title, one-line summary, 16:10 plate (projects only), summary paragraph, six-field `<dl>` (Year,
  Discipline or Kind, Role, Stack, Output, Status), Approach or Notes, then Previous / Commission similar /
  Next. Prev and Next wrap within the list it was opened from.
- Contained scroll on both the dialog and `.drawer-scroll` (`overscroll-behavior: contain`); `html.dialog-open`
  locks page scroll while open. Escape, backdrop click and the close button all close and return focus to the
  triggering row, card or archive row.
- **Commission similar** closes the drawer, seeds `#contact`'s message with
  "Hi Taro, I'd like to talk about a project similar to TITLE (YEAR, kind)." plus What we're making / Timeline /
  Budget range lines, and smooth-scrolls to `#contact`.

### 6.5 Note drawer
- `NoteDialog.jsx` reuses the same `Modal` drawer. Plain label "Field note", tabular date, title and the full
  essay (5 paragraphs per note in v2, up from 2 in v1). Escape, close button and backdrop close with focus back
  on the note preview.

### 6.6 Archive
- Eight items: Borrowed Light, Half-Tone Halation, Frame Garden, Phosphor Index, Soft Reset, Strip Test, Slow
  Tube, Dot Gain. Each row is a single button with year, title and kind; the whole row opens the detail drawer
  in archive mode.
- Hover changes the row wash, underlines the title and turns the year amber.
- Below: four capability rows (Real-time graphics and shaders, Tools for image makers, Installations, Direction
  and writing) and the plain-text Stack and tools line.

### 6.7 Field notes inline
- Three previews (date, title with underline, arrow, excerpt of 90 to 190 characters). Entire preview is one
  button; hover washes the row, brightens the underline and nudges the arrow. Click opens the note drawer.

### 6.8 Studio
- Three narrative paragraphs, the availability line with a static mint dot, the "Start a commission" anchor to
  `#contact`, four process steps (First conversation, Probe, Build, Handover), three experience rows with
  tabular years, collaborators text and three talks.

### 6.9 Inline contact form
- Direct block: `mailto:` email link, Copy email button (Clipboard API with textarea fallback, swaps to
  "Copied" with a Lucide Check for 1.6 s and announces through a live region), availability line, short note.
- Form: `Name`, `Email`, `What are you making?`, all with labels bound by `for`/`id`, `noValidate` and custom
  validation. Empty submit shows three inline errors; bad email and messages under 12 characters are rejected;
  errors use `aria-invalid` and `aria-describedby`. Inputs are 48 px tall.
- Valid submit never sends anything. It renders the prepared panel with the formatted brief, an
  "Open in mail app" link (`mailto:` with encoded subject and body), and "Copy brief". Editing any field
  clears the prepared panel.
- `contactSeed` from a drawer pre-fills the message field and announces the change.

### 6.10 Footer and debug API
- Footer nav: Work, Archive, Notes, Studio, Contact, Back to top (anchor `#top`). Footer links use the same
  `handleNav` (compact collapse + top Work shortcut).
- `window.__taro.getDebug()` returns the backdrop state plus `view, displayView, phase, hovered, hoverShown,
  dialog, detailMode, detailIndex, noteIndex, cardOpen, active, reduced, projects, archive, notes, scrollY,
  holdProgress, holdHolding`. `window.__taro.sample()` reads the framebuffer. `window.__taro.setView()` is kept
  for the harness.

---

## 7. `ui-skills.com` compliance

### 7.1 Playbook rules

| Rule | Implementation | Harness proof |
|---|---|---|
| Zero-CLS aspect ratio | Every `.plate` is `aspect-ratio: 16 / 10`; all art is inline SVG; fonts are warmed before first render | computed `aspectRatio === '16/10'` and measured ratio 1.6 ± 0.04 in hover plate, grid, drawer; **CLS = 0.000** in all 8 local + live runs |
| Typographic balance | `text-wrap: balance` on headings and titles, `text-wrap: pretty` on all body copy | computed `textWrap` asserted on hero title and drawer title |
| Tabular numerals | `.tnum` utility with `!important` so `font` shorthands cannot reset it; applied to years, dates, talk years, timeline years, `kbd` | computed `fontVariantNumeric` includes `tabular-nums` on every ledger year |
| 44 × 44 touch targets | Every button, link, nav item, row, card, icon button, input and the hold dial is at least 44 px | in-page audit of every visible control with the card open, in Grid view and at the end state; 0 violations on all profiles |

### 7.2 Engineering craft rules

- **Concentric radii:** card 12 px = inner 6 px + padding 5 px + border 1 px; plate and button tokens kept
  distinct where padding exceeds 24 px or is asymmetric.
- **Optical padding:** `.btn--icon-end` and `.btn--icon-start` use 16 px on the icon side (18 px minus 2 px).
- **Shadows for elevation, borders for structure:** the card uses layered shadow plus a 1 px dark border; rows
  and tables are hairline borders; buttons, inputs and the paper surfaces carry `border: 1px solid`.
- **Pure monochrome media outline:** `.plate::after` uses `inset 0 0 0 1px oklch(1 0 0 / 0.1)`.
- **Hover only on hover-capable pointers:** every `:hover` rule sits inside `@media (hover: hover)`;
  `-webkit-tap-highlight-color: transparent` is set on buttons, inputs, textareas and links.
- **Contained overlay scroll:** `overscroll-behavior: contain` on the dialog, `.drawer-scroll`,
  `.prepared-pre`, and the compact card.
- **One icon library, `currentColor`:** `lucide-react` only, 1.5 stroke at regular weight, 1.75 on 600-weight
  buttons, sizes 14 to 22, no hard-coded fills.
- **Origin-aware, exit faster than enter:** hover plate `transform-origin: left bottom`; sheet slides from its
  right or bottom edge; dialog enter 400 ms vs exit 170 ms; no `ease-in` on opens; no `scale(0)` anywhere
  (lowest start scale 0.975).
- **Frequency-calibrated motion:** hovers 110 to 160 ms, card accordion 280 ms, the single choreographed moment
  is the 520 ms hold morph with staggered rows and spring cards.
- **Focus rings instant:** `:focus-visible` rings are never transitioned; amber on dark, ink on paper.

---

## 8. Accessibility and responsive behaviour

- **Landmarks and headings:** `aside` (card), `nav` (card and footer), `main`, five `section`s, `footer`,
  `h1` in the hero, `h2` per section, `h3`/`h4` for subsections, `<dialog aria-labelledby>`, skip link to
  `#work-list`.
- **Keyboard:** Tab order follows the page; anchor links and buttons are native; `G` toggles the view;
  Space/Enter on the hold dial starts the 520 ms hold; Escape closes drawers; focus returns to the trigger.
- **Live regions:** polite announcements for "Ledger view" / "Grid view", contact copy and prepared states.
- **Reduced motion:** one static CRT frame (frames stay 1, time 0, pointer does not excite the shader), smooth
  scrolling becomes instant, reveals are shown at once, transitions collapse to 0.001 ms, the hold morph is
  instant, drawers open and close without animation. Every function still works.
- **Breakpoints:**
  - ≥ 1180 px wide and ≥ 620 px tall: card fixed top-left open; content column starts at 388 px so nothing
    ever scrolls under the card; hover plate enabled; drawers are right sheets.
  - 641 to 1179 px: compact card bar top-left (collapsed by default); single content column; 3-column grid
    from 700 px; drawers still right sheets.
  - ≤ 640 px: card spans the top edge collapsed; ledger rows become two lines; grid 2 columns; contact stacks;
    drawers and note sheets dock to the bottom; footer nav wraps.
  - ≤ 560 px tall (landscape 844×390): hero type and padding shrink; `G` hint hidden on touch; band scrim
    goes to the heavy mobile values.
- **Zero horizontal overflow** asserted at load, at every section, in Grid view, in both drawers and at the end
  of every run.

---

## 9. Verification harness (`/workspace/taro-v2-verify/`)

```bash
cd /workspace/taro-v2-verify
./run-profile.sh                                       # serves dist/ on 8993, runs all 4 local profiles
VP=desktop ./run.sh verify.mjs                         # one local profile
LIVE=1 BASE=https://3tqklv.csb.app VP=desktop ./run.sh verify.mjs   # one live profile
./run-live.sh                                          # all 4 live profiles sequentially
python3 deploy.py [--dry]                              # CodeSandbox Define API
./run.sh deliver-shots.mjs && python3 stitch.py        # live delivery screenshots
./run.sh recapture-scroll.mjs && python3 stitch.py     # scroll tiles with card hidden after the first tile
```

### Results

| Profile | Viewport / mode | Local | Live (`3tqklv.csb.app`) | CLS at load (local / live) |
|---|---|---|---|---|
| desktop | 1440 × 900 | **155 / 155** | **155 / 155** | 0.000 / 0.000 |
| mobile | 390 × 844, touch | **151 / 151** | **151 / 151** | 0.000 / 0.000 |
| landscape | 844 × 390, touch | **150 / 150** | **150 / 150** | 0.000 / 0.000 |
| reduced | 1440 × 900, `prefers-reduced-motion: reduce` | **150 / 150** | **150 / 150** | 0.000 / 0.000 |
| **TOTAL** | | **606 / 606** | **606 / 606** | **0.000** |

### What the 150 to 155 checks cover (per profile)

1. **Boot and CRT:** debug API, WebGL boot, canvas fills viewport, frames and time advance (or stay frozen in
   reduced), real pixel sample, pointer-excited chromatic amp and decay (reduced: amp 0), self-hosted font
   checks, zero font CDN requests, CLS at load.
2. **Hero:** stage at least one viewport tall, h1 copy, balance wrap and size, lede, Scroll cue to `#work-list`
   inside the viewport, scroll-behavior smooth or auto, veil below 0.05 at the top.
3. **Index card:** paper colour, fixed top-left, name and role, five anchor labels, initial open state per
   layout, active Work, toggle labels, inert and aria-hidden when collapsed, open/collapse round trip, and a
   44×44 audit with the card open.
4. **Connected scroll flow:** nav clicks to Archive, Notes, Studio, Contact each land the heading in the
   viewport, activate the right link, darken the veil past 0.45 and auto-collapse the compact card while the
   desktop card stays open; nav Work returns to the hero; the Scroll cue lands on the Selected work heading.
5. **Ledger:** seven rows with exact titles, disciplines and years; row height; tabular years; aria labels;
   "Ledger view" state text; solid text colours and measured contrast; scrim gradient present (heavy on mobile
   and short screens); hover delta and hover plate (tag, 16:10, oklch outline, leave clears) on hover-capable
   profiles; plate disabled on touch.
6. **Hold-to-switch:** dial visible, hold starts and ring progress advances, early release cancels, a full
   520 ms hold switches to Grid, "Grid view" state text, seven cards with matching meta, expected column
   count, 16:10 plates with oklch outlines, unboxed card styling, 44×44 audit in grid, page still scrolls in
   grid view, `G` toggles both ways, grid hover delta on desktop.
7. **Detail drawer:** opens from ledger row, grid card and archive row; native `<dialog>` with is-open class;
   title, plain label, six meta fields, plate (projects), overscroll contain on dialog and scroll area, scroll
   lock, close button focus, geometry per layout, enter duration and faster exit (instant in reduced), Next
   and Previous, Escape + focus restore to the triggering row, backdrop click close, archive kind label and no
   plate, archive Next, Commission similar closes, seeds `#contact` and scrolls there.
8. **Archive, notes, studio:** eight archive rows, four capabilities, stack line, archive hover delta; three
   inline notes with dates and excerpts; note drawer opens with 5 paragraphs, focuses close, docks to bottom on
   mobile, Escape restores focus; studio narrative (3 paragraphs), Q1 2027 availability, 4 process steps, 3
   experience rows, collaborators and 3 talks, Start a commission anchor.
9. **Contact:** sentence-case labels and mailto link; inline form with no action; Copy email clipboard and
   "Copied" feedback; empty submit gives 3 errors with aria-invalid; bad email and short message rejected;
   valid submit renders the prepared panel; mailto carries recipient, subject, body and sender; Copy brief
   clipboard content.
10. **Anti-slop audit:** visible text has zero `·`, `—`, `–`, `→`; section headings are plain sentence case;
    no numbered headings; zero computed uppercase transforms; no clock or badge telemetry.
11. **Footer, final state and fallback:** footer in view with six links, Back to top, the Work shortcut from
    the top, no overflow, zero app errors, idle state, end-state 44×44 audit, and on desktop a `?no-webgl` page
    that hides the canvas, shows the CSS fallback, renders all seven rows and logs no app errors.

### Harness notes

- SwiftShader renders slowly here, and rAF frames can pause during plain Node sleeps in headless-shell. The
  hold test therefore polls the debug API while the mouse is down instead of relying on a fixed sleep, and
  smooth-scroll checks wait on element geometry. The scroll transitions themselves are real.
- Live runs auto-pass CodeSandbox's one-time "Yes, proceed to preview" gate (it can appear a few seconds after
  first load on a fresh sandbox) and filter host chrome (phishing endpoint, injected Inter font, preview iframe)
  from error and font-request budgets. Zero app errors on both local and live.
- `recapture-scroll.mjs` hides the fixed card after the first tile so the stitched screenshot reads as one page;
  this is a capture aid only, the live page keeps its fixed card.

### Screenshot inventory

| Path | What it shows |
|---|---|
| `downloads/taro-vektor-v2-live.png` | Live 1440×900 hero above the fold: phosphor wordmark, open paper card with Work active, hero h1, lede and Scroll cue |
| `downloads/taro-vektor-v2-scroll.png` | Live 1440×3725 stitch: Archive table, What I take on, Stack, Field notes, Studio, Experience, Collaborators and talks in one connected flow |
| `downloads/taro-vektor-v2-mobile.png` | Live 390×844 Selected work: collapsed card, dark scrim, two-line ledger rows with crisp Software labels |
| `downloads/taro-vektor-v2-hover.png` | Live ledger hover: paper row, arrow, HALIDE BLOOM hover plate bottom-left |
| `downloads/taro-vektor-v2-grid.png` | Live Index Grid after the 520 ms hold morph (unboxed plates) |
| `downloads/taro-vektor-v2-project.png` | Live CHROMA DRIFT detail drawer from a grid card |
| `downloads/taro-vektor-v2-notes-drawer.png` | Live note drawer with the full essay "Two seconds of black" |
| `downloads/taro-vektor-v2-mobile-hero.png` | Live 390×844 hero with compact card |
| `taro-v2-verify/shots/*.png` | Per-profile quick-look captures and scroll tiles |

---

## 10. Build and deploy

```bash
cd templates/taro-vektor-crt-react-v2
npm install          # react 18.3.1, react-dom 18.3.1, three 0.170.0, lucide-react, vite 5.4.21, @vitejs/plugin-react
npm run build        # → dist/ (index.html + assets/index-*.js + assets/three-*.js + assets/style-*.css)
python3 /workspace/taro-v2-verify/deploy.py   # CodeSandbox Define API (static sandbox) → new csb.app id
```

- `vite.config.js`: `base: './'`, `cssCodeSplit: false`, `assetsInlineLimit: 100000000`, Three.js manual
  vendor chunk. `dist/` is text-only (fonts are data URIs in CSS; plates and texture are procedural), so it
  deploys through the Define API. `package.json`, `vite.config.js` and the lockfile are not uploaded;
  `sandbox.config.json` forces `{"template":"static"}`.
- Final bundle: `index.html` 1.26 kB, `style-CmjLDcCF.css` 285 kB (fonts inlined), `index-C6olwwaB.js` 218 kB,
  `three-BYD0tANS.js` 460 kB.
- First visit to a new `*.csb.app` id shows CodeSandbox's one-time preview gate; the harness and the screenshot
  script click through it automatically.

---

## 11. File map

```
templates/taro-vektor-crt-react-v2/
├── index.html                  # title, description, theme-color, inline SVG RGB-triad favicon
├── package.json                # react 18, three 0.170, lucide-react, vite 5.4
├── package-lock.json
├── vite.config.js              # base './', three vendor chunk, single CSS bundle
├── sandbox.config.json         # {"template":"static"}
├── README.md                   # this file
├── dist/                       # production build (5 text files deployed)
└── src/
    ├── main.jsx                # font warm-up + createRoot
    ├── App.jsx                 # view switch state, scroll listener (veil + active), card, drawers, contact seed, G key, __taro
    ├── fonts.css               # Azeret Mono + IBM Plex Mono as self-hosted WOFF2 data URIs
    ├── data/content.js         # PROFILE, NAV, HERO, WORK, 7 PROJECTS, 8 ARCHIVE, CAPABILITIES, STACK_LINE, 3 NOTES, STUDIO, PROCESS, EXPERIENCE, CLIENTS, CONTACT, FOOTER
    ├── three/crtBackdrop.js    # wordmark texture + GLSL CRT shader + engine + sample() (unchanged from v1)
    ├── styles/main.css         # tokens, veil, column, card, hero, work band, ledger, grid, hold dial, archive, notes, studio, contact, footer, drawers, responsive, reduced motion
    └── components/
        ├── CrtBackdrop.jsx     # canvas + CSS fallback mount, reduced forwarding, ?no-webgl
        ├── IndexCard.jsx       # paper corner card: name, role, Hide/Index toggle, 5 anchor links with active state, email link
        ├── HoldSwitch.jsx      # 520 ms pointer/keyboard hold ring, Ellipsis ↔ LayoutGrid crossfade, sentence-case state text
        ├── WorkViews.jsx       # Ledger rows + unboxed IndexGrid cards
        ├── ProjectPlate.jsx    # 7 procedural SVG plates with unique useId() gradients + scanline/vignette
        ├── Modal.jsx           # native <dialog> controller (showModal, cancel/backdrop, focus restore, enter/exit)
        ├── DetailDialog.jsx    # drawer for projects and archive items, prev/next, Commission similar
        ├── NoteDialog.jsx      # note essay drawer
        ├── ArchiveSection.jsx  # archive rows, capabilities, stack
        ├── NotesSection.jsx    # inline note previews
        ├── StudioSection.jsx   # narrative, process, experience, collaborators and talks
        ├── ContactSection.jsx  # copy email, inline validated form, prepared brief, copy brief
        └── Reveal.jsx          # IntersectionObserver blur/rise reveal (reduced motion instant)
```

---

## 12. Data index

### Selected work (7)

| ID | Title | Year | Discipline | Status | One line | Stack |
|---|---|---|---|---|---|---|
| `chroma-drift` | CHROMA DRIFT | 2026 | Software | Studio pilot with four motion teams | Diffusion colour engine for motion teams | WebGPU, WGSL, Rust, TypeScript |
| `halide-bloom` | HALIDE BLOOM | 2026 | Software | Open-source beta, v0.9 | Real-time lens halation for live graphics | Three.js, GLSL, TypeScript |
| `lumen-field` | LUMEN FIELD | 2026 | Installation | Installed in Rotterdam, 2026 | Twelve-screen phosphor light installation | ESP32, custom LED matrix, fused glass |
| `understory` | UNDERSTORY | 2025 | Research | Study complete, notes available | Hand-held volumetric scan of a coastal pine forest | LiDAR, Gaussian splats, Rust |
| `soft-error` | SOFT ERROR | 2025 | Motion | Screened at three short-film festivals | Title sequence for a short film about memory | CRT capture, custom GLSL, After Effects |
| `kiln` | KILN | 2024 | Software | Used in a Kyoto ceramics studio | Physical glaze simulation for stoneware | WebGL, JavaScript, Python |
| `night-signal` | NIGHT SIGNAL | 2025 | Publication | Issue 04 in progress | Twice-yearly journal on light and attention | Print, editorial, small web reader |

### Archive (8)

| ID | Title | Year | Kind |
|---|---|---|---|
| `borrowed-light` | BORROWED LIGHT | 2026 | Shader study |
| `half-tone-halation` | HALF-TONE HALATION | 2026 | Shader study |
| `frame-garden` | FRAME GARDEN | 2026 | Open-source tool |
| `phosphor-index` | PHOSPHOR INDEX | 2025 | Open-source library |
| `soft-reset` | SOFT RESET | 2025 | Experiment |
| `strip-test` | STRIP TEST | 2025 | Experiment |
| `slow-tube` | SLOW TUBE | 2024 | Workshop |
| `dot-gain` | DOT GAIN | 2024 | Print experiment |

### Field notes (3, 5 paragraphs each)

| ID | Date | Title |
|---|---|---|
| `note-004` | 12 December 2026 | On buying a CRT in 2026 |
| `note-003` | 3 November 2026 | A cover that scans on purpose |
| `note-002` | 19 September 2026 | Two seconds of black |

---

## 13. Dense analytic keyword and alias block (typo-tolerant search)

**Brand and persona:** `taro vektor`, `taro vektor v2`, `taro vektor 2`, `taro vektor portfolio v2`,
`taro vector` *(common misspelling)*, `taro vector v2`, `taro vektor scroll portfolio`, `tarovektor`,
`taro-vektor`, `taro vektor crt`, `taro vektor shader engineer`, `taro vektor creative technologist`,
`taro vektor full page`, `taro vektor scrolling site`, `taro vector scrollable`, `taro vektor 3tqklv`,
`taro vektor csb`, `taro vektor react v2`, `taro vektor three.js v2`, `taro vektor supersedes v1`.

**Supersession and comparison searches:** `taro vektor v2 vs v1`, `taro vektor crt react v2`, `upgrade taro
vektor crt react`, `taro vektor crt react full scroll`, `taro vektor one screen to scroll`, `taro vektor
scrollable portfolio`, `taro vektor connected scroll`, `taro vektor anchor nav active state`, `taro vektor
archive section`, `taro vektor inline contact form`, `taro vektor inline notes`, `taro vektor v2 ly4nx7
replacement`, `taro vektor old version untouched`, `taro-vektor-crt-react-v2`.

**Template and industry:** `creative technologist portfolio`, `creative technologist template`, `shader engineer
portfolio`, `shader engineer landing page`, `technical artist portfolio`, `real-time graphics portfolio`,
`creative developer portfolio`, `portfolio 2026`, `portfolio 2027`, `single page portfolio`, `long scroll
portfolio`, `portfolio with archive page`, `portfolio with field notes`, `portfolio with inline contact form`,
`studio one page template`, `personal website dark`, `webgl developer portfolio`, `creative coder portfolio`,
`motion designer portfolio`, `installation artist portfolio`, `new media artist portfolio`.

**Scroll and navigation:** `smooth anchor scroll`, `scroll-margin-top fixed header`, `scrollspy active nav`,
`live active nav state`, `active link paper card`, `corner card navigation`, `scroll cue`, `scroll progress
dim`, `scroll driven veil`, `crt veil dark scrim`, `connected vertical scroll`, `full scroll portfolio`,
`single document sections work archive notes studio contact`, `skip to selected work`, `back to top footer
links`, `footer jump links`, `hash link nav`, `anchor nav compact collapse`.

**Visual and tech:** `crt webgl`, `crt shader`, `crt portfolio`, `phosphor shader`, `phosphor glow webgl`,
`rgb aperture grille`, `subpixel rgb grille`, `scanline shader`, `shadow mask crt`, `crt bloom shader`,
`chromatic aberration shader`, `mouse reactive shader`, `glsl fragment shader background`, `three.js full
screen shader`, `canvas texture wordmark`, `blurred giant typography`, `vignette shader`, `film grain shader`,
`crt flicker`, `breathing warmth shader`, `webgl fallback css`, `no webgl fallback`, `scroll veil shader`.

**Layout and UI:** `white corner index card`, `index card portfolio`, `paper white card dark background`,
`collapsible index card`, `grid rows accordion`, `hairline ledger`, `selected work ledger`, `hover preview
plate`, `hover project preview`, `index grid view`, `unboxed grid cards`, `hold to switch`, `press and hold
view toggle`, `click and hold toggle`, `520 ms hold`, `kbd shortcut G`, `ledger to grid morph`, `spring morph
grid`, `archive table`, `experimental archive list`, `capabilities list`, `stack and tools list`, `field notes
inline`, `essay preview`, `note drawer`, `side sheet dialog`, `bottom sheet drawer mobile`, `native dialog
drawer`, `project detail drawer`, `prev next drawer`, `commission similar prefill`, `seeded contact message`,
`inline contact form`, `validated brief form`, `copy email button`, `mailto brief`, `copy brief button`,
`nothing is sent`, `prepared brief panel`, `scroll reveal blur`, `reveal on scroll`, `availability line`,
`Q1 2027 availability`.

**Anti-slop and craft:** `anti ai slop portfolio`, `unslop template`, `no tracked uppercase eyebrows`, `no all
caps labels`, `no decorative numbering`, `no middle dot metadata`, `sentence case ui`, `humanized copy`,
`humanizer copy`, `no fake telemetry`, `no clock widget`, `no kpi strip`, `no saas cards`, `hairline rows`,
`mobile ledger contrast`, `dark scrim gradient`, `contrast 7:1`, `zero cls`, `zero layout shift`, `text-wrap
balance`, `text-wrap pretty`, `tabular nums`, `44px touch targets`, `concentric radius`, `oklch inset
outline`, `hover media query`, `overscroll behavior contain`, `prefers reduced motion`, `static frame reduced
motion`, `lucide-react`, `currentColor icons`, `exit faster than enter`.

**Type and colour:** `azeret mono`, `ibm plex mono`, `mono portfolio`, `technical mono website`, `self hosted
fonts`, `woff2 data uri`, `no google fonts`, `phosphor teal amber palette`, `crt colour palette`, `rgb triad
palette`, `paper white on graphite`, `60-30-10 dark`, `amber mint signal`, `near black editorial`.

**Interactions in detail:** `procedural svg plates`, `generative svg thumbnails`, `no images portfolio`,
`zero raster template`, `unique svg gradient ids`, `clipboard email copy`, `clipboard brief copy`, `inline form
errors`, `aria-invalid`, `aria-describedby`, `close button autofocus`, `escape closes dialog`, `backdrop click
closes`, `focus restore dialog`, `inert collapsed card`, `aria-expanded card`, `aria-current nav`, `aria-live
view`, `reduced motion hold`, `keyboard hold space enter`, `grid hover zoom`, `row hover paper`.

**Search shorthands:** `taro`, `vektor`, `tv2`, `taro v2`, `crt scroll`, `phosphor scroll`, `ledger grid`,
`hold to switch`, `taro vektor template`, `crt react template`, `scroll crt portfolio`.

**Typos and variants to match:** `taro vektor` / `taro vector` / `tarrow vektor` / `taro vekter` / `taro
vectr` / `taro vektor 2` / `taro vektor v2` / `scrollable portfolo` / `scrol portfolio` / `anchhor nav` /
`phosphr` / `phosphour` / `scanline` / `scan line` / `scanlines` / `shadder` / `shador` / `web gl` / `webgl` /
`three js` / `threejs` / `three-js` / `react 18 vite` / `lucide react` / `hold-to-switch` / `holdtoswitch` /
`ledger to grid` / `crt webgl react 18 v2`.

**Non-identifiers (not this build):** no pricing tables, no checkout or cart, no FAQ accordion, no blog CMS or
multi-page router, no downloadable PDF, no Web Audio or sound toggle, no stock photography, no external CDN
fonts, no analytics or trackers, no backend or email sending (the contact form prepares a draft only), no
dark-mode toggle (the palette is a single deliberate dark system), no fake live clock, no fake availability
badge, no decorative index numbering.
