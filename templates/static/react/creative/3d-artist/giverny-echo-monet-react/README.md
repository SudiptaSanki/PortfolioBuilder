# Giverny Echo · Light & Water Centennial (Template #177)

**An original painterly impressionist 3D pond exhibition and real visitor website for an imagined museum retrospective — React 18 + Vite 5 + Three.js r170.**

Inspired by the December 2026 Awwwards SOTD *Monet 100* (`100yearsmonet.com`) at the level of concept and atmosphere, then rebuilt from scratch with a new fictional institution, all-original copy, original procedural artworks and an original Three.js pond. Zero copied names, texts, images or assets. No affiliation with any museum, estate or artist.

| | |
|---|---|
| **Live (CodeSandbox `csb.app`)** | https://kkgxk6.csb.app/ |
| **Editor** | https://codesandbox.io/s/kkgxk6 |
| **Sandbox ID** | `kkgxk6` |
| **Source folder** | `templates/giverny-echo-monet-react/` |
| **Stack** | React 18.3.1 · Vite 5.4.21 · Three.js r170 · lucide-react 0.468 · self-hosted WOFF2 data-URI fonts |
| **Runtime network** | Zero external requests after load — no Google Fonts, no CDN images, no audio files, no analytics |
| **Sound** | None. The site is strictly silent by design (per the 2026-12-27 steering: zero unwanted sound; no audio controls at all) |
| **Delivery images** | `downloads/giverny-echo-live.png` (1440×900, Noon) · `downloads/giverny-echo-dusk.png` (1440×900, Dusk) · `downloads/giverny-echo-sheet.png` (1440×900, open artwork sheet) · `downloads/giverny-echo-mobile.png` (390×844, Dusk) |
| **Verification** | **Local 138/138 checks** across 11 scenarios; **Live 138/138 checks** across the same 11 scenarios; **16/16 pixel-diff gates** local and live |

---

## 1. Search keywords, synonyms and typo aliases

This block is written for a master-site search that must find the template even with sparse queries or misspellings.

**Core terms**: Giverny Echo · Giverny Echo template · Light & Water Centennial · painterly 3D pond · impressionist 3D website · impressionist pond exhibition · Water Lilies exhibition · water-lily pond website · Claude Monet tribute template · Monet 100 inspired template · Monet 100 alternative · 100 years without Monet style · 3D gallery pond · museum exhibition website · art exhibition landing page · gallery exhibition template · fictional museum website · art retrospective website · centennial exhibition · curator website · living painting website · interactive painting website · 3D painting WebGL · Three.js pond · WebGL pond · React Three pond · Vite React template · CodeSandbox live template · csb.app template · Awwwards style museum site.

**3D / WebGL / shader terms**: Three.js r170 · custom water shader · GLSL water shader · planar reflection · projective reflection texture · reflection render target · ripple shader · pointer ripple · click ripple · water ripple interaction · animated water · painterly shader · impressionist shader · procedural sky shader · procedural sun · sky dome gradient · finger sun glitter · Fresnel water · fog exp2 · willow shadow drift · procedural lily pads · CanvasTexture lily pads · 3D water lily blossoms · petal geometry · merged petal geometry · pollen particles · GPU points · time-of-day lighting · palette tween · dawn noon dusk mist · WebGL fallback · no3d fallback · Canvas 2D fallback · WebGL context loss handler · prefers-reduced-motion static 3D.

**Exhibition & visitor terms**: four hours one pond · Dawn Noon Dusk Mist · exhibition plates · room notes · museum wall text · pigment palette · colour swatches · artwork dialog sheet · native dialog · museum audio guide omitted · visitor information · private viewing · private viewing request · booking form · inquiry form · validated form · reference number · GE-26-#### · mailto draft · copy email address · curatorial desk · press preview · group visit · Thursday morning viewing · season 20 September 2026 to 7 March 2027 · Giverny address · visitor centre · gallery rooms I–IV · opening hours · practical visit info.

**Plate titles**: Opening Light · The White Hour · Rose, Returning · Breath on the Water · Willow, Before Rain · Last Light, Held · GE-01 · GE-02 · GE-03 · GE-04 · GE-05 · GE-06.

**Typos & aliases (typo-tolerant)**: giverny echo · giverny eco · giverny ecko · giverny ekho · giveny echo · giverny echoes · giverni echo · giverny echo template · lite & water centennial · light and water centenial · light and water centinial · impressionist websit · impresionist 3D · impresionism template · monet 100 template · monet100 clone alternative · monet inspired exhibition · monet exhibiton · waterlily pond · water lilly pond · water-lilly · water lillies website · lilypond 3D · lilly pad pond · lillypad · piond · pondd · painting pond · interactive pond · musuem website · museam exhibition · gallry website · art galery template · exhibition websit · exibition site · retrospectiv · centenial · currated exhibition · private viewing booking form · booking referance GE-26 · 3d waterlily webgl · web gl pond · threejs water shader · react-three-fiber alternative · code sandbox static define deploy · csb app template.

