# Miro & Vault — Y2K / Cyber-2000 Digital-Steel Watchmaking & Hardware Vault Studio

A 4-page, zero-dependency static template. A fictional Rotterdam watchmaking bench and hardware
vault opened in 1999 inside a decommissioned bank room: quartz, kinetic, automatic and ana-digi
pieces photographed, timed and shelved on a ledger line. Built around real free-licence
photography (Pexels, `&fm=jpg` pinned), a 4-plane real-photo 3D parallax hero with a transparent
`rembg` watch cut-out, and interactive Y2K effects — a seven-segment LCD clock, an animated
escapement simulator, holographic foil flip cards, and a fracture-seam macro compare.

**Live:** `https://<sandbox-id>.csb.app/` · **Stack:** static HTML + CSS + ES-module-free vanilla JS, no build step, no CDN at runtime (fonts embedded as WOFF2 data URIs).

---

## 1. The 4-plane real-photo 3D depth stage (`index.html` hero)

One CSS `perspective: 1700px` scene, four absolutely-positioned planes inside
`transform-style: preserve-3d`, driven by pointer tilt + scroll parallax (`assets/js/home.js`).
**No 2-column split anywhere** — the hero architecture is the **Stepped Diagonal 3-Column
Staircase**: three columns whose content blocks sit at progressively lower step offsets
(`--stair: 20px / 108px / 196px`) with bevelled metallic step edges, so the eye travels down the
staircase diagonally while the watch cut-out floats across the top step edge.

| Plane | Z depth | Contents | Technique |
|---|---|---|---|
| **L1 — Backdrop photograph** | `−180px` (`scale 1.16`) | Bank treasury room with the vault door standing open — Pexels 14866063-series shot (`pexels-photo-14866072`, `&fm=jpg`) | `object-fit: cover`, `saturate(.5) brightness(.72)`, obsidian+cobalt grade overlay, radial amber lift bottom-left |
| **L2 — LCD telemetry grid + bevel rings** | `−90px` (`scale 1.1`) | Fine 5.5px + coarse 22px LCD cell grid over the right half, giant chrome-gradient bevel ring stack (6 concentric dashed/solid circles), cobalt circuit traces, amber node dots and tick arcs | Inline SVG, `mix-blend-mode: screen`, `mask-image` diagonal fade so the grid dissolves toward the headline, `translate(140 46)` offset group so rings peek from behind the cut-out |
| **L3 — `MIRO // Y2K` display type + staircase** | `+40px` (`scale .9765`) | Michroma wordmark with white→steel chrome gradient text fill, `//` separator in cobalt, sub-line with cobalt rule, "on the bench now" live service dot, 3-column staircase with bevelled step edges, spec ledger, LCD vault panel | `background-clip: text` per word (avoids the one-wordmark-blur bug), step edges drawn as `::before` bars with `inset` white top highlight |
| **L4 — Watch cut-out** | `+145px` | Real Pexels photograph of a 1990s steel digital-analogue watch with machined hex-link bracelet, background removed (`rembg isnet-general-use`), transparent WebP, `rotate(-7deg)`, 9s float loop | `drop-shadow` stack (ambient + 2px top rim light), pointer tilt `--tilt-x/-y`, scroll `--par4` counter-drift at 118px, shadow ellipse under the dial |

Parallax model: pointer offset (−.5…+.5) → world `rotateX ±3.2° / rotateY ±3.6°` and cut-out
`translate ±16/12px`; scroll progress of the hero → world `translateY −46px`, cut-out extra
`−118px`. All eased with a `.55s` transition; everything collapses to a flat stack under
`900px` and freezes under `prefers-reduced-motion`.

---

## 2. Page inventory

