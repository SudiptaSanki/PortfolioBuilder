# Arjun Verma — Matte Black Portrait Editorial · Podcast Host & Documentary Producer

**Archetype:** Creator / Podcast Host Portfolio — *premium editorial single-portrait template* (usable portfolio type: **creator / media host / documentary producer**; not a generic agency or photo-grid page)
**Owner in the demo:** Arjun Verma, host and producer of *The Long Listen*, Bandra, Mumbai (fictional identity)
**Stack:** React 18.3 · Vite 5.4 · plain CSS (4 stylesheets, one bundle) · inline SVG · Web Audio API · zero runtime dependencies beyond React
**Size:** 4 deployed files — `index.html` (1.7 kB), 1 JS bundle (316.8 kB / 157.9 kB gzip), 1 CSS bundle (230.5 kB / 155.6 kB gzip, most of it inlined WOFF2 type) · **zero external requests at runtime**
**Live build:** https://93kvvm.csb.app/
**Editor:** https://codesandbox.io/s/93kvvm
**Source:** `templates/arjun-verma-podcast-react/`
**Build work folder:** `arjun-verma-work/` (asset bake scripts) · `arjun-verma-verify/` (Playwright harness, deploy script, verification JSON, screenshots)

---

## 1. What this is

A single-portrait editorial portfolio for a podcast host and documentary producer who wants to be booked, listened to and pitched. The page is modelled on one visual signature — the matte-black on-camera frame — and follows a hard restraint rule:

- **Above the fold there are exactly six things:** the wordmark top-left, a quiet `INDEX` link top-right, a crisply outlined human cutout, a headline in flowing script + tight bold italic caps tucked behind the portrait's shoulder, three hairline tracking threads with coordinate dots, and one `SCROLL` cue. No pill clusters, no floating control boxes, no fake KPI strip, no paragraph over the hero.
- **Everything else waits below the fold or inside click-to-open sheets:** the Episode Index (6 episodes), Notable Guests (6), Show Format specs (8 rows), and a validated `<dialog>` Guest / Sponsorship Inquiry form with an inline receipt.
- Clicking any episode row or guest opens a right-hand sheet with the episode note, chapters, transcript excerpt and a **playable Web Audio preview tone** (a 20-second synthesised pad — no audio files shipped).
- The `INDEX` link opens a left-hand drawer that jumps to any section or the three latest episodes.

Everything a new owner edits lives in **`src/data/content.js`** (show name, 6 episodes with notes / chapters / transcripts, 6 guests, 8 format specs, 3 inquiry types, 4 index links).

---

## 2. Design language

### Palette (exact reference homage — matte obsidian + crimson hairline)

| Token | Value | Use |
|---|---|---|
| Obsidian | `#060607` | Page background, hero, footer, sheet backdrop base |
| Panel | `#0B0B0D` | Sheets, form footer, lifted blocks |
| Panel lift | `#121214` | Unused reserve for future cards |
| White | `#FFFFFF` | Display caps, script, wordmark, sticker contour, primary buttons |
| Bone | `#D9D9DD` | Body copy, list titles |
| Mute | `#8C8D94` | Secondary copy, metadata |
| Faint | `#5D5E66` | Micro labels, captions, placeholders |
| Hairline | `rgba(255,255,255,.13)` / `.07` | Table rules, dialog borders, dividers |
| **Crimson** | `#DC2626` | Hairline tracking frame (1px, 50% alpha), section numbers, hover sweeps, play state, error borders, focus emphasis |
| **Dot green** | `#9BE8A8` | The tiny coordinate dots on the tracking threads (3 of 6) |

Colour story: 60% obsidian field · 30% white/bone typography + graded portrait · 10% crimson (frame, active states, play state, tiny accent dot). Cool desaturated portrait against warm-black, one saturated accent — nothing else.

### Typography (all self-hosted WOFF2 as data URIs in `src/styles/fonts.css`; zero Google Fonts / CDN requests)

| Face | Weight / style | Bytes | Role |
|---|---|---|---|
| **Great Vibes** | 400 | 42.8 kB | Flowing white calligraphy — hero *"You"*, section script accents (*Conversations, Guests, Format, Write in*), index drawer |
| **Archivo** | variable 400–700 | 34.9 kB | Body copy, guest names, notes, form fields |
| **Archivo Italic** | variable 700–900 italic | 39.2 kB | Tight bold italic uppercase display caps (*LISTEN / CLOSELY / FIRST*, section titles, episode titles, dialog titles) |
| **IBM Plex Mono** | 400 · 500 | 14.6 + 14.9 kB | Coordinates (`x 854 y 255`), episode numbers, column heads, micro labels |

