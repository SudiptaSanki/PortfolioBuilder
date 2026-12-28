# Alba & Yarn — 3D Wool Ball on Snow Dunes (Knitwear Lookbook Template)

> **Template #156 — Alba & Yarn (`alba-yarn-dunes-react`).** A poetic, tactile knitwear brand storytelling & lookbook showcase: a wound ball of cardinal-red merino wool rolling across sculpted snow dunes, unspooling a red yarn ribbon behind it as you scroll. React 18 + Vite 5.4 + Three.js r170 + lucide-react. Zero AI slop, zero HUD clutter, 100% original branding and copy.

- **Live preview (csb.app):** https://z93yd5.csb.app/
- **CodeSandbox editor:** https://codesandbox.io/s/z93yd5
- **Source folder:** `templates/alba-yarn-dunes-react/`
- **Reference direction:** MotionSites "Knitwear" (tactile red wool-ball storytelling on snow dunes) — studied for choreography only; **every name, garment, price, address, line of copy, geometry, shader and SVG is original to this build.**

> **Fiction notice.** Alba & Yarn is a fictional Scottish/Nordic winter heritage knitwear house invented for this template. The mill, garments, prices, maker's notes, "ten-year mending" promise and `orders@albayarn.example` (reserved `.example` domain) are illustrative only. There is no real shop, no payment flow and no order is ever sent — the inquiry form composes a local confirmation, a `mailto:` draft and a copy-email button.

---

## 1. What this is (and why it exists)

A complete, single-page knitwear house site you can hand to a clothing brand, a textile studio, an ethical-fashion label, a knitwear designer, a Scottish/Nordic heritage brand or a fashion-school portfolio. It follows the "usable portfolio type" rule: the story is the hero, but a real visitor can browse four products, open a garment spec sheet, read how the yarn is made, and send an inquiry — all in plain vertical scroll with **no scroll-trap**.

The whole visual idea is one image: **a sculpted field of snow dunes under a cold blue sky, with one warm red wool ball resting on the crest, a red yarn ribbon trailing across the snow.** Scrolling rolls the ball along the dune ridge and lets the yarn unspool; moving the pointer tilts the winter sun; clicking the snow nudges the ball forward and it settles back.

---

## 2. Stack & commands

| Layer | Choice |
| --- | --- |
| UI | React 18.3 (`react`, `react-dom`) |
| Build | Vite 5.4 (`@vitejs/plugin-react`) — single CSS bundle, one JS bundle |
| 3D | Three.js r170 (`three`) — procedural WebGL, no external HDRIs/models/textures |
| Icons | `lucide-react` (single icon set, `currentColor`, 1.5–1.9px stroke) |
| Fonts | Fraunces (variable 300–700 normal + italic), Instrument Sans (variable 400–700 normal + italic), IBM Plex Mono 400/500 — **self-hosted WOFF2 inlined as data URIs in `src/fonts.css`** (zero Google Fonts / CDN requests) |
| Deploy | Static `dist/` (text-only) via CodeSandbox Define API → `*.csb.app` |

```bash
# Node 20.18.1 lives at /workspace/tools/node-v20.18.1-linux-x64/bin
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
cd templates/alba-yarn-dunes-react
npm run dev       # local dev
npm run build     # → dist/ (index.html + assets/style-*.css + assets/index-*.js)
npm run preview   # serve the production build
```

No `public/` folder, no image files, no binary assets. The entire site — fonts, 3D scene, knit-stitch SVG swatches, twist diagram, favicon — is code.

---

## 3. The page (vertical scroll, top to bottom)

