# Prof. Elena Rostova — Cinema & Documentary Cinematography (ROSTOVA · 2.39)

A four-view **Cinematic Anamorphic Film & Photography Academic Hub** for a fictional Lecturer in
Cinema & Documentary Cinematography, built in **React 18 + Vite 5** and deployed as a static
CodeSandbox bundle. Real, copyright-free **Pexels** photography led from a **4-plane 3D anamorphic
parallax stage** with a `rembg` transparent **35mm T1.4 cinema-lens cut-out**, a **full-bleed
cinematic stage + bottom editorial bar** hero (no two-column split), a canvas-drawn **Voronoi
crack-seam tungsten ↔ anamorphic-cyan grade compare**, **12 3D-flip syllabus cards**, an interactive
**anamorphic exposure & colour-grade lab** (shutter angle, T-stop, 4 film stocks, grain, 4 lighting
presets), and a critique & thesis review **`<dialog>`** with real date validation and FAQ.

- **Live:** https://8drmss.csb.app/
- **Editor:** https://codesandbox.io/s/8drmss
- **Source:** `templates/prof-rostova-cinema-react/`
- **Stack:** React 18.3 · Vite 5.4 · `@vitejs/plugin-react` 4.7 — no UI library, no router library, no CSS framework
- **Build:** `npm install && npm run build` → `dist/` (deployed as `{"template":"static"}` via the CodeSandbox Define API; the cut-out is inlined as a data URI at deploy time)
- **Screenshots:** `downloads/prof-rostova-cinema-react-live.png` (full Stage view at 1440 × 900 logic viewport, stitched full-page) and `downloads/prof-rostova-cinema-react-seminars.png` (full Seminars view) — both captured from the live `csb.app` URL
- **Harness:** `rostova-verify/verify.mjs` (324 checks across 3 viewports), `rostova-verify/navtest.mjs` (18 navigation/drawer checks), `rostova-verify/deploy.py`, `rostova-verify/liveshot.mjs` — **342 / 342 passed, 0 failed, 0 app errors**

---

## 1. What this is

| | |
| --- | --- |
| **Brand** | **Prof. Elena Rostova** — ROSTOVA · 2.39, Lecturer in Cinema & Documentary Cinematography |
| **Fiction** | Lumen Academy of Film & Media, Dept. of Cinematography & Documentary Practice, Tallinn Old Town; Screen Arts Wing, Room F3.08 (the Cutting Room); Grading Theatre B2; Autumn 2026 (Week 12); catalogue 2026–27 |
| **Genre / era** | Cinematic anamorphic film-poster + festival-catalogue editorial (modern, film-grade obsidian grading — not a historical era) |
| **Sector** | Higher education · Film school · Cinematography · Documentary · Colour grading |
| **Views / routes** | 4 client-side hash routes: `#/` **Stage** · `#/seminars` **Seminars** · `#/grade-lab` **Grade Lab** · `#/screenings` **Screenings** |
| **Hero architecture** | **Full-Bleed Cinematic Stage + Bottom Editorial Bar** over a **4-Plane Real-Photo 3D Depth Stage** — *no two-column split* |
| **Foreground hero** | `rembg` (`isnet-general-use`) alpha cut-out of a real Pexels **35mm T1.4 large-format cinema prime lens** mounted on its camera — 1417 × 816 WebP, 97.3 KB (`public/rostova-35mm-cut.webp`) |
| **Palette** | Midnight Obsidian `#0A0B10` (60%) · Cool Silver `#F1F5F9` (30%) · Tungsten Amber `#F59E0B` + Anamorphic Cyan `#06B6D4` (10%) |
| **Type** | Bebas Neue 400 (anamorphic-poster display) · Playfair Display 600/700 + 500/600 italic (festival-catalogue serif) · DM Sans 400/500/600/700 (body & UI) · JetBrains Mono 400/500/600 (timecode, ledger, lab) — self-hosted WOFF2 data URIs, no Google CDN |
| **Audio** | Opt-in Web Audio **24 fps projector shutter + film-reel hum** loop, one `AudioContext` created only on toggle click, stopped and closed on toggle-off and on unmount |
| **Motion** | Pointer tilt (±) + scroll parallax on four Z planes, chapter plate cross-fades, 3D card flips, canvas exposure/timecode loop (24 fps, throttled + IntersectionObserver-paused off-screen), lens cut-out float — all neutralised under `prefers-reduced-motion` |
| **Verification** | Headless Chromium at 1440 × 900, 390 × 844 and 844 × 390 on the live `csb.app` URL: `0px` horizontal overflow, `0` app errors, every rendered photograph `naturalWidth > 0`, canvas pixel probes pass, every control exercised — **342 / 342 checks** |

Every name, room, date, module code, film title, festival name, reference code and booking is
**fictional copy written for this template**. The photographs are free-licence **Pexels** stock,
pinned with `&fm=jpg`; the cut-out is derived from a Pexels photograph; fonts are SIL OFL.

### The four views at a glance

| Route | View | What it holds |
| --- | --- | --- |
| `#/` | **Stage** | 4-plane 3D anamorphic stage + **bottom editorial bar** (four chapters, one photo plate each) · ticker · **the chair** (bio, 2 × 3 facts grid, film-edge photo, pull-quote) · **Voronoi crack-seam tungsten ↔ cyan grade compare** (draggable seam, live Kelvin / halation / contrast readouts) · **Autumn 2026 screening ledger** (13 expandable Thursdays + Expand/Collapse all) · **selected films & festival notes** (3 photo cards) · closing photo CTA band |
| `#/seminars` | **Seminars** | Catalogue hero · sticky filter bar (All / Cinematography / Lighting / Editing / Documentary chips + live search + clear + reset) · **12 3D flip syllabus cards** (front: code, title, blurb, level/ECTS/term; back: five units, assessment, prerequisite, reading, Close) · 404 empty state · "How to read this catalogue" note |
| `#/grade-lab` | **Grade Lab** | **Anamorphic exposure bench** on a canvas: a real Pexels window portrait inside a true 2.39:1 frame — **shutter angle** 45°–360°, **T-stop** T1.4–T22 (10 stops), **4 film stocks** (Rostova 250T · Daylight 50D · Push 800T · Silver 400 B&W), **grain** 0–100, **4 cinematic lighting presets** (Tungsten Nocturne · Anamorphic Cyan · Daylight 5600K · Silver Halide) · live stat tiles (exposure EV, shutter, T-stop, DOF, colour temp, emulsion, grain, halation) · status line · Pause film / Reset bench · film-stock selector · 3-step explainer · course note |
| `#/screenings` | **Screenings** | Hero · hours & room facts · 3 session formats · **booking `<dialog>`** (native `<dialog>` + `showModal()`, 3 session types, weekday / ≥ 1 day / ≤ 60 days / winter-recess date rules, inline errors + focusable error summary, `ER-27-XXXX` confirmation card) · **four open thesis & final-film tracks** · **7-item FAQ accordion** · closing strip |

