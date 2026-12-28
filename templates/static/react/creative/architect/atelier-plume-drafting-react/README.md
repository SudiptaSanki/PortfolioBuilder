# 🖋 Atelier Plume — Spatial & Exhibition Design Studio · Cobalt Drafting 3D Stage (React 18 + Vite 5.4 + Three.js r170)

**Category: Business / Architecture & Exhibition Studio Portfolio** · **Template ID:** `atelier-plume-drafting-react`

**Atelier Plume** is a quiet, usable portfolio template built as one live **graph-paper drafting sheet**. A modular exhibition pavilion floats over the grid as a cobalt ink-wash 3D model; the headline, a single line of copy and two handwritten pencil notes sit around it. Visitors drag to orbit, switch between **Ink Wash**, **Drafting Lines** and **Redline Review** from three plain text links in the corner, and open one of five numbered pins (`01–05`) to read a commission case sheet. Below the fold: the commission register with schematic plan drawings, studio / leadership / process / recognition, and a native `<dialog>` **Project Brief & Consultation** form with validation and a confirmation state.

Nothing was copied from `illoca.unseen.co` except the *feeling* of a paper drafting sheet: the brand, five commissions, three leaders, process, awards, press lines, copy, plan drawings and 3D model are all original and fictional.

> **Hook:** *Space, drawn to scale.* — a pavilion study you can turn, re-draw as a blueprint, mark up in redline, and read as five commissions.

| | |
|---|---|
| **Live preview** | **https://jnfqc4.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/jnfqc4 |
| **Sandbox ID** | `jnfqc4` — create-only static sandbox, **4 files / 986,626 chars** (`index.html` 1,171 B · `assets/index-atCYkP1K.js` 722,141 B · `assets/style-DyJODRPB.css` 263,502 B · `sandbox.config.json`) |
| **Stack** | React 18.3.1 · ReactDOM 18.3.1 · **Three.js r170** (custom GLSL ink shader + EdgesGeometry linework) · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · hand-written CSS (6 files, 3,186 lines) · four self-hosted WOFF2 families inlined as data URIs |
| **Source folder** | `templates/atelier-plume-drafting-react/` (31 source files, 6,500 lines incl. HTML/config) |
| **Build** | `npm install && npm run build` → `dist/` (1 JS + 1 CSS bundle, `base: './'`) |
| **Verification harness** | `atelier-plume-verify/` — `verify.mjs`, `pngstats.mjs` (PNG pixel check), `deploy.py`, `deliver-shots.mjs`, `run.sh`, `run-one.sh`; JSON reports `verify-local-*.json` + `verify-live-*.json`; screenshots in `shots/` |
| **Local checks** | **311 / 311 PASS** — `1440×900` (80), `390×844` (74), `844×390` (74), `prefers-reduced-motion` (83) · **0 failed · 0 app errors · 0 px overflow · CLS max 0.0182** |
| **Live checks** | **311 / 311 PASS** on **https://jnfqc4.csb.app/** — same four profiles, same gates (mode hashes, drag orbit + azimuth readout, pins → case sheets, brief validation → reference → edit → copy, drawer, reduced motion) · **CLS max 0.0182** |
| **Delivery screenshots** | `downloads/atelier-plume-drafting-live.png` (1440×900, live hero — Ink Wash) · `downloads/atelier-plume-drafting-model.png` (1440×900, live hero — Redline Review alternate mode) |
| **Archive** | **No `.zip` produced** (per brief). |

---

## 1 · Search terms & typo aliases (for the studio's template finder)

**Primary keywords:** atelier plume · atelier plume studio · spatial design studio · exhibition design · exhibition designer portfolio · pavilion design · museum gallery fit-out · touring exhibition · architecture studio portfolio · drafting sheet · graph paper website · blueprint aesthetic · cobalt blue · ink wash · 3D architectural model · three.js portfolio · react portfolio template · interactive floor plan · commission register · redline review · architectural model viewer · business portfolio · Nantes · French design studio.

**Style & era:** graph-paper drafting sheet · drafting-table aesthetic · architectural blueprint · technical drawing / CAD sheet · editorial Swiss-grid modernism · cobalt ink-wash illustration · redline markup · pencil annotation · clean minimal portfolio · paper-grid UI · model-making studio.

