# Prof. Henrik Solberg — Computer Science & Distributed Systems (SOLBERG · CS)

A four-view **Cinematic Editorial Tech & Academic Course Hub** for a fictional Chair of
Distributed Systems, built in **React 18 + Vite 5** and deployed as a static
CodeSandbox bundle. Real, copyright-free **Pexels** photography led from a **4-plane 3D
parallax stage** with a `rembg` transparent **vintage mechanical keyboard cut-out**, a
**4-band full-width horizontal accordion** hero (no two-column split), a canvas-drawn
**Voronoi crack-seam monolith-vs-distributed compare**, **12 3D-flip syllabus cards**, an
interactive **Raft consensus / packet-loss / node-latency simulator** with four lab light
presets, and a student advising & thesis **`<dialog>`** with real date validation and FAQ.

- **Live:** https://hnf8cr.csb.app/
- **Editor:** https://codesandbox.io/s/hnf8cr
- **Source:** `templates/prof-solberg-cs-react/`
- **Stack:** React 18.3 · Vite 5.4 · `@vitejs/plugin-react` 4.7 — no UI library, no router library, no CSS framework
- **Build:** `npm install && npm run build` → `dist/` (deployed as `{"template":"static"}` via the CodeSandbox Define API; the cut-out is inlined as a data URI at deploy time)
- **Screenshots:** `downloads/prof-solberg-cs-react-live.png` (full Overview at 1440 × 900) and `downloads/prof-solberg-cs-react-courses.png` (full Courses view at 1440 × 900) — both captured from the live `csb.app` URL
- **Harness:** 292 checks, 0 failures on the live `csb.app` URL — desktop 96 (1440 × 900), mobile 98 (390 × 844), landscape 98 (844 × 390); `0px` horizontal overflow on all four routes at every viewport, `0` app console/page errors, 16/16 image loads `naturalWidth > 0` (14 Pexels photos + the rembg WebP cut-out), every control exercised

---

## 1. What this is

| | |
| --- | --- |
| **Brand** | **Prof. Henrik Solberg** — SOLBERG · CS, Chair of Distributed Systems |
| **Fiction** | Nordhavn Institute of Technology (NIT), Dept. of Computer Science, Copenhagen; Room C4.12, Systems Wing; Systems Lab C2.08; Autumn 2026 (Week 12) and the 2026–27 catalogue |
| **Genre / era** | Cinematic editorial tech + academic course hub (modern, film-grade graphite grading — not a historical era) |
| **Sector** | Higher education · Computer science · Distributed systems · AI · Algorithms |
| **Views / routes** | 4 client-side hash routes: `#/` Overview · `#/courses` Courses · `#/lab` Systems Lab · `#/office-hours` Office Hours |
| **Hero architecture** | **4-Band Full-Width Horizontal Accordion** over a **4-Plane Real-Photo 3D Depth Stage** — *no two-column split* |
| **Foreground hero** | `rembg` (`isnet-general-use`) alpha cut-out of a real Pexels vintage mechanical keyboard — 1356 × 940 WebP, 82 KB (`public/solberg-keyboard-cut.webp`) |
| **Palette** | Deep Graphite `#0B0F17` (60%) · Ice `#F1F5F9` (30%) · Electric Sky `#38BDF8` + Signal Rose `#F43F5E` (10%) |
| **Type** | Syne 600/700/800 (display) · Manrope 400/500/600/700 (body & UI) · Instrument Serif 400 + italic (editorial quotes) · IBM Plex Mono 400/500/600 (telemetry, ledger, lab) — self-hosted WOFF2 data URIs, no Google CDN |
| **Audio** | Opt-in Web Audio: telemetry **ping** + mechanical **key-switch clack**, one `AudioContext` created only on toggle click, closed on toggle-off and on unmount |
| **Motion** | Pointer tilt (±) + scroll parallax on four Z planes, 4-band accordion flex-grow, 3D card flips, canvas packet telemetry, cut-out float — all disabled under `prefers-reduced-motion` |
| **Verification** | Headless Chromium at 1440 × 900, 390 × 844 and 844 × 390 on the live `csb.app` URL: `0px` horizontal overflow, `0` app errors, all photos `naturalWidth > 0`, every control exercised |

Every name, room, date, module code, paper title, reference code and booking is **fictional
copy written for this template**. The photographs are free-licence **Pexels** stock, pinned
with `&fm=jpg`; the cut-out is derived from a Pexels photograph; fonts are SIL OFL.

### The four views at a glance

| Route | View | What it holds |
| --- | --- | --- |
| `#/` | **Overview** | 4-plane 3D stage + 4-band accordion hero (four real photo plates) · ticker · **chair's note** (bio, facts grid, lecture-hall photo, pull-quote) · **Voronoi crack-seam monolith-vs-distributed compare** (draggable seam, live readouts) · **Autumn 2026 lecture ledger** (13 expandable weeks + Expand/Collapse all) · **selected papers** (3 photo cards) · closing photo CTA band |
| `#/courses` | **Courses** | Catalogue hero · sticky filter bar (All / Systems / AI / Algorithms chips + live search + clear + reset) · **12 3D flip syllabus cards** (front: code, title, blurb, level/ECTS/term; back: five units, assessment, prerequisite, reading, Close) · 404 empty state · "How to read this catalogue" note |
| `#/lab` | **Systems Lab** | **Raft consensus simulator** on a canvas: 5 nodes, election timeouts, AppendEntries heartbeats, RequestVote/VoteOk, 3/5 quorum commit, packet loss / node latency / jitter sliders, **Partition leader / Heal**, **New proposal**, Pause/Resume, Reset · live stat tiles · event log · **4 lab light presets** (Midnight, Cold steel, Cleanroom, Signal rose) · 3-step explainer · course note |
| `#/office-hours` | **Office Hours** | Hero · hours & room facts · 3 session formats · **booking `<dialog>`** (native `<dialog>` + `showModal()`, 3 session types, weekday / ≥ 1 day / ≤ 60 days / winter-recess date rules, inline errors + focusable error summary, `HS-27-XXXX` confirmation card) · **four open thesis tracks** · **7-item FAQ accordion** · closing strip |

