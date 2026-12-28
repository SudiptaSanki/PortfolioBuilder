# Archon CAD — Drafting-Sheet Spatial & Code Checker · Vektor Spatial Lab

One crisp, interactive architectural **drafting sheet** you can point at and drag across. A zero-easing **crosshair** tracks the pointer with a live `X: 0000PX · Y: 0000PX` readout; holding and dragging stretches a translucent **vermilion selection box** whose fill deepens from faint at the origin to deep at the cursor; the moment that box touches a red structural-issue hotspot on the elevation drawing, a **signal-vermilion callout card** pops onto the sheet and stays there until dismissed with `×` or **Reset Sheet**. Below the fold, a scroll-revealed **floor plan** carries three numbered markers (`01`, `02`, `03`) — click one to read a two-line code clause, toggle the dashed **Preview auto-fix** ghost, then press **Apply fix** and watch the drawing update live (corridor wall shifts, door leaf rehangs, stair guard appears).

Built with **Next.js 15 App Router (static export)**, React 19, plain CSS and inline SVG only. No raster images, no icon libraries, no external fonts, no runtime CDNs. Brand **Archon CAD** and studio **Vektor Spatial Lab** are original and fictional; every line of copy, every clause code (`AC-04 §2.1` etc.) and both drawings are original to this template.

> **Reference feeling:** the editorial, cursor-led drafting-sheet rhythm of studio-built architecture-AI sites like *Heron AI by Bearplus* — re-imagined from scratch as an original brand, layout, SVG drawing set, interaction model and copy set. No name, logo, clause reference, drawing or sentence from the reference is reused.

| | |
| --- | --- |
| **Live preview** | **https://95cv6c.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/95cv6c |
| **Sandbox ID** | `95cv6c` (create-only static sandbox, 19 files · 1,009,885 chars) |
| **Source folder** | `templates/archon-cad-drafting-nextjs/` |
| **Stack** | Next.js `15.5.31` App Router · React `19.1.1` · plain CSS (4 stylesheets) · hand-authored inline SVG · zero UI libraries · zero runtime CDNs |
| **Build** | `npm run build` → static `out/` (1.1 MB) · deployed with `archon-verify/deploy.py` via the CodeSandbox Define API as `{"template":"static"}` |
| **Routes** | Single drafting sheet — `#sheet` (hero, Sheet A-101) · `#plan-lab` (Plan Lab, Sheet A-102) · native `<dialog>` demo modal |
| **Hero architecture** | Full-height drafting frame with ruler ticks + registration crosses, 1200×620 elevation line drawing, pointer crosshair, drag-box selection and pinned callouts (no 2-column text/image split) |
| **Verification** | Live Playwright harness `archon-verify/verify.mjs` + `reduced.mjs`: **desktop 96/96 · mobile 94/94 · landscape 94/94 · reduced-motion 19/19**, zero failed checks |
| **Screenshots** | `downloads/archon-cad-drafting-live.png` (1440×900 live hero with drag-box callouts + crosshair) · `downloads/archon-cad-drafting-plan.png` (1440×900 live Plan Lab with preview ghost) |
| **Archive** | No `.zip` produced (per brief). `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` was not touched. |

---

## 1 · Lean pass — what stays and what was cut

The brief asked for **zero info bloat**: one sheet, short surgical labels, no pricing grid, no paragraph walls, no blog, no FAQ blocks.

- **Hero** = meta strip (4 facts) + elevation stage + 3-cell headline bar (2-line `h1`, 4-line copy, one link) + 4-cell tape strip. Nothing else.
- **Plan Lab** = meta strip + one-line `h2` + floor plan with 3 markers + a 3-row check list + one clause card (2-line clause text). Nothing else.
- **Demo dialog** = name, work email, what to check, one button. Nothing else.
- Every hotspot callout is a code label, a title, one two-line note and a dismiss button.
- No multi-card grids, no stats wall, no testimonial logos, no pricing tiers, no long paragraphs anywhere on the page.

---

## 2 · Design language — one drafting sheet from edge to edge

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#F4F2EC` | Drafting-sheet ground, callout text, inverted nav text |
| `--ink` | `#282828` | Crisp charcoal hairlines, type, layout rules, walls, dimensions |
| `--signal` | `#FA3600` | **Only** active callouts, hotspot + plan markers, active states, primary CTA (`Book Demo`, `Apply fix`), focus/selection accents |
| `--ink-80 / 55 / 30`, `--hair` | `rgba(40,40,40, .8 / .58 / .32 / .16)` | Secondary labels and hairline subdivisions |
| Paper grain | inline SVG `feTurbulence` data URI, `multiply` @ 0.42 | Subtle sheet tooth over the whole app (`pointer-events:none`, fixed) |
| Drafting grid | 46 px × 46 px, 4.5 % ink | Faint stage construction grid; also the cell size for the crosshair pen-tick cadence |
| Fonts | **Space Grotesk** variable `300–700` (22 KB) · **Commit Mono** `400` + `700` (21 KB each) | Display/body vs. every coordinate, code, dimension, meta strip and label |