1. **Hero — the snow-dune stage (pinned, 230svh runway).**
   A 100svh sticky stage inside a 230svh section. Quiet chrome only: wordmark (left) + four plain text links (right, ≥860px) or one menu trigger (<860px). Copy is exactly: **Alba & Yarn** (Fraunces, red italic ampersand) / *"Heavy merino spun for still winter mornings."* / **See winter line** (anchor link with an arrow-down icon). Zero buttons over the scene, zero badges, zero telemetry, zero coordinates, zero KPI strips.
   - **Scroll** (any normal wheel / touch / scrollbar movement) advances progress 0→1: the wool ball rolls left and forward along the dune crest (rolling without slipping: angle = distance ÷ radius about `up × tangent`), the camera dollies and swings left, the trailing yarn unspools in real time, and the hero copy fades out after 52% progress.
   - **Pointer** shifts the low winter sun (directional light + glow sprite) and nudges camera parallax.
   - **Click / tap the snow** rolls the ball forward by a small impulse that eases back to the scroll position.
   - At 100% the stage pauses (IntersectionObserver) and normal scroll continues straight into the Winter Line — **no scroll trap**.
2. **The Winter Line (`#line`).**
   Heading *"Four pieces for the cold half of the year."* + lede. Four garment cards, each a large tactile **SVG knit-stitch swatch** rendered procedurally in its lead colourway:
   - **Cairn Fisherman Knit** — £285 — six-strand cable panel on stocking stitch, Cardinal Merino Red (`#C42B2B`)
   - **Skerry Ribbed Scarf** — £120 — 2×2 rib, Deep Slate Pine (`#27343D`)
   - **Drift Cardigan** — £340 — moss stitch, Frost Blue (`#8CA2B8`)
   - **Barrow Beanie** — £68 — waffle stitch, Slate (`#5F6A76`)

   Each card shows name, stitch note, three colourway dots and the price (tabular-nums). Hover (hover-capable pointers only): swatch scales to 1.045, name turns Cardinal red, a round "+" badge appears. **Click any card** → native modal `<dialog>` **garment sheet** with the swatch, description, live colourway chips (swapping the SVG swatch), 8 specs (Fibre, Yarn, Weight, Gauge, Sizes, Fit, Care, Made), a maker's note, **Reserve this piece** (closes the sheet, scrolls to the inquiry, prefills piece/size/colourway and focuses the name field) and **Back to the line**. Esc, the close button and a backdrop press all close it; Tab is trapped inside.
3. **Spinning & Fiber (`#spinning`, Deep Slate Pine dark chapter).**
   *"Spun slow, at low tension."* — wool origin (New Zealand / Tasmania tablelands), twist tension (5 twists per inch, air in the yarn), hand finishing, a four-fact list (Yarn / Twist / Mill / Mending), the **ten-year mending guarantee** card, and an original inline SVG **twist diagram** (two singles twisted, magnified twist bracket, two-ply cross-section) that sticks alongside the copy on desktop.
4. **Lookbook Notes (`#lookbook`, glacial `#E3E9EF`).**
   *"Notes from a winter of wearing."* — three seasonal notes (*On the ridge*, *Frost morning in town*, *Thaw, end of the day*), each with a three-colour pairing strip, what is worn, and an alpine climate-fit line (e.g. *Works to about −8 °C moving, −2 °C standing still.*).
5. **Order / Stockist Inquiry (`#inquire`).**
   Inline validated form: Name, Email, Piece (4 garments or "Not sure yet"), Size (dependent on piece), Colourway (dependent on piece), optional Note. Errors appear inline (absolutely positioned, so no layout shift), `aria-invalid` + `role="alert"` + focus moves to the first invalid field. A valid submit returns a confirmation panel: *"Inquiry noted, {first name}."*, reference **`AY-26-####`** (mono, tabular-nums), a Cairn/M/Frost-style summary, an **Open email draft** `mailto:` link with subject + body prefilled, a one-tap **Copy email** button (`orders@albayarn.example` → "Copied"), and **Start another inquiry**.
6. **Footer.** Deep Slate Pine: wordmark, one line, section links, email, small print.

---

## 4. Three.js hero stage anatomy (`src/lib/duneStage.js`)

Everything is procedural and deterministic (seeded PRNG); no network assets.