All five faces are awaited in `src/main.jsx` (`document.fonts.load`, 1.6 s cap) **before** the first React render, so the hero lands with its final metrics and nothing reflows after paint (measured CLS **0.000** on all 8 verification runs).

### Hero composition (1440 × 900 reference geometry)

- Crimson tracking frame: `inset: 92px 44px 44px 44px`, `1px solid rgba(220,38,38,.5)`, 13px brighter corner brackets.
- Cutout: `right: clamp(20px, 15vw, 250px)`, `bottom: 44px` (sits exactly on the frame baseline), `height: min(84svh, 772px)`, aspect `1108:1682`.
- Headline block: `left: clamp(30px, 9.2vw, 140px)`, `top: clamp(160px, 23vh, 232px)`, `--caps: clamp(62px, 9.6vw, 148px)`.
  - Script *"You"* = `calc(var(--caps) * 1.62)` (~224px), rotated −8°, raised `−0.82 × caps` so its flourish crosses the frame line and the `L` of LISTEN.
  - Caps: `LISTEN` 1.0em · `CLOSELY` 0.82em indented 0.38em · `FIRST` 1.5em. The block sits at `z-index: 1`, the portrait at `z-index: 2`, so the right side of the `T` in FIRST disappears behind the shoulder contour — the tuck is a real occlusion, not a painted shadow.
- Threads at `z-index: 3` (above the cutout): see §4.

### Anti-formula statement

No background photograph, no split-screen text/image hero, no six-plate photo grid, no card grid, no 3D scene, no fake telemetry dashboard. One portrait, one headline, one hairline frame. Variety comes from the hero architecture itself: **typography-on-human** — the subject is the layout, the type is tucked into the negative space of his silhouette.

---

## 3. The cutout — source, licence, method, audit

**Source photo:** Pexels photo **18166943** — *"Portrait of Man Standing with Arms Crossed"* by **the Amritdev** (Pexels License, free to use, attribution not required).
`https://www.pexels.com/photo/portrait-of-man-standing-with-arms-crossed-18166943/`
Direct asset used for the bake: `https://images.pexels.com/photos/18166943/pexels-photo-18166943.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg` — verified **HTTP 200**, 186,634 bytes, 1600 × 2400 px (Pexels original 2516 × 3774). A different photographer's subject from the reference video; nothing from the video was copied. Chosen over the superseded 7959377 cutout (whose right sleeve carried a rembg notch); this waist-up pose keeps both shoulders, both crossed arms and both hands inside the frame, so the silhouette is one unbroken stroke.

**Bake pipeline** (`arjun-verma-work/bake_cutout.py`, reproducible):

1. **Matte** — `rembg` 2.0.92, model `u2net_human_seg`, `post_process_mask=True` → RGBA.
2. **Crop** — x 202→1352, y 230→1991 (upper body, waist-up; hair to sweater hem, 1150 × 1761).
3. **Cool desaturated portrait grade** — saturation × 0.56 toward Rec.709 luma; contrast × 1.10 around mid-grey; shadows tinted cool (R − 0.030·shadow − 0.012, G + 0.004·shadow, B + 0.040·shadow + 0.010); highlights stay neutral.
4. **Resize** to 1080 px wide (LANCZOS) → 1080 × 1654; alpha levels remapped `(a − 0.10) / 0.78` so faint matte fringe drops to zero.
5. **White sticker contour** — binary silhouette (`alpha > 0.5`) dilated with an elliptical kernel of radius **6 px at 1080 w** (11×11 ellipse via OpenCV), softened with a 0.6 px Gaussian, placed *behind* the cutout (`over` composite). At the 1440 × 900 render width (498 px) that is **≈ 2.8 px**; on a 390 px phone (≈ 311 px) it reads as ≈ 1.8 px.
6. **Bottom crop line** — the outline is cleared in the last 4 body rows and the 14 px pad so the straight crop resting on the crimson baseline carries no white line and no soft fringe.
7. **Export** — 14 px transparent pad → **1108 × 1682** RGBA; `arjun-cutout.png` (1,242 kB, reference) and `arjun-cutout.webp` (99 kB, q86, shipped) → base64 into `src/assets/cutout-data.js` (129.8 kB) so the static deploy stays pure text.

