# Bellini Brass — 3D Dual-Boiler Espresso Machine Configurator & Café Profile (Template #181)

A working product page for a fictional Milanese espresso manufacturer: a sculpted, fully procedural **3D dual-boiler espresso machine** sitting on a honed slate counter, rendered live in the browser with seven stacked rendering layers. Visitors choose the body finish, the wood, the gauge trim and the power supply; the machine on the stage changes in real time, the estimate updates, the specs table highlights their supply, and they can book a bench demo or ask a dealer for a quote.

| | |
|---|---|
| **Live site** | https://vjgqxl.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/vjgqxl |
| **Sandbox ID** | `vjgqxl` (static template, 4 files, ~1.0 MB text-only bundle) |
| **Stack** | Vue 3.5 (`<script setup>`) · Vite 5.4 · Three.js r170 · lucide-vue-next · self-hosted WOFF2 (inlined) |
| **Template number** | #181 |
| **Audiences** | `shop`, `business`, `collector`, `professional` |
| **Sound** | none — zero AudioContext / media calls by design |
| **Theme** | dark slate steel + brushed brass (no pure black `#000`, no warm cream, no terracotta) |

---

## Why this page exists

Café owners, specialty roasters and home-espresso enthusiasts comparing dual-boiler machines are asked to pick between finishes, woods, trim packages and electrical supplies that only exist as swatches in a PDF. Bellini Brass turns that into a page they can actually use:

- **See the exact machine they are pricing.** Every option is a live material swap on the 3D model (brushed stainless / matte emerald powder-coat / midnight cobalt / aged copper; walnut, natural oak or smoked oak handle, paddle and steam knobs; brass, chrome or black-PVD bezels, belt and group hardware), not a static render.
- **Know the number while they choose.** The estimate is live (`$3,850`–`$4,680`) with a line-item breakdown, and one click copies a plain-text build specification for email or a dealer conversation.
- **Understand what is inside before paying.** An exploded cutaway lifts the cup warmer, slides the font panel away, ghosts the case and floats the two copper boilers, the PID board and the rotary pump into view with callout plates.
- **Match the machine to the bar.** A specs table (10 rows × 3 supply columns) and a café-readiness line highlight the chosen supply — 110 V · 15 A for a home bar, 220 V · 13 A for the standard European/Asian kitchen supply, or 220 V · 16 A Café for a 3 kW element that reaches ready in 7 minutes.
- **Look after it.** A barista maintenance journal explains the service calendar, common faults, and a 9-point checklist that is saved to `localStorage` so it survives a reload.
- **Ask for a quote or a demo.** A validated form returns a `BB-26-####` reference, opens a pre-filled `mailto:hello@bellinibrass.example` draft, and copies a summary.

In short: why — a configurator that is a real tool rather than a showcase; what — one calm 3D stage and five usable sections; how — everything below.

---

## What is on the page