| Piece | How it is built |
| --- | --- |
| **Sky** | Inverted sphere (r=300) with a 3-stop vertical gradient shader: zenith `#8FA8C4` → mid `#C2D1E0` → horizon `#EDF2F7`. Matches the scene fog (`#E6EDF4`, 20→86) so distant dunes dissolve into the horizon. |
| **Lights** | Hemisphere (`#D6E4F5`/`#8FA2BC`, 1.05) + warm directional sun (`#FFF1DF`, 2.55) with 1536² PCF-soft shadows + cool fill (`#B9CDE6`, 0.45) + additive sun-glow sprite. `ACESFilmicToneMapping`, exposure 1.0. |
| **Terrain** | 150×110 plane, 190×140 segments (≈26.8k verts). Height = smooth rolling sines + a Gaussian **ridge that follows the ball's path** + a 5-unit **background dune rise** behind the crest. Vertex colours blend trough `#AABDD6` → mid `#D8E3EE` → crest `#F5F8FB` for cold blue-violet shadow troughs and sunlit ridges. A 64px noise canvas upscaled to 256px drives `bumpMap` at 0.46 for matte snow grain. 420 twinkling sparkle points (custom Points shader, per-point phase). |
| **Wool ball** | Group at the path point (radius 0.95, center = terrain + 0.94·R). Core sphere (`#B02727`, roughness 0.95) wrapped in **44 `TubeGeometry` strands** laid on Fibonacci-distributed great/partial circles with radial wobble (radius 0.042, alternating five reds `#D23838 … #BC2828`). A fresnel fuzz shell (radius 1.035R) adds a velvety rim. All strands cast shadows. |
| **Trailing yarn** | Rebuilt on demand when the ball moves >0.0012 along the path: 121-point CatmullRom → `TubeGeometry` (150 tubular × 6 radial, radius 0.055). It runs from the anchor on the crest, falls down the **camera-facing slope** (bias `−0.8`), snakes with two sine harmonics whose lateral slope is kept below the forward slope (never doubles back), drapes on the terrain height at every sample, and lifts into the ball's lower quadrant at the tip. |
| **Rolling** | `dθ = ds / R` about `normalize(up × tangent)`, applied as a premultiplied quaternion each frame, so scrubbing forward/backwards rolls correctly. |
| **Camera** | FOV 34. Position and target are computed **from the ball's projected screen fraction** (`xFrac` 0.63 desktop → 0.56 narrow; `yFrac` 0.60 → 0.66) so the ball stays framed at 1440×900, 390×844 (`ds = 1 + narrow·1.05`) and 844×390. Camera height always rides `terrainHeight + 2.6…2.95`. |
| **State & API** | `window.__albaStage.getState()` → `{ mode, progress, base, nudge, beta, cam, look, ball, sun, spin, yarnBeta, frames, nudges, active, aspect, pointer }`. Also `setProgress(p)`, `nudge()`, `sample()` (renders one frame and reads three pixels back — used by the harness), `dispose()`. |
| **Reduced motion** | `prefers-reduced-motion: reduce` → **no animation loop**: one composed static frame is painted (ball at progress 0.3, yarn trailing), pointer/scroll/click are ignored, `data-stage="static"`, frames stay at 1. |
| **No WebGL** | If context creation fails, `data-stage="fallback"` and an inline SVG snow scene (gradient sky, three dune paths, red ball with yarn swirls, trailing yarn) takes over. |
| **Performance** | DPR capped (1.75 desktop, 1.5 <700px), rAF loop pauses when the hero is off screen or the tab is hidden, yarn geometry rebuilt only while moving, smoothed with **wall-clock deltas** so slow software renderers still settle in real time, `dt` capped at 0.25s. |

---

## 5. Design system

**Palette — Alpine Snow + Vermilion Wool (60-30-10).**

