# Kuroshio Acoustics

A four-page site for a fictional ribbon-microphone and acoustic-baffle atelier in Susaki, Kōchi.
Bento mosaic hero, a background-less ribbon microphone that comes apart on scroll, a pour-scroll
SPL gauge, a 72-cell anechoic heat map, an ASCII polar plot, twin capsules that follow the pointer,
and a three-step listening-hour booking flow.

Every visual is hand-authored inline SVG or Canvas 2D. No photographs, no image files, no build step.

**Live preview:** https://z3g4k7.csb.app/
**Editor:** https://codesandbox.io/s/z3g4k7

## Pages

| Page | What it holds |
| --- | --- |
| `index.html` | Six-tile asymmetric bento hero (headline, live FFT spectrum, impedance readout, transducer count, rotating figure-8 badge, room-tone waveform), spec ticker, the five-part scroll explode of the K-1, a 28 → 118 dB pour-scroll gauge, quote band, closing CTA, toasts and the Web Audio room-tone toggle. |
| `mics.html` | Sixteen background-less cutouts (five ribbons, four condensers, four mounts, three baffles) with chips, two range sliders, skeleton loading, pagination, an empty state, breadcrumbs and a spec sheet that becomes a bottom sheet on phones. |
| `chamber.html` | A 9 × 8 frequency-by-angle heat matrix that recomputes for figure-8 / cardioid / omni, an ASCII polar plot revealed column by column with a replay, twin matched capsules whose pupils track the pointer (click to hold), a proximity-effect popover, tooltips and a six-session carousel. |
| `session.html` | Three-step booking with a live stepper and estimate, four capsule choices, three rooms, three toggles, a date select, a validated contact form with inline errors, a receipt with a copyable reference, and an exclusive accordion. |

## Interactions

- **Bento hero.** The spectrum canvas draws a fixed room-tone curve with a slow wobble and a coral 214 Hz null marker; it stops when reduced motion is requested or the tile leaves the viewport. The polar badge rotates on its own and speeds up on hover. The room-tone tile and the header pill share one audio engine.
- **Scroll explode.** `trackProgress()` maps the 340 vh section to 0–1 and each layer eases with its own start offset, so the grille leaves first, then the magnets, the ribbon and the transformer. Numbered tags travel with their parts; the five-row part list highlights as the drawing opens; the rail and percentage track progress. Below 900 px the parts fan vertically; on a short landscape viewport the section is a static figure with the body opened sideways.
- **Pour gauge.** A 20–120 dB column fills from a 260 vh section. The liquid height, wave, bubbles, head bubble, readout, the eight-stop ladder and the tube marks all derive from the same number; the label and note switch to the nearest stop.
- **Sound.** `RoomTone` builds a four-second looped noise buffer shaped by high-pass, low-pass and a slow flutter LFO (tape hiss at 27.4 dB(A)), plus a three-part band-passed chime. Nothing is created until a click; a first-visit card offers it and remembers dismissal in `sessionStorage`. If the browser cannot open an audio device the button stays off and a toast says so instead of throwing.
- **Instruments.** Family chips, a minimum-max-SPL slider (mounts and baffles have no transducer and always pass), a price ceiling, 8 per page, a 340 ms skeleton on each filter change, an empty state with a reset, and a native `<dialog>` sheet with focus trapping, Escape and backdrop close. Shortlist state lives in memory and confirms with a toast.
- **Chamber.** Hover or focus reads a cell into the probe; clicking holds it. The pattern switch repaints the matrix from the formula (`|cos θ|`, `|0.5 + 0.5 cos θ|`, or omni) with proximity lift below 250 Hz. The ASCII plot is computed from the same formula (73 × 21 characters) and typed in by columns. The capsules' pupils clamp to a 9-unit orbit; reduced motion parks them. The carousel scrolls by card, with arrows, dots and arrow keys.
- **Booking.** Steps validate before advancing where it matters; the summary lists body, room, Friday and extras and recomputes the fee (room + baffle ¥12,000 + engineer ¥18,000, loan free). Submission checks name, email, studio and consent, focuses the first bad field, then swaps in a receipt (`KS-26-####`) with copy and reset.

## Palette

| Token | Hex | Use |
| --- | --- | --- |
| Deep Midnight Teal | `#06161A` / `#0B242B` | 60 % ground, dark bands, ink text on ice |
| Cool Ice | `#F1F5F9` / `#E3EBF1` | 30 % alternating bands, catalogue and chamber surfaces |
| Electric Emerald | `#10B981` / `#34D399` | 10 % primary CTA, live marks, gauge liquid, emerald deep `#047857` for text on ice |
| Signal Coral | `#F43F5E` / `#BE123C` | secondary marks, part numbers, proximity heat, the null line |

