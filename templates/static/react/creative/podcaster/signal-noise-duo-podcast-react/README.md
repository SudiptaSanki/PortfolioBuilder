# Signal & Noise — Dual-Portrait Tracking-Graphic Portfolio · Two-Mic Podcast (Host & Guest)

**Archetype:** Podcast / two-mic interview show portfolio — *premium editorial editorial-black template with two outlined studio portraits and a technical tracking web* (usable portfolio type: **media host / podcaster / broadcast journalist / interview series / creative duo**)
**Owner in the demo:** Theo Marchetti, host of *Signal & Noise* (fictional show, fictional guests, fictional studio)
**Stack:** React 18.3 · Vite 5.4 · plain CSS (5 stylesheets + generated font sheet → one bundle) · inline SVG tracking web (imperative rAF geometry) · Web Audio API preview tone · zero runtime dependencies beyond React
**Size:** 4 deployed files — `index.html` (1.7 kB), 1 JS bundle (352.6 kB / ~181 kB gzip), 1 CSS bundle (219.1 kB / ~148 kB gzip, most of it inlined WOFF2 type) · **zero external requests at runtime**
**Live build:** https://9vq2sf.csb.app/
**Editor:** https://codesandbox.io/s/9vq2sf
**Source:** `templates/signal-noise-duo-podcast-react/`
**Work folders:** `signal-noise-work/` (candidate sheets, rembg masks, cutout bake script, asset generator, downloaded fonts) · `signal-noise-verify/` (Playwright harness, deploy script, verification JSON, screenshots)
**Deliverable screenshots (live):** `downloads/signal-noise-duo-hero.png` (00:06 dual-portrait composition) · `downloads/signal-noise-duo-solo.png` (00:02 solo triangle-web composition)

---

## 1. What this is

A portfolio for a two-microphone interview show, built to reproduce **two exact reference frames** from a short-form video edit:

- **00:06 frame → the hero.** Pure matte black `#000000`, two crisp white-outlined studio portraits facing slightly inward (left host, right guest), thin **crimson hairline rails** across the top and bottom of the composition, a delicate **dashed white triangle tracking web** with **tiny red square tracking boxes**, green nodes and mono coordinate labels linking their temples and shoulders, a delicate white editorial serif word **“Yes”** centred between their faces, and a **massive bold white italic sans word “Absolutely”** spanning across the lower foreground with its descender dipping below the bottom hairline.
- **00:02 frame → Section 01 (“The host”).** A single centred white-outlined portrait of the host with the same dashed white triangle tracking web, red square tracking boxes, crimson bracket guides and mono coordinate labels — plus a quiet editorial intro note beside him.

**Hard above-the-fold restraint rule (enforced by the test harness):** above the fold there are only — the tiny wordmark top-left, a quiet `INDEX` link top-right, the dual-portrait hero composition, and one whisper-quiet `SCROLL` cue. No chunky buttons, no floating boxes, no fake KPIs or stats, no paragraph text over the hero. `hero:above-fold-restraint` asserts exactly 1 interactive element inside `.hero` (the scroll cue), 0 `<button>`s in the hero, and 0 visible paragraphs; `hero:topbar-only-wordmark-index` asserts the top bar holds only the wordmark link and the INDEX button.

**Below the fold (podcast depth):**

| # | Section | What it holds |
|---|---|---|
| 01 | **The host** (`#host`) | The 00:02 solo composition + editorial note (“He asks the second question.”) |
| 02 | **Episodes** (`#episodes`) | Clean index of 6 Season-4 episodes — opens a right-hand **episode sheet** with a playable Web Audio preview, 4 chapters and an 8-line transcript excerpt |
| 03 | **Guests** (`#guests`) | 6-person guest roster (name, role, `EP.xx →`); each name opens that episode’s sheet |
| 04 | **The format** (`#format`) | 6-row show-format spec sheet (format, runtime, recorded, language, editing, sponsorship) |
| 05 | **Inquire** (`#inquire`) | Guest / sponsor / press inquiry — opens a validated `<dialog>` form with an inline receipt |

