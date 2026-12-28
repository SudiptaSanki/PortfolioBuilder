# Voltaic Sound Lab — High-Energy Music & Festival Stage Production Studio (React 18 + Vite 5.4 + Three.js GLSL + lucide-react)

**Voltaic Sound Lab** is a full, connected, scroll-through portfolio for a fictional live-event stage production studio (`templates/voltaic-sound-pixel-react/`). It answers Muse's 2026-12-24 direction — *"Create more energy templates.."* — with a high-energy, kinetic, alive site that stays firmly inside the zero-AI-slop, radical-restraint bar: a full-bleed **LED Phosphor Pixel Wall & Block Equalizer** Three.js GLSL hero pulsing to a live **96 / 120 / 128 BPM** tempo switcher, an optional click-to-start Web Audio synth pulse (silent until pressed), a hover-expanding five-stage festival accordion built with real concert photography, a six-show tour ledger that opens native `<dialog>` production sheets, three interactive rig tabs with animated LED-block equalizer bars, a grounded crew and advance-to-show-call story, and a validated booking & advance form that issues `VS-26-####` receipts and prefilled `mailto:` drafts.

> **Hook:** *A wall of LED blocks breathing on the beat, and every stage, show and rig behind it ready to open.*

| | |
|---|---|
| **Live preview** | **https://nhrhxk.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/nhrhxk |
| **Sandbox ID** | `nhrhxk`, create-only static sandbox, **5 files / 1,646,004 chars** (`index.html`, `assets/index-C31xuZGs.js`, `assets/style-D8b2Wh0f.css`, `assets/three-cHeFYVmV.js`, `sandbox.config.json`) |
| **Source folder** | `templates/voltaic-sound-pixel-react/` |
| **Stack** | React 18.3.1, ReactDOM 18.3.1, Vite 5.4.21, @vitejs/plugin-react 4.7.0, **Three.js 0.170.0** (custom GLSL ShaderMaterial), **lucide-react ^0.468.0** (tree-shaken, `1.5px` stroke, `currentColor`), hand-written CSS in one 246.8 kB bundle. No router, no animation library, no UI kit, no analytics. |
| **Type** | **Panchang** 700 / 800 (display, headings, stage titles), **Switzer** 400 / 500 / 600 / 700 (body and UI), **Commit Mono** 400 / 700 (specs, metadata, tempo pills, receipts), **8 self-hosted WOFF2 faces** inlined as data URIs in `src/fonts.css` (156,772 raw bytes → 211,219 chars), zero Google Fonts or CDN requests |
| **Imagery** | **11 real Pexels photos** (free Pexels License), downloaded as pinned JPEG (`&fm=jpg`), center-cropped in Pillow, saved as WebP (534 kB total) and inlined by Vite as data URIs. **5 stage photos** at 1200×900 (4:3) + **6 show photos** at 1000×625 (16:10). Zero remote image hosts. |
| **Sections** | `#top` hero (100svh), `#stages`, `#shows`, `#rig`, `#studio`, `#contact`, plus a connected footer and a native `<dialog>` production sheet |
| **Build** | `npm install && npm run build` → `dist/` (`base: './'`, single CSS file, Three.js split into its own vendor chunk, `assetsInlineLimit` 100 MB so every WebP and WOFF2 is inlined; text-only output) |
| **Dist size** | `index.html` 1.6 kB · `style-*.css` 246.8 kB (166.3 kB gzip) · `three-*.js` 459.6 kB (115.1 kB gzip) · `index-*.js` 938.0 kB (617.6 kB gzip) = **1.65 MB text-only** |
| **Verification harness** | `/workspace/voltaic-verify/`: `verify.mjs`, `deploy.py`, `deliver-shots.mjs`, `look.mjs`, `run.sh`, `run-profile.sh`, `run-*.log`, JSON reports `verify-{local,live}-{desktop,mobile,landscape,reduced}.json`, `fallback.json`, `shots/` |
| **Local checks** | **459 / 459 PASS**: desktop `1440×900` (**124**), mobile `390×844` (**109**), landscape `844×390` (**109**), desktop `prefers-reduced-motion: reduce` (**117**). 0 failed, 0 app console/page/request errors, **0 px horizontal overflow**, **CLS at load = 0.000**, **CLS across clean scroll-through = 0.000** (mobile 0.000, landscape 0.000, reduced 0.00001), WebGL fallback (`?no-webgl`) verified with 0 errors |
| **Live checks** | **459 / 459 PASS** on **https://nhrhxk.csb.app/**: desktop `1440×900` (**124**), mobile `390×844` (**109**), landscape `844×390` (**109**), reduced-motion `1440×900` (**117**); 0 failed, 0 app errors, 0 px overflow, CLS at load = 0.000, CLS across clean scroll-through ≤ 0.00001 |
| **Delivery screenshots** | `downloads/voltaic-sound-live.png` (1440×900 live hero) · `downloads/voltaic-sound-stages.png` (1440×900 live stage accordion with Blackwater Ring open) · `downloads/voltaic-sound-mobile.png` (390×844 live mobile hero) |
| **Archive** | No `.zip` created (consistent with the current "master zip only when Muse asks" rule). |

---

## 1. Page anatomy and connected vertical scroll flow

```
.led-stage                     fixed full-viewport WebGL LED Pixel Wall (z 0)
.led-veil                      fixed #090912 veil, opacity = --veil from scroll (z 1)
.skip-link                     keyboard skip to #stages
.site-header                   fixed sticky scroll-spy header (z 60)
  .header-inner                  brand mark + wordmark | desktop nav (>= 900px) | Menu toggle (< 900px)
  .compact-menu                  compact 5-link sheet (52px links, Escape / outside close)
  .scroll-rail                   2px magenta → cyan scroll progress hairline
main (z 10)
  section#top.hero               100svh full-bleed LED stage + editorial bottom bar
    h1.hero-title                  "Built to shake open air."
    .tempo-group                   96 BPM / 120 BPM / 128 BPM pills
    p.hero-lede                    one human sentence
    .hero-actions                  Book a stage (magnetic primary) + Play pulse (opt-in audio)
    a.scroll-cue                   quiet cue to #stages
  .page-body                    solid #090912 / #0b0b17 surface (z 10)
    section#stages               5-panel hover-expanding horizontal rail (desktop) / tap accordion (compact)
    section#shows                6-row unboxed ledger → native <dialog> production sheet
    section#rig                  3 interactive mode tabs + 36-bar LED-block equalizer + real engineering specs
    section#studio               crew story, 5 roles, 3-step advance-to-show-call workflow
    section#contact              Copy email + validated booking & advance form → VS-26-#### receipt + mailto draft
footer.site-footer             brand line + nav links + email + Back to top
dialog.show-dialog             native modal production sheet (photo, meta, run of show, gear list, pager)
```

### Scroll sequence

1. **Hero (`#top`, 100svh).** The LED Pixel Wall runs full-bleed behind a left-weighted gradient scrim. The bottom editorial bar holds the huge Panchang H1 *"Built to shake open air."*, the quiet tempo pills (`Set the pulse · 96 BPM · 120 BPM · 128 BPM`), one human lede, the magenta **Book a stage** CTA, the ghost **Play pulse** audio toggle and the quiet scroll cue. Above the fold there is no HUD, no fake telemetry, no floating card and no KPI strip.
2. **Stages (`#stages`).** On desktop (>= 900px) five full-height photographic panels sit in a horizontal accordion. Hovering a panel opens it smoothly (`flex-grow` 3.35), fades its vertical title out and reveals a two-column fact grid: crowd **Capacity**, **Rigging** style, **Lighting mood**, **Technical note**, plus a one-line summary. Clicking pins the panel; keyboard focus opens it too. Under 900px the same five stages become a vertical tap accordion using the `grid-template-rows: 0fr ↔ 1fr` mechanic, with a 16:10 photo and stacked facts.
3. **Shows (`#shows`).** A clean unboxed ledger: six fictional productions with Show, City, Year, Role and Format columns. Each row is a single 78px `<button>` with a gradient accent bar that scales in on hover/focus. Clicking opens a native `<dialog>` production sheet with a 16:10 photo, City / Year / Role / Format meta, a summary, **Run of show** (three timestamped highlights), **Gear list** (six real-world items) and Previous / Next pager buttons.
4. **Rig (`#rig`).** Three tabs (`Line Array Audio`, `Kinetic DMX Light`, `Real-Time LED Visuals`) with `role="tablist"` / `role="tab"` / `role="tabpanel"` and Arrow / Home / End keyboard support. Each panel pairs a live 36-bar LED-block equalizer (animated by `requestAnimationFrame`, paused off-screen, static under reduced motion) with five concise engineering spec rows.
5. **Studio (`#studio`).** Two first-person paragraphs, five fictional crew roles with real responsibilities, and a three-step workflow: **Advance and drawings**, **Load-in and focus**, **Show call** — named steps, icons and hairlines, no `01 / 02 / 03` numbering.
6. **Contact (`#contact`).** Direct advance inbox, one-tap **Copy email**, and a carbon-card form with Name, Email, Event date, Stage scale, Note. Empty/invalid submits show inline errors and focus the first invalid field; a valid submit generates a `VS-26-####` receipt, a summary, an **Open email draft** `mailto:` link and a **Write another inquiry** reset.
7. **Footer.** Brand name, short descriptor, five nav links, advance email, copyright line and **Back to top**, all on `#07070f` with a hairline top border.