---

## 2. The 4-plane real-photo 3D depth stage (hero)

One `perspective: 1200px`, `perspective-origin: 50% 40%`, `preserve-3d` stage inside an
`overflow: hidden` hero. Each plane is translated in Z and receives pointer drift (`--px`, `--py`,
lerped each frame from `pointermove`) plus scroll travel (`--sy` = `-hero.top / hero.height`,
clamped −0.35 … 1.15). On touch devices pointer tilt is skipped; under `prefers-reduced-motion` all
three variables are pinned to `0` and the canvas draws one static frame.

| Layer | Z (CSS) | Contents | Source | Motion |
| --- | --- | --- | --- | --- |
| **L1** | `−180px`, `scale(1.18)` | **Four cross-fading cinematic plates — one per editorial chapter**: night interior film set, clapperboard on location, colourists in a grading suite, empty red-seat cinema — graded with dual obsidian veils + CSS scanlines | Pexels `38058999` (Cemrecan Yurtman), `19224454` (Erik Uruci), `8102691` (Ron Lach), `7991486` (Tima Miroshnichenko), all `w=1600&fm=jpg` | `translate3d(px·−12, sy·+44, −180) scale(1.18)`; plate cross-fade `opacity .9s` + `scale 1.8s` |
| **L2** | `−90px`, `scale(1.09)` | **Anamorphic frame-lines, halation bloom & optical timecode HUD**: a cached static ground-glass layer (2.39:1 frame, 90% safe area, corner marks, centre cross, T-stop aperture scale T1.4–T22, 24–100 mm focal ruler) + per-frame amber/cyan halation blooms, rotating focus-ring reticle, a single anamorphic light streak, drifting dust motes and a live 24 fps SMPTE timecode `01:MM:SS:FF` · CSS amber/cyan glows, corner brackets, 4 mono HUD labels (hidden < 1080px) | `src/components/FilmHud.jsx` (Canvas 2D, DPR ≤ 2, ResizeObserver, static layer cached to an offscreen canvas, rAF throttled to ~24 fps, paused off-screen via IntersectionObserver, cancelled on unmount) | `translate3d(px·−22, sy·+22, −90) scale(1.09)` |
| **L3** | `+40px` | **`ROSTOVA · 2.39`** display typography — Bebas Neue, `clamp(72px, 11.4vw, 168px)`, cool-silver extrusion on `ROSTOVA`, amber dot, cyan anamorphic `2.39`; overline `PROF. ELENA ROSTOVA · LECTURER IN CINEMA & DOCUMENTARY CINEMATOGRAPHY`; FIG. 01 caption | `src/components/Hero.jsx` `<h1 id="hero-title">` — the single `<h1>` of the page | `translate3d(px·+10, sy·−34, +40)` + per-pointer `rotateX/rotateY` on the heading; two-line stack below 780px |
| **L4** | `+145px` | **Transparent `rembg` cut-out** of a real Pexels 35mm T1.4 large-format cinema prime lens on its camera mount (yellow lettering, focus/T-stop scales), with amber-cyan halo and `L4 · Z +145px` tag | Pexels `40399638` (Sinan KRIYA, `w=2000`) → `rembg` `isnet-general-use` → `post_process_mask` → Gaussian alpha feather 0.7 → alpha-bbox trim + 10 px pad → 1417 × 816 WebP q86, 97.3 KB | `translate3d(px·−30, sy·−78, +145)` + `rotateY(±7°) rotateX(∓6°)` + 7 s `cutFloat` ±8 px |

**Cut-out recipe (reproducible):**

```python
import os; os.environ.setdefault('U2NET_HOME', '/workspace/.rembg/models')
from PIL import Image, ImageFilter
from rembg import remove, new_session
src = Image.open('lens-35mm-hi.jpg').convert('RGB'); src.thumbnail((1800, 1800))
out = remove(src, session=new_session('isnet-general-use'), post_process_mask=True)
r, g, b, a = out.split(); a = a.filter(ImageFilter.GaussianBlur(0.7))
out = Image.merge('RGBA', (r, g, b, a))
cut = out.crop(a.getbbox()); cut = cut.crop(cut.split()[3].getbbox())
cut.save('public/rostova-35mm-cut.webp', 'WEBP', quality=86, method=6)  # 1417 × 816, 97.3 KB
```

### The full-bleed stage + bottom editorial bar

The stage itself is the full-bleed viewport (no split columns). Above the bar: the top strip
(kicker + `Autumn 2026 · Week 12` and `Frame 0112 · 24 fps` tags) and the lede
(*"Lighting, lenses and the long documentary take…"*). Pinned to the bottom is the **editorial bar**:
a translucent obsidian strip — its top rule in tungsten amber — split into a **lead column**
(`THE CHAIR · FOUR CHAPTERS` + one line of guidance) and **four chapter columns** (`01 Stage` ·
`02 Seminars` · `03 Grade Lab` · `04 Screenings`). Each column is a real
`<button aria-expanded aria-controls>`; the active chapter grows (`flex-grow: 2.7`), tints with an
amber→cyan wash and opens its body (lead, copy, CTA). Arrow keys / Home / End move and activate
chapters; switching a chapter cross-fades L1 to that chapter's Pexels plate and updates the hero
readout (`Plate 0X · …`). CTAs: chapter 01 scrolls to the screening ledger (button + `scrollIntoView`);
chapters 02–04 link to `#/seminars`, `#/grade-lab`, `#/screenings`. Below 780px the bar becomes a
vertical stack of full-width rows, the overline hides, the wordmark stacks two lines (18 vw) and the
lede sits beneath the title block.