**Typo aliases & misspellings (tested search strings):**
`atelier plum` · `atelierplume` · `atelier-plume` · `atelier plume drafting` · `illoca` · `illoca unseen` · `unseen.co drafting` · `illoca style template` · `graph paper portfolio` · `graphpaper website` · `graph-paper template` · `drafting website` · `drafting portfolo` · `drafting portofolio` · `blue print website` · `blueprint portfolo` · `blue print studio template` · `cobalt portfolio` · `cobolt blue website` · `inkwash 3d` · `ink-wash website` · `architect portfolo` · `architecht studio template` · `archetect portfolio` · `architecure studio` · `exibition designer` · `exhibtion design portfolio` · `exibit design` · `3d studio website` · `3d architecural model` · `interactive 3d portfolio react` · `pavillion design studio` · `floorplan portfolio` · `redline architect` · `draughting sheet` · `space drawn to scale` · `pavilion study 07` · `maree haute` (inner project).

**Explicitly related reference (aesthetic only, nothing reused):** `illoca.unseen.co` — the paper-grid + oversized grotesk + cobalt illustration feeling. No name, logo, wording, project or image from that site appears in this template.

---

## 2 · Brief → delivery map

| Brief line | Delivered |
|---|---|
| **Anti-Formula Rule**: zero `background photo + cutout + 6-plate grid` | Zero photos, zero cutouts, zero six-plate grid. Every visual is procedural Three.js geometry, hand-authored inline SVG plan drawings, or CSS. |
| **Visual system**: `#F4F7FC` paper, `#1E4ED8` cobalt grid & ink wash, `#111827` graphite line, `#DC2626` redline | CSS tokens in `src/styles/tokens.css`; 20 px cobalt micro-grid + 100 px major grid across the whole page; cobalt toon shader + dark cobalt edges; red only for redline mode, active text underline, CTAs and handwritten arrow strokes. |
| **Expressive non-AI typography** | **Space Grotesk** 300–700 (headline + UI), **Fraunces** 100–900 (serif accents: preview titles, studio lead, press quotes, dialog subtitles), **Caveat** 400–700 (handwritten pencil notes), **JetBrains Mono** 400–800 (coordinates, sheet stamps, small labels). All four self-hosted as WOFF2 data URIs — **0 Google Fonts requests** from our document (live check ignores the CodeSandbox preview overlay, which injects its own Inter font into the page). |
| **Signature 1 — full-bleed Three.js cobalt ink-wash 3D pavilion** | `src/lib/pavilionStage.js` (921 lines): a modular exhibition pavilion — slab, diagonally cutaway roof with 3 lantern skylights, sloped cutaway left/right walls with bay pilasters + glass slits + porthole, 5 columns + front/diagonal beams, entrance steps + gateway, terrace deck, 4-step stair + handrails, 6 plinths with glass vitrines, turned vessels, standing ring, scale models, terrace bench + viewing frame, bench and soft cobalt ink-wash pool — rendered floating over the CSS graph grid (`alpha: true` canvas). |
| **Signature 2 — render mode switcher** | Three plain text links in the hero footer, monospace uppercase: **Ink Wash** (custom toon shader: 3 cobalt bands, paper rim, print grain), **Drafting Lines** (pale occluding ghost faces + crisp cobalt edges with hidden-line removal), **Redline Review** (structure turns red — roof, columns, beams, stair, deck, frames — shell ghosts to 5 % blue, dashed visitor circulation with 9 direction arrows + travelling marker, 4 red dimension lines). Plus a quiet `reset` link. |
| **Signature 3 — live X/Y & scale HUD, orbit/drag, pins** | Orbit via pointer drag (θ/φ with clamps), wheel zoom, keyboard arrows / `+ -` / `0 r` on the focused canvas, gentle 0.055 rad/s auto-orbit that pauses during drag. **Whisper-quiet edge readout** bottom-right: `1:50 · X 420.5 · Y 297.0 · AZ 047°` — live A1 (841×594 mm) cursor coordinates plus the camera azimuth, all in one 9.5 px monospace line with no card or box (X/Y/AZ hidden on touch). Pins `01–05` are HTML buttons projected every frame from 3D anchor points (`Vector3.project`), clamped inside the stage; hover shows the commission name; click opens its case sheet. |
| **Signature 4 — handwritten SVG pencil annotations draw in on scroll** | Title swash under “to scale.”; “start on paper, always” + curled arrow; “drag to turn it” + arrow; section notes for Commissions, Studio and Brief. All use `pathLength="1"` + `stroke-dashoffset` transition, triggered by `IntersectionObserver` (`.is-in`) or the hero ready flag; instant under reduced motion. |
| **Signature 5 — unique chrome** | **Drafting compass arc sweep preloader** (three arcs draw, needle sweeps, 000→100 counter, split-sheet curtain 0.62 s; waits for the first 3D frame; skipped under reduced motion); **CAD crosshair cursor** (two viewport-wide hairlines + aperture box, desktop fine-pointer only, hidden on touch, no trailing label); **quiet corner navbar** with four plain text sheet tabs `01 Model · 02 Commissions · 03 Studio · 04 Brief` and a scroll-spy underline, `Index` text trigger + sheet drawer on mobile. |
| **Usable portfolio depth** | 5 commissions each with subtitle, sector, city, area, build cost, budget band, timeline, year, status, blurb, 2–3 sentence description, 5 scope/deliverables, 4 named materials with colour chips, outcome line and an original schematic plan drawing (`PlanDrawing.jsx`, five variants). Leadership bios (3 people + nine-person note), four real studio stats, five-phase process, four awards, three press quotes. |
| **Working `<dialog>` Project Brief & Consultation** | Native `<dialog>` with 9 fields (7 required): name, organisation, email, site city, project type, budget band, area, target opening, notes. Client-side validation with inline `role="alert"` messages and `aria-invalid`; errors clear live while typing. Valid submit shows confirmation with `AP-YYYY-NNNN` reference, summary, **Copy details** (clipboard + fallback → `Copied ✓`), **Edit brief** (values preserved), **Close**. Pre-filled when opened from a case sheet (“Brief a project like this”). Escape, × and backdrop click close and always release the scroll lock. |
| **Copy standard** | Short, concrete, plain studio voice — areas, weeks, materials, money, visitor numbers. No contrast formulas, no triads, no sales words. |
| **Deep analytic README** | This file. |