---

## 2. Layer architecture (replaces the retired 4-plane photo stack)

Per the 2026-12-21 anti-formula rule, this template deliberately does **not** use the repeated `background photo + rembg cutout + 6-plate grid` recipe. It leads with a GPU shader wall and uses real photography only where the content calls for it (the five stage designs and the six production sheets).

| Layer | Z / position | Asset | Role | Notes |
|---|---|---|---|---|
| **LED Pixel Wall & Block Equalizer** | fixed, `z-index: 0` | Procedural GLSL (`LedPixelStage.jsx`), no texture files | Full-bleed hero energy: LED-block grid, equalizer bars per column, white-hot caps, sparse sparks, 3-tap analytic halo | Renders at a capped drawing buffer (~1120px wide, ratio `min(dpr, 1.5, 1120/w)`), pauses draw calls once the hero leaves the viewport; `?no-webgl` or context loss swaps in `.led-fallback` |
| **Scroll veil** | fixed, `z-index: 1` | CSS `#090912` | Fades the shader into obsidian as the hero scrolls away (`--veil` 0 → 0.94) | Driven by the same rAF scroll listener as scroll-spy |
| **Hero scrims** | inside `.hero`, pseudo-elements | CSS gradients | Left/bottom dark gradient guarantees ≥ 7:1 chalk-white text over the LED wall | Mobile uses a vertical 0.56 → 0.97 scrim |
| **Header** | fixed, `z-index: 60` | — | Brand + scroll-spy nav + progress rail | Gains translucent carbon + blur after 24px scroll (`is-stuck`) |
| **Page surface** | `z-index: 10` | CSS gradient `#090912 → #0b0b17 → #090912` | Opaque reading surface for all content below the hero | Keeps body copy contrast independent of shader brightness |
| **Photography** | in-flow | 11 Pexels WebP (inlined as data URIs) | Stage accordion photos (1200×900), production sheet photos (1000×625) | `aspect-ratio` containers, `oklch(1 0 0 / 0.12)` inset outlines, dark scrims, `width`/`height` attributes (Zero-CLS) |

### LED Pixel Wall + Block Equalizer shader — how it works

`src/components/LedPixelStage.jsx` mounts one Three.js `WebGLRenderer` (`antialias: false`, `alpha: false`, `depth: false`, `powerPreference: 'high-performance'`), an orthographic camera and a `PlaneGeometry(2, 2)` with a custom vertex shader that writes clip-space directly (`gl_Position = vec4(position.xy, 0.0, 1.0)`).

The fragment shader works in a grid of LED cells (`px = clamp(res.x / 44, 12, 40)`, giving ~44 columns at any width):

- **Block equalizer:** `colHeight(col, beat, cols)` mixes per-column hashes with a travelling `wave` (`sin(x * 19 - beat * 1.7 + …)`), a broad `band` envelope, a sharp beat `kick` (`exp(-fract(beat) * 4.6)`) and a slow breathing term, clamped to `0.10 … 0.95`. Every LED cell below that height is lit; the row just above it becomes a flickering white-hot **peak cap**; sparse cells above the bars flash as **sparks** on the kick.
- **LED mask:** a rounded-box SDF inside each cell (`abs(f - 0.5) - 0.385`, corner radius `0.055`) leaves a dark bezel gap so the wall reads as physical LED panels, with unlit cells rendered as faint phosphor dots (`stage * 0.56`).
- **Colour:** a sweeping `hueMix` mixes acid cyan `#08D9D6` and electric magenta-coral `#FF2E63` by column; top-of-bar cells blend toward chalk white `#F5F4F0`; caps are nearly white; the wall behind is deep obsidian indigo `#090912` lifted to carbon `#121222` near the top, plus a tiny centre kick tint.
- **Halo:** a 3-tap analytic glow (`k = -1 … 1`) computes neighbouring column heights inside the fragment shader — no post-processing pass, no render targets, cheap enough for SwiftShader and laptops.
- **Tempo sync without frame-rate drift:** the beat phase is **wall-clock based**: `phase = base + (now - start) / 1000 * bpm / 60`. When the BPM changes, the app re-bases `base` at that exact click moment and resets `start`, so the pulse rate changes instantly without a visual jump, and stays exact even if a software renderer drops frames. `getDebug()` exposes `bpm`, `pulseHz`, `phase`, `uniformBpm` and `frames`.
- **Interaction:** pointer position shifts the grid by up to ~0.55 cells with exponential smoothing (`uPointer`), disabled under reduced motion.
- **Reduced motion:** renders **one static frame** at `FIXED_BEAT = 0.22` and never starts the rAF loop; no pointer distortion; `frames` stays at 2–3 (initial resize) and `phase` stays `0.22`.
- **Performance:** the drawing buffer is capped near 1120px wide so the LED grid keeps the same 44-column rhythm while GPU cost stays modest; once `scrollY > 1.05 × innerHeight` the loop skips `renderer.render`, handing the main thread to the sections below (phase is still computed from wall time, so returning to the top resumes on beat).
- **Fallback:** `?no-webgl`, a thrown renderer error, or a `webglcontextlost` event sets `failed` and renders `.led-fallback` — a pure CSS LED grid + cyan/magenta radial glow — while every heading and control stays usable.

---

## 3. Visual system

### Colour system (60 / 30 / 10)

| Token | Value | Share | Use |
|---|---|---|---|
| `--bg` | `#090912` | 60% | Obsidian indigo page field, veil, LED gaps |
| `--bg-deep` | `#07070f` | — | Footer, deep edge |
| `--stage` | `#121222` | 30% | Carbon stage surfaces: stage list items, eq card, contact card, dialog sheet |
| `--stage-2` / `--stage-3` | `#18182c` / `#1f1f38` | — | Lifted gradients / hover surfaces |
| `--ink` | `#F5F4F0` | ink | Chalk white headlines, active labels, strong text |
| `--ink-2` | `#D6D8E2` | ink | Body copy on dark surfaces |
| `--muted` | `#9CA3B8` | ink | Cool slate metadata, labels, hints |
| `--magenta` | `#FF2E63` | 10% | Primary CTA (`Book a stage`), beat caps, light-mode eq, accent bar start |
| `--cyan` | `#08D9D6` | 10% | Active states, focus rings, audio-mode eq, LED-mode stems, hover accents |
| `--magenta-soft` / `--cyan-soft` | `#FF6A88` / `#7AF3F1` | — | Secondary accents on dark |
| `--coral-soft` | `#FF8FA6` | — | Inline form errors (contrast-safe on carbon) |
| `--line` / `--line-strong` | `rgba(245,244,240,.13 / .30)` | — | Hairlines, dividers, borders |
| `--field-line` | `rgba(245,244,240,.26)` | — | Form control borders |

No warm cream, no terracotta, no pure `#000`. Button text on `#FF2E63` is `#090912` (darker on the accent, not chalk on magenta, for contrast).

### Typography

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display | **Panchang** | 700, 800 | Big editorial headings, stage titles, dialog titles, receipt heading, 0.93–1.05 line-height, `-0.015` to `-0.025em` tracking, `text-wrap: balance` |
| Body & UI | **Switzer** | 400, 500, 600, 700 | Paragraphs, nav, buttons, form fields, tables; 16px base, `text-wrap: pretty` on paragraphs |
| Specs & data | **Commit Mono** | 400, 700 | Tempo pills, section hints, fact labels, rig specs, gear lists, receipt code, metadata; `font-variant-numeric: tabular-nums` on years, tempo and receipt |

All eight faces are inlined WOFF2 data URIs in `src/fonts.css`; `main.jsx` warms them with `document.fonts.load()` before the first React render so the hero never flashes a fallback face (CLS 0.000).

### Radii, spacing and craft tokens

