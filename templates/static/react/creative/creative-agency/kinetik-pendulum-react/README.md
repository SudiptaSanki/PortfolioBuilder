# Kinetik Lab — Brand & Motion Studio · Swinging-Logo Pendulum Hero with Cord-Angle Clip-Path Wipe (React 18 + Vite 5.4)

**Kinetik Lab** is a lean, visual-first one-page portfolio template for a brand & motion studio.
A glossy **3D rounded-square tile** (`K` mark + metallic grommet ring + dynamic drop shadow) hangs
on a taut cord and swings with **real grab-and-throw pendulum physics** — pointer drag, angular
velocity on release, gravity, damping and a resonant drive that keeps it moving. The cord's live
angle **clips the whole hero stage diagonally**, splitting a bright *question* world ("NEED
BRANDING?", "NEED A WEBSITE?", "NEED MOTION?", "NEED GROWTH?") from a contrast *answer* world
("WE GOT YOU.") with a `clip-path: polygon(...)` line that is literally the cord. Below it: **six
3D-flip case study cards** with filters, search and project-to-kickoff prefill, a **4-plane
real-photo parallax band with a local `rembg` DSLR-camera cutout**, a **native `<dialog>` project
kickoff form** with validation + confirmation, and an **opt-in Web Audio** pendulum tick/chime
toggle. Every font is self-hosted (Unbounded / Familjen Grotesk / Commit Mono, WOFF2 data URIs — no
Google Fonts CDN).

> **Hook:** Need branding? Need a website? Need motion? Need growth? — **We got you.**
> *Grab the tile. Swing the cord. The line between the question and the answer moves with it.*

| | |
|---|---|
| **Live preview** | **https://3rs9np.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/3rs9np |
| **Sandbox ID** | `3rs9np` — create-only static sandbox, **4 files / 474,114 chars** (`index.html`, `assets/style-*.css`, `assets/index-*.js`, `sandbox.config.json`); cutout inlined as WebP data URI |
| **Stack** | React 18.3.1 · ReactDOM 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · hand-written CSS (5 source files → one 181.6 KB bundle) · **zero runtime dependencies beyond React** |
| **Source folder** | `templates/kinetik-pendulum-react/` |
| **Build** | `npm install && npm run build` → `dist/` (`base: './'` so it works from any static host or CodeSandbox) |
| **Verification harness** | `kinetik-verify/` — `verify.mjs`, `deploy.py`, `liveshots.mjs`, `look.mjs`, `probe.mjs`, `run.sh`, JSON reports `verify-local-*.json` + `verify-live-*.json`, 51 screenshots in `shots/` |
| **Local checks** | **437 / 437 PASS** across `1440×900` (104), `390×844` (116), `844×390` (112) and desktop `prefers-reduced-motion` (105) — **0 failed, 0 app console/page errors, 0 px horizontal overflow** |
| **Live checks** | **437 / 437 PASS** on **https://3rs9np.csb.app/** — same four profiles, including 10/10 Pexels photos loaded, rembg cutout loaded, drag/throw physics, clip-path wipe, 6 presets, 6 palettes, drawer edits, 6-card filters/search/flip, `<dialog>` validation + confirmation, mobile bottom sheet, landscape fit |
| **Delivery screenshots** | `downloads/kinetik-pendulum-react-live.png` (1440×900, live hero mid-swing) · `downloads/kinetik-pendulum-react-cases.png` (1440×1498, live Selected Work with Vela Records flipped) |
| **Archive** | No `.zip` produced for this build (per brief). `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` was not touched. |

---

## 1. What was built (and the deliberate lean trim)

Muse's mid-build steering asked for **lean, punchy, visual-first** — no 12-card bloat, no heavy
spec tables, no long descriptive paragraphs, ultra-short scannable copy. The template follows that
revision over the older "12 cards + full Lab" line in the original brief:

| Brief line | Delivered |
|---|---|
| Hero pendulum + cord-angle clip-path wipe + Q→A reveal | **Full build** — real pendulum physics, diagonal `clip-path` wipe, two colour worlds, cycling questions, kinetic line swap |
| Top floating "Try it for" preset pill + Customise drawer | **Full build** — 6 presets, 6 palettes, 8 live controls |
| 12 flip cards + full Motion & Brand Impact Lab | **Trimmed to lean**: **6** 3D-flip case studies (filter/search/prefill) and the interactive "lab" folded into the **Customise drawer** (swing speed, tile size, wipe toggle, palette swatches) + segmented Need pills in the kickoff form — no separate slider-heavy lab section |
| 4-plane real-photo parallax + `rembg` cutout | **Full build** — 4 Pexels photo planes + local `rembg` camera cutout, one-line copy |
| `<dialog>` kickoff form + opt-in Web Audio | **Full build** — Name / Email / Need + validation + confirmation ref; tick & chime behind an opt-in toggle |
| Self-hosted WOFF2 fonts | **Full build** — Unbounded + Familjen Grotesk + Commit Mono, all inlined |

### Page anatomy (single page, anchor-scrolled)

| Section | Anchor | Content | Copy |
|---|---|---|---|
| **Hero** | `#top` | Two clipped worlds, swinging tile, header (brand chip, preset pill, sound, Let's talk), bottom meta pill, floating Customise button | Questions: Need branding? / Need a website? / Need motion? / Need growth? → **We got you.** |
| **Selected work** | `#work` | Eyebrow, heading, 5 filter chips with counts, search field, **6 3D-flip cards**, empty state, "More on request." + Start a project | **Built to move.** · 6 titles + 1-line scope + 1 metric each |
| **Studio band** | `#studio` | 4-plane parallax photographs + `rembg` DSLR cutout + heading | **Motion with mass.** · Independent brand & motion studio. Est. 2019. |
| **Footer** | — | Brand mark, tagline, © 2026, Start a project | 1 row (wraps on mobile) |
| **Customise drawer** | `#customise-drawer` | Slide-over panel (right on ≥721 px, bottom sheet on ≤720 px) | Brand name · Answer · Questions · Swing speed · Tile size · Colour wipe · 6 palette swatches · Reset |
| **Kickoff `<dialog>`** | `.kickoff` | Native modal with form → confirmation state | Start something. → Got it, {name}. + Ref `KL-XXXX` |

---

## 2. The hero — swinging-logo pendulum + cord-angle diagonal clip-path wipe

`src/components/PendulumHero.jsx` + `src/styles/hero.css`. This is **not** a two-column split: the
hero is a full-bleed 100 svh stage with a single z-stack.

| z | Layer | What it does |
|---|---|---|
| 0 | `.world-q` (question world) | Full-bleed bright background `--bg-a`, text `--fg-a`. Giant centred question in two lines ("NEED A / WEBSITE?"), Unbounded 900, `clamp(1.9rem, min(11.4vw, 16.2vh), 9.6rem)` |
| 1 | `.world-a` (answer world) | Full-bleed contrast background `--bg-b`, text `--fg-b`. Identical centred box with the answer ("WE GOT / YOU."). **Clipped every frame** to everything left of the cord line via `clip-path: polygon(...)` |
| 2 | `.hero-shadow` | Blurred radial ellipse that tracks under the tile (`scaleX` compresses and opacity drops with `cos θ`) |
| 3 | `.hero-cord` (SVG line + anchor dot) | From the pivot `(W/2, −4)` to the grommet. Stroked `#fff` with `mix-blend-mode: difference`, so the same 2.4 px line reads as deep violet on lime and near-white on obsidian — visible in every palette |
| 4 | `.hero-tile` (button) | Glossy rounded-square medallion: radial + linear gradient face, gloss sweep `::before`, inner bevel ring `::after`, huge `K` mark with glow, metallic grommet ring with punched hole, `drop-shadow`, and a little orbiting "DRAG" hint pill that fades after the first grab |
| 6 | `.hero-ui` | Header chips, preset pill, foot meta pill, Customise button (all dark glass chips so they read over either colour world) |

Because both text blocks are centred on the same point, the cord slices straight through the
letters — left of the cord you read fragments of **WE GOT / YOU.**, right of the cord fragments of
**NEED A / WEBSITE?** — and as the cord swings the split slides across the type. When the cord next
crosses centre, the question swaps with a staggered line-in animation (`lineIn`: translateY 0.4em +
skewY −3deg → none, 540 ms, 55 ms stagger) and the answer layer re-renders too.

### 2.1 Physics model (real pendulum, no library)

Direct DOM writes in one `requestAnimationFrame` loop (no React re-render per frame):

```
ω0² = k = 5.2 · speed²            (ω0 = 2.28 rad/s at 1.00× → ~2.76 s period)
α    = −k · sin θ − c · ω + F · sin(phase)        c = 0.42   F = 0.40 · speed²
phase += ω0 · dt                  (resonant drive at the pendulum's own frequency)
θ'    = ω + α·h,  θ' = θ + ω·h    (2 sub-steps per frame, dt clamped to 40 ms)
```

- **Steady swing:** amplitude converges to ≈ **0.45 rad (26°)** at 1.00× — at 1440×900 the cord foot
  sweeps roughly ±450 px and the diagonal wipe visibly flips across the stage. Slider range
  0.50×–1.90× scales both frequency and drive.
- **Grab & throw:** `pointerdown` on the tile captures the pointer and `pointermove` maps the pointer
  to `θ = clamp(atan2(dx, dy), −0.85, 0.85)` around the pivot; angular velocity is exponentially
  smoothed from successive `θ` deltas. On release the smoothed velocity (clamped ±4.6 rad/s) is handed
  to `ω`, the drive phase is re-aligned to the throw direction (`±π/2`), and the chime plays.
- **Click / tap nudge:** a press-release without movement gives `ω = ±1.9 rad/s` in the current swing
  direction (and re-phases the drive) so a tap adds energy instead of killing the motion.
- **Keyboard:** `ArrowLeft` / `ArrowRight` push ±1.7 rad/s; `Enter` / `Space` nudge (or advance the
  question under reduced motion).
- **Question cycling:** a centre crossing (`prevTheta · theta < 0`) with `|ω| > 0.3` advances the
  question if at least `max(720, 1050/speed)` ms have passed (≈ every 1.1–1.4 s at 1×), so the copy
  flips on each sweep. The same crossing triggers the Web Audio tick at volume `|ω|/1.55`.
- **Initial pose:** `θ = 0.28 rad`, `ω = 0`, `phase = −π/2` — the page opens already cut diagonally
  and the first swing reaches full amplitude immediately.
- **Geometry** (recomputed by `ResizeObserver`):
  `tileBase = clamp(64, min(0.22·W, 0.165·H), 152) px × tileScale (0.75–1.35)`;
  `L = H · 0.66` (`0.60·H` when `H < 560`), capped at `H − tileSize·0.5 − 96` (`−58` on short
  heights) so the tile never collides with the bottom meta pill; grommet sits at `L − 0.46·tileSize`
  so the cord terminates exactly in the ring's hole. Tile rotation equals the cord angle.

### 2.2 The clip-path polygon

The answer layer is clipped to the half-plane **left of the cord**. With the cord direction
`(sin θ, cos θ)` through `(px, py) = (W/2, −4)`:

```
xTop     = px + (0 − py)·tan θ
bottomX  = px + (H − py)·tan θ
```

| Case | Polygon written to `.world-a` |
|---|---|
| `0 < bottomX < W` (normal) | `polygon(0 0, xTop 0, bottomX H, 0 H)` |
| `bottomX ≥ W` (cord exits right edge at `yEdge`) | `polygon(0 0, xTop 0, W yEdge, W H, 0 H)` |
| `bottomX ≤ 0` (cord exits left edge at `yEdge`) | `polygon(0 0, xTop 0, 0 yEdge)` |

**Colour-wipe toggle:** with *Colour wipe* on, `.world-a` paints `--bg-b` and `--fg-b` (two worlds).
Off, `.world-a` becomes `background: transparent; color: var(--fg-a)` — the text still splits along
the cord, but the whole stage keeps the single question background.

### 2.3 Palettes (6, all AA-contrast text pairs)

| # | Swatch name | Question world `bgA / fgA` | Answer world `bgB / fgB` | Tile `tile / tileHi / mark` |
|---|---|---|---|---|
| 1 | **Acid Lime** (default) | `#C6FF3D` / `#0F1400` | `#0F1400` / `#C6FF3D` | `#11180A` / `#33470F` / `#C6FF3D` |
| 2 | **Electric Cobalt** | `#2563EB` / `#F8FAFC` | `#F8FAFC` / `#1D4ED8` | `#0E1F55` / `#2447B8` / `#BFDBFE` |
| 3 | **Vermilion** | `#FF4D1C` / `#1A0702` | `#12100F` / `#FF7A4D` | `#1E0E07` / `#5A2410` / `#FF6A3D` |
| 4 | **Emerald** | `#10B981` / `#03150F` | `#051A14` / `#34D399` | `#07231B` / `#0F4A3A` / `#34D399` |
| 5 | **Ultraviolet** | `#C084FC` / `#160424` | `#12061E` / `#D8B4FE` | `#1A0B2A` / `#45206B` / `#D8B4FE` |
| 6 | **Solar** | `#FFD83D` / `#171204` | `#14110A` / `#FFD83D` | `#1C1608` / `#56440F` / `#FFD83D` |

The palette is applied as CSS custom properties on `.hero` (`--bg-a --fg-a --bg-b --fg-b --tile
--tile-hi --mark`); the rest of the page keeps its own fixed obsidian + lime + paper theme.

### 2.4 "Try it for" preset pill (6 presets)

Floating dark glass pill, centred on desktop; on ≤980 px it reflows into a horizontally scrollable
row under the header (`overflow-x: auto`, hidden scrollbar, zero page overflow). The active chip is
inverted paper-on-ink with a ringed palette dot.

| Preset | Palette | Questions | Answer | Tagline |
|---|---|---|---|---|
| **Agency** (default) | Acid Lime | Need branding? · Need a website? · Need motion? · Need growth? | We got you. | Brand · Motion · Web |
| **Studio** | Electric Cobalt | Need a reel? · Need a launch? · Need a site? · Need a sound? | We make it. | Film · Sound · Motion |
| **Architecture** | Vermilion | Need plans? · Need renders? · Need a space? · Need a tour? | We shape it. | Plans · Renders · Spaces |
| **SaaS** | Emerald | Need a launch? · Need a site? · Need motion? · Need growth? | We ship it. | Product · Web · Growth |
| **Audio** | Ultraviolet | Need a score? · Need a mix? · Need a logo? · Need a launch? | We tune it. | Score · Sound · Sonic ID |
| **Editorial** | Solar | Need a story? · Need a layout? · Need a cover? · Need a print? | We set it. | Story · Layout · Print |

### 2.5 Customise drawer (the interactive "lab", kept lean)

`src/components/CustomiseDrawer.jsx`. Slides in from the right on desktop (360 px, 12 px inset,
rounded 22 px); on ≤720 px it becomes a **bottom sheet** (86 svh, rounded top, scrim). Focus moves to
the close button, `Escape` / close / scrim all dismiss and restore focus + page scroll.

| Control | Effect (all live, no Apply button) |
|---|---|
| **Brand name** text | Wordmark + tile letter (first character) + `<h1>` + footer brand |
| **Answer** text | Answer world copy (re-animated on change) |
| **Questions** textarea (one per line) | Question list; cycles on each cord crossing; resets to the first line when edited |
| **Swing speed** range 0.50–1.90× (step 0.05) | k and drive scale with speed² — period, amplitude and tick rate change live |
| **Tile size** range 75–135% (step 5%) | Tile diameter + cord length recalculated, `data-tile` updates |
| **Colour wipe** switch | Toggles the background flip described in §2.2 |
| **Palette** — 6 diagonal-split swatches | Instant palette swap; active swatch ringed; name caption updates |
| **Reset to default** | Back to Agency preset (copy, palette, wipe, 1.00×, 100%) |

Editing copy clears the active preset chip (state `custom`); moving a slider or toggling wipe keeps
the preset active; picking the active preset's own palette keeps it too. State is in-memory only —
no cookies, no localStorage, nothing sent anywhere.

---

## 3. Selected work — six 3D-flip case study cards

`src/components/Work.jsx` + `src/styles/work.css`. Deliberately **six** cards, not twelve.

- **Filters:** All 06 · Brand 02 · Motion 02 · Web 01 · Spatial 01 (counts derived from data;
  mobile row scrolls horizontally inside its own container).
- **Search:** matches title, category, scope, metric and alt text; empty state shows the query with
  a **Clear search** button.
- **Cards:** 4:5 on desktop/tablet (3 → 2 columns at ≤980 px), 5:4 single column at ≤620 px.
  `perspective: 1500px` + `preserve-3d`; hover gives a subtle 3D tilt + image scale; click, `Enter`
  or `Space` flips (`rotateY(180deg)`, 720 ms). Front: Pexels photo, shade gradient, number chip,
  category pill, year, title, flip glyph. Back (lime, ink text): title, one-line scope, big metric,
  **Start a project →** (opens the kickoff dialog pre-set to Brand / Motion / Website / Motion by
  category) and **Back**. Hidden face controls are `tabIndex −1` and `aria-hidden` until flipped.

| # | Title | Cat | Photo (Pexels) | Scope (1 line) | Metric |
|---|---|---|---|---|---|
| 01 | Halcyon Coffee | Brand | `33757156` coffee bags on a shelf | Identity · Packaging | 3× shelf pickup |
| 02 | Vela Records | Motion | `11518796` long-exposure light trails | Title sequence · Tour visuals | 42M views |
| 03 | Northline | Web | `7147459` laptop on a minimal desk | Site · 3D motion | 0.9s load |
| 04 | Serein | Brand | `36731172` designer at work in a bright studio | Rebrand · Lookbook | +61% recall |
| 05 | Mono FM | Motion | `6244838` retro camera + green/violet light bars | Sonic ID · Launch film | 1.2M listeners |
| 06 | Atelier V | Spatial | `30699851` curved white gallery staircase | Exhibition · Wayfinding | 12 cities |

All photo URLs use `?auto=compress&cs=tinysrgb&w=…&fm=jpg` (pinned JPEG — Pexels AVIF can report a
width without painting in headless Chromium).

---

## 4. Studio band — 4-plane real-photo parallax + `rembg` cutout

`src/components/StudioBand.jsx` + `src/styles/studio.css` + `src/lib/cutout.js`.

| Plane | Depth | Asset | Motion |
|---|---|---|---|
| Back drop | `8` | Pexels `31907873` museum spiral, `w=1600&fm=jpg` | pointer + scroll |
| Glass roof card | `16` | Pexels `15781048` geometric glass ceiling | pointer + scroll |
| Lens card (left) | `26` | Pexels `6441443` camera lens in dark studio | pointer + scroll |
| Arch card (right) | `34` | Pexels `30136446` curved white architecture | pointer + scroll |
| **Cutout camera** | `46` | **`assets/kinetik-camera-cut.webp`** — local `rembg` (`isnet-general-use`) cut of Pexels **`5875978`** (black Nikon DSLR), alpha-trimmed to bbox `(256, 171, 1174, 1070)`, resized to **1000×979, 86,256 bytes**, embedded as a base64 WebP data URI in `src/lib/cutout.js` (115,242 chars) because the static CodeSandbox Define API is text-only | pointer + scroll, in front of the photo planes and behind the heading (`z-index` 5 vs copy 6) |

One `requestAnimationFrame`-throttled listener updates each plane:
`x = −mx·depth`, `y = −my·depth·0.45 + progress·depth·1.5`, where `progress` ∈ [−1, 1] is the
section's position relative to the viewport centre and `(mx, my)` is the normalised pointer. The
section exposes `data-sy` for tests. Under `prefers-reduced-motion` no listeners are attached and
every plane keeps its static base transform. Copy is deliberately one heading + one line:
**Motion with mass.** / *Independent brand & motion studio. Est. 2019.*

---

## 5. Project kickoff `<dialog>`

`src/components/KickoffDialog.jsx` + `src/styles/modal.css`. Native `<dialog>` opened with
`showModal()` from **Let's talk** (header), footer **Start a project**, both work-section CTAs, and
each card back (pre-selecting the matching Need). Backdrop click and `Escape` close it; `close`
resets the form for the next open.

- **Fields:** Name (≥ 2 trimmed chars) · Email (regex `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`) · **What do
  you need?** radio pills Brand / Website / Motion / Growth.
- **Validation:** `noValidate`; inline `.field-error` messages, `aria-invalid` +
  `aria-describedby`, focus jumps to the first invalid field. Empty submit → 2 errors; bad email →
  only the email error.
- **Confirmation:** swaps to a `role="status"` panel — lime check disc, "Brief received", **Got it,
  {firstName}.**, "We'll reply to {email} within 24h.", reference `Ref KL-XXXX · {need}` (random
  4-char code), and **Done** (receives focus, closes the dialog).

---

## 6. Opt-in Web Audio

`src/hooks/useAudio.js`. Off by default (speaker button in the header, `aria-pressed`). First tap
creates/resumes an `AudioContext` and plays a soft two-note confirmation (660 → 990 Hz). While on:

- **Tick** on each centre crossing: triangle wave at `170 + 110·level` Hz, 55 ms, gain scaled by
  `|ω|/1.55`.
- **Chime** on drag release / click nudge / arrow push: sine notes 523.25 Hz, 784 Hz (+80 ms),
  1046.5 Hz (+160 ms) with exponential decay.

All audio is wrapped in try/catch and never blocks interaction; un-mounting closes the context.

---

## 7. Design system

- **Palette (page):** obsidian ink `#0B0E08`, surface `#141910`, paper `#F2F5E8`, muted `#9CA791`,
  acid lime `#C6FF3D` as the single accent; hairline borders at 12% paper. Cool, dark, electric —
  not black/cream, not terracotta.
- **Type:** **Unbounded** 400–900 (variable, 50.9 KB latin WOFF2) for the huge hero questions, the
  answer, section headings, tile letter, card titles and metrics; **Familjen Grotesk** 400–700
  (variable) for UI/body; **Commit Mono** 400/700 for eyebrows, chips, counts, refs and readouts.
  All three are inlined as WOFF2 data URIs in `src/fonts.css` (150.6 KB, 4 `@font-face` blocks) —
  zero external font requests.
- **Layout:** full-bleed hero (not a 2-column split), asymmetric work header (heading left, tools
  right), 3-col card grid, full-bleed layered photo band, single-row footer.
- **Motion:** 540 ms hero line-in, 720 ms card flip, 340 ms drawer/dialog entrances, 180 ms hovers.
  Everything collapses under `prefers-reduced-motion: reduce` (lines static, no auto swing, no
  question cycling, static parallax, no drawer/dialog entrance animation; tuple drag + click-to-cycle
  still work because they are user-initiated).
- **Accessibility:** visually-hidden `<h1>` carries brand + current question + answer; decorative
  layers `aria-hidden`; tile is a real `<button>` with `aria-roledescription="draggable pendulum"`,
  arrow-key control and focus ring on the face; cards use `role="button"`, `aria-pressed`,
  keyboard flip, hidden-face tab suppression; drawer is `role="dialog"` with labelled close and
  focus return; confirmation is `role="status"`; visible `:focus-visible` rings throughout.

---

## 8. Architecture & file tree

```
templates/kinetik-pendulum-react/
├── index.html                     # title, description, inline SVG favicon, Pexels preconnect
├── package.json                   # react 18.3.1 · vite 5.4.21 · @vitejs/plugin-react 4.7.0
├── vite.config.js                 # base './', single CSS bundle, target es2019
├── sandbox.config.json            # {"template":"static"}
├── README.md                      # this file
├── assets/
│   └── kinetik-camera-cut.webp    # rembg cutout source (86.3 KB; embedded via src/lib/cutout.js)
├── dist/                          # production build (3 text files)
│   ├── index.html                 # 1.04 KB
│   └── assets/
│       ├── style-*.css            # 181.6 KB (120.1 KB gzip) — fonts inlined
│       └── index-*.js             # 291.4 KB (145.1 KB gzip) — cutout data URI inlined
└── src/
    ├── main.jsx                   # createRoot + CSS imports (fonts, base, hero, work, studio, modal)
    ├── App.jsx                    # config state, presets, qi, drawer/dialog orchestration (3.8 KB)
    ├── fonts.css                  # Unbounded + Familjen Grotesk + Commit Mono (150.6 KB data URIs)
    ├── data/
    │   └── content.js             # PALETTES (6), PRESETS (6), PROJECTS (6), photo URL helper
    ├── lib/
    │   ├── lines.js               # splitLines("Need a website?") → ["Need a", "website?"]; brandParts()
    │   └── cutout.js              # CAMERA_CUTOUT data URI (115,242 chars)
    ├── hooks/
    │   ├── useReducedMotion.js    # matchMedia('(prefers-reduced-motion: reduce)') with change listener
    │   └── useAudio.js            # opt-in AudioContext, tick(), chime(), toggle()
    ├── components/
    │   ├── PendulumHero.jsx       # hero stage, rAF physics loop, clip-path math, pointer/keyboard (14.8 KB)
    │   ├── Header.jsx             # brand chip, preset pill, sound button, Let's talk
    │   ├── CustomiseDrawer.jsx    # live controls panel / bottom sheet (5.8 KB)
    │   ├── Work.jsx               # filters, search, 6 flip cards, empty state (6.9 KB)
    │   ├── StudioBand.jsx         # 4-plane parallax + cutout (3.3 KB)
    │   ├── KickoffDialog.jsx      # <dialog> form, validation, confirmation (6.6 KB)
    │   └── Footer.jsx             # minimal footer strip (0.8 KB)
    └── styles/
        ├── base.css               # tokens, reset, focus, sr-only, reduced-motion kill-switch (2.3 KB)
        ├── hero.css               # hero worlds, tile, cord, header, pill, foot, responsive (13.2 KB)
        ├── work.css               # filters, search, card flip 3D, empty, responsive (9.9 KB)
        ├── studio.css             # parallax planes, cutout, footer (4.5 KB)
        └── modal.css              # drawer → bottom sheet, <dialog>, switches, swatches (11.5 KB)
```

Key state flow: `App.jsx` owns `cfg` (`brand`, `questionsText`, `answer`, `tagline`, `site`,
`paletteId`, `wipe`, `speed`, `tileScale`), `presetId`, `qi`, `drawerOpen`, `kickoff`. Questions are
derived from `questionsText` (one per line, max 8, fallback "Need branding?"). `PendulumHero`
receives `config` + `palette` and keeps the physics in refs (`geo`, `sim`) so nothing re-renders at
60 fps; the current question and answer are the only React-driven text nodes.

---

## 9. Verification results

Harness: `kinetik-verify/verify.mjs` (Playwright + headless Chromium via `tools/pw-browsers`, local
`python3 -m http.server` or the live `csb.app` URL). Each profile runs the same ~104–116 assertions:

| Area | What is asserted |
|---|---|
| Boot / fonts | hero ready, fills `100 svh`, tile fully in viewport, Unbounded + Familjen Grotesk + Commit Mono `document.fonts.check`, **0 Google Fonts requests**, question + answer text present, polygon clip, sr-only `<h1>` |
| Pendulum | auto swing range > 0.35 rad; question cycles on a crossing; grab near an extreme → drag right `θ > 0.2`, drag left `θ < −0.2`, polygon changes and flips; release keeps throw velocity; click adds a nudge; arrow keys push; drag hint dismissed |
| Reduced motion | `θ` stays within 0.003 rad for 1.4 s; no auto question cycle; line animation name `none`; drag release stays put; click advances the question; parallax transforms static |
| Presets | all 6 buttons: palette id, `--bg-a` hex, question line, answer line, `aria-pressed`; return to Agency |
| Audio | toggle on → `aria-pressed=true` + `.is-on`; toggle off; 0 console errors |
| Drawer | opens, `aria-expanded`, scroll lock; brand → wordmark + tile letter; answer text; questions textarea; manual edit clears preset; speed + size sliders via keyboard; wipe toggle → `.wipe-off` + transparent answer background → back; swatch → Vermilion + label; Reset restores everything; Escape, close button, (mobile) bottom-sheet radius + scrim close; scroll unlocked |
| Work | anchor scroll from hero site link; exactly 6 cards; filters All 6 / Brand 2 / Motion 2 / Web 1 / Spatial 1; search "vela" → 1; "zzzz" → empty state; Clear restores; click flip + back face hit-test + metric; Back unflips; Enter flips; card CTA opens dialog prefilled with Motion |
| Studio | `data-sy` progress, heading text, 5 `[data-depth]` planes; cutout transform changes with scroll/pointer (static under reduced); **10/10 Pexels photos** complete with `naturalWidth > 0`; cutout data-URI loads at 1000 px; every page image loaded; 0 px overflow after full scroll |
| Dialog | opens from Let's talk / footer / card CTA; focuses Name; empty submit → 2 errors + stays open + `aria-invalid`; bad email → 1 error; valid submit → `data-state="done"`, "Got it, Mia.", email, `KL-XXXX` ref, need label; Done closes; reopen is clean; backdrop click closes |
| Mobile / landscape | header chips, pill, foot, customise all inside viewport; no overlapping pairs; pill and filter rows scroll horizontally on mobile; 0 px overflow |
| Errors | zero app `pageerror` / console errors / failed requests (host csb.app preview noise filtered in live mode only) |

| Profile | Viewport | Local | Live (`https://3rs9np.csb.app/`) |
|---|---|---|---|
| Desktop | 1440×900 | **104 / 104** | **104 / 104** |
| Mobile | 390×844 (touch) | **116 / 116** | **116 / 116** |
| Landscape | 844×390 (touch) | **112 / 112** | **112 / 112** |
| Reduced motion | 1440×900, `reduce` | **105 / 105** | **105 / 105** |
| **Total** | | **437 / 437** | **437 / 437** |

Notes on the live run: the first visit to a `*.csb.app` sandbox shows CodeSandbox's one-time
"proceed to preview" gate (the harness clicks it), the preview shell injects its own `Inter` web
font and emits 2–3 host-origin `/api/v1/sandboxes/…` messages — all host noise, filtered; the
shipped `dist/index.html` and CSS contain **zero** references to `fonts.googleapis` / `fonts.gstatic`.

Reports: `kinetik-verify/verify-local-{desktop,mobile,landscape,reduced}.json` and
`kinetik-verify/verify-live-{desktop,mobile,landscape,reduced}.json`. Screenshots (51) in
`kinetik-verify/shots/`.

---

## 10. Build & deploy notes

```bash
cd templates/kinetik-pendulum-react
npm install          # React 18.3.1 + Vite 5.4.21
npm run build        # → dist/ (index.html + one CSS + one JS, all UTF-8 text)
cd ../../kinetik-verify
python3 deploy.py    # Define API POST → deploy.json (sandbox_id / live / editor)
BASE=https://<id>.csb.app LIVE=1 VP=desktop ./run.sh verify.mjs   # VP=mobile|landscape|reduced
```

Deployment constraints honoured: the static Define API stores text only, so the cutout WebP is
inlined as a base64 data URI inside the JS bundle (no binary file in `dist/`), fonts are inlined in
CSS, and `sandbox.config.json` is `{"template":"static"}` with no `package.json` uploaded (uploading
one makes CodeSandbox serve `text/html` for asset paths). Sandboxes are create-only without an
account: if you redeploy after edits, a **new** sandbox ID is issued and the previous one stays
live — share only the newest `deploy.json`.

---

## 11. Photo & font credits

**Photography — Pexels free licence** (all `images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=…&fm=jpg`, verified HTTP 200 and `naturalWidth > 0` in Chromium):

| Use | Pexels ID | Description |
|---|---|---|
| Halcyon Coffee | 33757156 | Specialty coffee bags on a wooden shelf |
| Vela Records | 11518796 | Long-exposure light trails at night |
| Northline | 7147459 | Minimal desk with laptop against a white wall |
| Serein | 36731172 | Designer working on a laptop in a bright studio |
| Mono FM | 6244838 | Retro camera crossed by green/violet light bars |
| Atelier V | 30699851 | Curved white staircase in a gallery |
| Studio back drop | 31907873 | Spiral museum interior with visitors |
| Studio lens card | 6441443 | Camera lens on a dark studio surface |
| Studio arch card | 30136446 | Curved white architecture |
| Studio glass card | 15781048 | Geometric glass ceiling |
| Cutout source | 5875978 | Black Nikon DSLR on a stand → local `rembg` (`isnet-general-use`) cutout |

**Type — SIL OFL 1.1 / free licences, latin subsets, inlined as WOFF2 data URIs:** Unbounded
variable 400–900 (NaN Type Foundry, v12 latin, 50.9 KB); Familjen Grotesk variable 400–700 (Indian
Type Foundry); Commit Mono 400/700 (Eigil Nikolajsen).

**Reference flavour:** the swinging-logo pendulum + cord wipe interaction is inspired by SmartDuke
Technologies' public demo `https://smartduke.studio/demo/pendulum` ("Orbit Studio — we got you").
This build is an original implementation: brand, copy, palettes, layouts, code and photography are
all new.

---

## 12. 5-minute remix guide

1. **New studio name:** edit `PRESETS` in `src/data/content.js` (`brand`, `questions`, `answer`,
   `tagline`, `site`) or just type into the Customise drawer's Brand / Answer / Questions fields.
2. **New palette:** add an entry to `PALETTES` with `bgA/fgA/bgB/fgB/tile/tileHi/mark`; the drawer
   swatch grid, the preset dots and every hero CSS variable pick it up automatically.
3. **New work:** swap the six entries in `PROJECTS` + `WORK_PHOTOS` (keep `?…&fm=jpg` on Pexels
   URLs), categories in `CATEGORIES`, and the `CATEGORY_TO_NEED` map.
4. **Different pacing:** change `k = 5.2`, `c = 0.42`, `F = 0.40` in `PendulumHero.jsx`'s loop, or
   simply ship a different default `speed` (0.5–1.9) per preset.
5. **Cutout swap:** `python rembg i -m isnet-general-use in.jpg cut.png` → trim alpha bbox → WebP
   ~1000 px → base64 into `src/lib/cutout.js` (keep it ≤ ~120 KB base64).

---

## 13. Dense analytic keyword & alias block (typo-tolerant search)

**Primary identity:** Kinetik Lab · Kinetik · Kinetik Lab Brand & Motion Studio · Kinetik Lab React ·
Kinetik Pendulum Hero React · Kinetik Pendulum React · Kinetik Lab Pendulum Hero · swinging logo
pendulum hero · cord wipe hero · `kinetik-pendulum-react` · `kinetiklab.studio`.

**Hero mechanics & components (the things people search for):** pendulum hero · swinging logo hero ·
swinging logo pendulum · hanging logo pendulum · hanging tile pendulum · swinging tile · hanging
medallion · glossy 3D tile · rounded-square tile · K mark tile · grommet ring · taut cord ·
swinging cord · pendulum physics · real pendulum physics · drag and throw · grab and throw ·
pointer drag physics · angular velocity on release · gravity damping drive · resonant drive ·
continuous gentle swing · cord-angle wipe · cord angle clip-path · diagonal clip-path wipe ·
diagonal cord wipe · diagonal colour wipe · clip-path polygon hero · two colour worlds · question
answer reveal · question → answer kinetic reveal · "Need branding?" · "Need a website?" · "Need
motion?" · "Need growth?" · "We got you." · kinetic type swap · line-in headline animation ·
try it for preset pill · preset pill · floating header pill · customise drawer · live customise
panel · live headline editor · swing speed slider · tile size slider · colour wipe toggle ·
palette presets · palette swatches · bottom sheet customise · brand name editor · questions textarea.

**Page sections & features:** lean visual-first one-page portfolio · single page template · brand
and motion studio template · creative agency template · motion design studio template · 6 case study
cards · six flip cards · 3D flip cards · 3D flip case studies · card flip on click · category
filters · search work · empty state · project prefill · card-to-kickoff prefill · 4-plane parallax ·
real photo parallax · scroll parallax · pointer parallax · rembg cutout · camera cutout · DSLR
cutout · transparent WebP · inlined data URI cutout · "Motion with mass." · native dialog form ·
project kickoff form · kickoff modal · start a project modal · form validation · inline errors ·
confirmation state · reference code · opt-in web audio · pendulum tick · pendulum chime · sound
toggle · audio toggle · self-hosted fonts · WOFF2 data URI · no Google Fonts · Unbounded · Familjen
Grotesk · Commit Mono · React 18 · Vite 5 · static CodeSandbox deploy · csb.app · prefers-reduced-
motion · keyboard accessible · zero horizontal overflow · mobile 390×844 · landscape 844×390.

**Professions & use cases:** brand studio · branding agency · motion studio · motion design ·
creative studio · design agency · digital agency · web studio · art direction studio · graphic
designer portfolio · identity designer · logo designer · title sequence studio · production studio ·
creative technologist · interactive studio · architecture studio (Studio / Architecture presets) ·
SaaS launch studio · audio / sonic branding studio · editorial design studio · freelance creative ·
portfolio for agency · agency landing page · studio showreel site · creative portfolio React.

**Design references & flavours:** SmartDuke Technologies pendulum demo · smartduke.studio/demo/
pendulum · Orbit Studio "we got you" demo · pendulum hero demo · "we got you" hero · interactive
logo hero · kinetic typography hero · acid lime on obsidian · electric cobalt on ice · vermilion on
ink · emerald on deep pine · ultraviolet on void · solar yellow on ink · cool dark electric palette ·
high-contrast colour worlds · bold display grotesque · Unbounded display · fable-style showcase
template · fable inspired template · fable like hero · claude-artifact style landing · claude
generated template alternative · claude style one-pager · AI-slop-free · unslop template · non-slop
website effect · "object click momentum" · "colour flood transition" · interactive hero React.

**Typo aliases & misspellings (search should still match):** kinetik · kinetic · kinetick ·
kinetix · kinetiks · kineitk · kientik · kenetic · kenetik · kinetik lab · kinetic lab · kinetick
lab · kinetix lab · kinetiklab · kinetik lab template · kinetic lab template · kinetik react ·
kinetik hero · kinetik pendulum · kinetik pendulum hero · kinetik pendulum react · kinetik lab
pendulum · kinetik lab pendulum hero react · pendulum · pendelum · pendulam · pendulem · pendulem
hero · pendullum · pendulm · pendant hero · swinging logo · swingin logo · swining logo · swining
pendulum · swinging-logo hero · swing tile · tile pendulum · hanging logo · hanging tile ·
hangin logo · cord wipe · cord-wipe · chord wipe · cord clip · cord clip-path · cord angle wipe ·
diagonal wipe · diagonal clip · diagnal wipe · clip path wipe · clipath wipe · clip-path hero ·
two worlds hero · colour world hero · color world hero · question answer hero · question answer
reveal · we got you hero · wegotyou · need branding hero · need a website hero · try it for pill ·
customise · customize · customise drawer · customize drawer · customise panel · customize panel ·
swing speed · tile size · colour wipe · color wipe · colour-wipe · color-wipe · palette preset ·
palete preset · pallete preset · flip card · flp card · 3d flip card · 3d flip card react · flip
cards template · case study cards · casestudy cards · work grid · selected work · built to move ·
parallax band · 4 plane parallax · 4-plane hero · rembg · rem bg · rembg cutout · cutout camera ·
camera cutout · dlsr cutout · cut-out · parallax camera · studio band · motion with mass · kickoff
form · kick off form · kickoff dialog · kickoff modal · dialog form · project brief form · modal
form react · backdrop click close · form validation react · confirmation state · reference code ·
opt-in audio · opt in sound · pendulum sound · tick chime · web audio pendulum · react 18 · react18 ·
vite 5 · vite5 · vite template · react vite template · csb.app template · codesandbox define api ·
static sandbox · self hosted fonts · woff2 inline · unbounded font · familjen grotesk · commit
mono · reduced motion · prefers reduced motion · mobile drawer · bottom sheet · 390x844 · 844x390 ·
zero overflow · no horizontal scroll.
