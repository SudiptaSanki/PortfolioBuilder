# Lumen Atelier · v2 — Collector & Print-Edition Studio Profile (Template #175, rebuild)

**A usable collector profile wrapped around the v1 seven-effect 3D foil card stage.** Flip any card in the studio to open its edition sheet, choose framing and finish with a live price estimate, keep a collector vault that survives reload, read the provenance and studio archive, and send a validated reservation request with a `LA2-26-####` reference. Zero sound. Zero FX pills or HUD clutter above the fold.

- **Live (CodeSandbox `csb.app`)**: https://zvwqyg.csb.app/
- **Editor**: https://codesandbox.io/s/zvwqyg
- **Sandbox ID**: `zvwqyg`
- **Source folder**: `templates/lumen-cards-3d-react-v2/`
- **v1 (kept untouched)**: `templates/lumen-cards-3d-react/` · https://ql3lg3.csb.app/
- **Stack**: React 18.3.1 · Vite 5.4.21 · Three.js r170 · lucide-react 0.468 (no runtime CDN fetches; fonts self-hosted as WOFF2 data URIs, every card texture painted at runtime on Canvas 2D)
- **Final build**: `dist/assets/index-4s7KLEcC.js` + `dist/assets/style-3LjJuqLr.css` (deployed as 4 static files, 1,054,449 chars)

---

## 1. Search keywords, synonyms & typo aliases

Use this block to find the template from the master site search, even through misspellings.

**Core terms**: Lumen Atelier · Lumen Atelier v2 · Lumen Atelier collector profile · collector studio profile · print edition studio · art edition studio · foil edition studio · 3D collectible cards · collectible card showcase · limited edition cards · numbered foil cards · print studio portfolio · edition configurator · card framing configurator · museum frame option · slipcase set · collector vault · wishlist tracker · edition provenance · print studio archive · press page · reservation form · acquisition inquiry · 3D card flip · card flip 3D · seven studio effects · 7 FX · WebGL cards · Three.js collectible cards · React 18 template · Vite template · CodeSandbox live template · csb.app template.

**Collector / commerce keywords**: edition type · unframed foil card · archival museum frame · collector slipcase set · finish · standard holo · brushed brass · obsidian matte · price estimate · live price estimate · add to reservation · save to vault · owned · wanted · on hold · collected count · progress bar · copy vault list · localStorage vault · vault checklist · numbered run · print run · remaining copies · waitlist · final copies · edition certificate · care guide · framing care · shipping and returns · reservation reference · LA2-26-#### · mailto draft · copy summary.

**Effect keywords (carried from v1)**: PBR materials · MeshPhysicalMaterial · clearcoat · iridescence · thin-film interference · holographic shader · foil overlay GLSL · anisotropic brushing · cold foil · soft shadows · PCFShadowMap 2048 · contact shadow · HDRI lighting · procedural HDRI · PMREMGenerator studio environment · softbox lighting · planar reflection · Reflector mirror table · volumetric fog · FogExp2 · light shafts · god rays · FBM mist shader · particle system · GPU points · dust motes · sparkle burst · colour grading · ACES filmic tone mapping · lift gamma gain · bloom · UnrealBloomPass · vignette · film grain · dithering · EffectComposer.

**Look presets**: Obsidian Gallery · Golden Hour · Nordic Mist · Cyber Noir.

**Editions**: Meridian Nocturne · Brutalist Halo · Tidal Archive · Solar Lattice · Aurora Index · LA-01 · LA-02 · LA-03 · LA-04 · LA-05 · moon card · concrete halo card · contour tide card · rose window card · aurora ribbon card.

**Studio copy proper nouns**: Mara Sequeira · Tomás Cunha · Studio 4, 18 Rua do Farol, Lisbon · concierge@lumenatelier.example · Lumen Editions 2026 · Lisbon Print Week · Galeria Norte · Madrid Print Biennial · Folio Journal · Editions Quarterly.

**Typo aliases (typo-tolerant search)**: lumen atelier · lummen atelier · luman atelier · loomen atelier · lumen atlier · lumen atalier · lumen attelier · lumenatelier · lumen cards · lumin cards · lumencards3d · lumen cards v2 · lumen collecter · lumen collector profle · collecter profile · colector profile · collectible studio · collectable studio · print studio profile · print editon studio · foil editons · edition configurator · card configurator · frame configurator · framming options · musem frame · musuem frame · slipcace set · slip case set · collector vault · colector vault · vault check list · ownership tracker · wish list card tracker · proveance · proveinence · reservation form · reserve form · acquisiton form · LA2-26 · threejs trading card · react three card · pbr card template · hdri cards · reflection cards · volumetric cards · 7 effects 3d card · holo foil card template.

**Use it for**: physical collectible / art-edition studio sites, print studios, card drop launches, limited-run product pages with framing options, collector wishlist dashboards, or as the base for any numbered small-run goods studio.

---

## 2. Why v2 exists, and what it adds over v1

v1 was a showroom: five cards, seven toggleable shader effects, a drawer of switches. That is a demo, not a studio a collector can use. v2 keeps the stage and wraps a complete studio profile around it:

| v1 (showroom) | v2 (collector profile) |
|---|---|
| Full-screen fixed canvas, nothing else | 100svh hero stage + six scrolling sections below |
| Top-right pills `Fan · Stack · Focus · FX` | Quiet top bar: wordmark + `Editions · Framing · Provenance · Vault · Reserve` (mobile: menu sheet) |
| FX Inspector drawer, always one click away | A single **Studio lighting** accordion at the foot of the page (closed by default) holding formation, looks and the seven FX switches |
| Clicking a card flips it and shows a caption chip | Clicking a card flips it 180°, opens the **edition sheet** synced to that card (edition type, finish, live price, Add to reservation, Save to vault) and shrinks the stage so the flipped backplate stays centred |
| No commerce, no persistence | Print configurator with live estimate, collector vault in `localStorage`, provenance, studio archive, press, validated reservation form (`LA2-26-####`, `mailto:` draft, copy summary) |
| Wheel over the canvas cycled cards | The wheel scrolls the page; arrow keys only cycle while a card is open |
| No sound | Still strictly zero sound: no `AudioContext`, no `<audio>`, no sound buttons |