- **Radii:** `--r-xl: 24px` (contact card), `--r-lg: 18px` (stage panels, eq card, stage list items), `--r-md: 14px` (mobile stage photo, process cards), `--r-sm: 10px` (eq screen), `--r-xs: 8px` (inputs inside the 24px card with 14px padding), `--r-pill: 999px` (buttons, tempo pills, nav indicator, tabs).
- **Concentric pairs:** contact card `24px` outer / `8px` field radius with `14px` card padding; dialog `20px` outer / `12px` photo radius with `8px` sheet padding; pill buttons and pill containers share `999px`.
- **Optical padding:** icon-leading buttons (audio toggle, Copy email) use `padding: 0 18px 0 16px` — 2px less on the icon side; Menu toggle uses `12px` icon side vs `14px` text side.
- **Photo outlines:** `outline: 1px solid oklch(1 0 0 / 0.12); outline-offset: -1px` on `.stage-item-figure`, `.show-sheet-figure`, and `box-shadow: inset 0 0 0 1px oklch(1 0 0 / 0.10)` on `.stage-panel`.
- **Shadows for elevation, borders for structure:** layered `box-shadow` on CTA, cards, dialog, active stage panel; borders on inputs, dividers, ledger rows, selected tabs.
- **Hover only where hover exists:** every `:hover` rule sits inside `@media (hover: hover)`; touch devices get no latched hover state.
- **Touch:** `-webkit-tap-highlight-color: transparent` on all controls; every visible button, link, tab, pill, input, select and footer link is ≥ 44×44px (audited per profile).
- **Scroll containment:** `overscroll-behavior: contain` on `.sheet-panel`, `.show-dialog` and `.compact-menu`; `html.dialog-open { overflow: hidden }` with `scrollbar-gutter: stable` so locking the page never shifts layout.
- **Motion curves:** `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` for entrances/expansions; `--spring: cubic-bezier(0.34, 1.36, 0.64, 1)` for magnetic pull, nav indicator and small state pops. No `ease-in` opens, no `scale(0)` modals; focus rings are instant `outline` (never tweened).

---

## 4. Every control works — interaction inventory

### Hero tempo pills — 96 / 120 / 128 BPM
- Three `<button>` pills inside `role="group" aria-label="Tempo"`, each 44px tall, `aria-pressed` reflects the selection, active pill has a cyan border/glow.
- Clicking re-bases the wall-clock phase in `LedPixelStage` (`tempoRef`), updates `liveRef.current.bpm`, writes `material.uniforms.uBpm.value` immediately and exposes `bpm` / `pulseHz` in `__voltaic.getDebug()`.
- Measured live pulse rates in the harness: 96 BPM → **1.600 beats/s**, 120 BPM → **2.000 beats/s**, 128 BPM → **2.133 beats/s** (±0.15 tolerance), and 96 < 120 < 128.
- The BPM value is shared with the Rig section: the equalizer animation and its `120 BPM` readout follow the selected tempo (tested at 128 BPM on desktop).

### Optional Web Audio synth pulse (OFF by default)
- `useAudioPulse(bpm)` creates **zero AudioContexts** until the visitor presses **Play pulse** (`audioContexts === 0`, `audioOn === false`, button `aria-pressed="false"` at load).
- On click: one `AudioContext` (fade-in master gain 0.16), a 25ms lookahead scheduler that schedules a sine kick (148→46 Hz pitch drop, four on the floor), a filtered saw bass in A minor, and an off-beat high-passed noise hat — tempo read from `bpmRef` so it follows the 96/120/128 pills live.
- On **Mute pulse** (or unmount): scheduler cleared, master gain ramps down, context closes after 90ms, state returns to `off`; button label flips back to **Play pulse**.
- Headless Chromium without an audio device logs one benign `AudioContext ... WebAudio renderer` warning; the harness filters that environmental line while still checking `audioOn`, `audioContexts`, `beatsScheduled ≥ 1` and `audioState`.

### Sticky scroll-spy header + progress rail
- Fixed `header.site-header` (68px desktop, 60px compact). On desktop (≥ 900px) five `.nav-link` anchors sit in a rail with a measured `.nav-indicator` pill that slides with a spring transition to the active link; `aria-current="location"` marks the active item.
- Under 900px the inline nav is replaced by a 44px **Menu** button that opens a blurred carbon sheet (`.compact-menu`) with five 52px links, a cyan active dot and the advance inbox. Escape closes it and returns focus to the toggle; clicking a link, clicking outside, or resizing to ≥ 900px closes it.
- Scroll-spy computes the active section from `scrollY + 36% viewport` (and forces `contact` at the bottom) in a rAF-throttled listener, setting `active` used by the header and `__voltaic.getDebug()`.
- A 2px gradient scroll progress hairline (`.scroll-rail-fill`) scales from `scaleX(0)` to `scaleX(1)` along the header bottom.
- Clicking any nav link (or footer link / **Book a stage** / scroll cue) smooth-scrolls with the fixed header offset (`header height + 10px`) — or jumps instantly under reduced motion. The brand wordmark and **Back to top** return to the hero.

### Magnetic primary CTA (`MagneticCTA.jsx`)
- **Book a stage** pulls toward a fine pointer by up to ±6px × ±4px with a spring transition (only when `(hover: hover) and (pointer: fine)` and not reduced motion). Keyboard focus never moves; pointer leave resets to `translate3d(0,0,0)`. This adapts the `magnetic-brass-dial` / `magnetic-cord-anchor` pack concepts read-only.

### Stage accordion (`StagesSection.jsx`)
- **Desktop (≥ 900px):** five `.stage-panel` articles in `.stage-rail[data-stages-mode="rail"]`. Each panel has a full-bleed 1200×900 photo, a scrim, a vertical collapsed title (`writing-mode: vertical-rl`), an `.stage-open` details block and an absolutely positioned full-panel `<button class="stage-hit">` with `aria-expanded` / `aria-controls` and a clear accessible label.
  - Pointer enter (`pointerType !== 'touch'`) opens the hovered panel; `focus` on its button opens it for keyboard users; click pins it.
  - CSS `flex-grow` transitions from 1 to 3.35 over 0.58s; width measurements in the harness confirm the open panel grows to ~509–540px while collapsed panels settle at ~161px (≥ 2.4× ratio).
  - Each expanded panel reveals **Capacity**, **Rigging**, **Lighting mood**, **Technical note** and a one-sentence summary; all five were hovered and asserted in the desktop run.
- **Compact (< 900px):** five `.stage-item` articles in `.stage-list[data-stages-mode="list"]`. Each header is a 72px `<button>` with `aria-expanded` / `aria-controls` and a rotating ChevronDown; the body animates with `grid-template-rows: 0fr ↔ 1fr` over 0.42s. First stage opens by default; tapping another opens it and closes the previous one; tapping the open one collapses it to 0px. The 16:10 figure uses a real photo and oklch inset outline.

### Shows ledger + native production-sheet `<dialog>` (`ShowsSection.jsx`, `ShowDialog.jsx`)
- Six fictional productions rendered as hairline-separated rows inside a semantic `<ul>`; each row is a single `<button class="show-row">` with data columns set in CSS grid (desktop: Show / City / Year / Role / Format / sheet icon; compact: title, city + year, role, format). On hover/focus a 3px cyan→magenta accent bar scales in, the row background warms to a cyan/magenta wash, the title brightens and the FileText icon turns cyan.
- Clicking a row calls `showModal()` on the single `<dialog class="show-dialog">`; React state `dialogIndex` drives content switching (Previous / Next wrap through all six) and `window.__voltaic.getDebug().dialogIndex`.
- The sheet contains: 16:10 photo (1000×625, top corners rounded 12px inside an 8px-padded 20px-radius panel), title, City / Year / Role / Format `<dl>`, summary, **Run of show** (3 timestamped items), **Gear list** (6 items), Previous / Next pager and a 44px close button (X icon).
- Modal behaviour: native focus containment plus an explicit Tab / Shift+Tab loop across the dialog's three buttons; Escape cancels and closes (`onCancel` preventDefault → `onClose`); clicking the backdrop (event target === dialog) closes; `html.dialog-open` locks page scroll with `scrollbar-gutter: stable`; `.sheet-panel` and `.show-dialog` use `overscroll-behavior: contain`; closing restores focus to the opening ledger row.

