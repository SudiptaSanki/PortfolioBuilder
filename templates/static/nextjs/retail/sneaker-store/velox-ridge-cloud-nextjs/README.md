# Velox Ridge — VR-01 Summit Kinetic Particle-Point-Cloud Trail Shoe (Next.js 15 + Three.js r170)

**Template #152 — Velox Ridge.** A high-energy product showcase for a fictional alpine trail-running brand launching the **VR-01 Summit** runner. The hero is a real procedural Three.js point cloud of **11,822 circular-shader particles** that forms a sculptural trail shoe — outsole lugs, rockered midsole, heel counter, collar opening, crossed laces and a forked carbon plate — and **morphs on scroll** (or from three quiet view selectors) between **Assembled shoe → Exploded layers → Terrain topographic relief**. Pointer vortex parts nearby particles, the anatomy list lights up one layer at a time, three colorways re-tint a second live cloud, runner field notes carry procedural contour glyphs, and a validated reservation form returns a `VR-26-####` code with a `mailto:` draft and one-tap Copy email.

Direction studied: the **MotionSites "Trail Shoe"** template (a monochrome dithered trail shoe that breaks apart as you scroll), rebuilt from scratch with 100% original brand, geometry, copy, palette and code. Nothing from the reference is reused: not its name, copy, shader or assets.

- **Live (csb.app):** https://99j93z.csb.app/
- **Editor (CodeSandbox):** https://codesandbox.io/s/99j93z
- **Source:** `templates/velox-ridge-cloud-nextjs/`
- **Sandbox id:** `99j93z`

---

## 1. Quick facts

| Field | Value |
| --- | --- |
| Template number | #152 (Velox Ridge) |
| Kind | Product showcase / single-page site (one connected vertical scroll) |
| Brand fiction | Velox Ridge — alpine technical trail-running footwear, Boulder, Colorado |
| Product | VR-01 Summit, $185 USD, first run of 600 pairs |
| Stack | Next.js 15.5.31 App Router (`output: 'export'`), React 19.1.1, Three.js 0.170.0, lucide-react 0.469.0 |
| 3D | One `THREE.Points` with a custom GLSL `ShaderMaterial` in the hero stage + a shared-geometry preview cloud in the colorway section |
| Particles | **11,822** — upper 5,892 · foam 2,578 · plate 1,040 · outsole 2,312 |
| Terrain | 24 contour levels of **marching squares** on a 180×112 grid over a two-summit alpine ridge field |
| Fonts | Self-hosted WOFF2 data URIs: **Archivo** variable (wght 100–900, wdth 62–125%) + **Geist Mono** (400–600). Zero CDN requests at runtime |
| Text runtime deps | None (no npm runtime fetch, no Google Fonts, no images) |
| Static output | `out/` — 21 files, ~1.7 MB on disk, ~1.63 MB JSON for the Define API |
| Palette | Deep Basalt `#0E1114` · Mist Slate `#1C2229` · Crisp Frost `#F3F6F8` · Granite Muted `#8C96A3` · Signal Moss-Volt `#B7F34D` |
| Colorway cloud tints | Moss (volt `#B7F34D`) · Glacier (cyan `#6FD3FF`) · Cinder (ember `#FF7A45`) |
| Sections | Hero stage (Assembled / Anatomy / Terrain) → Colorways & editions → Field notes → Reserve & sizing → Footer |
| Verification | **113 checks passed, 0 failed** (desktop interactions 46 · profiles 55 · mobile interactions 12) (local) · **113 checks passed, 0 failed** (desktop 46 · profiles 55 · mobile 12; one earlier live profile run hit a transient CodeSandbox host-overlay wheel flake and passed 55/55 on rerun) (live `csb.app`) |

---

## 2. What makes this template distinctive