---

## 3. What the hero shows (radical restraint)

Above the fold there are exactly four light elements over the 3D scene:

1. **Top bar** (fixed, transparent until you scroll): small diamond mark + `Lumen Atelier` in Bodoni Moda with italic *Atelier* on the left; five text links on the right (`Editions`, `Framing`, `Provenance`, `Vault`, `Reserve`), with a hairline underline that follows the section in view. On ≤900 px the links collapse into a 44 px menu button that opens a full-width panel of 52 px links.
2. **Hero title** (bottom-left): `Five foil editions, printed once.` with one supporting line and a `See the editions and prices` anchor. It fades out whenever the edition sheet is open.
3. **Hint line** (bottom centre): `Drag to orbit. Click a card to flip it and set framing and finish.` Touch devices get `Drag sideways to orbit. Tap a card to set framing and finish.`
4. **Edition sheet** (right on desktop, bottom sheet on portrait phones, right side sheet in short landscape): hidden until a card is clicked.

There are no KPI strips, no uppercase eyebrows, no floating HUD pills, no em-dash or arrow flourishes, and no FX controls above the fold. The palette stays on the v1 charcoal-slate ground `#101318` / `#14171D` with champagne brass `#D6B47B`; Bodoni Moda for display, Manrope for UI, IBM Plex Mono for serials, runs and prices (`font-variant-numeric: tabular-nums`).

---

## 4. The five editions (content model: `src/data/content.js`)

| Serial | Edition | Trim / core | Foil | Run | Remaining | Status | Base |
|---|---|---|---|---|---|---|---|
| LA-01 | **Meridian Nocturne** | Champagne brass / obsidian slate | Concentric arcs | 240 | 14 | Taking orders | $180 |
| LA-02 | **Brutalist Halo** | Brushed titanium / slate stone | Dotted halo ring | 180 | 0 | Waitlist | $220 |
| LA-03 | **Tidal Archive** | Pale brass / deep teal | Crest contours | 240 | 38 | Taking orders | $190 |
| LA-04 | **Solar Lattice** | Rose copper / aubergine | Radial spokes & rings | 120 | 2 | Final copies | $260 |
| LA-05 | **Aurora Index** | Iridescent steel / indigo linen | Aurora ribbon cores | 200 | 21 | Taking orders | $160 |

980 cards across the five runs. Each edition keeps its v1 fields (`serial`, `name`, `tagline`, `material`, `edition`, `editionOf`, `story`, `specs`, `foil`, trim colours, foil shaders, seed) and gains `price`, `remaining`, `status` (`open` | `final` | `waitlist`), `run` and `substrate`.

---

## 5. Edition sheet & print configurator

The same `<EditionConfigurator>` component is rendered in two places, both driven by one state object in `App.jsx`:

- **Sheet** (`variant="sheet"`): inside the hero, revealed when a card is flipped. Desktop: `width: clamp(350px, 29vw, 408px)` column on the right; the stage flexes narrower and the camera re-frames the flipped card in the remaining space. ≤900 px: bottom sheet (`62svh`, max 600 px) with rounded top; the stage keeps the top ~38 %. Short landscape (`max-height: 519px`): right side sheet `min(360px, 44vw)`. The sheet snaps its layout width/height on the tap and glides in with `transform` + `opacity`, so opening it causes no delayed layout shift.
- **Inline** (`variant="inline"`): a sticky panel beside the edition plates in the `#editions` section, capped at `calc(100vh - 100px)` with its own scroll, so the same choices can be made without returning to the hero.

Inside the panel:

1. **Header**: serial (mono, brass) + edition name; sheet variant adds a 44 px close button.
2. **Nav row**: previous / next edition arrows, `Edition N of 5`, and a status chip (`Taking orders` green-mint, `Final copies` amber, `Waitlist` steel-blue).
3. **Tagline**, plus story and `No. 007 / 240, champagne brass trim, obsidian stock` in the sheet.
4. **Edition type** (single-select button group, `aria-pressed`):
   - `Unframed foil card` — included. Archival sleeve and rigid mailer.
   - `Archival museum frame` — **+$140**. White oak, UV acrylic, 6 cm mount.
   - `Collector slipcase set` — **+$95**. Clamshell slipcase, gloves, signed certificate.
5. **Finish** (single-select, each with a CSS swatch):
   - `Standard holo` — included. Cold-foil film, the house finish.
   - `Brushed brass` — **+$35**. Hand-brushed brass leaf over the foil plate.
   - `Obsidian matte` — **+$25**. Soft-touch matte laminate, foil on the motif only.
6. **Price estimate** (`aria-live="polite"`): edition base, type adder, finish adder, **Estimated total** (`data-price-total`). Formula: `edition.price + type.add + finish.add`.
7. **Actions**, pinned in a dock at the bottom of the sheet so they are always in reach:
   - `Add to reservation` → `In reservation` (`aria-pressed="true"`); if you then change type or finish the label becomes `Update reservation` and pressing it replaces the reserved configuration for that edition. `Review the inquiry` link appears and jumps to `#reserve`.
   - `Save to vault` → `In vault, Wanted` (`aria-pressed="true"`); pressing again removes the mark. The vault section and the sheet stay in sync.
