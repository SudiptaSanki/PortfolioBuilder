# Rohan Mehra — Personal Portfolio & Product Builder

> **PORTFOLIO TYPE: PERSONAL PORTFOLIO · USABLE & DETAILED**
> A deployable one-page personal portfolio for an indie product builder, design engineer or multi-disciplinary maker — not a gallery mock-up and **not** the retired “background photo + cutout + 6-plate grid” formula. Built with **React 18 + Vite 5.4 + Three.js (WebGL)**: a real 3D floating glass-card cluster with an orbital particle field, a 0→100 split-curtain preloader, a floating Dynamic Island navbar, a magnetic dot+ring cursor with a cursor-tail image trail, character-split kinetic headlines, and an editorial Selected Builds index that spawns a tilted preview and opens native `<dialog>` case studies.

| | |
|---|---|
| **Portfolio type** | **PERSONAL PORTFOLIO** — usable, detailed, ready to personalise |
| **Template name** | `rohan-mehra-personal-react` |
| **Stack** | React 18.3 · Vite 5.4.21 · Three.js 0.170 · plain modern CSS (no UI framework, no animation library) |
| **Live preview** | **https://7ctvms.csb.app/** · editor: https://codesandbox.io/s/7ctvms |
| **Lifetime 3D preview** | `https://7ctvms.csb.app/?hq=1` (full-resolution WebGL capture mode) |
| **Source folder** | `templates/rohan-mehra-personal-react/` |
| **Hero architecture** | Full-bleed **Three.js WebGL stage** (floating glass/mesh card cluster + orbital particles + orbit rings) with an editorial type stack — no background photo, no cutout, no bento |
| **Palette** | Midnight Slate `#070B14` · Electric Cobalt `#2563EB` · Ice Mist `#F1F5F9` · Cyan Accent `#38BDF8` |
| **Type** | Sora (display) · Manrope (body) · IBM Plex Mono (labels) — self-hosted WOFF2 data URIs, zero Google Fonts CDN |
| **Photography** | 8 verified Pexels photographs, every URL pinned with `&fm=jpg` (HTTP 200 + loaded in Chromium) |
| **Motion** | Three.js drag/scroll/velocity hero · preloader counter + split curtain · Dynamic Island pill morph · magnetic cursor + tail trail · split-text reveals · floating list preview · Hover-Delta states · full `prefers-reduced-motion` path |
| **Deliverable screenshots** | `downloads/rohan-mehra-personal-live.png` (1440×900 hero) · `downloads/rohan-mehra-personal-sections.png` (1440×5400 section strip) |
| **Verification** | **76 / 76 live checks passed** at 1440×900, 390×844, 844×390 and reduced motion — 0 app errors, 0px overflow, Zero-CLS |

---

## 1. What makes this a usable **Personal Portfolio**

A showcase gallery is not a portfolio a person can actually send to a client or hiring manager. This template ships the real sections visitors expect, with clean hierarchy, short copy blocks and working interactions around every one of them.

| Expected Personal Portfolio section | How this template delivers it |
|---|---|
| **Hero with identity & availability** | Full-bleed Three.js stage, character-split **“Rohan Mehra”**, role line, lede, live status **“Open for 2027 collaborations”**, CTAs **“Explore Builds”** and **“Say Hello”**, quick stats (`07` yrs shipping · `18` products · `BLR` Bengaluru · remote), drag cue and scroll cue |
| **About / Story & Values** | Three-paragraph story, signature, studio desk photograph with caption and corner marks, quick stats (`7 yrs`, `18`, `Bengaluru`) and three numbered working principles |
| **Selected Projects / Case Studies** | Five real structured builds (Ledgerline, Sift, Kite, Northstar, Fieldnote). Each row opens a native `<dialog>` case-study inspector with **3 views** — `01 Problem`, `02 Approach`, `03 Outcome` — measurable outcomes, stack tags and **live + repo links** (`target="_blank" rel="noopener noreferrer"`) |
| **Skills & Tools** | Three-column capability matrix (Frontend & Motion · Systems & APIs · Design & Craft) with 18 concrete skill rows and a short “how I use it” note on each |
| **Writing / Notes or Now** | Three short essays with full essay reader (`<dialog>`, pull quote, 6 paragraphs each) + a **Now** panel (Building · Reading · Off the clock) |
| **Testimonials / Endorsements** | Two endorsements from named collaborators with portraits, roles and working context |
| **Contact / Coffee Chat dialog** | Contact panel with “Book a coffee chat”, email, fit list, location and availability; the coffee-chat `<dialog>` is a full 2-step request flow (slot, name, email, topic, note → validation → request summary → mailto draft, copy details, edit back) |
| **Footer** | Clean two-line footer: brand + section links + back-to-top, then copyright and colophon with email |