1. **A real procedural shoe, not a sprite.** `app/lib/shoeData.js` builds the VR-01 from lifted profile curves (ground line with toe-spring rocker, foam stack, upper height, plan-width) and samples parametric surfaces: an upper shell with a real cut-out collar opening, padded collar rim, crossed laces with eyelets and a lace lock, heel pull loop, U-shaped heel clip seam, three lateral speed chevrons, a rubber toe bumper, a dual-density midsole wall with sculpted edge lines, a forked carbon plate (inlaid side stripe when assembled → full forked sheet when exploded) and 17 rows × 3 columns of outsole lug blocks plus a base sheet — **all in one particle index space**.
2. **Three states, one cloud, GPU-morphed.** Assembled (state A), exploded layers (state B) and topographic terrain (state C) live in three vertex attributes; the shader blends them per particle with a seeded stagger so particles trail into place instead of moving in lockstep.
3. **Scroll and click drive the same morph — with zero scroll-trap.** The hero is a 390 svh wrapper (360 svh on phones) with a 100 svh sticky stage inside; normal wheel/touch scrolling always passes straight through to the sections below. Three whisper-quiet text selectors — *Assembled · Exploded · Terrain* (no pill wall, no dashboard) — scroll the stage to the matching phase; under `prefers-reduced-motion` they switch states directly without scrolling.
4. **Topographic terrain from marching squares.** The third state is not noise: it is 24 evenly re-sampled contour lines of a seeded ridge field (main summit, second summit, col, spurs, two hollows, `pow(h, 1.22)` peaks), lifted by elevation into a real contour-relief model and colour-graded from slate through frost to signal volt on the summits.
5. **Anatomy you can poke.** Hovering, focusing or tapping any of the four layer rows dims the other layers to 36% alpha and lights the chosen layer up at 1.42× point size — in the live exploded cloud, not in an illustration.
6. **A second live cloud for the colorways.** The colorway panel is its own `THREE.Points` sharing the same geometry: switching Moss → Glacier → Cinder swaps four shader colour uniforms (base, foam, accent, outsole), retints the cloud and updates the spec card; "Details" opens a native `<dialog>` sheet.
7. **Reserve flow with receipts.** Inline validated size grid (EU 40–47 with US conversions, EU 47 shown as sold out and disabled), Standard/Wide fit radios, name + email validation, then a confirmation with code `VR-26-####`, a prefilled `mailto:` draft and a one-tap Copy email (Clipboard API with an `execCommand` fallback).

---

## 3. The particle point-cloud stage

### 3.1 Geometry construction (`app/lib/shoeData.js`)

Pure math, no Three.js, no DOM — deterministic (seeded mulberry32) and unit-previewable in Node. Shoe space: `x` heel(−1.7) → toe(+1.7), `y` up, `z` across; 1 world unit ≈ 88 mm.

| Piece | How it is built | Points |
| --- | --- | --- |
| Upper shell | parametric wrap `(t, a)`: `y = midTop(t) + upperH(t)·sin(a)^0.82`, `z = w(t)·sign(cos a)·|cos a|^0.86`, with an oval **collar opening** cut out (`t ∈ [0.195, 0.425]`, half-width 0.31) | 2,800 |
| Silhouette + seams | crest line (`a = π/2`, the side-view top silhouette), upper/foam seam lines, heel-clip U-seam, toe-bumper edge, midfoot seam | ~1,000 |
| Collar rim + inner sock | 400-point padded tube round the ankle opening + dim interior sock hints | 500 |
| Laces | 6 crossed rows × 2 strands × 26 points, 12 eyelet rings, lace lock | ~470 |
| Heel pull loop, chevrons, toe bumper | arc loop at the heel, 3 volt chevrons on the lateral quarter, rubber toe-cap band | ~450 |
| Dual-density foam | both side walls (`z = 1.07·w(t)·(0.8 + 0.2·round(f))`), top/bottom/sculpt edge lines, top surface, end caps | 2,578 |
| Forked plate | side-wall stripe with a forefoot fork when assembled; full forked sheet (outline + interior, tilting 0.62 rad) when exploded | 1,040 |
| Lug outsole | 17 lug rows × 3 columns, each a small block sampled on bottom, front/back and outer face (edge columns drop 0.012 deeper); base-sheet walls + top | 2,312 |

`buildVeloxData()` packs everything into typed arrays: `posA`, `posB`, `posC`, `scatter` (intro start), `weights` (vec4 blend of base/foam/accent/outsole), `layer` (0–3), `size`, `seed`, `terrainH`. Build cost ≈ 84 ms once per page load, shared by both clouds.

### 3.2 Terrain (state C)

`terrainH(x, z)` is a seeded field of rotated elliptical gaussians — main summit (−1.05, 0.22), second summit (0.86, −0.30), col, two spurs, a foreground whaleback, a back ridge, two negative hollows and small ripples — sharpened with `pow(h, 1.22)`. `contourSegments()` runs **marching squares** over a 180×112 grid for 24 levels; segments are concatenated and **evenly re-sampled by arc length** into 11,822 points, so every contour reads as a beaded line. Elevation lifts each level (`y = −0.72 + h^0.92·1.72`), `z` is compressed ×0.74, and the points are shuffled so morphing particles arrive from all over the shoe.

### 3.3 The shader (`app/components/PointCloud.jsx`)

`ShaderMaterial` (GLSL1 in WebGL2, `#include <colorspace_fragment>` for correct sRGB output), `NormalBlending`, `depthWrite: false`.