8. **Inline only**: `Inspect LA-0x in the 3D studio` scrolls back to the hero and calls `stage.openEdition(i)` — the card flips, the sheet opens synced on the same edition.

On portrait phones the sheet keeps only the total row above the two pinned actions (the four-line breakdown is shown in the inline configurator instead), leaving more height for the six options. The chosen type/finish carry over when you switch edition (set a framing once, browse all five).

**Waitlist note**: selecting LA-02 shows `The run of 180 is closed. Reservations join the numbered waitlist.` in both variants; it does not block the reservation.

---

## 6. The page sections

| Section (`id`) | What it is |
|---|---|
| `#editions` | Heading, lede, five edition plates (inline SVG motif, serial, status, name, tagline, edition/foil line, `from $x`, and on live mode a 44 px `Inspect in 3D` icon button per plate) + the inline configurator panel. Plate buttons are `aria-pressed` single-select. |
| `#framing` | Three framing cards with inclusion lists, three finish cards, and a complete **edition price list** table (Edition · Run · Unframed · Museum frame · Slipcase set) with a note on finish adders and currency. |
| `#provenance` | Substrate and print specs (6 rows), numbering and runs paragraphs + live run table (Edition · Run · Numbered · Status), studio and location, framing and care guide (6 rules), shipping and returns (dispatch, delivery, returns, damage in transit). |
| `#vault` | Collector vault: progress card (`X of 5 collected`, progress bar with `role="progressbar"`, `N wanted, M on hold, $V at issue price`, `Copy vault list`, `Clear vault`, live status line) and five checklist rows with a three-state segmented control per edition: **Owned / Wanted / On hold**. Clicking the active state again clears it. |
| `#studio` | Studio archive and press: founder bio (Mara Sequeira, two paragraphs + signature), `Visit the studio` card (hours table, address, viewing note, `Book a viewing` mailto button), edition timeline (2023–2026), exhibitions table (year, title, venue, city), two press quotes. |
| `#reserve` | Reservation summary (reserved items, or the current selection as a `Draft` line when nothing is reserved; per-line price, remove buttons, `Estimated total`) and a validated form: Full name, Email, Country or region, Note (optional, 400 chars). |
| Studio lighting (no nav link) | Accordion at the foot of the page (see §8). |

### Vault details

- **State** lives in `App.jsx` and is persisted to `localStorage["lumen-atelier-vault-v2"]` on every change (read once at mount, only valid keys/values are accepted). Saved as `{"meridian":"owned","solar":"wanted",...}`.
- **Progress** counts `owned` only (`X of 5 collected`), bar width = `X / 5 * 100%`, `aria-valuenow` follows.
- **Value line** adds the base issue price of owned editions (`$370` for LA-01 + LA-03).
- **Copy vault list** writes a plain-text list (`navigator.clipboard` with a `textarea` + `execCommand` fallback) and announces `Vault list copied` in a `role="status"` line. Format:

```
Lumen Atelier vault
Collected: 2 of 5

Owned
- LA-01 Meridian Nocturne (No. 007 / 240)
- LA-03 Tidal Archive (No. 112 / 240)

Wanted
- LA-04 Solar Lattice (No. 019 / 120)

On hold
- LA-02 Brutalist Halo (No. 041 / 180)
```

- **Clear vault** is disabled while nothing is marked.

### Reservation details (`ReserveSection.jsx`)

- **Summary**: `Your reservation` lists every reserved item (`LA-01 Meridian Nocturne`, `Museum frame, brushed brass`, price, remove ×) and the total. With nothing reserved it reads `Your selection` with one `Draft` line built from the currently selected edition + config, so the form is always prefilled. Removing an item from the summary updates the inline configurator state (`Add to reservation` becomes available again).
- **Validation** runs on submit (`noValidate` form, inline messages with `role="alert"`, `aria-invalid`, `aria-describedby`, focus moves to the first invalid field):
  - Full name: at least 2 characters.
  - Email: `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`.
  - Country or region: at least 2 characters.
  - Errors clear as you type in that field.
- **On success** the form is replaced by a result card with a reference matching `LA2-26-####` (four digits from `crypto.getRandomValues`), a plain-text summary in a `<pre>`, three actions — `Open email draft` (a `mailto:concierge@lumenatelier.example?subject=Reservation%20request%20LA2-26-####%2C%20Lumen%20Atelier&body=...` link; it never opens by itself), `Copy summary` (clipboard + `Summary copied` label) and `Edit request` (returns to the form with values kept) — plus the studio reply note.
- **Summary text** (also the mailto body):

```
Lumen Atelier reservation request
Reference: LA2-26-4821

Name: Ana Ramos
Email: ana.ramos@example.com
Country or region: Portugal

Editions
1. LA-01 Meridian Nocturne. Archival museum frame, Brushed brass finish. $355
2. LA-04 Solar Lattice. Collector slipcase set, Standard holo finish. $355
Estimated total: $710

Note: Gift purchase, please include a card.

Requested through the Lumen Atelier studio profile. The studio replies within two working days.
```

---

## 7. Studio archive & press (fictional, clearly framed)

- **Founder**: Mara Sequeira, lithographer from Porto, nine years printing exhibition posters, opened Lumen Atelier in 2023 in a former sail loft above the Lisbon docks. Tomás Cunha runs framing and dispatch; an apprentice handles foiling and Saturday viewings.
- **Hours**: Tuesday to Friday 11:00–18:00, Saturday 11:00–16:00, Sunday and Monday closed; viewings by appointment at least two days ahead.
- **Timeline**: 2023 founded → 2024 Season One (retired) → 2025 cold-foil press + numbering system → 2026 Lumen Editions LA-01 to LA-05.
- **Exhibitions**: Seven Effects (Lisbon Print Week 2026), Small Editions (Galeria Norte, Porto 2025), Paper and Light (Madrid Print Biennial 2025), First Impressions (studio open house 2024).
- **Press**: two quotes from fictional outlets (Folio Journal, Editions Quarterly).
- Footer states plainly: `© 2026 Lumen Atelier. A fictional collector studio profile template.`