**Drafting-paper chrome:** 4 absolutely-positioned CSS tick **rulers** (10 px cadence) along the inside edges of the sheet frame, 4 corner **`+` registration marks**, a 34 px mono **meta strip** (`SHEET A-101 ◇ SOUTH ELEVATION ◇ 1:50` · `ARCHON CHECK · 24 CLAUSE RULES` · `00 OPEN` + `RESET SHEET ↺`), and a bottom 4-cell **tape** (`GEOMETRY READ 0.8 S` · `CLAUSE LIBRARY 24 RULES` · `AUTO-FIX PREVIEW LIVE` · `SHEET FORMAT DWG · IFC · RVT`).

**Typography:** `h1` "SPOT THE SNAG / BEFORE IT SHIPS." in Space Grotesk 700 at `clamp(2.15rem, 5.1vw, 4.85rem)` with `-0.028em` tracking and `0.9` leading — at 1440×900 the two-line headline fills the left 62 % of the bar exactly, flush-bottom like a title block. All technical labels are Commit Mono uppercase 8–10 px at 0.08–0.13em tracking.

**Top grid nav:** bordered cells `[logo + ARCHON CAD / VEKTOR SPATIAL LAB] [Sheet] [Plan Lab] [Book Demo →] [◫ SOUND OFF]`. Hover/focus **inverts** the cell to ink-on-paper (vermilion for Book Demo) while a 3 px underline bar scales in from the left (`transform: scaleX`). On phones the brand shortens to `ARCHON`, cells tighten, and the sound cell switches to `SFX OFF/ON` — no hamburger, no drawer, nothing to break.

---

## 3 · Sheet A-101 — hero mechanics (`app/components/SheetHero.jsx`)

### 3.1 Fit-to-stage drawing box

The elevation SVG is a fixed `viewBox="0 0 1200 620"`. A `ResizeObserver` measures the `.stage` and sets the `.stage__art` box to `min((w − 2·padX)/1200, (h − 2·padY)/620)` so hotspots (positioned in `%` of the art box) and callouts stay locked to the drawing at **every** viewport and orientation. Under 840 px art width the stage switches to `is-compact` (see §3.5).

### 3.2 Zero-easing crosshair + coordinate readout

- On every `pointermove` / `pointerenter` the handler writes two CSS variables on `.crosshair` (`--cx`, `--cy` in stage pixels) and the text node of `.crosshair__coords` directly through a ref — **no React state, no transition, no rAF lag** — so the 1 px charcoal vertical + horizontal lines and the bordered mono badge (`X: 1019PX · Y: 0394PX`) sit exactly at the pointer on the same frame.
- Before the pointer enters, the readout is literally `X: ---PX · Y: ---PX`; leaving hides the crosshair (`.is-live` removed) and restores the placeholder.
- The badge auto-flips to the other side of the cursor near the right (`x > stageW − 190`) and bottom (`y > stageH − 54`) edges.
- Crossing a 46 px grid cell plays a quiet mechanical pen tick when opt-in sound is on (see §3.7).

### 3.3 Drag-to-box selection

- `pointerdown` on the stage (except on a hotspot button or a callout card) records the origin in stage pixels, calls `setPointerCapture`, and begins rendering `.dragbox`. `touch-action: pan-y` keeps vertical page scrolling alive on phones; `pointercancel` cleans the box if the browser takes over for scroll.
- The box is styled with an inline `linear-gradient(<angle>deg, rgba(250,54,0,0.05) 0%, rgba(250,54,0,0.27) 100%)` whose angle follows the drag vector — **faint at the origin, deeper at the cursor** — plus a 1 px vermilion border and four 7 px corner brackets.
- On every move, `intersectsHotspot()` compares the box rectangle against all four hotspot button rects (6 px inset to require real contact). Any hotspot it touches is appended to the `open` stack **immediately while the box is still being dragged**, and the snap tick plays.
- Release clears the box; callouts remain open. `Escape` dismisses all open callouts. Dismissing one with `×` leaves the others open. **Reset Sheet** clears everything and returns the counter to `00 OPEN`.

### 3.4 Hotspots, callouts and copy

