# 🌫️ Oren Halvorsen · Kinetic Figure · RGB Halftone Chromatic 3D Portfolio (React 18 + Three.js)

**Category: Personal Portfolio / Creative Director & Interactive Motion Architect** · **Template ID:** `oren-chromatic-figure-react`

**Oren Halvorsen · Kinetic Figure** is a calm, connected one-page portfolio that flows top to bottom on a deep matte obsidian void (`#09090B`). A real-time Three.js RGB halftone head scan, built from one custom GLSL shader, holds the opening screen and turns through three short scroll chapters before the work ledger rises. The page then continues through six commissioned projects with native `<dialog>` case sheets, an About and Capabilities section, an inline contact brief form, and a quiet footer. The header stays whisper-quiet: one wordmark, three plain anchors (`Work`, `About`, `Contact`), smooth anchor scrolling and an active scroll-spy underline. There is no HUD, no telemetry, no pill walls and no hero buttons.

The direction came from a 2026 Awwwards scout of `https://www.unbelievablycrap.com/`, read for its dark void and chromatic halftone figure rhythm only. Every name, client, project, line of copy, line of code and interface was written fresh for this template.

| | |
|---|---|
| **Live preview** | **https://n6qw34.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/n6qw34 |
| **Sandbox ID** | `n6qw34`, create-only static sandbox, **6 files / 1,363,919 chars** (`index.html` 1,602 · `assets/index-BrZCHwaa.js` 711,026 · `assets/three-DLNYRd5L.js` 562,500 · `assets/style-C-PsC99W.css` 79,545 · `assets/icons-nOsGEH3r.js` 9,244 · `sandbox.config.json` 21) |
| **Stack** | React 18.3.1 · ReactDOM 18.3.1 · Three.js 0.170.0 · lucide-react 0.469.0 · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · hand-written CSS (5 files) · 2 self-hosted WOFF2 variable faces as data URIs · LeePerrySmith head scan inlined as a data URI · **zero external requests from the app at runtime** |
| **Source folder** | `templates/oren-chromatic-figure-react/` (18 source files plus `dist/` and `node_modules/`); about 2,900 hand-written lines of HTML/config/CSS/JS/JSX plus the generated `fonts.css` and the 405 KB scan |
| **Build** | `npm install && npm run build` → `dist/` (1 CSS bundle, 3 JS chunks: app, three, icons; `base: './'`) |
| **Asset pipeline** | `oren-work/build_assets.py` (WOFF2 faces → `src/fonts.css`, copies `LeePerrySmith.glb` into `src/assets/`) |
| **Verification harness** | `oren-verify/` · `verify.mjs`, `deploy.py`, `deliver-shots.mjs`, `sweep.mjs`, `peek.mjs`, `run.sh`; reports `verify-{local,live}-{desktop,mobile,landscape,reduced}.json` |
| **Local checks** | **291 / 291 PASS** · `1440×900` (76) · `390×844` (72) · `844×390` (72) · `prefers-reduced-motion` (71) · **0 failed · 0 app errors · 0 px overflow · max CLS 0.0004** |
| **Live checks** | **290 / 290 PASS** on **https://n6qw34.csb.app/** · same four profiles (the desktop-only `?webgl=off` fallback check is local only) · **max CLS 0.0004** |
| **Delivery screenshots** | `downloads/oren-chromatic-figure-live.png` (1440×900 live hero) · `downloads/oren-chromatic-figure-work.png` (1440×900 live Selected work index) |
| **Supporting stills** | `oren-verify/shots/deliver-chapter.png` (scroll chapter with the figure) · `oren-verify/shots/deliver-sheet.png` (Tide Table case sheet live) |
| **Archive** | **No `.zip` produced** (per brief). `effects-shelf/` and all `component-packs/` untouched. |

---

## 1 · Search terms & typo aliases (for the template finder)

**Primary keywords:** oren halvorsen · kinetic figure · chromatic figure · creative director portfolio · interactive motion architect · motion architect portfolio · motion designer portfolio · creative director website · title designer portfolio · film titles portfolio · halftone figure · rgb halftone · chromatic halftone · chromatic aberration portfolio · three.js head · three.js portrait · 3d head portfolio · shader portfolio · glsl portfolio · webgl portfolio · dark void portfolio · obsidian portfolio · minimal dark portfolio · awwwards style portfolio · unbelievablycrap inspired · react 18 vite three.js template · codesandbox static deploy.

**Style & aesthetic:** matte obsidian `#09090B` · deep void dark website · not pure black · midnight charcoal · monochrome UI with RGB figure · red green blue halftone dots · offset print rosette · risograph figure · cathode glitch portrait · museum-quiet hero · radical restraint · anti-slop-HUD · zero HUD · zero KPI strips · zero fake coordinates · no hero buttons · whisper quiet header · hairline work ledger · host grotesk · geist mono · light display grotesk · editorial dark portfolio · calm luxury portfolio template.

**Layout / feature keywords:** connected single page vertical scroll · one-page scrollable portfolio · smooth anchor scroll · active header scroll-spy · hero 3D figure · three scroll chapters · scroll manifesto · scroll-linked pose · pointer tilt · scroll velocity dispersion · 6 commissioned projects · hairline work index · native dialog case sheet · focus trap dialog · Escape close dialog · About and Capabilities · inline contact form · brief builder · mailto handoff · copy brief · OH-26 reference · local storage draft · prefers-reduced-motion static frame · `?webgl=off` CSS fallback · self-hosted WOFF2 data URIs · zero CDN · static CodeSandbox deploy · magnetic nav · chromatic split hover.

