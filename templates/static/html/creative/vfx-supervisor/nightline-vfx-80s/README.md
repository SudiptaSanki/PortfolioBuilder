# Nightline VFX — 1980s Synthwave / CRT & Laser-Grid studio template

An independent VFX, motion-title and arcade post-production studio site, set in **Van Nuys, California, 1983–1991**. Four pages, four bays, one night shift. Chrome-bevel display type over a full-bleed real-photo stage, a perspective horizon laser grid, CRT phosphor overlays, VHS timecode telemetry and a floating `rembg` cut-out of a 1984 JVC camcorder.

| | |
|---|---|
| **Live** | https://m5smhy.csb.app/ |
| **Editor** | https://codesandbox.io/s/m5smhy |
| **Source** | `templates/nightline-vfx-80s/` |
| **Pages** | `index.html` · `reels.html` · `crt-lab.html` · `booking.html` |
| **Deploy** | CodeSandbox static (`sandbox.config.json` → `{"template":"static"}`), 16 text files, no build step |
| **Stack** | Hand-authored HTML + CSS + ES5-safe vanilla JS. No framework, no bundler, no CDN fonts |
| **Palette** | Deep Space Violet `#0B0718` (60 %) · Ice `#F1F5F9` (30 %) · Laser Magenta `#EC4899` + Electric Cyan `#06B6D4` (10 %) |
| **Fonts** | Panchang 600/700/800 + Switzer 400/600/700 + Commit Mono 400/700, self-hosted WOFF2 inlined as data URIs (`assets/fonts.css`, 242 KB) |

---

## 1. Hero architecture — Centred floating monolith on a full-bleed 4-plane stage

No left-text / right-image split. The stage is `100svh`, centred, and the four planes sit at different Z depths so the pointer and the scroll wheel pull them apart. Layer order (z-index) differs from Z depth on purpose: the grid must read **above** the photographic veil.

| Plane | Z | Layer | Contents | File / source |
|---|---|---|---|---|
| **L1** | `−180px` | Photograph | 1980s arcade hall at night, real photograph, `brightness(.55)` under a violet veil | Pexels `36484265` |
| **L2** | `−90px` | Atmosphere | Magenta + cyan split gels, horizon bloom line, CRT scanlines with a travelling refresh band | CSS gradients |
| **L2b** | `−40px` | Laser grid | Perspective horizon grid drawn on `<canvas id="grid">`: 41 receding rails + 26 rungs scrolling toward camera, additive blend | `assets/js/home.js` |
| **L3** | `+40px` | Display type | `NIGHTLINE` + `84` chrome-bevel wordmark, two blurred rim copies (magenta left, cyan right), fitted to the container width by JS | `data-fit` + `.chrome` |
| **Monolith** | `+0` | Content | Centred glass panel: eyebrow, statement, two CTAs, live render counter | `index.html` |
| **L4** | `+145px` | Cut-out | 1984 JVC GR-C7U camcorder, background removed with `rembg` u2net, trimmed, rotated 90°, exported WebP with alpha (269 KB), pointer tilt + scroll depth | `assets/img/cam.webp` |
| **HUD** | `+70px` | Telemetry | REC dot, live LA timecode, NTSC 525/60 · 4:3 · 29.97, bay status bar | `site.js` clock |

Pointer parallax is driven by `--px/--py` custom properties on each plane; scroll depth by `--sy`. Both are disabled under `prefers-reduced-motion`.

---

## 2. Page inventory

### `index.html` — Studio
- Centred monolith hero, 4-plane stage, chrome wordmark, cut-out.
- **Three rooms** — three-column hairline grid (effects / titles / grade) + 21:9 machine-room photograph.
- **Broadcast reel ledger** — 10 rows, 7-column mono grid, hover reveals a floating 250 × 156 frame preview that follows the cursor (`pointer:fine` only).
- **Datum sheet** — the 30 % Ice section: a fanfold printout with perforation dots, dot-matrix mono type, systems / formats / deliverables / hours, and an "Approved for air" stamp.
- **Signal room** — live waveform monitor on canvas (luma + chroma traces, IRE graticule, sweep head), four counters that count up on scroll, five-line bay log.
- Format marquee, CTA band, outline-wordmark footer.

### `reels.html` — Reel ledger
- Sticky filter toolbar: All 09 / Visual effects 03 / Titles 04 / Grade 02, with a live "Showing NN / 09" readout (`aria-live`).
- Nine **3D product-flip breakdown cards**: front = poster + timecode + gauge + runtime; back (`rotateY(180deg)`, `preserve-3d`) = spec grid, bench note, and a **plate ⇄ grade compare slider** (`clip-path` reveal on a grayscaled plate, keyboard-operable range input).
- Escape closes a flipped card; opening one closes the others; focus moves to the close button and back.
- "Notes from the bench" hairline triptych + screening-room CTA.