| Token | Hex | Role |
| --- | --- | --- |
| `--snow` | `#EDF1F5` | 60% page surface (Alpine Snow) |
| `--snow-bright` | `#F8FAFC` | cards, dialog, form panel |
| `--glacial-soft` | `#E3E9EF` | Lookbook section surface |
| `--glacial` | `#C7D3DF` | 30% secondary — swatch placeholders, hairlines |
| `--pine` | `#1A2229` | Deep Slate Pine — Spinning section, footer, hero title |
| `--ink` | `#181C20` | Charcoal Ink — body headings on light |
| `--slate` | `#5F6A76` | Muted Slate — secondary copy |
| `--red` | `#C42B2B` | **10% Cardinal Merino Red** — ampersand, CTA button, active nav, focus ring, yarn, ball |

No warm cream, no pure black, no generic pastel. Red is spent only on the wool, the ampersand, the primary buttons, active states and the confirmation check.

**Typography.** Display: **Fraunces** (soft, tactile variable serif; `opsz 144 / SOFT 80` on the hero, `opsz 96 / SOFT 40` on section titles; the ampersand is italic red — the one memorable typographic flourish). UI/body: **Instrument Sans**. Numeric/reference/spec roles: **IBM Plex Mono** + `font-variant-numeric: tabular-nums` (prices, reference, twist diagram labels, fact values, climate temperatures, footer).

**Radii (concentric).** `--radius-xl: 24` (dialog, form panel) → `--radius-lg: 18` (swatch, mend card) → `--radius-md: 12` (inputs) → `--radius-sm: 8` → pill buttons/chips. Nested surfaces: swatch 18 inside dialog 24 with 18–34px padding; chips 999 inside panel 24; buttons 48px tall pill.

**Motion.** One orchestrated moment (the hero roll + unspool, eased with `1 − e^(−6.5·dt)`), everything else quiet: 0.7s reveal (opacity/translate only), 0.9s swatch hover scale, 0.3s dialog/menu ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), 0.15s exits. Zero `ease-in`, zero `scale(0)`. Every hover rule lives inside `@media (hover: hover)`.

---

## 6. Anti-slop & craft compliance

- **Radical restraint above the fold:** wordmark + 4 plain links; 1 headline + 1 sentence + 1 quiet text link; **0 floating panels, 0 buttons over the 3D scene, 0 telemetry, 0 coordinates, 0 KPI strips, 0 ALL-CAPS eyebrows, 0 `01/02/03`, 0 middle-dot chains, 0 `→`/`↗` arrow spam.** (The harness scans `innerText` for `· → ↗ ↖ // FIG. AZ MODE` and for ALL-CAPS text nodes; all zero.)
- **`ui-skills-craft-rules.md`:** concentric radii; 2px optical icon padding on ghost buttons; hover-only styles inside `@media (hover: hover)`; `-webkit-tap-highlight-color: transparent`; `overscroll-behavior: contain` on both `<dialog>` sheets; single icon set (`lucide-react`, `currentColor`, 1.5–1.9px stroke); `aspect-ratio: 4 / 5` on swatches (zero CLS); `text-wrap: balance` on headings / `pretty` on body; `tabular-nums` on all numbers; every visible control ≥44×44px on touch profiles; `prefers-reduced-motion` static frame + CSS fallback; monochrome `inset 0 0 0 1px oklch(0 0 0 / .1)` ring on swatches; instant `:focus-visible` ring.
- **Zero-CLS:** error messages are absolutely positioned in the field gutter; dialog locks the page with `scrollbar-gutter: stable`; reveal animations use opacity/translate only; measured CLS = **0.00022** (desktop/reduced) and **0** (touch).
- **Original copy, humanized:** short declarative mill prose (Hawick, River Teviot, 2/28 Nm, 5 twists per inch, staple length, corozo-nut buttons), no marketing superlatives, no "nestled in the heart of…".
- **Accessibility:** skip link; one `<h1>`; labelled sections; canvas described via `role="img"` + aria-label; dialog `aria-labelledby`, focus trap, Escape, backdrop, focus restore; form labels + `aria-invalid` + `aria-describedby` + `role="alert"`; `aria-current` scroll-spy; menu `aria-haspopup="dialog"`; contrast ≥4.5:1 for text on its surface.