---

## 8. Studio lighting accordion (the 7 FX, tucked away)

At the foot of the page, a closed `<button aria-expanded>` accordion (`data-lighting-toggle`) titled **Studio lighting** with the meta line `Card formation, light look and the seven live effects behind the hero scene`. Opening it shows (`display` toggle + 0.32 s fade/slide via transform, no height animation, so no delayed CLS):

| Group | Controls |
|---|---|
| **Formation** | `Fan` · `Stack` · `Focus` (`aria-pressed`; switching formation closes an open sheet) and `Deal the cards again` (replays the staggered spring fan-deal) |
| **Light look** | `Obsidian Gallery` (default) · `Golden Hour` · `Nordic Mist` · `Cyber Noir` — each re-lights the baked HDRI studio, practical lights, fog, shafts, dust, floor/reflector tint, bloom and grade |
| **Live effects** | Seven `role="switch"` rows: PBR Foil, Soft Shadows, HDRI Lighting, Planar Reflection, Volumetric Fog, Particles, Colour Grading |

The stage is the untouched v1 `LumenStage` (Three.js r170): beveled `ExtrudeGeometry` slabs with `MeshPhysicalMaterial` fronts (clearcoat 1.0, iridescence 1.0, packed ORM maps), an additive thin-film holographic overlay shader, 2048 `PCFShadowMap` key light with dynamic contact-shadow plates, a procedural PMREM studio environment baked per look, a `Reflector` mirror table under a semi-transparent slate plane, `FogExp2` + four additive FBM god-ray cones, 380 GPU dust motes + an 80-flake flip burst, and an `EffectComposer` post chain (RenderPass → UnrealBloomPass → ACES 3-way grade shader with vignette, grain and dither; no double tone mapping). Full technical detail for each effect is in v1's README §4.

**v2 stage changes** (all in `src/lib/stage.js`):

1. **No wheel capture**: the `wheel` listener is gone, so the page scrolls over the hero; arrow keys only cycle editions while a card is open (`Escape` closes).
2. **New methods**: `openEdition(i)` (always flips + inspects, used by plates, configurator and rebuild), `focusEdition(i)` (re-points an already open flip), `setActive(bool)` (render pause).
3. **Render pause**: `App.jsx` observes the hero with an `IntersectionObserver` and calls `setActive(false)` when the hero scrolls out of view; `_tick` skips the GL work until it returns.
4. **Context-reset recovery**: `LumenStage` accepts `onContextRestored`. On `webglcontextrestored` the App disposes the stage, clears the container, builds a fresh `LumenStage` and re-applies the current look, off-state FX, formation and open edition (the second rebuild re-opens the flipped card). `window.__LUMEN_STAGE_REBUILDS__` counts rebuilds for tests. (v1 patched materials in place; under repeated GPU resets that left the composer sampling broken targets, so v2 rebuilds instead.)
5. Canvas CSS `touch-action: pan-y`: horizontal drags orbit, vertical swipes scroll the page on phones.

The canvas `role="img"` keeps its aria-label; the `?no3d` / WebGL-failure path shows the flat hero instead (see §12).

---

## 9. Interaction map (v2)

| Input | Result |
|---|---|
| Drag on the hero (mouse or horizontal touch) | Orbit camera (azimuth ±0.72 rad, polar 0.94–1.50 rad, damped). A drag over 7 px never counts as a card click. |
| Hover a card (fine pointer) | Spring lift + tilt toward the cursor; foil overlay tilt updates. Cursor becomes `pointer`. |
| Click / tap a card | Camera swings to inspect layout, card flips 180° to the engraved backplate with a sparkle burst, **edition sheet opens** on that edition and the stage makes room; `data-selected` follows. |
| Click the flipped card again / click the floor / `Esc` / sheet × | Flip back, sheet closes, stage returns to full width. |
| `←` / `→` while a card is open | Hand the flip to the previous / next edition; the sheet follows. |
| Sheet ‹ › arrows | Same as above in live mode; in `?no3d` they simply step the selection. |
| Plate button in `#editions` | Selects that edition in the inline configurator (and re-points an open sheet). |
| Plate `Inspect in 3D` icon (live only) | Scrolls to the hero and flips that edition open. |
| Inline `Inspect LA-0x in the 3D studio` | Same, from the configurator. |
| Type / finish options | Update `config`, price estimate, `data-cfg-price`, inline + sheet panels together. |
| `Add to reservation` | Adds or updates one reservation line per edition (`data-reserved`). |
| `Save to vault` / vault buttons | Set or clear `owned` / `wanted` / `onhold`; persisted to `localStorage`. |
| Top nav links | Anchor jump with `scroll-behavior: smooth` (instant under reduced motion) and `scroll-padding-top`; scroll spy underlines the section at the viewport middle. |
| Mobile menu | 44 px menu button → panel with five 52 px links; a link scrolls to its section (explicit `window.scrollTo` after the panel unmounts); `Esc`, the scrim or a link closes it. |
| `Clear vault` | Empties the vault (disabled when empty). |
| Studio lighting toggle | Opens/closes the accordion (`aria-expanded`, closed panel is `inert` + `aria-hidden`). |
| `Deal the cards again` | Replays the intro deal and returns to Fan. |
| `?no3d=1` or no WebGL | Flat profile: static SVG plate hero + every collector section still works (see §12). |

`prefers-reduced-motion: reduce` freezes the ambient clock (idle float, mist drift, twinkle, grain), skips the intro deal, suppresses the sparkle burst, and turns off every CSS animation/transition and smooth scrolling (verified: `animTime` identical across frames, `burstBirth` undefined after a flip).