- **Vertex** — per-particle morph `ab = ease((uAB − seed·0.3)/0.7)`, `bc = ease((uBC − seed·0.3)/0.7)`; shoe colour `= weight · (uCA, uCF, uCX, uCO)`; terrain colour `= mix(uTLow, uTHigh) → uTPeak` above `terrainH 0.74`; intro `mix(aScatter, pos, introEase)`; idle drift ±0.011; **pointer vortex** `w = exp(−r²·1.25)·uPointerK·it` with radial push 0.24, tangential swirl 0.19 and z jitter; anatomy highlight (`uHighlight` layer → 1.42× size, 1.12× colour, others 0.82× size / 0.42× colour / 0.36 alpha); `gl_PointSize = clamp(aSize·sizeK·uScale·uSizeMul / −mv.z, 1.1, 11)`.
- **Fragment** — crisp disc: `a = 1 − smoothstep(0.58, 1.0, d)` on `gl_PointCoord`, tiny hot core `pow(1−d, 3)·0.08`, discard below 0.02.
- **Uniforms** — `uAB, uBC, uIntro, uHighlight, uTime, uScale, uSizeMul, uPointerK, uPointer`, 4 colorway colours, 3 terrain colours.

### 3.4 Camera keyframes (`stageKeys(aspect)`)

| State | Camera position | Target | Yaw | Notes |
| --- | --- | --- | --- | --- |
| k0 Assembled | (0, 0.52, 6.2·wide) | (0, 0.70, 0) | −0.34 rad | 3.4 units of shoe across a 3.56-unit-high view; `wide = max(1, 1.12/aspect)` |
| k1 Exploded | (0.15, 0.6, 7.9·wide) | (−0.7·min(1, aspect/1.3), 0.36, 0) | −0.22 rad | layers float right of the anatomy column |
| k2 Terrain | (0, 4.6·wide, 8.8·wide) | (−0.52·min(1, aspect/1.3), −0.5, 0) | 0 | elevated alpine relief view |
| Portrait (<0.85) | z scaled by `1.0/aspect`, `0.98/aspect`, `1.2/aspect` | assembled target y 0.34, exploded target lifted by 0.235·viewH, terrain lifted by 0.20·viewH | −0.5 / −0.24 / 0 | shoe fills 86% of a 390 px phone width; exploded sits in the top half above the anatomy sheet |
| Short landscape (h < 540) | z 5.2 / 9.4 / 9.0 | exploded shifted to x −1.5 | −0.36 / −0.22 / 0 | layers sit right of the compact anatomy column |

Per frame in the stage: camera pos/target/yaw interpolate by `e1 = sm.ab`, `e2 = sm.bc`; group sways `sin(t·0.3)·0.075·(1−e1·0.45)·(1−e2)` plus pointer parallax; the pointer vortex is compensated into group-local space (`wx·cos(yaw)`). Uniforms are damped (`1 − e^−7.5·dt`) so wheel steps glide.

### 3.5 Intro, pointer and performance

- **Intro:** particles converge from a wide scatter shell (`aScatter`) into the assembled shoe over 1.5 s with a seeded stagger (`(uIntro − seed·0.5)/0.5`, cubic ease-out). Skipped under reduced motion (`uIntro = 1`).
- **Pointer vortex:** only attached when `matchMedia('(hover: hover)')` matches and `pointerType === 'mouse'`; smoothed with `1 − e^−7·dt`; disabled for touch.
- **Pausing:** an `IntersectionObserver` (`rootMargin: 120px`) stops the rAF loop whenever a cloud scrolls offscreen; the preview cloud replays its 1.4 s intro when it re-enters.
- **Pixel ratio** capped at 2; resize handled by `ResizeObserver` (recomputes aspect, `uScale`, keyframes, `uSizeMul`).
- **Reduced motion:** a single static frame is drawn — no rAF loop; mode buttons and layer focus redraw via `apiRef.renderOnce()`.
- **WebGL fallback:** if `WebGLRenderer` construction fails the host gets `data-webgl="fail"`, and `:has(.cloud-host[data-webgl="fail"])` swaps in an inline SVG dotted-shoe illustration (pattern-filled profile with accent chevrons and lugs) so the page never shows an empty stage.

---

## 4. Scroll choreography & overlays (`app/components/Stage.jsx`)

- **Wrapper:** `<section id="stage" class="stage">` is 390 svh tall (360 svh ≤ 760 px wide); `.stage-sticky` is `position: sticky; top: 0; height: 100svh; overflow: hidden`. Scroll progress `p = clamp(−rect.top / (offsetHeight − innerHeight), 0, 1)`.
- **Morph timing:** `uAB = smoothstep(0.20 → 0.44)`, `uBC = smoothstep(0.60 → 0.84)`.
- **Overlay state:** active sub-stage = `p < 0.27 ? hero : p < 0.69 ? anatomy : terrain` (React state, changes only at thresholds). Layers cross-fade with `opacity/transform 0.5 s var(--ease-out)` and `visibility` toggling so hidden layers are removed from tab order and pointer hit-testing.
- **View selectors:** bottom-right (bottom-centre on phones) translucent capsule with three 44 px text buttons. Active = volt fill, basalt text. Clicking scrolls to p = 0.03 / 0.50 / 0.86 with `behavior:'smooth'`; `See anatomy` → 0.50; terrain's `See the colorways` → `#colorways`.
- **Reduced motion:** scroll listener exits early; selectors write `modeOverride` 0/1/2 and call `renderOnce()`; the page still scrolls normally.
- **Anatomy rows:** `<button aria-pressed>` — hover (mouse only), focus, tap set the highlight; pointer leave / blur clear it. `:has()` dims the inactive rows to 58% while one is picked.
- **Overlay CSS** keeps every control ≥ 44 px, hides metadata and clamps body copy to two lines on phones, and swaps to a compact 330 px text column in short landscape viewports.