| Chapter | Tag / Title | Plate (Pexels ID) | Lead | CTA target |
| --- | --- | --- | --- | --- |
| `01` | Stage · **The 2.39 Frame** | Night interior film set — `38058999` | CN-201 · The Anamorphic Frame — Autumn 2026 | Scrolls to `#ledger` |
| `02` | Seminars · **Twelve Modules** | Clapperboard on location — `19224454` | Cinematography · Lighting · Editing · Documentary | `#/seminars` |
| `03` | Grade Lab · **Expose & Grade** | Colourists at dual monitors — `8102691` | Shutter angle · T-stop · stock · grain | `#/grade-lab` |
| `04` | Screenings · **Critique & Thesis** | Empty red-seat cinema — `7991486` | Tue & Thu 14:00–16:00 · Room F3.08 | `#/screenings` |

---

## 3. React architecture

```
templates/prof-rostova-cinema-react/
├── index.html                  # single entry, inline SVG favicon, meta/OG
├── package.json                # react 18.3.1 · react-dom 18.3.1 · vite 5.4.21 · @vitejs/plugin-react 4.7
├── vite.config.js              # base './', react plugin, es2019 target, single CSS bundle
├── sandbox.config.json         # {"template":"static"}
├── public/
│   └── rostova-35mm-cut.webp   # L4 cut-out (inlined at deploy time)
└── src/
    ├── main.jsx                # createRoot + StrictMode; imports fonts.css + 5 style sheets
    ├── App.jsx                 # AudioProvider → Shell: Header, route switch, Suspense fallback, Footer
    ├── fonts.css               # 12 @font-face faces, WOFF2 data URIs (536 KB)
    ├── data/content.js         # PHOTOS, CHAPTERS (4), SCREENINGS (13), SEMINARS (12), FILMS (3), FAQS (7), THESIS_TRACKS (4), SESSION_TYPES (3), TIME_SLOTS (9), NAV (4)
    ├── hooks/
    │   ├── useHashRoute.js     # #/ · #/seminars · #/grade-lab · #/screenings → 'stage' | 'seminars' | 'lab' | 'screenings'
    │   ├── useReducedMotion.js # matchMedia('(prefers-reduced-motion: reduce)') with change listener
    │   └── useAudio.jsx        # AudioProvider context: lazy AudioContext, projector loop buffer, ping()/tick(), teardown on toggle-off & unmount
    ├── components/
    │   ├── Header.jsx          # sticky bar, scroll-progress bar, nav tabs, projector toggle, mobile drawer
    │   ├── Hero.jsx            # 4-plane stage + bottom editorial bar + pointer/scroll parallax
    │   ├── FilmHud.jsx         # L2 canvas: frame-lines, halation bloom, T-stop scale, lens ruler, reticle, timecode
    │   ├── Ticker.jsx          # CSS marquee (static under reduced motion)
    │   ├── GradeSeam.jsx       # Voronoi half-plane clipping + graded photo duotone + Kelvin ruler + range input
    │   ├── Overview.jsx        # Hero + Ticker + About + Compare + Ledger + Films + CTA band
    │   ├── SeminarsView.jsx    # filter/search state + SeminarCard (3D flip, focus + Escape management)
    │   ├── GradeLab.jsx        # canvas bench: 2.39 frame, stocks, presets, exposure/DOF math, grain, pause
    │   ├── ScreeningsView.jsx  # dialog, validation, date rules, FAQ accordion, thesis tracks
    │   ├── Footer.jsx          # colophon, contact, view links
    │   └── Icons.jsx           # inline stroke icons + aperture brand mark
    └── styles/
        ├── base.css            # tokens, reset, header, drawer, buttons, chips, filmstrip rule, ticker, footer
        ├── home.css            # hero 4-plane stage, editorial bar, about, grade seam, ledger, films, CTA
        ├── seminars.css        # shared view-hero + filter bar + 3D flip cards + empty state + note
        ├── lab.css             # lab-shell + 4 preset token sets + bench + sliders + stocks + explainer
        └── screenings.css      # intro, formats, tracks, FAQ, booking <dialog> + confirmation
```

**State & data flow**

