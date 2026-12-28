# Noël & Pine — Tactile Winter Toymaker · Snowglobe & Holiday Gifting Atelier

A full-bleed, interactive Three.js winter snowglobe world for a fictional French-Alpine atelier that carves
snowglobes, wool ornaments and toy-soldier nutcrackers. The page opens on a hand-built 3D globe turning on a walnut
pedestal, then scrolls the camera through the glass into the village, explodes the globe into its four layers, and
hands the visitor a working snowglobe & gift-box configurator, twelve flip-card gifts and a `<dialog>` commission
form.

- **Live:** https://v4y2v6.csb.app/
- **Editor:** https://codesandbox.io/s/v4y2v6
- **Sandbox id:** `v4y2v6` (CodeSandbox Define API, `{"template":"static"}`)
- **Folder:** `templates/noel-pine-3d-world/`
- **Stack:** Vite 5.4 + React 18.3 + Three.js r170 (`three/examples/jsm/environments/RoomEnvironment` for brass/glass reflections), plain CSS, no UI library, no CDN
- **Build output:** `dist/` — 4 text files (`index.html`, `assets/style-*.css`, `assets/index-*.js`, `assets/three-*.js`), ~1.23 MB of text, deployed as a static sandbox
- **Type:** Track D — 3D Tactile Decorative Winter World · current-season winter / Christmas / holiday gifting · contemporary "tactile toymaker" identity (not a historical era)
- **Season:** Winter 2026 edition
- **Live link verified:** 1440×900, 390×844, 844×390 and `prefers-reduced-motion` (see Verification below)

---

## 1. Identity and story

Noël & Pine is an invented atelier in Sainte-Flocon, a (fictional) hamlet in the French Alps, founded in 1987 by
Mireille Noël and Anders Pine. The copy stays concrete and small-scale — three benches, four pairs of hands, a wood
stove, lime wood from the Jura, walnut from the Périgord, brass from the Vosges, merino from a mill in the Aisne.
There is no "winter wonderland" filler and no exclamation marks.

Everything on the page belongs to that story: the hero telemetry (Classic globe Ø 18 cm, 1,232 merino flakes, 34
hand-flocked pines), the three fly-through chapters, the four exploded layers, the twelve shelf pieces and the
configurator's options and prices. The order form is honest about being a preview build: it validates, confirms
with a reference (`NP-YYYY-####`) and states that no email is sent and no payment is taken.

---

## 2. Hero architecture — Full-Bleed Interactive Three.js 3D Stage + Bottom Editorial Bar

The brief calls for hero architecture #1: **no left-text / right-image split, no picture-above-text card grid**.
The Three.js canvas is `position: fixed; inset: 0; z-index: 0` behind the page; the hero is a full-viewport
transparent section with a **deep-pine gradient editorial bar docked along the bottom edge** carrying the kicker,
the two-line Fraunces headline ("A small world, / carved by hand."), the lede, three actions (Build your
snowglobe / Step inside / Shake the globe) and a four-cell telemetry row. The globe sits above the bar on the
full-bleed stage, never inside a two-column card.

### Scroll map (one WebGL context, three acts + solid content)

| Section | Height | Canvas act | What the camera / scene does |
| --- | --- | --- | --- |
| `#hero` | `100svh` | **hero** | Globe turns slowly on the walnut pedestal; pointer parallax; scroll nudges the camera in and up (`heroP`). Bottom editorial bar. |
| `#fly` | `320svh` (sticky 100svh overlay) | **fly** | Catmull-Rom camera path (9 control points + 9 look targets): approach → glass → inside → close pass on snowman & cabin → centre pull-back → up over the pines → out. FOV widens on narrow screens so the interior keeps horizontal context. Three synchronized chapter captions (The dome / The workshop / The ridge) and a 3-dot rail. |
| `#assembly` | `300svh` (sticky 100svh overlay) | **assembly** | Camera settles into a 3/4 view while the globe separates: **Glass dome** (+3.32), **Snowfall** (+2.24), **Village** (+1.18), **Pedestal** (fixed). Four annotated labels light in sequence; desktop labels sit right, mobile becomes a 2×2 legend; landscape puts them on the right. Reversible on scroll up. |
| `#atelier` | solid deep pine | past (canvas idle) | Showcase: real workshop photo + `rembg` cutout pull-along train in the foreground with pointer tilt and scroll lift, plus three craft notes. |
| `#gifts` | solid `#04140f` | past | Twelve 3D-flip handcrafted gift cards, category filter chips, 4-col → 3-col → 2-col grid. |
| `#lab` | solid gradient | past | Snowglobe & Gift Box Configurator Lab — live SVG globe + gift box previews, price, SKU code, readout. |
| `#visit` | solid `#03110d` | past | Visit info grid and footer. |

