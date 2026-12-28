# Sora Kurosawa · Score Portfolio — Musical Staff Portfolio Template (React 18 + Vite 5.4)

A lean, visual-first portfolio for **Sora Kurosawa — Visual & Sound Designer (`SK`)**, where the entire site is a seven-line musical score. Eight original projects glide along the middle staff line under a fixed vertical playhead; hovering or focusing any project pops its photographs out between the staff rows above and below, opt-in Web Audio chords play on hover, handwritten SVG margin notes toggle on and off, and `MENU` inverts the canvas into a multitrack index with `Score`, `Tracks`, `About` and `Contact` views.

- **Live preview:** https://9zh4lg.csb.app/
- **CodeSandbox editor:** https://codesandbox.io/s/9zh4lg
- **Source folder:** `templates/sora-score-react/`
- **Stack:** React 18.3 · Vite 5.4.21 · hand-authored CSS (no UI library) · Web Audio API · inline SVG · self-hosted WOFF2 fonts
- **Persona / brand:** Sora Kurosawa · Visual & Sound Designer (`SK`)
- **Status:** verified live — 84/84 checks passing at 1440×900, 390×844, 844×390 and `prefers-reduced-motion` (see [Verification](#verification)).

> **100% original content.** Every name, project title, description, credit, chord label, interface label and note is original. The styling is inspired by the seven-line staff / vertical-rail / handwritten-annotation portfolio genre; no names, copy, project titles, images or assets from any reference site are used or copied. All photographs are licence-free Pexels images pinned with `&fm=jpg`.

---

## 1. What is in the experience

| Layer | What the visitor sees and does |
|---|---|
| **Paper score (home)** | `#F9F9F9` ground, seven crisp hairline staff lines, narrow `#131313` vertical rails. Left rail: `SORA KUROSAWA` + ▲ and `VISUAL & SOUND DESIGNER`. Right rail: `MENU`, `SOUND: OFF/ON`, `NOTES: ON/OFF`, each with a circular line icon. |
| **Endless project strip** | Eight projects rest as art-directed thumbnails (varied landscape, portrait and square boxes) on the middle line of the staff. Small note-head dots + stems in each project’s accent colour sit on the middle line between projects. Three copies of the 8-project strip loop seamlessly. |
| **Scrub physics** | Vertical wheel / trackpad scroll (deltaY or deltaX), horizontal click-and-drag, touch swipe, or keyboard (`←` `→`, `PageUp` `PageDown`, `Home`) glide the strip with a rAF-eased lerp (factor 0.16). A vertical playhead at 50% reads the project under it; its black tag shows the current number; a diamond tick on the top staff line and a 2px bottom fill track loop progress. |
| **Hover / focus pop-out** | Hovering or keyboard-focusing a project pops out three verified `&fm=jpg` photographs (two above the middle line, one below) plus a black chord chip (`Dmaj9 · 72 BPM`). Pop-outs are staggered (`0 / 40 / 70 ms`), spring-eased, rotated like pinned contact prints and clipped inside the staff rows. |
| **Bottom editorial bar** | Left: `01 / 08`. Centre: `▶ Vespera Synth` (Spectral italic). Right: `VIEW PROJECT →`. Hovering a project updates all three plus the playhead tag; leaving restores the actuator’s active project. |
| **SOUND: ON/OFF** | Off by default — **no AudioContext is created before the visitor clicks SOUND**. Turning it on creates one AudioContext in the click gesture, plays a soft tick, and each project hover/focus plays its own original chord (5–6 staggered voices, triangle + sine shimmer, low-pass, short feedback-delay room). Turning it off suspends the context. |
| **NOTES: ON/OFF** | Handwritten annotation layer (Caveat + hand-drawn SVG strokes): looped “Scroll” at top centre, “drag to scrub” arrow at top right, “hover a frame” at lower left, “click to open” curving toward `VIEW PROJECT`. Toggling cleanly fades/hides the whole layer; state is exposed on `aria-pressed`. |
| **MENU (inverted index)** | Inverts the whole canvas (`#131313` ground, `#F9F9F9` type; rails invert to `#F9F9F9` ground, `#131313` type) and opens a full-screen index with a faint inverted staff echo and four views: **Score** (returns to the staff), **Tracks** (eight multitrack rows that expand on hover/focus/tap into three photos, a one-line brief and `OPEN CASE →`), **About** (3-line bio + disciplines/practice/links), **Contact** (email link + 3-field form with validation and local confirmation). |
| **Case view** | Clicking any project (or `VIEW PROJECT →`) opens a clean paper case sheet with kicker, oversized Fraunces title, **one-line credits**, one-line brief, a 16:9 hero photo, a three-photo editorial gallery with 1-line captions, and `NEXT CASE →` / `← BACK TO SCORE`. Scrolls internally; rail stays visible; `Escape` closes. |

---

## 2. Project index (all original)

| # | Project | Discipline | Client | Year | Accent | Chord · BPM | Pexels photo IDs (cover, pop A, pop B, pop C) | Resting box (w×h of unit) |
|---|---|---|---|---|---|---|---|---|
| 01 | **Vespera Synth** | Sound Identity · Product | Vespera Instruments | 2025 | `#3A46FF` cobalt | Dmaj9 · 72 | 15396453, 14251577, 10495210, 10827835 | 0.60 × 0.40 landscape |
| 02 | **Kanso Press** | Editorial · Book Design | Kanso Editions | 2025 | `#C4372C` crimson | Bm7 · 84 | 3525384, 14463891, 14152831, 5003190 | 0.43 × 0.53 portrait |
| 03 | **Nocturne FM** | Broadcast · Motion | Nocturne Radio 98.4 | 2024 | `#7A5CFF` violet | Gmaj7 · 60 | 41555625, 12564432, 164755, 7383471 | 0.49 × 0.49 square |
| 04 | **Tidepool** | Generative · Installation | Tidepool Listening Room | 2024 | `#0E7C86` deep teal | A6/9 · 66 | 18415767, 34155537, 13514671, 14746489 | 0.62 × 0.38 wide |
| 05 | **Monolith 04** | Exhibition · Spatial Sound | Monolith Biennale | 2023 | `#3D4451` slate | F#m9 · 78 | 21415155, 4328661, 17330516, 32863065 | 0.43 × 0.55 tall |
| 06 | **Loom Studio** | Craft Identity · Pattern | Loom Weaving Atelier | 2023 | `#B23A5B` rose | Em9 · 68 | 6634601, 6634689, 6634219, 4219611 | 0.49 × 0.46 square |
| 07 | **Opaline** | Light Installation · Art Direction | Opaline Glass House | 2024 | `#0AA3B8` cyan | D6/9 · 74 | 12602048, 34695692, 38781823, 7335686 | 0.41 × 0.53 portrait |
| 08 | **Drift** | Title Sequence · Sound Design | Drift Independent Film | 2022 | `#F25F3A` ember | Asus4 · 90 | 39368428, 30506569, 19579937, 30669135 | 0.58 × 0.38 landscape |

Every photo URL is built by `photo(id, width)` in `src/data/projects.js` as:

```
https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w={width}&fm=jpg
```

`&fm=jpg` is pinned everywhere because Pexels otherwise serves AVIF to Chrome and large AVIF files can fail to paint in headless Chromium. Widths are tuned per surface: 640px covers, 480px pop-outs / track thumbnails, 1280px case hero, 960px case gallery. **All 32 unique photos were HTTP-200 checked (32/32 image/jpeg) and loaded in Chromium (32/32 `naturalWidth > 0`).**

---

## 3. Design system analysis

### 3.1 Palette — 60-30-10 with zero warm-cream defaults

| Role | Token | Value | Share | Use |
|---|---|---|---|---|
| Paper ground | `--paper` | `#F9F9F9` | 60% | Stage background, card index tags, case view, control text on rails |
| Ink | `--ink` | `#131313` | 30% | Type, rails, playhead, pop-out chord chips, inverted menu ground, primary buttons |
| Hairlines | `--hair` | `rgba(19,19,19,.16)` | — | Seven staff lines, menu staff echo, row dividers, borders |
| Project accents | `--accent` per project | see table | 10% | 5px note-head dots + 23px stems, waveform bars, case kicker dot, active track dot, expanded-row accent |

The palette is deliberately **paper-and-ink with cool/jewel accents** (cobalt, crimson, violet, teal, slate, rose, cyan, ember) rather than warm cream/terracotta. In the inverted menu, track waveform bars and dots use `color-mix(in srgb, var(--accent) 70%, #F9F9F9)` so even dark slate accents stay legible on `#131313`.

### 3.2 Typography — all self-hosted, zero CDN requests

`src/fonts.css` inlines every face as a WOFF2 `data:` URI (238 KB total CSS before minification), so the CodeSandbox static deploy carries all fonts inside one stylesheet.

| Family | File | Role | Licence |
|---|---|---|---|
| **Fraunces** (variable, wght 100–900) | `Fraunces-var.woff2` · 36.6 KB | Display serif: case titles, menu nav names, track titles, bio, email | SIL OFL 1.1 |
| **Spectral** 400 + italic | `Spectral-regular.woff2`, `Spectral-italic.woff2` · 11.4 / 12.2 KB | Italic editorial: bottom-bar project title, pop-out briefs, case brief, contact note | SIL OFL 1.1 |
| **Commit Mono** 400 / 700 | `CommitMono-400.woff2`, `CommitMono-700.woff2` · 21 / 21 KB | Rail labels, metadata, indices, buttons, form microcopy, captions | SIL OFL 1.1 |
| **Caveat** 500 (variable 400–700) | `Caveat-500.woff2` · 74.9 KB | Handwritten annotation layer | SIL OFL 1.1 |

Glyph coverage was checked with `fontTools`: arrows/symbols that the serif/handwriting faces lack (`→`, `↗`, `▶`, `♪`, `✓`) are never placed in those faces; the UI uses SVG/CSS shapes and Commit Mono (which carries `→`, `·`, `—`, `×`, `▶`) for symbols.

Type scale highlights:
- Case title `clamp(46px, 8vw, 108px)`, weight 310, line-height 0.92, letter-spacing −0.035em.
- Menu nav names `clamp(27px, 3vw, 42px)`, current tab switches to Spectral italic.
- About bio `clamp(22px, 2.35vw, 35px)`, weight 330, line-height 1.24, `text-wrap: balance`.
- Rail labels: 10px / 8.6px desktop, 8.6px / 7.2px below 900px, all caps with 0.14–0.18em tracking.
- Handwritten notes: `clamp(19px, 2.05vw, 27px)` Caveat with SVG paths of `stroke-width: 1.55`, round caps/joins and `vector-effect: non-scaling-stroke`.

### 3.3 Staff geometry

- Staff lines sit at **15%, 26%, 37%, 50%, 63%, 74%, 85%** of the stage height (7 evenly spaced lines; middle = 50%).
- Playhead: 1px vertical line at left 50% from 15% to 85%, `rgba(19,19,19,.36)`, with 5px rotated-square caps at both ends and a black index tag 12px above the top line.
- Resting thumbnails are centred on the 50% line; their widths/heights are fractions of `--unit-w`.
- Pop-outs occupy the clear bands above and below the middle line:
  - `.pop--a` top 26.5%, height `clamp(62px, 12vh, 116px)`, 4:3, rotate −3°.
  - `.pop--b` top 31%, right 0, height `clamp(52px, 10vh, 98px)`, 1:1, rotate +2.6°.
  - `.pop--c` top 60%, left 28%, height `clamp(56px, 11.4vh, 112px)`, 5:4, rotate +1.8°.
  - Chord chip `.pop-note` top 60.8%, right 1.5%, `#131313` pill with 5px accent dot.
- Below 480px viewport height (844×390 landscape) pop-outs compact to `top 24% / 28.5% / 66%` with 42–56px heights so they stay inside the narrower bands.
- Annotations live in the margins: “Scroll” ellipse at top centre, “drag to scrub” between lines 1–2 on the right, “hover a frame” and “click to open” between lines 6–7 either side.
- Bottom bar sits below the 85% line (`bottom: clamp(14px, 3.2vh, 30px)`); 2px progress fill hugs the bottom edge.

### 3.4 Units & responsive geometry

| Breakpoint / context | `--unit-w` | Rails (L/R) | Notes |
|---|---|---|---|
| Desktop ≥ 901px & width > 600px | `clamp(232px, 23vw, 310px)` → 310px at 1440 | 40px / 40px | ~4.4 covers visible on 1360px stage; loop length 2480px |
| Mobile portrait 390×844 | 262px (`max-width: 600px` override) | 26px / 31px | Covers scaled ×1.1; stage 333px; ~1.27 units visible; centered cover ≈ 173×115px |
| Landscape 844×390 | 232px | 26px / 31px | Stage 787px; 4 staff lines bands compressed; pop-outs compacted |
| `max-height: 480px` | — | padding 9px | Tighter rail padding, 7px bottom bar offset, compact pop-outs |
| `prefers-reduced-motion: reduce` | — | — | All transitions/animations 0.001ms; rAF lerp snaps directly (`render = pos`); sound still opt-in; pop-outs appear instantly |

**0px horizontal overflow** is structural: `html, body, #root { height: 100%; margin: 0 }`, `body { overflow: hidden }`, `.app { position: fixed; inset: 0; overflow: hidden }`, `.score-stage { overflow: hidden }`, annotations layer `overflow: hidden`, and every overlay is constrained between the rails. Verified at every viewport and inside each open view (menu, about, contact, case).

---

## 4. Interaction & state architecture

### 4.1 Scrub physics (infinite loop, no cloning flicker)

`src/components/ScoreStage.jsx`

- Renders `3 × 8 = 24` units in one flex strip (`key = k`, project index `i = k % 8`).
- Measures one `.unit` width with `getBoundingClientRect().width` (updated via `ResizeObserver` + resize).
- Loop length `loopW = unitW × 8`. Position `posRef` accumulates raw input; `renderRef` eases toward it by `+= (pos − render) × 0.16` each rAF frame (or snaps when reduced motion).
- Normalised position `mod = ((render % loopW) + loopW) % loopW`.
- Transform: `x = stageW / 2 − unitW / 2 − loopW − mod`. Growing `mod` glides the strip **left** so scrolling down advances the score in order `01 → 02 → … → 08 → 01`.
- Active index: `Math.round(mod / unitW) % 8`; written to state only when it changes, plus `data-pos` / `data-active` on the stage for testability.
- Loop ticker: `left = mod / loopW × 100%`; progress fill: `scaleX(mod / loopW)`.
- Inputs:
  - **Wheel / trackpad:** non-passive `window` wheel listener (only when score view is visible) — `preventDefault()`, uses larger axis of deltaY/deltaX, normalises `deltaMode` (line = ×30, page = ×320), gain 1.15.
  - **Drag / touch:** pointerdown on stage (not bottom bar) records start; window pointermove starts after 6px, position = `startPos − dx × gain` (gain 1.1 desktop, 1.28 narrow); if moved, a 80ms `suppressRef` swallows the synthetic click so dragging from a thumbnail never opens its case. `touch-action: none` on the stage.
  - **Keyboard:** `←` / `→` ±0.42 unit, `PageUp` / `PageDown` ±1 unit, `Home` = 0; ignored while typing in form fields. `Enter` on a focused project card opens its case; `Escape` closes case then menu.
- Measurement in numbers: a 600px wheel delta advances `600 × 1.15 = 690px ≈ 2.23 units` → active 01 → 03 (verified).

### 4.2 Pop-outs & hover/focus model

- `openIdx` state in `ScoreStage`; set on `mouseenter` / `focus` of `.project-card`, cleared on `mouseleave` / `blur` if still the same index; cleared while dragging and when leaving score view.
- All three copies of the open project get `.is-open`; loop length > stage width so only one copy is visible at a time.
- The bottom bar and playhead tag compute `barIdx = openIdx ?? activeIdx`.
- Pop-outs are `pointer-events: none` and `aria-hidden`, so they never steal hover from the thumbnail. Only the cover `<button>` is interactive; its `aria-label` is `"{title} — {discipline}, {year}. Open case study."`.

### 4.3 Web Audio engine (`src/hooks/useAudioEngine.js`)

- **Off by default.** The AudioContext is created only inside `ensure()`, which runs from the SOUND toggle click handler (user gesture) or from a chord triggered after sound is already on.
- Signal chain: voice oscillators → per-voice low-pass (1550Hz + 140Hz per voice, Q 0.55) → ADSR-ish gain envelope (attack ~35ms, exponential decay 1.65s) → master gain 0.52 → destination, with a parallel delay (0.29s, feedback 0.16, wet 0.20) for a small-room tail.
- Voicings (Hz) — original eight-chord cycle:

| Project | Chord | Frequencies (Hz) |
|---|---|---|
| 01 Vespera Synth | Dmaj9 | 146.83, 220.00, 277.18, 329.63, 369.99, 440.00 |
| 02 Kanso Press | Bm7 | 123.47, 185.00, 220.00, 293.66, 369.99 |
| 03 Nocturne FM | Gmaj7 | 98.00, 146.83, 185.00, 246.94, 293.66 |
| 04 Tidepool | A6/9 | 110.00, 164.81, 185.00, 246.94, 277.18 |
| 05 Monolith 04 | F#m9 | 92.50, 138.59, 164.81, 207.65, 220.00, 329.63 |
| 06 Loom Studio | Em9 | 82.41, 123.47, 146.83, 185.00, 196.00, 246.94 |
| 07 Opaline | D6/9 | 73.42, 110.00, 123.47, 164.81, 185.00, 246.94 |
| 08 Drift | Asus4 | 110.00, 146.83, 164.81, 220.00, 277.18 |

- Each voice staggers by 50ms (harp/pluck feel); a 2× sine shimmer (detuned ±5 cents) adds air.
- Repeat hovers of the same project within 320ms are throttled. The right-rail icon pulses via CSS keyframes when a chord or tick plays (disabled under reduced motion).
- Turning SOUND off calls `ctx.suspend()`; turning it on again resumes the same single context (no leaks).
- Telemetry for tests: `document.documentElement.dataset.chords` counts scheduled chords; `dataset.audio` mirrors the AudioContext state via `onstatechange`.
- Note: in headless Chromium with no audio device, the AudioContext can report `suspended` and log an environment error; verification therefore tracks context creation, oscillator scheduling and Web Audio graph calls directly.

### 4.4 Inverted menu & views (`MenuOverlay.jsx`, `TracksView.jsx`, `AboutView.jsx`, `ContactView.jsx`)

- `App` holds `menuOpen`, `menuTab` (default `tracks` on open), `caseIdx`, `soundOn`, `notesOn`. `view = case ? 'case' : menu ? 'menu' : 'score'`.
- `.app.is-inverted` switches background/colour and swaps rail CSS custom properties (`--rail-bg`, `--rail-fg`, hover pair). The overlay covers the stage with `#131313` and renders seven faint inverted staff lines at 8.5% white.
- `MENU` label flips to `CLOSE`; clicking from a case opens the menu; clicking again or `Escape` closes it. The `Score` tab closes the menu and returns to the staff.
- **Tracks:** each `.track-row` is a focusable `role="listitem"` with `tabIndex=0`; the drawer collapses/expands with the CSS Grid `0fr → 1fr` transition. Expanded state is triggered by `:hover`, `:focus-within`, or `.is-pinned` (tap/click/Enter on the row for touch and keyboard). Collapsing elements carry no padding — padding lives on the children — so closed drawers measure exactly 0px. Rows show track number + accent dot, title, a 28-bar deterministic waveform, discipline/year and `+` carets that rotate to `×`. Drawer holds 3 photos, a one-line Spectral italic brief and `OPEN CASE →`.
- **About:** exactly three bio paragraphs (Fraunces + Spectral italic final line), then three small columns: Disciplines / Practice / Elsewhere (Instagram, Behance, Email).
- **Contact:** large `mailto:` link, availability line, short note, and a 3-field form (`name`, `email`, `message`) with noValidate + custom validation (name required, email regex `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`, message ≥4 chars), inline `.field-error` messages, `aria-invalid` + `aria-describedby`, and an `aria-live` status line. Valid submit acknowledges locally (“Note received, {first name} — Sora replies within two working days.”) and clears fields. **No network request is made** and nothing is sent anywhere — the form is a front-end demo.

### 4.5 Case view (`CaseView.jsx`)

- `role="dialog" aria-modal="true"`, labelled by project title, focused on open; `Escape`, `← BACK TO SCORE`, or rail `MENU` exits.
- Sticky top bar: `← BACK TO SCORE` · `CASE 0X / 08` · `NEXT — {TITLE} →`.
- Internal `.case-scroll` resets `scrollTop = 0` on project change.
- Content: accent kicker, huge title, single `.case-credit` line, one-sentence brief, 16:9 hero photo with numbered caption, 12-column editorial gallery (`case-fig--0` 8 cols 4:3, `case-fig--1` 4 cols 3:4 offset down, `case-fig--2` 7 cols offset 2), footer with large `NEXT CASE` button and back link.
- Below 900px the gallery collapses to a single column of 4:3 photos and the footer stacks.

---

## 5. File map

```
templates/sora-score-react/
├── index.html                  # Meta, SVG favicon, title, noscript
├── package.json                # React 18.3.1 / Vite 5.4.21 / plugin-react 4.7
├── vite.config.js              # base './', cssCodeSplit false, es2019
├── sandbox.config.json         # {"template":"static"} for CodeSandbox
├── README.md
└── src/
    ├── main.jsx                # Mounts App, imports fonts.css + 5 stylesheets
    ├── App.jsx                 # View state, inversion, sound/notes toggles, Escape
    ├── fonts.css               # 6 @font-face rules with base64 WOFF2 data URIs
    ├── data/projects.js        # STUDIO + 8 PROJECTS (4 Pexels photos each) + photo()
    ├── hooks/
    │   ├── useReducedMotion.js # matchMedia listener
    │   └── useAudioEngine.js   # Lazy AudioContext, 8-chord voicings, tick, suspend
    ├── components/
    │   ├── Rails.jsx           # Left brand rail + right control rail + SVG icons
    │   ├── ScoreStage.jsx      # 7 staff lines, playhead, loop strip, scrub physics
    │   ├── Annotations.jsx     # 4 handwritten SVG + Caveat margin notes
    │   ├── MenuOverlay.jsx     # Inverted index with 4 tabs + inverted staff echo
    │   ├── TracksView.jsx      # 8 multitrack rows, waveforms, hover/tap drawers
    │   ├── AboutView.jsx       # 3-line bio + meta columns + links
    │   ├── ContactView.jsx     # Mail link + validated local-only form
    │   └── CaseView.jsx        # Paper case sheet: hero, gallery, credits, next
    └── styles/
        ├── base.css            # Reset, tokens, app shell, rails, focus, reduced motion
        ├── score.css           # Staff, playhead, strip, cards, pop-outs, bar, progress
        ├── annotations.css     # Handwritten note placements + responsive rules
        ├── menu.css            # Inverted index, tracks, about, contact
        └── case.css            # Case sheet layout + responsive rules
```

Dependencies: only `react`, `react-dom`, `vite`, `@vitejs/plugin-react`. No animation library, no router, no CSS framework, no icon package, no font CDN, no audio files.

---

## 6. Build, run & deploy

```bash
cd templates/sora-score-react
npm install
npm run dev        # local dev server
npm run build      # emits dist/index.html + dist/assets/index-*.js + style-*.css
npm run preview    # serve the production build locally
```

Production build size (gzip):
- `dist/index.html` — 2.04 KB (0.95 KB gz)
- `dist/assets/style-*.css` — 267.3 KB (185.7 KB gz) — includes all inlined WOFF2 fonts
- `dist/assets/index-*.js` — 176.9 KB (56.9 KB gz)
- Total upload to CodeSandbox Define API: **4 files, 446,316 chars**.

### CodeSandbox static deploy notes

- Upload `index.html`, `assets/index-*.js`, `assets/style-*.css`, and `sandbox.config.json` (`{"template": "static"}`). **Do not upload `package.json` or `vite.config.js`** — CodeSandbox would treat the sandbox as a bundler project and serve CSS as HTML fallback.
- The Define API stores text only, so fonts are inlined as data URIs in CSS, the favicon is a data-URI SVG, and all 32 photos are remote Pexels `&fm=jpg` URLs. No binary assets are uploaded.
- Sandboxes are create-only without an account: each modified deploy creates a new ID; only the newest ID (`9zh4lg`) should be shared.
- First visits to a `*.csb.app` URL hit CodeSandbox's one-time “Yes, proceed to preview” anti-phishing gate and emit benign host-origin console messages against `codesandbox.io/api/v1/sandboxes/{id}/phishing` (CORS/400). Those are not app errors; automated checks inject `iframe[id^="sb__open-sandbox"]{display:none!important}` to keep CodeSandbox's injected overlay iframe from intercepting clicks.

Deployment helper used in this workspace: `sora-score-verify/deploy.py` (writes `sora-score-verify/deploy.json`).

---

## 7. Verification

**Result: 84/84 checks passed on the live deployment (https://9zh4lg.csb.app/) and identically on the local production build.** Evidence: `sora-score-verify/verify.mjs`, `sora-score-verify/verify-result.json`, `sora-score-verify/verify-live.log`, `sora-score-verify/progress.log`, `sora-score-verify/deploy.json`.

### Viewports tested (all in Chromium via Playwright)

| Context | Result |
|---|---|
| `1440×900` (normal motion) | 0px horizontal overflow on every view; 7 staff lines; rails + labels; 8 projects / 24 units; fonts loaded, 0 external font requests |
| `390×844` (mobile) | 0px overflow; centered cover fits; drag swipe advances strip; tap opens case; inverted menu 4 tabs fit; tap pins/expands track; contact form works; SOUND/NOTES toggles work |
| `844×390` (landscape) | 0px overflow; compact pop-outs fit inside short viewport; menu nav/panel no overlap (`capTop ≥ navBottom`); track hover expands; case width fits + scrolls vertically |
| `prefers-reduced-motion: reduce` | flag detected; transitions ≤ 0.001s; wheel scrub snaps without inertia; hover pop-outs appear immediately; menu/About/Contact/Tracks/case all work; 0px overflow |

### Interaction checks (all passing live and locally)

- Wheel scrub: 600px delta → pos 0 → 690px, active 01 → 03 (`Nocturne FM`), bottom bar + playhead tag update.
- Horizontal drag scrub: drag from empty stage advances position & active; dragging from a card does **not** open the case (`suppressRef` click guard); `Home` resets to 01 with pos < 1px.
- Hover pop-out: `.unit[data-open="true"]`, pop A/C opacity 1 + `visibility: visible`, 3/3 pop-out photos loaded, chord chip visible, pop A sits between staff lines 2–4 and pop C below line 4, bottom bar and playhead tag switch to hovered project; mouse leave closes pop-out and restores active bar.
- Keyboard: focus opens pop-out; `Enter` opens case (`kanso-press`); `Escape` closes.
- SOUND: off by default with **0 AudioContext created**; ON creates exactly 1 AudioContext, plays tick oscillator, aria-pressed true, label `SOUND: ON`; hovering project 02 then 01 increments `dataset.chords` and schedules ≥6 oscillators per chord; OFF returns label/aria/data to off with the single context reused.
- NOTES: ON by default, full opacity/visible, text includes `Scroll` and `click to open`; OFF → `visibility: hidden`, opacity ~0, `NOTES: OFF`, aria-pressed false; ON restores opacity 1.
- MENU: `.app.is-inverted`, computed background `rgb(19,19,19)` / colour `rgb(249,249,249)`, overlay ground `rgb(19,19,19)`, rails invert to `rgb(249,249,249)` / `rgb(19,19,19)`, 4 tabs (`Score, Tracks, About, Contact`), 8 tracks, 0px overflow. Opening from a case or via rail from score works; `Score` tab returns; `Escape` closes.
- Tracks: row hover height grows (≈ 58px → 186px at 1440), 3/3 drawer photos loaded, `OPEN CASE →` opens `vespera-synth`/`kanso-press`; case shows 4/4 loaded images, one `.case-credit` line, `Next case` advances and resets scroll, footer next, back, Escape all work.
- About: 3 bio lines present. Contact: 3 fields, empty submit → 3 field errors + status prompt, invalid email → 1 error, valid submit → local confirmation and cleared name.
- Images: 32 unique Pexels URLs all match photo pattern with `&fm=jpg` and load in Chromium (32/32 `naturalWidth > 0`); visible covers 24/24 loaded on live home screenshot.
- Fonts: Fraunces, Spectral (italic), Commit Mono and Caveat all loaded; 0 requests to Google Fonts/gstatic/bunny.
- Console: zero app console/page errors across all runs (only filtered CodeSandbox phishing gate CORS/400 noise and headless audio-device environment messages on the live run).

### Live screenshots

- `downloads/sora-score-react-live.png` — live home musical staff at 1440×900 (captured from `https://9zh4lg.csb.app/`; view `score`, 0px overflow, 24 visible cover images loaded, fonts loaded).
- `downloads/sora-score-react-tracks.png` — live inverted multitrack index at 1440×900 with the *Kanso Press* track expanded on hover (view `menu`, tab `tracks`, overlay `rgb(19,19,19)`, row height 186.2px, 3/3 drawer images loaded).

---

## 8. Accessibility, motion & UX notes

- Semantic landmarks: left rail `<aside>`, right rail `<nav>` with labelled buttons, stage `<section aria-label>`, dialogs with `role="dialog" aria-modal="true"` + `tabIndex=-1` focus on open, internal `<form>` with labels and `role="status"` live feedback.
- Toggle buttons expose `aria-pressed`; menu button exposes `aria-expanded` + `aria-controls="menu-overlay"`; tabs use `aria-current="page"`; menu `data-tab` reflects active view.
- Focus-visible outlines on all interactive controls (2px currentColor with offset); card focus draws an outline on the image frame.
- Decorative layers (staff, playhead, loop tick, pop-outs, annotations, waveform, inverted staff echo) are `aria-hidden`; pop-out images use empty alt because the cover button already carries the descriptive alt and accessible name.
- `prefers-reduced-motion` globally collapses animation/transition durations and turns the scrub into immediate snapping; sound remains entirely opt-in.
- Touch: stage uses `touch-action: none` for horizontal/vertical scrub; menu and case views use normal internal vertical scrolling with `overscroll-behavior: contain`; track rows are tappable to pin open for touch users.
- Colour contrast: `#131313` on `#F9F9F9` ≈ 17.5:1; white on `#131313` ≈ 17.5:1; muted metadata kept at ≥ 0.55 opacity for secondary text; error text `#F2A29B` on `#131313` ≈ 9:1.
- All dynamic text fits/truncates gracefully: bottom-bar title ellipsis, track title ellipsis, mobile case next label truncation below 520px, menu nav horizontal scroll with fixed 46px minimum height so expanding rows never collapse the tab bar.

### Known limitations / deliberately out of scope

- Contact form is front-end-only (no backend, no email dispatch); social links point to generic platform home pages as placeholders for the template persona.
- The email address and project clients are fictional persona content for the template; replace in `src/data/projects.js` before a real launch.
- Sound requires a user gesture to start in browsers with strict autoplay policies (the SOUND toggle provides it); headless Chromium without an audio device cannot reach `running` state but scheduled-oscillator verification still passes.
- Fonts are Latin-subset only; CJK/display fallback uses system serif/mono stacks.

---

## 9. Typo-tolerant search keywords & aliases

This block exists so a site search or catalogue index can find this template through natural queries, alternate spellings, typos and adjacent concepts.

**Primary identity**
`sora kurosawa`, `sora kurosawa portfolio`, `sora kurosawa score`, `sora kurosawa score portfolio`, `sora kurosawa visual and sound designer`, `sora kurosawa visual & sound designer`, `SK portfolio`, `sora`, `kurosawa`, `kurosawa portfolio`, `score portfolio`, `sora-score-react`, `sora score react`, `templates/sora-score-react`

**Typos / misspellings of identity & concepts**
`sora kurosava`, `sora kurosowa`, `sora kurosaw`, `sora kurasawa`, `sora kurosawaa`, `sorakurosawa`, `sora kuro sawa`, `kurosava portfolio`, `kurosowa portfolio`, `kurozawa`, `score portfoliio`, `score portofolio`, `score protfolio`, `muscial score portfolio`, `mucical score portfolio`, `music score portflio`, `musical staf portfolio`, `musical stafff`, `music staf`, `seven line staf`, `7-line staf`, `sheet music portfolo`, `playhaed`, `playhed`, `multitrak`, `multitrac`, `multitrack indexx`, `annotations togel`, `anotations`, `handwriten notes`, `web audo`, `webaudio`, `webaudio hover`, `portflio`, `portofolio`, `protfolio`, `portfoilo`, `follio`, `react portflio template`

**Design & genre phrases**
`musical staff portfolio`, `music staff portfolio`, `seven-line staff`, `7-line staff`, `7 line musical staff`, `horizontal musical staff`, `vertical playhead`, `continuous horizontal scrub`, `horizontal scrub portfolio`, `infinite thumbnail strip`, `horizontal project strip`, `hover pop-out images`, `thumbnail hover pop-out`, `paper and ink portfolio`, `editorial serif mono portfolio`, `editorial serif + mono`, `hand-drawn annotations`, `svg annotations`, `handwritten margin notes`, `musical score website`, `sheet music layout`, `score sheet layout`, `composer portfolio template`, `sound designer portfolio`, `visual and sound designer portfolio`, `audio designer portfolio`, `synth designer portfolio`, `record label portfolio`, `music label portfolio`, `sound studio portfolio`, `sound identity portfolio`, `broadcast identity portfolio`, `installation designer portfolio`, `generative artist portfolio`

**Colour, type & visual markers**
`#F9F9F9`, `#131313`, `f9f9f9 paper`, `131313 ink`, `paper ink accent palette`, `black side rails`, `vertical side rails`, `narrow black rails`, `inverted menu`, `dark inverted menu`, `#131313 ground`, `#F9F9F9 type`, `fraunces`, `spectral italic`, `commit mono`, `caveat`, `self-hosted woff2`, `no google fonts`, `no cdn`, `zero dependency`, `minimal portfolio`, `lean visual portfolio`, `zero info bloat portfolio`, `no card grid`, `no hero split`

**Interaction & tech queries**
`web audio hover chords`, `webaudio api`, `audio context on hover`, `sound on hover`, `opt-in sound toggle`, `mute unmute sound portfolio`, `notes toggle`, `annotations toggle`, `multitrack index`, `multitrack horizontal rows`, `hover expand rows`, `tracks view`, `track waveform`, `case study view`, `project detail sheet`, `one-line credits`, `contact form validation`, `react 18`, `react 18.3`, `vite 5`, `vite 5.4`, `react vite portfolio`, `csb.app`, `codesandbox static deploy`, `define api static`, `code sandbox template`, `pexels photos`, `fm=jpg`, `prefers-reduced-motion`, `0px horizontal overflow`, `1440x900`, `390x844`, `844x390`, `mobile landscape`, `accessible portfolio template`, `keyboard scrub`, `wheel scrub`, `drag scrub`, `touch swipe scrub`, `loop scrub`, `kurosawa-style`, `score-inspired`, `staff-inspired original template`

**Project names & domains**
`vespera synth`, `kanso press`, `nocturne fm`, `tidepool listening room`, `monolith 04`, `loom studio`, `opaline glass house`, `drift independent film`, `vespera instruments`, `kanso editions`, `nocturne radio 98.4`, `monolith biennale`, `loom weaving atelier`, `sorakurosawa.studio`, `hello@sorakurosawa.studio`, `dmaj9`, `bm7`, `gmaj7`, `a6/9`, `f#m9`, `em9`, `d6/9`, `asus4`

---

## 10. Content & licence notes

- **Original copy:** all project briefs, bios, notes, captions, UI labels and chord/BPM annotations were written for this template.
- **Photography:** 32 Pexels photos used under the Pexels licence (free to use, attribution not required); all pinned with `&fm=jpg` and width compression parameters. Photo IDs are listed in section 2 and in `src/data/projects.js`.
- **Fonts:** Fraunces, Spectral, Commit Mono and Caveat are distributed under the SIL Open Font License 1.1; WOFF2 files are embedded as data URIs.
- **Code:** React 18 + Vite 5.4 template source delivered in `templates/sora-score-react/`. No `.zip` archive is created for this build by design.

---

*Generated and verified 2026-12-20 · live at https://9zh4lg.csb.app/ · 84/84 checks passing.*