| Page | Purpose | Interactive inventory (all scripted, all verified) |
|---|---|---|
| `index.html` | Vault: hero stage, bench-in-numbers counters, seam compare, movement ledger, 3-step process, closing CTA | Live seven-segment LCD clock (HH:MM:SS, repainted every second); infinite constants ticker (pauses on hover, duplicated track); 4-plane tilt + parallax hero; 4 count-up stats (IntersectionObserver); **fracture-seam compare** — drag the seam, keyboard arrow keys, range slider fallback, jagged 17-point clip-path polygon with chipped shards, amber seam glow, `role="slider"` + `aria-valuenow`; movement ledger filter (All 8 / In vault 3 / At bench 3 / Released 2) with live count; mobile drawer + focus trap; escapement sound toggle |
| `timepieces.html` | Register: 12 holdings under seal | Movement filter chips (All 12 / Quartz 3 / Automatic 4 / Kinetic 2 / Digital 3) with live count + empty state; **12 holographic foil 3D flip calibre cards** — click/keyboard flip (`rotateY 180°`, `backface-visibility`), animated multi-gradient foil sheen, 6-field calibre grid on the back, per-card Pexels photo front with hover zoom |
| `caliber-lab.html` | Simulator: run the calibre | **Escapement simulation** — SVG balance wheel, pallet fork and 20-tooth escape wheel animated by a deterministic model (`sin` phase at the true beat period, fork flip at zero crossings, escape wheel stepping one notch per beat); **beat-rate selector** (18,000 / 21,600 / 28,800 / 36,000 vph — changes the animation period, the model's base rate, the reserve drain curve and the sound tick rate); **amplitude slider** (200–310°, feeds rate error + beat error); **barrel wind slider** (0–100% ≈ 0–42 h, drains 1% every 12 s while running, rate drifts when below 33%); **4 lighting presets** (Bench lamp / Vault dark / Lume check UV / Daylight) retinting photo + stage grade + shadow; pause/release + reset; 4 live readouts (rate s/day, amplitude, reserve hours, beat error ms) with warning states; sim-seconds LCD; glossary |
| `vault-visit.html` | Booking: the room | **Private vault appointment `<dialog>`** — name/email/date/guests/shelf/notes form with per-field validation (name, RFC-style email, **date validation: must be in the future and Tue–Sat**, Sundays/Mondays rejected with a specific message), auto-defaulted to the next open day, `aria-invalid` + inline error text, done state with generated request reference (`MV-REQ · Sat 26.12 · 2 guests`); backdrop-click + Esc + X close, focus restore; 6-question FAQ accordion; 4-beat run-of-show steps; open/closed day dial; schematic SVG map |

Shared shell (`assets/js/site.js`): fixed header with scroll-solid state, burger drawer with
focus trap + Escape + scroll lock, **opt-in Web Audio escapement tick** (quartz = crisp 3.1 kHz
step + coil buzz; ≥4 Hz = alternating mechanical impulse/unlock clicks; rate follows the lab's
beat selector; suspended when the tab hides), `data-reveal` IntersectionObserver entrances,
seven-segment LCD renderer (`MV.drawLcd`), count-up utility.

## 3. Component inventory

- **4-plane 3D depth stage** (`.stage / .plate--l1…l4`) — swap any photograph, keep the Z ladder.
- **Stepped diagonal staircase** (`.stairs / .step--1…3`) — pure CSS step offsets + bevelled edges.
- **Chrome-gradient display wordmark** (`.hero__word`) — per-word `background-clip: text`.
- **Seven-segment LCD** (`MV.drawLcd`) — segment paths + digit map, colon support, amber-on-obsidian.
- **Fracture-seam compare** (`.compare`) — clip-path polygon seam + range/drag/keyboard + shard overlay.
- **Movement ledger rows + status tags** (`.ledger__row`, `.tag--vault/bench/out`).
- **Holographic foil 3D flip card** (`.card__flip / .foil`) — reusable for any product line.
- **Escapement simulator** (SVG balance/fork/wheel + model) — the lab's centrepiece.
- **Lighting preset system** (`data-light="bench|vault|uv|day"`) — swap presets, keep the stage.
- **Segmented selector** (`.seg__btn`) — vph, lighting, any 4-option choice.
- **Range-row sliders** (`.range-row`) — amplitude, barrel wind.
- **Readout chips** (`.readout`) with warning states.
- **FAQ accordion** (`.faq`) — `grid-template-rows: 0fr→1fr` height animation.
- **Appointment dialog** (`<dialog>` + validation) — reusable booking form.
- **Run-of-show steps** (`.vstep`), **process stairs** (`.process__step` with diagonal offsets).
- **Ticker** (`.ticker`), **count-up stats** (`.stat`), **CTA strip** (`.strip-in`), **map card** (SVG schematic).
- **Escapement Web Audio engine** (`site.js`) — opt-in, rate-following, visibility-aware.

Type: **Michroma** (display), **Familjen Grotesk** (text), **IBM Plex Mono** (data) — self-hosted
latin WOFF2 data URIs, no Google CDN at runtime. Palette: Brushed Obsidian `#0A0E14` 60% /
Titanium Mist `#F1F5F9` 30% / Electric Cobalt `#3B82F6` + Cyber Amber `#F59E0B` 10%.

Photography (all Pexels free licence, `&fm=jpg` pinned, verified HTTP 200 + `naturalWidth > 0`):
14866072 (treasury vault, hero L1 + process), 19882101 (steel vault doors, visit head + CTA),
8327865 (bench tools), 8327806 (loupe inspection), 14250606 + 39620227 (movement macros, seam +
lab stage), 39620185 / 18136803 / 34189734 / 10741544 / 1190830 / 36526490 / 4070966 / 5895639 /
15649354 / 8839604 / 12307366 / 10445217 (the twelve holdings). Cut-out: `assets/img/watch-cutout.webp`
(1500×1195, rembg `isnet-general-use` from Pexels 20197656).

## 4. Five-minute remix guide — swap the profession, keep the vault

The skeleton (4-plane stage → staircase → dark steel 60/30/10 → one amber accent) re-skins in
minutes. Copy the folder, rename the brand, change four things per profession:

1. **Fintech / crypto cold-storage vault** — keep L1 vault photo; L2 grid becomes a live orderbook
   lattice (reuse `lcdCell` pattern in cobalt only); wordmark → `LEDGER // 00`; the twelve cards
   become cold wallets (flip → key-custody detail); lab sliders → slippage / gas / risk presets;
   dialog → custody transfer request. Keywords: `vault`, `custody`, `seed`, `cold wallet`.
2. **Precision optics / microscope atelier** — L1 = lab bench macro; L2 ring stack = aperture
   rings; seam compare becomes before/after coating (already 90% built); lab = magnification /
   illumination / stage presets. Keywords: `optics`, `lens`, `coating`.
3. **Audio mastering suite** — L1 = console room; L2 = spectrum grid; LCD clock becomes BPM/level
   meter (reuse `drawLcd`); the escapement sim becomes an LUF-meter needle (same math, different
   pointer); lighting presets map 1:1 to room moods. Keywords: `mastering`, `studio`, `console`.
4. **Marine instrument maker** — L1 = harbour night photo; cut-out = instrument photo; the ledger
   becomes a depth-rating register; seam compare = hull scan; lab = pressure-chamber sim.
   Keywords: `marine`, `nautical`, `depth`.
5. **Knife / EDC workshop** — L1 = forge; flip cards = steel/edge geometry; seam compare = edge
   macro before/after; lab = grind-angle sim. Keywords: `forged`, `edc`, `blade`.
6. **Private server room / colocation** — L1 = rack aisle (Server Room tour heritage); L2 =
   telemetry; ledger = rack units; lab = thermal/load sim with the same four lighting presets.
   Keywords: `colocation`, `rack`, `uptime`.
7. **Ceramic kiln studio** — L1 = kiln room; seam compare = glaze crackle macro; lab = cone /
   ramp program sim. Keywords: `kiln`, `glaze`, `cone 10`.

Swap checklist: brand strings (7 files), `--chrome` gradient hues if the metal changes, L1/L4
photos + new `rembg` cut-out, ledger/card copy, dialog hours validation (`0`/`1` closed days in
`visit.js`), README keywords below.

## 5. Search index — dense keyword block (typo-tolerant)

`miro vault` `miro&vault` `miro vaults` `miro valut` `mirowault` `miro vualt` `y2k` `y-2k` `y2kwatch`
`y2k watches` `year 2000` `cyber 2000` `cyber-2000` `cyber2000` `millennium` `millenium` `2000s design`
`watch` `watches` `wristwatch` `wrist watch` `wristwatches` `horology` `horolgy` `horological`
`watchmaker` `watchmaking` `watch makng` `watchmaker portfolio` `watch shop` `timepiece` `timepeice`
`timepieces` `caliber` `calibre` `kaliber` `caliber lab` `calaber` `movement` `escapement` `escajpement`
`balance wheel` `beat rate` `vph` `beats per hour` `quartz` `kwartz` `automatic` `kinetic` `digital watch`
`ana-digi` `lcd` `seven segment` `7-segment` `sevensegment` `digital steel` `stainless` `steel` `titanium`
`sapphire` `brushed metal` `brushed steel` `chrome` `crome` `metallic` `vault` `valut` `vaults` `bank vault`
`vault door` `safe` `safe deposit` `hardware vault` `rotterdam` `netherlands` `wilhelminakade` `studio`
`atelier` `atellier` `bench` `workbench` `service` `servicing` `regulation` `sealing` `3d` `3-D` `three dee`
`3d parallax` `parallax` `parralax` `parallex` `depth stage` `cutout` `cut-out` `cut out` `knockout`
`transparent` `rembg` `background removed` `tilt` `pointer tilt` `hero` `hero effect` `non split hero`
`staircase` `stair` `stepped` `diagonal` `4 plane` `four plane` `layers` `layered` `depth` `compare`
`before after` `before/after` `slider` `drag compare` `image compare` `seam` `crack` `fracture` `voronoi`
`foil` `holographic` `holographic foil` `holo` `iridescent` `flip card` `flipcard` `3d flip` `rotatey`
`product cards` `filterable` `filter` `chips` `grid` `portfolio` `portofolio` `portfolo` `porfolio`
`portfolio template` `template` `templete` `templet` `template y2k` `website template` `site template`
`4 page` `multipage` `multi page` `static site` `no build` `zero dependency` `vanilla js` `css only effects`
`dark` `dark theme` `darkmode` `dark mode` `obsidian` `cobalt` `amber` `blue orange` `fintech` `fintech vault`
`cold storage` `custody` `luxury` `luxery` `premium` `swiss` `swiss made` `1999` `90s` `nineties` `retro tech`
`techno` `cyber` `cyberpunk` `terminal` `telemetry` `grid` `simulation` `simulator` `sim` `interactive`
`booking` `appointment` `reservation` `dialog` `form validation` `date validation` `faq` `accordion`
`web audio` `sound` `tick` `ticking` `escapement sound` `opt-in sound` `accessibility` `a11y` `keyboard`
`reduced motion` `prefers-reduced-motion` `responsive` `mobile` `landscape` `drawer` `hamburger`
`pexels` `free licence` `copyright free` `real photo` `photography` `macro` `gear` `gears` `gearing`
`jewels` `tourbillon` `chronograph` `diver` `dive watch` `field watch` `gilt` `lume` `luminous`
`horology portfolio` `watch portfolio` `watchmaker website` `watch brand site` `boutique` `brand site`
`michroma` `familjen grotesk` `ibm plex mono` `self hosted fonts` `woff2` `codesandbox` `csb.app`
`static template` `landing page` `product page` `lab page` `booking page` `template for watchmakers`
`template for vault` `template for fintech` `y2k template` `y2k portfolio` `cyber 2000 template`
`digital watch template` `steel watch template` `watchmaking template` `vault studio template`
`miro y2k` `miro and vault` `m&v` `mv04` `mv-04` `unit 04` `digital steel studio` `vault studio`

## 6. File map

```
miro-vault-y2k/
├── index.html            vault home — 4-plane stage, staircase, seam, ledger, process
├── timepieces.html       register — 12 flip cards + movement filters
├── caliber-lab.html      simulator — beat/amplitude/wind/light + escapement
├── vault-visit.html      booking — dialog, date validation, FAQ, map
├── sandbox.config.json   {"template":"static"}
└── assets/
    ├── fonts.css         Michroma / Familjen Grotesk / IBM Plex Mono as data URIs
    ├── img/watch-cutout.webp   rembg transparent watch (1500×1195)
    ├── css/  base.css · home.css · timepieces.css · lab.css · visit.css
    └── js/   site.js · home.js · timepieces.js · lab.js · visit.js
```

Fictional studio; no real brand affiliation. Photographs: Pexels free licence. Typefaces: Google
Fonts (OFL/licensed), embedded as data URIs.