---

## 3 · Page anatomy

| # | Section | Anchor | What lives there |
|---|---|---|---|
| — | **Preloader** | overlay | Compass SVG arcs draw, needle sweep, `Atelier Plume`, `DRAWING SHEET A-01 · PAVILION STUDY 07 · 1:50`, percentage counter, two sheet panels slide apart. Never rendered under `prefers-reduced-motion`. |
| 1 | **Hero — Sheet A-01** | `#model` | Eyebrow line (`Atelier Plume · Spatial & Exhibition Design · Nantes`), headline **“Space, drawn to scale.”** with red pencil swash, one line of copy + one underlined text link, two handwritten notes, the full-bleed 3D pavilion, five projected pins, text mode links + `reset`, edge readout `1:50 · X · Y`. On touch: copy block on top, stage fills the rest of `100svh`. |
| 2 | **Commissions — Sheet A-02** | `#commissions` | `Five rooms on the commission register.` Register list of 5 rows (No. / Commission / City / Area / Year / ↗) + sticky preview plate with the active commission's plan drawing, title, blurb, 4 facts, 3 scope lines, CTA. Hover or focus a row to switch the plate; click to open the case sheet. On ≤900 px the plate hides and each row carries a small plan thumbnail. |
| 3 | **Studio — Sheet A-03** | `#studio` | Statement (Fraunces lead + 2 paragraphs), sector tags, team note; leadership card (3 people with monogram discs); 4-cell stats strip (`34`, `11`, `€19M`, `9`); five-phase process rail with hover accent; recognition & press columns (4 awards, 3 quotes). |
| 4 | **Brief — Sheet A-04** | `#brief` | `Bring us a room and a reason.` Three-step “what happens next” list + honest fit note; title-block card with email, address, hours, next intake, red **Open the brief sheet ↗** button and `1:50` stamp. |
| — | **Footer** | — | Two lines: brand + 4 link buttons / © line + “Drawn in Nantes · 1:50”. |
| — | **Sheet drawer** (≤900 px) | overlay | Right-hand panel width `min(88vw, 390px)`, header, four numbered links with notes, brief CTA, contact block; focus moves to close, focus trap, Escape/backdrop close, focus restore, scroll lock, `overflow-y: auto` so it scrolls on 390 px-tall landscape. |
| — | **Case sheet `<dialog>`** | native | Stamp bar (`COMMISSION 03 · SHEET C-03`), status chip, close ×; title, subtitle; plan drawing (max 590 px); description; 6-cell facts grid (hairline-gap grid); scope list (numbered) + materials chips + outcome; footer with **Brief a project like this ↗** and **Back to the sheet**. |
| — | **Brief `<dialog>`** | native | Form / confirmation states as described above. |