---

## 5. Colorways & editions (`app/components/ColorwaySection.jsx`)

| Colorway | Line | Cloud base / foam / accent / outsole | Swatches |
| --- | --- | --- | --- |
| **Moss** | Signal volt on basalt. The launch finish. | `#EEF3E4` / `#A8B29F` / `#B7F34D` / `#5A6657` | `#0E1114`, `#B7F34D`, `#E9EFDD` |
| **Glacier** | Frost white, cold blue plate, hard winter rubber. | `#EAF3F9` / `#9CB3C6` / `#6FD3FF` / `#4C6173` | `#0E1114`, `#6FD3FF`, `#EAF3F9` |
| **Cinder** | Ash grey upper, ember plate, warm trail dust. | `#F4E9DF` / `#B3A297` / `#FF7A45` / `#6D5649` | `#1C2229`, `#FF7A45`, `#F3E8DE` |

- Left: `.cw-visual` (aspect-ratio 1.06 desktop / 1.22 ≤ 960 px / 1.05 ≤ 560 px) holds the preview `PointCloud variant="preview"` — same geometry, camera z 6.5, rocking yaw −0.46 ± 0.30 rad (framed so the near-side perspective never clips the toe), pointer vortex, intro replay on re-entry — with the colorway name and line as caption.
- Right: three colorway cards (`aria-pressed`, active card volt border) + a compact two-column **spec card** (weight 255 g US M9, stack 40/34 mm, 6 mm drop, forked carbon composite 0.9 mm, 3-layer ripstop, 5 mm lugs × 17 rows, first run 600 pairs, $185 USD) with *Reserve in {colorway}* and *Full details*.
- **Detail sheet:** native `<dialog>` via `showModal()`; `header` swatch trio + title + 44 px close button; lede, detail paragraph, "What changes between finishes", colorway ticks, spec list, fit note, footer CTA *Reserve in {colorway}* (closes, waits 90 ms for focus restore, then scrolls to `#reserve`) and *Back to the colorways*. Closes on **Escape** (native `close` event → state), **backdrop click** (`e.target === dialog`), and buttons; `overscroll-behavior: contain` on the sheet and its inner scroll area; `::backdrop` blur; entrance `sheet-in 0.34 s` ease-out from `translateY(14px) scale(0.985)` (no `scale(0)`).

---

## 6. Field notes (`app/components/FieldNotes.jsx`)

Three concise runner test logs, each with a **procedural contour glyph** (`buildContourLines(seed, 180, 96, 7)` — marching squares on a seeded 4-bump ridge field, rendered as inline SVG paths, last two levels in volt):

| Terrain | Place | Runner | Stats |
| --- | --- | --- | --- |
| Wet scree | Col du Varnier, late September | Maren Oyelowo | 18 km, 1,240 m ascent, 4 h 10 min |
| Switchbacks | Pico do Arieiro, Madeira | Teo Lindqvist | 26 km, 1,980 m ascent, 5 h 40 min |
| Ridgeline frost | Tromsø, February | Amara Diallo | 14 km, 620 m ascent, −6 °C |

Copy is first-person, specific and unadorned ("The lugs found edges I could not see."), with a short afterthought line and a quiet "Tested by {runner}" credit.

---

## 7. Reserve & sizing (`app/components/ReserveSection.jsx`)

- **Size grid:** EU 40–47 buttons (`aria-pressed`) with US equivalents in Geist Mono; **EU 47 is disabled and labelled "Sold out"**; error state outlines the remaining buttons in ember.
- **Fit:** real radio inputs (visually hidden, full-size hit area) for *Standard fit — Most runners* and *Wide fit — Extra room across the ball*; `:has(input:focus-visible)` ring.
- **Validation:** on submit — size required, name ≥ 2 chars, email against `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`. Errors are inline (`role="alert"`, `aria-describedby`, `aria-invalid`) and focus moves to the first invalid control. `noValidate` keeps the custom messages in charge.
- **Confirmation:** `VR-26-####` (from `crypto.getRandomValues`, `1000–9999`) with a volt check mark, summary of colorway / size / fit / name / email, and:
  - **Open email draft** — `mailto:reserve@veloxridge.example?subject=…&body=…` (subject and body include the code, finish, EU + US size, fit and name);
  - **Copy email** — copies `To: …\nSubject: …\n\n…body` via `navigator.clipboard.writeText` in secure contexts, falling back to a hidden textarea + `execCommand('copy')`; label flips to *Copied* with a check for 2.4 s (or *Copy failed*);
  - **Reserve another pair** — resets the form.
