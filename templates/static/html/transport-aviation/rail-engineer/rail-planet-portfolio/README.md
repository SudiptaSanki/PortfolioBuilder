# Nadia Lindqvist — 3D Rail Planet Portfolio

A single-page portfolio built as a **small low-poly planet with a working railway**: nine stations sit along a closed track loop, a three-car train runs the line, and every control on the page — a click on a building, a tap on the bottom stops rail, the split-flap departure board, the arrow keys, or the driver's cab — moves the train and the camera to a station.

Everything is original: the persona, the copy, the project names, the buildings and the terrain are generated at runtime. The only outside assets are six free-licence photographs from Pexels and one Pexels portrait that was cut out locally with `rembg`.

- **Live site:** https://d6xnjg.csb.app/ (fixed build, 2026-12-18; replaces `trjfkk`)
- **CodeSandbox editor:** https://codesandbox.io/s/d6xnjg
- **Stack:** Vite 5 + Three.js r170 (no framework, no UI library), deployed as a **static** sandbox (`sandbox.config.json` = `{"template":"static"}`)
- **Fonts:** Sora (titles), Plus Jakarta Sans (UI + body) and JetBrains Mono (board cells), self-hosted as WOFF2 variable fonts **embedded as data URIs** — no Google Fonts request at runtime
- **Previews:** `downloads/rail-planet-portfolio-live.png` (opening hero), `downloads/rail-planet-portfolio-station.png` (Projects station + train), `downloads/rail-planet-portfolio-frames.png` (12-frame live strip: hero → ride → departure → travel orbit → arrival → cab → express)

`3d` `planet` `train` `railway` `threejs` `three.js` `webgl` `low-poly` `lowpoly` `portfolio` `portofolio` `portfolo` `portfoilo` `templete` `template` `interactive` `globe` `orb` `world` `cutout` `cut-out` `transparent portrait` `rembg` `glassmorphism` `glass` `frosted` `split-flap` `splitflap` `departure board` `station` `stations` `locomotive` `engineer` `enginear` `developer` `devloper` `systems engineer` `quant` `quantitative` `klein bottle of a site` `jonction` `train station portfolio`
Professions covered by the same shell: `developer` `designer` `photographer` `architect` `doctor` `lawyer` `teacher` `musician` `writer` `founder` `researcher` `engineer` `data scientist` `product manager`

---

## 1. What is on the page

### Opening state — the hero card

A frosted card floats over the rotating planet:

| Part | What it is |
| --- | --- |
| **Portrait well** | A 328 × 424 px cream well (`#f4e5c0`) holding a transparent **WebP cut-out** of a real Pexels portrait, bottom-anchored at 95 % height, so the subject is cropped by the well the way a photo booth crop is |
| **Name** | `Nadia / Lindqvist`, Sora 600 at 64 px, two stacked lines on desktop, one line at mobile |
| **Intro** | One sentence, Plus Jakarta Sans 17 px, 72 % cream |
| **Quick links** | `Résumé` (opens the print-ready résumé overlay), `LinkedIn`, `GitHub`, `Email` — underlined with a 35 % ink rule |
| **Primary CTA** | Cream pill, `Ride the train →`, which starts the ride at Home Station |
| **Secondary CTA** | Ghost pill, `Express: 30-second version`, which opens the fast-read executive summary |

Top chrome: **Résumé** (top-left), **train sounds** toggle and **Contact** (top-right). The sounds toggle is **off by default** and only starts a Web Audio context after a user gesture.

### The running state — planet, board, rail, station card