| Section | What the visitor gets | Where |
|---|---|---|
| **Hero stage** | Full-bleed 3D machine on the slate counter, one headline ("Built like an *instrument.*"), one line of copy, one CTA ("Configure yours"). Nothing else floats over the stage. A quiet `Studio` pill in the top bar opens the lighting/render panel on demand. | `App.vue`, `HeroStage.vue`, `three/bellini.js` |
| **Configure** | Four option groups — **Body finish** (4), **Wood** (3), **Gauge trim** (3), **Power supply** (3) — with colour swatches / grain chips, per-option notes, a live build list and **Est. price**, a "Copy build spec" button and a "Book a bench demo" CTA. On desktop the sheet sits in the right column while the 3D stage stays pinned and narrows to make room. | `Configurator.vue` |
| **Exploded cutaway** | Opens by itself as the reader scrolls into its sheet (or with the toggle). Parts: **Brew boiler** 0.8 L copper, **Steam boiler** 1.6 L copper (with sight glass), **PID controller** (dual probe ±0.25 °C), **Rotary pump** (9 bar, adjustable), **Copper lines** (hand-bent). The front assembly (gauges, knobs, group head, portafilter, brew paddle) slides forward and left and its faceplate turns to glass; the cup warmer lifts; both wands slide outward; an emerald under-light lifts the interior. | `CutawayPanel.vue`, `machine.js` (`setCutaway`) |
| **Specs & café readiness** | Segmented supply control that is the same state as the configurator's power supply. 10-row comparison table across `110 V · 15 A`, `220 V · 13 A`, `220 V · 16 A Café`; the chosen column is highlighted and marked "Your build". A readiness line summarises the chosen supply (espresso output per hour, element power, warm-up from cold). Four chassis notes follow. | `SpecsSection.vue`, `data/espresso.js` (`SPEC_ROWS`) |
| **Barista maintenance journal** | Four "own it" facts (backflush, group gasket, water filter, descale), a service-plan table (daily → yearly), a troubleshooting table (weak shot, weak steam, temperature drift, leaking wand) and a **9-point checklist** with a progress bar and completion count, persisted in `localStorage['bellini-espresso.journal']` (a JSON array of ticked ids) with a "Reset list" action. | `JournalSection.vue` |
| **Dealer quote / bench demo** | Form: name, email, city (showroom), preferred date, time slot, enquiry type, optional notes. Client-side validation with inline errors and focus management. On submit: a `BB-26-####` reference, a summary card, a `mailto:hello@bellinibrass.example` link with the full request pre-filled, a "Copy summary" button and "Start another request". | `DealerSection.vue` |
| **Studio drawer** | Quiet panel behind the top-bar pill: 4 lighting looks (Studio Steel, Emerald Bar, Roastery Morning, Evening Lounge), 4 camera views (3/4, Front, Steam side, Top), 2 motion switches (Gauge needles, Brew light) and the **7 render layers** with on/off switches and one-line descriptions. Closes on Escape/close button and returns focus to the pill. | `StudioDrawer.vue`, `drawer.css` |
| **Footer** | Wordmark, the five section links and the template credit line. | `SiteFooter.vue` |

### Configurator price matrix

| Group | Option | Price delta | Notes |
|---|---|---|---|
| Base | Dual-boiler chassis | **$3,850** | brushed stainless body, European walnut, brushed brass, 220 V · 13 A included |
| Body finish | Brushed Stainless | +$0 | hand-brushed 304 steel, soft sheen |
| | Matte Emerald | +$320 | powder-coated steel, deep matte green with a low sheen |
| | Midnight Cobalt | +$360 | deep blue enamel lacquer, high gloss |
| | Aged Copper | +$520 | hand-treated patinated copper |
| Wood | European Walnut | +$0 | oiled dark walnut |
| | Natural Oak | +$110 | soaped pale oak |
| | Smoked Oak | +$180 | fumed, dark, straight grain |
| Gauge trim | Brushed Brass | +$0 | arcade brass |
| | Polished Chrome | +$60 | mirror chrome |
| | Black PVD | +$130 | black physical vapour deposition |
| Power supply | 110 V · 15 A | +$0 | 1400 W element, 14 min warm-up, ~60 cups/hr |
| | 220 V · 13 A | +$0 | 2300 W element, 9 min warm-up, ~90 cups/hr (default) |
| | 220 V · 16 A Café | +$0 | 3000 W element, 7 min warm-up, ~130 cups/hr |

Minimum build **$3,850**, maximum build (Aged Copper + Smoked Oak + Black PVD) **$4,680** — every combination stays inside the advertised range. The default build is Brushed Stainless · European Walnut · Brushed Brass · 220 V · 13 A = `$3,850`.

---

## How it works

### 1. The 3D stage (`src/three/`)