---

## 2. The 4-plane real-photo 3D depth stage (hero)

One `perspective: 1200px`, `perspective-origin: 50% 42%`, `preserve-3d` stage inside a
`overflow: hidden` hero. Each plane is translated in Z and receives pointer drift (`--px`,
`--py`, lerped each frame from `pointermove`) plus scroll travel (`--sy` = `-hero.top /
hero.height`, clamped −0.35 … 1.15). On touch devices pointer tilt is skipped; under
`prefers-reduced-motion` all three variables are pinned to `0` and the canvas draws one
static frame.

| Layer | Z (CSS) | Contents | Source | Motion |
| --- | --- | --- | --- | --- |
| **L1** | `−180px`, `scale(1.18)` | Four cross-fading cinematic plates — one per accordion band: server hall, fibre-optic trunk, lecture hall, code desk — graded with dual graphite veils + CSS scanlines | Pexels `4508751` (Brett Sayles), `8640331` (Georgie Devlin), `8197553` (Yan Krukau), `6424590` (Nemuel Sereti), all `w=1600&fm=jpg` | `translate3d(px·−12, sy·+44, −180) scale(1.18)`; plate cross-fade `opacity .9s` + `scale 1.8s` |
| **L2** | `−90px`, `scale(1.09)` | **Canvas packet-flow telemetry HUD**: 24-column ruler ticks, 6 dashed packet lanes with cyan/rose packets, orbital reticle around the cut-out, anamorphic light streak · CSS sky/rose glows, corner brackets, 4 mono HUD labels (hidden < 1080px) | `src/components/TelemetryHud.jsx` (Canvas 2D, DPR ≤ 2, ResizeObserver, rAF cancelled on unmount) | `translate3d(px·−22, sy·+22, −90) scale(1.09)` |
| **L3** | `+40px` | **`SOLBERG · CS`** display typography — Syne 800, `clamp(42px, 6.4vw, 92px)`, ice-gradient wordmark + rose dot + sky-gradient `CS`, layered `drop-shadow` extrusion; overline `PROF. HENRIK SOLBERG · CHAIR OF DISTRIBUTED SYSTEMS`; FIG. 01 caption | `src/components/Hero.jsx` `<h1 id="hero-title">` — the single `<h1>` of the page | `translate3d(px·+10, sy·−34, +40)` + per-pointer `rotateX/rotateY` on the heading; two-line stack below 780px |
| **L4** | `+145px` | **Transparent `rembg` cut-out** of a real Pexels vintage mechanical keyboard (cream / orange keycaps, coiled cable), with sky halo and `L4 · Z +145px` tag | Pexels `35595046` (`w=2000`) → `rembg` `isnet-general-use` → `post_process_mask` → Gaussian alpha feather 0.7 → alpha-bbox trim + 10px pad → 1356 × 940 WebP q86, 82 KB | `translate3d(px·−30, sy·−78, +145)` + `rotateY(±7°) rotateX(∓6°)` + 7 s `cutFloat` ±8 px |

**Cut-out recipe (reproducible):**

```python
import os; os.environ.setdefault('U2NET_HOME', '/workspace/.rembg/models')
from PIL import Image, ImageFilter
from rembg import remove, new_session
src = Image.open('kb-wood.jpg').convert('RGB'); src.thumbnail((1800, 1800))
out = remove(src, session=new_session('isnet-general-use'), post_process_mask=True)
r, g, b, a = out.split(); a = a.filter(ImageFilter.GaussianBlur(0.7))
out = Image.merge('RGBA', (r, g, b, a))
cut = out.crop(a.getbbox()); cut = cut.crop(cut.split()[3].getbbox())
cut.save('public/solberg-keyboard-cut.webp', 'WEBP', quality=86, method=6)  # 1356 × 940, 82 KB
```

### The 4-band full-width horizontal accordion

Below the lede, `.hero-acc` is a row of four full-height **bands** (desktop: flex row,
`height: clamp(232px, 27vh, 278px)`); the active band grows to `flex-grow: 5.6` and opens
its body while the other three collapse to vertical-title strips (`writing-mode:
vertical-rl`). Below 780px the accordion becomes a vertical stack of full-width rows. Each
band button is a real `<button aria-expanded aria-controls>`; Arrow keys / Home / End move
and activate bands; switching a band cross-fades L1 to that band's Pexels plate and updates
the hero readout. All four CTA paths were exercised: scroll-to-ledger (`W01` CTA), route to
`#/lab`, `#/courses` and `#/office-hours`.