| # | SVG anchor | Code | Title | Two-line note |
| --- | --- | --- | --- | --- |
| `01` | Balcony guard rail, right bay (73.3 %, 51.6 %) | `AC-04 §2.1` | **TERRACE GUARD 980 < 1100** | Guard falls 120 mm short. Raise the rail and add one intermediate bar. |
| `02` | Lantern louvre, centre top (51.7 %, 17.4 %) | `AC-09 §4.3` | **LOUVER FREE AREA 0.71 M²** | 0.49 m² short of schedule. Widen the upper three louver blades. |
| `03` | Entry doors, centre bottom (53.3 %, 74.5 %) | `AC-07 §3.2` | **ENTRY CLEAR WIDTH 840 < 900** | 840 mm clear against 900 required. Rehang the leaf, shift the strike. |
| `04` | Studio window, left bay (32.5 %, 54.2 %) | `AC-05 §1.6` | **GLAZING BELOW SILL LINE** | Sill sits 420 mm off the floor. Add a 900 mm barrier or raise it to 600 mm. |

- Hotspots are real 32×32 px `<button>` elements (touch target included) around a 13 px vermilion square with a 3 px soft ring and a looping `hotPulse` outline; `aria-expanded` reflects whether the callout is open. Opening turns the square ink. Keyboard `Enter`/`Space` opens.
- Callout cards are 210 px signal-vermilion squares with paper text, a paper number chip, the code, a 20 px `×` button, a bold uppercase title, the note, and a mono footer `+ MATCH 0.98 · FIX IN PLAN LAB`. Placement classes (`right-above`, `left-below`, `left-above`) anchor each card beside its hotspot so the four cards never cover each other's hotspot; a `calloutIn` keyframe pops them in with opacity + `scale` (so it never fights the positional `translateY`).
- Every string is original; none of the reference's names, section numbers (e.g. real IBC citations) or sentences appear anywhere (verified by regex over rendered text).

### 3.5 Compact mode (`stage.is-compact`, art width < 840 px)

On phones, short landscape and small tablets the four anchored cards would crowd a 352–650 px drawing, so the JS measurement toggles `is-compact`:

- Cards pin to the bottom edge of the art box, full-width, with the footer hidden and tighter type.
- Because stacked cards would overlap in that position, only the **most recently opened** callout is shown, with a `+N QUEUED` chip in its header; dismissing it reveals the previous one; `Reset Sheet` clears the stack. The `00 OPEN` counter always reflects the true stack size.
- All tap and drag paths still work: tapping a hotspot opens its card; dragging a box triggers the same intersection logic (`hasTouch: true` context taps hotspot 04 in verification and mouse-drags a box across 02 → 01).

### 3.6 Elevation drawing (`app/components/ElevationDrawing.jsx`)

A hand-authored **1200×620** SVG of the fictional *Vektor Archive* pavilion — 187 strokes, 6 dimension/level labels, and `<pattern>` fills for stipple, 45° hatch and fine shadow hatch — organised in named groups:

- Ground line with 48 diagonal ground-hatch ticks, datum triangle `±0.00`, entry steps (5 risers), landing and plinth.
- Three bays between four concrete fins (`300/500/760/962`) rising above a parapet + overhanging roof slab with hatched fascia: left concrete bay with panel joints and a fixed window (issue `04`); centre bay with mullioned double-height glazing, reflection diagonals, entry canopy, double doors and stippled base (issue `03`); right bay with upper glazing, cantilevered balcony slab, **980 mm guard rail** with posts + mid rail and a `980` dimension string (issue `01`), and a lower wall with side door and window.
- Central louvred **lantern** above the roof with 7 louvre blades, 6 mullions and hatched cap (issue `02`).
- Draughting annotation: top width dimension `13 600` with extension lines and ticks, right height dimension `8 440` (rotated), guard dimension `980` (rotated), level flags `+8.44` and `+0.60`, two architectural line trees, and 4 inner registration crosses.

### 3.7 Opt-in Web Audio (`app/lib/sound.js`)

- Nothing is constructed on load. Pressing **Sound Off** in the header creates one `AudioContext` + a master gain at 0.055 and flips `aria-pressed`; the little three-bar meter animates.
- Sounds are tiny oscillator blips with exponential gain envelopes: `pen` (1 900→1 400 Hz square, 28 ms) on crosshair grid crossings, `snap` (880→520 Hz triangle, 60 ms) when a box touches a hotspot or a hotspot opens, `click` (1 320→990 Hz) on dismiss/reset/marker/dialog open, `apply` (660→880 then 1 040→1 320 Hz) on Apply fix / valid demo submit.
- Pressing **Sound On** again disconnects the master and closes the context cleanly (verified: `created === 1`, `closed === 1`).

---

## 4 · Sheet A-102 — Plan Lab (`app/components/PlanLab.jsx`, `FloorPlanDrawing.jsx`)

### 4.1 Scroll reveal