**Search intents this README answers**: "show me a Monet-style 3D pond website we can use for a museum or gallery", "impressionist painter portfolio/exhibition template with interactive water", "exhibition page with artworks, room notes and a private-viewing booking form", "Three.js water pond template with time-of-day lighting", "museum site with no audio autoplay and restrained top bar", "React + Vite + Three.js template deployable as a static csb.app site".

---

## 2. What it is — audience and real utility

**Audience**: art-loving museum visitors, exhibition-goers, collectors/patrons booking private viewings, and press/curators looking for visit details. This is not a decorative 3D demo wrapped around an empty page. Every control maps to a visitor need:

- **Hour of the pond** (`Dawn · Noon · Dusk · Mist`) — previews the four exhibition rooms and changes the live 3D scene, exhibition accent colour and atmosphere. It is the only visitor-facing "control" on the hero.
- **Works** — jumps to the six exhibition plates and their room notes.
- **Each plate** — opens a museum label sheet with artwork, room, year, medium, curatorial note and five named pigment swatches, with Previous/Next navigation and keyboard support.
- **Visit** — gives real practical information (season, hours, private mornings, address, curatorial email) and a validated request form that produces a `GE-26-####` reference and a prefilled `mailto:` draft plus a copy-address button. Nothing is sent automatically; the form only prepares the draft.
- **Chronicle** — four connected scroll chapters that explain how the imagined centennial is arranged by hour rather than chronologically, each with original prose, pigment notes and a procedurally painted study.

The institution, exhibition, works, notes, people and address are **fictional** and labelled as such in the footer and on every relevant page. The `.example` email domain is intentional and non-deliverable.

---

## 3. Above the fold — Radical Restraint

At 1440×900 the hero contains only:

1. **Top left** — the Giverny Echo lily mark + `Giverny Echo` wordmark (Cormorant Garamond, italic accent on *Echo*).
2. **Top right** — one compact glass segmented pill `Dawn · Noon · Dusk · Mist` + one plain `Works` link. No audio button exists. Once scrolled, the bar condenses into a blurred dark strip.
3. **Full-bleed live WebGL pond** — sky dome, low sun, distant bank, arched footbridge, hanging willow curtains, 34 lily pads, up to 17 3D blossom clusters, 150 drifting pollen points, planar reflection and ripple-distorted water.
4. **One short headline** (bottom left): "A century of light, / *held on water.*"
5. **One hint line** (bottom right): `Move pointer to ripple water · Scroll to walk the gallery` (switches to `Touch the water to set it rippling · Scroll to walk the gallery` on touch-only devices; switches to an honest `A painted view of the pond...` in fallback, reduced-motion and lost-context states).

No HUD boxes, no KPI strip, no uppercase eyebrows, no co-ordinate telemetry, no stacked badges, no autoplaying sound, no pill walls. The water, pads and flowers are the interface.

**Palette** (avoids pure black and warm cream): Deep Pond Indigo `#101B29`, Water-Lily Teal `#2E6F73`, Iris Mist `#8FA3C8`, Dusk Rose `#D18A9A`, Moonlight Chalk `#EEF2F5`, Reed Olive `#4C6851`.

**Type** (all self-hosted, OFL): Cormorant Garamond 400–700 normal/italic for display and labels, Instrument Sans 400–700 normal/italic for reading and UI, IBM Plex Mono 400/500 for clock times, references and plate numbers. Fonts are embedded as latin-subset WOFF2 data URIs in `src/fonts.css` (generated by `scripts/fetch-fonts.py`), so there are zero runtime font requests.

---

## 4. Four hours of light

Clicking an hour cross-fades the whole scene over ~1.15s using a smooth-step tween in JavaScript — every colour, light, uniform, fog density and sun direction interpolates together, not a CSS filter.

| Hour | Clock | Sky horizon | Deep water | Fog | UI accent | Sun direction | What changes |
|---|---|---|---|---|---|---|---|
| **Dawn** | 05:42 | `#F5B7A8` | `#13283E` | `#B3A7C0` · 0.014 | `#F1C0BE` | `[-0.30, 0.055, -0.95]` | Rose-lilac sky, low sun left, warm glitter column, soft cool shadows |
| **Noon** | 12:10 | `#DCE9E9` | `#0E303B` | `#B8D3DB` · 0.0085 | `#BFE3DE` | `[0.08, 0.35, -0.93]` | Cerulean/teal water, crisp pale horizon, highest key light (2.15), clearest reflections |
| **Dusk** | 19:05 | `#E18B86` | `#111A32` | `#6E5B82` · 0.014 | `#E8A6B2` | `[0.27, 0.05, -0.96]` | Violet-to-rose sky, low amber sun right, long warm reflection, deep indigo foreground |
| **Mist** | 06:20 | `#E4EBED` | `#2B4250` | `#C4CED9` · 0.024 | `#D3DEE3` | `[-0.12, 0.10, -0.98]` | Pearly diffuse light, heaviest fog (2.8× Dawn), muted pads, flat silvery water |