| Band | Tag / Title | Plate (Pexels ID) | Lead | CTA target |
| --- | --- | --- | --- | --- |
| `01` | Consensus · **Agreement** | Server hall — `4508751` | CS-411 · Distributed Systems — Autumn 2026 | Scrolls to `#ledger` |
| `02` | Networks · **Tail Latency** | Fibre trunk — `8640331` | Systems Lab · Raft on five unreliable nodes | `#/lab` |
| `03` | Teaching · **Catalogue** | Lecture hall — `8197553` | Twelve modules · 2026–27 catalogue | `#/courses` |
| `04` | Advising · **Office Hours** | Code desk — `6424590` | Tue & Thu 14:00–16:00 · Room C4.12 | `#/office-hours` |

---

## 3. React architecture

```
templates/prof-solberg-cs-react/
├── index.html                  # single entry, inline SVG favicon, meta/OG
├── package.json                # react 18.3.1 · react-dom 18.3.1 · vite 5.4 · @vitejs/plugin-react 4.7
├── vite.config.js              # base './', react plugin, es2019 target, single CSS bundle
├── sandbox.config.json         # {"template":"static"}
├── public/
│   └── solberg-keyboard-cut.webp   # L4 cut-out (inlined at deploy time)
└── src/
    ├── main.jsx                # createRoot + StrictMode; imports fonts.css + 5 style sheets
    ├── App.jsx                 # AudioProvider → Shell: Header, route switch, Suspense fallback, Footer
    ├── fonts.css               # 12 @font-face faces, WOFF2 data URIs (379 KB)
    ├── data/content.js         # PHOTOS, BANDS, LECTURES (13), COURSES (12), PAPERS, FAQS, THESIS_TRACKS, SESSION_TYPES, TIME_SLOTS, NAV
    ├── hooks/
    │   ├── useHashRoute.js     # #/ · #/courses · #/lab · #/office-hours → 'overview' | 'courses' | 'lab' | 'office'
    │   ├── useReducedMotion.js # matchMedia('(prefers-reduced-motion: reduce)') with change listener
    │   └── useAudio.jsx        # AudioProvider context: lazy AudioContext, ping() + clack(), teardown on toggle-off & unmount
    ├── lib/raftSim.js          # pure RaftSim class: reset/tick/addProposal/deliver/startElection/becomeLeader/togglePartition/snapshot
    ├── components/
    │   ├── Header.jsx          # sticky bar, scroll-progress bar, nav tabs, sound toggle, mobile drawer
    │   ├── Hero.jsx            # 4-plane stage + 4-band accordion + pointer/scroll parallax
    │   ├── TelemetryHud.jsx    # L2 canvas packet telemetry
    │   ├── Ticker.jsx          # CSS marquee (static under reduced motion)
    │   ├── VoronoiCompare.jsx  # Voronoi half-plane clipping + seam clipping + trace strip + range input
    │   ├── Overview.jsx        # Hero + Ticker + About + Compare + Ledger + Papers + CTA band
    │   ├── CoursesView.jsx     # filter/search state + CourseCard (3D flip, focus + Escape management)
    │   ├── SystemsLab.jsx      # canvas cluster visualiser, sliders, presets, event log
    │   ├── OfficeHours.jsx     # dialog, validation, date rules, FAQ accordion, thesis tracks
    │   ├── Footer.jsx          # colophon, contact, view links
    │   └── Icons.jsx           # inline stroke icons
    └── styles/
        ├── base.css            # tokens, reset, header, drawer, buttons, chips, ticker, footer
        ├── home.css            # hero 4-plane stage, 4-band accordion, about, compare, ledger, papers, CTA
        ├── courses.css         # shared view-hero + filter bar + 3D flip cards + empty state + note
        ├── lab.css             # lab-shell + 4 preset token sets + console + sliders + event log
        └── office.css          # intro, formats, tracks, FAQ, booking <dialog> + confirmation
```

**State & data flow**