**Edge audit (measured on the shipped PNG / decoded WebP in Chromium):**

| Metric | Value |
|---|---|
| Canvas | 1108 × 1682 (1,863,656 px) |
| Fully transparent | 52.9% (corners alpha = 0) |
| Fully opaque subject | 46.6% |
| Opaque white contour pixels (r,g,b > 235, a > 200) | 29,802 |
| Semi-transparent pixels (40 < a < 200) | 4,031 — **all** are the white contour's own anti-aliasing (r,g,b > 235) |
| Semi-transparent non-white "grey halo" pixels | **0** |
| Rendered in live page | `img.complete === true`, `naturalWidth 1108`, `naturalHeight 1682`; decoded WebP audit: 29,691 white-contour px, 0 grey-halo px |

---

## 4. Signature interactions

### 4.1 Hairline tracking threads (`src/components/TrackingThreads.jsx`)

Three anchors are pinned to the silhouette as fractions of the live `<img>` rect (measured from the alpha mask):

| Anchor | Relative position | Where it sits on the body |
|---|---|---|
| A | `(0.258, 0.205)` | left temple / hair contour |
| B | `(0.100, 0.640)` | left sleeve edge |
| C | `(0.915, 0.700)` | right elbow contour |

Threads drawn from those anchors every frame from `getBoundingClientRect` (no hard-coded pixels, so they stay glued on any viewport):

1. `A → top frame hairline` — vertical dashed ruler at the temple, green dot where it meets the frame.
2. `B → 26 px left → straight down → bottom frame hairline` — the elbow-jog thread with a green end dot.
3. `C → right frame hairline` — horizontal dashed thread from the forearm.
4. `A → B` — soft diagonal hugging the arm.
5. `B → C` — ghost line across the chest (`rgba(255,255,255,.16)`).

Tiny 4–5 px square dots: green `#9BE8A8` on A, C and the frame ends; white on B. Mono coordinate labels (`x 854  y 255`) are viewport coordinates and **update live** as the portrait drifts. Dashes march with a 13–21 s `stroke-dashoffset` loop (CSS), and on `prefers-reduced-motion` every animation stops and the threads render static.

### 4.2 Pointer drift

On fine pointers with motion allowed, `usePointerDrift` eases the cursor to −1…1 at 0.08 per frame and writes `--px / --py` on `.hero`; the portrait `<img>` translates `−10 / −6 px`, the headline counters `+5 / +3 px`, and because the threads measure the drifted `<img>` rect, the anchors and coordinate labels follow the portrait in real time. Pressing Tab or using a touch device leaves everything at rest.

### 4.3 Entrance choreography (transform/opacity only — CLS 0)

Frame fades/scales 1.4 s → portrait rises 26 px 1.35 s → `LISTEN` 1.05 s → `CLOSELY` → `FIRST` (staggered 120 ms, blur-to-sharp) → script settles from −14° to −8° → threads/labels fade at 0.9 s → `SCROLL` cue at 1.0 s. All disabled under reduced motion.

### 4.4 Hover-delta states (every one verified as measurably different from rest)

| Element | Rest → hover |
|---|---|
| Episode row | background gradient appears, left 2px crimson bar scales in, row padding-left +14 px, number turns crimson, title shifts +6 px and to #fff, arrow turns crimson and moves (3, −3) px |
| Guest row | crimson gradient from the right, name shifts +6 px to #fff, `Ep nn` turns crimson, bar scales up from bottom |
| Format spec row | row padding-left +10 px, faint background, `dt` label turns crimson |
| Inquiry button / Send button | outline button floods white with ink text; solid white button floods crimson with white text; arrow slides +5 px |
| Topbar wordmark / INDEX | underline sweeps in; the INDEX glyph's second line stretches to full width |

### 4.5 Episode sheet + Web Audio preview stub (`EpisodeSheet.jsx`, `lib/audio.js`)