---

## 10. Accessibility & responsive behaviour

- **Touch targets**: `(pointer: coarse)` raises every button, icon button, option row and link to ≥ 44 px (audited on 390×844: zero visible controls under 44 px). Menu links 52 px, plate rows ≥ 96 px.
- **Focus**: `:focus-visible` 2 px brass outline globally; form fields get a brass border + 3 px ring on focus; `inert` + `aria-hidden` on closed sheet and closed accordion.
- **Semantics**: `<header>`, `<nav aria-label="Primary">`, `<main>`, `<section aria-label>`, `<aside>` for summary/visit cards, `<table>` with `<caption class="sr-only">` and `<th scope>` for the price and run tables, `role="progressbar"` with values, `role="status"`/`aria-live` for the price estimate, clipboard confirmations and result note, `role="alert"` on field errors, `aria-pressed` on every single-select option, plate and vault state.
- **Hover**: every `:hover` rule sits inside `@media (hover: hover) and (pointer: fine)`; `:active` press scale (`scale(.93)–(.985)`) on all controls; `-webkit-tap-highlight-color: transparent`.
- **Overflow**: verified 0 px horizontal overflow at 1440×900, 390×844, 844×390 and in `?no3d` (wide tables scroll inside their own rounded container; grid children have `min-width: 0`).
- **CLS**: 0–0.003 on every scenario (see §13); the sheet and accordion snap their layout on the input and animate with transforms only.
- **Reduced motion**: see §9.
- **Landscape phone (844×390)**: side sheet keeps the stage full height (`stageBox.h === 390`), options scroll inside the sheet (`overscroll-behavior: contain`) without moving the page.
- **No sound anywhere**: no `AudioContext`, `<audio>`, chimes or sound toggles in the bundle.

---

## 11. Project structure

```
templates/lumen-cards-3d-react-v2/
├─ index.html                    title, meta, inline SVG favicon, theme-color #14171D, noscript copy
├─ package.json                  React 18.3.1 · react-dom 18.3.1 · three 0.170.0 · lucide-react 0.468 · vite 5.4.21
├─ vite.config.js                base './', single CSS chunk
├─ sandbox.config.json           {"template":"static"} for the csb.app deploy
├─ scripts/fetch-fonts.py        rebuilds src/fonts.css from Google Fonts (copied from v1)
├─ verify/                       Playwright harness (scenarios.mjs, diff.py, run.sh, go.sh, deploy.mjs, deploy.json, diff-local.md, diff-live.md)
└─ src/
   ├─ main.jsx                   mounts <App/>, imports fonts.css + styles/lumen.css
   ├─ App.jsx                    page state (selected, config, reservation, vault, look, fx, formation, inspect),
   │                             stage boot + IntersectionObserver pause + context-reset rebuild, scroll spy
   ├─ fonts.css                  Bodoni Moda · Manrope · IBM Plex Mono (self-hosted data URIs)
   ├─ data/content.js            editions (+ price/remaining/status), EDITION_TYPES, FINISHES, STATUS_*, VAULT_STATES,
   │                             STUDIO, CRAFT_SPECS, NUMBERING, CARE_GUIDE, SHIPPING, TIMELINE, EXHIBITIONS, PRESS,
   │                             LOOKS, FX_ITEMS, FORMATIONS, priceOf(), money(), editionById()
   ├─ lib/stage.js               LumenStage (v1 stage + v2 methods: openEdition, focusEdition, setActive, onContextRestored; no wheel)
   ├─ lib/textures.js            (v1) Canvas 2D art, ORM packing, Sobel normals, backplates, floor, contact shadow
   ├─ lib/shaders.js             (v1) grade / foil / shaft / dust / burst shaders
   ├─ lib/environment.js         (v1) procedural studio env + PMREM bake
   ├─ components/
   │  ├─ TopBar.jsx              fixed bar, nav, scroll-spy underline, mobile menu (scrolls explicitly after unmount)
   │  ├─ EditionConfigurator.jsx the shared sheet / inline panel (nv, type, finish, price, actions, dock)
   │  ├─ EditionsSection.jsx     five plates + inline configurator
   │  ├─ FramingSection.jsx      framing cards, finish cards, edition price list
   │  ├─ ProvenanceSection.jsx   specs, numbering + run table, studio, care guide, shipping & returns
   │  ├─ VaultSection.jsx        progress, copy list (clipboard + fallback), three-state checklist
   │  ├─ StudioSection.jsx       founder bio, visit card, timeline, exhibitions, press
   │  ├─ ReserveSection.jsx      summary/draft, validated form, LA2-26-#### result, mailto, copy summary
   │  ├─ StudioLighting.jsx      accordion: formation, looks, 7 FX switches, Deal the cards again
   │  ├─ HeroFallback.jsx        ?no3d / WebGL-failure hero (five static SVG plates)
   │  ├─ Motif.jsx               inline SVG artwork for the five editions
   │  └─ Footer.jsx              visit, contact, index, fictional-template line
   └─ styles/lumen.css           tokens, top bar, hero + sheet (desktop / bottom sheet / side sheet), configurator,
                                 sections, vault, reserve, lighting accordion, footer, hover / coarse / reduced media queries
```

---

## 12. Fallback (`?no3d=1` or no WebGL)