**Who this suits:** indie product builders, design engineers, fractional product leads, creative technologists and multi-skilled makers who want one link that tells their story, proves their work and lets people book time with them.

---

## 2. Hero architecture — real Three.js WebGL (no photo cutout formula)

This build retires the old “background photo + `rembg` cutout + 6-plate grid” layout completely. Check it in the DOM: `.work-card` = 0, `.stage-cutout` = 0, `.hero` `background-image: none`. The hero is a **live WebGL scene** with typography on top.

### 2.1 Scene inventory (`src/components/HeroScene.jsx`)

| Element | How it is built | Count / size |
|---|---|---|
| **Glass build cards** | Rounded-rectangle `THREE.ShapeGeometry` (2.02 × 1.2625 units, r 0.11) with normalised 0–1 UVs, textured by a **procedural 1536×960 canvas** per build: glass gradient panel, blueprint grid, glare streak, glass rim, mono metadata row, Sora 700 project name, Manrope descriptor, cyan metric, mono tag pills, 8-bar traction chart with sparkline, gradient accent strip | 6 cards (5 build covers + 1 “Open for 2027” status card) |
| **Card rims** | `LineLoop` tracing the rounded-rectangle outline at z +0.004, ice-cyan additive feel | 1 per card |
| **Wire-mesh ghost cards** | `WireframeGeometry` of subdivided planes (`9×6` / `7×5`), low-opacity cyan / cobalt lines floating behind the cluster | 3 |
| **Orbital particle field** | 1,400 `THREE.Points` with a custom GLSL `ShaderMaterial`: each particle has radius, orbital angle, speed, height, size, colour attributes; orbits are computed in the vertex shader; additive blending; twinkle in the fragment shader | 1,400 points (720 on software renderers) |
| **Orbit rings** | Three `LineLoop` ellipses at different tilts (cobalt → cyan) around the cluster | 3 rings |
| **Glow sprites** | Radial-gradient `SpriteMaterial`s with additive blending behind the cluster (cobalt core + cyan accent) | 2 |
| **Camera** | `PerspectiveCamera(36, aspect, 0.1, 80)`, desktop z 8.6 / tablet 8.9 / stacked 9.4 | — |

### 2.2 Interaction model

- **Pointer tilt** — moving the pointer inside the hero pushes `pointerTilt` and swings the cluster (±0.34 rad y, ±0.2 rad x, camera drift).
- **Pointer drag (orbit)** — pressing on the canvas (or any non-interactive part of the stage) drags the cluster with inertia; drag rotation persists so visitors can leave the stack at any angle. `data-drag-surface` also switches the custom cursor to a **Drag** ring.
- **Pointer velocity** — drag distance per frame feeds `velPulse` → `uVel` uniform → orbital particles speed up while the stack is flung.
- **Scroll** — `scrollProg` (hero rect top / height) lifts the cluster up to 1.5 units, turns it +0.55 rad, lifts orbit rings and particles and pushes the camera down slightly.
- **Intro** — cards float in (`scale 0.82 → 1`, rotation settles) once the preloader curtain splits (`ready` flag).
- **Idle motion** — each card bobs and breathes on its own phase/speed; ghost meshes drift; orbit rings rotate slowly.

### 2.3 Reduced motion & resilience

- **`prefers-reduced-motion: reduce`** → `HeroScene` renders **one static frame** (cluster rotation 0.06 / −0.16, particles at t = 4.2), attaches no pointer listeners and starts **no rAF loop**. CSS transitions/animations are reduced to ~0. The preloader is skipped entirely, and the custom cursor is not mounted.
- **No WebGL** → `onFail()` switches `Hero` to a pure-CSS `.hero-fallback` of five tilted glass cards (same copy, zero canvas).
- **Software WebGL (SwiftShader / llvmpipe in QA)** → renderer detects the renderer string and drops to `pixelRatio 0.7` + 720 particles so headless verification stays responsive; `?hq=1` opts back into full resolution for screenshots. Real GPUs always render at `min(dpR, 1.75)`.
- **Paused when unseen** — `IntersectionObserver` on the hero, `document.hidden` and `body.modal-open` all pause rendering (zero GPU work off-screen or behind dialogs).
- Canvas is `aria-hidden`; the hero copy is ordinary semantic HTML over it (`pointer-events: none` on the copy layer except links/buttons).

---

## 3. Distinct effects vocabulary