The `INDEX` link opens a right-hand drawer with five section jumps and the three latest episodes. All copy lives in **`src/data/content.js`** (show, 5 nav items, 6 episodes with notes/chapters/transcripts, 6 guests, 6 format rows, 3 inquiry types).

---

## 2. Design language

### Palette — pure matte black, white line, crimson hairlines, one green node colour

| Token | Value | Use |
|---|---|---|
| Ink | `#000000` | Page, hero, all sections, footer — **pure matte black**, no warm tint |
| White | `#FFFFFF` | Display word, serif reply, portrait contour, wordmark, index/CTA fills |
| Dim | `rgba(255,255,255,.64)` | Body copy, notes |
| Faint | `rgba(255,255,255,.40)` | Mono micro labels, captions, placeholders |
| Hair | `rgba(255,255,255,.14)` / `.075` | Dividers, dialog borders, table rules |
| **Crimson** | `#D23C4F` | tracking boxes (`rgba(211,58,80,.86)`), hairline rails (`rgba(211,58,80,.58)`), guides, section numbers, active markers, error borders |
| **Node green** | `#66D36C` | tiny centre dots in the tracking boxes and on the face nodes; “live/on” accents |

Colour story: **~88 % pure black field · ~9 % white type and line · ~2 % crimson tracking · <1 % green nodes.** No gradient hero, no warm cream, no accent colour beyond the two reference colours.

### Typography — all self-hosted WOFF2 as data URIs in `src/styles/fonts.css` (zero Google/CDN requests)

| Face | Weight / style | Raw bytes | Role |
|---|---|---|---|
| **Archivo** | variable 400–700 | 34.9 kB | Wordmark, body copy, list titles, UI, buttons |
| **Archivo Italic** | variable 700–900 italic | 39.2 kB | The massive foreground word **“Absolutely”** (and short accents) |
| **Tinos** | 400 + 400 italic | 17.8 + 18.8 kB | Times-metric editorial serif: the reply word **“Yes”**, section headings, episode titles, guest names, transcript text |
| **IBM Plex Mono** | 400 · 500 | 14.6 + 14.9 kB | Coordinate labels (`x: 494  y: 80`), episode numbers, eyebrows, spec terms |

All faces are awaited in `src/main.jsx` (`document.fonts.load`, capped at 1.6 s) **before** the first React render, so the hero lands with final metrics and CLS stays at zero. Font choice was set by rendering a specimen sheet and comparing against the reference frame: **Tinos** is metric-compatible with Times New Roman, which matches the reference “Yes” serif exactly; Archivo Italic 900 matches the tight heavy oblique of “Absolutely”.

### Hero geometry (measured live at 1440 × 900)

- Hero = `100svh` (900 px). Band (`hero__band`) = `top: clamp(56px, 11.4vh, 112px)` → **103 px**, `bottom: clamp(58px, 10.6vh, 104px)` → **805 px** (702 px tall).
- **Crimson rails**: two 1 px spans at band top/bottom, `rgba(211,58,80,.58)`, full viewport width. They animate in with `scaleX(0→1)` (disabled under reduced motion).
- **Portraits**: both `height: 84%` of the band (590 px), bottom-aligned to the bottom rail.
  - Host: `left: clamp(10px, 3vw, 52px)` → live rect `[43, 215, 580, 805]` (537 × 590).
  - Guest: `right: clamp(6px, 2.4vw, 42px)` → live rect `[719, 215, 1405, 805]` (686 × 590).
  - Gap between figures = 139 px; its centre (649 px) is written to a CSS variable `--gap-cx` every frame so the serif word always centres between the two faces (`hero:reply-between-faces`: reply centre 649 vs gap centre 649.1).