Data lives in `src/data/content.js` (`TIMES`, `TIME_ORDER`, `HOURS`, `PLATES`, `BRAND`).

---

## 5. The live Three.js pond (technical anatomy)

All textures are drawn at runtime on Canvas 2D; there are no image files.

- **Renderer**: `THREE.WebGLRenderer` (antialias, alpha false, `powerPreference: high-performance`), `outputColorSpace = SRGBColorSpace`, `toneMapping = NoToneMapping` (custom sky and water shaders work directly in display space so the planar-reflection target never gets double tone-mapped). Pixel ratio capped at 1.5.
- **Sky dome** (`SphereGeometry(160)`, `BackSide`, custom shader): vertical three-colour gradient, two octaves of azimuth/elevation-stretched FBM for horizontal impressionist cloud bands, horizon pearl, a painted sun disc with soft halo, glow and painted streak highlights. `uAmbient` gently moves cloud strokes; `uMist` fattens the horizon haze.
- **Planar reflection**: before the main pass the pond renders the reflection set (sky, bridge, 8 foliage sprites) through a mirrored perspective camera to a half-resolution `WebGLRenderTarget` (52% of canvas pixels, linear filter, no multisampling). A 4×4 bias × projection × mirrored-view matrix projects the result onto the water plane; the water shader samples it projectively (`vReflUv.xy / vReflUv.w`), so the sky and bridge appear properly mirrored and screen-aligned.
- **Water shader** (`PlaneGeometry(360,360)` at `y = 0`, ~28,000 px evaluation area 1440×900): two octaves of elongated FBM wave height plus analytic sine components drive the slope; the slope distorts the planar-reflection UVs and tilts the normal. Fresnel mixes deep water body colour with the reflection. Painterly elements are layered in shader: broad horizontal brush strokes in water/deep/shallow tones, reflective dabs, wind streaks, grain-broken specular sun glitter, drifting willow-shadow dapple, cooler corner occlusion under the near trees, and distance fog blended into the horizon.
- **Pointer / touch ripples**: pointer events raycast from the camera through the pointer NDC onto the `y=0` plane; hits become `vec4(x, z, startTime, strength)` entries in an 8-slot uniform ring buffer. Each ripple expands over ~7s, adding slope distortion, crest highlights (`uGlint`) and ring glow; mouse moves are throttled to ~105ms / 24px, pointer-down gives a stronger ring, touch taps trigger a ripple on pointer-down, and auto-ripples fire every ~2.9s when the scene is un-frozen. Ripples use a separate ripple clock (`uTime`) from the ambient wave/willow clock (`uAmbient`), which lets the verification harness freeze ambient motion and isolate pointer-ripple pixels without stopping ripple physics.
- **Footbridge**: `QuadraticBezierCurve3` deck and rail (`TubeGeometry`) plus 10 cylinder posts joined between the curves via quaternion alignment; positioned at `(-6.4, 0, -14.2)` and tinted per hour; included in the reflection. On portrait it moves to `(1.9, 0, -14.4)` and scales 0.8 to keep the composition readable.
- **Far bank**: 8 `Sprite` foliage masses using two procedurally painted 512² foliage textures (hundreds of vertical dabs, kept inside the canvas so sprite edges are never clipped), depth-tested, fogged, tinted per hour, reflected in the planar pass.
- **Lily pads**: 34 pads across 10 seeded clusters. Each pad is a `PlaneGeometry(1.12)` with one of five 512² transparent CanvasTextures (notched pie-slice silhouette, radial brush dabs, veins, wet rim light, sampled with `alphaTest: 0.3`). `MeshStandardMaterial` tinted per hour from `pad`/`padLight`; positions and scales are remapped for portrait to keep pads inside the narrow horizontal field of view.
- **Blossoms**: up to 17 groups. Each merges 7 outer + 5 inner bezier petal shapes (normalised UVs) with per-petal angle/cup/scale matrices via `mergeGeometries`, textured with a painted rose-to-white petal CanvasTexture, lit by `MeshStandardMaterial`, plus a golden stamen sphere. Petals are genuine 3D geometry, not billboards. They bob and slowly rotate with the pads.
- **Willows**: two planes with procedurally painted 512×1024 hanging-strand textures (24 strands, 42–68 leaves each) in the top corners; transparent, depth-write off, tinted per hour, gently swaying in `uAmbient`; on portrait they move inward/up to frame the narrow scene.
- **Pollen**: 150 GPU points with a custom vertex shader (sinusoidal drift and twinkle) and soft radial fragment shader, colour from the hour's glint.
- **Lighting**: hemisphere light (sky horizon / deep water), directional key light positioned along the tweened sun direction (intensity 1.65 Dawn, 2.15 Noon, 1.35 Dusk, 1.2 Mist) and a cool fill light. Pads, petals and stamens use `MeshStandardMaterial`; bridge, foliage, willows, sky and water are raw display-space shaders/materials so reflection output stays consistent.
- **Renderer lifecycle**: `ResizeObserver` updates canvas + reflection target + responsive camera layout; `IntersectionObserver` pauses all GPU work when the hero leaves the viewport (hour transitions still progress); `visibilitychange` cancels the animation frame when the tab is hidden; `?no3d` and WebGL-disabled browsers never construct Three at all; `webglcontextlost` shows the Canvas 2D pond over the live canvas, and `webglcontextrestored` re-applies the palette and resumes rendering.