- **Routing** — `useHashRoute` parses `location.hash` (default `/` → overview) and listens
  for `hashchange`; `App` sets `document.title` per route, scrolls to top and mounts the
  active view under a keyed `<div className="route-view" key={route}>` so switching views
  resets view-local state (and unmounts the lab's rAF loop). Deep links such as
  `https://hnf8cr.csb.app/#/lab` work on first load.
- **No external state library** — Overview/Courses/Office use `useState`/`useMemo`/`useRef`;
  Lab keeps the mutable simulation in `simRef` (`useRef(new RaftSim())`) and mirrors a
  snapshot into React state every ~140 ms so 60 fps canvas drawing never re-renders the tree.
- **Audio** — `AudioProvider` wraps the app. `toggle()` constructs `AudioContext` only on a
  user gesture (plus a master `GainNode`), and on toggle-off or unmount calls `ctx.close()`.
  Voices are synthesised: a sine `ping` with exponential pitch/gain envelopes, and a
  mechanical `clack` (band-passed white-noise burst 2.1 kHz + 150→70 Hz triangle thock).
  Nav clicks, band switches, filter changes, card flips, preset changes, lab actions and the
  booking flow call `play('ping' | 'clack' | 'ok' | 'err' | 'nav')`.
- **Accessibility & zero-CLS** — one `<h1>` per view; `aria-expanded`/`aria-controls` on
  bands, ledger rows, cards and FAQ; `aria-current="page"` on nav; focus is moved to the
  visible face when a card flips and back to the trigger on close; Escape closes the card,
  the drawer and the dialog; `inert`-by-tabIndex hides the hidden card face; fixed
  `aspect-ratio`/`width`/`height` on every photo, `min-height` on the route fallback and
  stable stat tiles; visible `:focus-visible` rings everywhere; `prefers-reduced-motion`
  neutralises float, marquee, flips, parallax and canvas animation.
- **Vite build** — `base: './'` (relative asset paths for static hosting), `cssCodeSplit:
  false` (one 454 KB CSS bundle with 12 inlined WOFF2 faces), React plugin, `target:
  es2019`. Output: `dist/index.html` (1.6 KB), `dist/assets/index-*.js` (251 KB), `dist/
  assets/style-*.css` (454 KB), `dist/solberg-keyboard-cut.webp` (84 KB).
- **Deployment** — `solberg-verify/deploy.py` reads `dist/`, skips binaries, replaces
  `./solberg-keyboard-cut.webp` with a base64 `data:image/webp` URI in the html/JS, adds
  `sandbox.config.json = {"template":"static"}` and POSTs `{files}` to
  `https://codesandbox.io/api/v1/sandboxes/define?json=1` (4 files, 819,055 chars; sandbox `hnf8cr`). Photos
  stay remote Pexels URLs (`&fm=jpg`), fonts are already data URIs — so the sandbox is fully
  self-contained.

---

## 4. View-by-view component inventory

### 4.1 Overview (`#/`)

1. **Hero** — see §2. Top strip: kicker + `Autumn 2026 · Week 12` and `Raft sim · v1.4`
   tags. Lede: "Consensus, networks and the systems that refuse to go down…". Foot:
   plate readout (updates per band), coordinates, scroll cue.
2. **Ticker** — duplicated CSS marquee (`· Consensus ◆ Log replication ◆ …`), pauses and
   wraps under reduced motion; edge fades; decorative `aria-hidden`.
3. **01 / The chair** (Ice) — headline *"I teach machines to agree — and students to
   doubt."*, 3-paragraph fictional bio, Lamport-attributed pull-quote framed as the rule he
   repeats in week one, framed `lecture-hall` photo (Pexels `8197534`) with caption, and a
   2 × 3 facts grid (Office, Office hours, Lab, Email, At NIT since, Doctorate).
4. **02 / Cracks in the monolith — Voronoi crack-seam compare** (Graphite) —
   `VoronoiCompare.jsx` renders on a single DPR-aware `<canvas>`:
   - **Voronoi math**: for each site, start from a padded bounding box and clip the polygon
     against the perpendicular bisector half-plane of every other site
     (`clipHalfPlane` Sutherland–Hodgman style, ~20 lines). Monolith layer: 4 far-apart
     sites (rose fills, hairline extra cracks, `PRIMARY` node + halo). Distributed layer:
     12 sites (sky fills, leader `N1` + dashed quorum spokes, 5 bright quorum nodes).
   - **Seam**: a 21-point jagged polyline (seeded `mulberry(77)` jitter ±9px) at
     `x = w · (0.06 + 0.88 · pct)`; two `Path2D` half-planes `ctx.clip()` the two worlds,
     and the seam is stroked twice (ice core + sky glow) with a circular `↔` knob.
   - **Trace strip**: the bottom 24% overlays three deterministic replica series (sky /
     light-sky / ice, ~0.16–0.24 amplitude) on the right and one monolith series with a
     seeded latency spike (`p99 412 ms`, `SPOF` callout) on the left.
   - **Input**: a transparent native `<input type="range" min=0 max=100>` fills the stage
     (`aria-label`, `aria-valuetext`), so pointer drag, touch drag and keyboard ← → / Home /
     End all move the seam; `onChange` re-renders the canvas; `ResizeObserver` rebuilds
     geometry; fonts re-render after `document.fonts.ready`.
   - **Live readouts** (4 tiles, `aria-live="polite"`): Seam % + mode, p99 latency
     (412 → 38 ms lerp), availability (99.910 → 99.999%), serving nodes (1 → 5).
   - Three compare notes A/B/C below.
5. **03 / Lecture ledger** (Ice) — 13 rows (`W01 02 Sep` … `W25 25 Nov`, Wednesdays of
   Autumn 2026): week, date, topic, format pill (Lecture / Guest lecture / Seminar / Clinic
   / Recess) + chevron. Each row button toggles its `hidden` body (abstract + material
   chips). `Expand all` / `Collapse all` buttons (disabled at their bounds); `W01` open by
   default; reading week styled recessed. Footer link → `#/courses`.
6. **04 / Selected papers** (Graphite) — three article cards with Pexels photos (`37368175`,
   `4864249`, `17489160`), venue chip + badge, authors, abstract, non-interactive PDF /
   artifact chips; hover lift + photo zoom. Footer link → `#/office-hours`.
7. **CTA band** — full-width `fiberGreen` (`12932191`) photo with graphite/sky veil,
   *"Bring a question. Leave with a smaller one."*, 3 buttons to `#/office-hours`,
   `#/courses`, `#/lab`.

### 4.2 Courses (`#/courses`)

- **Hero** — `codeClose` (`546819`) band, *"Twelve modules. One long argument."*, stat chips
  (12 modules · 4 Systems · 4 AI · 4 Algorithms · 5–7.5 ECTS).
- **Filter bar** (sticky under header on ≥ 660px): chips with counts — `All 12`,
  `Systems 4`, `AI 4`, `Algorithms 4` (`aria-pressed`, `data-cat-chip`); search input
  (`type="search"`, label, icon, clear button) matches code, title, category, level, term,
  blurb, all 5 units and reading; status line `Showing N of 12 modules…` (`aria-live`),
  Reset filters button appears when filtered; zero results → `.empty-state` with a
  `Clear filters` button.
- **12 modules** (data in `src/data/content.js`): `CS-411 Distributed Systems`, `CS-420
  Kernel Studio`, `CS-436 Datacenter Networks`, `CS-452 Storage & File Systems`, `CS-310
  Machine Learning Foundations`, `CS-347 Neural Networks & Deep Learning`, `CS-365
  Reinforcement Learning`, `CS-408 ML Systems & Inference at Scale`, `CS-201 Algorithms &
  Data Structures`, `CS-305 Randomized Algorithms`, `CS-330 Distributed Algorithms`, `CS-490
  Algorithms of the Datacenter`.
- **3D flip cards** — `.course` (`perspective: 1800px`) → `.course-flip` (`display: grid;
  grid-template-areas: "stack"`, `transform-style: preserve-3d`, `rotateY(180deg)` on
  `.is-open`) with two `grid-area: stack` faces (`backface-visibility: hidden`). Because
  both faces share one grid cell the card height is the taller face — no clipping, no
  layout jump. Back face has `transform: rotateY(180deg)`. Front `Open syllabus` button
  (`aria-expanded`, `aria-controls`) sets `openId` (one card at a time), focus moves to the
  visible `Close card` button; Escape closes; closing returns focus to the front button;
  hidden face buttons are `tabIndex=-1` and `aria-hidden`.
- **Catalogue note** — `codeClose` photo + "Flip first. Enrol second." 3 numbered rules +
  buttons to office hours and the lab.

### 4.3 Systems Lab (`#/lab`)

- **Hero** — `chipMacro` (`6636500`) band, *"The Systems Lab. Raft on five unreliable
  nodes."*
- **Console** (`.lab-shell[data-preset]`): head with kicker/title + **4 light presets**
  (`Midnight`, `Cold steel`, `Cleanroom`, `Signal rose`) as `aria-pressed` buttons that swap
  a block of CSS custom properties on the shell *and* the canvas palette object.
- **Canvas cluster** (`height: clamp(340px, 37vw, 470px)`, DPR ≤ 2, ResizeObserver):
  - nodes N1–N5 on an ellipse with state ring (leader accent + pulse, candidate rose,
    follower soft), role + term label (`LEADER · T1`), 8 log ticks per node (bright =
    committed, dim = uncommitted, empty = absent), dashed `ISOLATED` ring when partitioned;
  - mesh links + dashed leader spokes; packets travel on quadratic arcs with 15% trails:
    AppendEntries = accent, RequestVote = accent2, Ack/VoteOk = ink; dropped packets
    (loss or partition) fade as rose `×` marks;
  - HUD text: cluster/term (left), loss · latency · jitter and elapsed time (right);
    bottom legend; badge pill for `Paused` / `N1 isolated`.
- **Simulation** (`src/lib/raftSim.js`, deterministic rules, randomised timers):
  - 5 nodes, boot state: N1 leader term 1, 3 entries committed (`set x=1`, `set y=2`,
    `set z=3`).
  - Election timers 820–1600 ms; heartbeats every 300 ms carry `log.length`; latency =
    `latency + rand(jitter)` per packet (min 10 / max 200 ms slider, jitter 0–80 ms);
    loss drop probability = slider 0–40%.
  - `RequestVote` → vote granted once per term → `VoteOk`; 3 votes (self + 2) elects a
    leader, increments term, resets others to follower, logs event.
  - `AppendEntries` syncs follower log length/commit and resets its timer; follower replies
    `Ack`; leader collects acks per index — at 3/5 (leader + 2) the entry commits and the
    event log records `Entry #n committed — 3/5 acks`.
  - **Partition leader** isolates the current leader (all its in/out packets dropped);
    followers time out, elect a new term/leader; the isolated node shows `ISOLATED`;
    **Heal partition** resets its term/timeout so it rejoins as follower on the next
    heartbeat. A quiet auto-proposal appends a proposal every ~1.9–2.8 s while log < 10;
    **New proposal** appends immediately; **Pause/Resume** freezes the sim clock (canvas
    keeps drawing); **Reset cluster** restores boot state (sliders & preset kept).
  - Stat tiles (`aria-live`): Status, Term, Leader, Committed, Log length, Packets sent,
    Dropped (count + %), Avg hop ms. Event log: latest 6 events with timestamp and
    colour-coded dot.
- **Below**: 3 explainer cards (01 Election, 02 Replication, 03 Commit) + `moboGaming`
  (`19892598`) note linking to `#/courses`.

### 4.4 Office Hours (`#/office-hours`)

- **Hero** — `lectureStudents` (`8199151`) band, *"Office Hours. Bring the question."*,
  chips: Tue & Thu 14:00–16:00 · C4.12 Systems Wing · 1–60 days ahead.
- **01 / Hours & room** (Ice) — facts list (calendar/clock/pin/mail icons), `Open booking
  form` button, "Next open day" line computed from today's date; 3 session cards (Advising
  20 min, Thesis review 45 min, Exam consult 30 min); `lectureProf` (`8199142`) photo card.