While `act === 'past'` the canvas frame loop returns early, so the GL cost drops to zero once the visitor is
reading the shop sections.

---

## 3. Palette — Deep Pine / Snow / Cranberry + Brass Gold (60-30-10)

No warm cream, no beige, no pure black background. The working ground is Deep Pine; Snow is the type and surface
tone; Cranberry and Brass Gold are the only saturated accents (buttons, highlights, lights inside the globe).

| Token | Hex | Share | Role |
| --- | --- | --- | --- |
| Deep Pine | `#051A14` | 60 % | Page ground, hero bar scrim, section backgrounds (`#04140f`, `#03110d` for alternation), night sky base |
| Snow | `#F8FAFC` | 30 % | Headlines, body on dark, selected chips/options, snow inside the globe, snow overlay stops |
| Cranberry | `#DC2626` | ~5 % | Primary CTA ("Build your snowglobe", "Commission a piece", "Add to commission"), brand mark, selected accents |
| Brass Gold | `#F59E0B` / `#FBBF24` | ~5 % | Highlight words in headlines, lantern & window light, brass rings & plaque, focus rings, prices |
| Supporting | `#0c3125`, `#fbbf24`, `#cbd5e1`, `#94a3b8`, `#04140f`, `#7c4b2a` | — | Pine-700 radials, frost/mist text tiers, walnut wood on the pedestal, cabin wood |

Daylight Alpine (Season Swap) moves only the 3D stage: cool alpine sky `#1c5b7c → #6fa8c2 → #cfe6ef`, snow-white
sun, pale ice table — still cool, never cream. All UI chrome stays Deep Pine with Snow type.

**Chroma hierarchy:** Cranberry is reserved for the one primary action per view (Von Restorff isolation);
Brass Gold carries headline emphasis and material highlights; everything else is neutral Snow on Pine. Contrast
checked: `#F8FAFC` on `#051A14` ≈ 16:1, `#FBBF24` on `#051A14` ≈ 10:1, white on `#DC2626` ≈ 4.8:1 (large/bold button
text), `#CBD5E1` on `#051A14` ≈ 11:1.

---

## 4. Typography — self-hosted WOFF2, no CDN

| Family | Files | Use | Licence |
| --- | --- | --- | --- |
| **Fraunces** (variable, wght 100–900, latin) | `src/assets/fonts/fraunces-var.woff2` (36.6 KB) | Display: wordmark, h1, section titles, card names, prices, dialog title | SIL OFL 1.1 |
| **Switzer** 400 / 500 / 600 | `switzer-400/500/600.woff2` | UI, body, buttons, labels | Fontshare free licence |
| **Commit Mono** 400 / 700 | `commit-400.woff2`, `commit-700.woff2` | Configurator SKU code, lab readout, card "No. 01", fly-through counter, SVG captions | SIL OFL 1.1 |

All six files are imported from `src/styles/fonts.css` and **inlined as base64 data URIs at build time**
(`assetsInlineLimit: 100000000`), so the deployed sandbox makes zero font requests. No `Geist`, `Space Grotesk`,
`Bricolage Grotesque`, `Instrument Sans/Serif`, `JetBrains Mono` or `Space Mono`; no Google Fonts CDN.

---

## 5. The 3D winter world (procedural, no GLB, no CDN model)

Everything inside the globe is generated in `src/lib/world.js` (~900 lines) with Three.js r170 primitives.

**Globe assembly**

- **Glass dome** — `SphereGeometry(2.06)` at y 1.85 with a custom `ShaderMaterial` (fresnel rim, two specular
  lobes, tint/rim uniforms, per-season alpha & fresnel power, `uOpacity` for the fly-through fade). An inner
  BackSide shell adds thickness. FrontSide culling means the glass disappears naturally as the camera crosses
  inside. Two additive glint sprites sit on the shoulder and fade out in exploded view.
- **Brass finial** — turned knob, neck and ring above the dome.
- **Snow bowl** — scaled `SphereGeometry(1.72)` mound (y-scale 0.36) with vertex-jittered drifts, four low drift
  ridges, and a torus snow collar that seals the dome to the pedestal.
