# Helio & Orbit — Cel-Shaded 3D Orrery Portfolio
  
**Dr. Tomás Herrera · Science Author & Planetarium Director**  
Next.js 15 (App Router, static export) · React 19 · Three.js 0.170 · zero runtime CDN requests

> A quiet, comic-inked 3D solar system you ignite like a match. Scroll through five chapters while the camera flies between worlds; click any planet and its dossier opens. Every book, paper, DOI and dome show is fictional demo copy.

Live demo: **https://353wz7.csb.app/** · Editor: **https://codesandbox.io/s/353wz7**

---

## 1. What this template is

| | |
|---|---|
| **Archetype** | Academic / science communicator & creator portfolio — usable as a personal site for an author, researcher, astronomer, planetarium director, science speaker, educator or science-podcast host |
| **Hero architecture** | Full-bleed interactive 3D stage + bottom editorial bar (no split left-text / right-image hero, no photo plates, no card grid over the scene) |
| **Reference direction** | The cel-shaded Moebius-comic 3D solar system and scroll storytelling of *themonolithproject.net* — rebuilt from scratch with a different story, palette, typography, geometry and copy |
| **Anti-formula** | ZERO `background photo + cutout + 6-plate grid`. The scene itself is the interface: clicking a planet *is* the UI |
| **Visual system** | Deep cosmic teal-indigo `#0E1A2B`, ochre gold `#E6B450`, terracotta rust `#D96B43`, sage orbits `#7A9E8F`, parchment comic cards `#F2E9D8`, ink outlines `#090D14` |
| **Type** | **Syne** (display, variable 400–800) · **Instrument Serif** (editorial italic accents & excerpts) · **IBM Plex Sans** (body) · **IBM Plex Mono** (labels, data, coordinates) — all self-hosted as base64 WOFF2 inside `app/fonts.css` |
| **Size** | One route, ~18 kB page JS + shared React/Next runtime; the Three.js scene is a lazily imported client chunk |

---

## 2. Signature experience

1. **Ink-drawn orbital-ring preloader** — three inked ellipses draw themselves around a terracotta sun while a gold moon orbits, the caption *"Drawing the orrery — Sol 01 / 05"* counts in, then the sheet wipes upward. Skipped entirely under `prefers-reduced-motion` (CSS hides it, JS exits on the first effect).
2. **"Ignite the Spark"** — the opening orb sits inside a soft dark halo (an eclipse over the sealed sun). Click it, or press **Enter**, and sixteen hand-inked rays burst outward while the eight worlds pop out of the sun in a staggered scale-in and the camera pulls back to the full orrery. The wrapper ignores pointer events except on the orb, so scrolling is never blocked. Under `prefers-reduced-motion` the orrery is already fully visible and the orb simply dismisses itself with no burst.
3. **Cel-shaded orrery (Three.js)** —
   - `MeshToonMaterial` with a 5-step `NearestFilter` gradient ramp for flat comic shading,
   - inverted-hull ink outlines (`BackSide` black shells) on every body and the sun,
   - procedurally painted banded / rocky / icy textures (seeded canvas, zero image assets),
   - eight clickable bodies: **Sol, Meridian, Potamo-c, Kestrel-9b, Vespera-4c, Halcyon (ringed gas giant), Bruma, Nyx Minor**,
   - hand-inked sage orbit loops with parchment dash arcs, a 260-rock instanced asteroid belt, a comet on an eccentric orbit with a trail, solar corona loops and a glow sprite,
   - Halcyon's ring system built from a radial canvas texture + double rim lines,
   - hover reticle, pointer-parallax camera, keyboard control on the canvas (`← → ↑ ↓` cycle worlds, `Enter` opens the highlighted dossier).
4. **Scroll-driven camera chapters** — `01 Ignition`, `02 Exoplanets`, `03 Planetarium`, `04 Publications`, `05 Bookings`. A scroll spy picks the active section; the camera smooth-lerps between five framing presets and orbiting slows while a chapter is framed. Chapter copy fades from 32% to full opacity as it becomes active.
5. **Click-to-open depth (radical minimalism)** — each chapter shows only a label, a crisp title, one or two human sentences and a single subtle link. Everything denser opens in a parchment sheet:
   - **World index** (8 world chips → each opens its planet dossier),
   - **Shows & dome specs** (4 planetarium programmes + 5 specs, dossier and booking links),
   - **Books & papers** (All / Books / Papers tabs with arrow-key support, 3 books with mini cover art and 4 papers with placeholder DOI links),
   - **Booking, calendar & press kit** (2027 speaking calendar, 2 copyable bios, 6 press facts, illustrated SVG portrait, downloadable `.txt` fact sheet, booking CTAs).