- **02 / Open thesis tracks** (Graphite) — 4 track cards T1–T4.
- **03 / FAQ** (Ice) — 7-question single-open accordion (`aria-expanded`/`aria-controls`,
  hidden panels; sticky heading on desktop).
- **Closing strip** — email CTA, open booking form, back to courses.
- **Booking `<dialog>`** (`<dialog id="bookDialog">`, opened with `showModal()`; body scroll
  locked while open; native backdrop + blur; click on backdrop, ✕ button, Cancel button and
  Escape all close it; dialog returns focus to `#bookOpen`):
  - Fields: Full name*, NIT email*, Student ID (optional, 4–16 alphanumerics/dashes),
    Session type radios (3), Date* (`type="date"`, `min` = next open day, `max` = today +
    60), Time slot* (9 slots 09:00–15:30), Topic* (≥ 10 chars), consent checkbox*.
  - **Date rules** (live hint + on-submit): required; valid calendar date; **at least one
    day ahead**; **≤ 60 days ahead**; **weekdays only**; **winter recess 22 Dec – 3 Jan**
    blocked with the next open day named. Live hint shows `Open — Tue, 5 Jan 2027.` when
    valid, or the specific error otherwise.
  - **Errors**: `noValidate` form; on submit, per-field `<p class="bk-err">` with
    `aria-invalid` + `aria-describedby`, and an error summary (`role="alert"`, focus
    moved to it) listing each problem as a button that focuses the field.
  - **Success**: confirmation card with reference `HS-27-XXXX` (hash of name+date+time+
    type), full summary (who, session, long date + time, room, topic), "Book another slot"
    (resets form) and "Done" (closes). Nothing leaves the page.
  - All demo copy notes the form is local-only.