- **`machine.js` — the procedural espresso machine (≈184 meshes, ~64k triangles).** Every part is generated from geometry and canvas textures; there are no model files and no bitmap images anywhere in the build:
  - **Base** — gunmetal plinth, drip tray with 19 rounded slats over a catch basin, brass belt line wrapping the base and the top plate, rubber feet.
  - **Body shell** (`bodyShell`) — a rounded metal slab behind the front panel; it and the faceplate (`fasciaShell`) share the finish material and clone it so both can turn to glass in the cutaway.
  - **Fascia** — badge plate "BELLINI BRASS / DUAL BOILER · MILANO", two working **pressure gauges** (0–16 bar brew dial with green zone, 0–3 bar steam dial) with brass bezels and live needles (hub-rotated, ±16.9° at 9 bar and −21.6° at 1.26 bar), **PID readout** (`93.0 °C`), power rocker with emerald pilot LED, two brass control knobs with position notches, warm LED bar, **E61-style group head** with chrome dome, hex nut and spouts, **portafilter** (steel basket + turned walnut handle) locked at −0.52 rad, and a **brew paddle**.
  - **Top** — cup-warming tray, tubular rail and two ceramic demitasse cups (lathe geometry, dark coffee surface, saucer shadows).
  - **Wands** — right **steam wand** (Catmull-Rom tube, rubber grip, two-hole tip with a `wandTip` anchor that feeds the steam particles) and left **hot-water wand**.
  - **Internals** (hidden until the cutaway): two **copper boilers** (brew 0.8 L at x −0.7, steam 1.6 L with sight glass at x 0.68), **PID board** with chips and pin headers, **rotary pump** (brass head, steel motor, rubber mount band), four hand-bent **copper pipes** (brew boiler → group, steam boiler → wand valve, bypass hose), four callout label sprites.
  - `applyFinish() / applyWood() / applyTrim()` swap colours, roughness, metalness, clearcoat and textures live; `setPBR(false)` falls back to non-PBR Lambert materials (the PBR layer switch); `setCutaway(t)` drives the whole explode with a smoothstep ease.
- **`bellini.js` — the stage engine.** Renderer (ACES/AgX via `GradeShader`, antialias off + pixel-ratio clamp, `preserveDrawingBuffer` for screenshots), `EffectComposer` → `RenderPass` → `UnrealBloomPass` → `GradeShader` → `OutputPass`. Owns the camera rig (spring toward `wantAz/wantR`, three aspect profiles: portrait / square / landscape / desktop, view presets `hero / front / steam / top / cutaway`), orbit drag, wheel zoom, double-click reset, hover/focus freeze, reduced-motion snap, context loss/restore recovery (rebuilds the PMREM env, re-bumps every material/texture, re-sizes the composer), and exposes `window.__bellini` (`setEffect`, `setFinish`, `setWood`, `setTrim`, `setSupply`, `setLook`, `setCamera`, `setPanel`, `setCutaway`, `setBreath`, `setPaused`, `setFrozen`, `snapCutaway`, `renderNow`, `getDebug`, `dispose`) plus `window.__belliniReady`.
- **`environment.js` — procedural HDRI.** A small studio scene (white softbox strips, warm floor bounce, cool rim wall) is baked once with `PMREMGenerator` into an environment map; no `.hdr` file is fetched.
- **`grade.js` — colour grading.** One `ShaderMaterial` that blends **ACES Filmic** and **AgX** tone curves (`uTone`), exposure, lift/gamma/gain tint, saturation, vignette, film grain and an 8×8 Bayer dither; each lighting look sets its own tone blend.
- **`effects.js` — atmosphere.** GPU `Points` steam (200 particles, analytic curl-based drift in the vertex shader, soft radial falloff, rising from the steam-wand tip), a 3-sheet volumetric fog haze (FBM shader planes around the machine), and two soft overhead light shafts behind the top rail.
- **`textures.js` — canvas textures.** Brushed-metal normal/roughness maps, honed-slate counter texture, baked contact-shadow blob, gauge dial faces, badge, PID display, wood grain and label plates.

### 2. The seven real-time rendering layers