An `IntersectionObserver` (threshold 0.12, −8 % bottom margin, fires once) adds `.is-inview` to the section. CSS then wipes the floor-plan sheet in from the left with `clip-path: inset(0 100% 0 0) → inset(0 0 0 0)` over 0.95 s, fades the room labels in after 0.55 s, and pops the three markers up with a 0.14 s stagger and an infinite `markerPulse` ring (box-shadow only, so it never fights the pop-in transform). Under `prefers-reduced-motion` the section is marked in-view immediately from JS and CSS removes the wipe, delays and pulse.

### 4.2 The floor plan (`viewBox 0 0 900 600`)

A hand-authored ground floor of the *Vektor Archive*: heavy 9 px outer walls with window breaks, 8 px partitions, static door swings (entry, studio, archive), stair treads with direction arrow and break line, atrium planters and benches, grid bubbles `A–D` / `1–3`, a top dimension string, north arrow, room names + areas (`STUDIO 18.2 M²`, `GALLERY 24.0 M²`, `ARCHIVE 12.6 M²`, `LOBBY 14.4 M²`, `ATRIUM 20.8 M²`, `CORRIDOR`, `STAIR`), and pattern fills (dots, 20 px grid, hatch, court chevrons).

### 4.3 Three checks, preview ghost and live Apply fix

| Marker | Clause | Clause text (2 lines) | Preview ghost (dashed vermilion) | Apply fix — live geometry change |
| --- | --- | --- | --- | --- |
| `01` corridor (36.7 %, 56 %) | `AC-07 §3.2` **EGRESS CORRIDOR CLEAR WIDTH** | “Clear width measures 900 mm against a 1 200 mm minimum. Shift the courtyard wall 300 mm south.” | Ghost band y 372→396, dashed wall at y 396, `PREVIEW · 1 200` label | Atrium top wall + corridor-wall group move from `y=372` to `y=396`; corridor floor band grows from 64 to 88 units; the dimension string flips `900 → 1 200` (`data-value 900 → 1200`) |
| `02` door (55 %, 47.7 %) | `AC-11 §5.4` **DOOR SWING BLOCKS EGRESS** | “Leaf swings into the corridor and eats the path. Rehang so it opens into the gallery.” | Dashed rehung leaf (x 460, up to y 230) + dashed arc | Leaf swaps from hinge `(530,300)→(530,370)` to `(460,300)→(460,230)` with matching swing arc, and a dashed Ø1 500 clearance circle appears at the corridor centre (it only fits once 01 is also fixed) |
| `03` guard (81.7 %, 60 %) | `AC-14 §6.1` **STAIR OPENING UNGUARDED** | “Open stair edge has no barrier. Add a 1 100 mm guard along the full opening.” | Dashed guard rail + posts along `(700,372)→(790,372)` | Solid 2.8 px guard rail with 4 posts + end bosses drawn at the stair opening |

**Inspector:** 3-row check list (`OPEN / PREVIEW / FIXED` state per row, ink-inverted when selected) + clause card with vermilion number chip, code, status badge, title, two-line clause, vermilion-bar delta (`CLEAR 900 → 1 200 MM` etc.), a `role="switch"` **Preview auto-fix** toggle, a vermilion **Apply fix →** button that becomes **Revert fix ↺** when fixed, and a hint line (`Suggested fix · …` / `Dashed vermilion = …` / `Sheet A-102 updated · …`).

**Flow details:** preview is disabled once applied; applying clears the ghost and flips the marker to an ink `✓` with a paper halo; `01/3 FIXED` counter updates in the meta strip; **Reset Plan** restores all three checks, dimensions and ghosts; `Revert fix` restores only the active clause. Every change is pure React state handed down to the SVG, so the drawing, dimension strings and accessibility labels update in the same render.

---

## 5 · Book Demo `<dialog>` (`AppProvider.jsx`, `DemoDialog.jsx`)

- Single shared context (`useDemo().openDemo`) opens a native `<dialog>` via `showModal()` from the header CTA (and the footer link). It is styled as a bordered drafting card with ruler ticks across the top, `SHEET A-203 · 20 MIN · NO DECK` tag and a 28 px `×`.
- Focus moves to **NAME** ~60 ms after opening; native focus trapping applies; `Escape` (`onCancel`), the `×`, the backdrop click and the success **Back to sheet** button all close it. Closing resets name, email, focus and validation state after 220 ms so reopening shows a fresh form.
- Fields: `NAME` (text), `WORK EMAIL` (email), `WHAT TO CHECK` (select: *Elevation + plan / Plan lab only / Full sheet set*).
- Validation (custom, `noValidate`): name needs ≥ 2 non-space characters; email must match `/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i`. Invalid submit focuses the first invalid field, sets `aria-invalid="true"`, links `aria-describedby` and renders a `role="alert"` message (`Add a name (2+ letters).` / `Use a full work email, e.g. studio@firm.com`). Errors clear per field as you type.
- Valid submit swaps the form for a confirmation panel: vermilion `✓` stamp, **SLOT HELD**, “Thanks, Mira. Plan lab only is queued for mira@studio.com.”, `REF AC-203 · VEKTOR SPATIAL LAB`, and a close button.