---

## 5. Palette, type & tokens

| Token | Value | Use |
| --- | --- | --- |
| `--graphite` | `#0B0F17` | 60% — hero, dark sections, footer, lab shell |
| `--graphite-2/3` | `#0f1522` / `#151e2e` | card gradients, panels, drawer |
| `--ice` / `--ice-2` | `#F1F5F9` / `#E2E8F0` | 30% — light editorial sections (About, Ledger, Courses body, Office intro & FAQ), text on dark |
| `--ink` / `--ink-2` / `--ink-3` | `#0B0F17` / `#334155` / `#64748B` | text on ice |
| `--sky` / `--sky-2` / `--sky-3` | `#38BDF8` / `#0EA5E9` / `#7DD3FC` | 10% — primary CTA, active states, telemetry, links |
| `--rose` / `--rose-2` | `#F43F5E` / `#FB7185` | 10% — signal dot, monolith, errors, partition |
| Lab presets | Midnight `#0d1424/#38BDF8` · Cold steel `#18212c/#7DD3FC` · Cleanroom `#F4F8FC/#0284C7` · Signal rose `#1d0f18/#FB7185` | canvas + panel tokens per preset |

**Fonts (self-hosted WOFF2 data URIs in `src/fonts.css`, latin subset only, 12 faces, 380 KB):**
Syne 600/700/800 (SIL OFL 1.1) · Manrope 400/500/600/700 (OFL) · Instrument Serif 400
normal + italic (OFL) · IBM Plex Mono 400/500/600 (OFL). **No request is made to Google
Fonts or any font CDN at runtime.**

**Photography (all Pexels, `?auto=compress&cs=tinysrgb&w=…&fm=jpg`, verified HTTP 200):**
`4508751` Brett Sayles · `8640331` Georgie Devlin · `8197553`, `8197534`, `8199142`,
`8199151` Yan Krukau · `6424590` Nemuel Sereti · `546819` luis gomes · `37368175` Jonathan
Borba · `4864249` Brett Sayles · `17489160` panumas nikhomkhai · `6636500` Sergei Starostin
· `19892598` Andrey Matveev · `12932191` Atlantic Ambience · `35595046` 10 FOX (cut-out
source). Cut-out via `rembg` (MIT); photos under the Pexels licence.

---

## 6. Five-minute remix guide (CS / AI / engineering professors)

1. **Identity (1 min)** — edit `src/data/content.js` → `BANDS`, `LECTURES`, `COURSES`,
   `PAPERS`, `FAQS`, `THESIS_TRACKS`, and the strings in `Hero.jsx` (overline, lede),
   `Overview.jsx` (bio/facts), `Footer.jsx`, `index.html` (`<title>`/meta). Swap `SOLBERG ·
   CS` in `Header.jsx`, `Hero.jsx` and `.site-foot__mark`.
2. **Photos & cut-out (2 min)** — replace `PHOTOS` entries with your own Pexels IDs
   (always keep `&fm=jpg`; use `px(id, w)`), or drop new files into `public/` and point the
   hero plate at them. For a new foreground object: run the §2 `rembg` recipe on a Pexels
   photo of *your* subject, save as `public/<name>.webp`, update the `<img>` in `Hero.jsx`
   and the replacement path in `solberg-verify/deploy.py`.
3. **Courses (1 min)** — `COURSES` is plain objects: `code, title, cat, level, ects, term,
   blurb, units[5], assessment, prereq, reading`. Add or remove categories in
   `COURSE_CATS`; the counts recompute automatically. The grid handles any number of cards.
4. **Lab (1 min)** — `src/lib/raftSim.js` is a self-contained simulation class. Re-skin its
   vocabulary (nodes, terms, entries) for a different protocol, or swap in another
   state-machine sim exposing the same `reset / tick(cfg) / addProposal / togglePartition /
   snapshot` surface while `SystemsLab.jsx` keeps drawing. Slider ranges live on the three
   `<input type="range">` elements and preset palettes in `PRESETS` (lab.css mirrors them).