- **Split-flap departure board** (top centre): two rows, `NOW` and `NEXT`, with 12 character cells each, a caption in mono, and circular Prev/Next arrows. Every character flips through a `rotateX` fold, staggered 30 ms per cell, and the character swaps at the midpoint of the fold. During travel the board reads `NOW: DEPARTING`, `NEXT: <destination>`; after arrival it reads `NOW: <station>`, `NEXT: <the next one>`.
- **Stops rail** (bottom centre): a driver's-seat toggle, a `Ride the loop` button, nine station icon buttons (each with a lantern dot that lights once visited), and a reset button. The rail scrolls horizontally on narrow screens.
- **Station card**: a right-hand dock on desktop (440 px, `Platform 0…8` label, scrolling body, `Continue journey to …` + `Close`), and a **draggable bottom sheet** on mobile (46 dvh, drag or tap the handle to expand to 82 dvh). Cards are built per station: facts grid, timeline cards, metric tiles, chip groups, `<details>` case studies, a six-photo gallery grid and a contact block.
- **Driver's seat**: the camera drops behind the locomotive, the train keeps cruising the loop, the board updates at every station it passes, and the stops rail shows the cab as pressed. Leaving the cab returns to a station view.
- **Drag to orbit**: OrbitControls stay live in the overview and station views (damped, pan disabled, distance clamped 1.8–8 around a station and 14–40 in orbit).
- **Overlays**: Express summary, Résumé (print stylesheet included), and a gallery lightbox with prev/next and `Esc`.

---

## 2. How the 3D world is built

Everything below lives in `src/planet.js` (≈1,300 lines) and `src/noise.js`.

### Planet

- `IcosahedronGeometry(10, 5)` — 20,480 flat-shaded triangles. The geometry is non-indexed, so each face gets **one colour** (`geometry.attributes.color`), which is what gives the crisp low-poly facets rather than smooth vertex gradients.
- Elevation is a 3-octave fBm of the **normalised vertex direction**, so the field is continuous across the sphere with no seam at the poles. Land starts at a `smoothstep(0.44, 0.545, fbm)` threshold; relief and a sharper ridge term add mountains up to 2.4 units.
- Colour bands by height: shallow water → deep water → beach → meadow → leaf → pine → rock → snow, with a ±5 % per-face jitter so no two facets match.
- Every station also **lifts the ground beneath it**: `padElevation()` adds a 0.5-unit wide plateau with a 0.18-unit crown over a 0.26 rad radius, so a station is never in the sea and every stop sits on its own headland.

### Track

- The loop is a **great circle** around a tilted axis `(0.42, 0.56, 0.72)`, with Home Station projected onto the front of the globe as seen from the opening camera so the ring reads clearly on the hero.
- 720 samples are taken around it; each sample's ground height is read from the **real planet mesh with a raycast**, then graded: a running maximum swallows hill facets, a 13-sample box filter smooths the climb and a second pass keeps the ballast crown at least 0.075 above the terrain everywhere (measured 0.083–0.223 above the mesh, 0 buried samples).
- Geometry: a pale **ballast causeway** (crown + bevels + retaining faces that drop below the ground, `#DECBA6` / `#8A6A4C`), **two box-section rails** built as continuous closed ribbons (0.048 wide, rail head 0.092 above the crown, light steel top `#d6d2ec`, dark iron sides), **360 instanced sleepers** (0.40 × 0.036 × 0.118) laid flush on the crown along the radial normal, plus low piers under the tallest embankments. Every ribbon closes with modulo indexing, so there is no seam at `t = 1/0`.
- Each sample stores an orthonormal frame (`right = loopNormal`, `tangent` from the graded curve, `up = tangent × right`), so sleepers, rails, train cars, smoke and station platforms all share the exact same orientation.

### Train

- Three cars built from boxes and cylinders: **locomotive** (chassis, banded boiler, red nose, buffer, cab with lit windows, chimney, headlamp, six wheels), **cargo wagon** (bed, three crates, four wheels), **passenger coach** (body, roof, skirt, six lit windows, four wheels). Wheels sit at rail gauge (±0.13) and rest on the rail head.
- Cars are positioned by arc parameter: `carParamFor(i) = trainParam − facing × i × (carLength + gap) / circumference` (circumference read from the local loop radius), with `facing` set from the travel direction so the locomotive always leads — and the car basis is flipped with the facing, so the train never runs backwards.
- Orientation comes from a right-handed basis `(tangent × facing, up, side × facing)` placed at `rail head height`, so cars sit on the track rather than in a flat plane.
- Travel uses an eased time-based move (`easeInOutCubic`, duration `0.9 + |delta| × 8` s, clamped 1.3–5.2 s) so acceleration and braking are smooth; cab cruise is `0.024` loops/s.
- **Smoke**: 16 sprite puffs with a canvas radial-gradient texture, pooled and recycled from the chimney's world position, drifting along the local up vector and fading over 1.8 s.