- The page states plainly that Velox Ridge is a fictional demo storefront: nothing is sent and nothing is charged. `reserve@veloxridge.example` is a reserved `.example` address.

---

## 8. Palette, type & tokens

**60-30-10 colour system — "Alpine Storm + Signal Volt":**

| Role | Token | Hex | Where |
| --- | --- | --- | --- |
| 60% ground | `--basalt` / `--basalt-deep` | `#0E1114` / `#0B0E11` | page, canvas clear colour, footer |
| 30% structure | `--slate`, `--slate-2`, `--slate-3`, cards `#11161b` / `#12181e` / `#141a20` | `#1C2229` etc. | colorway panel, cards, dialog, form card |
| 10% signal | `--volt` (`--volt-hi` hover) | `#B7F34D` / `#C8FA62` | active mode, primary buttons, focus rings, checks, terrain summits, plate/laces/chevrons |
| Ink | `--frost`, `--ink-soft`, `--granite` | `#F3F6F8`, `#C6CFD8`, `#8C96A3` | headings, body, meta |
| Error | `--ember` | `#FF8A5C` | field errors, invalid borders |
| Hairlines | `--line`, `--line-strong` | `rgba(243,246,248,.11/.22)` | dividers, cards, inputs (3:1 borders on inputs) |

**Type roles:** Archivo variable, `font-stretch` used deliberately — display 112–125% / 790–870 weight with tight `-0.02em…-0.045em` tracking for the hero and section headings; body Archivo 430–570; mono Geist Mono for sizes, codes, spec labels, stats and the scroll cue. `tabular-nums` on every price, spec value, code, stat and size. `text-wrap: balance` on headings, `pretty` on body copy.

**Radii & optics:** concentric radii — cards 16 px with inner buttons 16 px on outer corners; pills 999 px; dialog 24 px = inner sheet 24 px; buttons use 2 px-less padding on the icon side; one icon library (`lucide-react`, 1.75–2.25 stroke, `currentColor`) used for 5 icons only (ArrowDown, Check, Copy, X, and the Check in the confirmation).

---

## 9. Anti-slop & craft-rules compliance

- Zero floating HUD cards, zero fake telemetry, zero GPS/coordinates, zero invented KPI strips, zero stacked pill clusters on the hero. Above the fold: wordmark + 4 plain nav links, the *Velox Ridge* title, one sentence ("Carbon-plated grip built for loose granite."), one quiet *See anatomy* link, a tiny scroll cue, and one three-item text selector.
- Zero `ALL-CAPS` eyebrows above section headings (mono uppercase is limited to micro-labels: spec `dt`, footer column titles, the scroll cue, the confirmation kicker). Zero decorative `01 / 02 / 03`. Zero middle-dot chains or `→`/`↗` arrow spam (asserted in the harness on `document.body.innerText`).
- Every `:hover` rule lives inside `@media (hover: hover)` — asserted by walking `document.styleSheets` (298 rules scanned, 0 violations). `-webkit-tap-highlight-color: transparent` on body and buttons.
- No `ease-in`, no `scale(0)` anywhere (asserted); opens use `cubic-bezier(0.16, 1, 0.3, 1)`; exit of the dialog is native instant-close, entrance 0.34 s.
- `overscroll-behavior: contain` on the `<dialog>` and its inner scroller.
- Every visible control ≥ 44 px tall (asserted across all views and profiles, including footer links and the mobile header CTA).
- `aspect-ratio` on the preview panel and contour glyphs; canvas hosts are absolutely positioned inside a fixed-height sticky stage (Zero-CLS).
- Hover-Delta: 13 probed controls each change computed style on hover (colour, background, border, shadow, transform or underline).
- Humanized copy: grounded, specific, first-person test logs; no "unleash", "elevate", "game-changer".

---

## 10. Zero-CLS engineering notes

- Width/height of the stage come from CSS only (`390svh` wrapper, `100svh` sticky, `inset: 0` canvas host) — the WebGL canvas never affects layout.
- Self-hosted fonts are declared with `font-display: swap` plus a metric-adjusted `Archivo Fallback` (`size-adjust: 104%`, `ascent-override: 91%`, `descent-override: 22%`) so the swap changes line boxes minimally.
- Section overlays are present in the DOM from the first paint (opacity/visibility only), so no content is injected after load.
- The `ResizeObserver` only touches the renderer and camera, never the DOM.
- CLS measured with a `PerformanceObserver` in every profile: 0.000 (gate < 0.02).

---

## 11. Accessibility & keyboard map