5. **Office hours (30 s)** — the date rules sit in `isRecess()` / `dateError()` in
   `OfficeHours.jsx`; change the recess window, slot list (`TIME_SLOTS`) and
   `SESSION_TYPES` there and in `content.js`. Reference prefix `HS-27` is in `refCode()`.
6. **Palette (30 s)** — all colours are CSS custom properties in `src/styles/base.css`
   (`--graphite`, `--ice`, `--sky`, `--rose`) plus the `.lab-shell[data-preset]` blocks.

**Same shell, other chairs (swap identity + photos + courses + lab vocabulary):**

| Profession | Cut-out (L4) suggestion | Lab / interactive swap | Palette accent |
| --- | --- | --- | --- |
| **AI / ML Professor** | GPU card / accelerator on desk | "Inference batching & KV-cache latency" sim | Violet `#8B5CF6` + Amber `#F59E0B` on charcoal |
| **Cybersecurity Professor** | YubiKey / hardware security key | "Key exchange / TLS handshake / attack surface" sim | Emerald `#10B981` + Crimson `#E11D48` on `#0A0F14` |
| **Robotics & Embedded** | Robotic arm servo / flight controller board | "PID balance & sensor-fusion jitter" sim | Cyan `#22D3EE` + Orange `#FB923C` on slate |
| **Data Science & Statistics** | Vintage calculator / slide rule | "Sampling distribution & confidence interval" sim | Indigo `#6366F1` + Rose `#F43F5E` on navy |
| **Software Engineering / DevOps** | Mechanical keycap / CI status tower | "Deploy pipeline & rollback" state machine | Sky `#38BDF8` + Lime `#84CC16` on graphite |
| **Human-Computer Interaction** | Trackball / rotary dial controller | "Fitts's-law pointing + latency perception" lab | Coral `#FB7185` + Teal `#2DD4BF` on warm grey-ink |
| **Law / Policy Professor** | Brass gavel / vintage dictaphone | "Precedent citation graph & statutory conflict" explorer | Deep green `#059669` + Gold `#D97706` on oxblood-ink |

---

## 7. Verification

Harness: `/workspace/solberg-verify/verify.mjs` (Playwright Chromium 1.49 / headless_shell
1148, served by `solberg-verify/run.sh` with `TMPDIR` on the workspace disk) — run per
viewport and part (`PART=overview|courses|lab|office`) against the **live** URL:

```sh
VP=desktop   PART=overview URL=https://hnf8cr.csb.app/ ./run.sh verify.mjs   # 1440 × 900 — 36 checks
VP=desktop   PART=courses  URL=https://hnf8cr.csb.app/ ./run.sh verify.mjs   # 18 checks
VP=desktop   PART=lab      URL=https://hnf8cr.csb.app/ ./run.sh verify.mjs   # 19 checks
VP=desktop   PART=office   URL=https://hnf8cr.csb.app/ ./run.sh verify.mjs   # 23 checks
VP=mobile    PART=overview|courses|lab|office URL=https://hnf8cr.csb.app/ ./run.sh verify.mjs   # 390 × 844 — 38/18/19/23
VP=landscape PART=overview|courses|lab|office URL=https://hnf8cr.csb.app/ ./run.sh verify.mjs   # 844 × 390 — 38/18/19/23
# RESULT: desktop 96 · mobile 98 · landscape 98 → 292 passed, 0 failed, 0 app errors
```

Notes: CodeSandbox's one-time "proceed to preview" gate drops the URL hash, so the
courses/lab/office parts re-apply `location.hash` after the gate; an AudioContext is
instrumented and headless_shell is launched with `--disable-audio-output` (null sink) so
the created/closed counters are real; a failed Pexels request is retried once by
re-requesting the image before an image is counted as broken.

What it exercises on the live URL at each viewport:

- **All four routes**: `0px` horizontal overflow (`scrollWidth === clientWidth`), exactly
  one `<h1>`, all four self-hosted fonts loaded, every image `complete && naturalWidth > 0`
  after scrolling through, zero app console / page errors (host-only CodeSandbox
  `/api/v1/sandboxes/{id}/phishing` and preview-gate messages are excluded).
- **Overview**: all 4 hero bands clicked (`aria-expanded`, plate cross-fade, body
  visibility, readout text); band keyboard navigation; the scroll CTA scrolls to the
  ledger; Voronoi seam moved by keyboard (3 × ArrowRight) and by pointer drag, readouts
  update accordingly; ledger row toggle, Expand all (13), Collapse all (0); all nav links.
- **Courses**: 12 cards; chips All/Systems/AI/Algorithms counts 12/4/4/4 with
  `aria-pressed`; search "raft" → 1 card, gibberish → 0 + empty state, Reset restores 12;
  clear-search button; flip open/close via button, Escape closes and returns focus, opening
  a second card closes the first.
- **Systems Lab**: stat tiles present; **New proposal** raises log length; slider keys
  change loss/latency/jitter readouts; all 4 presets switch `data-preset` + `aria-pressed`;
  **Partition leader** → status `Partitioned`, new term & new leader within ~4 s (event log
  records election); **Heal partition** → status returns to `Stable`; **Pause** freezes
  elapsed time and shows badge, **Resume** continues; **Reset cluster** restores term 1,
  leader N1, committed #3.