- **“Yes”**: Tinos 400, `clamp(44px, 8.15vw, 118px)` → **117.4 px** at 1440 (span ≈ 226 px wide), top 29.2 % of band, `left: var(--gap-cx)`.
- **“Absolutely”**: Archivo Italic 900, `clamp(62px, 16.9vw, 250px)` → **243.4 px** at 1440, `letter-spacing: -.022em`, rendered width **1360 px (94.4 % of the viewport)**; `bottom: -0.052em` so its **baseline sits on the bottom crimson rail** and the `y` descender dips ~12 px below it (live: word bottom 817 vs rail 805).
- **Above the fold**: wordmark (`topbar__mark`, 12 px Archivo 600, `.22em` tracking, green+crimson square dots), `INDEX` button (mono 10.5 px, `.26em`), `SCROLL` cue with a 3 px moving bead (stops under reduced motion).
- **Pointer drift** (fine pointers, motion allowed only): `usePointerDrift` eases a normalised (−1…1) cursor position in a rAF loop; the hero writes `--px/--py`, the host portrait drifts `∓7 / ∓5 px`, the guest `±7 / ∓5 px`, and every web node adds a small parallax offset so all threads stay glued to the moving silhouettes. Toggling `.is-drifting` shows nothing extra — it only marks state for the harness. No React re-render happens on pointer movement.

### Responsive behaviour

| Viewport | What changes |
|---|---|
| 1440 × 900 | Reference geometry above; portait label + all 4 coordinate labels shown |
| 1024 × 768 | Same composition scaled by vw/vh; host-face label auto-hides when there is under 108 px of black space to its left |
| 844 × 390 (landscape) | Band `top 48 / bottom 46`; band 296 px; display word `15.6vw` (≈ 132 px, 86 % width); mid-box gap widened to ≥ 44 px so coordinate labels never collide; compact label set |
| 390 × 844 (portrait phone) | Band `86 / 84`; portraits `42 %` height, host `left: −12px`, guest `right: −14px` (slight edge bleed like the reference frame); “Yes” `15vw`; “Absolutely” `16.9vw`; right-box label drops below its box so the two mid labels stack cleanly; sheet dialogs go full-width |

### Anti-formula statement

No background photograph, no split-screen text/image hero, no photo grid, no cards, no 3D scene, no dashboard telemetry. The composition is a **technical tracking overlay on two outlined human silhouettes** — the layout is the subject, the type is the foreground, and the whole page keeps the same matte-black editorial restraint below the fold. This is not the earlier “background photo + cutout + six-plate grid” stack: two cutouts are the entire visual system, and interaction is limited to pointer drift on the web, row hovers, and click-to-open sheets.

---

## 3. The two portraits — sources, licences, bake method, audit

Both photos were picked fresh for this build from a 26-photo candidate sheet (Pexels search), and are **not used in any other template in this workspace**. Both source URLs were fetched with `urllib` and returned **HTTP 200, image/jpeg**; both are **Pexels License** (free to use, attribution not required).