### `crt-lab.html` — CRT lab
- Sticky-ish CSS CRT cabinet (19″ bezel, chin knobs, `JV-1984`) with a **live screen** — test card, chroma-bled wordmark, running timecode.
- Four presets, each carrying a recipe: **P1 phosphor** (green mono), **Neon split**, **Hyperspace** (canvas tunnel), **Tape dropout** (tracking band + heavy grain).
- Three sliders — scanlines, chroma bleed, tube noise — writing `--scan`, `--chroma`, `--noise` to the tube; preset selection syncs the sliders.
- Power switch collapses the picture to a residual dot; **Copy recipe** copies the current custom-property block (`navigator.clipboard` with a `textarea` fallback) and reports "Copied".
- On ≤1080 px the tube goes **sticky** so it stays visible while the controls scroll — except on short viewports, where sticky would cover them.
- Tape-stock table (1″ Type C → 2″ quad), three-step bench notes.

### `booking.html` — Book a bay
- **Availability strip** generated from the visitor's real date: 7 days, three shifts each, Sundays closed, no Saturday night shift, deterministic "held" slots. Every free slot opens the modal **pre-filled with that date and shift** (13 free / 4 held / 4 shut today).
- **Booking modal** with focus trap, Escape, backdrop click, scroll lock and restore-focus:
  - errors: empty name, bad email, no bay, no shift, no date;
  - date rules: past date, Sunday, more than 120 days out, Saturday night;
  - success swaps the form for a **receipt** with a reference (`NL-84-XXXX`), bay, formatted date and shift, plus "Make another request".
- Rates table (half day / day / night × 4 bays), bay equipment list, "what to bring" photo band, six-item FAQ accordion (`aria-expanded`, `grid-template-rows` animation, one open at a time).

### Shared
- Sticky header, scroll progress bar, desktop nav + mobile drawer (Escape, close button, backdrop, focus trap).
- **Opt-in Web Audio**: A-minor-7 pad (saw + triangle oscillators, lowpass with LFO sweep, per-voice detune wobble) and a filtered tape-hiss bed. Starts only on a user gesture; the choice is remembered in `localStorage` and resumes on the next page after interaction.
- Live Van Nuys timecode (`America/Los_Angeles`, HH:MM:SS:FF at ~24 fps frames) in the header, the hero HUD and the CRT test card.
- Scroll reveals via `IntersectionObserver`, all suppressed under `prefers-reduced-motion: reduce`.

---

## 3. Verification (live URL, 3 viewports)

| Viewport | Overflow | Images | Broken | Console errors (app) | Interactions driven |
|---|---|---|---|---|---|
| 1440 × 900 | 0 px | 4 / 27 / 0 / 1 | 0 | 0 | ledger peek, sound on/off, filter, flip + compare, tunnel/phosphor, slider, power, copy, 5 validation errors, Sunday rule, receipt |
| 390 × 844 | 0 px | 4 / 27 / 0 / 1 | 0 | 0 | drawer open + close, filter, preset switch, modal open/close |
| 844 × 390 | 0 px | 4 / 27 / 0 / 1 | 0 | 0 | drawer, filter, preset switch, modal |

The only console output on `*.csb.app` is CodeSandbox's own anti-phishing handshake (`GET /api/v1/sandboxes/m5smhy/phishing` blocked by CORS + the one-time 400 on the preview gate). Nothing originates in the app.

Evidence: `downloads/nightline-vfx-80s-live.png`, `downloads/nightline-vfx-80s-reels.png`, plus `downloads/nl-live-{m,l}-*.png`.

---

## 4. Five-minute remix — same shell, another profession

Everything is driven by copy + palette + one photograph set. In every case: edit `--void / --ice / --mag / --cyan` in `assets/css/base.css`, then the four page `<h1>`s and the `.pagehead` copy. Do not touch the layout classes; the 4-plane stage and the flip cards are the reusable machinery.

1. **Gaming studio** — Replace the arcade photograph with a capture-station still (Pexels `36484265` works as-is). Wordmark → `STUDIO NINE`. Palette: violet base + `#22D3EE` + `#A3E635`; the laser grid becomes the game's arena floor. `reels.html` → *Titles & trailers*; the compare slider becomes "raw capture ⇄ graded". `crt-lab.html` presets → *CRT*, *Bloom*, *Wireframe*.
2. **DJ / music artist** — Swap L1 for a club or synth rack (`14435275`, `30962531`). The cut-out object becomes a turntable or a cassette; `rembg` the same way. Keep the sound toggle but replace the pad with a 4-bar loop. `booking.html` → *Book a session / guest list*; rates become *studio hours*.
3. **SaaS launch** — Keep the monolith, drop the CRT language to 40 %: remove `.scanlines`, keep the grid at low alpha, and swap chrome type for flat Ice. `reels.html` → *Changelog / feature reels* with the flip cards carrying "before ⇄ after" screenshots in the compare slot. `crt-lab.html` → *Theme lab* (the same sliders drive product UI tokens).
4. **Creative agency** — Closest fit. Rename bays to *studios*, keep the ledger as a client list, and let `reels.html` be the work index. Swap the palette to cobalt + `#F59E0B` and delete the `84` badge to lose the period stamp.
5. **Tech conference** — `index.html` hero → dates + venue in the monolith foot; `booking.html` → *Register* with the same modal and validation (swap "no Sunday" for "sold out sessions"). The marquee carries sponsor names instead of tape formats. `crt-lab.html` → *Stage visuals preview*.
6. **Sneaker brand** — Replace the camcorder cut-out with a shoe (`rembg` on a plain-background product shot), L1 with a night street or court. `reels.html` → *Drop archive*, flip cards → colourway breakdowns with the plate/grade slider repurposed as "flat ⇄ on-foot". Palette: violet + `#F97316` + `#F1F5F9`.