### Camera

- Every view has a **local up vector**: overview uses world Y, station views use the station's radial normal, cab mode uses the track frame's up — the camera `up` is slerped during tweens, so the horizon is always level with the surface (no sideways/upside-down station or cab frames).
- Tweens interpolate **spherically around the planet** (slerped direction, interpolated radius, and a `minCamRadius` clamp of terrain + 1.0) so the camera can never pass through the planet or hills between a station and the orbit hold position.
- Station framing looks from the track side across the rails to the building, shifts left of the desktop dock (488 px) and up above the mobile sheet, and pulls back on portrait/landscape so the whole diorama fits the free area. The active station's floating label fades out because the physical sign board carries the name.
- Travel orbits slowly above the destination (radius 27, or wider on narrow screens so the whole globe fits), then descends to the station. Drag-to-orbit (OrbitControls) stays live in overview and station views; the cab uses a damped follow camera behind the locomotive looking down the track.

### Stations

Nine groups, each placed at `i/9` of the loop on a flat campus plateau levelled to the terrain under its centre (radius ≈ 0.2 rad, blending out to 0.34 rad). Local frame: `x` across the track (building side is `-x`), `y` radial up from campus ground, `z` along the track. Each has a platform slab, a foundation plinth, a building whose facade faces the platform/track, a cream name board on two posts above the platform, two lamp posts on the platform edge, a floating label sprite whose world size is rescaled every frame, and an invisible 1.05-radius pick sphere:

| # | Station | Building |
| --- | --- | --- |
| 0 | Home Station | gabled station house, red roof, hanging lit sign, two lamp posts |
| 1 | About | cottage with a porch, chimney and warm window |
| 2 | Education | clock tower with a spire and a school room |
| 3 | Experience | four-storey office block with individually lit windows and an antenna |
| 4 | Projects | workshop with a teal roof, silo and a three-legged derrick |
| 5 | Skills | round workshop with a pipe run and a chimney |
| 6 | Honors | open pavilion on four columns with a cup on a plinth |
| 7 | Gallery | white gallery with a lit frame and a canopy |
| 8 | Contact | post office with a mailbox and a telegraph pole |

Each carries a **canvas-texture sign** on two posts, a floating **label sprite** whose world size is rescaled every frame to keep a constant screen size, and an invisible 0.42-radius pick sphere so the building is easy to hit.

### Trees, rocks, clouds

Forest trees (2,400 attempts), station backdrop rings and mountain rocks are all rejected inside the railway corridor (`|dir · loopNormal| < 0.10`, ≈ 1 unit) and inside station campuses (`< 0.25 rad`, ≈ 2.5 units) — so no tree, bush or rock ever grows through the track, train or a building. Clouds orbit at `1.40–1.58 R`, clear of station roofs.

### Sky, light, camera

- Sky is a 160-unit back-side sphere with a three-stop gradient shader (`#141127` → `#221834` → `#3e2437`) plus a magenta horizon band; 900 points make the star field; a magenta additive sprite sits at the planet's centre to produce the rim glow.
- Lights: warm key from the camera side, cool fill from the opposite side, a magenta rim from below, a bright hemisphere and a little ambient — no shadows, so the scene holds 60 fps on integrated graphics and renders in software WebGL.
- Camera: a **deterministic tween** (`startTween`, smoothstep over 1.15–1.5 s) rather than exponential damping, so arrival time is the same on a slow phone; OrbitControls take over only when the tween finishes. Station framing is pulled back by up to 1.5× in portrait so the diorama still fits a 390 px screen.
- `prefers-reduced-motion` disables auto-rotation, flips and the tween.

---

## 3. File map