- **Routing** — `useHashRoute` parses `location.hash` (default `/` → `stage`) and listens for
  `hashchange`; `App` sets `document.title` per route, scrolls to top and mounts the active view
  under a keyed `<div className="route-view" key={route}>` so switching views resets view-local
  state (and unmounts the Grade Lab's canvas loop). Deep links such as
  `https://8drmss.csb.app/#/grade-lab` work on first load.
- **No external state library** — Overview / Seminars / Screenings use
  `useState`/`useMemo`/`useRef`. The two canvases never re-render React at 24 fps: `FilmHud` owns
  its rAF loop (static layer cached offscreen, ~24 fps, IntersectionObserver-gated); `GradeLab`
  keeps live controls in `stateRef` and draws from refs, mirroring nothing back into state except
  the derived readouts that React renders directly from props.
- **Hero parallax** — `Hero` lerps pointer (`--px`, `--py`) and scroll (`--sy`) into CSS custom
  properties on the hero element; the four planes are pure CSS `translate3d(...)` transforms, so no
  per-frame React work happens. Reduced motion pins all three to `0`.
- **Audio** — `AudioProvider` wraps the app. `toggle()` constructs `AudioContext` only on a user
  gesture (plus a master `GainNode`, gain 0.85) and bakes the projector loop into one 1-second
  `AudioBuffer` (`buildProjectorLoop`): 24 shutter clicks per second (band-limited noise tick +
  170 Hz thunk, 12 ms decay), a 50/100/150 Hz film-reel motor hum with a 1 Hz beat, a faint 24 Hz
  sprocket whirr, and a 4 ms seam fade so the loop wraps without a tick. It loops via
  `AudioBufferSourceNode` → gain 0.5 → master. UI cues are short synthesised tones (`ping`) and a
  noise `tick` for `clack`/`shutter`. Toggle-off stops+disconnects the source and calls
  `ctx.close()`; the unmount cleanup does the same — verified `created 1 / closed 1`.
- **Accessibility & zero-CLS** — one `<h1>` per view; `aria-expanded`/`aria-controls` on chapters,
  ledger rows, cards and FAQ; `aria-current="page"` on nav; focus moves to the visible face when a
  card flips and back to the "Open syllabus" trigger on Escape *and* on Close; Escape closes the
  card, drawer, dialog; hidden card faces are removed from the tab order; fixed
  `aspect-ratio`/`width`/`height` on every photo and canvas wrapper; visible `:focus-visible` amber
  rings everywhere; `prefers-reduced-motion` neutralises float, marquee, flips, parallax, canvas
  animation, grain shimmer and timecode.
- **Vite build** — `base: './'` (relative asset paths), `cssCodeSplit: false` (one CSS bundle with
  12 inlined WOFF2 faces), React plugin, `target: es2019`. Output: `dist/index.html` (1.6 KB),
  `dist/assets/index-*.js` (254 KB), `dist/assets/style-*.css` (617 KB),
  `dist/rostova-35mm-cut.webp` (100 KB).
- **Deployment** — `rostova-verify/deploy.py` reads `dist/`, skips binaries, replaces
  `./rostova-35mm-cut.webp` with a base64 `data:image/webp` URI in the HTML/JS, adds
  `sandbox.config.json = {"template":"static"}` and POSTs `{files}` to
  `https://codesandbox.io/api/v1/sandboxes/define?json=1` (4 files, 1,005,165 chars). Photos stay
  remote Pexels URLs (`&fm=jpg`), fonts are already data URIs — the sandbox is self-contained.

---

## 4. View-by-view component inventory

### 4.1 Stage (`#/`)

1. **Hero** — see §2. Top strip: kicker + `Autumn 2026 · Week 12` / `Frame 0112 · 24 fps` tags.
   Lede: *"Lighting, lenses and the long documentary take…"*. Bottom editorial bar (four chapters);
   foot: plate readout (updates per chapter), Tallinn coordinates, scroll cue.
2. **Ticker** — duplicated CSS marquee (`· 35mm · 2.39:1 ◆ 24 fps · 180° shutter ◆ Tungsten 3200K ◆
   Anamorphic cyan 5600K ◆ Halation & hard keys ◆ …`), static under reduced motion; edge fades;
   decorative `aria-hidden`.
3. **01 / The chair** (Ice) — headline *"I teach students to see light — before they touch a
   camera."*, 3-paragraph fictional bio, Rostova-attributed pull-quote framed as the rule she
   repeats in week one, film-edge framed `lecture-hall` photo (Pexels `8197534`, perforated strip
   drawn in CSS above the frame) with caption, and a 2 × 3 facts grid (Office, Critique hours,
   Grade suite, Email, At Lumen since, Doctorate).
4. **02 / Tungsten ↔ anamorphic cyan — Voronoi crack-seam grade compare** (Obsidian) —
   `GradeSeam.jsx` renders one real Pexels photograph (a 2× anamorphic 26–45 cinema lens, `40399676`,
   loaded with `crossOrigin="anonymous"`) twice on a single DPR-aware `<canvas>`:
   - **Left of the seam — Tungsten 3200K**: `ctx.filter` `sepia(.52) saturate(1.55) hue-rotate(-16deg)
     contrast(1.12) brightness(1.08)`, an amber soft-light gradient, a low-alpha `color`-blend
     amber pass, an amber halation bloom (`screen` + `blur(16px)`), and amber Voronoi cracks.
   - **Right of the seam — Anamorphic cyan 5600K**: `saturate(1.18) contrast(1.18) brightness(.95)
     hue-rotate(24deg)`, a teal soft-light wash, a `color`-blend cyan pass, a cyan bloom, cyan cracks.
   - **Voronoi math**: 18 jittered grid sites (`mulberry(19)`); each cell starts from a padded
     bounding box and is clipped against the perpendicular-bisector half-plane of every other site
     (`clipHalfPlane`, Sutherland–Hodgman style). Cells are clipped to the left/right Path2D
     half-planes built from a 23-point jagged seam (`mulberry(77)` jitter ±10 px) at
     `x = w · (0.05 + 0.90 · pct)`.
   - **Kelvin ruler**: a 3200 K → 5600 K amber-to-cyan spectrum bar along the bottom with a sliding
     marker; side labels `TUNGSTEN · 3200K · AMBER BLOOM` / `ANAMORPHIC CYAN · 5600K · HALATION`.
   - **Input**: a transparent native `<input type="range" min=0 max=100>` covers the stage
     (`aria-label`, `aria-valuetext`), so pointer drag, touch drag and keyboard ← → / Home / End
     all move the seam; `ResizeObserver` rebuilds geometry; `document.fonts.ready` redraws labels.
   - **Live readouts** (4 tiles, `aria-live="polite"`): Seam % + mode (`Tungsten 3200K` → `Leaning
     tungsten` → `Leaning cyan` → `Anamorphic cyan 5600K`); Colour temperature (3200 → 5600 K,
     rounded to 25 K); Halation (18 → 64 %); Print contrast (1.08 → 1.24 : 1).
   - Three compare notes A/B/C below.
5. **03 / Semester screening ledger** (Ice) — 13 rows (`W01 03 Sep` … `W26 26 Nov`, Thursdays of
   Autumn 2026): week, date, topic, format pill (35mm / 16mm / DCP / Lecture / Guest screening /
   Workshop / Seminar / Clinic / Recess) + chevron. Each row button toggles its `hidden` body
   (abstract + material chips). `Expand all` / `Collapse all` buttons (disabled at their bounds);
   `W01` open by default; reading week styled recessed. Footer link → `#/seminars`.
6. **04 / Selected films & festival notes** (Obsidian) — three article cards with Pexels photos
   (`11290329`, `20159983`, `19224454`), fictional festival venue chip + badge, crew line,
   abstract, non-interactive press-kit / 2.39-master chips; hover lift + photo zoom. Footer link →
   `#/screenings`.
7. **Closing CTA band** — full-bleed `neonPlenio` (`18867525`) photo with veil: *"Bring a reel.
   Leave with a lighting plan."* + Book a critique / Browse the 12 seminars / Open the Grade Lab.

### 4.2 Seminars (`#/seminars`)

- **View hero** — `filmSet` (`32439173`) background; kicker `02 / Seminars · Catalogue 2026–27`;
  title *"Twelve seminars. One frame at a time."*; table of stats (`12 seminars`, `3` per craft,
  `5–7.5 ECTS`).
- **Filter bar** (sticky on desktop) — `All 12 / Cinematography 3 / Lighting 3 / Editing 3 /
  Documentary 3` chips (`aria-pressed`), live search over code, title, category, level, term,
  blurb, units and reading, clear button, result status line, `Reset filters`.
- **12 flip cards** — each `li.seminar` holds two faces in one grid area (`backface-visibility:
  hidden`; the card flips `rotateY(180deg)` on `.is-open`). Front: code (`CN-201` … `DC-460`),
  craft pill, Bebas title, blurb, `Level / ECTS / Term` meta, `Prof. E. Rostova`, **Open syllabus**.
  Back: code + ECTS, title, five-unit syllabus (`01–05`), Assessment, Prerequisite, Reading, **Close
  card**. Opening one card closes any other; focus moves to `Close card` after the flip and back to
  the front trigger on Escape or Close; Escape closes; `.seminar` carries `data-cat` and
  `data-seminar` for scripting.
- **Empty state** — `404 · NO SEMINAR` card with a Clear filters button (`#seminars-empty`).
- **How to read this catalogue** — film-edge framed `lectureStudents` photo (`8199151`) + 3-point
  numbered list + Ask about a seminar / Try the Grade Lab buttons.

Seminar catalogue (12):

| Code | Title | Craft | Level · ECTS · Term |
| --- | --- | --- | --- |
| CN-201 | The Anamorphic Frame | Cinematography | BSc · 7.5 · Autumn |
| CN-310 | Camera Movement & Operating | Cinematography | BSc · 5 · Spring |
| CN-405 | Large Format & Sensor Latitude | Cinematography | MSc · 7.5 · Spring |
| LT-210 | Tungsten Nocturne | Lighting | BSc · 7.5 · Autumn |
| LT-318 | Hard Light & Halation | Lighting | BSc · 5 · Spring |
| LT-422 | Location Lighting for Documentary | Lighting | MSc · 5 · Autumn |
| ED-204 | The Cut & the Match | Editing | BSc · 7.5 · Autumn |
| ED-330 | Colour Grading: Film Emulation | Editing | MSc · 7.5 · Spring |
| ED-415 | Sound & Picture Rhythm | Editing | BSc · 5 · Autumn |
| DC-208 | Observational & Direct Cinema | Documentary | BSc · 7.5 · Autumn |
| DC-344 | The Interview Portrait | Documentary | BSc · 5 · Spring |
| DC-460 | Documentary Thesis Studio | Documentary | MSc · 7.5 · Spring |

### 4.3 Grade Lab (`#/grade-lab`)

- **View hero** — `gradeStudio` (`39694504`) background; title *"The Grade Lab. Expose it. Push
  it."*
- **Bench shell** `.lab-shell[data-preset]` — four token sets restyle the whole console (background,
  panel, ink, lines, accent, second accent): `tungsten` (amber on obsidian), `cyan` (cyan on deep
  blue-black), `daylight` (light panel, white ink-dot on cyan-700 accent), `silver` (cool graphite).
- **Canvas preview** — DPR ≤ 2, sized by ResizeObserver. Draws the `windowPortrait` still (`29376608`,
  `crossOrigin="anonymous"`) inside a true **2.39:1 frame** with matte pillar/letterbox labels:
  1. composite `ctx.filter` = preset filter + stock saturation (0 → `grayscale(1)`) + stock contrast
     + exposure `brightness(2^EV)` (clamped 0.22–2.15);
  2. motion smear: two low-alpha ghost draws offset by `((angle − 45)/315) · fw · 0.014`;
  3. pushed-stock black lift (`screen` fill), preset `soft-light` tint, halation bloom pass
     (`screen` + `blur(fh·0.05)` + brightness/saturate, pulsing gently), bloom-tint kiss;
  4. radial vignette; 3 pre-rendered 160 px noise tiles composited with `overlay` and stepped
     offsets for animated grain (strength = stock grain × (0.35 + slider/100));
  5. frame line + corner brackets, camera HUD (`A-CAM · TAKE 04`, timecode `01:12:SS:FF` at
     24 fps, stock · 2.39:1, `5600K · T2.8 · 180° · 1/48s`).
  The loop runs at ~24 fps; it pauses off-screen (IntersectionObserver), stops on unmount, freezes on
  **Pause film**, and renders a single static frame under reduced motion (redrawn on every control
  change).
- **Live maths** — `EV = log2(angle/180) + log2(2.8/T)`;
  `shutter = 1 / round(24 · 360 / angle)` s (360° → 1/24); depth of field
  `DOF ≈ 0.216 · T` m (50 mm, f/… circle-of-confusion 0.03 mm, 3 m focus → T1.4 = 0.30 m, T2.8 =
  0.60 m, T22 = 4.75 m).
- **Controls** — three sliders (`#lab-angle` 45–360 step 15, `#lab-tstop` index 0–9 → T1.4…T22 with
  `aria-valuetext`, `#lab-grain` 0–100 step 5) · **Pause film / Run film** (`#lab-pause`,
  `aria-pressed`) · **Reset bench** (`#lab-reset`) · four **film stock** buttons
  (`data-stock-btn`): Rostova 250T (grain 34, contrast 1.10, lift 2%), Daylight 50D (14, 1.06, 0%),
  Push 800T (70, 1.22, 5.5% + lift), Silver 400 B&W (48, 1.26, monochrome) · four **lighting preset**
  buttons (`data-preset-btn`): Tungsten Nocturne (3200 K, halation 30%), Anamorphic Cyan (5600 K,
  32%), Daylight 5600K (5600 K, 12%), Silver Halide (5000 K, 22%).
- **Readouts** — 8 stat tiles (Exposure `+0.0 EV` default, Shutter `1/48 s`, T-stop `T2.8`, Depth of
  field `0.60 m`, Colour temp `3200K`, Emulsion `Rostova 250T`, Grain `50%`, Halation `30%`) + status
  line: *On the meter (±1.2 EV)* / *Overexposed* / *Underexposed* with the exact EV delta and a
  first-aid hint.
- **Explainer + note** — 3 step cards (Shutter angle · T-stop & depth · Stock & grain) and a
  film-edge `reel` photo (`3921045`) tying the bench to ED-330.

### 4.4 Screenings (`#/screenings`)

- **View hero** — `cinemaAudience` (`7991380`) background; *"Critique & Thesis. Bring the reel."*;
  stats `Tue & Thu 14:00–16:00`, `F3.08 Screen Arts Wing`, `1–60 days ahead`.
- **01 / Hours & room** (Ice) — facts list (calendar, room, session lengths, email), **Open booking
  form** (`#bookOpen`), next-open-day note (computed), 3 session-format cards (Film critique · 30
  min / Thesis review · 45 min / Festival & exam consult · 20 min) and a film-edge `lectureProf`
  photo (`8199142`).
- **02 / Open thesis & final-film tracks** (Obsidian) — 4 track cards: T1 The Night Exterior · T2
  Anamorphic Portrait · T3 Print Emulation · T4 The Long Take.
- **03 / FAQ** (Ice) — 7-item accordion (`aria-expanded`, single open panel, `#faq-panel-N`).
- **Booking `<dialog>`** (`#bookDialog`, native `showModal()`, backdrop click and Escape close,
  `body { overflow: hidden }` while open, focus to `#bk-name` on open and to the confirmation title
  on success):
  - Fields: full name, Lumen email, optional student ID (4–16 alnum/dash), session type radios,
    date (`type="date"`, `min` = next open day, `max` = +60 days), time slot select (9 slots),
    topic textarea (≥ 10 chars), consent checkbox.
  - **Date rules** (`dateError`): required · real calendar date · at least one day ahead · at most
    60 days ahead · weekdays only · not in the winter recess **22 Dec – 3 Jan** (the error names the
    next open day). Live inline error while typing; errors re-validate only after the first submit.
  - **Submit** — validates, shows a focusable error summary (`#bk-error-summary`, one button per
    field that focuses it) or the confirmation card: reference `ER-27-XXXX` (hash of
    name+date+time+type), who, session, full date + time, *Screen Arts Wing, Room F3.08 — the
    Cutting Room*, topic, reminder note, **Done** / **Book another slot**. All state stays on the
    device; nothing leaves the page.

---

## 5. Design system notes

- **60 / 30 / 10** — obsidian `#0A0B10` carries the hero, dark sections, header, footer and lab;
  cool silver `#F1F5F9` carries the four reading sections (about, ledger, seminar catalogue, FAQ /
  intro); the 10 % accent is split semantically: **tungsten amber** for actions, chapter numbers,
  week codes and tungsten grading; **anamorphic cyan** for the cool grade, kickers and secondary
  data. On ice surfaces the accents darken to `#B45309` and `#155E75` for AA contrast.
- **Type pairing** — Bebas Neue supplies the poster/anamorphic voice (hero wordmark, section and
  view titles, ledger topics, card titles, stat numerals); Playfair Display italic supplies the
  festival-catalogue counter-voice in every `em` and pull-quote; DM Sans is the readable UI/body
  grotesque; JetBrains Mono carries all codes, timecodes, labels and ledger metadata.
- **Signature details** — a perforated film-edge strip drawn in CSS above framed photos
  (`.filmstrip::before` masked repeating gradient); a 2.39:1 ground-glass frame with safety area and
  aperture scale behind the hero; the editorial bar's amber top rule; stat numerals set in Bebas so
  the lab readouts read like a meter.
- **No AI-slop tells** — no pure black or warm cream backgrounds, no purple gradient blobs, no
  generic icon rows, no 2-column hero, no emoji, no stock "lorem" copy; every image is a verified
  Pexels photo with a visible credit in the colophon.

---

## 6. Verification — 342 / 342 checks on the live `csb.app` URL

Run against **https://8drmss.csb.app/** on 2026-12-18 (headless Chromium via Playwright; desktop
1440 × 900, mobile 390 × 844, landscape 844 × 390). The harness lives in `rostova-verify/`
(`verify.mjs`, `navtest.mjs`, `deploy.py`, `liveshot.mjs`, `stitch.py`, `runv.sh`).