- `?no3d=1` (or any truthy `no3d` value) skips stage boot entirely → `data-mode="fallback"` from first paint.
- If `new LumenStage(...)` throws (WebGL blocked/unsupported), the App logs a warning and switches to the same fallback. Three.js itself prints one `Error creating WebGL context` console error before throwing; that single notice is the expected trigger.
- The fallback hero (`.hero--fallback`) shows the headline, two lines of copy, `Configure an edition` / `Open the 3D studio` buttons and the five editions as inline SVG plate buttons. Picking a plate selects it and scrolls to `#editions`.
- Everything else works identically: inline configurator (without `Inspect in 3D`), framing price list, provenance, vault with persistence, studio archive, reservation form with reference/mailto/copy. The Studio lighting accordion and the `Inspect` buttons are hidden.

---

## 13. Verification (Playwright + bundled Chromium 1148, SwiftShader WebGL)

Harness: `/workspace/lumen-cards-v2-verify/` (copy in `verify/`). Local runs serve `dist/` with `python3 -m http.server` via `./run.sh scenarios.mjs <scenario> <envLabel> shots`; live runs set `BASE=https://zvwqyg.csb.app/`. `go.sh local|live <scenario> <label>` wraps a scenario with up to three retries on fatal timeouts. Every scenario records: live console errors, page errors, failed requests (CodeSandbox host noise — the preview gate and phishing check — is counted separately as `hostNoise` and never mixed with app errors), `overflowX = max(0, scrollWidth - innerWidth)`, and CLS via a `layout-shift` PerformanceObserver that ignores `hadRecentInput` entries.

### 13.1 Scenario results — final build (`index-4s7KLEcC.js` + `style-3LjJuqLr.css`)

| Scenario | Covers | Local | Live `zvwqyg` | CLS (local / live) |
|---|---|---|---|---|
| `core-a` | boot, quiet top bar (no FX pills), accordion closed, hero H1, 5 nav links, 7 FX on, hover lift, orbit drag, wheel scrolls the page (not cards), errors | **21/21** | **21/21** | 0.00095 / 0.00095 |
| `core-b` | click card → flip + sheet opens synced (`LA-03`, $190, Edition 3 of 5, stage shrinks), ArrowRight → `LA-04` + sheet follows ($260), sheet next/prev → `LA-05` ($160) → `LA-04`, close ×, click same card to close, Esc, floor click | **26/26** | **26/26** | 0.00095 / 0.00095 |
| `config` | plate select `LA-01`, museum frame $180→$320, brushed brass →$355, `data-cfg-price`, Add to reservation (`data-reserved=1`, summary line, total $355), change finish → `Update reservation` → $345, Save to vault → `In vault, Wanted`, plate `LA-04` slipcase $355, add second → 2 items $700, `LA-02` waitlist chip + note, inline `Inspect in 3D` scrolls to hero + flips `LA-02` ($315), sheet + inline share state ($350) | **28/28** | **28/28** | 0.00095 / 0.00095 |
| `vault` | starts 0 of 5, nav spy on Vault, Clear disabled, mark 2 owned + 1 wanted + 1 on hold → `2 of 5`, bar `aria-valuenow=2`, bar fill ≈ 40 %, `1 wanted, 1 on hold, $370 at issue price`, toggle same state clears (1 of 5), Copy vault list (clipboard content exact groups, unmarked omitted), **reload persists** (`lumen-atelier-vault-v2`), Clear vault → 0 | **22/22** | **22/22** | 0 / 0 |
| `reserve` | empty submit → 3 inline errors + focus on name + `aria-invalid`; bad email → single error; error clears on typing; reserve two editions ($710, 2 items, removable); submit → `LA2-26-####`, summary (name, email, region, note, both lines, total), mailto to `concierge@lumenatelier.example` with ref in subject/body, Copy summary equals summary, Edit request keeps values, resubmit valid ref, remove item → $355 | **25/25** | **25/25** | 0.00095 / 0.00095 |
| `lighting` | accordion opens (`aria-expanded`), 7 switches on, 4 look chips, 3 formations, Stack/Focus/Fan switch the stage, each of the 7 FX goes OFF (scene flags verified) and back ON, all 4 looks apply (`envReady`), Deal the cards again restarts intro and settles, accordion closes | **34/34** | **34/34** | 0.00095 / 0.00095 |
| `lightdiff` | screen captures of the hero with each FX off and 3 alternate looks (for the pixel table) and restored control | **4/4** | **4/4** | 0.00095 / 0.00095 |
| `mobile` (390×844, touch, DPR 2) | layout viewport 390 (no overflow), menu button shown / nav hidden, tap hint copy, menu with 5 links ≥ 44 px, link scrolls to Vault + closes menu + spy, tap card → flip + bottom sheet (`390×523` docked, stage 321 px), actions inside viewport, breakdown hidden on bottom sheet, tap museum frame in sheet → $330, Add + Save from sheet, × closes, plate `LA-04` → $400, brass → $435, **0 controls under 44 px**, vault marks, reserve submit on touch | **26/26** | **26/26** | 0 / 0 |
| `landscape` (844×390, touch) | viewport 844 no overflow, menu shown, tap card → flip + side sheet (`h 390`, `w 300–380` at right edge, stage `h 390` ≥ 460 wide), actions reachable, sheet body scrolls internally without moving the page, × closes, menu + Esc, no overflow at editions / vault / reserve | **17/17** | **17/17** | 0 / 0 |
| `reduced` | frozen ambient clock (`animTime` identical across frames), flip + sheet still work, sparkle burst not emitted | **7/7** | **7/7** | 0.00266 / 0.00266 |
| `fallback` (`?no3d=1`) | fallback mode, no canvas, 5 plates, no accordion / inspect buttons, sections present, plate pick scrolls + selects, configurator $355, reserve + vault, vault 1 of 5, summary $355, submit `LA2-26-####` + mailto + copy | **18/18** | **18/18** | 0.00195 / 0.00195 |
| `fallback-webgl` (WebGL blocked) | auto fallback without query, plates present, sections, no overflow, errors = only the expected Three.js WebGL notice | **5/5** | **5/5** | 0.00272 / 0.00095 |
| `ctxrestore` (simulated GPU reset) | golden look + fog off + `LA-04` sheet open → `WEBGL_lose_context` lose + restore → one rebuild, look golden re-applied, fog still off + other FX on, `LA-04` still flipped with sheet synced, sheet closes, fresh frames, zero page errors | **13/13** | **13/13** | 0.00095 / 0.00095 |
| `deliver` | the five deliverable screenshots (§13.4) + state assertions | **7/7** | **7/7** | 0.00095 / 0.00095 |
| **Total** | | **253/253** | **253/253** | max **0.00272** |