```
rail-planet-portfolio/
├─ index.html                  # DOM skeleton, meta, favicon, all chrome
├─ package.json                # Vite + three (dev only — not deployed)
├─ vite.config.js              # base './', single CSS file, no asset inlining
├─ sandbox.config.json         # {"template":"static"}
├─ public/nadia-cutout.webp    # transparent portrait (rembg + defringe)
├─ src/
│  ├─ main.js                  # UI state machine: board, rail, dock, overlays, audio
│  ├─ planet.js                # all Three.js: planet, track, stations, train, camera
│  ├─ data.js                  # persona + all nine stations' content
│  ├─ noise.js                 # value noise, fBm, smoothstep, clamp
│  ├─ styles.css               # design tokens, glass chrome, responsive layout, print
│  └─ fonts.css                # three variable WOFF2 fonts as data URIs
└─ dist/                       # build output that gets deployed
```

### Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#F1DDB5` cream | text, primary buttons |
| `--on-ink` | `#1a1733` | text on cream |
| `--sky-indigo` | `#1C1A3D` | glass tint, board tiles |
| `--dusk-magenta` | `#C2577A` | rim light, gallery accents |
| `--lantern` | `#FFB347` | visited dots, lamps, lit windows |
| `--glass-alpha` | `0.52` | dock/board/bar glass |
| radii | 40 / 32 / 30 px | card / inner well / pill |

World palette (used by the terrain and buildings): meadow `#A8CE62`, leaf `#79A845`, pine `#357a58`, sea `#2f9aa8`, shallow `#73ddcb`, sand `#F0D9A4`, stone `#A99D92`, roof `#D2563E`, wood `#C47B45`, teal `#3FA39C`, brass `#E3B04B`.

---

## 4. Remix in five minutes

The whole site is content-driven: **`src/data.js` is the only file you have to edit** for a new profession. Station names live in `stationList`, the nine card bodies are rendered by `renderStation()` in `src/main.js` from the exported objects.

1. **Change the persona** — `person` (name, `splitName`, role, tagline, home, email, links). The hero card reads it directly.
2. **Change the copy** — `about`, `education`, `experience`, `projects`, `skills`, `honors`, `gallery`, `express`, plus `stationList` for the station names.
3. **Swap the portrait** — replace `public/nadia-cutout.webp` with any 1,000 px-wide transparent cut-out (PNG or WebP). If you only have a JPG: `pip install rembg pillow` then
   `python -c "from rembg import remove; from PIL import Image; Image.open('in.jpg').save('out.webp')"`.
   Because the well is cream, cut-outs made from a light studio background look best.
4. **Swap the photographs** — every gallery entry is a Pexels URL; keep the `?auto=compress&cs=tinysrgb&w=900&fm=jpg` suffix, since `fm=jpg` is what stops Pexels serving AVIF to Chrome.
5. **Recolour the world** — the `PALETTE` object and the `sea/shallow/beach/grass/leafC/pineC` colours in `buildPlanet()`. Keep the `--ink` cream and change `--glass-tint` in `styles.css` for the chrome.
6. `npm install && npm run dev` for local work, `npm run build` for `dist/`, then upload `dist/` with `sandbox.config.json` = `{"template":"static"}` (omit `package.json` when deploying to a static sandbox, or CodeSandbox will treat it as a bundler project and mis-serve the assets).

### Six professions, same shell

| Profession | What to change | Why it still works |
| --- | --- | --- |
| **Photographer** | name, tagline; Gallery becomes the first card in the nav order; `gallery` gets 12 images; Projects → `Series` | The diorama already frames a place; portraits of a place read as bodies of work |
| **Architect** | `projects` → built/unbuilt pairs with `context / my part / results`; Education → MArch; Skills → software + materials | The case-study `<details>` blocks match an architect's project sheet |
| **Doctor / clinician** | About → speciality + languages; Experience → rotations with `results` as outcome metrics; Honors → board certifications; drop the Orderbook-style numbers | Metric tiles read as clinical outcomes rather than trading stats |
| **Lawyer** | Experience → matters with `What I did` bullet lists; Honors → admissions and bar; Contact gains an intake note | The station cards already separate summary, detail and evidence |
| **Musician / writer** | Projects → releases or books with a `Listen / Read` link in `note`; Gallery → covers; Time-based sections replace degrees | Nine stops become nine chapters of a catalogue |
| **Founder / PM** | Experience → roles with growth metrics; Skills → discovery, roadmapping, analytics; Honors → talks | The metric tiles were designed for exactly those numbers |
| **Data scientist / researcher** | Projects → papers with `context / method / results`; Education → publications; add a `Datasets` stop | The `<details>` case format is a paper abstract with a body |