All seven are on by default, switchable one by one in the Studio panel, and each one produces a measurable pixel change on the stage (local & live runs at 1440×900, diff = share of stage pixels changed by more than 16/255):

| # | Layer | What it is | Where it lives | Off → on diff (`pct`, `meanAbs`) |
|---|---|---|---|---|
| 1 | **PBR materials** | Physically based metals, powder-coat, clearcoat lacquer, enamel and oiled wood with brushed normal/roughness maps and per-finish roughness / metalness / clearcoat; toggling swaps to plain Lambert materials | `machine.js` `applyFinish`, `setPBR` | **31.66 %** (23.1) |
| 2 | **Soft shadows** | 2048 px PCFSoft key-light shadow map (re-rendered only when the build or cutaway changes) + baked contact AO under the base | `bellini.js` lights, `textures.makeContactShadow` | **0.24 %** (0.18) |
| 3 | **Procedural HDRI** | PMREM-baked studio softbox environment; toggling removes `scene.environment` and drops env reflections | `environment.js` `buildStudioEnv` | **31.20 %** (20.5) |
| 4 | **Planar reflection** | `Reflector` mirror plane under the counter, blended by a custom shader (vertical fade + radial alpha) beneath the slate overlay | `bellini.js` `createReflector` | **18.59 %** (4.8) |
| 5 | **Volumetric steam / fog haze** | FBM haze sheets + `scene.fog` + overhead light shafts | `effects.js` `createHaze`, `createShafts` | **17.57 %** (8.2) |
| 6 | **GPU steam particles** | 200-point `Points` plume from the wand tip | `effects.js` `createSteam` | **50.16 %** (22.3) |
| 7 | **Colour grading** | ACES ↔ AgX tone blend, exposure, saturation, vignette, grain, dither, Unreal bloom | `grade.js` `GradeShader`, `applyGradeFlags` | **59.41 %** (23.7) |

Also measured in the same run: lighting look swaps (Emerald Bar **49.59 %**, Evening Lounge **29.72 %** vs Studio Steel) and the Top camera view (**80.89 %**).

### 3. Desktop scroll choreography

On screens ≥ 921 px the stage is `position: sticky` inside `.showroom`; the configurator and cutaway sheets scroll over it in the right column (`--cfg-w: clamp(404px, 36vw, 500px)`).

1. **Hero** — stage full width, copy bottom-left, camera offset right (`tx = −1.0`).
2. **Configure** — when the configurator reaches the top of the viewport (`rel > 18`), `.showroom` gets `.is-config`: the stage narrows to `100% − --cfg-w`, the hero overlay fades and goes `inert`, the camera recentres, and a small build tag appears top-left.
3. **Cutaway** — the cutaway sheet follows directly under the configurator; when its top passes 52 % of the viewport height the cutaway opens automatically (toggle or scrolling back closes it).
4. **Specs → Journal → Dealer → Footer** — normal document sections.

On phones/tablets (≤ 920 px) and in the no-WebGL fallback the stage is not pinned: the hero is a 100 svh block, the sheets flow below it, and the cutaway is opened with the toggle — which scrolls back to the stage, shows a bottom bar ("Cutaway open — brew boiler, steam boiler, PID, rotary pump · Close"), and closes again to return the reader to the sheet. The cutaway only auto-cancels once the stage has actually been seen and the reader scrolls past it.

### 4. State, persistence and accessibility