### Rig tabs + animated equalizer (`RigSection.jsx`, `EqualizerBars.jsx`)
- Three tabs: `Line Array Audio` (default), `Kinetic DMX Light`, `Real-Time LED Visuals`. Full ARIA tab pattern: `role="tablist"`, `role="tab"`, `aria-selected`, roving `tabIndex`, `aria-controls`, `role="tabpanel"`, and ArrowLeft / ArrowRight / ArrowUp / ArrowDown / Home / End keyboard movement.
- Each panel shows a carbon **eq card** with header (mode label + live `BPM` readout), a 36-bar equalizer (`role="img"` with descriptive label), and footer (`40 Hz`, `Pulse locked to tempo`, `16 kHz`), beside a spec column with heading, blurb and five `dt/dd` rows.
  - `audio`: 24 × L-Acoustics K2 per side, 12 × KS28 cardioid subs, DiGiCo Quantum 338, 64 Optocore channels, 102 dB LAeq FOH / 118 dB peak, delay rings at 42 m and 78 m aligned to 1.8 ms.
  - `light`: 48 × Robe BMFL WashBeam + 24 × Martin MAC Aura PXL, grandMA3 full-size 4,096 parameters over 24 sACN universes, 16-bit pan/tilt, 0.3 s cue crossfades, 82% truss load limit, full-trim rehearsals.
  - `led`: 640 m² ROE Visual Carbon X at 6.67 mm pitch, Brompton Tessera SX40 at 120 Hz genlocked, Notch + TouchDesigner 60 fps 10-bit playback, 10,240 × 3,840 canvas across 14 processor tiles, six 400 A feeds.
- `EqualizerBars` computes deterministic per-mode bar heights from wall-clock beat phase (`phase = base + elapsed * bpm / 60`), writing `transform: scaleY(...)` on 36 `<span class="eq-bar">` bars styled with a repeating-linear-gradient CSS mask so each bar reads as stacked LED blocks. Mode changes swap bar colours (cyan for audio, magenta-coral for light, cyan/magenta/chalk cycling for LED). The loop pauses when the rig panel is off-screen (IntersectionObserver) and never starts under reduced motion (static 0.22-phase heights).
- When the global BPM changes, the equalizer clock re-bases and its header readout updates (verified from 120 → 128 BPM).

### Contact form, receipt, copy email (`ContactSection.jsx`)
- **Copy email:** 44px ghost button with Copy/Check Lucide icon; writes `advance@voltaicsound.example` via `navigator.clipboard.writeText` with a `textarea` + `execCommand` fallback; label swaps to **Copied** for 2.2 seconds.
- **Validation:** `noValidate` form with custom inline validation on submit (required Name; email regex; Event date must match `YYYY-MM-DD` and be ≥ today, with `min={today}` on the date input; Stage scale required; Note ≥ 10 characters). Errors render as `.field-error` `<p role="alert">` with `aria-invalid="true"` and `aria-describedby`; focus moves to the first invalid field (`contact-name` → `contact-email` → `contact-date` → `contact-scale` → `contact-note`). Editing a field clears its error.
- **Stage scale options:** Club (up to 1,500) · Theatre (1,500 to 4,000) · Arena (4,000 to 20,000) · Festival (20,000+).
- **Receipt:** a valid submit generates `VS-26-` + 4 digits (e.g. `VS-26-4821`), replaces the form with a `role="status" aria-live="polite"` receipt panel showing the code in Commit Mono 21px cyan, the hint copy, a five-row summary of the submitted values, **Open email draft** (`mailto:advance@voltaicsound.example?subject=Booking%20inquiry%20VS-26-####&body=...` with Name, Email, Event date, Stage scale, Note and Receipt pre-encoded) and **Write another inquiry** (resets fields, errors and receipt; returns focus to Name).
- The receipt code is exposed in `window.__voltaic.getDebug().receipt`.

### Reduced motion and fallback
- `prefers-reduced-motion: reduce`: shader renders one static frame at beat 0.22 and never starts its loop; equalizer renders static bars; CSS kills transitions/animations (`0.001ms`), disables smooth scrolling, shows reveals immediately, parks the scroll cue dot, and disables magnetic pull; accordion, tabs, dialog and form remain fully functional via click/keyboard.
- `?no-webgl` (or WebGL failure): `.led-fallback` CSS LED grid + radial cyan/magenta glow replaces the canvas; debug reports `webgl: false, failed: true`; heading, pills, audio toggle, accordion, dialog, tabs, form and footer all work with no console errors.

---

## 5. Anti-AI-slop bar and `ui-skills-craft-rules.md` compliance

### Anti-slop rules — verified in every profile

| Rule | Result |
|---|---|
| Zero `text-transform: uppercase` | 0 computed occurrences across all visible elements in all 4 profiles |
| Zero ALL-CAPS eyebrow labels | 0 (scan skips numeric tempo/unit tokens like `96 BPM`, `40 Hz`; `BPM`, `LED`, `DMX`, `LAeq` acronyms inside sentence-case copy are allowed) |
| Zero `01 / 02 / 03` decorative numbering | 0 numbered headings or steps; the 3-step workflow uses named steps with icons |
| Zero `·` middle-dot chains | 0 in visible copy |
| Zero `—` em dashes / `–` en dashes | 0 in visible copy |
| Zero `→` / `↗` arrows on buttons or links | 0; icons come only from Lucide with `currentColor` and `1.5px` stroke |
| No fake telemetry / coordinates / HUD / stat strips | 0 matches for `AZ 045`, `FIG.`, `MODE //`, lat/long or `NaN`; hero has only H1 + tempo group + lede + 1 CTA + audio toggle + scroll cue |
| Humanized copy | First-person studio voice, concrete real-world gear and schedules, contractions where natural; no "elevate", "seamless", "unleash", "cutting-edge" |
| Contrast | Chalk ink `#F5F4F0` / `#D6D8E2` over obsidian + dark hero scrims; mobile hero scrim runs 0.56 → 0.97 vertical alpha; ink-on-magenta CTA uses `#090912` text |
| Palette discipline | Obsidian indigo `#090912`, carbon `#121222`, chalk `#F5F4F0`, cool slate `#9CA3B8`, magenta-coral `#FF2E63`, acid cyan `#08D9D6`; zero warm cream/terracotta |

### `ui-skills-craft-rules.md` (2026-12-24) checklist