---

## 5. What was verified

**2026-12-18 fix pass — frame-by-frame comparison against `https://pandey-anshika.vercel.app/`:**

Root causes found in the previous build:

1. **Camera flew straight through the planet.** Travel and arrival tweens lerped the camera in a straight world-space line between stations on opposite sides of the globe, so mid-flight frames rendered from inside the sphere (planet back-faces culled → only floating track, trees and pads visible, then a full-screen terrain colour). Cab and station views also used the world Y axis as camera up, so station/cab frames were tilted sideways.
2. **Track buried and floating.** The smoothed loop radius sank up to 0.19 units below the rendered terrain mesh and floated up to 0.70 above it; the ballast ribbon was a flat 2-vertex strip with no side faces, so it looked disconnected from the ground. Rails were thin purple tubes built from a 720-point CatmullRom curve.
3. **Station models were rotated into the track and half-buried.** Buildings were authored in the wrong local axis, the 1.4× pad overlapped the track centreline, signs faced away from the camera, and station groups were pinned at the track height (floating above the ground) instead of ground level.
4. **Trees and rocks grew through the track, train and buildings** (no corridor or campus clearance).
5. **Train ran backwards on reverse trips** — `facing = -1` reordered the cars but never flipped their orientation basis; smoking chimney puffs were all NaN (a one-argument `addScaledVector` call) so no smoke ever rendered.
6. **Travel orbit was clamped** to the station `maxDistance` (14) by `OrbitControls.update()`, so the orbit hold collapsed on mobile and looked too close on desktop.

All six were fixed in `src/planet.js` (see *Track*, *Train*, *Camera*, *Stations*, *Trees* above), rebuilt, deployed to https://d6xnjg.csb.app/ and verified frame by frame:

- Geometry checks on the built bundle: 720 loop samples, clearance over the planet mesh **0.083–0.223**, **0 buried samples**, 0 NaN meshes across 233 meshes, loop frames orthonormal (max dot error 0), seam spacing ratio 1.008 (no gap/jump at `t = 1/0`), car bases det = +1 for both facings, 9/9 stations upright with 0.000 ground gap.
- Live frame timeline at 1440×900 (`downloads/rail-planet-portfolio-frames.png`): hero → Ride → Home Station → depart → travel orbit → arrival → Driver's seat → Skills pass → Gallery → Express → Express jump. No inside-planet or blank frames at any point.
- Live checks on `https://d6xnjg.csb.app/`: **0 px overflow** at 1440×900, 390×844 and 844×390 before and after the station card; **0 app console/page errors**; hero cut-out `complete && naturalWidth = 1001`; all nine stops open the right card/platform; clicking a building on the globe (raycast pick) starts the ride; departure board Prev/Next wrap correctly; `ArrowLeft`/`ArrowRight`; Continue journey; Driver's seat enters the cab, passes stations with board updates, and exits back to the station; Express overlay opens from Home Station, has 8 jump buttons and lands on the right platform; Résumé opens/closes on `Esc`; Gallery 6/6 Pexels photos load (`naturalWidth = 900`); lightbox opens, steps and closes on `Esc`; sound toggle flips `aria-pressed`; reset returns to the hero.

Earlier pass (2026-12-18, pre-fix build `trjfkk`, kept for history): 0 px overflow and 0 errors at the same three sizes, all nine stops, lightbox, express, résumé, sound, mobile sheet drag.

Known limits: the buildings are deliberately simple low-poly foils to the terrain — they read at diorama distance, not as individual architectural models. WebGL is required; there is no 2D fallback, and `prefers-reduced-motion` only removes motion, not 3D.

---

## 6. Credits

- Photography: Pexels (free licence), six gallery images plus one portrait, all real photographs.
- Portrait cut-out: `rembg` with `u2net_human_seg`, then an alpha trim, colour decontamination and a premultiplied resize.
- Type: Sora, Plus Jakarta Sans and JetBrains Mono (SIL Open Font License), served from this build, not from a CDN.
- Everything else — the planet, the track, the train, the buildings, the split-flap board, the copy — was authored for this template.