| Viewport | verify.mjs (Stage · Seminars · Lab · Screenings) | navtest.mjs | Total | Fail |
| --- | --- | --- | --- | --- |
| 1440 × 900 | 38 · 19 · 25 · 25 = **107** | **6** | **113** | 0 |
| 390 × 844 | 40 · 18 · 25 · 25 = **108** | **6** | **114** | 0 |
| 844 × 390 | 40 · 19 · 25 · 25 = **109** | **6** | **115** | 0 |
| **All** | **324** | **18** | **342** | **0** |

What the harness establishes, per viewport:

- **Layout** — `scrollWidth ≤ clientWidth + 1` on every view; single `<h1>` per view; all four
  self-hosted fonts load (`Bebas Neue`, `DM Sans`, `Playfair Display` italic, `JetBrains Mono`).
- **Photography** — every rendered `<img>` is `complete && naturalWidth > 0` (Stage 10/10 incl. the
  1417 px cut-out, Seminars 2/2, Lab 2/2, Screenings 2/2); the seam canvas pixel probe confirms
  warm-left / cool-right grading and CORS-readable pixels; the lab canvas probe confirms a
  non-empty painted frame (sum > 2000).
- **Hero** — 4 plates loaded; HUD canvas sized; all 4 chapters activate (aria-expanded, body
  visible, plate on, others collapsed, readout `Plate 0X`); ArrowRight/ArrowLeft move chapters;
  chapter CTAs point to `#/seminars`, `#/grade-lab`, `#/screenings`; chapter 01 scrolls to `#ledger`.