6. **Planet dossiers** — clicking a planet in the 3D scene (or a chip) flies the camera to it and opens a compact comic card: Lecture abstract · Publication DOI · Planetarium show spec · Book excerpt. Escape, ✕ or "Back to the orbit" returns the camera to the chapter framing.
7. **Speaking & Collaboration Inquiry `<dialog>`** — a native modal with validation (empty submit flags 3 fields with `aria-invalid` and inline errors), a confirmation state with a `HO-XXXXXX` reference, an "Edit request" round-trip, and local-only storage (`localStorage → helio.inquiries`). Nothing is transmitted; the dialog says so.
8. **Unique chrome, kept quiet** — a single wordmark + `Index` button in the top bar, five tiny chapter dots on the right edge (desktop), a solar-flare reticle cursor on fine pointers, and a soft backdrop on the full-screen Index. No stat badges, no glowing HUD, no button bars, no telemetry readouts.

---

## 3. The five chapters

| # | Chapter | Title | What it carries |
|---|---|---|---|
| 01 | Ignition | **Helio & Orbit** — *Notes from the small hours of the sky.* | The stage, the spark orb, the scroll cue |
| 02 | Exoplanets | **Reading light through alien air.** | Link → World index sheet (8 worlds) |
| 03 | Planetarium | **The dome at the edge of the Pacific.** | Link → Shows & dome specs sheet (4 shows, 5 specs) |
| 04 | Publications | **Books, papers, and other ways of looking.** | Link → Books & papers sheet (tabs, DOIs, excerpts) |
| 05 | Bookings | **Bring a planet to your room.** | Link → Booking, calendar & press kit sheet → Inquiry dialog |

Each dossier belongs to one world:

| World | Type | Dossier |
|---|---|---|
| Sol | Book excerpt | *The Small Hours of the Sky* (2024) |
| Meridian | Lecture abstract | *Ignition: How a Star Learns to Shine* |
| Potamo-c | Planetarium show | *Potamo: A World of Steam* (19 min, recorded) |
| Kestrel-9b | Keynote abstract | *Reading Light Through Alien Air* |
| Vespera-4c | Book excerpt | *Worlds on the Edge* — Ch. 4 |
| Halcyon | Planetarium show | *Halcyon: A Ringworld in Six Movements* (34 min, live) |
| Bruma | Planetarium show | *Bruma: The Winter Sky* (26 min, live, bilingual) |
| Nyx Minor | Book excerpt | *A Ringworld Almanac* — Entry 12 |

---

## 4. File map

```
helio-orbit-cel-nextjs/
├── package.json               next 15.5.31 · react 19.1.1 · three 0.170.0
├── next.config.mjs            output: 'export', trailingSlash, images.unoptimized
├── sandbox.config.json        {"template":"static"} for csb.app static delivery
├── app/
│   ├── layout.js              metadata, viewport, font gate (CLS = 0), CSS imports
│   ├── page.js                renders <HelioShell/>
│   ├── fonts.css              self-hosted WOFF2 data URIs (built by helio-work/build_fonts.py)
│   ├── lib/
│   │   ├── data.js            ALL copy & content — brand, chapters, 8 planets + dossiers, shows, books, papers, events, press kit
│   │   └── orreryStage.js     the Three.js stage (scene, textures, camera chapters, spark, raycast, telemetry)
│   ├── components/
│   │   ├── HelioShell.jsx     state: sparked / active chapter / dossier / sheet / inquiry / menu; scroll spy; global keys
│   │   ├── OrreryStage.jsx    canvas + WebGL lifecycle, SVG ink fallback, hover tooltip
│   │   ├── SparkIntro.jsx     ignite orb, halo, burst rays
│   │   ├── Preloader.jsx      ink orbital-ring preloader
│   │   ├── ReticleCursor.jsx  solar-flare reticle cursor (fine pointer only)
│   │   ├── TopBar.jsx         wordmark + Index button
│   │   ├── ChapterRail.jsx    five quiet dots
│   │   ├── MobileMenu.jsx     full-screen Index sheet
│   │   ├── HeroChapter.jsx    01 Ignition section
│   │   ├── StoryChapter.jsx   reusable quiet chapter (label, title, lede, link, hint)
│   │   ├── DetailsSheet.jsx   click-to-open sheets: worlds / shows / pubs / booking
│   │   ├── Dossier.jsx        planet dossier card
│   │   ├── InquiryDialog.jsx  native <dialog> inquiry form + confirmation
│   │   ├── SiteFooter.jsx     one quiet footer row
│   │   └── useReducedMotion.js
│   └── styles/
│       ├── base.css           tokens, type, buttons, preloader, cursor, top bar, rail, index, footer
│       ├── stage.css          orrery canvas, vignette, grain, spark intro & burst
│       ├── chapters.css       hero + story chapters + directional scrims + responsive
│       ├── sheets.css         content inside sheets: chips, shows, tabs, books, papers, calendar, press kit
│       └── dialogs.css        sheet / dossier / <dialog> shells, form fields, responsive bottom sheets
└── README.md
```