Zero app console errors, zero page errors and zero failed requests in every scenario on both environments. Live runs logged 4–7 `hostNoise` messages per page load (the CodeSandbox preview-200→400 document re-request / phishing check), all filtered as host-origin.

### 13.2 Notable measured values

| Metric | Value |
|---|---|
| First ready (software GL, 1440×900) | 15.9 s live / 21.6–30.8 s local (`__LUMEN_STAGE__.ready`) |
| CLS (worst scenario) | 0.00272 (`fallback-webgl`), 0.00266 (`reduced`), ≤ 0.00095 everywhere else |
| Horizontal overflow | 0 px at 1440×900, 390×844, 844×390, `?no3d=1` |
| Touch targets < 44 px on 390×844 | 0 |
| Reserve references observed | `LA2-26-####` (regex `^LA2-26-\d{4}$`), e.g. 4-digit crypto-random |
| Rebuild count after one simulated reset | 1 (`window.__LUMEN_STAGE_REBUILDS__`) |

### 13.3 Measured pixel diffs (live deploy; whole frame unless a crop is noted; 0–255 RGB)

Full tables: `verify/diff-live.md`, `verify/diff-local.md` (local numbers are within ~2 points of live).

| Comparison (live) | Pixels changed >20/255 | Pixels changed >30/255 | Mean abs diff |
|---|---|---|---|
| Noise floor: hero, identical state 3 frames apart | 8.21% | 6.42% | 7.32 |
| Hero: card hover lift + cursor tilt | 12.82% | 9.42% | 10.07 |
| Hero: orbit drag (camera azimuth) | 65.32% | 52.64% | 41.73 |
| Card flip: LA-03 flipped + sparkle burst (2 frames in) | 64.73% | 51.58% | 33.00 |
| Card flip + edition sheet open (LA-03) | 68.09% | 55.56% | 36.70 |
| Sheet cycle: LA-03 → LA-04 (ArrowRight) | 32.21% | 26.48% | 17.56 |
| Sheet cycle: LA-04 → LA-05 (sheet next arrow) | 28.41% | 25.43% | 13.86 |
| Configurator: LA-01 default → museum frame + brushed brass ($180 → $355), panel crop | 7.23% | 2.40% | 5.70 |
| Vault: empty → 4 marks (2 owned, 1 wanted, 1 on hold), vault crop | 3.30% | 3.25% | 5.50 |
| Reserve: draft selection → two reserved items ($190 → $710), summary crop | 4.46% | 3.98% | 5.04 |
| Reserve: form → validated result with LA2-26-#### reference, panel crop | 7.57% | 6.91% | 9.44 |
| FX: Planar Reflection OFF | 23.48% | 10.71% | 14.94 |
| FX: Volumetric Fog OFF | 29.67% | 19.15% | 14.25 |
| FX: Colour Grading OFF | 51.39% | 25.61% | 18.76 |
| FX: Particles OFF | 9.80% | 7.61% | 7.87 |
| FX: PBR Foil OFF | 10.79% | 8.28% | 9.48 |
| FX: HDRI Lighting OFF | 67.37% | 53.91% | 27.49 |
| FX: Soft Shadows OFF | 11.85% | 9.17% | 10.04 |
| Look: Obsidian Gallery → Golden Hour | 99.88% | 92.37% | 39.17 |
| Look: Obsidian Gallery → Cyber Noir | 74.67% | 65.27% | 27.59 |
| Look: Obsidian Gallery → Nordic Mist | 99.26% | 98.36% | 111.38 |
| FX + look restored (control, should ≈ noise) | 10.87% | 8.56% | 9.08 |
| Mobile: hero → menu open | 19.30% | 16.28% | 11.99 |
| Mobile: hero → tap flip + bottom sheet | 86.05% | 72.31% | 42.50 |
| Mobile: editions (LA-04 $400) → brass finish tapped ($435) | 24.24% | 14.29% | 22.19 |
| Landscape: hero → side sheet open | 67.19% | 55.24% | 33.36 |
| Landscape: hero → menu open | 70.49% | 53.63% | 31.16 |
| Fallback (?no3d): hero → configurator after plate pick | 13.29% | 9.07% | 14.73 |
| Fallback (?no3d): configurator → reservation result | 8.78% | 7.82% | 12.07 |
| Reduced motion: hero → flipped + sheet | 67.45% | 55.29% | 37.06 |

Noise floor is 8.2 % because the hero is never truly still: GPU dust, idle float, foil shimmer and film grain keep moving between frames, and SwiftShader advances the clock ~0.1 s per frame. Every interaction diff is well above that floor, and the restore control lands back at the floor (10.9 %).

### 13.4 Deliverable screenshots (captured from the live deploy, host badge hidden)