---

## 6 · Architecture, state and test hooks

```
templates/archon-cad-drafting-nextjs/
├─ app/
│  ├─ layout.js                 metadata, inline SVG favicon, viewport theme, AppProvider + header/footer
│  ├─ fonts.css                 Space Grotesk variable + Commit Mono 400/700 as WOFF2 data URIs (86.7 KB)
│  ├─ page.js                   <SheetHero /> + <PlanLab />
│  ├─ lib/
│  │  ├─ data.js                HOTSPOTS (4) · CLAUSES (3) · TAPE (4) — all original copy
│  │  └─ sound.js               opt-in AudioContext singleton + pen/snap/click/apply blips
│  ├─ components/
│  │  ├─ AppProvider.jsx        demo dialog context
│  │  ├─ SiteHeader.jsx         brand, 4-cell grid nav, sound toggle
│  │  ├─ SiteFooter.jsx         3-cell footer (brand, links, meta)
│  │  ├─ SheetHero.jsx          fit-box, crosshair, drag-box, hotspots, callouts, sound
│  │  ├─ ElevationDrawing.jsx   1200×620 hand-authored elevation SVG
│  │  ├─ PlanLab.jsx            reveal observer, markers, inspector, preview/apply/revert/reset
│  │  ├─ FloorPlanDrawing.jsx   900×600 hand-authored plan + live fix geometry
│  │  ├─ DemoDialog.jsx         native <dialog>, validation, success
│  │  └─ usePrefersReducedMotion.js
│  └─ styles/                   globals.css · sheet.css · plan.css · dialog.css
├─ next.config.mjs              output: 'export', trailingSlash: true, images.unoptimized
├─ sandbox.config.json          {"template":"static"}
├─ package.json                 next 15.5.31 · react 19.1.1 · react-dom 19.1.1
└─ README.md
```

**Stable test hooks** (`data-testid` / `data-*`):

- Hero: `sheet-stage` (`data-open-order="02,01"`), `hotspot-01..04` (`aria-expanded`), `callout-01..04` (`data-testid`), `dismiss-01..04`, `drag-box`, `coords`, `open-count`, `reset-sheet`, `stage-hint`, `nav-sheet`, `nav-plan`, `book-demo`, `sound-toggle`, `discover-more`.
- Plan: `plan-svg` (`data-corridor|door|guard = open|fixed`), `marker-01..03` (`data-fixed`), `row-01..03`, `clause-card` (`data-active`), `clause-status`, `preview-toggle` (`aria-checked`, disabled when fixed), `apply-fix`, `corridor-dim` (`data-value 900|1200`), `plan-count`, `reset-plan`; SVG groups `[data-fix-part="corridor|corridor-wall|corridor-dim|door|guard"]` and preview ghosts `[data-preview="corridor|door|guard"]`; `door-clearance`.
- Dialog: `demo-dialog`, `demo-close`, `demo-name`, `demo-email`, `demo-focus`, `demo-submit`, `demo-err-name`, `demo-err-email`, `demo-success`, `demo-done-close`.

---

## 7 · Responsive & reduced motion

| Breakpoint | Behaviour |
| --- | --- |
| **1440×900 (desktop)** | Hero frame is `calc(100svh − header − 16px)` tall; stage flexes to 592 px; art fits 1082×559; anchor-placed callouts; Plan Lab two columns (1.62 fr plan : 1 fr inspector). Zero horizontal overflow; hero finishes in the first viewport (tape ends at y ≈ 899). |
| **390×844 (phone)** | Header 52 px; brand shortens to `ARCHON`; nav cells stay as four bordered cells (Sheet · Plan Lab · Book Demo · SFX OFF) with no overlap and no drawer; meta strips drop the scale column; stage is `clamp(220px, 55vw, 370px)`; headline stacks above copy; tape becomes 2×2; Plan Lab stacks plan over inspector; compact callouts (`is-compact`, art 352 px) with queued stack chips. |
| **844×390 (landscape)** | 46 px header; 26 px meta; 280 px stage (art ≈ 478×247, compact callouts); bar stays two columns with smaller headline; tape returns to 4 columns; page scrolls vertically, zero horizontal overflow. |
| **`prefers-reduced-motion: reduce`** | Global near-zero animation/transition durations, `scroll-behavior: auto`; hotspot ring, meta dot and plan marker pulse are suppressed; the plan is marked in-view immediately and its `clip-path` wipe is removed; callout/dialog/clause animations collapse to instant. Crosshair, drag-box, callouts, preview/apply/revert, dialog validation and audio toggle all remain fully functional. |