| Role | Pexels photo | Photographer | Original | Chosen for |
|---|---|---|---|---|
| **Host — Theo Marchetti** | [10051468](https://www.pexels.com/photo/a-bearded-man-wearing-a-black-shirt-10051468/) | **zaid mohammed** | 4912 × 6144 | Bearded man in a black tee **looking to his right** — inward when placed left; generous headroom; both shoulders and both arms intact inside the frame |
| **Guest — Mei Solano** | [33866494](https://www.pexels.com/photo/elegant-portrait-of-smiling-woman-in-black-33866494/) | **Khánh LP** | 3418 × 5027 | Woman in a black top, **smiling, chin on hand, head tilted toward the left** — inward when placed right; generous headroom; both shoulders and arms intact; black backdrop |

Direct assets used for the bake (pinned `&fm=jpg` so Chromium never receives AVIF):

```
https://images.pexels.com/photos/10051468/pexels-photo-10051468.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg   → 200, 140,775 B, 1600 × 2001
https://images.pexels.com/photos/33866494/pexels-photo-33866494.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg   → 200, 150,575 B, 1600 × 2353
```

Neither person is from the reference video; nothing from the video was copied except the composition recipe.

### Bake pipeline (`signal-noise-work/bake_cutouts.py`, reproducible)

1. **Matte** — `rembg`, model `u2net_human_seg`, `post_process_mask=True` → RGBA masks (`host-10051468-1600_seg.png`, `guest-33866494-1600_seg.png`).
2. **Crop window** (generous headroom, no clipped sleeves):
   - Host: x 400→1380, y 320→1400 (980 × 1080) — hair top sits 36 px below the crop top; silhouette margins L 82 / R 87 / T 46 px at working size.
   - Guest: x 150→1535, y 315→1500 (1385 × 1185) — hair top 68 px below the crop top; silhouette margins L 51 / R 44 / T 73 px. Crop stops above the table so no furniture is matted in.
3. **Cool desaturated grade** — saturation × 0.46 (host) / × 0.50 (guest) toward Rec.709 luma; exposure × 0.96 / 0.97; contrast × 1.12 / 1.10 around mid-grey; cool shadow tint (R − 0.030·shadow − 0.012, B + 0.040·shadow + 0.012), neutral highlights. The host’s warm tan backdrop is gone in the matte, and the tee reads deep black behind the white word.
4. **Resize to 2× display width** — host **1048 × 1152**, guest **1328 × 1140** (LANCZOS); alpha remapped `(a − 0.10) / 0.76` so the matte fringe drops to zero.
5. **Crisp white contour** — binary silhouette (`alpha > 0.5`) dilated with an elliptical kernel **radius 5 px at 2× scale** (OpenCV 11×11), 0.55 px Gaussian, composited **behind** the figure in pure `#FFFFFF`. At the live desktop display scale (590 px tall) that is **3.07 CSS px** on the host (host `contourRun` 6 px natural → ×0.512) and ≈ 3.1 on the guest; it reads as the reference’s solid white sticker line. The bottom 4 body rows and the 14 px pad are cleared so the straight baseline cut (resting on the crimson rail) carries no outline.
6. **Export** — host `host-cutout.png` 656.7 kB / `host-cutout.webp` 50.7 kB (q88); guest `guest-cutout.png` 811.5 kB / `guest-cutout.webp` 69.3 kB → base64 into **`src/assets/cutout-data.js`** (160.7 kB) so the static deploy stays pure text.

**Edge audit (measured on the shipped WebPs decoded in Chromium, live run):**

| Metric | Host | Guest |
|---|---|---|
| Transparent corners | `0, 0` | `0, 0` |
| Transparent / opaque coverage | passes (>30 % / >18 %) | passes |
| Baked white contour pixels (`a>200, rgb>235`) | 13,015 | 11,876 |
| Grey halo pixels (`40<a<200`, grey) | **3** | **2** |
| Contour run at head row | 6 px natural → **3.07 CSS px** | 6 px natural → **≈ 3.1 CSS px** |

Both baked cutouts (dark-bg and mid-grey previews) were inspected with `read_file` before the page was built: `signal-noise-work/host-cutout-preview-dark.jpg`, `host-cutout-preview-mid.jpg`, `guest-cutout-preview-dark.jpg`, `guest-cutout-preview-mid.jpg`.

---

## 4. The tracking web (inline SVG, imperative geometry)

Two components, no SVG libraries:

- **`HeroWeb.jsx`** (00:06) — measures the live DOM rects of hero, band, host and guest each frame and rewrites attributes on ~30 SVG nodes (`viewBox` = live hero size):
  - Nodes: **T** top junction above the gap (red box + green dot), **HF** host cheek dot, **GF** guest cheek dot, **M / R** the two mid boxes flanking the serif word, **HS** host shoulder dot.
  - Threads: `T→HF`, `T→GF`, `HF→M`, `M→R`, `R→GF`, `HS→M` — 1 px dashed `rgba(255,255,255,.84)`, `dasharray 3 3.4`, each with a small arrowhead placed by `translate + rotate(atan2)`.
  - Crimson guides: vertical drop from T through the bottom rail, vertical drop from M to the rail, horizontal rail through the mid boxes (34 % crimson).
  - Labels: mono 10 px `x: 494  y: 80` style — **computed from live page coordinates every frame**, so they change as the portraits drift (`drift:tracking-coordinates-update`).
  - Mobile: box half-gap 4.5 % vw and the right-box label moves under its box so labels never collide; the host-face label hides when there is not enough black space beside his head.
- **`SoloWeb.jsx`** (00:02) — stationary geometry pinned to the centred host portrait: **TA** box above the hair, **SA** shoulder node, **NK** collar bend, **FC** cheek dot, **R** red box out to the right of the chest; threads `TA→R` (long dashed diagonal), `SA→R` (dashed across the chest), `SA→NK→TA` (soft ellipse-dotted polyline along the shoulder), crimson verticals from TA and R and a short baseline tick. Note the polyline uses `fill: none` (an initial build without it painted a black triangle over the face — caught by visual inspection and fixed).

Reduced motion / touch: no rAF loop; geometry is computed once and on `ResizeObserver` + `window.resize`; the web fades in over 1.2 s on first paint (disabled under reduced motion).

---

## 5. Sheets, audio, forms and interaction

- **Episode sheet** (`EpisodeSheet.jsx`, `dialog[data-dialog="episode"]`) — right-hand drawer (full-width ≤ 640 px). Player block: play/pause button, mono clock `0:00 / 0:20`, 52 deterministic waveform bars that turn white (green while playing) with the clock, and a hint line. Below: kicker (date · length · season), serif title, guest line, episode note, 4 chapters with timestamps, 8-line transcript excerpt with host lines in green, italic footnote.
- **Preview tone** (`src/lib/audio.js`, `PreviewTone`) — pure Web Audio: two low “mic” voices (98 Hz sine, 146.83 Hz triangle, 196 Hz, 293.66 Hz) through a 340 Hz low-pass, a 0.34 Hz speech-rate tremolo on the master gain, and a band-passed browned-noise room bed; 0.9 s fade-in, scheduled fade-out, 20 s clock, `stop()` on pause/close/Esc. No audio files ship.
- **Index sheet** (`IndexSheet.jsx`, `dialog[data-dialog="index"]`) — 5 numbered section jumps + 3 latest episodes + footer contact. Choosing a section closes the drawer then smooth-scrolls (instant under reduced motion).
- **Inquiry** (`Inquiry.jsx`, `dialog[data-dialog="inquiry"]`) — 7 inputs (name, email, 3 radios in a fieldset, message textarea, optional link). Validation: name ≥ 2 chars, email regex (`…looks short…`), one type required, message ≥ 20 chars with live “N more characters to go”, link must start `https://`. Empty submit blocks and focuses `#inq-name` with `aria-invalid` + `role="alert"` messages; errors clear live once a field is touched. Valid submit swaps the form for a receipt (`Received, Mei.`, reference `SN-26-XXXX`, summary, demo notice). Reopening resets the form.
- **Dialogs** (`useModalDialog.js`) — native `showModal()`, `::backdrop` blur, backdrop click closes, Esc closes, `html.is-locked` scroll lock, Tab focus trap, focus returns via native dialog behaviour.
- **Reveals** (`useReveal.js`) — IntersectionObserver adds `.is-in` to 8 `[data-reveal]` blocks (opacity + 18 px translate); instantly visible under reduced motion.
- **Hover-delta** — every interactive row/button has a measurably different hover state, asserted by the harness: episode rows (background sweep, padding-left shift, title transform + colour, number turns green, arrow slides in), guest rows (name transform + colour, role colour, `EP.xx` colour + arrow), spec rows (padding-left, dt crimson, dd white), inquiry text button (fills white, text black, padding, arrow), send button (white → crimson), top bar INDEX (underline sweep + green), wordmark (letter-spacing). Focus-visible outlines: 1 px white with 4 px offset everywhere.

---

## 6. Accessibility & performance

- Semantic landmarks (`header`, `main`, `section[aria-labelledby]`, `footer`), one `h1` (“Absolutely” with `aria-label`), a `.sr-only` lead paragraph describing the show, skip link to `#episodes`, `aria-haspopup="dialog"` on dialog triggers, `aria-labelledby` on every dialog, `role="alert"` on field errors, `aria-pressed` on the player toggle.
- All decorative SVG is `aria-hidden="true"` + `focusable="false"`.
- `prefers-reduced-motion: reduce` turns off every hero animation (rail scale, portrait rise, reply letter-spacing, word slide, web fade, scroll bead), removes drift transforms, makes reveals visible immediately and disables dialog slide-in / hover transitions.
- CLS: **0.000** desktop, **0.000** mobile, **0.000** landscape, **0.0012** reduced — because the fonts are awaited before first render and every animated property is transform/opacity only.
- The static bundle is 4 files, 573 kB of text, zero external requests (fonts and both WebPs are data URIs).

---

## 7. Verification — local & live (headless Chromium Playwright)

Harness: `signal-noise-verify/verify.mjs` (+ `run.sh`, `run-all.sh`), JSON per profile in `signal-noise-verify/verify-{local,live}-*.json`, screenshots in `signal-noise-verify/shots/`.

| Profile | Viewport | Local | Live (`https://9vq2sf.csb.app/`) | CLS | Overflow | Console / page errors |
|---|---|---|---|---|---|---|
| desktop | 1440 × 900 | **96 / 96** | **96 / 96** | 0 | 0 px | 0 |
| mobile | 390 × 844 (touch) | **94 / 94** | **94 / 94** | 0 | 0 px | 0 |
| landscape | 844 × 390 (touch) | **94 / 94** | **94 / 94** | 0 | 0 px | 0 |
| reduced | 1440 × 900, `prefers-reduced-motion` | **97 / 97** | **97 / 97** | 0.0012 | 0 px | 0 |
| **Total** | | **381 / 381** | **381 / 381** | | | |

What the 97 checks cover per profile (all run on both local `dist/` and the live `csb.app` build):

- Fonts loaded from data URIs, **0 Google font requests**; hero identity (bg `rgb(0,0,0)`, 1 px crimson rails at `rgba(211,58,80,…)`, Tinos reply 117.4 px, Archivo italic 900 display 243.4 px white, decoded portrait naturals 1048×1152 / 1328×1140, hero = viewport height, restraint counts, topbar text, scroll cue, ≥ 4 computed coordinate labels, 6 web threads, 3 red boxes, green dots, display spans 1360 px of 1440, descender dips past the bottom rail, reply centred on the gap ±4 px, portraits inside frame edges, heads below top rail).
- Cutout canvas audit for both images (transparent corners, coverage, baked white contour pixels, grey-halo budget, contour run ≈ 2.5–3 CSS px at desktop).
- Pointer drift (desktop): moving the mouse changes `--px`, the host img transform and the first coordinate label; `.is-drifting` toggles.
- Reduced motion: all six hero animations `none`, `--px` stays `0`, all 8 reveals at opacity 1.
- All 8 reveals reach opacity 1 when scrolled; overflow checked after every stage; no bad network responses; no app console errors (CodeSandbox host chrome and the first-visit preview gate are filtered).
- 00:02 solo section: decoded portrait, centred (±0 px), ≥ 480 px tall, triangle web (3 lines incl. polyline), 2 red boxes, 3 green dots, 3 computed labels, note heading/copy/opacity.
- Episodes: 6 rows, titles, heights ≥ 54 px, hover-delta; open EP.14 sheet → title “Salt, Smoke, and Patience”, 4 chapters, 8 transcript lines, 52 bars, note > 120 chars, focus inside, Tab ×12 focus trap, play → playing state + clock advancing + bars on, pause → resets to 0:00, sheet scrolls, Esc closes and unlocks scroll.
- Guests: 6 names, hover-delta, click opens EP.14; close via backdrop click (pointer) or close button (touch, asserts full-width sheet = `min(590, vw)`).
- Index: opens + locks, 5 items + 3 recents + focus inside, recent #2 opens EP.13 “What the Wood Wants”, section #4 (The format) navigates and lands at top 0–60 px.
- Inquiry: hover-delta on open button, 7 inputs / 3 radios / submit, empty submit → 4 errors + 4 invalid + focus `#inq-name`, email blur error, link error, live error clearing, send-button hover-delta, receipt (title/reference/body/focus), close, reopen resets, Esc closes.
- Top bar gains `.is-scrolled` with a non-transparent background after scrolling; footer has 6 links.

**Deliverable screenshots (captured from the live site and inspected):**

- `downloads/signal-noise-duo-hero.png` — 1440 × 900 live hero (00:06 dual-portrait composition)
- `downloads/signal-noise-duo-solo.png` — 1440 × 900 live scroll to `#host` (00:02 solo triangle web)
- Additional live shots: `signal-noise-verify/shots/live-desktop-episodes.png`, `live-desktop-episode-sheet.png`, `live-desktop-inquiry.png`, `live-desktop-index.png`, `live-mobile-hero.png`, `live-mobile-solo.png`, `live-mobile-episodes.png`, `live-mobile-episode-sheet.png`, `live-landscape-hero.png`, `live-landscape-solo.png`.

---

## 8. Project structure

```
templates/signal-noise-duo-podcast-react/
├── index.html                  meta, OG, inline SVG favicon, noscript
├── package.json                react 18.3.1 · react-dom 18.3.1 · vite 5.4.21 · @vitejs/plugin-react 4.7
├── vite.config.js              base './', single CSS bundle, assetsInlineLimit max (pure-text dist)
├── sandbox.config.json         {"template":"static"} for the CodeSandbox Define API
├── README.md
└── src/
    ├── main.jsx                await fonts (1.6 s cap) → createRoot(App)
    ├── App.jsx                 state: episodeNo / indexOpen / inquiryOpen, drift + reveal wiring
    ├── data/content.js         SHOW, NAV, EPISODES(6), GUESTS, FORMAT_ROWS, INQUIRY_TYPES
    ├── assets/
    │   ├── host-cutout.png/.webp   baked cutouts (source proofs + shipped)
    │   ├── guest-cutout.png/.webp
    │   └── cutout-data.js      generated data-URI module (HOST_/GUEST_ W,H,CUTOUT)
    ├── hooks/                  usePointerDrift · useReveal · useReducedMotion · useFinePointer · useModalDialog
    ├── lib/audio.js            PreviewTone + formatClock
    ├── components/
    │   ├── TopBar.jsx          wordmark + INDEX (fixed, condenses on scroll)
    │   ├── Hero.jsx / HeroWeb.jsx           00:06 dual-portrait hero + tracking web
    │   ├── HostSolo.jsx / SoloWeb.jsx       00:02 solo section + triangle web
    │   ├── EpisodeIndex.jsx    EpisodeSheet.jsx
    │   ├── Guests.jsx          ShowFormat.jsx
    │   ├── Inquiry.jsx         IndexSheet.jsx · Footer.jsx
    └── styles/
        ├── fonts.css           generated: 6 @font-face WOFF2 data URIs (184 kB)
        ├── base.css            tokens, reset, top bar, chrome, footer, buttons
        ├── hero.css            hero band, rails, portraits, web primitives, reply/display, keyframes, responsive
        ├── solo.css            Section 01
        ├── sections.css        episodes, guests, format, inquiry
        └── sheets.css          dialogs, player, form, receipt, index drawer
```

**Asset generators:** `signal-noise-work/fetch_fonts.py` (Google Fonts CSS2 → latin WOFF2), `bake_cutouts.py` (rembg → grade → contour → PNG/WebP + previews), `build_assets.py` (writes `src/styles/fonts.css` + `src/assets/cutout-data.js` from the downloaded fonts and the two WebPs).

---

## 9. Run, build, deploy, customise

```bash
cd templates/signal-noise-duo-podcast-react
npm install
npm run dev        # local dev
npm run build      # dist/ (pure text: index.html + assets/*.css + assets/*.js)
npm run preview

# verification (headless Chromium; serves dist/ automatically)
cd /workspace/signal-noise-verify
./run-all.sh local                                   # desktop,mobile,landscape,reduced
./run-all.sh live desktop,mobile,landscape,reduced https://9vq2sf.csb.app

# deploy a new build to CodeSandbox Define API (create-only; old ID stays live)
python3 deploy.py --dry && python3 deploy.py         # writes deploy.json with the new sandbox_id
```

Deployment notes: the Define API is create-only without an account; the uploaded `files` map is `index.html`, `assets/index-*.js`, `assets/style-*.css` and `sandbox.config.json` (`{"template":"static"}`). Binary assets are avoided by design — fonts and both WebPs are data URIs. First visits to `*.csb.app` show CodeSandbox’s one-time “Yes, proceed to preview” gate and the host emits 2–3 CORS/400 messages that the harness filters as host noise.

**Customising for a real show**

1. `src/data/content.js` — show name, e-mail, 6 episodes (title, guest, role, date, duration, note, 4 chapters, transcript lines), format rows, inquiry types, and the two hero words (`heroReply` / `heroDisplay`).
2. Swap the cutouts: drop new photos into `signal-noise-work/`, adjust crop windows/widths in `bake_cutouts.py`, run it, then `build_assets.py`, then `npm run build`.
3. Palette / type tokens live at the top of `src/styles/base.css` (`--red`, `--green`, font stacks) and `src/styles/hero.css` (sizes, drift amplitudes).

---

## 10. Credits

- Host portrait: **Pexels photo 10051468** by **zaid mohammed** — Pexels License.
- Guest portrait: **Pexels photo 33866494** by **Khánh LP** — Pexels License.
- Typefaces (SIL Open Font License 1.1, self-hosted): **Archivo** (Omnibus-Type), **Tinos** (Steve Matteson / Ascender), **IBM Plex Mono** (IBM).
- All names, episodes, guests, quotes and details are fictional; the page is a portfolio template.

---

## 11. Search aliases (typo-tolerant)

Useful for the master README / site search — include these keywords and common misspellings so this template is found from whatever the user types:

**Names:** Signal & Noise · Signal and Noise · Signal Noise podcast · Two-Mic · Two Mic show · Theo Marchetti · Mei Solano · “Yes / Absolutely” · “Yes Absolutely template”.
**Typos & aliases:** signal and noize · signal n noise · signal-noise · signalnoise · singal and noise · signal&noise · singnal & noise · yes absolutly · absolutley · absolutly · absoulutely · two-mic podcas · podast · podcost · podcst · podcast porfolio · portfolo · portfoli · voiceover portfolio · broadcast portfolio · interviewer portfolio.
**Type / profession:** podcast portfolio template · podcast host website · podcast guest portfolio · two-host podcast site · interview show website · talk show website · radio host portfolio · journalist interview series · audio creator portfolio · media personality portfolio · documentary interviewer · conversation show · studio podcast landing.
**Look / style:** matte black podcast template · pure black #000000 editorial · white outline cutout portrait · double portrait cutout · dual portrait hero · white sticker contour portraits · dashed tracking web · tracking lines · coordinate labels · red square tracking boxes · green node dots · crimson hairline frame · red hairline rails · technical overlay · surveillance-tracking graphic aesthetic · editorial serif plus heavy italic sans · “Yes Absolutely” typography · black and white and red template · brutalist editorial black · minimalist dark podcast template · anti-slop minimal hero.
**Stack / tech:** React 18 podcast template · Vite 5.4 template · self-hosted WOFF2 fonts · data-URI fonts · inline SVG tracking lines · pointer drift parallax · Web Audio preview tone · native dialog drawer · accessible form validation · prefers-reduced-motion · zero external requests · CodeSandbox csb.app static deploy · Tailwind-free plain CSS · Playwright verified template · CLS zero.
**Sections:** episode index drawer · episode sheet with transcript and chapters · Web Audio preview player · guest roster list · show format spec sheet · guest and sponsor inquiry form · index navigation drawer · editorial host intro section · solo portrait triangle web · scroll cue · wordmark top-left INDEX top-right.
**Similar-but-different notes (avoid clash):** this is *not* the single-portrait script headline template (`arjun-verma-podcast-react`, warm black `#060607` + Great Vibes script) — Signal & Noise is the **two-portrait tracking-web** podcast template on pure `#000000` with Tinos serif + Archivo italic 900.