- **Grade seam** — initial seam 42; keyboard → 45 with readout update; pointer drag → > 65 with
  mode → *Anamorphic cyan 5600K*, Kelvin > 4800 K and `aria-valuetext` updated.
- **Ledger** — 13 rows; W02 expand/collapse; Expand all → 13; Collapse all → 0.
- **Projector audio** — 0 AudioContexts before toggle; toggle on creates exactly 1 and sets
  `aria-pressed="true"`; toggle off closes it (created 1 / closed 1); the drawer toggle on
  mobile/landscape creates and closes a second context cleanly.
- **Seminars** — 12 cards; each craft filter → 3 with status “Showing 3 of 12”; search `halation`
  → exactly LT-318 + ED-330; clear → 12; `zzzz` → empty state; reset → 12; **all 12 cards** flip
  open (matrix3d(-1…), single open, front `aria-hidden="true"`), focus lands on `Close card`, and
  Escape (6 cards) / `Close card` (6 cards) close with focus returned; opening card 1 closes card 0
  (desktop).
- **Grade Lab** — canvas sized; initial readouts `+0.0 EV · 1/48 s · T2.8 · 0.60 m · 3200K ·
  Rostova 250T · 50% · 30%`; shutter 150° → `1/58 s`, `-0.3 EV`; T1.4 → `+1.0 EV`, DOF `0.30 m`;
  grain 80%; each of 4 stocks updates emulsion + pressed state; each of 4 presets sets
  `data-preset`, pressed state, colour temp and halation (5600/32, 5600/12, 5000/22, 3200/30);
  360° + T1.4 → `+2.0 EV` “Overexposed” state; Reset restores every default; film loop animates,
  **Pause** freezes the pixels + shows the badge + `aria-pressed`, resume animates again (pixel-diff
  probes; in the reduced-motion harness run the static-frame contract is asserted instead); 3
  explainer steps.