| Effect | Where | How it works |
|---|---|---|
| **Preloader — 0→100 counter + split curtain** | `Preloader.jsx` | Number ticks `000 → 100` with cubic ease (~380 ms), then two midnight curtain halves slide apart (`translateX ±102%`, 460 ms) while content fades. Total ≈ 0.75 s. Adds `body.preloading` (scroll lock) and is **not rendered at all** under reduced motion. HeroScene waits for the counter to finish before building the scene so the counter stays smooth. |
| **Dynamic Island / Pill Morph navbar** | `Header.jsx` + `base.css` | A fixed anchor holds **two pill layers** — `.island__full` (monogram + name + 5 nav links + Say hello) and `.island__mini` (monogram + active section chip + Say hello). Scrolled > 56 px + idle → full pill fades/scales out (opacity + `scale(0.9)`), mini pill fades in. Hover or keyboard `:focus-within` morphs the full nav back; on ≤ 1020 px the pill drops into a scrollable menu sheet. **Transform + opacity only → Zero-CLS** (the old width-collapse version caused 0.02+ CLS and was rebuilt). |
| **Sliding active pill** | `Header.jsx` | A cobalt gradient pill (`island__pill`) is positioned behind the active link from measured `offsetLeft/offsetWidth` and slides with `translate3d` + width transitions as sections change. |
| **Magnetic link hover** | `hooks/useMagnetic.js` | Links marked `[data-magnetic]` lean toward the pointer (`--mag-x/--mag-y`, clamped to ±9 px, strength 0.28). Disabled on coarse pointers and reduced motion. |
| **Magnetic dot + ring cursor** | `Cursor.jsx` | Dot follows the pointer (lerp 0.55), ring lags (lerp 0.17). Over links/buttons the ring grows to 56 px, turns cobalt and **pulls toward the element centre**. Over the WebGL canvas it becomes a 66 px **Drag** ring; over the Selected Builds list a 56 px **View** ring. Hidden over text inputs; native cursor restored while any dialog is open. |
| **Cursor-tail image trail** | `Cursor.jsx` + `.cursor-trail__chip` | While the pointer moves across a `[data-trail]` row (each build row carries `data-trail-img={cover}`), a thumbnail chip (88×62) spawns every ≥ 44 px / ≥ 38 ms at the pointer, drifts back-left with a random tilt and fades over 1.15 s (max 12 live). |
| **Character-split kinetic headlines** | `SplitReveal.jsx` | Words are clipped masks; every character is a `<span>` rising from `translateY(118%) rotate(5deg)` with a per-index delay (`--i × --step`). Accent segments receive a cyan/ice gradient via `background-clip: text`. Triggered by `IntersectionObserver`, a direct scroll/resize check, a 160 ms light poll and an initial-viewport fallback — a starved frame can never strand a heading. Hero heading uses `play` tied to preloader completion. |
| **List-hover floating preview** | `Work.jsx` | Hovering a build row shows a 310×404 tilted card (cover photo, index/year chips, category, name, descriptor, metric, tags) that follows the cursor with lerp + velocity lean (`rotate(-4.5° ± 6°)`) and clamps inside the viewport. Preview cards crossfade per row. Hidden on coarse pointers; dismissed on scroll / leave / dialog open. |
| **Native `<dialog>` case studies** | `CaseDialog.jsx` | `showModal()` deep-dive: sticky visual side, role meta, 3 tab views (`01 Problem`, `02 Approach`, `03 Outcome`) with arrow-key/Home/End navigation, metrics grid, stack tags, live + repo links, **Next build** footer control, Escape + backdrop close and focus restoration. |
| **Essay reader** | `EssayDialog.jsx` | Native `<dialog>` with full essay (lead paragraph, pull quote, 6 paragraphs), next-note control, internal scroll. |
| **Coffee-chat wizard** | `CoffeeDialog.jsx` | Two-step form: slot radio cards (3), name, email, topic radio cards (4), optional note → validation with focus management → request-ready summary → mailto draft (`subject` + encoded body), Copy details (Clipboard API with `execCommand` fallback), Edit request preserving values, Escape/backdrop/close. |
| **Scroll reveals** | `hooks/useReveal.js` | Lightweight `opacity + translateY` reveal for section blocks (transform/opacity only → no CLS). |
| **Hover-Delta everywhere** | CSS | Primary CTA (lift + shadow), glass CTA (border + bg), island CTA, brand mark, nav links, builds row (sweep gradient + name shift + cobalt arrow rotate 45° + index cyan), essay card (border/shadow/background), essay arrow (fills cobalt + rotates), capability rows (slide + tint), contact buttons, footer links — every interactive state is measurably different from rest. |

---

## 4. Palette, typography & design tokens

### 4.1 Palette — Cobalt & Slate (zero warm cream / bone / terracotta)

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#070B14` | Midnight Slate — page background |
| `--bg-2` | `#0A101D` | Slightly lifted surface |
| `--card` / `--card-2` | `#0C1424` / `#101B31` | Cards and panels |
| `--ink` / `--ice` | `#F1F5F9` | Ice Mist — headings & primary text |
| `--ink-soft` | `#C2D0E3` | Body copy |
| `--muted` | `#8FA0BA` | Labels, meta |
| `--cobalt` / `--cobalt-deep` / `--cobalt-bright` | `#2563EB` / `#1D4ED8` / `#3B76F6` | Electric Cobalt — primary CTA, active pill, focus glow |
| `--cyan` / `--cyan-soft` | `#38BDF8` / `#7DD3FC` | Cyan Accent — metrics, accents, links |
| `--green` | `#34D399` | Availability / live status dot |
| `--line` / `--line-strong` | `rgba(148,163,184,.16)` / `.28` | Hairlines and borders |