- Landmarks: `header` (fixed, `nav[aria-label="Sections"]`), `main#main`, `footer`; skip link to `#main`; one `h1` ("Velox Ridge"), `h2` per stage overlay / section, `h3` inside cards and dialog.
- View selectors: `role="group" aria-label="Point cloud view"` with `aria-pressed` buttons; anatomy rows are `aria-pressed` buttons; colorway picks `aria-pressed`; dialog triggers `aria-haspopup="dialog"`.
- `<dialog aria-labelledby="cw-dialog-title">` opened with `showModal()` — native focus trap, Escape to close, focus returns to the trigger; backdrop click closes.
- Form: labelled inputs, `aria-invalid`, `aria-describedby` → `role="alert"` error paragraphs, focus moves to the first error; confirmation is a `role="status" aria-live="polite"` region.
- `:focus-visible` 2 px volt outline, 3 px offset, never animated. Decorative canvases and SVGs are `aria-hidden`; the WebGL fallback carries a real `role="img"` label.
- Keyboard map: Tab through header → hero link → stage selectors → anatomy rows → colorways → dialog → field notes → reserve form → footer; Enter/Space activates; Escape closes the sheet.

---

## 12. Motion & reduced-motion matrix

| Element | Normal | `prefers-reduced-motion: reduce` |
| --- | --- | --- |
| Hero cloud | intro converge 1.5 s + idle drift + 1.8 s breathing sway + pointer vortex | single static frame (`uIntro = 1`, no rAF, no drift, no sway, no vortex) |
| Scroll morph | `uAB` / `uBC` eased with damped uniforms, camera keyframe blend | off — scrolling does not alter the cloud; the page scrolls freely |
| Mode selectors | smooth-scroll the stage to the matching phase | switch `modeOverride` + redraw once, no scroll |
| Overlay cross-fades | 0.5 s opacity/transform | 0.01 ms (global reduced-motion rule) |
| Scroll cue | 1.9 s drift loop | frozen |
| Preview cloud | rocking yaw + intro replay | single static frame per colorway |
| Smooth anchors | `behavior:'smooth'` + CSS `scroll-behavior: smooth` | `auto` / `behavior:'auto'` |

---

## 13. Deployment to CodeSandbox (`csb.app`)

- **Build:** `PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH npm run build` → `out/` (`output: 'export'`, `trailingSlash: true`, `images.unoptimized`).
- **Define API:** `velox-verify/deploy.py` collects every text file in `out/` (skipping `index.txt`), adds `sandbox.config.json` = `{"template":"static"}`, and POSTs `{files:{path:{content}}}` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`. **21 files, 1,632,568-byte body.** No `package.json` is uploaded, so CodeSandbox serves the export as a plain static site.
- The sandbox is create-only without an account: any later rebuild needs a new deploy and a new id; only the final id is shared.
- First visits to `*.csb.app` may hit CodeSandbox's one-time "Yes, proceed to preview" gate, and the preview host logs 2–3 host-origin CORS/400 messages — the harness filters those out and treats everything else as an app error.

---

## 14. Verification

Harness: `velox-verify/verify.mjs` (+ `shots-*.mjs`, `huecheck.py`, `run.sh`). Run per part: `PART=desktop ./run.sh verify.mjs`, `PART=profiles`, `PART=mobile`.

**Local static export (`out/`):** **113 checks passed, 0 failed** (desktop interactions 46 · profiles 55 · mobile interactions 12)

**Live `csb.app`:** **113 checks passed, 0 failed** (desktop 46 · profiles 55 · mobile 12; one earlier live profile run hit a transient CodeSandbox host-overlay wheel flake and passed 55/55 on rerun)

Checks covered:

| Area | What is asserted |
| --- | --- |
| Profiles | desktop 1440×900, mobile 390×844 (touch, DPR 2), landscape 844×390 (touch), reduced-motion 1440×900 |
| Errors | 0 console errors, 0 page errors, 0 failed requests (csb host noise filtered) |
| Overflow | 0 px horizontal overflow at hero, exploded, terrain, every section, dialog open, confirmation and page bottom in every profile |
| Layout stability | CLS < 0.02 after load and after full scroll (measured 0.000) |
| Fonts | `document.fonts` reports Archivo + Geist Mono loaded (self-hosted data URIs, zero external requests) |
| Scroll | real wheel scroll moves the page; wrapper is 390 svh; scrolling reaches `#colorways`, `#field-notes`, `#reserve` (lands 72 px under the fixed header via `scroll-padding-top`) |
| Morph | canvas clip hashes differ pairwise for assembled / exploded / terrain in all three motion profiles; overlay + active selector follow; header scroll-spy not stuck on Anatomy |
| Selectors | `Assembled` scrolls back to the hero; mobile tap on `Exploded` scrolls + morphs; reduced-motion selectors switch states without scrolling |
| Anatomy | 4 rows; mouse hover highlights one row (`aria-pressed`), mutates the cloud hash, pointer-leave clears; touch tap highlights |
| Colorways | 3 cards; clicking Glacier / Cinder updates spec card + caption + `aria-pressed`; preview cloud hashes differ; pixel-hue check confirms volt → cyan → orange accent pixels (`HUE_OK`) |
| Dialog | opens as `:modal`, `overscroll-behavior: contain`, Escape closes, backdrop click closes, footer CTA closes + lands on `#reserve`, fits the mobile viewport |
| Reserve | empty submit → 3 inline errors + focus on size; bad email → email error only + focus; EU 47 disabled "Sold out"; confirmation `VR-26-####` reflects colorway / size / fit / name / email; `mailto:` draft contains recipient + code; Copy email → "Copied" + clipboard holds the draft; reset restores the form |
| CSSOM | 0 `:hover` outside `@media (hover: hover)`, 0 `ease-in`, 0 `scale(0)`, `overscroll-behavior: contain` present, tap-highlight transparent |
| Touch targets | every visible link/button/input ≥ 44 px tall on desktop and mobile |
| Hover-Delta | 13 controls (hero link, mode button, layer row, colorway card, Details, spec pill, ghost button, size button, fit option, submit pill, footer link, header nav, wordmark) change computed style on hover |
| Copy | no `→`/`↗`, no `·`, no fake coordinates / FIG. / MODE // / AZ stamps, no ALL-CAPS eyebrow spam |