- Native `<dialog>` drawer from the right (`min(640px, 100vw)` × 100dvh; full-width sheet ≤ 640 px). Backdrop click or `Esc` closes; `Close Esc` button in the bar; focus trapped by a Tab handler; page scroll locked via `html.is-locked`.
- Contents: player block → kicker (date · length · language) → title → guest line → note → 4 chapters → 6-line transcript excerpt → footnote.
- **Preview tone:** pressing play builds a fresh Web Audio graph — four oscillators (55 Hz, 82.41 Hz, 110 Hz triangle, 164.81 Hz) through a 360 Hz low-pass filter, a 2 s pink-ish noise buffer through a 620 Hz band-pass, and a 0.1 Hz LFO (±0.085) on the master gain (0.42). It fades in over 0.9 s, runs a real 20.000 s clock, fills the 52-bar waveform in crimson in step, then fades out and resets. Pause ramps to zero over 0.12 s and re-arms at 0:00. The AudioContext is disposed when the sheet closes.

### 4.6 INDEX drawer (`IndexSheet.jsx`)

Left-hand `<dialog>` drawer: 01 Episode Index · 02 Notable Guests · 03 Show Format · 04 Guest & Sponsorship Inquiry (script + caps), three latest episodes (open their sheet directly), footer with show / season / email. Clicking a section closes the drawer and scrolls to it (`scroll-margin-top: 20px`).

### 4.7 Guest / Sponsorship Inquiry (`Inquiry.jsx`)

- Right-hand band with the crimson hairline frame (echo of the hero) and one `Open inquiry form` button.
- Centred `<dialog>` form, crimson top edge. Fields: Name*, Email*, What is this about?* (3 styled radios with hints: Guest pitch / Sponsorship / Something else), Message* (20–600 chars with live counter), Link (optional `https://`).
- Validation is custom (`noValidate` + `aria-invalid` + `aria-describedby` + `role="alert"`): errors appear on blur, clear live while typing, and on an invalid submit the first bad field takes focus. Messages are specific (`That address looks incomplete. Example: name@studio.com`, `A little more detail helps. 7 more characters to go.`).
- Valid submit swaps the form for an inline receipt: `Received, {first name}.`, reference `AV-YY-NNNN`, a type-specific reply line, a summary table of what was entered, and an honest note that this demo sends nothing. Closing resets the form.
- All modal dialogs: native `showModal()`, `html.is-locked` scroll lock, backdrop-click close, `Esc`/`close` event sync, Tab focus trap, focus moves to the receipt heading after submit.

---

## 5. Source map

```
templates/arjun-verma-podcast-react/
├── index.html                     meta, OG, inline SVG favicon, noscript
├── package.json                   React 18.3 · Vite 5.4 · @vitejs/plugin-react 4.7
├── vite.config.js                 base './' · cssCodeSplit false · assetsInlineLimit 100 MB
├── sandbox.config.json            {"template":"static"} (for csb.app)
├── README.md
├── dist/                          built, text-only, 4 files → Define API
└── src/
    ├── main.jsx                   font preload gate → createRoot
    ├── App.jsx                    hero / sections / sheets state, drift + reveal wiring
    ├── assets/
    │   ├── arjun-cutout.png       1108×1682 reference RGBA (1,242 kB)
    │   ├── arjun-cutout.webp      shipped WebP q86 with alpha (99 kB)
    │   └── cutout-data.js         base64 data URI + CUTOUT_W/H (129.8 kB)
    ├── data/content.js            ALL copy: SHOW, EPISODES[6], GUESTS[6], FORMAT[8], INQUIRY_TYPES[3], INDEX_LINKS[4]
    ├── hooks/
    │   ├── useReducedMotion.js    matchMedia('(prefers-reduced-motion: reduce)')
    │   ├── useFinePointer.js      matchMedia('(hover: hover) and (pointer: fine)')
    │   ├── usePointerDrift.js     eased pointer ref (−1…1), no re-renders
    │   ├── useReveal.js           IntersectionObserver → .is-in
    │   └── useModalDialog.js      showModal/close sync, scroll lock, backdrop, Esc, Tab trap
    ├── lib/audio.js               PreviewTone class (Web Audio), formatClock, PREVIEW_SECONDS = 20
    ├── components/
    │   ├── TopBar.jsx             wordmark + INDEX, hairline appears after 48 px scroll
    │   ├── Hero.jsx               frame, type block, cutout, threads, SCROLL cue
    │   ├── TrackingThreads.jsx    imperative SVG threads/labels/dots from live rects
    │   ├── EpisodeIndex.jsx       01 — 6 rows
    │   ├── Guests.jsx             02 — 6 rows, each opens its episode
    │   ├── ShowFormat.jsx         03 — dl spec sheet, 2 columns (4 rows each)
    │   ├── Inquiry.jsx            04 — band + validated dialog + receipt
    │   ├── IndexSheet.jsx         INDEX drawer
    │   ├── EpisodeSheet.jsx       episode drawer + player
    │   └── Footer.jsx
    └── styles/
        ├── fonts.css              generated: 5 @font-face rules, WOFF2 data URIs (192 kB)
        ├── base.css               tokens, reset, grain, topbar, footer, reveal, skip link
        ├── hero.css               hero geometry, animations, breakpoints, reduced motion
        ├── sections.css           section heads, episode rows, guests, specs, inquiry band
        └── sheets.css             dialog drawers, player, forms, choices, receipt
```