---

## 4 · The 3D stage (`src/lib/pavilionStage.js`)

### 4.1 Model construction (1 unit = 1 m, footprint 10.4 × 7.2 m)
- **Slab** `10.4 × 0.28 × 7.2` + recessed sub-base; **terrace deck** `2.6 × 0.72 × 3.4` at the rear right.
- **Roof plate** — `ExtrudeGeometry` polygon with a diagonal cutaway corner `(1.9,-0.7) → (-0.5,1.9)`, overhanging the hall walls by 0.4 m, 0.18 m thick, eaves fascia rails.
- **Three skylight lanterns** — four frame bars, mullion and a glass pane each (categories: `struct` + `glass`).
- **Cutaway walls** — back wall in two runs (full-height + 1.15 m low cutaway), terrace parapet, sloped right wall (2.7 → 1.3 m), sloped left wall (2.7 → 1.45 m), three bay pilasters following the wall slope, two glass slits, a torus porthole.
- **Structure** — five 0.16 m square columns with base plates, front beam, diagonal tie beam (rotated to fit), entrance stair (3 steps) to a gateway with lintel and tie, terrace stair (4 risers, 0.144 m), six rail posts + two sloped handrails.
- **Plinths & exhibits** — square plinth + glass vitrine + lathe vessel; tall slender plinth + tall vessel; long low plinth with block model, sphere and disc; small plinth + standing torus ring; hall table with two vitrines and two vessels; hall plinth; terrace bench; viewing portal frame.
- **Ink pool** — a 256 px canvas radial-gradient texture on a 8.4 × 5.6 ellipse at `y = -0.62` (Ink Wash 0.9 opacity, Drafting Lines 0.32, hidden in Redline).
- **Redline extras** — `CatmullRomCurve3` visitor route (24 waypoints) as a `LineDashedMaterial` line, 9 cone arrows aligned to the tangent, a travelling dot + pulsing ring, and four `dimLine()` dimension chains with architectural diagonal ticks (roof span, two terrace dims, roof depth).

### 4.2 Materials per mode
| Mode | Surfaces | Edges | Extras |
|---|---|---|---|
| **Ink Wash** | 5 shared `ShaderMaterial`s (`floor` `#FAFCFF/#D2DFF9/#9FB8EF`, `shell` `#F4F8FF/#B7CAF3/#5E80DB`, `plinth`, `struct` `#A9C0F4/#2C59DD/#14379D`, `exhibit`) + translucent glass. Shader: 3-band cobalt toon ramp with soft smoothsteps, back-face normal flip, Fresnel-ish paper rim, 72 %-scale hash grain, `#include <colorspace_fragment>`. | `#15307E` at 0.52, `depthWrite: false` | gradient pool visible |
| **Drafting Lines** | Pale occluding ghost faces `#EDF3FF` (floor `#E3EDFF`) at 0.62/0.78 with `depthWrite: true`; glass 0.16 | `#1B46C8` at 0.96, renderOrder 3 (lines drawn after ghost faces → hidden-line removal via depth test) | faint pool 0.32 |
| **Redline Review** | `struct` = solid `#DC2626` 0.86; everything else a 5.5 % cobalt ghost with `depthWrite: false` so the route reads through | structure `#B91C1C` 0.95; others blue 0.30 | dashed route + arrows + marker + dimension chains visible |