---

## 7. Verification

Harness: `/workspace/alba-verify/verify.mjs` (Playwright Chromium, SwiftShader WebGL).
Local server: `http://127.0.0.1:4511/` (serves `dist/`).
Run: `CFG_FILTER=desktop MERGE=0 ./run.sh verify.mjs` … (profiles: `desktop`, `mobile`, `landscape`, `reduced`).
Live: `URL=https://z93yd5.csb.app/ TAG=live CFG_FILTER=desktop MERGE=0 ./run.sh verify.mjs`.

| Profile | Viewport | Result (local) | Result (live csb.app) |
| --- | --- | --- | --- |
| `desktop` | 1440×900 | **83 / 83** | **83 / 83** |
| `mobile` | 390×844 touch, DPR 2 | **80 / 80** | **80 / 80** |
| `landscape` | 844×390 touch, DPR 2 | **69 / 69** | **69 / 69** |
| `reduced` | 1440×900, `prefers-reduced-motion: reduce` | **56 / 56** | **56 / 56** |
| **Total** | | **288 / 288** | **288 / 288** |

Reports: `/workspace/alba-verify/verify-local.json`, `/workspace/alba-verify/verify-live.json`.

What the harness asserts, per profile: page title/lang/meta; 3 self-hosted fonts loaded; zero third-party assets (live filters CodeSandbox host chrome); one `<h1>`; hero copy exact; zero hero buttons/HUD; sticky pin + runway ratio; WebGL live (not fallback) + sampled sky/snow pixels are drawn (or the **reduced** single static frame + pixels); 0 console errors, 0 page errors, 0 failed requests, 0 4xx/5xx (host noise filtered on live); 0px horizontal overflow at load and after full scroll; **CLS on load and after a full scroll < 0.02** (measured 0.00022 / 0.00022 desktop & reduced, 0 / 0 touch); real wheel scrolling in steps; scroll progress drives progress ≈ 0.62, ball moves >2 units and spins, camera + target move, yarn unspools, copy fades at the end, zoom-in at 100%; click nudge increments and settles back; pointer parallax moves the sun; stage loop pauses when the hero is off screen; scroll-spy + frosted header; 4 cards with ≥20-node SVG swatches, 4 / 5 aspect, 4 distinct lead colours; Hover-Delta (swatch scale 1→1.045, name → red, "+" badge, nav colour change); all 4 garment sheets (title, 8 facts, 3 chips, swatch, contained scroll, focus trap, Escape, backdrop close); colourway chip live-swaps the swatch; Reserve → prefilled Cairn-style inquiry + focus; form validation (empty → 3 errors, bad email, missing size), valid submit → `AY-26-####`, summary, `mailto:` draft contents, Copy email → clipboard `orders@albayarn.example` + "Copied", reset; mobile menu sheet (open, 4 links, fit, ≥44px, Escape, link jump + scroll-spy); touch targets ≥44×44; anti-slop text scan; CSSOM audit (hover-in-media, no ease-in, no scale(0), aspect-ratio, inset ring, text-wrap, tabular-nums, tap highlight, focus-visible, reduced-motion rules, overscroll contain, fixed header); full-scroll reveals all visible; footer reachable.

**Screenshots (captured from the live csb.app URL):**
- `downloads/alba-yarn-live.png` — desktop 1440×900 hero (wool ball at rest with trailing yarn)
- `downloads/alba-yarn-line.png` — Winter Line section on desktop (four SVG knit swatches)
- `downloads/alba-yarn-mobile.png` — 390×844 mobile hero
- Extra records in `/workspace/alba-verify/shots/`: `live-unspool.png` (hero mid-scroll, yarn unspooling), `live-sheet.png` (garment dialog), `reduced-hero.png`, `land-*.png`, `mob*-*.png`.