Asset tooling outside the template: `arjun-verma-work/fetch_fonts.py`, `bake_cutout.py`, `build_assets.py`; verification harness in `arjun-verma-verify/` (`verify.mjs`, `run.sh`, `run-all.sh`, `deploy.py`, `final-shots.mjs`, `verify-*.json`, `shots/`).

---

## 6. Content model (`src/data/content.js`)

- `SHOW` — name *The Long Listen*, host, email `hello@arjunverma.fm`, season 3, city.
- `EPISODES[]` — `{ no, season, title, guest, role, duration, date, dateShort, language, note, chapters[4][time,label], transcript[][speaker,line] }`. All six people, quotes and episode notes are fictional and written for the template.
- `GUESTS[]` — `{ name, role, ep, note }`; each maps to an episode number and opens that sheet.
- `FORMAT[]` — 8 `[term, value]` rows.
- `INQUIRY_TYPES[]` — 3 radios `{ id, label, hint }`.
- `INDEX_LINKS[]` — 4 `{ id, no, label, script }` entries for the INDEX drawer.

---

## 7. Responsive behaviour

| Viewport | Behaviour |
|---|---|
| **1440 × 900** | Full editorial composition: frame 92/44/44, portrait 756 px tall on the baseline, FIRST tucked behind the shoulder, 3 thread labels, 6-column episode table, 2-column spec sheet |
| 1280 × 720 / 1024 × 768 | Same layout; `--caps` and portrait scale through `vw/vh` clamps (checked: 0 px overflow, no collisions) |
| 768 × 900 | Portrait is allowed to grow to ~750 px and the `FIRST` tuck deepens behind the hair; episode table still 6 columns until 860 px |
| **390 × 844** | Frame 68/16/14; type block at 30 px left, caps 16.6vw, script overlapping LISTEN; portrait 56svh centred with a right bias (`margin-left: -32%`); thread C label hidden; episode rows become stacked cards (no, title, guest+role, length · date); guests collapse to name + ep over role; spec sheet single column; sheets become full-width bottom sheets |
| **844 × 390** (landscape) | Short-height media query: frame 62/10/18, caps 12.4vh, type block pushed to 134 px so the script clears the 76 px topbar, portrait fills the frame height at `right: 22vw`, 0 px vertical overflow — the whole hero fits 390 px |
| ≤ 640 px sheets | Episode / index drawers drop their side border for a crimson top border; inquiry dialog goes 100vw × 100dvh; form footer stacks |
| `prefers-reduced-motion` | Every hero animation and thread march off, reveals visible immediately, drift disabled, sheet open animation removed, `scroll-behavior: auto` |

---

## 8. Accessibility & performance

- Semantic landmarks: skip link → `main` → 4 `<section aria-labelledby>` → `footer`; one `<h1>` (hero), `<h2>` per section/dialog, `<h3>` per sheet sub-block.
- `dialog` elements use native `showModal()` (inert background), `aria-labelledby`, `aria-haspopup="dialog"` on triggers, custom Tab trap, Esc + backdrop + Close button, focus moved to receipt heading after submit, scroll lock removed on close.
- All decorative SVG (`threads`, frame corners, arrows, waveform) is `aria-hidden`; portrait has descriptive `alt`; play button uses `aria-pressed` + changing `aria-label`.
- Visible `:focus-visible` outline (1.5px white, 3px offset) on every interactive element; measured contrast on obsidian `#060607`: white 20.3:1, bone 14.4:1, mute 6.1:1, error `#F87171` 7.3:1, crimson `#DC2626` 4.2:1 (used for section numbers, hover sweeps, play state and large accents only), faint `#5D5E66` 3.1:1 (non-essential captions and placeholders only).
- Performance: 4 files, 0 external requests, 0 images beyond the inlined WebP, 0 webfont requests, JS 317 kB / 158 kB gzip, CSS 230 kB / 156 kB gzip (143 kB of that is WOFF2). **CLS = 0.000** on every run (fonts loaded before first render, explicit `width/height` on the cutout, all entrance motion is transform/opacity).