- **Concentric radii:** card `24px`/field `8px` with `14px` padding; dialog `20px`/photo `12px` with `8px` padding; pill buttons in pill containers.
- **Optical padding:** 2px less on the icon side for icon-leading controls (audio toggle, Copy email, Menu toggle).
- **Shadows / borders:** layered transparent shadows for CTA, cards, dialog and active panels; borders for inputs, dividers, ledger rows and selected tabs; `border: 1px solid transparent` baked into `.btn` for forced-colors.
- **Photo outlines:** pure monochrome `oklch(1 0 0 / 0.12)` inset outlines, never tinted.
- **Hover-capable only:** every hover rule inside `@media (hover: hover)`; `-webkit-tap-highlight-color: transparent` globally on controls.
- **Overscroll containment:** `overscroll-behavior: contain` on `.sheet-panel`, `.show-dialog`, `.compact-menu`.
- **Single icon library:** Lucide only (`Menu`, `X`, `Volume2`, `VolumeX`, `ChevronDown`, `FileText`, `Copy`, `Check`, `ClipboardList`, `SlidersHorizontal`, `Radio`), `strokeWidth={1.5}`, `currentColor`.
- **No `ease-in`, no `scale(0)`:** opens use `--ease-out` or `--spring` and start from `translateY(8–14px)` / `scale(0.985)`; focus rings are instant outlines.
- **Interruptible state changes:** stage accordion uses transitioned `flex-grow` / `grid-template-rows`; tabs cross-fade specs with a 0.34s `specIn`; Copy button keeps locked width via its label swap.
- **Frequency-calibrated motion:** high-frequency interactions (nav, pills, rows, tabs) are snappy 0.18–0.38s; only the hero shader and accordion expansion carry theatre.
- **`aspect-ratio` on every media container:** `.stage-item-figure` and `.show-sheet-figure` (16:10 / 16:9 on small screens); `width`/`height` on every `<img>`.
- **`text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs**, `tabular-nums` on years, tempo, dates and receipt codes.
- **≥ 44×44px touch targets** on every button, tab, pill, nav link, row, input, select, textarea and footer link (audited per profile).

### Read-only reuse from `component-packs/` (packs untouched)

| Pack module | How it shaped this build |
|---|---|
| `component-packs/2026-12-19-cinematic-3d-shaders-pack/modules/opt-in-web-audio-switch.json` | Pattern for `useAudioPulse`: no AudioContext before the user switch, clean fade-out and context close on mute/unmount |
| `component-packs/2026-12-19-cinematic-3d-shaders-pack/modules/spring-loaded-tab-rail.json` | Pattern for the sliding active pill `.nav-indicator` in the header |
| `component-packs/2026-12-19-cinematic-3d-shaders-pack/modules/expandable-ledger-row.json` | Pattern for the `grid-template-rows: 0fr ↔ 1fr` compact stage accordion |
| `component-packs/2026-12-19-cinematic-3d-shaders-pack/modules/magnetic-brass-dial.json` + `2026-12-20-pendulum-kinetic-pack/modules/magnetic-cord-anchor.json` | Pattern for `MagneticCTA` (restrained pointer pull on the hero CTA only) |
| `component-packs/2026-12-11-festival-showtime-pack/modules/audio-stage-equalizer.json` | Concept reference for a live stage equalizer with synthetic fallback and play state (rebuilt from scratch as a 36-bar LED-block equalizer) |

No file under `component-packs/` or `effects-shelf/` was modified. `effects-shelf/` remains frozen.

---

## 6. Photography sources (Pexels License, free to use)

All photos were fetched from `images.pexels.com` with `auto=compress&cs=tinysrgb&w=1400&fm=jpg` (JPEG pinned so Chromium never receives AVIF), cropped with Pillow `ImageOps.fit(..., method=LANCZOS)` and saved as WebP quality 72, method 6.

| Slot | File (bundled in `src/assets/img/`) | Pexels photo | Photographer | Size | Crop centering |
|---|---|---|---|---|---|
| Stage 1 | `stage-aurora-spine.webp` | [17570361 — View of Audience and Illuminated Stage at a Concert during a Festival](https://www.pexels.com/photo/view-of-audience-and-illuminated-stage-at-a-concert-during-a-festival-17570361/) | Pexels User | 1200×900 | 0.50, 0.46 |
| Stage 2 | `stage-blackwater-ring.webp` | [2263435 — Stage Lights](https://www.pexels.com/photo/stage-lights-2263435/) | Teddy Yang | 1200×900 | 0.50, 0.50 |
| Stage 3 | `stage-tidewall.webp` | [30169356 — Vibrant Nighttime Music Festival with LED Lights](https://www.pexels.com/photo/vibrant-nighttime-music-festival-with-led-lights-30169356/) | Jeremy Li | 1200×900 | 0.50, 0.48 |
| Stage 4 | `stage-prism-yard.webp` | [20407014 — View of a Stage at a Festival](https://www.pexels.com/photo/view-of-a-stage-at-a-festival-20407014/) | Sebastiaan Stam | 1200×900 | 0.50, 0.48 |
| Stage 5 | `stage-nightshift.webp` | [8512201 — A Band Performing on the Stage](https://www.pexels.com/photo/a-band-performing-on-the-stage-8512201/) | Big Bag Films | 1200×900 | 0.52, 0.50 |
| Show 1 | `show-tidal-bloom.webp` | [15203359 — Large Crowd on a Music Festival](https://www.pexels.com/photo/large-crowd-on-a-music-festival-15203359/) | Bence Szemerey | 1000×625 | 0.50, 0.50 |
| Show 2 | `show-static-bloom.webp` | [6782324 — People Watching Concert](https://www.pexels.com/photo/people-watching-concert-6782324/) | Bence Szemerey | 1000×625 | 0.50, 0.50 |
| Show 3 | `show-ochre-nights.webp` | [30215324 — Vibrant Indoor Concert with Dynamic Lights](https://www.pexels.com/photo/vibrant-indoor-concert-with-dynamic-lights-30215324/) | Jeremy Li | 1000×625 | 0.50, 0.50 |
| Show 4 | `show-halfmoon-grove.webp` | [12657546 — Crowd of People at a Music Festival](https://www.pexels.com/photo/crowd-of-people-at-a-music-festival-12657546/) | James Frid | 1000×625 | 0.50, 0.50 |
| Show 5 | `show-voltage-pier.webp` | [2905700 — Photo of Crowd During Night Time](https://www.pexels.com/photo/photo-of-crowd-during-night-time-2905700/) | Zak Bentley | 1000×625 | 0.50, 0.52 |
| Show 6 | `show-afterhours-relay.webp` | [31556408 — Dynamic DJ Performance with Vibrant Lights](https://www.pexels.com/photo/dynamic-dj-performance-with-vibrant-lights-31556408/) | Sai Krishna Sudevan | 1000×625 | 0.56, 0.48 |

All 11 stage/show photos are inlined WebP data URIs with zero network requests. The harness asserts all 5 stage photos decode at 1200×900 in both rail and list layouts, and that the Tidal Bloom dialog photo decodes at 1000×625; all four dialogues opened during the run (Tidal Bloom, Static Bloom, Afterhours Relay, Ochre Nights) rendered their photos cleanly with zero failed requests. No Pinterest pins, no copyrighted artwork, no procedural image stand-ins.

---

## 7. Accessibility and responsive behaviour

- **Semantics:** one `<h1>`, five section `<h2>`s, `<h3>`/`<h4>` inside stages/rig/studio/dialog, `<nav aria-label="Primary">` / `<nav aria-label="Compact primary">` / `<nav aria-label="Footer">`, `<main>`, `<footer>`, `<table>`-free ledger built from `<ul><li><button>`, `<dl>` for facts/specs/meta, `<figure>` for photos, `<form aria-label="Booking and advance inquiry">`.
- **Keyboard:** skip link; visible instant focus rings (`outline: 2px solid #08D9D6`); header menu Escape closes and restores focus; stage panel buttons open on focus; tablist Arrow/Home/End; dialog opens focused on Close, Tab/Shift+Tab trapped, Escape cancels, backdrop click closes, focus restored to trigger; form submit focuses first invalid field; receipt `role="status" aria-live="polite"`; copy email button `aria-live="polite"`; audio toggle `aria-pressed`; BPM pills `aria-pressed`.
- **Responsive breakpoints:** `1099px` (tighten stage facts), `899px` (compact header + menu, single-column rig/studio/contact, stacked process, vertical stage list), `760px` (vertical hero scrim, mobile ledger rows, 2-column dialog meta, single-column dialog lists, stacked footer), `640px` (smaller hero type, stacked rig tabs, shorter eq, tighter contact card), `560px` (single-column form rows, full-width submit), `max-height: 560px` (short landscape hero compression without hiding any control).
- **Verified viewports:** 1440×900 desktop, 390×844 mobile touch, 844×390 mobile landscape, 1440×900 `prefers-reduced-motion: reduce`, plus `?no-webgl` fallback. Zero horizontal overflow at load and in every section on every profile.

---

## 8. Verification harness (`/workspace/voltaic-verify/`)

### Files

| File | Purpose |
|---|---|
| `verify.mjs` | Full Playwright suite (~1,000 lines): boots the app, checks WebGL/fonts/CLS, runs BPM rate measurements, audio opt-in, header scroll-spy, stage accordion, shows dialog focus trap + pager, rig tabs + equalizer animation, studio content, contact validation/receipt/mailto/copy, footer, overflow walk, anti-slop + craft audit, touch-target audit, hover-delta checks, and (local desktop) the `?no-webgl` fallback. Writes `verify-{local,live}-{profile}.json` |
| `run.sh` | Serves `dist/` on `127.0.0.1:8994` and runs a node script with the Node 20 binary, Playwright browsers and ATK library path |
| `run-profile.sh` | Convenience wrapper (`VP=desktop\|mobile\|landscape\|reduced ./run-profile.sh [live]`) |
| `deploy.py` | Dry-run/upload to the CodeSandbox Define API, writes `deploy.json` |
| `deliver-shots.mjs` | Captures the live delivery screenshots to `downloads/` and bonus evidence to `shots/` |
| `look.mjs` | Fast visual sweep across desktop, mobile, landscape and reduced |
| `run-{local-}{desktop,mobile,landscape,reduced}.log` + `run-live-*.log` | Full pass/fail logs from each profile run |
| `shots/` | Local and live evidence screenshots |

### Commands

```bash
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
cd /workspace/templates/voltaic-sound-pixel-react && npm run build
cd /workspace

# Local, all four profiles
VP=desktop   ./voltaic-verify/run.sh verify.mjs    # 124 checks
VP=mobile    ./voltaic-verify/run.sh verify.mjs    # 109 checks
VP=landscape ./voltaic-verify/run.sh verify.mjs    # 109 checks
VP=reduced   ./voltaic-verify/run.sh verify.mjs    # 117 checks (desktop 1440x900, reducedMotion: reduce)

# Deploy and verify the live URL
python3 voltaic-verify/deploy.py
LIVE=1 BASE=https://nhrhxk.csb.app VP=desktop ./voltaic-verify/run.sh verify.mjs
# ... same for mobile / landscape / reduced

# Delivery screenshots from the live URL
./voltaic-verify/run.sh deliver-shots.mjs
```

### What the harness asserts (selection)