- **Office Hours**: dialog opens focused; empty submit → 6-item error summary focused,
  clicking an error focuses its field; weekend date, winter-recess date and too-soon date
  each rejected with the specific message; valid weekday accepted; full booking → `HS-27-…`
  confirmation with summary; "Book another slot" resets; "Done" closes; reopen → fresh form;
  Escape and backdrop click close; FAQ items expand/collapse exclusively (7 items).
- **Audio & header**: an instrumented `AudioContext` counts construction/`close()` —
  toggle on creates exactly 1 context (`aria-pressed=true`), toggle off closes it
  (`aria-pressed=false`); on mobile the burger opens the drawer (focus moves to the first
  link), Escape closes it, resize to desktop closes it, drawer link navigates and closes.
- **Screenshots** (`downloads/`): `prof-solberg-cs-react-live.png` (Overview, 1440 × 7046,
  3.1 MB) and `prof-solberg-cs-react-courses.png` (Courses, 1440 × 3497, 1.1 MB) captured
  from the live URL at 1440 × 900 by tiled scroll + PIL stitch — sticky header, sticky
  filter bar and CodeSandbox's own “Open Sandbox” preview iframe are neutralised during
  the capture pass only.

---

## 8. Search keywords & typo-tolerant aliases

**Canonical:** Prof. Henrik Solberg · SOLBERG · CS · Computer Science & Distributed Systems
Professor · Nordhavn Institute of Technology · React 18 + Vite 5 cinematic editorial
academic course hub · 4-plane real-photo 3D parallax hero · rembg mechanical keyboard
cut-out · 4-band full-width horizontal accordion · Voronoi crack-seam monolith-vs-distributed
compare · Raft consensus simulator · packet loss · node latency · 4 lab light presets ·
3D flip syllabus cards · office hours booking dialog · date validation · FAQ.

**Stack & tech:** `react` `reactjs` `react.js` `react 18` `vite` `vitejs` `vite 5`
`@vitejs/plugin-react` `jsx` `hooks` `useState` `useRef` `useEffect` `useMemo` `useCallback`
`context` `hash router` `client-side routing` `spa` `static deploy` `codesandbox` `csb.app`
`define api` `web audio api` `audiocontext` `canvas 2d` `requestanimationframe`
`resizeobserver` `intersection-free` `woff2` `data uri` `self-hosted fonts` `no google
fonts` `prefers-reduced-motion` `aria-expanded` `aria-pressed` `aria-current` `native
dialog` `showModal` `no ui library` `zero dependencies` `rembg` `isnet-general-use` `webp`
`pexels` `fm=jpg`.

**Design & effects:** `cinematic` `editorial` `tech` `academic` `film grain` `scanlines`
`telemetry hud` `packet flow` `anamorphic` `parallax` `3d parallax` `parralax` `paralax`
`parallax hero` `depth stage` `pointer tilt` `cutout` `cut-out` `transparent cutout`
`sticker cutout` `floating object` `glassmorphism` `glass` `frosted` `dark editorial`
`graphite` `ice` `electric sky` `signal rose` `60-30-10` `accordion` `horizontal
accordion` `4-band accordion` `ticker` `marquee` `3d flip card` `flip card` `voronoi`
`voronoi diagram` `crack seam` `compare slider` `before after slider` `latency trace`
`simulator` `live simulation` `light presets` `theme presets` `dark light presets`.

**Education & domain:** `professor` `prof` `teacher` `lecturer` `chair` `faculty` `faculty
portfolio` `academic portfolio` `professor portfolio` `teacher portfolio` `university`
`college` `course hub` `course catalogue` `course catalog` `syllabus` `modules` `ects`
`lecture ledger` `lecture notes` `semester` `autumn 2026` `spring 2027` `thesis` `thesis
supervision` `advising` `office hours` `booking` `appointment` `student` `research`
`paper` `papers` `publications` `computer science` `cs` `distributed systems` `systems`
`consensus` `raft` `paxos` `quorum` `replication` `log replication` `leader election`
`partition` `tail latency` `datacenter` `networks` `fiber optic` `crash consistency`
`crdt` `causal clocks` `algorithms` `data structures` `machine learning` `deep learning`
`neural networks` `reinforcement learning` `ml systems` `ai` `artificial intelligence`
`randomized algorithms` `kernel` `operating systems` `storage` `file systems` `distributed
algorithms`.

**Professions covered by the same shell:** `professor` `teacher` `lecturer` `research
scientist` `computer scientist` `software engineer` `ai engineer` `data scientist`
`architect` `doctor` `lawyer` `designer` `musician` `founder` `consultant` `engineer`.

**Typo aliases (for search):** `templete` `template` `tempalte` `templat` `portofolio`
`portfolio` `portfolo` `protfolio` `portfoilo` `portfoliyo` `professo` `professer`
`proffesor` `profesor` `proffesor portfolio` `teacher templete` `comuter science`
`computre science` `computer sciense` `comp sci` `distribted systems` `distributd`
`distrbuted` `sistem` `sistems` `algoritm` `algorithim` `algoritms` `machine lerning`
`machine learning` `neural netwroks` `neural networks` `artifical inteligence` `artificial
intelligence` `react templete` `reactjs portofolio` `vite templete` `cinmatic` `cinematic
portofolio` `parralax` `paralax` `hero parralax` `cut out hero` `accordion hero` `raft
simulator` `raft consensous` `voronoi compar` `office hour` `officehours` `syllabus
flipcard` `flip card` `dark professor portfolio` `teacher portfolio react` `professor
template react` `cs professor portfolio` `computer science professor template`.