60-30-10 in practice: 60 % midnight surfaces, 30 % ice/soft-slate type and hairlines, 10 % cobalt/cyan for action and proof. Accent gradients run ice → cyan (`linear-gradient(115deg,#E0F2FE,#7DD3FC 42%,#38BDF8 78%,#60A5FA)`).

### 4.2 Typography — self-hosted WOFF2, zero CDN

| Face | Family in CSS | Weights | Use |
|---|---|---|---|
| Display | `Sora` | 400–700 variable | Hero name, section titles, build names, metrics, dialog titles |
| Body | `Manrope` | 400–700 variable | Paragraphs, buttons, labels |
| Mono | `IBM Plex Mono` | 400, 500 | Eyebrows, tags, stats labels, chips, colophon |

All four faces are embedded as **WOFF2 data URIs in `src/fonts.css`** (no Google Fonts link, no `fonts.gstatic.com` request). `src/main.jsx` calls `document.fonts.load(...)` for all faces **before the first React render**, so the first layout already uses Sora/Manrope/Plex → **zero font-swap CLS**.

### 4.3 Shape & motion tokens

```css
--radius: 22px; --radius-sm: 14px; --island-top: 16px;
--ease: cubic-bezier(.2,.7,.2,1);
--ease-out: cubic-bezier(.16,1,.3,1);
```

---

## 5. Source map

```
templates/rohan-mehra-personal-react/
├── index.html                    meta, favicon, title, #root, noscript
├── package.json                  react 18.3 · react-dom 18.3 · three 0.170 · vite 5.4
├── vite.config.js                base './', cssCodeSplit false, es2019 target
├── sandbox.config.json           {"template":"static"} for CodeSandbox Define
├── README.md                     this file
├── src/
│   ├── main.jsx                  font-preload gate → createRoot(App)
│   ├── fonts.css                 4 embedded WOFF2 @font-face rules (data URIs)
│   ├── App.jsx                   preloader / cursor / header / sections / 3 dialogs
│   ├── data/content.js           ALL copy, photos, builds, essays, slots (edit here)
│   ├── hooks/
│   │   ├── useReducedMotion.js   synchronous initial read of prefers-reduced-motion
│   │   ├── useFinePointer.js     hover+fine detector with non-touch fallback
│   │   ├── useMagnetic.js        [data-magnetic] pointer lean
│   │   ├── useReveal.js          .reveal intersection reveal
│   │   └── useActiveSection.js   scroll-spy for the island chip + sliding pill
│   ├── components/
│   │   ├── Preloader.jsx         0→100 counter + split curtains
│   │   ├── Cursor.jsx            dot + ring + cursor-tail chips
│   │   ├── Header.jsx            Dynamic Island two-layer pill + mobile sheet
│   │   ├── Hero.jsx              hero copy overlay + fallback
│   │   ├── HeroScene.jsx         Three.js scene (cards, particles, drag/scroll)
│   │   ├── SplitReveal.jsx       character-split kinetic headline
│   │   ├── Icons.jsx             inline SVG icons
│   │   ├── About.jsx             01 — story, photo, stats, principles
│   │   ├── Work.jsx              02 — editorial index + floating preview
│   │   ├── CaseDialog.jsx        case-study <dialog>
│   │   ├── SkillsNow.jsx         03 — 3×6 capability matrix + Now panel
│   │   ├── Notes.jsx             04 — 3 essay cards
│   │   ├── EssayDialog.jsx       essay reader <dialog>
│   │   ├── Testimonials.jsx      05 — 2 endorsements
│   │   ├── Contact.jsx           06 — cobalt contact panel
│   │   ├── CoffeeDialog.jsx      coffee-chat request wizard <dialog>
│   │   └── Footer.jsx            two-line footer
│   └── styles/
│       ├── base.css              tokens, reset, atoms, buttons, split-reveal, preloader, cursor, island, footer, responsive, reduced motion
│       ├── sections.css          hero, work index + preview, shared chrome, about, stack, notes, quotes, contact, responsive
│       └── dialogs.css           case, essay, coffee dialog surfaces + responsive
└── dist/                         production build (deployed to CodeSandbox)
```