**Responsive camera layouts** (`layoutCamera` in `src/lib/pond.js`):

| Layout | Trigger | FOV | Camera | Composition changes |
|---|---|---|---|---|
| desktop | aspect ≥ 1.2 & height ≥ 520 | 42° | `(0, 3.1, 11.0)` → `(0, 0.18, -4.2)` | Base composition |
| landscape | height < 520 | 46° | `(0, 3.3, 11.8)` → `(0, 0.68, -4.4)` | Bridge shifts left/scale 0.9, smaller pollen |
| tablet | 0.8 ≤ aspect < 1.2 | 47° | `(0, 3.35, 11.6)` → `(0, 0.28, -4.3)` | Base composition, wider FOV |
| portrait | aspect < 0.8 | 49° | `(0, 3.5, 12.0)` → `(0, 0.25, -4.4)` | Pads/blossoms remapped inward (`x·0.43+0.22`, `z·0.84-0.2`), bridge moves right and scales 0.8, willows move to `x≈±2.55`, `y≈2.7`, scale 0.86 |

---

## 6. Connected full-scroll flow

### 6.1 Hero → Chronicle

Scroll updates a `--scroll-p` custom property on the hero: the canvas drifts down 54px and scales to 1.04 while the headline lifts 52px and fades, the camera settles down 0.6 units and looks slightly lower, and the bottom scrim darkens. The next section continues on Deep Pond Indigo, so the pond appears to recede into the page.

### 6.2 Chronicle — Four Hours, One Pond