---

## 9. Verification

Harness: `arjun-verma-verify/verify.mjs` (Playwright, headless Chromium, one context per profile; outputs `verify-local-*.json` and `verify-live-*.json`). Re-run with `./arjun-verma-verify/run-all.sh local` or `./arjun-verma-verify/run-all.sh live desktop,mobile,landscape,reduced https://93kvvm.csb.app`.

| Profile | Local checks | Live checks (`93kvvm.csb.app`) | Overflow | Console/page errors | CLS |
|---|---|---|---|---|---|
| desktop 1440 × 900 | **77 / 77** | **77 / 77** | 0 px | 0 | **0.000** |
| mobile 390 × 844 | **74 / 74** | **74 / 74** | 0 px | 0 | **0.000** |
| landscape 844 × 390 | **76 / 76** | **76 / 76** | 0 px | 0 | **0.000** |
| reduced-motion 1440 × 900 | **78 / 78** | **78 / 78** | 0 px | 0 | **0.000** |
| **Total** | **305 / 305** | **305 / 305** | | | |

What those 305 checks cover (per profile unless noted): `#060607` hero/body bg; 1px crimson frame; Great Vibes + Archivo italic 900 caps + IBM Plex Mono loaded with 0 Google Font requests; hero restraint (1 interactive element, 0 paragraphs; topbar only wordmark + INDEX); headline `You / Listen Closely First`; portrait decoded at 1108 × 1682; desktop: portrait baseline offset 44 px, FIRST tucks behind the shoulder; landscape: hero fits 390 px and script clears the topbar; cutout canvas audit (transparent corners, opaque coverage, 29,802 white-contour px, 0 grey-halo px); pointer drift moves the portrait and updates thread coordinates (desktop); reduced-motion: all animations `none`, reveals visible; overflow at top / 4 sections / bottom / each open dialog; all 6 episode rows, hover-delta on episode row, guest row, spec row, inquiry button and send button; episode sheet open, content (4 chapters, 6 transcript lines, 52 bars), focus trap (12 Tabs), Web Audio play → clock advances & bars fill → pause resets to 0:00, sheet scrolls, Esc closes + unlocks scroll, backdrop closes (pointer) / close button closes (touch, + width check), tab focus inside; guest row opens its episode; INDEX drawer content, recent episode opens EP 40, close button closes, section nav scrolls to Format at 20 px; inquiry empty submit → 4 errors + focus on Name, email/link validation, errors clear live, submit → receipt `Received, Priya.` + `AV-YY-NNNN` + sponsor-specific line + focus on heading, close, reopen resets; 0 console/page errors, 0 bad responses.