Build: `npm install && npm run build` → `dist/index.html`, `dist/assets/style-*.css`, `dist/assets/index-*.js` (≈ 735 kB JS / 203 kB gzip, 179 kB CSS / 96 kB gzip — most of the CSS is the embedded fonts and most of the JS is Three.js).

---

## 6. Content data model (`src/data/content.js`)

Everything a new owner needs to change lives in one file:

| Export | Shape | Used by |
|---|---|---|
| `pexels(id, w)` | builds `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w={w}&fm=jpg` | all photos |
| `PHOTOS` | `about`, `ledgerline`, `sift`, `kite`, `northstar`, `fieldnote`, `ananya`, `vikram` | About, builds, previews, trail chips, dialogs, endorsements |
| `NAV_LINKS` | 5 `{id,label}` — `about`, `builds`, `stack`, `notes`, `contact` | Header, footer, scroll-spy |
| `HERO` | name, role, eyebrow, availability, lede, CTAs, `dragHint`, `heroStats[3]`, legacy stats keys | Hero copy + status |
| `PROOF_STRIP` | 5 client names | (kept for easy extension) |
| `ABOUT` | 3 story paragraphs, signature, photo caption, 3 stats, 3 principles | About |
| `BUILDS` | 5 builds: `id`, `index`, `name`, `descriptor`, `category`, `year`, `role`, `cover`, `coverAlt`, `metric`, `metricLabel`, `tags[]`, `summary`, `views[3]` (`brief`/`build`/`impact` with tab `01 Problem` / `02 Approach` / `03 Outcome`, title, 2 paragraphs, 3 bullet points, 3 metrics for outcome), `links[2]` (live + repo) | HeroScene card textures, Work rows + preview + trail chips, CaseDialog |
| `CAPABILITIES` | 3 groups × 6 `[skill, note]` | SkillsNow |
| `NOW` | 3 items (Building / Reading / Off the clock) | SkillsNow Now panel |
| `ESSAYS` | 3 essays: issue, category, date, readTime, title, excerpt, quote, 6 paragraphs | Notes, EssayDialog |
| `TESTIMONIALS` | 2 endorsements: quote, name, role, context, photo, alt | Testimonials |
| `COFFEE_SLOTS` / `COFFEE_TOPICS` | 3 slots (`id`, day, date, time) · 4 topics | CoffeeDialog |
| `CONTACT` | email, response time, location, 3 good-fit items | Contact, CoffeeDialog, Footer, Header sheet |

### 6.1 Photography manifest (verified HTTP 200, `&fm=jpg`, loaded in Chromium)

| Key | Pexels ID | Subject | Used in |
|---|---|---|---|
| `about` | 928804 | studio desk with blue lamp & laptop | About figure |
| `ledgerline` | 12969403 | laptop with analytics dashboard | Build 01 card, row thumb, preview, trail, dialog |
| `sift` | 3861957 | laptop with live chart | Build 02 … |
| `kite` | 3471423 | designer sketching interface wireframes | Build 03 … |
| `northstar` | 34803985 | laptop with design reference in blue/purple light | Build 04 … |
| `fieldnote` | 8961008 | engineer in hard hat with tablet on site | Build 05 … |
| `ananya` | 30004320 | portrait — Ananya Rao | Endorsement 1 |
| `vikram` | 33261955 | portrait — Vikram Sethi | Endorsement 2 |

All 13 `<img>` elements on the page share these 8 cached URLs (desktop) — every one reports `complete && naturalWidth > 0`.

---

## 7. Interaction & state map

| State | Owner | Notes |
|---|---|---|
| `ready` (preloader done) | `App` | `true` immediately when reduced motion; gates `Preloader`, hero intro and `SplitReveal play` |
| `activeSection` | `useActiveSection` | Observed `#about #builds #stack #notes #contact` → island chip & sliding pill |
| `scrolled` (> 56 px) | `Header` | rAF-throttled scroll listener → `is-compact` class |
| `open` (mobile sheet) | `Header` | `body.drawer-open`, focus trap, Escape, resize close |
| `pill {left,width,ready}` | `Header` | measured from active link; re-measured on resize + `fonts.ready` |
| `active` (row index) | `Work` | drives `.build-preview.is-on` + active preview card; preview position lerped in rAF, transform written directly |
| `caseBuild` / `essay` / `coffeeOpen` | `App` | any → `body.modal-open` (hides custom cursor, pauses WebGL, locks scroll) |
| `form`, `errors`, `step`, `copied` | `CoffeeDialog` | wizard state; Edit resets step only |
| `shown` | `SplitReveal` | per-heading reveal state |
| `viewIdx` | `CaseDialog` | 0 Problem · 1 Approach · 2 Outcome; resets on build change |

---

## 8. Responsive behaviour