- Build state lives in `espresso.js` (`DEFAULT_BUILD`, `FINISHES`, `WOODS`, `TRIMS`, `SUPPLIES`, `buildTotal`, `buildSentence`, `buildSpecText`) and is shared by the configurator, stage tag, specs table, dealer form and copy actions — switching supply in the specs section moves the segmented control in the configurator and vice-versa.
- Checklist state: `localStorage['bellini-espresso.journal']` holds a JSON array of ids (`backflush`, `gasket`, `filter`, `descale`, `screen`, `wand`, `resin`, `seals`, `pressure` — 9 items); "Reset list" removes the key.
- All controls are real `<button>`s with `aria-pressed` / `aria-checked` / `aria-expanded`, the Studio drawer uses `inert` + focus return, the mobile menu closes on Escape / outside click / navigation, form errors use `aria-invalid` + `aria-describedby` and focus the first invalid field, the success panel receives focus on submit.
- `prefers-reduced-motion: reduce`: no idle loop at all — the stage renders only when state changes (camera snaps, cutaway snaps, needles are static), CSS transitions collapse to 0.01 ms.
- Target sizes: every interactive control is at least 44 px tall.
- No-WebGL fallback (`/?no3d` or a WebGL creation failure): an inline SVG elevation of the machine follows the same finish/wood/trim state (plus a cutaway overlay with the four internal parts and labels) — still fully interactive.
- Strictly zero audio: no `AudioContext`, `<audio>`, `<video>` or media playback (asserted by the harness).
- Zero external requests at runtime: fonts are WOFF2 data URIs, no CDN, no analytics, no images.

### 5. File map

```
templates/bellini-espresso-3d-vue/
├── index.html                  theme colour #1A1E24, inline SVG favicon, title
├── vite.config.js              base './', cssCodeSplit false, assetsInlineLimit 4 MB
├── sandbox.config.json         {"template":"static"}
├── package.json                vue 3.5.13 · three 0.170.0 · lucide-vue-next · vite 5.4.21
└── src/
    ├── main.js                 waits for document.fonts, mounts App
    ├── App.vue                 top bar, hero stage, scroll act machine, sheets, sections, mobile menu, cutaway bar
    ├── assets/fonts.css        Bodoni Moda (500/600 + italic 500), Switzer (400–700), Geist Mono (400–600) as data URIs
    ├── data/espresso.js        brand copy, options, price helpers, spec table, looks, effects list, journal content, cities
    ├── three/
    │   ├── bellini.js          stage engine: renderer, composer, camera rig, reflector, lights, input, API
    │   ├── machine.js          procedural espresso machine + explode + callouts
    │   ├── environment.js      PMREM studio environment
    │   ├── grade.js            ACES ↔ AgX grading shader
    │   ├── textures.js         canvas textures (brushed maps, slate, contact, dials, badge, PID, wood, labels, backdrop)
    │   └── effects.js          steam Points, haze sheets, light shafts
    ├── components/
    │   ├── HeroStage.vue       canvas host, fallback switch, stage API wrapper
    │   ├── StaticMachine.vue   SVG fallback elevation (finish/wood/trim + cutaway overlay)
    │   ├── Configurator.vue    option groups, build summary, copy spec, CTAs
    │   ├── CutawayPanel.vue    toggle + five part cards
    │   ├── SpecsSection.vue    readiness line + supply-synced comparison table + chassis notes
    │   ├── JournalSection.vue  facts, service plan, troubleshooting, localStorage checklist
    │   ├── DealerSection.vue   validated form, BB-26 reference, mailto, copy summary
    │   ├── StudioDrawer.vue    looks, views, motion switches, 7 render layers
    │   └── SiteFooter.vue
    └── styles/                 base.css · showroom.css · sections.css · drawer.css
```

---

## Design system

- **Palette (60-30-10):** Slate Steel `#1A1E24` (≈60 % — page, stage background), Deep Espresso Slate `#252A32` / `#2B313A` (≈30 % — sheets, panels, cards), Brushed Brass `#C89B54` (with light `#DDB675` / deep `#A57B3B`) and Matte Emerald `#2C6B57` as the ≈10 % accents (primary CTA, selected states, small caps kickers, the emerald pilot LED and cutaway light). Supporting neutrals: `#E9EDF2` text, `#B9C2CD` secondary, `#8C97A6` muted. No pure black, no warm cream, no terracotta.
- **Type:** display — **Bodoni Moda** (500/600, italic for the accent word in the headline and "*Brass*"); body — **Switzer** (400–700); numerals/labels/kickers — **Geist Mono** (400–600, tabular figures for prices and specs). All three self-hosted.
- **Radical restraint hero:** clean top bar (wordmark, five text links, Studio pill) → quiet 3D stage → one headline → one line → one brass CTA. No camera pill stack, no HUD cards, no fake telemetry, no badges over the machine. Everything else lives behind scroll or the closed Studio drawer.
- **Motion:** 0.18–0.3 s state transitions, 0.12 s press-scale feedback on every button, spring camera (k 26, c 13.5), 0.55 s stage-width ease on act change, 5.2 s⁻¹ cutaway ease; all disabled under reduced motion.