- **Village** (all placed on the bowl via `groundY(x, z)`):
  - timber toy-workshop cabin — body, dark base band, extruded gable roof, snow blanket roof, eave trim, door with
    brass knob, wreath with berry, snow-dusted step, three glowing mullioned windows with cranberry shutters and
    snow sills, chimney with snow cap, six animated smoke puffs, a seven-bulb twinkling eave-light string, and a
    warm `PointLight` spilling from the windows;
  - **nine flocked pines** (34 pines is the atelier's lore; the hero globe shows 9 sculpted pines × 4 layers) —
    trunk, four flat-shaded cones with staggered snow-cone caps, a gold/snow tip, and merino pom-pom ornaments;
  - **wool snowman** — three felt spheres, torus scarf + tail, top hat with band, coal eyes/buttons, carrot cone,
    twig arms, rotated toward the lane;
  - **three lantern posts** — post, arm, emissive amber glass box, cone cap, each with its own `PointLight`;
  - **five ribboned gifts**, a **five-stone stepping path**, a **seven-post railed fence** along the front rim and a
    **tiny cranberry sleigh with a gold parcel**;
  - **snowfall layer** — 900 `THREE.Points` flakes (custom radial canvas sprite) inside the dome, each with
    phase/speed/swirl metadata; looped fall + sinusoidal drift, swirling around Y on shake.
- **Pedestal** — `LatheGeometry` turned walnut profile (72 segments) in the configurator's default walnut
  `#2c1710`, two brass rings, a **curved brass plaque** (`CylinderGeometry` open segment + 1024×160 canvas texture:
  "NOËL & PINE · SAINTE-FLOCON · 1987" with star marks), snow ring on top, brass collar.
- **Studio table** — 5.4-unit circle receiving real shadows, plus a thin engraved ring around the pedestal.
- **Backdrop** — a 70-unit gradient sphere shader (top/mid/bottom + directional glow lobe), 520 stars, additive
  sun/moon sprite, `FogExp2`, PMREM `RoomEnvironment` for brass/glass/wood reflections, ACES tone mapping.

**Lighting budget:** 1 hemisphere, 1 shadow-casting directional sun/moon (1024² PCF soft, ortho ±4.4), 1 rim
directional, 4 warm point lights (cabin + 3 lanterns), emissive window/lantern/twinkle materials.

**Season Swap — Daylight Alpine ⇔ Lantern Eve** (header segmented toggle and drawer):

| | Daylight Alpine | Lantern Eve (default) |
| --- | --- | --- |
| Backdrop | `#1c5b7c → #6fa8c2 → #cfe6ef` + strong sun glow | `#04130f → #082018 → #10362b` + cool moon glow |
| Hemi / sun / env | 1.2 / 3.1 `#fff5e2` @ (5.4, 8.6, 4.4) / 0.5 | 0.44 / 0.66 `#b9d4ff` @ (−4.6, 7.6, 3.2) / 0.2 |
| Lamps (cabin + lanterns) | 0.35 / 0.35 | 1.75 / 2.6 |
| Window / lantern / twinkle emissive | 0.85 / 0.7 / 0.75 | 2.6 / 2.1 / 1.5 |
| Stars / sun sprite | 0 / 0.95 | 0.95 / 0 |
| Dome tint / alpha / fresnel | `#e9f6fa` / 0.13 / 2.4 | `#a9d8e8` / 0.15 / 2.9 |
| Table | `#c9dfe9` | `#0a2019` |

Every value is interpolated per frame with exponential damping (`seasonNow → seasonTarget`), so swapping seasons
is a visible dawn/dusk cross-fade in the 3D stage; `html[data-season]` flips the `<html>` attribute and the
configurator preview gradient at the same moment. In reduced-motion mode the swap is instant.

**Shake the globe** — the hero's text button (or `window.__noel.shake()`) sets a decaying impulse: the snow
swirls around Y, the globe wobbles on Z/X for ~0.7 s, and the music box plays a rising glissando if sound is on.

**Exploded assembly offsets:** village +1.18, snow layer +2.24, dome +3.32 world units (×0.84 on portrait
phones), with small counter-rotations per layer. Driven purely by scroll (`easeInOutCubic(asmP / 0.58)`), damped
so it settles smoothly and reverses exactly.

**Reduced motion (`prefers-reduced-motion: reduce`):** time freezes at `t = 0` — no snow drift, no smoke, no
twinkle, no auto-spin, no pointer parallax, no CSS transitions (media query), instant camera & explode targets.
Scrolling still moves the camera through the fly-through and the exploded assembly; the page stays fully usable
and all states remain reachable.

**Performance:** single WebGL context, pixel ratio capped at 1.6, shadows 1024², ~249 draw calls, ~44k
triangles, 16 programs. The canvas stops rendering entirely once scrolled past the assembly section.

---

## 6. Features and interactive components

### 6.1 Header, navigation and mobile drawer

- Fixed 76 px header (64 px mobile): brand mark + wordmark, five anchor links (The world → `#fly`, Atelier, Gifts,
  Configurator, Visit), Season Swap segmented control, **Chime off/on** toggle, "Commission a piece" CTA.
- ≤1120 px: nav, season switch, CTA and chime label collapse into the **hamburger drawer** (full-height
  right-side panel): five large Fraunces links, Season Swap, music-box button, commission CTA, address + hours.
  Closes on Escape, backdrop click, close button or any link (with focus returned to the burger and body scroll
  restored). Drawer is `overflow-y: auto` inside `100dvh`, so it scrolls in 844×390 landscape; there the footer
  note is hidden and links tighten to 1.25 rem.
- A visible `Skip to the winter shelf` link appears on first Tab.

### 6.2 The twelve 3D-flip gift cards (`#gifts`)

Each card is a single `<button aria-pressed>` with two 3D faces (`backface-visibility: hidden`, `rotateY` ±180°,
0.78 s cubic-bezier flip). Front: verified Pexels photo, gradient shade, category, name, "€price · spec", and a
"Flip for the story" pill. Back: category + No., name, 2-sentence story, four bullet specs, price and "Turn back".
Filter chips (All 12, Wood 4, Glass 2, Snowglobes 1, Wool 3, Gifting 2) reset flips; on mobile the bullets are
hidden and cards use a 4:5.55 ratio so the back always fits. Keyboard: Tab to a card, Enter/Space flips.

| No. | Name | Craft | Price | Spec | Pexels photo id |
| --- | --- | --- | --- | --- | --- |
| 01 | Marten the Fir-Carver | Wood | €68 | Lime wood, mineral paint · 14 cm | 29700615 |
| 02 | Paint Bench Baubles | Wood | €44 | Set of four, hand-painted pine | 6163742 |
| 03 | Ski-Run Nutcracker | Wood | €112 | Turned birch, wool hat · limited to 40 | 41745653 |
| 04 | Colonel Noix Nutcracker | Wood | €148 | Maple, brass buttons · 34 cm | 14145372 |
| 05 | The Glassblower's Globe | Glass | €196 | Borosilicate, lamp-worked fir · made to order | 26832096 |
| 06 | Gold-Leaf Whisper | Glass | €54 | 24k gold leaf, hand-blown glass | 35279890 |
| 07 | Alpine Bakery Snowglobe | Snowglobes | €168 | Walnut base, music box · 18 cm | 3403893 |
| 08 | Maud the Felt Photographer | Wool | €58 | Merino felt, brass camera · 11 cm | 35112220 |
| 09 | Peace Dove | Wool | €36 | Cream felt, single stitch · hangs | 30027931 |
| 10 | The Woolly Twins | Wool | €74 | Pair, knitted wool · 16 cm | 34150240 |
| 11 | Twine & Rowan Parcel | Gifting | €42 | Gift box, wrapped by hand | 3298040 |
| 12 | Evergreen Table Wreath | Gifting | €88 | Fir, cedar, dried orange · 12 in | 29633906 |

All URLs are `images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg`
(pinned `&fm=jpg` so Chrome never receives AVIF).

### 6.3 Showcase — real photo + `rembg` cutout (`#atelier`)

- Backdrop: Pexels **5974028** (artisan tools and wooden shavings on a workbench, Ono Kosuki), 1600 px wide,
  `object-fit: cover`, rounded 26 px, deep-pine veil gradient, caption "No. 04 · Pull-along train — Curved on the
  bandsaw, finished with beeswax."
- Foreground: **wooden pull-along toy train**, Pexels **32721282** (Dijana Tandel, toy train on white), cut out
  locally with `rembg` 2.0.92 (`isnet-general-use`, 1100 px working size, connected-component cleanup, 3 px
  dilation) → `train-cutout.webp` 477×1100, 69.9 KB, **inlined as a data URI** in the app bundle. It floats
  above the photo (`height: 117%`, bottom −8 %), with two drop shadows, pointer tilt (`--mx/--my`) and scroll
  lift (`--sy`), disabled under reduced motion.
- Three craft notes below (Drawn, not sanded / Wool before plastic / One key, one tune).

### 6.4 Snowglobe & Gift Box Configurator Lab (`#lab`)

Two live SVG previews rendered from state (no reflow, no WebGL cost):

- **GlobePreview** — 460×456: radial halo, dome clip, snow bowl, scene-specific vector objects (Pine, Cabin,
  Snowman, Lantern, Gift), deterministic snow specks counted from the slider (`8 + snow% × 64`), glass gradient +
  rim + two highlight arcs, brass finial, pedestal with wood gradient + brass ring + engraved "NOËL & PINE" plaque,
  caption "Classic · Ø 18 cm · 1,232 flakes".
- **BoxPreview** — 240×230: isometric gift box with wrap pattern (dots/stars for Pine, Cranberry, Snow linen;
  stripes for Brass), ribbon bands on front/top/side, bow loops + tails, tilted "N&P" tag, caption.

| Group | Options (add-on price) |
| --- | --- |
| Interior scene | Village (included) · Pine Ridge (+€12) · Lantern Lane (+€16) · Toy Workshop (+€20) |
| Dome glass | Crystal (incl.) · Frosted (+€18) · Emerald (+€24) · Rose (+€24) |
| Snowfall | range slider 0–100 → `240 + round(snow × 16)` flakes (0 → 240, 62 → 1,232, 90 → 1,680, 100 → 1,840) |
| Pedestal | Walnut (incl.) · Smoked ash (+€10) · Brass-bound (+€26) |
| Globe size | Petite 12 cm (€148) · Classic 18 cm (€236, default) · Grande 24 cm (€328) |
| Gift box wrap | Pine paper (incl.) · Cranberry paper (+€4) · Snow linen (+€8) · Brass stripes (+€10) |
| Ribbon | Cranberry satin (incl.) · Brass twine (+€4) · Snow grosgrain (+€2) · Pine velvet (+€6) |

**Price formula:** `size.base + scene.add + glass.add + pedestal.add + 18 (gift box) + wrap.add + ribbon.add`.
Default Classic Village Crystal Walnut Pine/Cranberry = **€254**. Example Grande + Lantern Lane + Emerald + 90
snow = 328 + 16 + 24 + 0 + 18 + 0 + 0 = **€386**.
**SKU code:** `NP-{SI}-{SC}-{GL}-{PE}-{WR}-{RI}-{SNOW}` → e.g. `NP-CL-VI-CR-WA-PI-CR-62`.
The lab shows the code, a six-line readout and the estimate; "Add to commission" opens the order dialog carrying
the current build; "Reset to the Classic" restores `DEFAULT_CONFIG`. The preview panel's background flips cool
alpine blue in Daylight Alpine.

### 6.5 Custom order `<dialog>` (`OrderDialog.jsx`)

Native `<dialog>.showModal()` with `::backdrop` blur; closes on Escape (native `close` event syncs state),
backdrop click, close/cancel/back buttons.

- Fields: name*, email*, occasion (select), pieces (number 1–20), needed-by date (optional, `min = today`), note
  (optional, 400 chars), "Write to me when the winter edition opens" checkbox.
- Validation (inline `.field-error`, `aria-invalid`, `aria-describedby`, focus moves to first error): name ≥ 2
  chars, email regex, date not in the past, quantity integer 1–20, note ≤ 400 chars. Empty submit yields ≥ 2
  errors; `bad-email` yields "We need a valid email to reply to."
- Summary panel mirrors the configurator build (code, six lines, total, atelier contact). On mobile it moves
  above the fields via `order: -1`.
- Valid submit swaps to a confirmation state: check mark, "Noted in the order book, {first}.", reference
  `NP-YYYY-####` (random 4 digits), email, quantity, build summary, plus the honest line: "Preview build: this
  request was staged on the page only — no email was sent and nothing has been charged." Buttons: Back to the
  atelier / Start another request.

### 6.6 Opt-in Web Audio music box (`src/lib/musicbox.js`)

Nothing is created until the visitor presses **Chime off** (or the drawer's music-box button). `MusicBox` builds
one `AudioContext` on that gesture and renders a music-box tine from four sine partials (1×, 2×, 4.02×, 6.27×)
with fast attack and exponential decay:

- `enable()` → resumes and plays a 12-note original D-major phrase;
- `chime(n)` — single note + harmony on season swap, card flip, filter change;
- `gliss()` — quick 7-note run on Shake the globe;
- `tick()` — soft note on configurator changes;
- success phrase on order confirmation; `disable()` suspends the context. All calls are try/caught; no autoplay.

### 6.7 Visit & footer (`#visit`)

Shop & workshop address, winter hours (Tue–Sat 10–18, closed January), email/phone links, Winter 2026 book dates,
brand lockup, and small print that this is a preview template (no real orders, no customer data leaves the page)
plus photo/type credits.

---

## 7. Accessibility, semantics, privacy

- Landmarks: `header`, `nav` (Primary + Mobile), `main`, sections with `aria-label`/`aria-labelledby`, `footer`;
  skip link; `lang="en"`.
- All controls are real `<button>`/`<a>`/`<input>`/`<select>`/`<textarea>` elements with visible `:focus-visible`
  brass outlines; toggles use `aria-pressed`; the drawer is `role="dialog" aria-modal="true"` and returns focus;
  the order form is a native modal `<dialog>`.
- Decorative canvas is `aria-hidden`; the globe preview has a descriptive `role="img" aria-label`; card buttons
  carry full name + spec + price + action labels.
- `prefers-reduced-motion: reduce` honoured in both JavaScript (frozen clock, instant camera/explode/season) and
  CSS (transitions/animations disabled).
- No analytics, no cookies, no localStorage, no API keys, no third-party scripts. Fonts self-hosted; the only
  network requests are the 13 Pexels images (free licence) and the page's own bundle. The form never sends data
  anywhere.
- Colour is never the only signal (pressed/selected states also change fill, weight and label).

---

## 8. File structure

```
templates/noel-pine-3d-world/
├─ index.html                  title, meta, inline SVG favicon, #root
├─ package.json                react 18.3.1, react-dom 18.3.1, three 0.170.0, vite 5.4.21, @vitejs/plugin-react
├─ vite.config.js              base './', assetsInlineLimit 100M, manualChunks: three vendor chunk
├─ sandbox.config.json         {"template":"static"}
├─ README.md                   this file
└─ src/
   ├─ main.jsx                 mounts <App/>, imports fonts.css + base.css + sections.css
   ├─ App.jsx                  state: season, audio, cfg, orderOpen, scrollState; composes sections
   ├─ data/content.js          brand, 12 gifts, chapters, assembly layers, craft notes, CONFIG, pricing, NAV
   ├─ lib/
   │  ├─ world.js              Three.js r170 snowglobe world: scene, season lerp, camera acts, snow, explode
   │  └─ musicbox.js           opt-in Web Audio music box
   ├─ components/
   │  ├─ WorldStage.jsx        mounts canvas + world, syncs season/reduced/scroll progress, window.__noel debug
   │  ├─ Header.jsx            nav, season switch, chime, CTA, mobile drawer
   │  ├─ Hero.jsx              bottom editorial bar, telemetry, shake button
   │  ├─ Showcase.jsx          photo + rembg cutout + tilt/parallax + craft notes
   │  ├─ Gifts.jsx             12 flip cards + filters
   │  ├─ Configurator.jsx      GlobePreview + BoxPreview SVGs + option rows + price/SKU
   │  ├─ OrderDialog.jsx       native <dialog> form, validation, confirmation
   │  ├─ Visit.jsx             visit grid + footer
   │  └─ Icons.jsx             inline SVG icons
   ├─ styles/
   │  ├─ fonts.css             6 @font-face rules (inlined at build)
   │  ├─ base.css              tokens, reset, buttons, header, drawer, reduced-motion
   │  └─ sections.css          hero, fly, assembly, showcase, gifts, lab, dialog, visit, responsive
   └─ assets/
      ├─ fonts/                fraunces-var, switzer-400/500/600, commit-400/700 (.woff2)
      └─ train-cutout.webp     rembg cutout of Pexels 32721282 (477×1100, 69.9 KB)
```

Routing is single-page anchors; no router, no extra pages.

---

## 9. Run, build, deploy

```bash
cd templates/noel-pine-3d-world
npm install
npm run dev        # Vite dev server
npm run build      # -> dist/ (text-only: fonts + cutout inlined as data URIs)
npm run preview
```

Deploy to CodeSandbox: POST `{ "files": { "<path>": { "content": "<text>" } } }` to
`https://codesandbox.io/api/v1/sandboxes/define?json=1` including `sandbox.config.json` =
`{"template":"static"}`. Do **not** upload `package.json`, `vite.config.js` or `node_modules` — the Define API is
text-only and a bundler template would break the static MIME types. The deployed bundle is 5 text files /
1,230,651 characters (sandbox `v4y2v6`).

Debug hooks (read-only, used by verification): `window.__noel.getState()` → `{act, heroP, flyP, asmP, exploded,
season, seasonMix}`, `window.__noel.shake()`, `window.__noelUi.getSummary()`, `html[data-season]`,
`html[data-reduced]`, `html[data-webgl]`.

---

## 10. Verification

Run locally against `dist/` (Playwright + headless Chromium with SwiftShader) and again against the live sandbox
`https://v4y2v6.csb.app/`. Scripts live in `noel-pine-verify/` (`verify.mjs`, `deploy.py`, `verify-local-*.json`,
`verify-live-*.json`).

| Profile | Viewport | Checks |
| --- | --- | --- |
| Desktop | 1440×900 | WebGL on, hero overflow 0, Season Swap both ways, Shake impulse, Chime on/off, 3 fly-through chapters, assembly layer reveal + exploded ≈ 1, 12 gift images naturalWidth > 0 (14 imgs incl. showcase photo + cutout), card flip + back story + flip back, filter Wool → 3 / All → 12, configurator price €254 → €386 + SKU + slider 1,680 flakes, dialog opens with summary, empty-submit validation, email validation, valid submit → `NP-2026-####`, close, full-page overflow 0, 0 console/page errors |
| Mobile | 390×844 | hero overflow 0, drawer open / Escape / season day / night / nav link scrolls to Gifts and closes, fly + assembly screenshots, assembly overflow 0, 12 images, flip card, configurator SKU updates, order dialog open/close, full overflow 0, 0 errors |
| Landscape | 844×390 | hero overflow 0, drawer opens + `overflow-y: auto`, fly + assembly + gifts + lab screenshots, overflow 0, 0 errors |
| Reduced motion | 1440×900 | `data-reduced="1"`, hero overflow 0, exploded state still reachable via scroll, card still flips, 12+ images loaded, overflow 0, 0 errors |

**Result:** local 55/55 checks pass (desktop 28 · mobile 14 · landscape 6 · reduced 7); live sandbox
`https://v4y2v6.csb.app/` 55/55 checks pass with 0 failures, 0 horizontal overflow at every viewport, and 0
application console/page errors. Live sandbox host noise (CodeSandbox's preview phishing probe
`/api/v1/sandboxes/.../phishing`, 400) is filtered; no application errors are filtered. Deliverable screenshots:
`downloads/noel-pine-3d-world-live.png` (live hero, Lantern Eve) and `downloads/noel-pine-3d-world-gifts.png`
(live gifts shelf).

---

## 11. Photography credits (Pexels licence — free to use, no attribution required)

| Use | Pexels id | Photographer |
| --- | --- | --- |
| Showcase workshop bench with shavings | 5974028 | Ono Kosuki |
| Removed-background pull-along train (cutout source) | 32721282 | Dijana Tandel |
| Marten the Fir-Carver | 29700615 | Santiago Manuel De la Colina |
| Paint Bench Baubles | 6163742 | Marko Klaric |
| Ski-Run Nutcracker | 41745653 | Michelle Davison |
| Colonel Noix Nutcracker | 14145372 | Mathias Reding |
| The Glassblower's Globe | 26832096 | Beth Fitzpatrick |
| Gold-Leaf Whisper | 35279890 | Sóc Năng Động |
| Alpine Bakery Snowglobe | 3403893 | lil artsy |
| Maud the Felt Photographer | 35112220 | CE Castillo |
| Peace Dove | 30027931 | Lydia Griva |
| The Woolly Twins | 34150240 | Just Jus |
| Twine & Rowan Parcel | 3298040 | Lucie Liz |
| Evergreen Table Wreath | 29633906 | Sueda Dilli |

---

## 12. What can be done with it — cross-profession remix guide

The architecture is a reusable shell: *one full-bleed Three.js hero stage + three scroll acts + a cutout showcase +
a flip-card catalogue + a live configurator + a validated `<dialog>` order form.* Swap the 3D set-piece, the
catalogue data and the configurator options, and it fits:

- **Cafés, bakeries, chocolatiers, patisseries** — replace the snowglobe with a rotating cake-glaze, coffee
  roaster drum or chocolate tempering bowl; flip cards become a 12-item pralines or pastry menu with allergens;
  configurator = gift hamper builder (box size, ribbon, note card) with live price.
- **Doctors, dentists, physiotherapists, psychologists** — the same stage with a calm anatomical model or a
  therapy-room diorama; flip cards = treatment or service cards; configurator = appointment or care-plan builder;
  `<dialog>` = intake form with validation.
- **Architecture, interior design, construction studios** — exploded assembly becomes a building section (slab,
  frame, façade, roof); fly-through dives through a room; flip cards = 12 projects; configurator = material and
  finish board.
- **Hotels, ski chalets, travel operators** — the 3D stage becomes a resort/mountain diorama; Season Swap turns
  summer ⇄ winter; flip cards = rooms, suites and packages; configurator = stay builder (nights, board, add-ons);
  `<dialog>` = booking request.
- **Agencies, SaaS, studios** — stage = product assembly (device, screens, layers); flip cards = case studies or
  plans; configurator = plan builder with live price; `<dialog>` = demo request.
- **Jewellers, watchmakers, fragrance houses** — stage = a gemstone, a movement or a flacon; configurator =
  metal × stone × engraving; the SKU code and € readout come directly from `priceFor`.
- **Schools, museums, libraries** — stage = a seasonal diorama or artifact; flip cards = exhibits; `<dialog>` =
  school-group booking.
- **Charities and holiday campaigns** — configurator = donation/tier builder; flip cards = gift stories; the
  opt-in music box and Season Swap give a festive without kitsch tone.
- **Florists, gift shops, makers' markets** — reuse the 12-card flip shelf and wrap/ribbon configurator almost
  unchanged; swap only the photo set.

Change points: `src/data/content.js` (all copy, gifts, options, prices, nav), the `SEASON` table + builder
functions in `src/lib/world.js` (palette and set-piece), the two SVG preview components in
`src/components/Configurator.jsx`, and the CSS tokens at the top of `src/styles/base.css`.

---

## 13. Search keywords & typo aliases (for the site's typo-tolerant search)

**Primary:** noel and pine, noël & pine, noel pine template, winter toymaker website, snowglobe website template,
3d snowglobe website, snow globe 3d template, christmas toymaker, holiday gifting atelier, tactile winter world,
three.js christmas template, three.js snowglobe, vite three.js template, 3d winter world website, holiday gift
shop template, christmas gift cards flip, snowglobe configurator, gift box configurator, christmas order form
dialog, day night season swap, lantern eve, daylight alpine, music box web audio.

**Feature keywords:** full-bleed three.js hero, bottom editorial bar hero, scroll camera flythrough, exploded
snowglobe assembly, exploded view scroll, 3d flip cards, flip card catalogue, filterable gift grid, interactive
configurator, svg product preview, live price calculator, sku builder, native dialog form, form validation,
opt-in web audio, prefers-reduced-motion, self-hosted woff2, fraunces switzer commit mono, rembg cutout hero,
transparent cutout showcase, pexels photography, static csb.app deploy, codesandbox define api, pine and
cranberry palette, deep pine green, snow white, cranberry red, brass gold, winter 2026, christmas 2026, xmas.

**Spelling & typo aliases:** noel, noël, noël and pine, nöel, nole, noen, noell, noels, noelpne, noelandpine,
noel-pine, noêl, noêl & pine, pine & noel, noel and pines, noel pine 3d, noel pine 3d world, noel-pine-3d-world;
snowglob, snowglobe, snow globe, snowglobe 3d, snowglobe three, snowglobe three.js, snowglobe threejs, snowglow,
snowglboe, snowgolbe, snowglobes, snow dome, snowdome, snowball globe, glass globe website, water globe; christmas,
chrismas, chirstmas, christmast, xmas, x-mas, cristmas, cristmas tree, chrismass, chritmas, festiv, festive, xmass
template, holiday, holliday, hoiday, winter, wintr, wnter, wintet, weinter, alps, alpine, alpin, alpne; toymaker,
toy maker, toymakar, toy-maker, toy shop, toyshop, toy store, toy-store, wooden toys, wood toys, nutcracker,
nutckracker, nutracker, snowman, snowmen, snow man, wool felt, felt ornaments, ornament, ornamant, ornaments,
handmade gifts, handcrafted, hand crafted, gift shop, gift atelier, gifting, holiday gifting, gift ideas,
present ideas, xmas gifts, christmas gifts; three.js, threejs, three js, three-js, 3js, webgl, webgl template,
webgl website, 3d website, 3d template, 3d web, 3d world, 3d scene, interactive 3d, 3d scroll, scroll
animation, scroll website, parallax 3d; flip card, flipcard, flip-cards, 3d flip card, 3d card flip, css flip card,
card flip, product cards, product grid, gift cards, gift card grid, catalog, catalogue, lookbook; configurator,
configurater, configurater lab, config lab, product configurer, customizer, customiser, customizer website,
customizer template, snowglobe builder, snow globe builder, gift box builder, gift wrap, gift wrapping, giftbox,
ribbon, wrapping, builder, quote calculator, price calculator, estimate, sku; order form, orderform, commision,
comission, commision form, commition, custom order, custom order form, booking form, request form, dialog form,
html dialog, modal form, popup form, enquiry form, inquiry form; music box, musicbox, web audio, webaudio,
webaudio api, sound toggle, opt in audio, jingle, chime, carol; season swap, day night toggle, day/night mode,
theme swap, lantern, lanterns, fairy lights, twinkle lights, warm glow; rembg, remove background, cutout, cut out,
transparent png, transparent webp, cutout hero, cutout product, floating product; vite, vite template, react
template, react 18, react three, codesandbox, code sandbox, csb.app, static sandbox, define api, live preview, deploy
static; template, templete, templat, tempalte, temlate, themeplate, web template, website template, landing page,
landingpage, one page, single page, storefront, online shop.

**Negative-intent words (this is NOT):** not a left-text right-image hero, not a warm cream template, not a
picture-above-text card grid, not a generically generated scene — a procedural Three.js world with real Pexels
photography and a locally cut-out photo object.

---

## 14. Known limits and notes

- The atelier, people, address, phone, email, prices and availability are fictional template content.
- The order form validates and confirms locally; it does not send email or take payment (stated in the dialog and
  footer). Wiring it to a real inbox or form endpoint is a single `submit()` change.
- Gift photos load from `images.pexels.com`; if Pexels is unreachable the cards still flip and show their
  gradient back, and the showcase cutout (inlined) still renders.
- No `.zip` archive is produced for this build (per the brief); source lives in `templates/noel-pine-3d-world/`.