| Breakpoint | Behaviour |
|---|---|
| **≥ 1081 px** | Desktop: hero copy left over full-bleed canvas, card cluster right (`x 1.84`, scale 0.97); 6-column builds rows; 3-col stack & notes; 2-col endorsements; island full pill ↔ compact mini pill |
| **821–1080 px** | Tablet: same side layout with cluster `x 1.22`, scale 0.82; builds rows show inline 78×56 thumbs, year hidden; grid sections stack |
| **≤ 820 px or aspect < 0.85** | **Stacked hero**: WebGL cluster floats top-centre (frame `y 1.5`, scale fitted to viewport width), vertical veil darkens top bar and copy area; copy below with `padding-top clamp(190px, 28svh, 310px)`; drag cue hidden |
| **≤ 1020 px** | Island switches to mobile pill: nav + Say hello hidden, menu toggle visible; tapping toggles the sheet under the pill (backdrop blur, focus trap, Escape, scrollable) |
| **≤ 700 px** | Hero title `clamp(3.3rem, 15.4vw, 4.6rem)`; CTA buttons full-width friendly; builds rows become index / name+desc+metric / arrow; stats row compress; sections 72 px padding |
| **≤ 560 px** | Island padding 5/6, brand sub-label hidden, drawer radius 26, footer bottom line stacks |
| **≤ 380 px** | Smaller title/brand/stat sizes |
| **max-height ≤ 540 px** (phone landscape) | `--island-top: 8px`; compact hero paddings and type; island drawer max-height leaves room to scroll to the coffee CTA; dialogs keep their own short-height rules (`dialogs.css`) |
| **Coarse pointer** | Floating build preview hidden, magnetic/mouse-only affordances off, cursor not mounted |

---

## 9. Accessibility & reduced motion

- Semantic landmarks (`header` / `nav` / `main` / `section` / `footer`), skip link, single `h1`, section `aria-labelledby`.
- Native `<dialog>` with `showModal()`, `aria-labelledby`, Escape + backdrop close, body scroll lock, focus inside on open, focus restored on close (build row gets focus back).
- Tabs in the case study use `role="tablist"`, `aria-selected`, `ArrowLeft/Right/Home/End`.
- Mobile sheet: `role="dialog" aria-modal="true"`, focus moved to first link, Tab trapping, Escape returns focus to the toggle.
- `:focus-visible` 2 px cyan outlines with offset; links/buttons carry `aria-label` where the visual is icon-led.
- Decorative layers (`hero-stage`, canvas, preview, chips, ghost numerals) are `aria-hidden`; SplitReveal exposes the real sentence via `aria-label` and hides the per-character spans.
- **`prefers-reduced-motion: reduce`**: no preloader, static single WebGL frame (no loop, no listeners), no custom cursor, no magnetic hover, SplitReveal text shown immediately, all CSS animation/transition neutralised, smooth scroll off.

---

## 10. Performance & Zero-CLS engineering

1. **Fonts before first paint** — `main.jsx` awaits `document.fonts.load` for all faces (data URIs decode in ms) before rendering React. No late font swap → no layout shift.
2. **Zero-CLS island morph** — the navbar is two fixed layers that only animate `transform` and `opacity`; no width/padding layout changes.
3. **Transform/opacity reveals** — `.reveal` and SplitReveal never reflow.
4. **Explicit dimensions everywhere** — every `<img>` carries `width`/`height`; the preview card is fixed 310×404; the island layers are fixed-size pills.
5. **WebGL pauses** — off-screen (`IntersectionObserver` on `.hero`), `document.hidden`, or `body.modal-open` → the render loop skips GPU work; `simTime` uses a clamped delta accumulator so resuming never jumps.
6. **Software-renderer mode** — SwiftShader/llvmpipe detected → `pixelRatio 0.7` and 720 particles (overridable with `?hq=1`).
7. **Scenario-scoped listeners** — Cursor, HeroScene, SplitReveal, magnetic and scroll listeners clean up on unmount.
8. Measured on the live URL: **CLS 0.000–0.003** (desktop A1/A2 and mobile), **0 app errors**, **0 px horizontal overflow** at all three viewports.

---

## 11. Verification summary (live URL, headless Chromium 148 + SwiftShader WebGL)

Run on **https://7ctvms.csb.app/** with `tools/jstest/rohan-verify.mjs` (launch retry, `?hq=1` only for screenshots). Suites: **A1** 33/33 · **A2** 20/20 · **B** 5/5 (reduced motion) · **C** 11/11 (390×844) · **D** 7/7 (844×390) → **76 / 76 passed**.

Highlights asserted on the live page:

- **Preloader**: observed 0→100 count, split phase class, then removed from DOM; absent entirely under reduced motion.
- **Hero / 3D**: `data-webgl="1"` canvas 1440×900, continuous frame counter + orbit value; pointer drag changes cluster rotation (> 0.15 rad); scroll lifts cluster y (> 0.4); old formula absent (`work-card 0`, `stage-cutout 0`, hero `background-image: none`).
- **Content**: 5 build rows, 3 essays, 2 endorsements, 3 principles, 3×6 skills, 6/6 split headlines played, 13/13 images loaded, 4 font faces loaded, 0 Google Fonts requests, all Pexels URLs `fm=jpg`.
- **Island navbar**: full pill visible at rest; compacts on scroll to `01 / About` chip with sliding pill; hover expands back; re-contracts on leave; magnetic link variables non-zero; mobile toggle / sheet / Escape / navigation all pass.
- **Cursor & trail**: ring expands to 56 px cobalt over CTA, 66 px Drag ring over canvas, `trail` mode + View ring + chips `url(...)` over build rows; preview card active (`Sift`) follows pointer and fades on leave.
- **Dialogs**: case study opens with `01 Problem / 02 Approach / 03 Outcome`, tab switch resets scroll, Outcome metrics 3 + links 2 (`_blank`, `noopener`), Next build → Sift, Escape restores focus & no stuck preview; essay reader full body + pull quote + next note; coffee wizard: 4 empty errors, invalid email block, valid submit → request-ready summary + mailto + Copy details + Edit keeps values + backdrop close.
- **Hover-Delta**: hero primary CTA, island CTA, builds row (`::before` opacity + arrow transform), essay card, essay arrow, capability row all measurably change.
- **Zero-CLS**: 0 shifts > 0.0005 on the live desktop reduced & full runs; CLS ≤ 0.01 everywhere (`results` saved in `rohan-mehra-work/verify-results-*.json`).
- **Screenshots** captured from the live URL (host badge suppressed for capture): `downloads/rohan-mehra-personal-live.png` (1440×900) and `downloads/rohan-mehra-personal-sections.png` (1440×5400 strip: About · Builds hover · Stack · Notes · Endorsements · Contact + footer).

Re-run:

```bash
# live (default) — suites A1, A2, B, C, D (each fits a single shell call)
LIVE=https://7ctvms.csb.app/ ONLY=A1 node tools/jstest/rohan-verify.mjs
# local dist preview
LIVE=http://127.0.0.1:4173/ LOCAL=1 ONLY=A1 node tools/jstest/rohan-verify.mjs
```

---

## 12. 5-minute cross-profession remix guide

| Swap to | Hero / cards | Copy & sections | What to keep |
|---|---|---|---|
| **Product designer (UX/UI)** | Keep the card cluster; change card textures to case-study covers by editing `makeBuildTexture` labels (mono meta row + metric/tags already suit) | Builds → “Case studies” (problem → approach → outcome), Skills → “Craft & tools”, Coffee chat → “Portfolio review” | Palette, island, cursor, dialogs |
| **Indie hacker / solo founder** | Keep the “Open for 2027” status card → “Now shipping v2” | Builds → products with MRR / users metrics, Notes → changelog essays | Preloader, preview rows, coffee dialog |
| **Frontend / creative developer** | Emphasise WebGL: raise particle count, add a 7th card, change orbit ring colours in `orbitDefs` | Skills matrix (React, WebGL, shaders), Builds → experiments with live demos | Three.js interaction, split headline |
| **Photographer / visual storyteller** | Replace `BUILDS` covers with your series; card textures can layer the same photos | Notes → journal entries, Endorsements → client quotes | Cursor-tail image trail, preview cards, dark cobalt grade |
| **Career switcher / job seeker** | Keep identity hero but add a “Open to roles” status string in `HERO.availability` | Builds → 4 deep projects, Skills → “Stack & strengths”, add Experience inside About story | Case-study `<dialog>` (Problem/Approach/Outcome reads like STAR), footer email |
| **Fractional product partner / consultant** | Keep everything; change `COFFEE_TOPICS` to “Scope a sprint”, “Fractional partnership”, … | Contact good-fit list (`CONTACT.goodFit`), Endorsements → client quotes | Coffee-chat wizard (slot picker + mailto draft) |

### Where to edit what

- **Colours** → `:root` in `src/styles/base.css` (tokens are used everywhere; `sections.css`/`dialogs.css` reference the same variables plus a few literals for gradients).
- **Name / role / status / stats** → `HERO` in `content.js` (also `Header` brand text and `Footer` line).
- **Projects** → `BUILDS` array (one object per row; card texture, preview, trail and dialog all read from it).
- **Essays** → `ESSAYS`; **endorsements** → `TESTIMONIALS`; **skills** → `CAPABILITIES`; **Now** → `NOW`.
- **Booking slots / topics / email** → `COFFEE_SLOTS`, `COFFEE_TOPICS`, `CONTACT`.
- **Card artwork** → `makeBuildTexture()` / `makeStatusTexture()` in `HeroScene.jsx` (canvas 1024×640 design space drawn at 1.5×).
- **Hero motion feel** → `layout[]` card poses, `orbitDefs`, particle `COUNT` / speed ranges, pointer lerp constants (`0.055`, drag `0.0062 / 0.0046`), scroll lifts (`1.5`, `0.55`) in `HeroScene.jsx`.
- **Timing** → `Preloader` (`DUR 380`, split `390`), transitions in `base.css` (`--ease`, `--ease-out`).