---

## 8 · Verification — what was actually driven

Harness: `archon-verify/verify.mjs` (Playwright, `VP=desktop|mobile|landscape`, mobile uses `hasTouch: true` and taps) and `archon-verify/reduced.mjs` (own browser process, `reducedMotion: 'reduce'`). Run with `./run.sh verify.mjs` (local default `http://127.0.0.1:4416`, or `URL=https://95cv6c.csb.app`). Results saved to `archon-verify/verify-<vp>.json`; deploy record `archon-verify/deploy.json`; 56 local/live shots in `archon-verify/shots/`.

| Mode | Viewport | Live result (`https://95cv6c.csb.app`) | Local `out/` (pre-final harness) |
| --- | --- | --- | --- |
| Desktop | 1440×900 | **96 passed · 0 failed** | 95 / 0 |
| Mobile (touch) | 390×844 | **94 passed · 0 failed** | 93 / 0 |
| Landscape | 844×390 | **94 passed · 0 failed** | 93 / 0 |
| Reduced motion | 1440×900, `reduce` | **19 passed · 0 failed** | 19 / 0 |

What the suites check, per mode:

- **Document & assets:** title, single `h1` = “SPOT THE SNAG BEFORE IT SHIPS.”, no `Heron` / `Bearplus` / `IBC` copy, React hydration, zero horizontal overflow at top, mid and bottom, self-hosted fonts loaded (`Space Grotesk` 500/700, `Commit Mono` 400/700), document contains zero external `<link>/<script>/<img>` — only font families in `document.fonts` are Space Grotesk + Commit Mono. (On live, the CodeSandbox preview shell itself injects an Inter stylesheet for its badge and loads `codesandbox.io` banner scripts; those are host-injected, hidden for deliverable screenshots, and excluded from the app-request check.)
- **Header/nav:** brand and nav cells never overlap; 4 cells visible inside the viewport with ≥ 40 px height; `Sheet → #sheet`, `Plan Lab → #plan-lab`; brand SVG; 4 ruler strips + 4 registration marks; meta strip text; Reset Sheet visible.
- **Hero drawing:** SVG maintains 1200:620, > 120 strokes and ≥ 5 dimension labels, 4 hotspots 32×32 px inside the art, `aria-expanded` initially false, pulse ring animation running (or suppressed under reduced motion).
- **Crosshair:** placeholder `X: ---PX · Y: ---PX` before entry; after a pointer move the readout matches `X: NNNNPX · Y: NNNNPX`; the vertical line centre and label match the pointer X within 1.5 px and the label Y matches within 1.5 px (1:1, no easing); moving again changes the readout; `is-live` and opacity 1.
- **Drag-to-box:** mid-drag `.drag-box` exists with > 40 px sides, signal border and a `linear-gradient` containing both `rgba(250, 54, 0, 0.05)` and `rgba(250, 54, 0, 0.27)`; touching hotspots 02 then 01 opens `02 OPEN` with both `aria-expanded`; on desktop both anchored callout cards render fully inside the stage in `rgb(250,54,0)` / `rgb(244,242,236)` with the right code/title/note; on compact the latest card shows with `+1 QUEUED`. Box clears on pointer-up. `×` dismisses one card (revealing the queued one in compact); `Reset Sheet` clears all; tap/click hotspot 04 opens `AC-05 §1.6`; `Escape` dismisses; hint text updates.
- **Audio:** `aria-pressed` false on load and `AudioContext` count 0; toggling on creates exactly one context and opens hotspot 03 + dismiss with zero errors; toggling off closes it (`created 1 / closed 1`).
- **Plan Lab:** scrolls into view, `is-inview` applied, sheet `clip-path` resolves to inset 0, markers opacity 1 with `markerPulse`, labels visible, no overflow; heading/meta/3 markers `01,02,03`; default clause `01` `AC-07 §3.2`; corridor dim `900`; marker 02 click → `AC-11 §5.4`, `aria-pressed` + row selected; preview ON → `[data-preview="door"]` ghost, status `PREVIEW`, `is-preview`, drawing state stays `open`; preview OFF removes ghost; preview + **Apply fix** → door leaf `x1` changes `530 → 460` (`y2 < 300`), state `fixed`, ghost gone, clearance circle present, marker `✓` with ink fill `rgb(40,40,40)`, row + badge `FIXED`, count `1/3 FIXED`, button becomes `Revert fix ↺`, preview switch disabled; **Revert** restores `x1=530`, `0/3 FIXED`; corridor row → preview → apply → wall `y 372 → 396`, floor band height 88, dimension `1 200` / `data-value 1200`; marker 03 → `AC-14 §6.1`, guard absent (1 hairline) → preview ghost → apply → 2 lines + 1 posts path, state `fixed`, count updates; keyboard `Enter` on marker 02 and `Space` on the switch work; **Reset Plan** restores `open` on all three, `900`, `0/3 FIXED`, no ghosts.
- **Dialog:** opens as `:modal`, name focused, fits viewport; empty submit shows both inline errors, `aria-invalid` on both, focus on name, no success; name + `mira@studio` → only email error, focus on email, name error cleared; valid email + `Plan lab only` + submit → `SLOT HELD` with name, email and focus; **Back to sheet** closes; reopening shows a fresh empty form; `Escape`, backdrop click at (4, vh−4) and `×` each close; footer asserts 3 cells, links and meta; full-page zero horizontal overflow; console clean (app errors only; live `phishing`/host-noise filtered).
- **Reduced motion:** scroll-behavior auto; hotspot ring and meta dot ≤ 1 ms; plan marked in-view before scrolling; sheet `clip-path: none`; markers visible with `animation: none`; labels visible; crosshair readout still updates; drag box still opens two callouts with ≤ 1 ms animation; `×` and Reset work; marker 03 preview + Apply fix updates the SVG and count; dialog opens modal with suppressed animation, validation fires, Escape closes; no overflow; console clean.