No warm cream, no beige, no terracotta, no `#000`. Measured pairs: ice on ink 16.85:1, ink on emerald 7.28:1, emerald-deep on ice 5.01:1, coral-deep on ice 5.74:1, coral on ink 5.03:1, dim text 8.95:1 on ink and 6.79:1 on ice, small labels 4.88:1 on ice. White on `#10B981` measures 2.54:1, so emerald buttons carry deep-teal ink instead.

## Type

Switzer (400/500/600/700) and Commit Mono (400/700), latin subsets, embedded as base64 WOFF2 in
`assets/fonts.css` so the page makes no font request. The woff2 sources stay in `assets/fonts/`;
`build-fonts.py` regenerates the stylesheet after a change. Display-size numerals use the sans with
tabular figures, because the mono zero is slashed.

## Files

```
index.html · mics.html · chamber.html · session.html
sandbox.config.json          {"template":"static"}
build-fonts.py               inlines the woff2 files
deploy.py                    Define API deploy, writes .cache/csb-kuroshio-acoustics.json
assets/fonts.css             @font-face with data URIs
assets/fonts/*.woff2         Switzer ×4, Commit Mono ×2
assets/css/base.css          tokens, shell, header, drawer, buttons, toasts, tooltip, popover, footer
assets/css/home.css          bento hero, ticker, explode, quote, pour gauge, CTA
assets/css/mics.css          filters, cards, skeleton, empty state, pager, dialog sheet
assets/css/chamber.css       heat matrix, ASCII frame, capsule pair, carousel
assets/css/session.css       stepper, picks, toggles, form, summary, receipt, accordion
assets/js/data.js            sixteen instruments, sessions, SPL ladder, FAQ, parts
assets/js/mic-art.js         the sixteen cutout drawings, built as inline SVG
assets/js/site.js            drawer + focus trap, reveal, toasts, tooltips, popover, clock, audio, trackProgress
assets/js/index.js           FFT canvas, scroll explode, pour gauge
assets/js/mics.js            filters, skeleton, pagination, empty state, sheet
assets/js/chamber.js         matrix, ASCII reveal, gaze, carousel
assets/js/session.js         steps, estimate, validation, receipt, accordion
```

Open `index.html` directly or serve the folder as static files. `deploy.py` re-publishes to a new
`csb.app` id; older ids stay live, so share only the newest.

## Verification

Headless Chromium, four pages × 1440 × 900, 390 × 844 and 844 × 390, plus a full interaction sweep:

- **0 px horizontal overflow** on every page at every size, measured against `documentElement.scrollWidth` with offending elements named; 0 page, script and request errors (the host's preview gate and CORS-blocked phishing check are excluded as host chrome, and the audio-device message is reported by the browser when the container has no sound card — the page degrades to a toast).
- Drawer opens from the burger, traps focus, closes on Escape and navigates, at 390 × 844 and 844 × 390.
- Explode: five layers move, percentage leaves 0 and reaches 100, five tags, part list highlights, rail fills.
- Pour: readout rises past 40 dB, fill fraction set, marks light, ladder switches.
- Instruments: 8 cards per page of 16, ribbon filter 5, page 2 shows 09–16, price ceiling + ribbon yields the empty state, reset restores 16, SPL floor drops mounts and baffles, sheet opens with six specs, shortlist toast, Escape closes.
- Chamber: 72 cells on 9 × 8 axes, the 1 kHz/90° null reads −30.0 dB, cardioid puts a null at 180°, omni reads 0.0 dB, ASCII reveals to "complete" with lobe density, replay restarts, pupils translate with the pointer, lock toggles, carousel advances with six dots, popover opens and closes on Escape.
- Sessions: starts at step 1 with ¥8,000, advances to step 2, summary follows the choice, ice house + baffle + engineer = ¥42,000, empty submit blocks with inline errors, valid submit returns `KS-26-####` with six rows, "book another" resets, accordion is exclusive.
- Local harness: **101 checks passed**. Live `csb.app`: **60 checks passed** (12 page/viewport combinations plus interaction sweeps on all four pages).
- Screenshots: `downloads/kuroshio-acoustics-live.png` (hero), `downloads/kuroshio-acoustics-mics.png` (catalogue), plus `browser/kuroshio-live/` for the explode, gauge, heat map, ASCII, capsules and step states.