---

## 13. Local development, build & deployment

```bash
# from templates/rohan-mehra-personal-react
npm install
npm run dev        # local dev server
npm run build      # → dist/
npm run preview    # preview the production build
```

**CodeSandbox static deployment (Define API, create-only sandbox):**

```bash
python3 tools/jstest/deploy-rohan.py
# uploads dist/index.html + dist/assets/* (text only) + sandbox.config.json {"template":"static"}
# → prints sandbox_id, https://<id>.csb.app/ and editor link
```

Notes: the static Define API stores text only — fonts are already inlined as data URIs in the CSS and photos stream from Pexels, so nothing binary needs uploading. CodeSandbox serves a one-time “Yes, proceed to preview” gate to first-time visitors and injects a small “Open Sandbox” host iframe at the bottom-right (both are host chrome, not part of this template).

---

## 14. Credits & licences

- **React 18**, **Three.js** (MIT), **Vite** (MIT).
- **Sora** (Jonathan Barnbrook / Google Fonts, SIL OFL 1.1), **Manrope** (Mikhail Sharanda, SIL OFL 1.1), **IBM Plex Mono** (IBM, SIL OFL 1.1) — self-hosted WOFF2 subsets in `src/fonts.css`.
- **Photography**: Pexels photos listed in §6.1 under the Pexels licence (free to use, attribution not required).
- All names, copy, build data and company names are fictional sample content written for this template — replace them with your own.

---

## 15. Dense typo-tolerant keyword block (for main-site search)

personal portfolio, personal portofolio, personal portfoli, personal portfoloi, portfolio template, portofolio template, portfoli templete, portfolo template, one page portfolio, single page portfolio, developer portfolio, designer portfolio, product builder portfolio, indie hacker portfolio, design engineer portfolio, react portfolio, react personal portfolio, react 18 portfolio, react vite portfolio, vite 5.4 portfolio, react three fiber style, three js portfolio, threejs portfolio, three.js hero, three.js webgl hero, webgl hero, webgl portfolio, floating glass cards, glass card cluster, 3d card cluster, 3d floating cards, mesh cards, wireframe cards, orbital particle field, orbital particles, particle field hero, three.js particles, shader particles, drag to orbit, interactive 3d hero, real 3d hero, no photo cutout, no bento grid, no 6 plate grid, anti formula, non slop, anti ai slop, midnight slate, electric cobalt, ice mist, cyan accent, dark blue portfolio, cobalt portfolio, slate navy template, dark portfolio template, preloader counter, split curtain preloader, 0 to 100 preloader, loading counter, dynamic island navbar, pill morph navbar, floating pill navbar, magnetic navbar, magnetic links, sliding active pill, custom cursor, magnetic cursor, dot and ring cursor, cursor trail, image trail cursor, cursor tail images, split text reveal, character split reveal, kinetic headline, kinetic typography, text mask reveal, editorial list hover, list hover preview, floating preview card, hover image preview, build index list, editorial rows, case study dialog, native dialog, problem approach outcome, essay reader dialog, coffee chat dialog, booking dialog, mailto draft, copy details, personal portfolio sections, about story values, skills and stack, now section, notes writing, testimonials endorsements, contact panel, two line footer, react portofolio template, three js templete, webgl portofolio, 3d personal portofolio, personal portfollio, prsonal portfolio, portfoloio, portfoilo, portfoliuo, templete, tempalte, templat, reactjs portfolio, frond end portfolio, frontend developer portfolio, product designer portfolio, creative developer portfolio, portfolio for developers, portfolio for designers, dark mode portfolio, portfolio with 3d, interactive portfolio, animated portfolio, gsap style effects, react bits style, dribbble style portfolio, codrops style hero, hover delta, zero cls, reduced motion, prefers reduced motion, accessible dialog, keyboard accessible portfolio, self hosted fonts, woff2 data uri, pexels photography, fm=jpg, single html build, csb.app preview, codesandbox deploy, zero dependency animation, r3f alternative, three.js vanilla in react, canvas texture cards, procedural card textures, 3d orbit interaction, scroll reactive hero, velocity reactive particles, pointer drag 3d, magnetic dot cursor, cursor ring expand, view cursor label, drag cursor label, split reveal headline, section chip navbar, active section navbar, mobile menu sheet, focus trap sheet, portfolio template 2026, personal portfolio 2026, personal portfolio 2027, developer portfolio 2026.