### 4.3 Camera, pins, performance
- Perspective 27° FOV, radius fitted from aspect: desktop `max(14.8, 21.8/aspect)`, touch `max(10.4, 14.4/aspect)` world units visible height; camera looks at `(0, 1.02, 0)`; on wide screens `setViewOffset(-0.095w, -0.162h)` drops the model into the lower right so the headline keeps empty paper.
- Defaults: azimuth 0.62 rad (≈ 36°), polar 1.06 rad, zoom 1 (wheel 0.78–1.22), polar clamps 0.70–1.31. Auto-orbit 0.055 rad/s resumes 2.2 s after a drag ends; model bobs ±0.035 units.
- Pins: each anchor is transformed by `pavilion.matrixWorld`, projected, clamped to 22 px margins, written as `translate3d` only when the rounded string changes; `data-visible="0"` hides off-axis pins.
- Loop: `requestAnimationFrame` always scheduled, early-returns when the stage is off-screen (`IntersectionObserver`) or the tab is hidden. DPR capped at 1.5. Reduced motion: single synchronous first frame, then on-demand renders only (mode switch, drag, wheel, keys, reset, resize) — verified `frames` stays flat while idle.
- WebGL fallback: if renderer creation throws, `data-webgl="0"` + `.no-webgl` shows an inline SVG axonometric line drawing and the stage API becomes a no-op.
- Test hooks: `canvas.dataset.{frames, mode, az}`, `host.dataset.{webgl, ready, mode, frames, dragging}`, `hero.dataset.mode`.

---

## 5 · Interaction details

- **Preloader** — renders only when not reduced. Progress reaches 100 % in 0.9 s; leaves 110 ms later once the stage has signalled its first painted frame; curtain 0.66 s; parent unmounts it and sets `data-ready="1"`. `html.is-loading` locks scroll.
- **Crosshair** — `Crosshair.jsx`, enabled only when `(hover: hover) and (pointer: fine)`. Updates `--mx/--my`, writes live mm coordinates into every `[data-sheet-x]` / `[data-sheet-y]` (hero edge readout). Aperture rotates & turns red while pressed. No tag follows the pointer — coordinates stay whisper-quiet at the sheet edge.
- **Drawer** — opens from the mobile `Index` trigger; `aria-expanded`, `aria-controls`, `role="dialog"`, `aria-modal`; Tab loops inside the panel; Escape / backdrop / close button / link click all close; resize to ≥900 px auto-closes; scroll lock via `drawer-open` class with scrollbar-width compensation.
- **Dialogs** — native `showModal()`. Scroll lock is a single `dialog-open` class; `close` listeners ignore stale events when a new sheet was already reopened, so switching case sheet → brief sheet in one click never races. Backdrop click (`e.target === dialog`) closes. Focus goes to the close button / first field and returns to the invoker on close.
- **Brief form** — validation rules: name ≥2 chars; email regex; type & budget required; city required; area numeric 20–50,000 m² (accepts comma decimals); notes ≥20 chars; opening optional. First invalid field receives focus. After a valid submit the reference is `AP-<current year>-<4 digits>`; confirmation copy includes the “Regarding …” line when prefilled from a commission.
- **Register** — 5 native buttons; `mouseenter` / `focus` update the preview plate; preview plan remounts per commission (`key`) so the `pl-draw` stroke animation replays. Mobile rows show 52 px plan thumbnails.

---

## 6 · Design tokens & type

| Token | Value | Use |
|---|---|---|
| `--paper` / `--paper-2` / `--paper-3` | `#F4F7FC` / `#FAFCFF` / `#E9F0FB` | Sheet ground, cards & dialogs, soft fills |
| `--ink` / `--ink-2` / `--ink-3` | `#111827` / 74 % / 64 % | Headline + rules / body / secondary labels |
| `--cobalt` / `--cobalt-deep` | `#1E4ED8` / `#12328F` | Grid, ink wash, active tabs, serif accent words, links |
| `--red` / `--red-deep` | `#DC2626` / `#A81B1B` | Redline mode, active underline, CTA, hand-drawn arrow strokes |
| Grid | 20 px `rgba(30,78,216,.055)` + 100 px `rgba(30,78,216,.115)` | Four-layer CSS background on body and panels |
| Radius | 2 px on buttons/labels, circles only for pins & monograms | Flat drafting-card geometry |
| Motion | `--ease: cubic-bezier(.22,.7,.2,1)`; most transitions 0.2–0.4 s | No bouncy or decorative loops except compass needle + pin-free status |