**Typo aliases & misspellings (tested search strings):**
`oren halvorsen` · `oren halvorson` · `oren halvorson portfolio` · `oren halvarson` · `oren halvorsen kinetic` · `oren kinetic figure` · `kinetic figure template` · `kinetic figure portfolo` · `chromatic figure` · `chromatic figuer` · `romatic figure` · `rgb halftone head` · `halftone 3d head` · `halftone porfolio` · `chromatic aberration webgl` · `chromatic split hover` · `threejs head scan portfolio` · `three js portrait shader` · `webgl shader portfolo` · `motion architect` · `motion archtect portfolio` · `creative director portfolo` · `title designer portfolo` · `film title portfolio` · `video title designer website` · `dark portfolo template` · `obsidian dark website` · `minimal dark creative portfolo` · `restrained hero portfolio` · `anti slop portfolio` · `no hud portfolio` · `single page scroll portfolio` · `scroll spy header` · `inline contact form brief` · `mailto brief builder` · `dialog case study sheet` · `work index ledger` · `capabilities section` · `host grotesk portfolio` · `geist mono years` · `react 18 vite 5 threejs template` · `codesandbox static react template` · `static csb.app portfolio`.

---

## 2 · Brief → delivery map

| Brief / steering line | Delivered |
|---|---|
| **Minimal Dark Void `#09090B`, not pure `#000`** | Tokens in `src/styles/tokens.css` (`--void: #09090b`, `--void-raise: #101013`). Verified: `body` and `.ledger-wrap` computed `rgb(9, 9, 11)`, `meta theme-color #09090B`. A soft cool radial glow sits behind the figure only (`.figure-stage::before`) and fades with the stage. |
| **Three.js RGB Chromatic Halftone 3D Human Bust centrepiece, custom GLSL, crisp dot separation with subtle RGB dispersion reacting to scroll and pointer tilt; no primitive shapes** | `src/three/chromaticStage.js` (466 lines). LeePerrySmith head scan (9,279 vertices, 17,684 triangles) centred and scaled, rendered with a custom `ShaderMaterial`. Three coloured lights (warm red from the left, green from the front right, blue from above and behind) give each channel its own tone and dot radius, so the face shifts from ember to leaf to cyan. Three dot grids rotated 21°, 51° and 81° (offset-print rosette) prevent channels from sitting on one another. Dispersion vec2 grows toward grazing angles (fresnel) and kicks with scroll velocity and pointer x. `gl_FragColor` is transparent outside the mesh and the cut base dissolves into the void (`smoothstep` on object-space y). |
| **Radical Restraint: whisper-quiet header (wordmark + Work, About, Contact only), zero HUD boxes, zero fake coordinates, zero telemetry, zero pill walls** | `SiteHeader.jsx` renders 1 wordmark anchor and 3 nav anchors. Runtime assertions: header has exactly 4 interactive elements, hero has exactly 1 interactive element (the scroll cue), hero children are only `hero__copy` and `hero__cue`, zero `.pill/.badge/.chip/[class*=hud|kpi|telemetry|stat-]` nodes, zero stat or coordinate patterns above the fold. |
| **Tactile Scroll Manifesto: 3 short, crisp scroll chapters gliding beside the rotating chromatic figure** | `#manifesto` holds three `100svh` `<article data-chapter>` panels (stillness, break, craft). Scroll position blends four pose keyframes (hero, chapter 1, 2, 3: yaw −0.5 → −0.82 → +0.4 → −0.16 with pitch, roll, drift and scale) through a smoothstep, damped at 4.2/s. Scroll velocity (EMA smoothed, clamped ±4200 px/s) widens `uDisp`; pointer adds ±0.24 rad yaw and a small position drift. Verified: three distinct yaw readings per chapter, pointer tilt delta > 0.08 rad. |
| **Clean hairline Work Index: 6 original commissioned projects with `<dialog>` detail sheets** | `#work` lists six commissions in an `<ol>` of full-width `<button class="workrow">` rows (title, discipline, year). Each opens `ProjectDialog` through the shared `Modal.jsx` wrapper: native `showModal()`, focus trap, Escape, backdrop click, focus restore, `overscroll-behavior: contain`, 160 ms exit faster than the 280 ms entry. The sheet holds a generated 3-layer halftone plate, title, discipline, summary, 5-row meta table, three paragraphs and Close / Next project. Verified: all six open with complete content, Tab/Shift+Tab stay inside for 19 presses, Escape restores focus to the trigger row. |
| **Lucide Icons (`lucide-react`, `currentColor`, stroke matched to text weight)** | `X` (dialog close, 1.5 stroke), `Copy` and `Check` (brief confirmation). Deliberately no decorative arrows anywhere. Verified: icon classes limited to `lucide-x`, `lucide-copy`, `lucide-check`, stroke resolves to `currentColor`. |
| **ui-skills craft rules** | Concentric radii (sheet 20 px, plate 14 px + 6 px padding, fallback disc `aspect-ratio: 1`), 2 px optical padding on icon buttons (`.btn > svg:last-child { margin-right: -2px }`), inset `oklch(1 0 0 / 0.1)` outline on `.plate`, every `:hover` inside `@media (hover: hover)` (15 rules across 7 media blocks), `-webkit-tap-highlight-color: transparent`, `overscroll-behavior: contain` on `.pdialog` and `.brief-done__text`, no `ease-in`, no `scale(0)`, instant `:focus-visible` rings with no outline transition, `aspect-ratio` on `.plate` (16/5) and fallback disc (1/1), `text-wrap: balance` headings and `pretty` body, `tabular-nums` on years and the brief reference, 44×44 minimum targets (verified on every visible control), field underlines at `oklch(1 0 0 / 0.42)` (above 3:1). |
| **Deep analytic, typo-tolerant README** | This file (§1 aliases, §2 map, §3 to §17). |
| **Verify & deploy** | `oren-verify/verify.mjs` (Playwright, four profiles, mobile + live); `oren-verify/deploy.py` (CodeSandbox static Define API); `oren-verify/deliver-shots.mjs` (live 1440×900 captures). Results in §13. |
| **Steering: proper seamlessly connected scrollable portfolio, smooth anchors, active header scroll-spy, inline contact form, mobile contrast** | Vertical flow: hero (100svh) → manifesto (3 × 100svh) → work → about/capabilities → contact with inline brief form → footer, all in normal document flow with `scroll-behavior: smooth` (motion allowed) and `scroll-padding-top: 84px`. `SiteHeader.jsx` computes the active section from a probe at `scrollY + 34% viewport` and sets `.is-active` + `aria-current="location"`. `BriefForm.jsx` lives inside `#contact` (no contact dialog). Contrast measured at runtime: 17 text tokens all ≥ 4.5:1, lowest 7.14:1 (see §8). |
| **Steering: brutal anti-AI-slop sweep against `unslop-design-indicators.md`, `humanizer/SKILL.md`, `ui-skills-craft-rules.md`** | Full audit in §9. Removed: chapter numbers 01/02/03, work-row numbering, dialog kicker eyebrow, ALL-CAPS tracked labels, uppercase `text-transform` (0 rules remain), decorative arrows on every button and link, mono labels across the page (Geist Mono now only on the year column and the brief's confirmation text), crushed `-0.045em` tracking (now −0.028em hero floor), hero and heading periods, and three AI-word/habit phrases. Added automated checks for each. |
| **Steering: pull 1–3 fitting modules from `component-packs/` as read-only inspiration** | Two modules adapted without editing any pack folder: `magnetic-pill-nav` (`2026-12-06-kinetic-tactile-ui-pack`) → quiet magnetic lean on the three header links; `chromatic-split-hover` (`2026-12-19-cinematic-3d-shaders-pack`) → screen-blended red/blue title tear on work-row hover and focus. Details and what changed in §10. |

---

## 3 · The 3D stage (`src/three/chromaticStage.js`, 466 lines)

- **Geometry:** `src/assets/LeePerrySmith.glb` (404,976 bytes, copied from `templates/yuki-sato/assets/models/`, original scan by Lee Perry-Smith / Infinite Realities, CC BY 3.0). Loaded with `GLTFLoader` from a data URI produced by Vite (`assetsInlineLimit: 100000000`), then re-centred on its bounding box (object-space y spans ±3.97).
- **Renderer:** `WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: true })`. `preserveDrawingBuffer` lets the harness draw the canvas into a 2D probe and measure real pixels. `outputColorSpace = LinearSRGBColorSpace` because the shader outputs final display colours directly.
- **Responsive framing (`layoutFor`):**
  - desktop (`w ≥ 700`, aspect ≤ 1.9): camera z 8.6, head scale 0.42, x +1.52, dot cell 5.6 CSS px;
  - tablet portrait (aspect < 1.25): camera z 7.6, scale 0.30, x +1.1, y +0.34, cell 5.2;
  - short landscape (aspect > 1.9, e.g. 844×390): camera z 8.2, scale 0.345, x +1.95, cell 5.0;
  - phone (`w < 700`): camera z 7.2, scale 0.172, x 0, y +0.66, cell 4.6, pose scale 0.42.
- **Shader, vertex:** passes world normal, view direction and object-space `y`.
- **Shader, fragment:**
  - three wrap lights → `lR`, `lG`, `lB` and a neutral `shade`;
  - per-channel tones `toneR/G/B` mix one dominant light with a small cross term plus fresnel; base fade dissolves the cut neck (`smoothstep(-3.96, -2.35, vObjY)`);
  - `radius = sqrt(tone) * 0.44` gives area-proportional dots;
  - three rotated grids (`aR 0.3665`, `aG 0.8901`, `aB 1.4137` rad) offset by `±disp`, with `disp = uDisp * (0.55 + fres * 1.35)`;
  - analytic antialiasing via `fwidth(length(fract(qG) - 0.5)) * 0.8`;
  - channels add in display RGB (`#ff304d`, `#33ed8c`, `#3d78ff`), plus a quiet body tone (`tone² * 0.06`) and a narrow specular glint.
- **Scroll poses (`KEYS`):** hero `(yaw −0.5, pitch 0.035, roll −0.02, scale 1.0)`; chapter 1 `(−0.82, 0.015, −0.06, dx −0.34, 1.035)`; chapter 2 `(0.4, −0.03, 0.05, dx 0.22, 1.015)`; chapter 3 `(−0.16, 0.095, 0, dx −0.06, dy 0.07, 1.06)`. `scrollPose()` maps scrollY between the chapter centres with smoothstep easing, and `applyPose()` adds idle sine drift (0.026 rad), pointer offset (±0.24 yaw, ±0.09 pitch) and a gentle vertical bob.
- **Stage visibility:** `readScroll()` toggles `.is-away` on `.figure-stage` once `scrollY > ledgerTop − 0.58 × viewportHeight`; CSS fades opacity over 520 ms and the loop skips renders while hidden.
- **Reduced motion:** no rAF loop, one static frame (`KEYS[0]`, dispersion 0.26 / −0.1 at rest → CSS reports `data-mode="static"`, `data-frames="1"`), a scroll listener only toggles the stage away over the ledger. Verified: pose unchanged after scrolling to chapter 2.
- **Fallback:** WebGL failure or `?webgl=off` sets `data-mode="fallback"`, adds `.has-fallback` and reveals a CSS RGB halftone disc (three screen-blended dot layers, 9 px offsets, radial mask, `aspect-ratio: 1`). Verified locally at 1440×900.
- **Debug dataset on the canvas:** `data-ready`, `data-mode`, `data-frames`, `data-yaw`, `data-away`. The harness reads these for frame-rate, pose and visibility assertions.

---

## 4 · Scroll flow & manifesto

`<main>` runs one continuous column:

1. `.hero` (100svh, `#top`): `h1` "Motion is a material" (two lines, Host Grotesk 350, clamp 46 → 112 px, tracking −0.028em), one sentence lede, and a `Scroll` cue (text + 26 px hairline that grows to 38 px on hover) linking to `#manifesto`.
2. `.manifesto` (three `.chapter` panels, each 100svh): chapter titles "It starts as one frame", "Colour arrives when it moves", "Built to hold at full size", each with one 2–3 sentence paragraph (`max-width: 38ch`). On desktop the copy is left, the figure right; on phones the figure sits in the upper half and copy sits at the base (`align-items: flex-end`). Chapters reveal with an IntersectionObserver translate/opacity once (`data-reveal`, `--d` stagger), disabled for reduced motion.
3. `.ledger-wrap` (`background: var(--void)`, hairline top border) holds Work, About, Contact and the footer, fully covering the stage.

Scroll-spy in `SiteHeader.jsx` picks the last of `#work`, `#about`, `#contact` whose document top is above `scrollY + 0.34 × innerHeight`. The active link gets `color: var(--ink)` and a `scaleX(1)` hairline underline (`aria-current="location"`). Verified at Work, About, Contact and at page bottom, plus a real click on `About` that scrolls from the top to `#about − 84px`.

---

## 5 · Selected work index & case sheets

- **Index:** six rows, hairline between rows, no numbering. Row grid on desktop: `minmax(0, 1.35fr) minmax(0, 1fr) 58px` (title · discipline · year); on phones two rows: title full width, then discipline left and year right. Titles are 380-weight Host Grotesk at clamp 22 → 38 px; years are Geist Mono 12.5 px `tabular-nums`.
- **Hover / focus state:** row background `oklch(1 0 0 / 0.04)`, title shifts 8 px right, discipline brightens to `--ink-soft`, and the title's `::before` (red) / `::after` (blue) copies separate by −2 px / +2 px with `mix-blend-mode: screen` (the chromatic split, §10). `:active` presses 4 px and uses 0.05 alpha. Only in `@media (hover: hover)` plus `:focus-visible`.
- **Projects (all original):**
  1. **Tide Table**, Film title sequence, Nordkyst Film, 2026.
  2. **Halden Listening Rooms**, Moving identity, Halden Festival, 2025.
  3. **Soft Machine**, Launch film and WebGL configurator, Vette Furniture, 2025.
  4. **Night Shift**, Broadcast package, Røst Radio, 2024.
  5. **Cold Open**, Series titles, Vestland Streaming, 2024.
  6. **Paper Weather**, Interactive documentary, Nordfjord Museum, 2023.
- **Case sheet (`ProjectDialog.jsx` + `Modal.jsx`):** a generated `.plate` (16/5, three dot layers tinted `--r/--g/--b`, soft radial mask positioned per project via `--mx --my --dot`), `h2` title, `.pdialog__discipline`, summary, 5-row `<dl>` (Client, Year, Role, Deliverables, Recognition), three body paragraphs (the last describes how the piece moves), and a footer with `Close` and `Next project` (cycles through the six). Radius 20 px, plate 14 px, inset `oklch(1 0 0 / 0.1)` outline. On phones the sheet docks to the bottom (`border-radius: 20px 20px 0 0`, `max-height: 92svh`) and slides up 30 px.
- **Modal contract:** native `<dialog>` with `showModal()`, `html.has-dialog { overflow: hidden }` with `scrollbar-gutter: stable` (0 layout shift), a keydown handler wrapping Tab/Shift+Tab between first and last focusable control (so focus never falls to `<body>`), Escape via `cancel`, backdrop click outside the rect, focus restored to the trigger. Entry 280 ms `cubic-bezier(.16,1,.3,1)`, exit 160 ms ease-out.

---

## 6 · About and Capabilities

Two-column desktop grid (`1.05fr / 0.95fr`), single column under 980 px.

- Left: `About` heading, one lead sentence ("Oren Halvorsen is a creative director and motion architect based in Bergen, Norway."), two short career paragraphs.
- Right: `Capabilities` subheading with four hairline rows (Film titles and opening sequences; Identity that moves; Real-time graphics; Direction and art direction) each with one descriptive line, then a 3-row facts list (Based in / Practising since 2014 / Availability: Taking briefs for spring 2027).
- No icons, no numbered cards, no pills.

---

## 7 · Inline contact brief & footer

`#contact` is a two-column section: left column holds the heading "Have something that needs to move?", a two-sentence invitation, the `mailto:hello@orenhalvorsen.no` link (hairline underline, min-height 44 px) and the availability line; right column holds `BriefForm.jsx` inline (no contact dialog anywhere).

- **Fields:** Name, Email, What are we making? (5 options plus placeholder), The project (textarea). Underline inputs (`border-bottom: 1px solid oklch(1 0 0 / 0.42)`, transparent fill), 44 px minimum height, 16 px text on phones (no iOS zoom).
- **Validation:** inline on submit; `aria-invalid`, `aria-describedby`, `role="alert"` error lines; focus jumps to the first invalid field. Error copy: "Add your name.", "Add a valid email so I can reply.", "Choose the closest fit.", "A line or two about the project, at least 12 characters."
- **Draft:** every keystroke writes `localStorage['oren.brief.v1']`; the form restores the draft on load.
- **Prepared brief:** a valid submit swaps the form for a `role="status"` panel with `Reference OH-26-XXXX`, the plain-text brief, `Open in mail app` (`mailto:` with encoded subject and body), `Copy brief` (Clipboard API, label swaps to "Copied" for 2 s with a `Check` icon) and `Edit brief` (returns to the form with values intact). Nothing is transmitted from the page.
- **Footer:** `© 2026 Oren Halvorsen`, `Bergen, Norway`, `Back to top` (44 px target), and the credit line "Bust scan: Lee Perry-Smith / Infinite Realities, CC BY 3.0. Set in Host Grotesk and Geist Mono."

---

## 8 · Design system, tokens, contrast, responsive

**Palette (60-30-10):** 60% void `#09090B` (raised sheet `#101013`), 30% ink and hairlines (`#ECECEE`, `#C9C9CF`, `#9A9AA4`, `#7E7E88`, hairlines `oklch(1 0 0 / 0.1)` and `/ 0.22`), 10% chromatic print channels (`#FF304D`, `#33ED8C`, `#3D78FF`) which appear only in the figure, the case-sheet plate, the work-title split on hover, the fallback disc and the favicon. UI controls stay achromatic so the figure owns all colour.

**Type:** Host Grotesk variable 300–800 (display, headings, body, labels) and Geist Mono variable 400–600 (work years, confirmation text, reference). Both are latin-subset WOFF2 faces inlined as data URIs in generated `src/fonts.css` (43,424 raw bytes → 58,812 chars) with `font-display: block`; no Google Fonts request from the app. Tracking stays gentle: hero −0.028em, chapter titles −0.024em, section titles −0.022em, contact title −0.028em.

**Contrast (measured at runtime, `verify.mjs`):** 17 text selectors, all ≥ 4.5:1 against their actual background, lowest **7.14:1** (`--mute #9A9AA4` on `#09090B`, while `--ink-soft #C9C9CF` sits near 12:1). The `--faint #7E7E88` placeholder measures about 4.9:1, and `--err #FF8A98` on the raised sheet is above 7:1. On phones, the hero lede, chapter body, About body and form labels step up to `--ink-soft` or `--mute` and 15–16 px.

**Responsive:** breakpoints at 980 px (About and Contact stack), 760 px (phone layout: 64 px header, hero title clamp 42–64 px, workflow ledger reflows to two rows, full-width submit), and `(max-height: 520px) and (orientation: landscape)` (56 px header, smaller hero and chapter type). Tested at 1440×900, 390×844, 844×390 and reduced motion; zero horizontal overflow in every state.

**Motion inventory:** stage pose blending and damping; velocity-driven dispersion; pointer tilt; header background/blur on scroll; nav underline `scaleX`; magnetic nav lean (≤ 3.5 px); hero cue hairline growth; chapter/row/about/contact reveal (18 px rise, 800 ms `cubic-bezier(.16,1,.3,1)`, 55 ms stagger); row hover shift + RGB split; button colour/translate press; dialog enter 280 ms / exit 160 ms + backdrop 300/160 ms; stage fade-out 520 ms; fallback disc static. Every transition is disabled under `prefers-reduced-motion` and the stage draws a single frame.

---

## 9 · Anti-slop sweep report (steering revision, 2026-12-24)

Checked against `tools/design-skills/unslop-design-indicators.md` (Charles Liu's 20 indicators), `tools/design-skills/humanizer/SKILL.md` (v4.0.0) and `tools/design-skills/ui-skills-craft-rules.md`.

**Removed from the first pass**

| Tell | Was | Now |
|---|---|---|
| Section numbering (#12) | Chapter markers `01 —`, `02 —`, `03 —`; work-row indices `01`–`06`; dialog kicker `01 · FILM TITLE SEQUENCE` | All numbering removed. Chapters are title + paragraph; rows are title · discipline · year; the sheet opens with title and a plain discipline line. |
| Eyebrows (#13) | `.chapter__mark`, `.pdialog__kicker`, `.cdialog__kicker`, `.pdialog__motion-label`, `IN MOTION` block | Deleted. The motion note is now the third body paragraph of each project. |
| ALL-CAPS subtitles (#18) | `text-transform: uppercase; letter-spacing: .1em` on dialog meta, facts, field labels, section note, hero cue, footer | Zero `text-transform: uppercase` rules remain in the stylesheet. Labels are sentence case sans at 13 px in `--mute`. |
| Excessive mono (#17) | Geist Mono on labels, indices, facts, meta, footer, buttons | Geist Mono kept only for the 6 work years, the confirmation text block and the OH-26 reference. |
| Negative kerning (#4) | −0.045em hero, −0.035em+ headings | −0.028em hero floor, −0.024em chapters, −0.022em section titles. |
| Arrow on every button (#20 humanizer / slop decoration) | `ArrowUpRight` on Start a brief, Prepare brief, Open in mail app, email link, every work row; `ArrowDown` on scroll; `ArrowRight` on Next project | All arrows removed. Lucide remains for `X`, `Copy`, `Check` only (verified by icon class list). |
| Periods in titles (#20) | "Motion is a material." and three chapter titles ending in periods | Hero and chapter headings carry no terminal period. |
| Pill/eyebrow chrome, HUD, telemetry (#1, #5) | Already absent | Re-asserted by tests: 0 HUD nodes, 0 stat/coordinate patterns, 0 pill/badge classes. |
| Middle dots / `WORD — fragment` labels | None in UI copy | Verified: 0 `·`, 0 `—`/`–`, 0 `→` in rendered text. |
| AI words / habits (§12, §1, §2, §3, §6) | "run quietly", "trusted makers" twice, "every serious enquiry", "answer to touch", three-sentence aphorism closers | Rewritten: "run at a radio station in a converted boathouse", "a few people I trust", "I answer every message within two working days", "He makes film titles, moving identities and interactive screens", "One or two of those moments per piece usually beat a screen full of effects." |

**Checks now enforcing the sweep** (all passing in four profiles, local and live): zero tracked-out ALL-CAPS eyebrows or letter-spaced small labels; no arrow icons on links or buttons; zero `text-transform: uppercase` rules; display tracking ≥ −0.035em; zero em/en dashes, middle dots, right arrows, coordinates or 01/02 numbering in live copy; zero KPI/stat/coordinate/HUD nodes above the fold; icon stroke resolves to currentColor; `text-wrap` and `tabular-nums` in place; all 44×44 targets; all hover rules inside `@media (hover: hover)`; no `ease-in`; no `scale(0)`.

**What is left on purpose:** hairline rules between ledger rows and section bands (the editorial ledger is the concept, not filler dividers); the soft radial glow behind the stage (a single low-alpha cue, removed from cards and sections); the hero's oversized light grotesk (one memorable moment); the RGB split on row hover (it echoes the shader, shown only while interacting).

---

## 10 · Pack modules adapted (read-only inspiration, 2026-12-24 steering)

No file in `component-packs/` was edited; both source modules were read and rewritten to fit the restrained UI.

1. **Magnetic nav lean**, from `component-packs/2026-12-06-kinetic-tactile-ui-pack/src/components/magnetic-pill-nav.js` (item "leans in a few pixels" toward the pointer). Adapted in `SiteHeader.jsx`: on fine-pointer, motion-allowed devices, each of the three links translates up to ±3.5 px toward the pointer when it is within 34 px of the link, resetting on `pointerleave`. No pill, no ring, no indicator was carried over; the active state stays the hairline underline. Verified in the desktop harness (`transform` set on hover, cleared after).
2. **Chromatic split hover**, from `component-packs/2026-12-19-cinematic-3d-shaders-pack/src/modules/chromatic-split-hover.js` (red/green/blue copies screened together and torn on hover/focus). Adapted in `sections.css`: the work-row title carries `data-text` and two `::before/::after` copies in `--r` and `--b` with `mix-blend-mode: screen`, hidden at rest and separated by −2 px / +2 px on hover and `:focus-visible`. One channel (green) is left at zero so the split reads as a clean two-colour fringe rather than the module's full scene, and it only runs on the title, not on images or buttons. Verified in the desktop harness (pseudo opacity 0 → 0.9, transforms −2 px / +2 px).
3. Considered and left out to avoid bloat: `expandable-ledger-row` (the native dialog sheet already does this job), `sticky-header-compress` (the header already gains a blur bar on scroll), `magnetic-pill-nav`'s ring indicator and telemetry captions (slop).

---

## 11 · Copy notes (humanizer pass)

- Every visible string was read against the humanizer patterns: no not-X-but-Y contrasts, no one-line closers, no "at its core" sayings, no staged run-ups, no forced triads, no em dashes, no bold labels, no chat residue.
- Facts are specific where a real studio's site would be specific: the converted boathouse, the forty-foot cinema print, the phone at arm's length, the buoy marker, the 40-asset animation toolkit, the 95-minute ferry documentary used in the test brief.
- The four capability descriptions and the six case studies read as one practice: a director who writes his own shaders, brings in a few long-term collaborators for sound and finishing, and has worked with the same six fictional clients across 2023–2026.
- The hero ends without a period; the six project summaries are one sentence each; the "motion" note in each case sheet is now its third paragraph instead of a labelled block.

---

## 12 · Verification results

Harness: `oren-verify/verify.mjs` (Playwright 1.x, headless Chromium, SwiftShader for WebGL). Run locally with `./run.sh verify.mjs <profile>`; live with `LIVE=1 BASE=https://n6qw34.csb.app ./run.sh verify.mjs <profile>`.

### 12.1 Counts

| Profile | Viewport | Local | Live |
|---|---|---|---|
| desktop | 1440×900, no touch | **76 / 76** | **75 / 75** |
| mobile | 390×844, touch | **72 / 72** | **72 / 72** |
| landscape | 844×390, touch | **72 / 72** | **72 / 72** |
| reduced | 1440×900, `prefers-reduced-motion: reduce` | **71 / 71** | **71 / 71** |
| **Total** | | **291 / 291** | **290 / 290** |

- App errors / failed requests: **0** in every run.
- Horizontal overflow: **0 px** at boot and at the page foot in every profile (`scrollWidth 1425 ≤ clientWidth 1440` desktop due to `scrollbar-gutter: stable`).
- CLS: **0** local desktop, **0.0001** live desktop, **0.0004** mobile and landscape, **0** local reduced (**0.0001** live); max after a full-page scroll 0.0004, well under 0.02.
- WebGL probe at 360×225 downsample: desktop `{ lit: 12525, chroma: 8865, red: 2623, green: 3073, blue: 1564, mean: 19.03 }`; landscape `{ lit: 6879, chroma: 4859 }`; reduced static frame renders the same figure with `frames = 1`.
- Live-only differences: the local desktop run adds the `?webgl=off` fallback check (fallback disc, 3 layers, `aspect-ratio: 1`, 540 px wide, zero page errors). Live allows CodeSandbox's own preview banner hosts (`codesandbox.io`, `fonts.googleapis.com`, `fonts.gstatic.com`) while asserting the app's loaded document fonts are only Host Grotesk and Geist Mono.

### 12.2 What the checks cover

1. **Boot and stage:** ready flag, reduced flag, zero overflow, CLS, fixed full-viewport canvas rect, mode `live`/`static`, frame counter advancing (live) or frozen at 1 (reduced), non-black and chromatic pixel probe, red/green/blue dot presence.
2. **Document head and meta:** title, description ≥ 120 chars, theme-color `#09090B`, one `h1` "Motion is a material", inline SVG favicon, zero `<img>`.
3. **Tokens, fonts, network:** body and ledger `rgb(9, 9, 11)`; exactly two data-URI `@font-face` rules, zero remote fonts, both families loaded and checked; only the app host (and live host chrome) requested.
4. **Hero restraint and header:** hero children exactly `hero__copy` + `hero__cue`, one interactive element, header four anchors with exact hrefs, hero copy exactly headline + sentence + "Scroll", zero HUD/KPI/coordinates.
5. **Unslop sweep:** gentle tracking floor, zero uppercase or tracked labels, zero arrow icons, only `x/copy/check` lucide icons, zero em dashes / middle dots / arrows / coordinates / `01–09` numbering in rendered copy, contrast ≥ 4.5:1 on 17 text tokens.
6. **Craft:** 44×44 targets (header, cue, rows, links, form controls), `text-wrap` balance/pretty, tabular numerals, CSSOM audit: all `:hover` inside `@media (hover: hover)` (15 inside, 0 outside), no `ease-in`, no `scale(0)`, 10 tap-highlight rules, 4 focus-visible rules, zero outline transitions, reduced-motion media present, 204 style rules, 22 transition rules, 2 font-face rules, inset plate outline, 16/5 aspect, contain overscroll, 160 ms exit, 44 px close, 2 px optical padding, 3:1 field underline, screen-blended split hover, zero `text-transform: uppercase`.
7. **Scroll flow:** three chapters each one viewport tall starting at 100svh, heading + 204–224 char body, no numbering; live scroll produces three distinct figure yaws (−0.795, 0.426, −0.137); chapter reveal reaches opacity 1; pointer tilt changes yaw; reduced keeps pose static and all reveal content visible with no transform.
8. **Stage fade and scroll-spy:** `.is-away` and opacity 0 when the ledger enters; Work/About/Contact each become the single active link (`aria-current="location"`) at their section; Contact stays active at the document foot; clicking `About` from the top lands at `#about − 84px` and marks About active.
9. **Work ledger:** six titles, disciplines, years; all rows are dialog triggers, revealed, ≥ 44 px; hover delta on background and title shift; chromatic split pseudo states; all six dialogs open with complete meta and three paragraphs; Next project cycles; Escape closes and restores focus to the row; backdrop click closes; focus trap holds across 14 Tab and 5 Shift+Tab presses; sheet radius/plate radius/backdrop/overscroll/no CLS.
10. **About and contact:** About heading, lead, four capabilities with descriptions, three facts; inline form is inside `#contact` with no contact dialog; empty submit → four errors, four `aria-invalid`, four `role="alert"`, focus to name; invalid email isolated; valid submit → `role="status"`, `OH-26-XXXX` reference, encoded mailto, form removed; Copy writes the brief (clipboard read back); Edit brief restores fields and localStorage draft.
11. **Head magnetic lean:** nav link transform set near pointer, cleared after leave (desktop/reduced-motion-allowed profiles).
12. **Journey end and fallback:** CLS after full scroll, zero overflow at foot, footer visible, Contact still active; `?webgl=off` fallback check on local desktop; zero errors across the run.

### 12.3 Known host quirks (not app errors)

- On live `csb.app`, first visits hit CodeSandbox's "Yes, proceed to preview" interstitial; the harness clicks through. The preview banner injects Inter from Google Fonts and three scripts from codesandbox.io, and a phishing probe returns 400/CORS noise. All filtered as host chrome.
- SwiftShader prints "GPU stall due to ReadPixels" warnings when the probe reads the canvas; these are warnings, not errors, and come from the harness probe.

---

## 13 · File map & state flow

```
templates/oren-chromatic-figure-react/
├── index.html                     meta, theme-color, inline SVG favicon
├── package.json                   react 18.3.1 · three 0.170.0 · lucide-react 0.469.0 · vite 5.4.21
├── vite.config.js                 base './', assetsInlineLimit 1e8, manualChunks three/icons
├── sandbox.config.json            {"template":"static"}
├── README.md                      this file
├── src/
│   ├── main.jsx                   React root + CSS import order
│   ├── App.jsx                    boot/reveal effects, section markup, dialog state
│   ├── fonts.css                  GENERATED (oren-work/build_assets.py)
│   ├── assets/LeePerrySmith.glb   head scan (CC BY 3.0), inlined by Vite
│   ├── data/site.js               PROFILE, CHAPTERS (3), PROJECTS (6), CAPABILITIES (4), FACTS (3), BRIEF_TYPES (5)
│   ├── hooks/useReducedMotion.js  matchMedia listener
│   ├── three/chromaticStage.js    renderer, GLSL, layout, scroll poses, pointer, dispersion, fallback
│   ├── components/
│   │   ├── FigureStage.jsx        fixed canvas wrapper + CSS fallback markup
│   │   ├── SiteHeader.jsx         wordmark, scroll-spy, magnetic nav lean
│   │   ├── ProjectDialog.jsx      case sheet + HalftonePlate
│   │   ├── BriefForm.jsx          inline form, validation, draft, confirmation, copy
│   │   ├── SiteFooter.jsx         credits + back to top
│   │   └── Modal.jsx              native <dialog>, focus trap, Escape, backdrop, focus restore
│   └── styles/
│       ├── tokens.css             colour, radii, type, motion variables
│       ├── base.css               reset, skip link, buttons, section heading, reveal
│       ├── stage.css              fixed stage, glow, is-away, fallback disc
│       ├── sections.css           header, hero, chapters, ledger, work rows, about, contact, form, footer, media queries
│       └── dialogs.css            modal transitions, pdialog, plate, meta, mobile bottom sheet
oren-work/build_assets.py          fonts.css + scan copy
oren-verify/                       verify.mjs · deploy.py · deliver-shots.mjs · sweep.mjs · peek.mjs · run.sh · reports · shots/
```

**State:** `App` owns `ready` (poll for canvas `data-ready` plus `document.fonts.status`), `projectIndex` (null or 0–5) and the reveal observer. `BriefForm` owns the form object, errors, submitted flag, reference, copied flag and localStorage sync. `SiteHeader` owns `scrolled` and `active`. `chromaticStage.js` keeps its own animation state (yaw, pitch, roll, pointer targets, velocity, away, frames) entirely outside React, so scrolling never re-renders the tree.

---

## 14 · Customizing & redeploying

- **Text and projects:** edit `src/data/site.js` (profile, chapters, six projects with `plate` mask positions, capabilities, facts, brief types).
- **Colours:** `src/styles/tokens.css` (`--void`, `--ink`, `--mute`, `--faint`, `--r`, `--g`, `--b`, `--field-line`). The shader's channel colours live in `chromaticStage.js` as `CHROMA_R/G/B` constants; keep them close to the CSS tokens.
- **Figure framing:** `layoutFor()` in `chromaticStage.js` (camera z, scale, x/y, dot cell); pose keyframes in `KEYS`.
- **Dispatch:** `GLTFLoader` can be pointed at any `.glb` with `POSITION`/`NORMAL`, but the base fade assumes object-space y ±4; adjust `baseFade` and `layoutFor().scale` for other scans.
- **Fonts:** replace the two files in `oren-work/fonts/` and rerun `python3 oren-work/build_assets.py`.
- **Build:** `PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH npm run build`.
- **Deploy:** `python3 oren-verify/deploy.py` posts `dist/` plus `sandbox.config.json` to the static Define API and writes `oren-verify/deploy.json`. Sandboxes are create-only: every change yields a new ID.
- **Re-verify:** `./run.sh verify.mjs desktop` (repeat for mobile, landscape, reduced), then live with `LIVE=1 BASE=<new url>`, then `./run.sh deliver-shots.mjs` for the two `downloads/` screenshots.

---

## 15 · Credits & licenses

- **Head scan:** `LeePerrySmith.glb`, photogrammetry scan of Lee Perry-Smith by Infinite Realities, licensed **CC BY 3.0** (the scan used in the three.js examples). The credit line sits in every footer.
- **Fonts:** Host Grotesk variable (Indian Type Foundry, Fontshare license) and Geist Mono variable (Vercel, SIL OFL 1.1), latin subsets inlined from workspace copies in `kova-work/fonts/`.
- **Libraries:** React 18.3.1, ReactDOM 18.3.1 (MIT); Three.js 0.170.0 (MIT); lucide-react 0.469.0 (ISC); Vite 5.4.21 (MIT).
- **Design skills consulted:** `tools/design-skills/ui-skills-craft-rules.md`, `cinematic-sites-2027-folder.md`, `radical-restraint-anti-hud.md`, `unslop-design-indicators.md`, `humanizer/SKILL.md`.
- **Pack modules adapted (read-only):** `component-packs/2026-12-06-kinetic-tactile-ui-pack` (`magnetic-pill-nav`) and `component-packs/2026-12-19-cinematic-3d-shaders-pack` (`chromatic-split-hover`). No pack or `effects-shelf/` file was modified.

---

## 16 · Notes & limits

- The contact form does not send anything: it validates in place, builds a plain-text brief with a reference code, and offers a `mailto:` link and clipboard copy. That is the intended behaviour for a static template with no backend.
- The live preview is a create-only CodeSandbox static sandbox; any change to `dist/` requires a new deploy and a new URL.
- The chromatic dispersion is tuned to be calm at rest (base 0.26/−0.10 cell units, multiplier 0.55–1.9× at grazing angles) and to open up to roughly 0.7 cell units during fast scrolling. If a client wants it quieter, reduce the base vector in `tick()`; if louder, raise the velocity term (currently 0.42).
- The magnetic nav and chromatic split hover are deliberately limited to fine pointers and motion-allowed devices; touch and reduced-motion users get the same layout with instant states.
- The scan is a single 17.7k-triangle mesh with no animations; all motion comes from the group transform, the shader's dispersion vector and the base fade.