### State & data flow

```
scroll ──▶ HelioShell scroll spy ──▶ active (0–4)
                                   ├─▶ stage.setChapter(active)   → camera preset + section[data-active]
                                   ├─▶ closes dossier/sheet
                                   └─▶ html[data-chapter]

canvas click / chip / show card ──▶ selectPlanet(id) ──▶ Dossier + stage.focusPlanet(id) ──▶ camera flies
"Open the …" link ──▶ DetailsSheet(sheet) ──▶ chip / excerpt / show dossier ──▶ selectPlanet
Index → Booking inquiry | dossier CTA | show "Book this show" | booking sheet CTA ──▶ InquiryDialog
```

`OrreryStage` writes verification telemetry into `[data-testid="orrery-telemetry"]` (`data-ready`, `data-sparked`, `data-chapter`, `data-focus`, `data-cam`, `data-arrived`, `data-frames`, `data-nonbg`, `data-hover`, `data-pos`, `data-reduced`, `data-sparkcount`). `window.__helioStage` exposes read-only helpers (`getState()`, `project(id)`) for harness checks.

---

## 5. Performance, accessibility & reduced motion

- **Zero CLS** — a tiny body-level `<style>`/`<script>` gate hides the page until the self-hosted data-URI fonts resolve (`html.fonts-ready`), so the first painted layout is the final one; measured CLS is `0.000`.
- **Zero CDN** — fonts are base64 WOFF2 inside the CSS bundle; geometry, planet textures, rings, stars and the glow are procedural.
- **`prefers-reduced-motion`** — preloader hidden, cursor reticle unmounted, no continuous render loop (one static frame per state change), camera cuts instantly on chapter/dossier changes, spark dismisses without burst, story cards always opaque.
- **WebGL fallback** — if the context cannot be created, an ink-drawn SVG orrery replaces the canvas and the page keeps working.
- **Keyboard** — skip link, canvas is focusable (`← → ↑ ↓`, `Enter`), sheet/dossier/menu close on `Escape` in layers, the Index traps focus on open, tabs support arrow keys, focus-visible rings in gold.
- **Mobile** — sheets and dossiers become bottom sheets, Index replaces the dot rail, touch taps on planets open dossiers directly (`touch-action: pan-y` keeps vertical scroll).
- **Security/privacy** — the inquiry form never sends data; it stores up to 10 prepared inquiries in `localStorage` only and says so in the UI.

---

## 6. Verification summary (live `csb.app`)

| Viewport | Checks passed | CLS | Horizontal overflow | App console/page errors |
|---|---|---|---|---|
| Desktop 1440×900 | 148 / 148 | 0.000 | 0 px | 0 |
| Mobile 390×844 (touch) | 134 / 134 | 0.000 | 0 px | 0 |
| Landscape 844×390 (touch) | 134 / 134 | 0.000 | 0 px | 0 |
| Reduced motion 1440×900 | 138 / 138 | 0.000 | 0 px | 0 |

The Playwright harness (`/workspace/helio-verify/verify.mjs`) covers: preloader lifecycle, WebGL canvas non-empty pixel probe, spark via click and via keyboard, hover deltas, chapter scroll + camera travel telemetry, direct 3D click on a planet, sheet/dossier/dialog flows, tab filtering, copy-bio, empty + valid form submission, Index menu, rail jumps, footer, reduced-motion static rendering, CLS, overflow and console errors.

---

## 7. Customising