**Known host notes (not app issues):** csb.app serves a first-visit "Yes, proceed to preview" gate, injects a codesandbox.io watermark/banner script and probes its own document URL (a 400). The harness filters those; live screenshots were taken with `codesandbox.io` requests blocked so only the app is visible.

---

## 8. File map

```
templates/alba-yarn-dunes-react/
├─ index.html                 meta, OG, inline SVG favicon (red wool ball)
├─ package.json / vite.config.js / sandbox.config.json
├─ README.md                  this file
└─ src/
   ├─ main.jsx                entry; imports fonts.css + 5 style sheets
   ├─ App.jsx                 state: header, scroll-spy, reveal sweep, dialog, inquiry preset
   ├─ fonts.css               generated data-URI WOFF2 faces (alba-work/build_fonts.py)
   ├─ data/site.js            BRAND, NAV, GARMENTS (4), SPINNING, LOOKBOOK (3), INQUIRY
   ├─ hooks/useReducedMotion.js, useFocusTrap.js
   ├─ lib/duneStage.js        the Three.js snow-dune stage (terrain, ball, yarn, camera, sun)
   ├─ components/
   │  ├─ SiteHeader.jsx       fixed header + mobile <dialog class="menu"> sheet
   │  ├─ HeroStage.jsx        pinned hero, scroll→progress, copy fade, SVG fallback
   │  ├─ KnitSwatch.jsx       procedural SVG stitches: cable, rib, moss, waffle
   │  ├─ WinterLine.jsx       4 garment cards
   │  ├─ GarmentDialog.jsx    native <dialog> sheet + colourway chips + Reserve
   │  ├─ TwistDiagram.jsx     inline SVG yarn twist + ply cross-section
   │  ├─ SpinningFiber.jsx    dark chapter + mending card
   │  ├─ LookbookNotes.jsx    3 notes with palette strips + climate fit
   │  ├─ Inquiry.jsx          validated form → AY-26-#### confirmation + mailto + Copy email
   │  └─ SiteFooter.jsx
   └─ styles/ tokens.css, base.css, hero.css, sections.css, dialogs.css
```

Build output: `dist/index.html` (1.6 kB) + `dist/assets/style-*.css` (~347 kB incl. inline fonts) + `dist/assets/index-*.js` (~692 kB — three.js + React + lucide + all art).

Helper workspaces (not shipped): `/workspace/alba-work/` (font builder, terrain probes), `/workspace/alba-verify/` (harness, deploy script, screenshots, JSON reports).

---

## 9. Remix guide

1. **Rebrand.** `src/data/site.js` → `BRAND` (name, email, place, tagline). Update `index.html` title/description/OG and the favicon. Search for "Alba" across `HeroStage.jsx` (hero title/lede/aria-label), `SiteHeader.jsx`, `SiteFooter.jsx`, `Inquiry.jsx` (reference prefix `AY-26-` in `makeReference()` and `validateInquiry`).
2. **Recolour.** `src/styles/tokens.css` — swap `--snow`, `--glacial`, `--pine`, `--ink`, `--slate`, `--red`. The 3D scene palette lives in `duneStage.js`: sky uniforms (`uTop/uMid/uHorizon`), `FOG`, `cHemisphere`, `sun`, terrain vertex colours (`#AABDD6 / #D8E3EE / #F5F8FB`), ball core/strand colours, `yarnMat`. Keep the accent warm against cold snow so the ball stays legible.
3. **Change the garments.** Edit `GARMENTS` (id, name, kind, price, stitch ∈ `cable|rib|moss|waffle`, colourways with `base/hi/lo/chip`, description, fiber, yarn, weight, gauge, sizes, sizeNote, care, made, makerNote). The cards, dialog, swatches, inquiry selects, Reserve prefill and confirmation all read from this array. Adding a fifth garment just works (grid is 4-up, wraps at ≤1080px to 2-up).
4. **Retune the stage.** In `duneStage.js`: `PA`/`PB` are the yarn anchor/end points on the XZ plane; `BETA0` is the resting ball position (fraction of the path; the rest is trailing yarn); `terrainHeight()` holds the ridge and background dune; `computeCamera()` holds framing fractions; `buildYarn()` holds meander amplitude/frequency; `SUN_BASE` the sun direction. Everything is plain math — no assets.
5. **Deploy.** `npm run build`, then POST the `dist/` text files (plus `sandbox.config.json` `{"template":"static"}`) to `https://codesandbox.io/api/v1/sandboxes/define?json=1` — see `/workspace/alba-verify/deploy.py`. The build is text-only so the Define API hosts it as-is.