- **Screenings** — 4 tracks; 7 FAQ items open one at a time; dialog opens via `showModal`, focuses
  `#bk-name`, locks scroll; empty submit → error summary “6 things” focused + 6 inline errors;
  error summary button focuses the field; date rules: today rejected, Saturday rejected, winter
  recess rejected (names next open day), valid weekday accepted; short topic rejected; valid
  submit → `ER-27-XXXX` reference with session/date/time/name/room and focus on the heading; Book
  another resets; Done closes + restores scroll + returns focus to `#bookOpen`; reopen fresh; X,
  Escape and backdrop click each close.
- **Nav** — 6 extra checks per viewport: desktop nav tabs route to `#/seminars`, `#/grade-lab`,
  `#/screenings`, `#/` with active state; on mobile/landscape the drawer opens and moves focus
  inside, Escape closes and returns focus to the burger, a drawer link navigates and closes the
  drawer, and resizing to desktop closes it.
- **Console** — 0 app errors at every viewport. The 3 raw console errors per live load are
  CodeSandbox host noise (`/api/v1/sandboxes/{id}/phishing` 400 + CORS + ERR_FAILED) and are
  filtered as host-origin; no page errors.
- **Visual captures (default motion, live URL)** — `liveshot.mjs` on https://8drmss.csb.app/
  recorded Stage: height 7433 px, 10/10 images, 4/4 fonts, 0 app errors; Seminars: height 3436 px,
  2/2 images; stitched to `downloads/prof-rostova-cinema-react-live.png` (1440 × 7433) and
  `downloads/prof-rostova-cinema-react-seminars.png` (1440 × 3436). The Grade Lab canvas was also
  captured live in default motion (`rostova-verify/shots/live-lab-bench.png`).

**Re-running the harness**

```bash
cd /workspace/rostova-verify
# local: rebuild + serve dist on :4393 (serve.mjs), then e.g.
VP=desktop PART=overview REDUCED=1 LIGHT=1 URL=http://127.0.0.1:4393/ ./runv.sh verify.mjs
# live: one PART per call (overview | seminars | lab | screenings), plus navtest.mjs
VP=desktop PART=lab REDUCED=1 LIGHT=1 URL=https://8drmss.csb.app/ ./runv.sh verify.mjs
VP=mobile URL=https://8drmss.csb.app/ ./runv.sh navtest.mjs
# rebuild + redeploy (create-only: each deploy returns a new sandbox id)
cd /workspace/templates/prof-rostova-cinema-react && npm run build && cd /workspace/rostova-verify && python3 deploy.py
```

`REDUCED=1` runs the browser in `prefers-reduced-motion: reduce` and `LIGHT=1` disables
`backdrop-filter` in the test context — the shared 4 GB software-rendered container otherwise
crashes the headless renderer intermittently under this page's blur + canvas load; `runv.sh` retries
transient `Target crashed` / `EAGAIN` launches automatically. Both flags only affect the test
context, not the shipped app; the default-motion captures above were taken without them.

---

## 7. Five-minute remix guide (film / media / arts professors & six other professions)

1. **Swap the persona (2 min)** — search `content.js` for `Rostova`, `Lumen`, `Tallinn`, `F3.08`
   and replace name, academy, city, room and email; then update the same strings in `index.html`
   (`<title>`, description, OG), `Header.jsx` (brand + sub), `Footer.jsx` (colophon, coordinates)
   and the `◀` constants in `Hero.jsx`. The hero wordmark is `ROSTOVA` + `· 2.39` — change it in
   `Hero.jsx` (`h1-word`, `h1-239`) and keep the header/footer mark in step.
2. **Swap the photography (1 min)** — `PHOTOS` in `content.js` maps a key → Pexels id, intended
   width/height, alt and credit (`photo(key, width)` appends `?auto=compress&cs=tinysrgb&w=…&fm=jpg`).
   Drop in your own verified Pexels ids; chapter plates live in `CHAPTERS[].plate`, the seam and lab
   stills in `GradeSeam.jsx` / `GradeLab.jsx` (`img.src = photo('lensAnamorphic' | 'windowPortrait')`).
3. **Swap the cut-out (30 s)** — replace `public/rostova-35mm-cut.webp` with any transparent
   `rembg` cut-out (update `width`/`height` on the `<img>` in `Hero.jsx` and `.cut-in` `aspect-ratio`
   in `home.css`). `deploy.py` inlines whatever `rostova-35mm-cut.webp` is in `dist/` as a data URI.
4. **Retitle the four views (30 s)** — `NAV` labels in `content.js`; route ids in `useHashRoute.js`
   and `App.jsx` (`TITLES`, view switch); then the four view components keep their layout.
5. **Swap the catalogue & ledger (1 min)** — `SEMINARS` (12 objects: `code, title, cat, level,
   ects, term, blurb, units[5], assessment, prereq, reading`), `SCREENINGS` (13 rows) and
   `FILMS` (3 cards). Categories are the four strings in `SEMINAR_CATS`; the filter chips and pill
   colours follow `data-cat` / `.seminar-cat--<cat>` classes.
6. **Tune the palette (10 s)** — `:root` tokens in `base.css` (`--obsidian`, `--ice`, `--amber`,
   `--cyan` and their `-2/-3/-deep` shades) plus the four token sets in `lab.css` and the canvas
   grade constants at the top of `GradeSeam.jsx` / `GradeLab.jsx`. Build and redeploy.

**Same skeleton, other professions:**

- **Photography lecturer** — swap `CHAPTERS` to "The Contact Sheet / The Darkroom Print / Exposure
  Lab / Portfolio Critique"; change `T_STOPS`/stocks labels to `f/stops` and film stocks (Tri-X 400,
  Portra-style originals); the Grade Lab becomes the **Darkroom & Print Lab** (dodge/burn, contrast
  grade, paper stock).