---

## Verification

Playwright + headless Chromium (SwiftShader) harness in `/workspace/bellini-brass-verify/verify.mjs`, run against the live sandbox on the final build (`LIVE=1 BASE=https://vjgqxl.csb.app`).

| Suite (live) | Checks | Result | Console / page errors | External requests |
|---|---|---|---|---|
| desktop p1 — boot, hero, orbit/zoom/dbl-click, live needles, Studio (looks, views, motion switches), focus return, CLS | 60 | **60 / 60** | 0 | 0 |
| desktop p2 — seven render layers off → pixel diff → back on | 23 | **23 / 23** | 0 | 0 |
| desktop p3 — configurator: 4 finishes, 3 woods, 3 trims, supply; totals $3,850–$4,680; pixel diffs; copy spec; summary above the fold | 60 | **60 / 60** | 0 | 0 |
| desktop p4 — cutaway: auto-open on scroll, 5 parts, explode geometry, ghost shells, 4 labels, interior light, toggle close/open pixel diff, scroll-back collapse | 20 | **20 / 20** | 0 | 0 |
| desktop p5 — specs table + supply sync, journal + localStorage persistence across reload + reset, dealer validation / `BB-26-####` / mailto / copy summary / start another | 33 | **33 / 33** | 0 | 0 |
| mobile 390×844 — hero, menu, Studio bottom sheet, in-flow config, cutaway toggle → stage + bottom bar → close, specs inner scroll, journal, dealer | 41 | **41 / 41** | 0 | 0 |
| landscape 844×390 — compact hero, menu, Studio panel, config, sections | 29 | **29 / 29** | 0 | 0 |
| reduced motion — no idle loop, static needles, state changes still render + pixel diff | 31 | **31 / 31** | 0 | 0 |
| no-WebGL fallback (`/?no3d`) — SVG machine follows build + cutaway, Studio list, journal, dealer | 33 | **33 / 33** | 0 | 0 |
| **Total** | **330** | **330 / 330** | 0 | 0 |

- **CLS:** `0.0002` (live desktop p1, PerformanceObserver on `layout-shift`; budget < 0.02).
- **Horizontal overflow:** `0 px` at every scroll stop on every viewport (`scrollWidth == clientWidth`, no element crossing the right edge outside intentional inner scrollers — the specs table scrolls inside its own wrapper on phones).
- **Pixel diffs** (share of stage pixels changed > 16/255): finish swaps 12.7–14.5 % (emerald 14.52, cobalt 12.72, copper 12.69), wood swaps 0.84–0.91 %, trim swap 1.28 %, max build vs stock 53.87 %, cutaway toggle 39.43 %, FX toggles 0.24–59.41 % (table above), reduced-motion finish swap 11.69 %, reduced-motion cutaway 42.15 %, fallback SVG cutaway 13.58 %.
- **Save screenshots (live):** `downloads/bellini-espresso-live.png`, `downloads/bellini-espresso-cutaway.png`, `downloads/bellini-espresso-config.png`, `downloads/bellini-espresso-mobile.png`.
- **Build:** `npm run build` → `dist/index.html` 1.76 kB, `assets/style-*.css` 262 kB (177 kB gzip), `assets/index-*.js` 740 kB (208 kB gzip), 1,595 modules, no warnings.

### Honest caveats