Screenshots: `downloads/velox-ridge-live.png` (desktop hero, live), `downloads/velox-ridge-exploded.png` (exploded layers / anatomy, live), `downloads/velox-ridge-mobile.png` (390×844 mobile, live), plus evidence in `velox-verify/shots/` and `velox-work/shots/`.

---

## 15. Build & customize

```bash
cd templates/velox-ridge-cloud-nextjs
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
npm run build          # static export -> out/
python3 -m http.server 8975 --directory out   # preview locally
```

- **Copy / product data:** `app/lib/content.js` — `PRODUCT` (price, sizes, fit), `COLORWAYS` (names, lines, swatches, cloud tints, dialog copy), `LAYERS` (anatomy), `FIELD_NOTES` (test logs + glyph seeds), `TERRAIN_PALETTE`.
- **Shoe shape:** `app/lib/shoeData.js` — edit the four `curve([...])` tables (`ground`, `stack`, `upperH`, `wBodyRaw`) for silhouette; `OFFSET` for explosion spacing; `terrainH` for the ridge; `chevron()` for the brand mark; `LUG_ROWS / dt` for lug density.
- **Shader / look:** `app/components/PointCloud.jsx` — `VERT` / `FRAG`, point sizes `aSize` in `shoeData.js`, vortex strength in the vertex shader (`0.24`, `0.19`), camera in `stageKeys()` / `previewKeys()`.
- **Stage scroll feel:** `app/styles/stage.css` (`.stage` height, overlay layout) and `Stage.jsx` (`MODE_TARGET_P`, `abT/bcT` thresholds in `PointCloud.jsx`).
- **Palette:** `:root` tokens in `app/styles/base.css` + `--volt` accent; cloud tints per colorway in `content.js`.
- **Fonts:** replace `velox-work/fonts/*.woff2` and re-run `velox-work/build_fonts.py` to regenerate `app/fonts.css`.
- **Remix for another product:** keep the stage shell and swap `shoeData.js` for your own parametric object (any silhouette built from curves + surfaces + a scatter/morph target works), or reuse the terrain-only state for outdoor/geo brands.

---

## 16. Source file map

```
templates/velox-ridge-cloud-nextjs/
├─ package.json              Next 15.5.31 · React 19.1.1 · three 0.170.0 · lucide-react 0.469.0
├─ next.config.mjs           output:'export', trailingSlash, unoptimized images
├─ sandbox.config.json       {"template":"static"}
├─ README.md                 this file
└─ app/
   ├─ layout.js              metadata (deep keywords), viewport, CSS imports
   ├─ page.js                renders <Site/>
   ├─ fonts.css              self-hosted Archivo (wght+wdth) + Geist Mono WOFF2 data URIs
   ├─ styles/base.css        tokens, reset, section primitives, header, footer, hover media, reduced motion
   ├─ styles/stage.css       sticky stage, scrims, 3 overlays, layer list, modes, mobile + short-landscape rules
   ├─ styles/sections.css    colorways, preview panel, spec card, <dialog> sheet, field notes, reserve, confirm
   ├─ lib/content.js         product, colorways, layers, field notes, terrain palette
   ├─ lib/shoeData.js        procedural shoe (A), exploded (B), terrain marching squares (C), contour glyphs
   └─ components/
      ├─ Site.jsx            client root: reduced-motion, colorway state, scroll-spy, navRef
      ├─ SiteHeader.jsx      wordmark + 4 nav links + mobile Reserve pill
      ├─ Stage.jsx           390svh stage, scroll -> phase, overlays, modes, SVG fallback
      ├─ PointCloud.jsx      Three.js renderer, shader, camera keyframes, intro, vortex, reduced-motion renderOnce
      ├─ ColorwaySection.jsx preview cloud, cards, spec card, native dialog
      ├─ FieldNotes.jsx      3 logs + contour glyphs
      ├─ ReserveSection.jsx  validated form, confirmation, mailto draft, copy email
      └─ SiteFooter.jsx      brand, explore, contact, legal line
```