**Deliverable live screenshots** (captured from `https://95cv6c.csb.app` at 1440×900 after hiding the CodeSandbox badge iframe; state asserted before each capture):

- `downloads/archon-cad-drafting-live.png` — hero after a drag-box selection: `02 OPEN`, callouts `01` + `02` pinned, crosshair live with `X: 1019PX · Y: 0394PX`, data strip and tape visible, zero errors.
- `downloads/archon-cad-drafting-plan.png` — Plan Lab aligned under the header: marker `02` selected, `PREVIEW`, dashed vermilion rehung-door ghost visible, plan revealed, zero errors.

---

## 9 · Accessibility notes

- Skip link; one `h1` (hero), one `h2` (Plan Lab title), `h3` for callout + clause titles; the dialog uses `aria-labelledby="demo-title"`.
- Hotspots are real buttons with descriptive `aria-label` (“Open issue 01: TERRACE GUARD 980 < 1100”) and `aria-expanded`; focus-visible draws a 2 px ink ring around the vermilion square.
- Plan markers are buttons with `aria-pressed`, `aria-label` including “(fixed)”, visible ink/paper inversion and ✓; inspector rows use `role="tab"` + `aria-selected`; preview is `role="switch"` with `aria-checked` and `disabled` when applied.
- `<dialog>` uses native `showModal()` focus management and focus return; invalid fields set `aria-invalid`, `aria-describedby` and `role="alert"` messages; focus moves to the first invalid field.
- Sound is opt-in and labelled with a state-dependent `aria-label`; nothing plays before the user asks.
- `prefers-reduced-motion` removes all decorative motion while keeping every interaction functional; `touch-action: pan-y` on the stage keeps vertical scrolling intact on phones.
- Touch targets ≥ 30 px for hotspots / markers and ≥ 40 px for header cells on phones.

---

## 10 · Build & CodeSandbox deployment

```bash
cd templates/archon-cad-drafting-nextjs
npm install            # next 15.5.31 · react 19.1.1
npm run build          # → out/ (single page + 404 + _next chunks, ~1.1 MB)
python3 /workspace/archon-verify/deploy.py --dry   # list the 19 text files
python3 /workspace/archon-verify/deploy.py         # Define API → sandbox id → archon-verify/deploy.json
```

- `next.config.mjs`: `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`. `sandbox.config.json` is `{"template":"static"}`; no `package.json` is uploaded (plain static template).
- **Single route**, so no route flattening is needed: `index.html`, `404.html`, `_next/static/**/*.js|*.css` and `sandbox.config.json` are the whole deployment (19 files, 1,009,885 chars). Fonts are already WOFF2 data URIs inside the CSS bundle; grain, favicon, select chevron and every drawing are inline SVG/data URIs — there are **no binary assets** to inline.
- In this workspace, `next build` occasionally hits host-wide fork limits when other tasks are running; the helper loop in the verify notes simply retries with `rm -rf .next` and `UV_THREADPOOL_SIZE=2`. In a normal environment the build takes ~5 s.
- CodeSandbox first visits show the host's one-time “Yes, proceed to preview” gate and its own badge iframe + Inter stylesheet; both are host chrome, not part of the app.

---

## 11 · Keywords & typo-alias index