**Deliverable screenshots (captured live on https://93kvvm.csb.app/, 1440 × 900, CodeSandbox chrome hidden):**

- `downloads/arjun-verma-podcast-live.png` — hero with outlined portrait + tucked script/sans typography
- `downloads/arjun-verma-podcast-episodes.png` — clean Episode Index
- `downloads/arjun-verma-podcast-episode-sheet.png` — open Episode 41 sheet with the Web Audio preview

Additional local evidence: `arjun-verma-verify/shots/local-desktop-*.png`, `local-mobile-*.png`, `local-landscape-*.png`, `live-mobile-hero.png`, `mid-1024.png`, `mid-768.png`.

---

## 10. Search keywords & typo aliases

Use this block for the site's search index; every line is written so a fuzzy/typo-tolerant matcher hits it.

**Archetype & use:** podcast host portfolio, podcast website template, podcaster portfolio, creator portfolio, audio host portfolio, documentary producer portfolio, radio host portfolio, media creator personal site, interview show website, personal brand portfolio for podcasters, usable creator portfolio, job-ready personal site, episode index template, podcast episode list, guest booking page, sponsorship inquiry form, speaker / host landing page, long-form interview site, editor / journalist / producer / anchor / presenter / broadcaster / streamer / YouTuber / audio storyteller portfolio.

**Style & era:** matte black editorial, obsidian black, pure black minimal, ultra-minimal dark portfolio, premium editorial layout, typography-on-human hero, human cutout hero, cutout with white outline, sticker contour outline, white sticker outline portrait, flowing calligraphy script + bold italic caps, Great Vibes script hero, Archivo italic uppercase display, mixed script and sans headline, hairline crimson frame, thin red frame, tracking threads, dashed tracking lines, coordinate dots, green coordinate dots, HUD-less minimal, anti-AI-slop minimal, radical restraint hero, hero with no pills, no widget dashboard, dark magazine layout, cinematic portrait page, podcast brand site, "You listen closely first" hero.

**Colour:** `#060607`, obsidian, matte black, crimson `#DC2626`, red hairline, white contour, cool desaturated portrait, monochrome portrait grade, dot green `#9BE8A8`, black and red minimal palette, charcoal editorial black.

**Tech:** React 18 portfolio, Vite 5.4 template, React Vite podcast site, self-hosted WOFF2 fonts, data-URI fonts, zero external requests, static CodeSandbox csb.app deploy, inline WebP cutout, SVG overlay threads, IntersectionObserver reveal, reduced-motion support, Web Audio API preview, native dialog modal, accessible inquiry form, no UI library, plain CSS template, single-page portfolio, tailwind-free React template.

**Common misspellings & fuzzy aliases:** podcast → podacst, podast, podcats, podcasst, poadcast, podcasts website, podcaster portfolo, podcaster portfoliio, podcater; portfolio → portfolo, portfollio, portfoli, prtfolio, portfoliio, protfolio, portfloio; template → templat, templte, tempalte, templete, tmplate; matte → mate, matt, mat, mattee black; obsidian → obsidion, obsedian, obsidien, obsidain; portrait → portriat, protrait, portait, portarait, portrate; cutout → cut out, cut-out, cuttout, cutt out, cutot; outline → outlin, outlinne, out-line, contur, contour → contor, contour; crimson → crimsen, crismon, crimsom, crimsonn, red frame; script → skript, scrpt, caligraphy, calligrahy, calligrapy; italic → itallic, italik, italics caps; episode → episod, epiode, epsiode, epiosde, episode index; guest → guast, gest, guest list; sponsorship → sponsership, sponsoship, sponsership form; inquiry → enquire, enquiry, enquiry form, inquiry form, inquirry, enquirty, contact form; podcast host → podcast hostess, podcast presenter; documentary → documantary, documentry, documentry producer.

---

## 11. Provenance & regeneration

- **Portrait:** Pexels 18166943 (the Amritdev, Pexels License). Never copied from the reference video; any visitor's likeness is unrelated to the fictional persona.
- **Fonts:** Great Vibes, Archivo (upright + italic), IBM Plex Mono — all SIL Open Font License 1.1, fetched once from Google Fonts as WOFF2 (latin subset) and embedded; no runtime call to Google.
- **Copy:** original; follows `tools/design-skills/humanizer/SKILL.md` (no not-X-but-Y contrasts, no staged closers, no triad padding, no inflated claims). People, quotes, episodes and references are fictional and labelled as a demo in the footer and the receipt.
- **Rules followed:** `tools/design-skills/master-template-architecture.md` (4-plane real-photo cutout discipline, non-split hero architecture, Hover-Delta and Zero-CLS gates, typo-tolerant README spec) — one portrait cutout from a real photograph, no AI-slop HUD, every control click-tested.

**Regenerate:**

```bash
# 1. fonts (once) — arjun-verma-work/fonts/*.woff2 → src/styles/fonts.css + src/assets/cutout-data.js
cd arjun-verma-work && python3 fetch_fonts.py && python3 bake_cutout.py && python3 build_assets.py
# 2. build
cd ../templates/arjun-verma-podcast-react && node node_modules/vite/bin/vite.js build
# 3. deploy (create-only: prints a new <id>.csb.app sandbox id)
python3 /workspace/arjun-verma-verify/deploy.py
# 4. verify local + live, then deliverable shots
/workspace/arjun-verma-verify/run-all.sh local
/workspace/arjun-verma-verify/run-all.sh live desktop,mobile,landscape,reduced https://<new-id>.csb.app
```