---

## 17. Deep analytic, typo-tolerant search index

**Words and phrases that should find this template:** Velox Ridge · Velox Ridge template · VR-01 Summit · VR-01 · VR 01 · trail shoe · trail shoes · trail running shoe · trail-running shoe · trail runner · trail runners · running shoes · sneaker · sneakers · trainers · footwear · shoe brand · alpine trail · carbon plate shoe · carbon-plated · forked carbon plate · rock plate · 5mm lugs · mud lugs · outsole lugs · ripstop upper · dual-density foam · midsole · rocker · heel counter · lace collar · 3D shoe · 3D sneaker · sneaker 3D · shoe 3D website · particle shoe · particle sneaker · particle trail shoe · point cloud shoe · point cloud sneaker · point cloud · particles · particle morph · morphing particles · dithered pixels · kinetic particles · WebGL points · Three.js points · Three.js point cloud · shader points · exploded shoelaces · exploded layers · exploded view · exploded sneaker · shoe anatomy · anatomy layers · topographic · topographic contours · topographic lines · topography · contour lines · terrain · alpine ridge · ridge lines · march squares · marching squares · assembled exploded terrain · scroll morph · scroll driven 3D · product launch · product drop · sneaker launch · sneaker drop · reserve · pre-order · product reservation · size selector · colorway · colorways · colourway · colorways switcher · Moss · Glacier · Cinder · signal volt · moss volt · alpine storm palette · dark product page · dark shoe website · trail running template · sportswear template · athletic brand template · footwear template · shoe store template · e-commerce product showcase · MotionSites Trail Shoe inspired · MotionSites Trail Shoe alternative · trail shoe reference · Next.js 15 template · Next.js App Router · static export · React 19 · Three.js r170 · lucide-react · self-hosted fonts · Archivo · Geist Mono · zero CLS · reduced motion · prefers-reduced-motion · WebGL fallback · scrollytelling shoe · hero particle stage.

**Live sandbox id and URL aliases:** 99j93z · 99j93z.csb.app · https://99j93z.csb.app/ · https://codesandbox.io/s/99j93z · velox ridge 99j93z.

**Common typos and misspellings (aliases):** velox · veloxridge · velox-ridge · velox ridge cloud · velox ridg · velox ridje · velox rugde · velox rhidge · vlox ridge · velox rigde · velox ridge 3d · velox ridge nexjs · velox ridge next · velox ridge next.js · velox ridge template · vr01 · vr-1 · VR01 · vr01 summit · vrox ridge · traill shoe · trail shoo · trail sho · traill running shoe · trail runing shoe · trailrunner · trail running shoo · trail running shoes 3d · trail shoe 3d website · trail shoe 3d · trail shoe particle · trail shoe point cloud · trail showe · sneaker 3d · sneeker 3d · snaker 3d · sneaker3d · sneaker 3d website · sneaker particle · sneaker particle morph · particle shoo · partical shoe · particel shoe · pointcloud shoe · point-cloud shoe · point cloud shoo · point cloud sneker · particle trail · particulate shoe · exploded shoe · exploded sneaker · exploaded shoe · explodid layers · topographical · topograpic · topgraphic · topo lines · contour line · contour wave · terrain waves · topographic wave · marching sqares · webgl point cloud · threejs points · three.js r170 · three js particles · 3js shoe · nextjs 15 · next js 15 · react19 · static export nextjs · lucide react · colourway · colourways · coloway · colouway · colorways switcher · colorway switcher · colrway · reserve form · reservation form · size selecter · size chart · mailto draft · copy email · confirmation code · VR-26 · velox vr-26 · motion sites trail shoe · motionsites · trail shoe motionsites inspired · dark and volt · #B7F34D · #0E1114 · #1C2229 · #F3F6F8 · #8C96A3.

---

## 18. Credits, licenses & disclaimer

- **Typefaces:** Archivo (Omnibus-Type, SIL Open Font License 1.1) and Geist Mono (Vercel, SIL Open Font License 1.1), latin subsets, self-hosted as WOFF2 data URIs inside `app/fonts.css` (built by `velox-work/build_fonts.py` from `velox-work/fonts/`).
- **Icons:** `lucide-react` 0.469.0 (ISC License) — ArrowDown, Check, Copy, X.
- **Libraries:** Next.js 15.5.31 (MIT), React 19.1.1 (MIT), Three.js 0.170.0 (MIT).
- **Everything else is original:** geometry, shader, terrain field, contour glyphs, palette, copy, brand fiction, people and places are invented for this template. "Velox Ridge", "VR-01 Summit", "Moss / Glacier / Cinder" colorways and the tester names are fictional. `reserve@veloxridge.example` uses the reserved `.example` TLD and no real order, payment or message is ever sent.
- **Reference:** direction inspired by the MotionSites "Trail Shoe" template listing; no assets, copy, code, logos or media from that template (or any other site) are included.