Type scale: hero `clamp(2.7rem, 6.9vw, 6.5rem)` / 0.89 l-h / −0.045 em; section titles `clamp(2.1rem, 4.6vw, 4.15rem)`; serif accent words at weight 430; mono labels 8–10 px at 0.10–0.16 em; Caveat notes 22–23 px in cobalt with 1.9 px red arrow strokes.

---

## 7 · Accessibility & motion

- Landmarks: `header`, `nav[aria-label="Sheets"]`, `main`, four `section[aria-labelledby]`, `footer`; one `h1`, `h2` per sheet, `h3/h4` inside dialogs and cards.
- The canvas is focusable (`tabIndex=0`) with a descriptive `aria-label` and arrow / zoom / reset keys; decorative overlays are `aria-hidden`.
- Mode buttons use `aria-pressed`; tabs use `aria-current="true"`; pins carry “Open case sheet 03: Salle Sillage”.
- Focus-visible outlines are 2 px cobalt globally; drawer traps Tab; dialogs rely on native modal focus handling plus explicit focus placement.
- `prefers-reduced-motion`: preloader skipped, auto-orbit off, model bob off, stage renders only on demand, all scroll reveals/annotations/plans show final state, smooth scroll off, pin pulse n/a. Verified with a dedicated 82-check run.
- Secondary text contrast raised to 64 % ink (~5:1 on paper) so 9–10 px mono labels remain legible.

---

## 8 · Verification

Harness: `atelier-plume-verify/verify.mjs` (Playwright, headless Chromium + SwiftShader), pixel decoding via `pngstats.mjs`, 4 profiles, run against local `dist/` and the live csb.app URL.

| Profile | Viewport | Local | Live | CLS (local / live) |
|---|---|---|---|---|
| `desktop` | 1440×900, fine pointer | **80 / 80** | **80 / 80** | 0.002 / 0.002 |
| `mobile` | 390×844, touch | **74 / 74** | **74 / 74** | 0.0182 / 0.0182 |
| `landscape` | 844×390, touch | **74 / 74** | **74 / 74** | 0.006 / 0 |
| `reduced` | 1440×900, `prefers-reduced-motion: reduce` | **83 / 83** | **83 / 83** | 0.0006 / 0.0006 |
| **Total** | | **311 / 311** | **311 / 311** | max 0.0182 |

What the checks cover (shared + profile-specific):
- Boot: title, `lang`, `data-ready`, preloader shown→removed (absent in reduced), four fonts loaded, **0 Google Fonts requests** from our document, four sections, two-line footer, 0 px horizontal overflow at top / mid-page / after every dialog & drawer interaction.
- Canvas: WebGL mounted, screenshot clip decoded — **Ink Wash painted 20.94 % of pixels (12.69 % cobalt)**, Drafting Lines 14.97 % painted / 6.74 % ink, Redline 25.07 % painted / **9.75 % red**; md5 hashes of the three modes are all distinct (`8008ba…`, `bd4e14…`, `1207dc…`); idle frames advance in normal mode (175 → 190 in 1.1 s) and stay flat in reduced mode.
- Modes: each button sets `aria-pressed`/`.is-active`/`dataset.mode`, frames advance on every switch; reduced mode re-renders exactly on demand.
- Orbit & HUD: pointer drag rotates (azimuth changes, `data-dragging` returns to 0), the edge `AZ` readout follows the camera azimuth (within ±2° of `canvas.dataset.az`, also in reduced mode where on-demand renders force a HUD update), arrow keys rotate when the canvas is focused, wheel zoom re-renders in reduced mode, reset returns to ~36°; touch profiles assert `touch-action: pan-y`.
- Crosshair: desktop/reduced show the fixed hairlines, coordinates change with pointer movement; touch profiles have no crosshair node.
- Pins: 5 pins, `data-visible="1"`, inside stage bounds, distinct positions, accessible labels; hover reveals the label (Hover-Delta); pin 03 → Salle Sillage sheet with stamp/status/plan/6 facts/5 scope/4 materials + scroll lock + inner scroll; close button, Escape and backdrop all close and release the lock; pin 01 → Marée Haute.
- Register & preview: 5 original names, hover/focus switch to Jardin des Mesures, plan present, 4 facts + 3 scope lines, row click → Maison Verrier sheet → “Brief a project like this” prefills `Museum or gallery fit-out` + `Regarding Commission 02 — Maison Verrier`.
- Brief form: empty submit → 6 inline errors + focus on name; invalid email/area/notes → exactly 3 errors; live error clearing; valid submit → confirmation with `AP-YYYY-NNNN`, summary contents; copy → `Copied ✓`; edit → values preserved; close/Escape/backdrop release lock; reopen gives a clean form.
- Studio: 3 leaders, 5 phases, 4 stats, 4 awards, 3 presses; scroll-in annotation drawn (dashoffset < 0.05, span opacity > 0.95); scroll-spy marks Studio; desktop nav tabs scroll (Model → top, 04 Brief → brief), footer Brief opens the dialog.
- Drawer (touch): hidden desktop tabs, `Index` trigger visible, panel inside viewport after animation settles, 4 links, focus on close, fits portrait / scrolls on short landscape, Escape restores focus, backdrop tap closes, link navigates to Studio and closes, brief CTA closes drawer and opens dialog.
- Errors: zero console/page errors in every run (CodeSandbox host phishing/CORS chatter filtered; the host-injected Inter font is excluded from the font count and recorded in the JSON).