---

## 10. Search keywords & typo aliases (for marketplace / site search)

**Primary:** knitwear, knitwear template, knitwear website, knitwear portfolio, knitwear lookbook, wool ball, wool ball 3D, red wool ball, yarn ball, ball of wool, snow dunes, snow dune, sculpted snow, merino, heavy merino, winter sweater, winter knitwear, winter lookbook, fashion lookbook template, clothing brand template, apparel brand website, Scottish knitwear, Nordic knitwear, heritage knitwear, merino wool, lambswool-style knit, fisherman knit, aran jumper, cable knit, ribbed scarf, cardigan, beanie, pullover, winter hat, Hawick, Scottish Borders, Three.js hero, Three.js scroll, WebGL hero, 3D scroll storytelling, procedural 3D, unspooling yarn, rolling ball scroll, tactile 3D website, React Vite Three.js template, csb.app template, Alba & Yarn, Alba Yarn, alba-yarn, albayarn, alba yarn dunes, alba-yarn-dunes-react, AY-26.

**Reference / inspiration:** MotionSites Knitwear, motionsites knitwear, motion sites knitwear direction, red wool ball on snow, knitwear storytelling, tactile knitwear site, cosy winter brand site, knitted texture website, knit stitch SVG, knit pattern generator, cable stitch SVG, moss stitch, waffle stitch, 2x2 rib.

**Typo & variant aliases:** knitwear→ knitwear/knit wear/knitware/knitwere/nitwear/knittwear/knitzwear/kintwear/niwear/knitwears/knitwearr; knitwear portfolio → knitwear portfolo/portfolyo/portfolie/portofolio; lookbook → look book/lokbook/lookbok/lukbook; wool → wol/woll/wool ball/woll ball/woolball/wool-bal/woolball3d; yarn → yran/yarm/yarn ball/yan ball/yar ball; merino → merinow/merinoo/merinowool/merino wool/marino (common misspelling)/ marine-o/merino jumper; snow dunes → snowdunes/snow duns/snowduns/snow dunes 3d/snowdune; sweater → sweter/sweather/sweeter/sweatr/winter sweter; cardigan → cardigen/cardagain/cardagan; beanie → beenie/beany/beeney; scarf → scaf/scarf ribbed/ribbed scaf; jumpers → jumpers/jumpres/jumper; pullover → pullover/pull over/pulover; knit → nit/knitt/knitwear 3d; brand → brannd/brnad; portfolio → portfolo/portfolioo/portofolio; template → tempalte/templet/templete/templat; threejs → three js/three-js/3js/3.js; scroll → scrol/skroll; hero → hearo/herosection; winter → wintr/winterr/wintr; scottish → scotish/scottisch/scotish knitwear; nordic → nordick/nordik/nordic knit.

**Use-case phrases:** "knitwear brand website template", "sweater shop landing page 3D", "winter clothing brand lookbook", "wool brand storytelling site", "textile studio portfolio template", "ethical fashion brand template", "fisherman jumper brand site", "scarf and beanie shop template", "3D product storytelling hero", "scroll-driven 3D landing page", "red yarn hero", "snow scene 3D hero React", "quiet luxury knitwear website", "small-batch wool label site", "mending guarantee brand page".

---

*Built as Template #156 for the December 2026 template wave. Live: https://z93yd5.csb.app/ · Editor: https://codesandbox.io/s/z93yd5*