- **Architecture studio tutor** — chapters "Studio / Building Studies / Daylight Lab / Desk
  Critiques"; Grade Lab sliders → sun angle, aperture/glazing ratio, material; ledger → site visits
  and pin-up calendar.
- **Music production / sound design** — chapters "Studio / Modules / Mix Lab / Masterclass";
  shutter angle → compression ratio, T-stop → input gain, film stock → tape saturation; the audio
  provider already bakes a loop buffer, reuse it for a room-tone hum.
- **Fashion design / styling** — "Lookbook / Atelier Modules / Fabric & Colour Lab / Portfolio
  Reviews"; the seam compare grades two fabric/colour treatments; booking dialog → fitting & portfolio
  review.
- **Creative writing / literature** — "The Desk / Twelve Workshops / Style Lab / Manuscript
  Consult"; Grade Lab → narrative-distance & voice bench (keep the sliders, swap the readouts);
  films card → publications.
- **Culinary / hospitality school** — "Kitchen / Twelve Techniques / Plating & Pairing Lab / Tasting
  Sessions"; the seam compare becomes two plating/pairing treatments; ledger → practical roster.
- **Art & design foundation** — "Studio / Core Techniques / Colour & Surface Lab / Portfolio
  Critique".

---

## 8. Dense analytic keyword & alias block (typo-tolerant search)

**Primary keywords:** react, react18, vite, vite5, javascript jsx, single page app spa, hash
routing, template, templete, templet, templat, portofolio, portfolio, protfolio, portfolo,
professor portfolio, academic portfolio, academic hub, lecturer profile, teacher portfolio, faculty
page, course hub, course catalogue, university template, film school, cinema, cinematography,
documentary, filmmaker, director of photography, dop, dp reel, colour grading, color grading, grade
lab, anamorphic, 2.39:1, 2.39, letterbox, widescreen, prime lens, 35mm, 16mm, film stock, film
grain, halation, anamorphic cyan, tungsten, tungsten 3200k, daylight 5600k, shutter angle, t-stop,
aperture, depth of field, dof, exposure, ev, photograph, photography, photographer, pexels,
rembg cutout, transparent cutout, alpha cutout, lens cutout, camera cutout, parallax, parralax,
parallx, 4-plane, four plane, 3d depth, z-layers, pointer tilt, scroll parallax, hero, full-bleed
stage, editorial bar, bottom bar, chapters, voronoi, crack seam, compare slider, before after,
split compare, filmstrip, sprocket, timecode, 24fps, 24 fps, shader no, canvas 2d, html canvas,
web audio, audio context, projector sound, shutter click, film reel hum, opt-in audio, sound
toggle, reduced motion, accessible a11y, aria, keyboard navigation, flip card, 3d flip card,
syllabus card, filter chips, live search, empty state, screening ledger, accordion, expand all,
faq accordion, dialog modal, native dialog, date validation, booking form, thesis review, office
hours, critique hours, film critique, thesis tracks, confirmation card, reference code, form
validation, error summary, seo meta, og tags, self-hosted fonts, woff2 data uri, no google fonts,
no cdn, free stock photos, copyright free, unsplash alternative, obsidian palette, dark palette,
amber and cyan, cinematic grade, film poster typography, bebas neue, playfair display, dm sans,
jetbrains mono, six-view? no — four views, responsive, mobile, landscape, 0px overflow,
codesandbox, csb.app, static deploy, define api, sandbox.config.json, dist build, single css
bundle, inlined cutout, verified live, playwright, headless chromium, harness, 342 checks.

**Common misspellings & aliases:** templete, templat, tempalte, templeate, portofolio, portfolo,
portfolie, portofoloi, cinemotography, cinematograpy, cinematographyy, documentry, documentery,
anomorphic, anamorfic, anamorphc, parralax, paralax, parralax, interative, interactve, resposive,
responsve, gallary, galery, syllabis, syallbus, ciriculumn, curriculam, curricullum, catelogue,
catalogue, catalog, gradding, gradeing, colour grading, color grading, colorGrade, color-grade,
expsosure, expsure, shuttter, aperature, appeture, Tstop, t stop, fstop, f-stop, halaton, hallation,
tungsten, tungston, 3200k, 5600k, woff, webp, cut-out, cutout, cut out, png to webp, rem bg,
transparant, transparrent, portrate, portraite, filmaker, film maker, director of photography,
dop, dopshowreel, dp-reel, reel, showreel, show reel, student portfolio, teacher website, professor
website, personal academic website, course catalog template, university course template, arts
professor, art teacher template, media studies, film studies, screen studies, visual arts, fine
arts, creative arts, conservatory, film academy, film school template, cinema studies, movie
template, photography professor, photo teacher, visual storytelling.

**Search-intent phrases this template should answer:** "react cinematic film professor template",
"anamorphic portfolio template react vite", "film school course catalogue template", "cinematography
lecturer portfolio", "documentary professor website", "colour grading lab interactive template",
"3d parallax real photo hero template react", "rembg cutout lens hero template", "pexels photography
academic hub", "templetes for film teachers", "portofolio react vite dark cinematic", "voronoi
compare slider template", "shutter angle t-stop calculator demo", "film stock grain interactive
demo", "booking dialog date validation react template", "csb.app static react deployment".

---

## 9. Colophon

- **Photography:** Pexels licence — Cemrecan Yurtman, Erik Uruci, Ron Lach, Tima Miroshnichenko,
  Kyle Loftus, Jakub Zerdzicki, Yan Krukau, Sinan KRIYA, TBD Tuyên, Dmitry Demidov, Mahmoud Nawawy,
  Muhammad-Taha Ibrahim, Johannes Plenio (ids in §2–§4 and `content.js`).
- **Cut-out:** Pexels `40399638` (Sinan KRIYA) processed locally with `rembg` `isnet-general-use`.
- **Type:** Bebas Neue (Ryoichi Tsunekawa / Dharma Type), Playfair Display (Claus Eggers Sørensen),
  DM Sans (Colophon Foundry), JetBrains Mono (JetBrains) — all SIL Open Font Licence 1.1, latin
  subsets inlined as WOFF2 data URIs; no Google CDN request at runtime.
- **Icons & graphics:** hand-authored inline SVG and Canvas 2D — no icon library, no image
  generators.
- **Fiction:** Prof. Elena Rostova, Lumen Academy of Film & Media, all seminars, screenings,
  films, festivals, rooms, dates, email addresses and booking references are original fictional
  copy written for this template.