Reproduce:
```bash
cd /workspace/templates/atelier-plume-drafting-react && npm install && npm run build
cd /workspace/atelier-plume-verify
./run-one.sh local desktop        # also: mobile | landscape | reduced
./run-one.sh live  desktop https://jnfqc4.csb.app
python3 deploy.py                 # rebuild static sandbox via Define API (create-only → new ID)
./run.sh deliver-shots.mjs        # captures the two delivery PNGs from the live URL
```

---

## 9 · Source map

```
templates/atelier-plume-drafting-react/
├── index.html                      meta, title, inline SVG favicon
├── package.json · vite.config.js · sandbox.config.json
├── dist/                           built static bundle (deployed to jnfqc4)
└── src/
    ├── main.jsx · App.jsx          shell, scroll-spy, preloader gate, dialog orchestration
    ├── fonts.css                   4 WOFF2 families as data URIs (221 KB)
    ├── data/commissions.js         5 commissions + pin coordinates + plan metadata
    ├── data/studio.js              profile, leaders, process, awards, press
    ├── hooks/                      useReducedMotion, useFinePointer, useInView
    ├── lib/pavilionStage.js        Three.js scene, shaders, modes, orbit, pins, dims, flow
    ├── lib/scrollLock.js           scroll lock with scrollbar compensation
    ├── components/
    │   ├── Preloader.jsx           compass arc sweep + split curtain
    │   ├── Crosshair.jsx           viewport hairlines + coordinate writer
    │   ├── Navbar.jsx              quiet tabs, scroll-spy, Index drawer + focus trap
    │   ├── Hero.jsx                sheet copy, stage host, pins, mode links, edge readout
    │   ├── SheetMeta.jsx           drafting strip for each sheet
    │   ├── Commissions.jsx         register + sticky preview
    │   ├── PlanDrawing.jsx         5 original plan drawings (SVG, draw-in walls)
    │   ├── CommissionDialog.jsx    case sheet <dialog>
    │   ├── Studio.jsx              statement, leaders, stats, process, recognition
    │   ├── Brief.jsx               brief sheet + CTA card
    │   ├── BriefDialog.jsx         validated form → reference → copy / edit
    │   └── Footer.jsx              two lines
    └── styles/                     tokens · base · chrome · hero · sections · dialogs
```

### Build notes
- `vite build` with `base: './'`, `cssCodeSplit: false`, `target: 'es2019'` → 1 HTML, 1 CSS (263.5 KB), 1 JS (721.6 KB) — text-only, accepted by the CodeSandbox Define API without binaries.
- Deploy: `atelier-plume-verify/deploy.py` uploads `dist/**` plus `sandbox.config.json` `{"template":"static"}`; sandboxes are create-only, so share only the final ID (`jnfqc4`).
- Live previews show CodeSandbox's one-time “Yes, proceed to preview” gate and emit 2–3 host-origin CORS/phishing console messages; neither comes from this app.