- **Boot / shader:** `__voltaic` debug API, LED canvas fills viewport, WebGL booted and frames advancing (non-reduced), one static frame at phase 0.22 (reduced), self-hosted Panchang / Switzer / Commit Mono loaded, zero Google Fonts requests (live host chrome's own Inter requests filtered), CLS load < 0.02 and clean scroll-through < 0.02.
- **Hero / tempo / audio:** H1 exact text, Panchang font and ≥ 26px, `text-wrap: balance`, lede, CTA href and 44px height, tempo pills 96/120/128 with `aria-pressed`, BPM rate measured over wall-clock phase deltas (`1.6`, `2.0`, `2.133` beats/s, monotonic), zero AudioContexts at load, Play pulse creates one context and schedules beats, Mute pulse stops and reverts, magnetic pull only on fine-pointer non-reduced desktop.
- **Header / scroll-spy:** fixed header height, 5 links, active indicator visible/width, `is-stuck` and progress rail scale, nav to Shows/Rig/Studio/Contact/Stages lands with section top within header+80px and matching `active`, compact menu open/Escape/focus-return/link click, brand returns to top.
- **Stages:** 5 images decoded 1200×900, desktop rail hover for all five stage panels with all four fact fields and summary, active width ≥ 2.4× collapsed, focus expansion, hover moves chip; compact list first-open, tap open/close/reopen, full facts and no overflow, grid height > 250px when open and < 24px when closed.
- **Shows / dialog:** all 6 rows match expected show/city/year/role/format, button rows ≥ 44px, native `<dialog>` open, image 1000×625, meta, 3 run-of-show items, 6 gear items, scroll lock + overscroll containment, focus on close button, Tab/Shift+Tab trap across 3 focusables, Next → Static Bloom Tour, Previous twice wraps to Afterhours Relay, Escape closes + focus returns to trigger, backdrop click closes, X closes.
- **Rig:** 3 tabs with ARIA, default audio specs (L-Acoustics, DiGiCo), 36 bars + 120 BPM readout, animation frames advancing (non-reduced; static in reduced), light tab specs/colour, LED tab specs/colour, keyboard Arrow/Home/End, 128 BPM sync check on desktop.
- **Studio:** heading, 2017 Lisbon story, 5 crew names/roles/lines, 3 named process steps with icons and no numbering.
- **Contact:** email + mailto, 5 labels, copy-to-clipboard equals address and toggles Copied → Copy email, empty submit yields 5 errors + focus Name, bad email + past date yields 2 errors + focus Email, valid submit yields `VS-26-\d{4}` receipt matching summary + decoded mailto subject/body, reset clears form and receipt.
- **Footer:** brand, 5 nav links, email, Back to top, no overflow.
- **Audit:** zero bad characters, plain sentence-case headings, zero numbered headings, zero CSS uppercase, zero ALL-CAPS eyebrows, zero telemetry, zero arrow glyphs, 44×44 touch targets across all visible controls, palette tokens, font pairing, oklch outline rule, hover media rule, overscroll containment, transparent tap highlight, radius/44px/reduced-motion rules.
- **Hover-Delta (desktop):** ledger row background, accent bar and title colour measurably change on hover; Book a stage background, glow and magnetic transform measurably change.
- **Errors:** zero app console / page / request failures across the entire run.

### Local results

| Profile | Viewport | Checks | Failed | CLS load | CLS scroll | Notes |
|---|---|---|---|---|---|---|
| desktop | 1440×900 | **124 / 124** | 0 | 0.000 | 0.000 | + `?no-webgl` fallback (`webgl:false, failed:true, fallbackVisible:true, errors:[]`) |
| mobile | 390×844 touch | **109 / 109** | 0 | 0.000 | 0.000 | List accordion, compact menu |
| landscape | 844×390 touch | **109 / 109** | 0 | 0.000 | 0.000 | Hero fits 390px height with all controls |
| reduced | 1440×900 reduce | **117 / 117** | 0 | 0.000 | 0.00001 | Shader static frame, eq static, transitions off |
| **Total** | — | **459 / 459** | **0** | — | — | **0 console/page/request errors** |

### Live results

See the final live verification summary at the bottom of §11 (re-run on **https://nhrhxk.csb.app/** with the same four profiles; CodeSandbox's preview gate is passed automatically and its injected host iframe/Inter font requests are filtered as host chrome).

---

## 9. Build and deploy

```bash
# Build
cd templates/voltaic-sound-pixel-react
npm install
npm run build          # -> dist/ (text-only: index.html + CSS + app JS + Three vendor JS)

# Deploy (create-only static sandbox via CodeSandbox Define API)
python3 /workspace/voltaic-verify/deploy.py            # --dry to inspect payload
# -> .cache / voltaic-verify/deploy.json:
#    sandbox_id nhrhxk, live https://nhrhxk.csb.app/, editor https://codesandbox.io/s/nhrhxk
```

- `vite.config.js`: `base: './'`, React plugin, `cssCodeSplit: false`, `assetsInlineLimit: 100 MB`, `chunkSizeWarningLimit: 6000`, Three.js split into a `three` vendor chunk.
- Why text-only: the static Define API stores text files. Inlining WOFF2 fonts in `fonts.css` and WebP photos in the app bundle (Vite data URIs) means `dist/` contains only `index.html`, one CSS file and two JS files — no binary assets, no extra requests, works on any static host or sub-folder.
- CodeSandbox notes: the first visit to a fresh `*.csb.app` sandbox shows a one-time "Yes, proceed to preview" gate; the live page also carries CodeSandbox's own "Open Sandbox" iframe and Inter font request, both host chrome (hidden/filtered in verification and delivery captures). Our app itself makes zero third-party runtime requests.

---

## 10. File map

```
templates/voltaic-sound-pixel-react/
├── index.html                       Title, description, OG tags, inline SVG favicon, #root
├── package.json                     React 18.3.1 · Vite 5.4.21 · Three.js 0.170.0 · lucide-react 0.468
├── package-lock.json
├── vite.config.js                   base './', inlined assets, three vendor chunk
├── sandbox.config.json              {"template":"static"}
├── README.md                        this document
├── dist/
│   ├── index.html
│   └── assets/
│       ├── index-C31xuZGs.js        app bundle incl. 11 WebP data URIs
│       ├── style-D8b2Wh0f.css       styles incl. 8 WOFF2 data URIs
│       └── three-cHeFYVmV.js        Three.js r170 vendor chunk
└── src/
    ├── main.jsx                     font warm-up + createRoot
    ├── fonts.css                    Panchang 700/800, Switzer 400/500/600/700, Commit Mono 400/700
    ├── App.jsx                      state, scroll-spy, veil, nav, dialog index, __voltaic debug API
    ├── data/
    │   └── content.js               BRAND, NAV, TEMPOS, HERO, STAGES (5), SHOWS (6), RIG_MODES (3), STUDIO, CONTACT
    ├── hooks/
    │   ├── useReducedMotion.js      prefers-reduced-motion listener
    │   ├── useMediaQuery.js         matchMedia hook (stage rail vs list)
    │   └── useAudioPulse.js         opt-in Web Audio synth pulse scheduler + teardown
    ├── components/
    │   ├── LedPixelStage.jsx        Three.js GLSL LED Pixel Wall & Block Equalizer + fallback
    │   ├── SiteHeader.jsx           sticky header, sliding nav indicator, compact menu, progress rail
    │   ├── HeroSection.jsx          100svh hero, tempo pills, CTA, audio toggle, scroll cue
    │   ├── MagneticCTA.jsx          restrained magnetic pull for the primary CTA
    │   ├── StagesSection.jsx        desktop hover-expanding rail / compact tap accordion
    │   ├── ShowsSection.jsx         6-row unboxed ledger
    │   ├── ShowDialog.jsx           native <dialog> production sheet + focus trap + pager
    │   ├── RigSection.jsx           3 ARIA tabs + specs
    │   ├── EqualizerBars.jsx        36-bar LED-block equalizer (rAF, off-screen pause, reduced static)
    │   ├── StudioSection.jsx        story, crew list, 3-step process
    │   ├── ContactSection.jsx       copy email, validated form, VS-26-#### receipt, mailto draft
    │   ├── SiteFooter.jsx           connected footer
    │   └── Reveal.jsx               quiet opacity + 14px rise entrance (skipped when reduced)
    ├── styles/
    │   └── main.css                 tokens, layout, components, hover-capable rules, responsive, reduced motion
    └── assets/
        └── img/                     11 WebP photos (5 stages 1200×900, 6 shows 1000×625)

voltaic-work/
├── build_assets.py                  reproducible fonts.css + WebP crop pipeline
├── raw/                             downloaded Pexels JPEGs (1400px, pinned &fm=jpg)
├── candidates/                      contact sheets used for photo selection
└── bundled.jpg                      contact sheet of final WebP crops

voltaic-verify/
├── verify.mjs · run.sh · run-profile.sh · deploy.py · deliver-shots.mjs · look.mjs
├── deploy.json · fallback.json
├── verify-{local,live}-{desktop,mobile,landscape,reduced}.json
├── run-*.log
└── shots/                           local + live evidence screenshots
```

---

## 11. Data index and verification record

### Stages (5)

| id | Title | Kind | Capacity | Rigging | Lighting mood | Technical note |
|---|---|---|---|---|---|---|
| `aurora-spine` | Aurora Spine | Open-air festival main stage | 38,000 people | 12-point ground support with a 44 m LED spine | Coral wash, cool cyan beam fans and low haze | 1.2 MW service, 38-minute changeover and two delay rings at front of house |
| `blackwater-ring` | Blackwater Ring | Arena in the round | 18,500 people | 360-degree cable bridge with 24 winched trusses over the floor | Cold cyan searchlights, hard white strobes and blackouts on the beat | 96 motor points, 360-degree PA and a 42 dB low-end limit at the upper rim |
| `tidewall` | Tidewall | Waterfront festival stage | 22,000 people | 18 m LED wall towers on marine ballast and sealed truss | Phosphor cyan and magenta blocks with a slow tidal chase | Salt-air sealed cabinets, 24 mm pixel pitch read cleanly at 40 m |
| `prism-yard` | Prism Yard | Touring sculptural stage | 14,000 people | Self-climbing portal frame with 16 corner winches | White sculpture spikes, amber floor lights and tight smoke drapes | Six-hour load-in, 20 trucks and a 4-tonne roof point limit |
| `nightshift-room` | Nightshift Room | Warehouse club rig | 1,200 people | Low-hung mirror ball rig with six floor totems | Magenta wash, tight violet beams and a hand-followed lead vocal | 96 dB LAeq limit at the mixer, with no delay stack needed |

### Shows (6)

| id | Show | City | Year | Role | Format | Run of show | Gear highlight |
|---|---|---|---|---|---|---|---|
| `tidal-bloom` | Tidal Bloom Festival | Lisbon | 2026 | Stage design and full production | Main stage, 3 days | Gates 14:00 · Headline 20:15 · Curfew 23:10 | 24 × L-Acoustics K2, DiGiCo Quantum 338, grandMA3, ROE Carbon X 6.67 mm |
| `static-bloom` | Static Bloom Tour | Rotterdam | 2025 | Lighting and LED visuals | Arena tour, 14 dates | Doors 17:30 · Set 20:45 · Walk-out 22:20 | grandMA3 + 4 NPUs, 48 × Robe BMFL, 24 × MAC Aura PXL, ROE Carbon X 4.8 mm |
| `ochre-nights` | Ochre Nights | Seoul | 2025 | Sound system design | Warehouse, 6 nights | Tuning 18:00 · Doors 19:30 · Headline 21:00 | d&b KSL arrays, 12 × SL-SUB, DiGiCo SD12, Shure Axient Digital |
| `halfmoon-grove` | Halfmoon Grove | Portland | 2024 | Stage build and rigging | Forest amphitheatre, 2 days | Site walk 08:00 · Rig check 15:30 · Sunset set 19:45 | ROE Black Onyx, 16 × L-Acoustics Kara II, 8 × SB18, Robe Spiider |
| `voltage-pier` | Voltage Pier | Osaka | 2024 | Full production | Waterfront festival, 2 days | Roadmap 13:00 · Doors 19:00 · Final 22:40 | 32 × K1/Kara, 24 × KS28, 72 × Robe BMFL/SuperSpider, 560 m² LED canopy |
| `afterhours-relay` | Afterhours Relay | Manchester | 2023 | Club rig and DMX programming | Warehouse club, 9 nights | Doors 22:00 · Peak 00:30 · Close 03:00 | 12 × MAC Aura PXL, 8 × Robe Spiider, grandMA3 light, Pioneer DJM-V10 |

### Rig modes (3)

| Mode | Heading | Spec highlights |
|---|---|---|
| `audio` | Line Array Audio | 24 × K2 per side, 12 × KS28 cardioid subs, 102 dB LAeq FOH / 118 dB peak, DiGiCo Quantum 338 + 64 Optocore channels, delay rings 42 m / 78 m aligned 1.8 ms |
| `light` | Kinetic DMX Light | 48 × Robe BMFL + 24 × MAC Aura PXL, grandMA3 full-size 4,096 params / 24 sACN universes, 16-bit pan/tilt, 0.3 s cue crossfades, 82% truss limit, full-trim rehearsals |
| `led` | Real-Time LED Visuals | 640 m² ROE Carbon X at 6.67 mm, Brompton Tessera SX40 @ 120 Hz genlock, Notch + TouchDesigner 60 fps 10-bit, 10,240 × 3,840 canvas / 14 processor tiles, six 400 A feeds |

### Crew & process

- **Mara Solberg** — Production designer · stage, sightlines, crowd flow, 15 years and four main stages.
- **Dev Raghunathan** — Head of audio · designs and tunes every PA from 1,200-cap rooms to 38,000 outdoors.
- **Lena Okafor** — Lighting director · show programming, timecode, every cue on the beat.
- **Tobias Varela** — LED and playback lead · pixel mapping, playback rig, 640 m² of wall.
- **Hana Petrov** — Technical producer · advance, rigging plans, power, permits, trucks, call sheets.
- **Workflow:** Advance and drawings (6–12 weeks out) → Load-in and focus (2–4 days before doors) → Show call (midday to load-out).

### Contact & receipt

- Advance inbox: `advance@voltaicsound.example` (demo domain, `.example` reserved)
- Receipt format: `VS-26-####` (four digits)
- Scales: Club (up to 1,500) · Theatre (1,500 to 4,000) · Arena (4,000 to 20,000) · Festival (20,000+)
- Validation: Name required · email regex · date valid ISO and ≥ today · scale required · note ≥ 10 chars
- Mailto draft: `mailto:advance@voltaicsound.example?subject=Booking%20inquiry%20VS-26-####&body=...`

### Live verification record (`https://nhrhxk.csb.app/`)

| Profile | Viewport | Checks | Failed | CLS load | CLS scroll | Report |
|---|---|---|---|---|---|---|
| desktop | 1440×900 | **124 / 124** | 0 | 0.000 | 0.00001 | `verify-live-desktop.json` |
| mobile | 390×844 touch | **109 / 109** | 0 | 0.000 | 0.000 | `verify-live-mobile.json` |
| landscape | 844×390 touch | **109 / 109** | 0 | 0.000 | 0.000 | `verify-live-landscape.json` |
| reduced | 1440×900 reduce | **117 / 117** | 0 | 0.000 | 0.00001 | `verify-live-reduced.json` |
| **Live total** | — | **459 / 459** | **0** | — | — | **0 app console/page/request errors** |

Live runs pass the one-time CodeSandbox "Yes, proceed to preview" gate automatically and filter CodeSandbox's own host chrome (the injected `sb__open-sandbox` iframe and its Inter font request) as non-app noise. Live delivery screenshots were captured with `deliver-shots.mjs` after the shader passed the same checks: `downloads/voltaic-sound-live.png`, `downloads/voltaic-sound-stages.png`, `downloads/voltaic-sound-mobile.png`.

---

## 12. Five-minute cross-profession remix guide

The content lives in `src/data/content.js` and the palette/type in `src/styles/main.css` (`:root`). Everything else — the shader, accordion, ledger, dialog, equalizer, form, validation and receipt — is reusable for any live-event or production practice.

| New profession / business | What to change first | Keep | Suggested palette tweak |
|---|---|---|---|
| **Festival promoter (multi-stage festival)** | Rename the studio to your festival brand; replace the 5 stage entries with your actual stages (Main, Tent, Forest, Waterfront, Club) and capacities; swap Pexels IDs in `voltaic-work/build_assets.py`; change the Booking form scales to ticket tiers or sponsorship packages | Tempo pills and LED shader (set default BPM to your headline genre, e.g. 128 for techno, 96 for dub/ambient); stage accordion; shows ledger as past editions | Keep obsidian + magenta/cyan; shift magenta to festival orange `#FF7A1A` and cyan to lime `#B6FF3B` |
| **Live music venue / concert hall** | Rename the brand; swap "Shows" for an upcoming season calendar (change the "open any row" dialog to event pages with date, doors, support act and ticket link); swap stage accordion for venue rooms (Main Hall, Studio, Terrace, Club) | Scroll-spy header, native dialog sheet, contact form with date field → receipt, Copy email | Deep navy `#081020`, brass gold `#F2B84B`, ice blue `#7CE8FF` |
| **Touring sound & lighting rental company** | Keep Rig section as the centrepiece; replace stage designs with your rental packages and speaker/light inventories; change Shows to recent tours/locations; add certifications in Studio | Rig tabs, 36-bar equalizer, specs `dl`, gear lists in dialog | Carbon `#101014`, safety yellow `#FFD233`, signal red `#FF4D3D` |
| **DJ / electronic producer / club night** | Replace stages with club residencies or visual sets; change tempo pills to your real BPM range (e.g. 124 / 128 / 138); swap show photos for your event shots; CTA becomes "Book a night" or "Request a set" | LED Pixel Wall & Block Equalizer, opt-in audio pulse, club stage lighting, contact receipt | Pure black-indigo `#07070F`, electric violet `#9B5CFF`, acid lime `#C8FF3D` |
| **Theatre company / performing arts studio** | Rename "Stages" to "Productions" with capacity/venue, rigging, lighting mood and stage note (same fields work); change Rig tabs to Sound, Lighting, Scenic/Projection; change 3-step workflow to Development → Get-in/tech → Opening night | Accordion, production-sheet dialog with run of show, contact form, footer | Deep forest `#07120E`, warm brass `#E8B04B`, stage red `#E63946` (avoid cream/terracotta page field) |
| **Brand activation / launch event agency** | Swap stages for event formats (Product launch, Pop-up, Conference keynote, Immersive installation, Awards night); Shows becomes case studies with results in the run-of-show list; add budget tiers in the contact scale select | Everything structural; magnetic CTA, dialog sheets, receipt/mailto | Midnight `#0A0E1A`, electric blue `#2F80FF`, hot coral `#FF4D6D` |
| **Motorsport / stadium event producer** | Replace stage panels with circuit/stadium zones (Main straight, Paddock, Fan Zone, Podium, Night stage); change rig spec rows to PA, DMX light towers and giant LED screens; shows ledger to race weekends | Tempo pills (as broadcast pace), LED shader, accordion, dialog, validated booking form | Graphite `#0C0C0D`, racing green `#00D084`, signal orange `#FF6A00` |

**Steps that cover 90% of a remix:**

1. **Copy first:** edit `HERO`, `BRAND`, `STAGES`, `SHOWS`, `RIG_MODES`, `STUDIO`, `CONTACT` in `src/data/content.js` (keep the sentence-case, no-dash, no-middle-dot voice).
2. **Photos:** add/replace `(pexels_id, (width, height), centering)` rows in `voltaic-work/build_assets.py` and run `python3 voltaic-work/build_assets.py` to re-crop WebP and regenerate `fonts.css` if fonts change.
3. **Palette:** edit the `:root` tokens in `src/styles/main.css` and the three GLSL colour constants (`coral`, `cyan`, `chalk`, `ink`, `stage`) in `LedPixelStage.jsx`.
4. **Tempo:** change `TEMPOS` and the default `useState(120)` in `App.jsx`.
5. **Rebuild & verify:** `npm run build`, then run the four Playwright profiles and deploy with `deploy.py`.

---

## 13. Dense analytic keyword and alias block (typo-tolerant search)

**Primary identity / subject:** Voltaic Sound Lab, Voltaic Sound, Voltaic, voltiac sound lab, voltaic sound lab portfolio, high-energy music template, high-energy website template, festival stage production studio, concert stage design studio, live event production portfolio, tour production company website, sound and lighting company website, stage rig portfolio, festival main stage portfolio, music venue production site, stage design agency template.

**Sections & features:** LED Pixel Wall, LED wall shader, Block Equalizer shader, equalizer blocks, phosphor pixel wall, Three.js GLSL shader, WebGL hero, custom fragment shader, Glsl shader background, Scrolltide inspired, Scrolltide shader families (Solid Block Equalizer, Pixel LED Wall), BPM tempo switcher, 96 BPM, 120 BPM, 128 BPM, live tempo pills, beat-synced shader, opt-in Web Audio, synth pulse, click to play audio, muted by default audio policy, scroll-spy header, sticky header, scroll progress rail, magnetic CTA, hover-expanding horizontal accordion, stage accordion, festival stage panels, crowd capacity, rigging style, lighting mood, technical note, tour archive ledger, production sheet dialog, native HTML dialog, focus trap, run of show, gear list, L-Acoustics K2, KS28, d&b KSL, DiGiCo Quantum 338, grandMA3, Robe BMFL, Martin MAC Aura PXL, ROE Visual Carbon X, Brompton Tessera SX40, Notch TouchDesigner, line array audio, kinetic DMX light, real-time LED visuals, animated equalizer bars, 36-bar equalizer, crew and process, advance to show call, booking advance form, inline form validation, VS-26 receipt, prefilled mailto draft, copy email one tap, connected footer, prefers-reduced-motion, WebGL fallback, zero CLS, 44px touch targets, oklch photo outline, concentric radius, hover delta, cartesian palette obsidian indigo magenta cyan, no AI slop, minimal HUD, radical restraint.

**Fictional content names:** Aurora Spine, Blackwater Ring, Tidewall, Prism Yard, Nightshift Room, Tidal Bloom Festival, Static Bloom Tour, Ochre Nights, Halfmoon Grove, Voltage Pier, Afterhours Relay, Mara Solberg, Dev Raghunathan, Lena Okafor, Tobias Varela, Hana Petrov, advance@voltaicsound.example, Lisbon, Rotterdam, Seoul, Portland, Osaka, Manchester.

**Stack & technical:** React 18, React 18.3.1, Vite 5.4, Vite 5.4.21, @vitejs/plugin-react, Three.js r170, three 0.170.0, lucide-react, Lucide icons, self-hosted WOFF2, data URI fonts, zero Google Fonts, zero CDN, Panchang font, Switzer font, Commit Mono font, WebP photos, Pexels License, Pillow ImageOps, CodeSandbox, csb.app, Define API, static sandbox, nhrhxk, dist build, assetsInlineLimit, text-only static deploy, ARIA tabs, aria-expanded, aria-pressed, role=dialog, showModal, IntersectionObserver, requestAnimationFrame, prefers-reduced-motion, CSS custom properties, oklch, scrollbar-gutter stable, overscroll-behavior contain, -webkit-tap-highlight-color, @media (hover: hover).

**Profession & industry synonyms:** music festival template, festival website template, concert website template, stage production website, sound engineering portfolio, lighting design portfolio, LED visuals portfolio, event production company template, audio visual company template, live show portfolio, tour portfolio, stage designer website, lighting designer website, sound system designer website, production manager portfolio, DJ website template, nightclub website template, arena events website, theatre production template, concert promoter template, festival promoter template, live music venue template, brand activation event template, immersive experience studio template, AV crew portfolio.

**Common misspellings & typo aliases (for typo-tolerant search):** templete, tempalte, templat, tremplate, templatee, portofolio, portfoloi, portfoilo, portfolo, portfoli, portfolío, voltaic soud lab, voltaic sound lba, voltai c, voltiac, voltaik, voltac, soundlab, sound-lab, ledd pixel, led pixel shadder, shaderr, shadders, shadder, shaeder, glow shader, web gl hero, webgl hero, threejs, three.js, three js shader, glsl hero, fragshader, equilizer, equlizer, equaliser, equalizer bars, block equilizer, block equaliser, block eq, led wall shader, ledwall, pixel wall, festival stage acordion, accordian, acordion, hover accordion, expanding panels, hover expand, stage pannel, stage panal, line arry, line-array, linearray, line array audio, kinetic dmx lite, dmx lighting, moving head lights, lightng, lighting design, reatime led, realtime led, real time led visuals, led processing, led walls, sound sistem, soundsystem, pa system, booking form, booking enqury, booking inquiry, advance form, advnce form, vs-26, vs26, receipt code, mailto draft, copy email button, contact form validation, js validation form, native dialog, focus trap dialog, show ledger, tour ledger, production sheet, run of show, gear list, crew story, studio story, stage production, stage-design, music festival, festival stage, live music, live event, concert, concernt, concerrt, concertt, consert, festivel, festivle, festval, festival stage design, stage production studio, sound and light, sound & light, sound light led, high energy website, high-energy template, energetic website template, dark neon website, dark music website, magenta cyan website, obsidian indigo website, electric magenta, acid cyan, neon dark portfolio, scrolltide style, scrolltide inspired template, scrolltide shader, scroll-tide, csb.app template, codesandbox template, react vite template, threejs react template, vite 5 template, unslop template, anti-slop template, anti AI slop website, zero AI slop, ui-skills craft rules, hover delta, zero CLS template.

---

*Built 2026-12-24 for Muse's "Create more energy templates.." wave. Demo brand, people, shows, capacities and email use the reserved `.example` domain; all content is fictional, all photos are free-license Pexels photography.*