| File | What it shows |
|---|---|
| `downloads/lumen-cards-v2-live.png` | 1440×900 hero: fan of five editions, wordmark + five-link nav, hero title, hint line; no FX controls above the fold |
| `downloads/lumen-cards-v2-config.png` | 1440×900 editions section: five plates (LA-04 selected, Final copies) beside the print configurator with museum frame + brushed brass and a $435 estimate, Add to reservation / Save to vault / Inspect LA-04 in the 3D studio |
| `downloads/lumen-cards-v2-vault.png` | 1440×900 collector vault: 2 of 5 collected, progress bar, `1 wanted, 1 on hold, $370 at issue price`, Copy vault list, rows with Owned / Wanted / On hold states |
| `downloads/lumen-cards-v2-mobile.png` | 390×844 portrait hero (DPR 2): wordmark + menu button, fan, hero title, touch hint |
| `downloads/lumen-cards-v2-sheet.png` (extra) | 1440×900 hero with LA-03 flipped to its engraved backplate and the edition sheet open: all six options visible, $365 estimate, actions pinned |

### 13.5 Honest caveats

- **SwiftShader context losses**: in this container's software GL, a WebGL context loss can occur after ~100–150 rendered frames. It happened during the long `lightdiff` run; v2's rebuild-on-restore recovers the look, effects and open edition (verified in `ctxrestore` and again by `lightdiff` finishing the full sequence). Console warnings of the form `INVALID_OPERATION: delete: object does not belong to this context` may appear at the moment of rebuild (the old stage disposing objects from the lost context); they are warnings, not errors.
- **CLS measurement timing**: on this slow software renderer, a frame can land more than 500 ms after a click, so an input-driven layout change (accordion open) can occasionally be counted as an unexpected shift. One early local `ctxrestore` run reported 0.08 for that reason; the rerun and every live run reported 0.00095. Real devices at 16 ms frames are unaffected.
- **Wheel scrolling test**: Chromium latches the first synthetic wheel tick, so `core-a` sends two ticks before asserting the page scrolled.
- **Fonts**: Bodoni Moda, Manrope and IBM Plex Mono are embedded as WOFF2 data URIs (206 KB in `src/fonts.css`, copied from v1); the live page makes no font requests. First text paint can shift by a sub-1 KB CLS entry (0.00095) when fonts finish loading.
- **The `downloads/*.png` deliverables are live captures**; `deliver` re-run on local `dist/` writes to `lumen-cards-v2-verify/deliver-local/` so the live screenshots are never overwritten by local ones.
- **Fictional data**: studio, founder, exhibitions, press, address and email (`concierge@lumenatelier.example`) are invented for the template. The reservation form does not send anything by itself; it produces a `mailto:` draft and a copyable summary.
- **Prices are display-only estimates** in USD; no payment flow exists.

---

## 14. Run, build, deploy

```bash
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH   # Node 20.18.1 in this workspace
cd templates/lumen-cards-3d-react-v2
npm install
npm run dev        # local dev server
npm run build      # → dist/index.html + dist/assets/index-*.js + dist/assets/style-*.css
```

**CodeSandbox deploy (create-only Define API)**: only the flattened `dist/` is uploaded — `index.html`, `assets/index-<hash>.js`, `assets/style-<hash>.css`, `sandbox.config.json` `{"template":"static"}`. `verify/deploy.mjs` flattens `dist/` into `deploy-flat/`, POSTs `{ "files": { ... } }` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`, and writes `deploy.json`. Every deploy issues a **new** sandbox ID; the ones created on the way to the final build (`z3ntxn`, `h2rjg2`) are superseded by `zvwqyg`.

**Host note (csb.app free preview)**: the first visit shows CodeSandbox's one-time "Yes, proceed to preview" gate and the preview injects a fixed "Open Sandbox" badge bottom-right. Both are host chrome, hidden in deliverable screenshots and filtered from error counts.

---

## 15. Customizing

| Change | Where |
|---|---|
| Prices / adders | `src/data/content.js` → `EDITIONS[].price`, `EDITION_TYPES[].add`, `FINISHES[].add`. The price table in `FramingSection.jsx` adds the frame (+140) and slipcase (+95) constants; update them together or derive from `EDITION_TYPES`. |
| Run sizes, remaining, status | `EDITIONS[].editionOf / remaining / status / run`. `STATUS_LABEL`, `STATUS_NOTE`, `STATUS_NOTE` note text in the configurator. |
| Framing options & inclusions | `EDITION_TYPES` (name, short, add, blurb, includes[]). |
| Finishes & swatches | `FINISHES` + `.swatch--holo / --brass / --obsidian` in `lumen.css`. |
| Vault storage key | `VAULT_KEY = 'lumen-atelier-vault-v2'` in `App.jsx`. |
| Vault states | `VAULT_STATES` in `content.js` + `.vault-btn--<id>` colour rules. |
| Studio copy (bio, hours, address, email, shipping, care, timeline, exhibitions, press) | `STUDIO`, `CRAFT_SPECS`, `NUMBERING`, `CARE_GUIDE`, `SHIPPING`, `TIMELINE`, `EXHIBITIONS`, `PRESS` in `content.js`. |
| Reservation reference format | `newRef()` in `ReserveSection.jsx` (`LA2-26-${1000 + rand(9000)}`). |
| Palette | `:root` tokens in `styles/lumen.css` (`--bg`, `--bg-alt`, `--ink`, `--accent`, `--hairline`, `--line`). |
| Look presets, formations, FX labels | `LOOKS`, `FORMATIONS`, `FX_ITEMS` in `content.js`. |
| Card artwork | `src/lib/textures.js` (v1 file) per edition id. |

---

## 16. Licenses

- Template code: original work for this workspace, MIT-style use within the user's projects.
- Three.js (MIT), React (MIT), lucide-react (ISC), Vite (MIT).
- Fonts: Bodoni Moda, Manrope, IBM Plex Mono — SIL Open Font License 1.1, embedded as latin-subset WOFF2 data URIs (OFL allows embedding).
- Artwork: every motif, backplate, floor, foam sheet and HDRI is generated procedurally at runtime (Canvas 2D / GLSL / PMREM); no third-party images.