**Cut-out recipe (repeatable):** download a plain-background product photo at `?w=2400&fm=jpg` → `rembg` u2net → crop to the alpha bbox → rotate/trim in PIL → save WebP q92 → reference it as `.plane-4 img` and inline it as a data URI only for the CodeSandbox deploy.

---

## 5. Files

```
templates/nightline-vfx-80s/
  index.html · reels.html · crt-lab.html · booking.html
  sandbox.config.json            {"template":"static"}
  README.md
  assets/
    fonts.css                    Panchang + Switzer + Commit Mono, base64 WOFF2 (no CDN)
    css/base.css                 tokens, chrome type, buttons, header, drawer, footer, reveal
    css/home.css                 4-plane stage, laser grid canvas, monolith, ledger, datum, scope
    css/reels.css                page head, sticky filter toolbar, 3D flip cards, compare
    css/lab.css                  CRT cabinet, presets, sliders, recipe, tape table
    css/booking.css              availability strip, rates, FAQ, modal, receipt
    js/site.js                   header, drawer, Web Audio pad, clocks, reveal, plane depth, type fit
    js/home.js                   render counter, ledger peek, counters, waveform, laser grid
    js/reels.js                  filters, flip, compare
    js/lab.js                    presets, sliders, power, copy recipe, hyperspace tunnel
    js/booking.js                availability strip, modal, validation, receipt, FAQ
    img/cam.webp                 rembg cut-out of a 1984 JVC GR-C7U (269 KB, alpha)
```

---

## 6. Assets, licences, credits

- **Photography** — Pexels, free for commercial use, no attribution required. IDs used: `36484265`, `6071593`, `25798275`, `10126380`, `16550906`, `704555`, `14435275`, `18321119`, `39579123`, `10599805`, `6954359`. All are hot-linked from `images.pexels.com` with `?auto=compress&cs=tinysrgb&w=…&fm=jpg`.
- **Cut-out** — Pexels `4853022` (Retro JVC Camera, Jordan Wollman), background removed locally with `rembg` 2.0.92 (u2net), post-processed in PIL. No copyrighted stock, no Pinterest pins.
- **Fonts** — Panchang and Switzer (Indian Type Foundry, Fontshare free licence); Commit Mono (Eigil Nikolajsen, SIL OFL 1.1). All self-hosted, inlined, zero Google Fonts requests.
- **Copy** — Original. Fictional studio, fictional clients, fictional rates. Machine names (Quantel Paintbox, Rank Cintel, Bosch FGS-4000, Ampex VPR-3, Grass Valley 300, Dubner 20K) are used as period-accurate equipment references, not as endorsements.
- **No build step, no framework, no analytics, no third-party JS.**

---

## 7. Keyword & alias block

80s site, 1980s website template, 80s template, 1980s template, synthwave website, synthwave template, synthwave portfolio, retrowave, retro wave, vaporwave, outrun, neon grid, laser grid, perspective grid, horizon grid, chrome type, chrome text effect, CRT effect, CRT overlay, scanlines, VHS effect, VHS overlay, tape grain, timecode HUD, retro-futurist, retro futurism, arcade, arcade cabinet, arcade post-production, video production site, video studio template, film studio template, film post, post-production company site, VFX studio template, VFX portfolio, motion graphics portfolio, motion titles, title sequence site, colour grade portfolio, color grading site, neon website, magenta and cyan, cyan and magenta, deep violet, dark website template, gaming website template, game studio site, indie game studio, esports, DJ website, music artist site, producer portfolio, creative agency template, SaaS landing page, tech conference site, sneaker brand site, product launch page, cutting edge portfolio, cinematic website, parallax website, parallax portfolio, multi-layer parallax, 3d website template, 3d depth, 3d layered hero, cutout hero, transparent PNG hero, transparent cutout, rembg cutout, floating object hero, monolith hero, full-bleed hero, scroll animation, pointer tilt, web audio, opt-in sound, four page website, 4 page template.

**Common typos / misspellings:** templete, tempalte, templat, templte, portofolio, portfolo, portfoli, portfolioo, parralax, paralax, paralllax, parallaxx, synthware, synthwavee, sinthwave, retrowve, retrovave, vapourwave, vapowave, vhs effecte, crt effet, scanline effect, scallines, neonn, magentha, cyan blue, 1980's website, 80's website, 80s retro site, retro 80 s, vxf, vfx studio templete, video edting, film prodution, post production site template, gameing, gamingg, cut out hero, cut-out png hero, 3 d website, 3d website tempalte, jvc camcorder hero, arcade grid hero, nightline vfx.