- Intro: `Four hours, one pond.` with an editorial lede explaining the hour-based hang.
- Four alternating chapters (`Dawn`, `Noon`, `Dusk`, `Mist`), each with clock + hour on the left, title, two original paragraphs and a pigment note, plus an 800×600 Canvas 2D study in a framed mat.
- A 1px timeline rail on the left fills as you scroll (`--rail` percentage computed from the hours block's position); the active chapter's dot lights up with the current hour accent. Chapters alternate `text | art` and `art | text` on desktop and stack on mobile.
- Reveals use an `IntersectionObserver` that writes a `data-shown="1"` attribute rather than mutating React-managed `className` — this avoids a subtle bug where React re-renders (active dot changes) stripped `.is-in` and re-hid previously revealed chapters.
- All four studies are generated lazily (IO root margin 760px + `requestIdleCallback`) and cached as JPEG data URLs.

### 6.3 Exhibition Plates — salon wall and native dialog sheets

Six original plates on a staggered 12-column salon wall (5/4/4/5/4/5 column spans with vertical offsets), 2 columns ≤ 980px with a subtle stagger, 1 column ≤ 620px.

| # | Title | Room / hour | Notes theme |
|---|---|---|---|
| GE-01 | Opening Light | Room I — Dawn | Rose horizon, bridge still a rumour, pads unopened |
| GE-02 | The White Hour | Room II — Noon | Cobalt/viridian clarity, bridge as structure, pale light column |
| GE-03 | Rose, Returning | Room III — Dusk | Warm strokes over cool ground, last twenty minutes of daylight |
| GE-04 | Breath on the Water | Room IV — Mist | Bridge erased from both ends, pearl grey, restraint as subject |
| GE-05 | Willow, Before Rain | Room II — Late noon | Rain slate sky, heavy willow curtain, one pale blossom |
| GE-06 | Last Light, Held | Room III — Dusk, closing | Narrow frame, single open lily, column of ember light |

Each plate is a 840×1050 Canvas 2D painting generated with the same `paintPondScene` engine: sky gradient + 390 brush dabs + cloud bars + painted sun halo; water gradient + ~1,420 horizontal dabs + sun reflection column + glints; far shoreline, foliage clumps, broken reflections, optional bridge (deck/rail/post dabs + shorter broken mirror reflection), willow curtains, notched lily pads with radial dabs and rim light, blossoms, optional mist veil, vignette and flecks. Seeds, horizon line, bridge span, pad bias, blossom rate, mist and special `singleHeroBloom` vary per plate; plate-level palettes like `Willow, Before Rain` and `Last Light, Held` have their own overrides.

**Card interaction** (all hover-only states inside `@media (hover: hover) and (pointer: fine)`):

- Pointer move sets `--rx`/`--ry` tilt (±6.4° / ±7.6°) and `--mx`/`--my` glare position from pointer coordinates.
- Hover: frame lifts 9px, tilts in 3D perspective, gains an accent glow, border brightens, glare overlay fades to 0.72, title turns to the current hour accent.
- Active press: CSS rule is declared *after* the hover block so press always wins on pointer devices: frame translates −2px and scales 0.985 over 110ms, glare drops to 0.5.
- Feedback for keyboard is a real 2px `:focus-visible` outline on the frame.

**Dialog sheet**: native `<dialog>` with `showModal()` (top layer, inert background, Escape and focus return handled by the platform). Panel: 1120px max width, sticky artwork on desktop, room + title + meta line, two curatorial paragraphs, five named pigment swatches, Previous/Next with `1 / 6` counter (ArrowLeft/ArrowRight also step), 44px close button, 250–340ms centre scale-in from 0.972 (never 0), blurred backdrop, `overscroll-behavior: contain`, internal scroll on short screens. Backdrop click closes; open body scroll is locked with scrollbar-width compensation (`--sbw`) so the page does not jump. On ≤760px it becomes a single-column scroll panel with a sticky 44px close button over the artwork.

### 6.4 Visit & Private Viewing

- Left: `Come before the doors open.` plus a five-row practical info list (season, hours, private mornings, address, curatorial desk email link).
- Right: a translucent teal-to-indigo request card.
  - Fields: name (min 2 chars), email (regex checked), visit type radio group (`Private viewing`, `Group visit`, `Press preview`), preferred date (`type=date`, min tomorrow, max the earlier of +120 days or the season end 7 March 2027 while the season is running), guests (1–6), optional note.
  - Client validation uses `noValidate`, sets `aria-invalid`, per-field error paragraphs, a role="alert" summary, and moves focus to the first invalid field. Empty submit yields exactly 3 errors (name, email, date); bad email + out-of-range date yields 2 errors and focuses email.
  - Success: generates `GE-26-####`, replaces the form with a receipt showing reference, visit type, formatted date, guests and name, announced via `role="status"` and focused on the receipt title after a smooth scroll to the card top (`scroll-margin-top` keeps it under the fixed topbar).
  - The primary button is a `mailto:curatorial@givernyecho.example` link with a prefilled subject (`<Type> request GE-26-####, Giverny Echo`) and body (reference, name, email, type, readable date, guests, note). A ghost button copies the desk address via `navigator.clipboard.writeText` with a `execCommand('copy')` textarea fallback and reports "Email address copied". "Make another request" resets the form.
  - Honest copy states: "This form prepares an email draft. Nothing is sent until you send it from your own mail app."

### 6.5 Footer

Lily mark + wordmark, the explicit fictional disclaimer ("Giverny Echo is an imagined centennial exhibition created as a design concept. It is not affiliated with any museum, estate or artist. All plates, notes and visitor details are original works made for this template."), visiting summary, email, back-to-top and copyright.

---

## 7. Accessibility, motion and resilience

- **Touch targets**: 44px minimum on time buttons, brand, Works link, plate cards (large), dialog close/step buttons, form inputs/select (48px), radio options (46px desktop / 48px mobile), primary/ghost buttons (52px), text links (44px), footer links.
- **Focus**: immediate `:focus-visible` 2px chalk ring with offset; plate frames get their own focus ring on the card; inputs use an accent focus border + 3px accent-soft ring; skip link to the exhibition.
- **Screen readers**: semantic sections with `aria-labelledby`, time buttons use `aria-pressed`, plates use `aria-haspopup="dialog"`, dialog uses `aria-labelledby` to the visible plate title, form errors are linked with `aria-describedby`, success/failure statuses announced in a live region, fallback canvas has a descriptive `role="img"` label, switch/label pairs keep native radios and selects.
- **Motion**: `@media (prefers-reduced-motion: reduce)` removes the title rise, reveal translates, veil, all CSS transitions/animations, plate tilt/lift and press transforms; the live pond renders one static frame and hour switches repaint instantly. The hint becomes "A painted view of the pond · Scroll to walk the gallery", pointer events do not create ripples, and form scrolling uses instant behaviour.
- **No hover trap on touch**: all hover styles are scoped to `(hover: hover) and (pointer: fine)`; JS tilt is skipped unless the same query matches; `-webkit-tap-highlight-color: transparent` and `touch-action: manipulation` are set on controls.
- **No horizontal overflow**: `overflow-x: clip` on body and `.app`, constrained grids, responsive breakpoints at 980/900/760/620/370px and a short-landscape block (`max-height: 520px`). Measured 0px at 1440×900, 390×844 and 844×390 throughout.
- **Resilience matrix**:
  - `?no3d` → Canvas 2D pond, repaints per hour.
  - WebGL getContext returns null → detected before Three is imported/constructed, so zero console errors and the same Canvas 2D fallback.
  - WebGL context lost → `preventDefault()` on `webglcontextlost`, live hook stays alive, Canvas 2D fallback overlays the hero until `webglcontextrestored`, then the live scene resumes.
  - Hero off-screen → rAF tick still runs cheaply but skips all GPU work; hour transitions finish in JS so scrolling back shows the new hour.
  - Hidden tab → rAF cancelled on `visibilitychange` and restarted on return.

---

## 8. Verification results (measured, exact)

Harness: Playwright (Chromium 1148 headless, SwiftShader software GL) via `verify/scenarios.mjs`, 1440×900 desktop, 390×844 touch, 844×390 touch, `prefers-reduced-motion`, `?no3d`, WebGL blocked, and context-loss recovery. CodeSandbox host-origin API/phishing messages are filtered as host noise only; app console errors, page errors and failed requests are required to be zero.

### 8.1 Scenario checks

The same 11 scenarios were run locally (static `dist/` via Python HTTP server) and live against https://kkgxk6.csb.app/.

| Scenario | Checks | What it covers | Local | Live |
|---|---|---|---|---|
| `hero` | 20 | live mode, copy, 4 hour controls + 44px, Works link, zero audio controls, fonts, Dawn→Noon/Mist/Dusk palette/state/pill, pointer ripples, motion frames, CLS/overflow/errors | 20/20 | 20/20 |
| `chronicle` | 17 | intro reveal, four hour chapters, copy/pigments/captions, 4 painted 800×600 studies, active spine/rail, overflow/errors | 17/17 | 17/17 |
| `plates` | 22 | six cards + titles, 6 painted 840×1050 artworks, hover tilt/glare, press transform, dialog content, viewport fit, scroll lock, Next/ArrowLeft, Escape + focus return, backdrop close, close button | 22/22 | 22/22 |
| `visit` | 14 | info list, empty submit = 3 errors + focus, bad email/date rejected, `GE-26-####`, summary, mailto draft, status/focus/in-view, copy email, reset | 14/14 | 14/14 |
| `mobile` | 16 | portrait layout at 390×844, touch hint, topbar fit, 44px targets, Dawn/Noon/Dusk, tap ripple, chronicle, plate card, sheet close, mobile form/receipt, footer, zero overflow | 16/16 | 16/16 |
| `landscape` | 12 | 844×390 short landscape, one-row topbar, title/hint no overlap, tap ripple, plates, scrollable dialog with reachable close, visit form fit, zero overflow | 12/12 | 12/12 |
| `reduced` | 11 | reduced preference, static stage (frames unchanged), veil/entrance suppressed, hint copy, immediate reveals, instant Dusk switch, no pointer ripples, plate transform none, dialog, zero errors | 11/11 | 11/11 |
| `fallback` | 9 | `?no3d`, painted canvas active/non-blank, Dusk repaint, plates + dialog still work, booking still yields `GE-26-####`, zero errors | 9/9 | 9/9 |
| `fallback-webgl` | 7 | blocked WebGL getContext, no GL attempt, painted canvas, zero errors (incl. after Mist switch) | 7/7 | 7/7 |
| `context` | 6 | `WEBGL_lose_context` lose → fallback canvas + hint + non-blank; restoreContext → live mode, fallback removed, frames resume, zero errors | 6/6 | 6/6 |
| `deliver` | 4 | clean live 1440×900 Dawn/Noon/Dusk + Rose, Returning sheet + 390×844 mobile Dawn/Noon/Dusk captures; zero errors | 4/4 | 4/4 |
| **Total** | **138** | | **138/138** | **138/138** |

**CLS** (PerformanceObserver, layout-shift entries without recent input): hero 0.00136, chronicle 0.00136, plates 0.00136, visit 0.00136, mobile 0.00111, landscape 0.00272, reduced 0.00449, `?no3d` 0, blocked-WebGL 0 — all far below the 0.02 gate. **Horizontal overflow**: 0px on both `documentElement` and `body` in every viewport and state (including across the whole mobile scroll). **App console errors / page errors / failed app requests**: 0 across all scenarios, local and live.

### 8.2 Pixel-diff gates (live run; local values differ by at most 0.5 percentage points)

PIL + numpy compare over full screenshots; ">10" is the share of pixels whose max RGB channel delta exceeds 10/255.

| Pair | Size | Mean abs delta | >10 pixels | >24 pixels | Gate |
|---|---|---:|---:|---:|---|
| `time-dawn-dusk` | 1440×900 | 28.492 | **90.31%** | 61.17% | ≥30% |
| `time-dawn-noon` | 1440×900 | 28.194 | **93.20%** | 66.29% | ≥30% |
| `time-dawn-mist` | 1440×900 | 35.608 | **96.93%** | 84.61% | ≥30% |
| `pointer-ripple` (quiet clocks, before vs after 6 pointer moves) | 1440×900 | 1.441 | **4.28%** | 2.15% | ≥1.5% |
| `ambient-motion` (quiet off, frames A→B) | 1440×900 | 6.307 | **19.80%** | 9.54% | ≥3% |
| `hover-delta` (plate 2 rest vs hover) | 1440×900 | 3.990 | **12.02%** | 7.52% | ≥0.4% |
| `press-delta` (hover vs mouse-down) | 1440×900 | 3.816 | **11.77%** | 7.19% | ≥0.12% |
| `dialog-open` (plates wall vs sheet open) | 1440×900 | 43.052 | **85.52%** | 53.25% | ≥20% |
| `dialog-close` (sheet open baseline vs after Escape) | 1440×900 | 0.630 | **0.48%** | 0.45% | ≤1% |
| `form-before-invalid` (form rest vs empty-submit errors) | 1440×900 | 13.267 | **15.03%** | 9.44% | ≥0.8% |
| `form-before-receipt` (form rest vs `GE-26-####` receipt) | 1440×900 | 15.869 | **19.57%** | 11.51% | ≥8% |
| `fallback-dawn-dusk` (`?no3d` Canvas 2D repaint) | 1440×900 | 26.195 | **92.59%** | 73.01% | ≥25% |
| `context-lost-restored` (Canvas fallback vs live restored) | 1440×900 | 31.786 | **89.93%** | 64.83% | ≥20% |
| `mobile-time-dawn-noon` | 390×844 | 34.547 | **94.63%** | 74.21% | ≥20% |
| `deliver-dawn-dusk` (delivery screenshots) | 1440×900 | 28.493 | **90.31%** | 61.17% | ≥30% |
| `deliver-mobile-dawn-noon` | 390×844 | 34.456 | **94.52%** | 74.04% | ≥20% |

**Gate totals**: 16/16 local, 16/16 live. Raw result files are archived under `verify/`: `verify-summary-local.json`, `verify-summary-live.json`, `pixel-diffs-local.json`, `pixel-diffs-live.json`, `deploy.json`. Scratch shots/results live in `/workspace/giverny-verify/`.

### 8.3 Delivery screenshots

All four were captured from the live `csb.app` site with the CodeSandbox host badge hidden and ambient pond motion held on a single frame (`setQuiet(true)` test hook) so captures are deterministic. The shipped site animates by default.

- `downloads/giverny-echo-live.png` — 1440×900, Noon
- `downloads/giverny-echo-dusk.png` — 1440×900, Dusk
- `downloads/giverny-echo-sheet.png` — 1440×900, Rose, Returning dialog sheet (3 / 6)
- `downloads/giverny-echo-mobile.png` — 390×844 exact pixels, portrait Dusk

---

## 9. Honest caveats & notes

- The exhibition is **fictional**. The `.example` email is intentionally non-deliverable; pressing "Open email draft" only opens the visitor's mail client — no server, database, confirmation email or booking is performed. The `GE-26-####` reference is generated client-side from the current timestamp + field lengths and is not persisted beyond the page.
- Clipboard copy requires a secure context and clipboard permission; a textarea + `execCommand('copy')` fallback is included. In headless verification the clipboard read matched `curatorial@givernyecho.example`; if a browser denies clipboard reads, the test records the confirmation-label check and notes `unavailable`.
- Headless verification runs on software SwiftShader, so frame rate is not representative of a real GPU. Screenshot stability required waiting for dialog animations, scroll-to-receipt, reveal transitions and hover/press transitions to settle rather than using short fixed sleeps. During verification the software GL context occasionally reset in the landscape run on local (one retry); the final recorded local and live runs all completed with `ctxLost: 0`.
- The context-loss test uses the `WEBGL_lose_context` extension (`window.__GE_STAGE__.loseContext()` / `.restoreContext()`). Both calls target the same extension instance so restoration works in Chromium; a browser that does not expose the extension would leave the Canvas 2D fallback in place rather than restoring the live scene.
- `window.__GE_STAGE__` is a small, harmless inspection hook exposed for automated verification (state, time switch, quiet mode, ripple injection, context loss/restore). `.pond-fallback` and the Canvas 2D painter are real product fallbacks, not test-only stubs.
- Page titles and copy never claim real Monet works or a real museum. "Monet 100" is referenced only as the December 2026 Awwwards inspiration for the concept; no source text, names, artwork, images, fonts or code were copied from that site.
- Date input placeholder formatting follows the visitor's browser locale (e.g. `dd/mm/yyyy` in `en-GB`, `mm/dd/yyyy` in `en-US`); displayed receipt dates are formatted explicitly with `Intl.DateTimeFormat('en-GB', …)`.
- If the site is visited after 7 March 2027, the practical info still names the 2026–27 centennial season, while the form deliberately falls back to a rolling 120-day window so the template does not become unusable.
- Self-hosted fonts were fetched at build time from Google Fonts (OFL 1.1) and embedded into `src/fonts.css`; running `scripts/fetch-fonts.py` needs network access only at build/font-refresh time.

---

## 10. Project structure

```
templates/giverny-echo-monet-react/
├─ index.html
├─ package.json                 React 18.3.1 · Vite 5.4.21 · Three 0.170.0 · lucide-react 0.468
├─ vite.config.js               base './', single CSS chunk
├─ sandbox.config.json          {"template":"static"} for the Define API deploy
├─ README.md                    this file
├─ scripts/fetch-fonts.py       downloads OFL latin subsets → src/fonts.css data URIs
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx                   time state, mode detection (?no3d / WebGL probe), accent CSS vars, reveal observer
│  ├─ fonts.css                 embedded Cormorant Garamond / Instrument Sans / IBM Plex Mono WOFF2
│  ├─ styles.css                full design system, layouts, hover/active/focus, dialog, reduced motion
│  ├─ data/content.js           brand, four hour palettes, chronicle chapters, six plates, visitor strings
│  ├─ lib/
│  │  ├─ pond.js                Three.js r170 pond: shaders, planar reflection, sky/bridge/bank/pads/blossoms/willows/pollen, tween, lifecycle
│  │  ├─ canvasTextures.js      runtime pad/petal/foliage/willow textures + petal ShapeGeometry
│  │  └─ art.js                 procedural impressionist Canvas 2D painter (plates, studies, fallback)
│  └─ components/
│     ├─ TopBar.jsx             wordmark + hour pill + Works
│     ├─ Hero.jsx               pond mount, fallback/context UI, scroll parallax, hint
│     ├─ PondFallback.jsx       ?no3d / WebGL-disabled / context-lost painted pond
│     ├─ Chronicle.jsx          Four Hours chapters, rail, active dot, lazy studies
│     ├─ LazyArt.jsx            IO + idle lazy artwork generation
│     ├─ Plates.jsx             salon wall, tilt/glare hover, press, dialog state
│     ├─ PlateDialog.jsx        native <dialog> sheet, prev/next, arrow keys, backdrop click
│     ├─ Visit.jsx              visiting info + validated request form + receipt + copy email
│     └─ Footer.jsx             disclaimer, visit summary, back to top
├─ verify/
│  ├─ deploy.mjs                flatten dist/ → Create Sandbox Define API
│  ├─ scenarios.mjs             11 Playwright scenarios (138 checks, diff pairs)
│  ├─ diff.py                   PIL/numpy pixel-diff gate
│  ├─ merge_results.py          merges scenario JSON → verify-summary-*.json
│  ├─ run.sh / go.sh            local dist server + live-base runners
│  ├─ deploy.json               sandbox kkgxk6
│  ├─ verify-summary-local.json / verify-summary-live.json
│  └─ pixel-diffs-local.json / pixel-diffs-live.json
└─ dist/                        production build (index.html + one JS + one CSS)
```

---

## 11. Run, build and verify

```bash
export PATH="/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH"
cd /workspace/templates/giverny-echo-monet-react
npm install
npm run dev          # local dev server
npm run build        # → dist/
```

Deploy (create-only; issues a fresh sandbox id):

```bash
cd verify && node deploy.mjs
# → writes /workspace/giverny-verify/deploy.json and verify/deploy.json
```

Verification (from `/workspace/giverny-verify/`, where Playwright is linked):

```bash
# local static dist
./go.sh local hero local
./go.sh local chronicle local
./go.sh local plates local
./go.sh local visit local
./go.sh local mobile local
./go.sh local landscape local
./go.sh local reduced local
./go.sh local fallback local
./go.sh local fallback-webgl local
./go.sh local context local
./go.sh local deliver local

# live sandbox
export BASE=https://kkgxk6.csb.app
./go.sh live hero live
# …repeat for every scenario; note deliver/capture must run against the final sandbox

python3 merge_results.py --env local
python3 merge_results.py --env live
python3 diff.py --env local
python3 diff.py --env live
```

`run.sh` copies the requested script into `/workspace/giverny-verify/` before running so `import 'playwright'` resolves from the scratch folder’s `node_modules` symlink. `go.sh` retries transient software-GL resets. Results land in `/workspace/giverny-verify/results/` and shots in `/workspace/giverny-verify/shots/`.

---

## 12. Provenance & credits

- **Concept inspiration**: the public exhibition experience *Monet 100* (December 2026 Awwwards SOTD) — only the broad idea of walking a centennial pond exhibition by hour and room. No names, copy, assets, artwork, layout replicas or code were taken from it.
- **Copy, brand, titles, visitor info**: all original, written for this template. Giverny Echo is a fictional exhibition and is labelled as such.
- **Artworks**: six plates and four chronicle studies are generated at runtime by `src/lib/art.js` using deterministic seeds; the same engine produces the fallback pond painting. No images are downloaded or bundled.
- **3D scene**: all geometry, textures and GLSL are authored in this template; Three.js r170 (MIT) is the only 3D dependency.
- **Fonts**: Cormorant Garamond (Christian Thalmann), Instrument Sans (Rodrigo Fuenzalida, Jordan Egstad) and IBM Plex Mono (IBM) — all SIL Open Font License 1.1, embedded as subset data URIs.
- **Icons**: Lucide (`lucide-react` 0.468, ISC) — X, arrow-left/right, maximize-2, mail, copy, check.
- **Stack**: React 18.3.1, Vite 5.4.21, Three.js 0.170.0, lucide-react 0.468.