- **All copy** lives in `app/lib/data.js`: `BRAND`, `CHAPTERS`, `PLANETS` (+ `dossier`), `SHOWS`, `BOOKS`, `PAPERS`, `EVENTS`, `PRESS`, `BIO_SNIPPETS`. Chapter story text lives in `app/components/HelioShell.jsx` (props to `StoryChapter`).
- **3D art** lives in `app/lib/orreryStage.js`: `ART` (radius, orbit radius, speed, starting angle, base/band/accent colours, `ring`), `CHAPTER_CAMS` (focus body, camera offset, horizontal shift), `ORDER` (keyboard cycle). Changing a planet's `id` also means updating `PLANETS` in `data.js`.
- **Colour tokens** are at the top of `app/styles/base.css` (`--space`, `--gold`, `--rust`, `--sage`, `--parchment`, `--ink`).
- **Fonts** — replace WOFF2 files in `helio-work/fonts/`, rerun `helio-work/build_fonts.py`, rebuild.
- **Build & export** — `npm install && npm run build` → static site in `out/`. Deploy by POSTing the `out/` files (plus `sandbox.config.json` = `{"template":"static"}`, no `package.json`) to `https://codesandbox.io/api/v1/sandboxes/define?json=1`; see `helio-verify/deploy.py`.

---

## 8. Search keywords & typo aliases (for template search)

**Primary keywords**  
cel shaded 3D portfolio · cel-shaded solar system website · Moebius comic 3D orrery · Three.js orrery template · Next.js 15 static export portfolio · scroll storytelling 3D website · interactive solar system · planetarium director portfolio · science author portfolio · astronomy portfolio · exoplanet researcher portfolio · science communicator speaker site · academic creator portfolio · comic ink 3D website · toon shader Three.js · orrery portfolio · Helio & Orbit · Dr. Tomás Herrera · The Meridian Planetarium · Ignite the Spark

**Concept / style aliases**  
monolith project style · themonolithproject · monolith solar system · monolith 3d scroll site · comic book space site · bande dessinée sci-fi web · ligne claire 3D · ink outline 3D site · toon shaded planets · ringed gas giant website · asteroid belt webgl · orbital camera scroll · chapter scroll storytelling · planet dossier · clickable planets · ignite spark intro · radial burst intro · solar flare cursor · reticle cursor · orbital ring preloader · planetarium show template · speaking calendar portfolio · press kit template · pub library / publication list template · DOI list template

**Common misspellings / typos**  
helio and orbit · helio & orbitt · helio orbit · helios orbit · helio orrery · helio cel-shaded · helio cel shaded · cel shaded · cell shaded · cel-shaded · cel shading · toon shader · toonshader · moebius · mobius · moebeus · moebius comic · moebius style · monolith · monolithproject · monopolos · orery · orrery · orrery3d · orrerry · ortary · solar systm · solar sistem · solarsystem · planetarium · planetarium template · planetarium director · planetarium show · planetariun · exoplanet · exoplanets · exo planet · exoplanets portfolio · astronomia · astronomy · astronomie · astonomy · cosmoss · cosmic portfolio · sci fi portfolio · sci-fi author portfolio · science author · science writer · science communicator · science communication portfolio · keynote speaker portfolio · keynote booking · nextjs · next.js · next js 15 · nextjs15 · next.js template · react 19 template · three.js · threejs · three js orb · webgl orrery · webgl solar system · 3d portfolio template · 3d author website · scroll storytelling · scroll story site · comic 3d · comic 3d website · comic style 3d · comic web site · interactive planetarium website · dr tomas herrera · tomas herrera · tomás herrera · meridian planetarium

**Use-case aliases**  
author portfolio template · writer portfolio · science speaker website · researcher personal site · professor portfolio · lecturer portfolio · museum / science museum portfolio · planetarium website · observatory website · astronomy club site · kids science educator portfolio · STEM communicator site · book author template · publications list website · press kit website · speaking engagements template · booking form template

---

## 9. Credits & licences

- **Fonts**: Syne, Instrument Serif, IBM Plex Sans and IBM Plex Mono — SIL Open Font License 1.1. Embedded as base64 WOFF2 in `app/fonts.css`.
- **Libraries**: Next.js (MIT), React (MIT), Three.js (MIT).
- **Everything else** (identity, copy, planets, books, papers, DOIs, shows, events, press kit, portrait SVG, procedural textures) is original and fictional; no names, text, code or assets from any reference site were copied.
- Built as a demo portfolio template; replace the fictional doctor, books and shows before using it as a live personal site.