**Primary keywords:** Archon CAD, ArchonCAD, Archon Cad, Vektor Spatial Lab, drafting sheet, drafting-sheet, architectural drafting sheet, drafting sheet template, spatial and code checker, spatial code checker, code checker template, building code checker, plan checker, plan review, code compliance, clause markers, clause inspection, elevation drawing, architectural elevation, architectural floor plan, interactive floor plan, floor plan assembly, plan lab, sheet A-101, sheet A-102, crosshair cursor, crosshair coordinates, coordinate readout, drag to select, drag-box selection, marquee selection, selection box, hotspot callouts, vermilion callout card, callout pins, scroll-reveal floor plan, clip-path reveal, auto-fix preview, apply fix live, revert fix, reset sheet, reset plan, native dialog, demo booking modal, form validation, opt-in Web Audio, drafting pen tick, snap tick, paper grain, ruler ticks, registration marks, registration crosshairs, hairline grid, red-orange accent, vermilion `#FA3600`, paper `#F4F2EC`, charcoal `#282828`, Swiss technical drawing, blueprint UI, schematic UI, architectural sheet UI, mono labels, Commit Mono, Space Grotesk, self-hosted WOFF2, no Google Fonts, inline SVG, Next.js 15 template, Next.js App Router static export, React 19 template, CodeSandbox Define API, `csb.app`, static sandbox, lean template, short-copy template, visual-first template, zero info bloat, zero horizontal overflow, prefers-reduced-motion, accessible dialog.

**Common typos & aliases:** archon cadd, archon cat, arkon cad, arkhan cad, archon cad template, archon draft, archon drafting, arcon cad, arcon drafting, vecktor spatial lab, vector spatial lab, vektor spatial, spatial & code checker, spatial and code check, code chekcer, code cheker, code checkr, plan cheker, drawing checker, draftting, draftin, draughting, draughting sheet, drafing sheet, drafting sheat, drafting sheeet, drafting sheet templete, tempalte, architetural drafting, architecture draft sheet, architechture drawing, elevaton, elevasion, floorplan template, floor plan chekcer, floor plan cheker, interaktive floor plan, interactive floorplan, crosshair cursr, crosshair curser, crosshairs, cordinates, coordinates readout, x y readout, drag box, dragbox, drag-selection, marquee box, selection rectangle, hotspot callout, hot spot, callout card, vermillion, vermilion orange, signal orange, red orange accent, `#FA3600`, `#F4F2EC`, paper and ink, drafting paper texture, paper grain, drafting paper texture, ruler ticks, tick marks border, corner crosshairs, plus corner marks, scroll reveal, clip path wipe, clip-path wipe, plan marker, numbered markers, clause card, code clause, preview toggle, preview auto fix, auto-fix ghost, dashed preview, apply fix button, revert fix, reset sheet button, reset plan, fix corridor width, door swing fix, guard rail fix, stair guard, egress corridor, corridor clear width, door swing obstruction, clearance circle, floor plan SVG, elevation SVG, architectural SVG, hand-authored SVG, no images template, no photos template, AEC template, architecture AI landing page, architecture tool landing page, CAD tool template, BIM template, Revit-friendly copy, Rhino-friendly copy, Archicad-friendly copy, drafting studio site, architect portfolio alternative, construction check template, permit check template, building check template, modal dialog validation, native dialog element, showModal, demo modal, email validation, form errors, focus management, opt in audio, web audio ticks, sound toggle, sound off by default, reduce motion, reduced motion support, no horizontal scroll, 0px overflow, mobile drafting sheet, landscape drafting sheet, nextjs 15 static exprot, nextjs static export template, codesandbox deploy, csb app, define api, self hosted fonts, woff2 data uri.

---

## 12 · Credits & files

- **Archon CAD** and **Vektor Spatial Lab** are fictional; every name, clause code (`AC-xx`), label, title, note, headline and sentence is original to this template. No reference-site text, logo, building drawing or code citation is used.
- Fonts: **Space Grotesk** (SIL OFL) and **Commit Mono** (SIL OFL), embedded as local WOFF2 data URIs — no network font loading.
- All artwork is hand-authored inline SVG (elevation 1200×620, plan 900×600, favicon) plus CSS gradients; no stock images or raster assets.
- Build & verification artifacts: `templates/archon-cad-drafting-nextjs/` (source + `out/`), `archon-verify/` (`deploy.py`, `deploy.json`, `verify.mjs`, `reduced.mjs`, `liveshot.mjs`, `run.sh`, `measure.mjs`, `serve.mjs`, `verify-{desktop,mobile,landscape,reduced}.json`, `shots/`), `downloads/archon-cad-drafting-live.png`, `downloads/archon-cad-drafting-plan.png`.
- No `.zip` archive was created for this task; `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` was not edited.