- Verification ran in headless Chromium with **SwiftShader** (software GL), not on a hardware GPU. In the long capture sessions (120–230 s) the software GL occasionally dropped the context (~once per run at 1440×900); the engine's `webglcontextrestored` handler rebuilds the PMREM environment, re-uploads every texture and re-sizes the composer. A forced lose/restore cycle restores the stage pixel-for-pixel, and the suites passed through those events — but on one organic restore during rapid FX recompilation the canvas-texture faces (dials, badge, PID, wood) came back dark in that software-GL session. On hardware this path is not expected to trigger; treat mid-session context recovery as best-effort.
- Frame rate was not measured on a real GPU. First paint of the stage takes a few seconds under SwiftShader; the build is a single 740 kB JS bundle (208 kB gzip) with no code-splitting.
- `mailto:` and clipboard actions open the user's mail client / write to the clipboard; nothing is sent to a server — the dealer form is intentionally front-end only (no backend endpoint).
- Fictional brand and placeholder contacts: `hello@bellinibrass.example`, showroom cities Milano / Torino / London / Munich / New York / Mumbai / Singapore / Dubai / Sydney.
- The dial textures render bar numerals at 512 px; at close zoom the smallest tick labels soften slightly.
- Scroll-linked act changes depend on `scroll` events; browsers with kinetic scrolling update normally (tested with instant scrolls and smooth anchor scrolling in Chromium).

---

## Search keywords & typo-tolerant aliases

**Canonical:** Bellini Brass · template 181 · #181 · 3D dual-boiler espresso machine configurator · café profile · Vue 3.5 · Vite 5.4 · Three.js r170 · lucide-vue-next · procedural 3D product configurator · PBR materials · soft shadows · PMREM procedural HDRI · planar reflector countertop · volumetric steam haze · GPU points steam particles · AgX / ACES colour grading.

**Categories:** espresso machine configurator · coffee machine 3D model · dual boiler espresso · prosumer espresso machine · café equipment quote · coffee shop espresso machine · specialty coffee roaster · barista maintenance checklist · portafilter · E61 group head · PID controller · rotary pump · steam wand · pressure gauge · brushed stainless · matte emerald · midnight cobalt · aged copper · walnut · oak · smoked oak · brushed brass · polished chrome · black PVD · 110 V · 220 V · cup warmer · demitasse · drip tray · bench demo · dealer quote.

**Typo / misspelling aliases (search should still land here):** `espreso`, `espressso`, `expresso`, `espresto`, `espresso mashine`, `coffe machine`, `coffee masheen`, `cofee machine`, `coffie machine`, `coffe`, `cofee`, `barsta`, `baristaa`, `barisa`, `baristo`, `brista`, `3d modle`, `3d modell`, `3d modle config`, `configurater`, `configrator`, `configuer`, `configuretor`, `confirgurator`, `dual bolier`, `duel boiler`, `dual boyler`, `dualboiler`, `cafe`, `caffee`, `café`, `kaffee`, `kahve`, `kafe`, `coffe shop`, `coffeehouse`, `bellini`, `belini`, `belinni`, `bellinni`, `bellini brass`, `bellini braces`, `belini brs`, `vue 3d configurator`, `threejs espresso`, `three.js coffee machine`, `vue three.js template`, `webgl espresso`, `webgl coffee machine`, `procedural 3d product`, `hdri studio`, `pmrem`, `reflector floor`, `agx`, `aces`, `pbr metal`, `template 181`, `template181`, `tpl 181`, `#181`.

---

## Provenance

Built as template **#181** in the daily design-build wave (December 2026), in the house structure of the Veloce GT-9 template family, re-authored for a completely different product and palette: new 3D machine, new configurator logic, new pricing matrix, new specs / café-readiness table, new maintenance journal and checklist key, new dealer form, new typography (Bodoni Moda · Switzer · Geist Mono) and a new brass / emerald / slate-steel colour story. Hours of work: neither `notes.md` nor any `.zip` archive was touched by this build.
