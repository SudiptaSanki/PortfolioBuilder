# Kaito Sato — Modular Sound Designer & Film Composer (Vue 3 + Three.js + Web Audio)

**Portfolio type: Creator / Sound Designer Portfolio** — a subject-native, genuinely
interactive portfolio for a fictional modular sound designer and film composer, built
with **Vue 3.5 + Vite 5.4 + Three.js + Web Audio** and zero "background photo + cutout +
6-plate grid" formula.

There are no photographs, no cut-outs, no raster image files and no audio files. The
hero is a live **Three.js 3D audio-reactive particle sphere + oscilloscope rings**; next
to it sits a working **4-stem mixer + X/Y filter pad** that synthesises drums, sub bass,
analog synth and tape texture in the browser with oscillators, filters and noise buffers.
The rest of the page is a complete working creator portfolio: a pinned horizontal film
credit reel, an ivory production-paper **cue sheet** with hover waveform previews and
modal breakdowns, **licensing & scoring tiers** with add-ons and a live estimate, a studio
story with career timeline and filterable gear rack, and a validated **booking `<dialog>`**.

| | |
| --- | --- |
| **Live** | https://6zxcsx.csb.app/ |
| **Editor** | https://codesandbox.io/s/6zxcsx |
| **Sandbox** | `6zxcsx` (create-only ID — this is the verified final build; share only this ID) |
| **Source** | `templates/kaito-sato-sound-vue/` |
| **Stack** | Vue 3.5.48 (`<script setup>` SFCs) · Vite 5.4.21 · `@vitejs/plugin-vue` 5.2.4 · Three.js 0.170 · Web Audio API · pure CSS · no router, no store, no UI library, no runtime CDN |
| **Hero** | **Full-bleed studio stage with oversized split wordmark + centred WebGL sphere** — no 2-column split |
| **3D** | Three.js particle sphere (~4,400 additive points on an icosahedron lattice), Fresnel glow core, geodesic wire shell, 3D waveform ring + radial spectrum ring, drifting dust; deforms from the real master `AnalyserNode` when sound is on, breathes on a deterministic 440 Hz idle wave when off |
| **Audio** | Fully synthesised, opt-in Web Audio: 4 stems (Drums / Sub Bass / Analog Synth / Tape Texture), 32-step 112 BPM scheduler, master resonant low-pass filter driven by the X/Y pad, per-stem + master analysers; **no AudioContext exists before the first click** |
| **Palette** | Deep Studio Obsidian `#09090B` (60 %) · Crisp Ivory `#F4F4F5` (30 %, cue-sheet paper + type) · Signal Violet `#8B5CF6` + Acid Cyan `#22D3EE` (10 %) |
| **Type** | **Syne** (display, variable 400–800) · **Instrument Sans** (body/UI, variable 400–700 + italic) · **JetBrains Mono** (telemetry, variable 400–700) — 4 self-hosted WOFF2 data-URI faces in `src/assets/fonts.css` (168 kB), zero Google Fonts CDN at runtime |
| **Verification** | `kaito-verify/verify.mjs` — **185 / 185 checks passed locally** and **185 / 185 on the live csb.app URL** across 1440×900, 390×844 touch, 844×390 touch, and 1440×900 `prefers-reduced-motion`: 0 px overflow, 0 app errors, 12 Hover-Delta surfaces, Zero-CLS (0.0000) |
| **Screenshots (live URL)** | `downloads/kaito-sato-sound-live.png` (1440×900 hero) · `downloads/kaito-sato-sound-mixer.png` (1440×900 live mixer with audio on, meters active, pad dragged to 2.20 kHz / 9.8 Q) |
| **Deliverable** | Source + built `dist/` + live static sandbox; **no `.zip` archive** (as asked) |

All people, studios, films, games, awards, cue sheets, gear ownership, fees and client
names are **fictional**, written for this portfolio template. Real product names in the
gear rack (Moog, Sequential, Tascam, Genelec, etc.) are nominative references inside a
fictional studio. Fonts are SIL Open Font Licence 1.1/1.11, self-hosted as inline WOFF2.
The stylesheet and JS bundle are the only runtime assets deployed.

---

## 1. What this is

**Kaito Sato** is a fictional modular sound designer and film composer working between
Tokyo and Berlin. The site is designed as a **studio console that also works as a
portfolio**: a visitor lands on the stage, turns on sound, plays four channels of live
synthesis through a resonant filter pad, pulls six film credits horizontally, reads and
filters a production cue sheet, models a scoring scope, browses the studio and rack, then
sends a demo brief through a validated booking dialog.

The design deliberately avoids the "bg photo + rembg cutout + 6-plate grid" template
formula. Every visual is generated: WebGL for the hero, Canvas 2D for waveforms and the
oscilloscope, inline SVG for credit poster art, signal chain, icons and noise grain, CSS
for the console, glass dock, cue sheet paper and typography.

### Section map

| # | Section | ID | What it holds |
| --- | --- | --- | --- |
| 00 | Preloader | `#preloader` | `440 Hz // CALIBRATING`, canvas/SVG oscilloscope that settles from noise into a locked sine, progress bar `000% → 100%`, top/bottom shutter wipe (~0.76 s total). Skipped entirely under `prefers-reduced-motion`. |
| 01 | Hero | `#hero` | Full-bleed WebGL stage, oversized `KAITO` (solid) / `SATO` (outline) top band, frequency ruler, floating HUD chips (`OSC-1 · 440.0 Hz / IDLE CALIBRATION → ANALYSER LIVE`, `4 STEMS · 112 BPM`), tagline, Enable Sound toggle, `Open the mixer` link, 4-metric strip. |
| 02 | Live console | `#mixer` | **4-Stem Mixer** (Drums / Sub Bass / Analog Synth / Tape Texture with role=switch pads, per-stem analyser meters, ON/OFF state, trim labels), **X/Y Filter Pad** (log cut-off × linear resonance, exact RBJ low-pass response curve, crosshairs, thumb, 4 corner labels, presets Open / Warm / Submerged + Reset, arrow-key/Home/End control), **master oscilloscope** with live dB readout, D minor / 112 BPM / 440 Hz labels, master meter. |
| 03 | Reel | `#reel` | **Horizontal Reel / Film Credits Scroller**: 6 credits (`Glass Meridian`, `Silent Orbit`, `Aperture 04`, `Salt & Static`, `Lumenfall`, `After the Last Train`), each with a unique generated SVG poster (`ReelArt.vue`: orbits, ring, steps, ripple, prism, bars), role/studio/director/format, award line and tags. Desktop: sticky scroll-driven horizontal pin with counter `01 / 06`, prev/next, numbered dots, progress bar. Touch / reduced motion: native scroll-snap rail with the same controls. |
| 04 | Cue sheet | `#cues` | Crisp **ivory** production-paper band. Dark preview console with animated deterministic Canvas waveform + metadata (BPM, key, loudness, status), **hover/focus row preview**, category filters (All 8 · Film 5 · Commercial 2 · Game 1), 8-row table, and a native `<dialog>` **cue breakdown** (brief/scene, instrumentation chips, signal chain steps, stems, deliverables, mix note, waveform, 6 stat cells, "Request a brief like this" handoff). |
| 05 | Licensing & scoring tiers | `#rates` | Three tiers — **Indie Film** from $2,400, **Commercial** from $3,800 (Most booked), **Game Audio** from $5,200 — each with turnaround, best-for, 6 features, select/include control and direct brief CTA. **Scope add-ons** panel (Surround 5.1 +$650, Live players +$900, Extra stem set +$250, Trailer cut +$500, 12-month extension +$400) updates a live **estimated from** total and itemised lines; estimate CTA carries tier + add-ons into the booking dialog. |
| 06 | Studio story & gear | `#studio` | Studio quote card, 3-paragraph biography, 4 facts, 5-step career timeline, animated signal chain (`FIELD REC → MODULAR → TAPE → CONSOLE → MASTER`), filterable **gear rack** of 20 instruments across 5 categories with a sticky detail strip (hover/click a tool to read its role and note). |
| 07 | Booking band | `#book` | Large closing CTA, fictional `studio@kaitosato.audio` mailto, availability line and an outlined-text marquee (`ORIGINAL SCORE · SOUND DESIGN · MIX · MODULAR SYNTHESIS · ADAPTIVE GAME AUDIO · FOLEY`). |
| 08 | Footer | `footer` | Two-line footer: brand, 5 anchor links + Book, contact mailto, back-to-top button, fictional-template disclaimer, stack/location line. |

Overlays: **Floating glass dock** (`.dock`), **frequency-ring cursor** (`.freq-cursor`),
**CueDialog** (`[data-testid="cue-dialog"]`), **BookingDialog**
(`[data-testid="booking-dialog"]`).

---

## 2. The subject-native hero: Three.js sphere + live audio

### 2.1 `src/three/audioSphere.js`

| Part | Implementation |
| --- | --- |
| **Particle sphere** | `IcosahedronGeometry(1, 20)` desktop / detail 13 mobile (~4,400 / ~2,000 vertices), stored as normalised directions + random `aPhase` / `aSize`. A custom `ShaderMaterial` computes a per-vertex displacement from `uBass`, `uMid`, `uHigh`, a ridge term and an idle wave, adds high-frequency jitter, sizes points by distance and mixes violet → cyan → ivory. Additive blending with soft round point sprites. |
| **Glow core** | Fresnel `ShaderMaterial` sphere (scale 1.16 + bass × 0.22), additive, low alpha (`0.02 + fres × 0.30`) so the lattice stays visible instead of washing out to a flat disk. |
| **Geodesic shell** | `WireframeGeometry(IcosahedronGeometry(2.36, 2))` with vertex colours (violet/cyan by latitude), additive opacity 0.14, counter-rotates. |
| **3D oscilloscope ring** | 256-point `LineLoop` on a tilted orbit (radius 2.96). Every frame its Y and radius are rewritten from the **waveform** buffer (`sampleWaveform`: strided master `AnalyserNode.getFloatTimeDomainData`), with an echo loop at 1.055×. |
| **Radial spectrum ring** | 128-point `LineLoop` whose radius extends 0.82 units with `sampleSpectrum` (master `getByteFrequencyData`, first 320 bins remapped). |
| **Calibration circles + dust** | Two static tilted circles; 900/420 drifting additive dust points in a 3.8–11 unit shell. |
| **Signal source** | `HeroStage.vue` passes `getSignal()` → `{ active, wave, spectrum }`. When `audio.enabled` and the graph is running, audio data drives the shader and rings; otherwise `getIdleBands(t)` supplies a calm 440 Hz-derived idle sine/pulse so the scene is alive without creating an AudioContext. |
| **Camera & framing** | `PerspectiveCamera(40°)`, `baseZ = 13.4`, `baseY = 0.32` desktop. Portrait: `baseZ = max(13.4, 7.1 / (0.728 × aspect))`, `baseY = −1.65` to lift the sphere into the mobile stage above the tagline. Short landscape (`innerHeight < 560`): `baseZ = 16.6`, `baseY = 0.1`. Scroll eases the camera back and down slightly. |
| **Interaction** | Global pointer tilt (eased), canvas pointer drag imparts spin velocity, scroll adds parallax; `IntersectionObserver` pauses rendering when the hero leaves the viewport; `ResizeObserver` refits; DPR capped at 1.5 desktop / 1.35 mobile. |
| **Reduced motion** | One static frame (`renderStatic()`), no rAF loop, no pointer listeners. |
| **Fallback** | If WebGL context creation throws, `HeroStage` shows a CSS radial-gradient orb and the rest of the site is unaffected. |
| **Teardown** | Cancels rAF, disconnects observers, removes listeners, disposes every geometry/material and calls `renderer.forceContextLoss()`. |

### 2.2 `src/audio/engine.js` — the Web Audio synthesiser

**Opt-in only.** The module holds reactive state (`audio`) and plain functions. Nothing
constructs an `AudioContext` at import or load. `ensureGraph()` runs only inside
`setSound()` / `toggleStem()` — i.e. after a real click on **Enable Sound**, **Sound On/Off**,
**Enable sound** or any **stem pad**.

Signal flow:

```
Drums (scheduled synths) ─┐
Sub Bass (tri+sine) ──────┤  stem GainNode → stem AnalyserNode ─┐
Analog Synth (saw arp +  ─┤                                      ├→ masterIn
  detuned pad + delay)    │                                      │
Tape Texture (4 s noise  ─┘                                      ▼
  loop + wow/flutter + hiss)                  high-pass 24 Hz → BiquadFilter low-pass
                                                 (frequency = X, Q = 20·log10(Y))
                                                 → masterGain (0…0.85) → masterAnalyser → destination
```

| Element | Detail |
| --- | --- |
| **Tempo & grid** | 112 BPM, 16th-note steps (`step = 60 / 112 / 4 ≈ 0.1339 s`), 32-step two-bar patterns, look-ahead scheduler (`setInterval` 25 ms, schedules 0.14 s ahead using `AudioContext.currentTime`). |
| **Drums** | Kick: sine osc 158 → 46 Hz exponential pitch drop, 0.3 s decay, steps `0, 6, 8, 14, 16, 22, 24, 30`. Snare: white-noise buffer → high-pass 520 Hz → band-pass 1750 Hz, 0.17 s decay, steps `4, 12, 20, 28`. Hats: noise → high-pass 7600 Hz, every even 16th with open accents at 10 & 26 plus quiet off-beat ghosts. |
| **Sub Bass** | Triangle + sine through low-pass 240 Hz; D-minor root movement `73.42, 87.31, 65.41, 98.0 Hz` with 2–5 step envelopes. |
| **Analog Synth** | Dual detuned saw arp (D4/A4/F4/C5/E5/D5 pattern) through low-pass 2300 Hz into a feedback delay (`delayTime = 60/112 × 0.75`, feedback 0.27, wet 0.24) plus a continuous four-oscillator detuned pad (`146.83 / 220 / 349.23 / 293.66 Hz`, low-pass 760 Hz). |
| **Tape Texture** | 4-second procedural pink-noise loop with 50 Hz hum and random crackle, high-pass 150 Hz / low-pass 4200 Hz, playback-rate **wow** (0.33 Hz, ±0.012) and **flutter** (5.6 Hz, ±0.0035), plus a high-passed noise hiss layer. Buffer seam is crossfaded. |
| **Master filter** | `BiquadFilterNode` low-pass. X = logarithmic cut-off 120 Hz → 9.5 kHz (`120 × (9500/120)^x`). Y = linear Q 0.7 → 17. Web Audio interprets low-pass `BiquadFilterNode.Q` in **dB**, so the engine writes `20 × log10(Q)` while the displayed response curve uses the same Q linearly via RBJ coefficients (`src/audio/filterCurve.js`) — the drawn curve and the heard filter match. |
| **X/Y pad readouts** | Cut-off (`Hz`/`kHz`), resonance `Q`, and a "filter mood" (`OPEN AIR`, `WARM PASS`, `DEEP CUT`, `SUBMERGED` × `SOFT`, `RESONANT`, `PEAKING`) with an explanatory line. Defaults: 3.18 kHz / 4.9 Q (`padX 0.75`, `padY 0.26`). |
| **Stem toggling** | From silence, clicking a stem pad creates the context and turns on **only that stem**; Enable Sound / Sound On turns on all four stems. Toggling the last active stem off returns to STANDBY (master gain ramped to 0). Disabling sound clears all stem states. Gain changes use `setTargetAtTime(…, 0.03)`. |
| **Meters** | A 50 ms `setInterval` reads each stem `AnalyserNode` (fft 512) and the master analyser (fft 2048), computes RMS and applies time-based attack/release (`τ = 0.15 s` active, `0.055 s` when muted) so meters decay to zero even if rAF is busy. Master dB readout = `20·log10(level / 3)`, `−∞ dB` when silent. |
| **Beat pulse** | `getBeatPulse()` derives the pulse from the audio clock (`(ctx.currentTime − beatOrigin) % (60/112)`), used by the dock BPM dot; falls back to a wall-clock pulse when sound is off. |
| **Visual sampling** | `sampleWaveform(out)` and `sampleSpectrum(out)` strided/remapped reads from the master analyser (only while `enabled && ctx.state === 'running'`), feeding the Three.js rings and the mixer oscilloscope. |
| **Failure handling** | Unsupported Web Audio or a rejected `resume()` sets a friendly inline status message instead of throwing; `destroyEngine()` on app unmount clears timers and closes the context. |
| **Audio files** | None. Zero audio network requests. |

### 2.3 X/Y pad interaction

- Pointer drag with `setPointerCapture`, `touch-action: none`, live `is-dragging` glow.
- Click/tap jumps the thumb to the pointer.
- Keyboard: `tabindex="0"`, `role="slider"`, `aria-valuetext` describes both axes; ←/→ change cut-off (±0.04, Shift ±0.10), ↑/↓ change resonance, `Home` → 120 Hz, `End` → 9.50 kHz.
- Presets: **Open** (0.84, 0.22), **Warm** (0.56, 0.48), **Submerged** (0.26, 0.74), **Reset** (0.75, 0.26).

---

## 3. Palette, type and surfaces

### 60 · 30 · 10

| Role | Token | Hex | Where |
| --- | --- | --- | --- |
| **60 % Deep Studio Obsidian** | `--obsidian` | `#09090B` | page ground, hero, mixer, reel, tiers, studio, booking band, footer `#060609` |
| elevations | `--obsidian-1…4` | `#0E0E12` · `#14141A` · `#1B1B23` · `#24242E` | console panels, stem cards, cards, borders |
| **30 % Crisp Ivory** | `--ivory` | `#F4F4F5` | primary text on dark, and the entire **cue-sheet paper band** (`#F4F4F5` background with ink `#0B0B0E` text) |
| ivory steps | `--ivory-2…4` | `#D4D4D8` · `#A1A1AA` · `#7C7C88` | secondary text, labels, mono captions |
| **10 % Signal Violet** | `--violet` / `--violet-2` / `--violet-deep` | `#8B5CF6` / `#A78BFA` / `#6D28D9` | sphere core, active dock link, selected tier, Book CTA background (dark ink text), cue pills, paper-band marks |
| **10 % Acid Cyan** | `--cyan` / `--cyan-2` / `--cyan-deep` | `#22D3EE` / `#67E8F9` / `#0E7490` | primary CTAs (Enable Sound / Sound On / Send brief), live dots, waveform ring, meters, active stems, focus rings, paper-band status dots |

No pure `#000` background, no warm cream, no terracotta. Dark surfaces use translucent
linear gradients plus radial violet/cyan glows (8–20 % alpha); shadows use `rgba(3,3,6,…)`
/ `rgba(2,2,5,…)`. On the ivory cue sheet, small text uses ink `#0B0B0E` / `#27272E` /
`#4B4B57`, violet-deep `#6D28D9` and cyan-deep `#0E7490` for AA contrast.

### Type stack (self-hosted WOFF2)

| Face | Weights | Role |
| --- | --- | --- |
| **Syne** | variable 400–800 (normal) | hero wordmark, section titles, card titles, prices, tagline, quote |
| **Instrument Sans** | variable 400–700, roman + italic | body copy, nav, buttons, forms, tables, labels |
| **JetBrains Mono** | variable 400–700 | eyebrows, HUD chips, BPM, LUFS, cue IDs, chain steps, oscilloscope labels, captions |

`src/assets/fonts.css` (168 kB) contains 4 `@font-face` rules with
`data:font/woff2;base64,…` sources, generated by `kaito-work/build_fonts.py`. No runtime
font request is made by the app. `src/main.js` waits for the stylesheet `<link>` to load
and for the faces to decode before mounting (max 2.2 s guard) so the **first painted
frame** already uses the real metrics — this is what makes the Zero-CLS gate pass
(without it, the fallback→Syne swap shifted the dock and wordmark for CLS 0.029).

### Motion & focus

- Shared ease `cubic-bezier(.2,.7,.2,1)`; Hover-Delta transitions on buttons, cards, chips,
  rows, particles (GPU transforms/shadows/borders only).
- `:focus-visible` = 2 px cyan outline (3 px offset); on the ivory cue sheet it switches to
  violet-deep.
- `prefers-reduced-motion: reduce`: global animation/transition durations collapse to
  0.001 ms, `scroll-behavior: auto`, `.reveal` forced visible, preloader never rendered,
  custom cursor hidden, reel uses native rail, grid/marquee/sphere stop animating (static
  WebGL frame), while the mixer, dialogs, filters and booking form stay fully functional.
- Custom **frequency-ring cursor** (`FreqCursor.vue`): desktop fine-pointer + ≥ 1024 px
  only. Fixed dot + ring + two expanding echo rings + `440 Hz` label, lerped follow,
  grows violet over interactive elements (`is-active`), shrinks on press. Native cursor is
  restored and the ring hidden while a `<dialog>` is open (`html.has-dialog-open`).

---

## 4. Layout & responsive behaviour

| Breakpoint | Behaviour |
| --- | --- |
| **≥ 1024 px (pointer: fine)** | Full floating dock (brand, 5 magnetic links with scroll-spy + hover pull, BPM pulse, Sound toggle, Book a session), custom cursor, pinned horizontal reel with vertical-scroll translation, 2-column device/hero console layout, 4 stem strips + side readouts, 4-column gear grid, 3 tier cards. |
| **≤ 1080 px** | Dock links tighten; cue table drops Stems & Loudness columns. |
| **≤ 1023 px / touch** | Dock collapses to brand mark + BPM + Sound toggle + burger; menu opens as a glass sheet (`role="dialog"`, `aria-modal`, focus moved in, Tab trap, Escape close restores focus) with 5 big links + booking CTA. Reel switches to a native scroll-snap rail. |
| **≤ 920 px** | Section heads stack; cue preview becomes one column; cue table drops Type & Tempo/Key; gear grid 2 columns; mixer console 1 column. |
| **≤ 720 px (mobile)** | Wordmark scales to 8.6vw (no overlap/clipping at 390 or 360), HUD chips shorten (`OSC-1 · 440.0 Hz` / `112 BPM`), sphere camera reframed into the stage above the tagline, hero fits 844 px viewport, hero buttons share one row (wrap ≤ 360 px), 2×2 meta grid. |
| **≤ 640 px** | Stems become 2×2; pad readouts 2 columns + full-width mood; cue preview title reserves two lines; footer stacks; cue table drops Project (≤ 560). |
| **≤ 560 px** | Forms become 1 column; dialogs go edge-to-edge with 16 px padding; receipt rows stack; buttons full width. |
| **Short landscape (≤ 540 px height, ≥ 600 px wide)** | Hero compacts to a 394 px band on 844×390 (smaller wordmark, hidden copy, compact meta), sphere camera pulls back (`baseZ 16.6`), mixer/reel/cues scroll normally. |
| **`prefers-reduced-motion`** | Preloader skipped, cursor off, reveals visible immediately, reel native rail, no animations, static WebGL. |

Scroll offsets: sections do not set `scroll-margin`; anchor links land the section top at
the viewport top while section padding keeps headings clear of the 58 px dock. Smooth
scrolling comes from `html { scroll-behavior: smooth }` (disabled under reduced motion).
`scrollbar-gutter: stable` prevents width jumps when `<dialog>` locks scroll.

---

## 5. Component & file map

```
templates/kaito-sato-sound-vue/
├── index.html                      meta, inline obsidian bg, SVG favicon (inline), #app
├── package.json                    vue ^3.5.13 · three ^0.170.0 · vite ^5.4.21 · plugin-vue ^5.2.4
├── vite.config.js                  base './', single CSS, assetsInlineLimit 2 MB (fonts as data URIs)
├── sandbox.config.json             {"template":"static"}
├── README.md                       this file (analytic, typo-tolerant)
├── src/
│   ├── main.js                     waits for CSS + 4 font faces, then mounts Vue
│   ├── App.vue                     preloader flag, reveal observer + MutationObserver, dialog refs, data-audio-state
│   ├── assets/fonts.css            Syne + Instrument Sans + JetBrains Mono WOFF2 data URIs (168 kB)
│   ├── audio/
│   │   ├── engine.js               reactive audio state + Web Audio graph, sequencer, meters, sampling
│   │   └── filterCurve.js          RBJ low-pass magnitude + SVG curve path + formatHz
│   ├── three/audioSphere.js        Three.js hero scene (particles, core, wire, waveform/spectrum rings, dust)
│   ├── data/content.js             SITE, NAV_LINKS, STEMS, PAD_PRESETS, CREDITS(6), CUES(8), TIERS(3), ADDONS(5), TIMELINE(5), GEAR(20), BOOKING options
│   ├── components/
│   │   ├── Preloader.vue           440 Hz calibration oscilloscope + shutter wipe
│   │   ├── FreqCursor.vue          pulsing frequency-ring cursor + dialog cursor handoff
│   │   ├── SiteDock.vue            glass dock, magnetic links, scroll-spy, BPM pulse, sound toggle, mobile menu
│   │   ├── HeroStage.vue           hero markup + Three scene lifecycle + Enable Sound
│   │   ├── WaveformCanvas.vue      reusable deterministic Canvas 2D waveform (seed, bpm-independent)
│   │   ├── MixerConsole.vue        4 stems, XY pad (pointer/keyboard/presets), response curve, scope canvas
│   │   ├── ReelArt.vue             6 generated SVG credit posters
│   │   ├── ReelScroller.vue        pinned scroll-driven / native reel, controls, dots, progress
│   │   ├── CueSheet.vue            preview console, filters, table, hover/focus preview
│   │   ├── CueDialog.vue           modal cue breakdown + request-brief handoff
│   │   ├── LicensingTiers.vue      3 tiers, add-on checkboxes, live estimate
│   │   ├── StudioStory.vue         bio, quote, timeline, signal chain, gear filter + detail
│   │   ├── BookingBand.vue         closing CTA + marquee
│   │   ├── BookingDialog.vue       validated booking form + demo receipt
│   │   └── SiteFooter.vue          two-line footer + back to top
│   └── styles/
│       ├── base.css                tokens, reset, typography, buttons, chips, reveal, cursor, preloader
│       ├── dock.css                floating glass dock, magnetic links, mobile menu
│       ├── hero.css                full-bleed stage, wordmark, HUD, scrim, responsive hero
│       ├── mixer.css               console layout, stems, meters, XY pad, readouts, scope
│       ├── reel.css                pinned rail, cards, SVG art animations, dots/progress
│       ├── cues.css                ivory paper band, preview console, table, filters, responsive columns
│       ├── tiers.css               tier cards, add-on grid, estimate
│       ├── studio.css              quote, prose, timeline, signal chain, gear rack
│       ├── dialogs.css             native dialog modals, cue breakdown, booking form + receipt
│       └── footer.css              booking band, marquee, footer
├── dist/                           built static bundle (4 files: index.html, JS, CSS, sandbox.config.json)
└── (kaito-verify/, kaito-work/ live at workspace root — not part of the template source)
```

Supporting workspace folders:

- `kaito-work/build_fonts.py` — fetches the 3 families' latin variable WOFF2 from Google Fonts
  once at build time and writes the data-URI `fonts.css`.
- `kaito-verify/` — `verify.mjs` (Playwright suite), `deploy.py` (Define API deploy →
  `deploy.json`), `capture-live.mjs` (live screenshots), debug probes, `verify-local.json`
  / `verify-local.log`, `verify-live.json` / `verify-live.log`, `shots/`.

---

## 6. Engineering notes (things that took care)

1. **Zero-CLS font boot.** Vite emits the module script before the stylesheet link, so
   `fonts.load()` at module evaluation time could resolve before `@font-face` existed and
   the app painted once in fallback metrics (CLS 0.029). `main.js` now waits for the
   stylesheet `<link>` load, then `document.fonts.load()` for the four used faces, then
   mounts; `index.html` carries an inline `#09090B` background so there is no white flash
   while waiting. Measured CLS: **0.0000** at load and through the full run.
2. **Web Audio low-pass Q is in dB.** `BiquadFilterNode.Q` is interpreted in dB for
   low-pass/high-pass filters; the pad stores linear Q (0.7–17). The engine converts
   `Q_dB = 20·log10(Q)` so the RBJ curve drawn on the pad is the response that is heard.
3. **Meter decay independent of rAF.** WebGL under software rasterisation (headless
   Chromium) lowers frame rate. Meters therefore run on a 50 ms timer with exponential,
   time-based release so they settle to 0 reliably when muted and read live RMS while on.
4. **AudioContext strictly on gesture.** `data-audio-created="false"` / `data-audio-state="off"`
   on `.app` before the first click, asserted by the suite.
5. **Pinned horizontal reel.** `ReelScroller` measures `track.scrollWidth − viewport.width`,
   sets the wrapper height to `innerHeight + maxScroll`, and on scroll maps progress
   `p = clamp(−wrapperRect.top / maxScroll, 0, 1)` to `translate3d(−p·maxScroll, 0, 0)`
   with `position: sticky; top: 0` inside. Media-query driven (`min-width: 1024px` and
   `prefers-reduced-motion: no-preference`); otherwise the same track becomes a native
   `overflow-x: auto; scroll-snap-type: x mandatory` rail. `:has()` removes the section's
   vertical padding only while pinned.
6. **No layout shift from hover previews.** The cue preview title reserves two lines
   (`min-height: 2.1em`) and the gear detail paragraph reserves two lines desktop / three
   lines mobile, so hovering rows or tools swaps text without moving anything below.
   Hover/selection changes otherwise use transforms, colours, shadows and opacity only.
7. **Dialog handling.** Native `<dialog>` + `showModal()` for focus trapping and Esc;
   `@click` backdrop close (`event.target === dialog`); `html.modal-open` locks background
   scroll; `FreqCursor` observes `[open]` attributes to restore the native cursor while a
   modal is open; focus returns to the exact trigger on close; cue→brief handoff skips
   restoring focus to the cue dialog so the booking dialog keeps its own focus.
8. **Forms.** Custom validation (no native tooltips): 7 fields, inline errors with
   `aria-invalid` + `aria-describedby`, an error-count alert, focus moved to the first
   invalid field, values preserved on "Edit brief", receipt with `KS-2026-####` reference.
   The form never sends or stores anything (explicitly stated in the UI).
9. **Static text-only deploy.** `dist/` has 4 text files (≈ 937 kB chars): `index.html`,
   one `assets/index-*.js` (~685 kB incl. Vue + Three.js + app), one `assets/style-*.css`
   (~250 kB incl. inline fonts), `sandbox.config.json`. No `package.json` is uploaded (the
   static Define API treats a package file as a bundler project), relative `base: './'`.
10. **Reduced motion is not a dead mode.** Preloader/cursor/continuous animations stop,
    but audio, pad, reel rail, cue dialog, filters, tiers and the full booking validation
    run unchanged and are asserted.
11. **Dialogs, menus and rows are keyboard accessible.** Enter/Space on cue rows, Esc on
    both dialogs and the mobile menu, Tab trap in the mobile menu, arrow/Home/End on the
    XY pad, native switches (`role="switch"` + `aria-checked`) for stems, native
    checkboxes for add-ons and consent (visually custom, focus ring preserved).

---

## 7. Verification

Script: `kaito-verify/verify.mjs` (Playwright + headless Chromium, SwiftShader WebGL,
`--disable-features=AudioServiceOutOfProcess` so the shared container's flaky out-of-process
audio service does not break deterministic Web Audio tests). Run:

```
# local (serves templates/kaito-sato-sound-vue/dist on :4483)
./kaito-verify/run.sh verify.mjs                    # TAG=local

# live
URL=https://6zxcsx.csb.app/ TAG=live ./kaito-verify/run.sh verify.mjs
```

| Config | Viewport | Result |
| --- | --- | --- |
| Desktop | 1440 × 900, mouse/fine pointer | **109 / 109 checks passed** (local & live) |
| Mobile | 390 × 844, touch + mobile emulation | included in the touch/reduced 76 — **all passed** |
| Landscape | 844 × 390, touch + mobile emulation | **all passed** |
| Reduced motion | 1440 × 900, `reducedMotion: 'reduce'` | **all passed** |
| **Total** | | **185 / 185 local** · **185 / 185 live** (0 failures) |

What the 185 checks cover:

- **Preloader**: present at load, contains `440 Hz // CALIBRATING`, removed after the
  shutter wipe; absent under reduced motion.
- **No autoplay / privacy**: `data-audio-created="false"` and `data-audio-state="off"`
  before any click; zero third-party font / CDN requests from the app (the live csb.app
  host banner injects its own Inter font and "Open Sandbox" watermark script; those host
  requests/console lines are filtered only in live mode and documented, not app code).
- **Hero / WebGL**: canvas has a WebGL context at > 800×600; wordmark spans do not overlap
  and remain inside the viewport at 1440, 390, 844 and reduced; hero ≥ 880 px desktop,
  844 px on mobile, 394 px on 844×390; no horizontal overflow.
- **Cursor**: hidden until pointer move, follows with `translate3d`, `is-active` over
  buttons, disabled on touch / < 1024 / reduced, yields to native cursor while a dialog is
  open.
- **Dock**: 5 magnetic links (proximity transform asserted), live BPM readout, explicit
  Sound on/off toggle, scroll-spy marks Mixer active after navigation, Book opens the
  dialog, footer/Booking band CTA opens the dialog, mobile burger opens a focus-moving
  dialog-menu, Escape closes and returns focus, menu link scrolls to Cues, menu Book opens
  booking.
- **Hero audio sync**: Enable Sound creates the context (`state on`), turns on all stems,
  updates hero button label, dock Sound On (`aria-pressed=true`), HUD → `ANALYSER LIVE`;
  second click returns to idle/off.
- **Mixer & Web Audio**: clicking Sub Bass pad from silence starts only Sub (sub meter >
  0.04, others < 0.01); toggling drums/sub independently; Mute all → STANDBY, all stems
  off, master `−∞ dB`, meters decay < 0.02; Enable sound → all four stems on, all four
  real-time meters > 0.02, live dB readout; XY pad drag updates cut-off/resonance to
  expected values (x 0.66 → ≈ 2.15 kHz, y 0.70 → ≈ 12.1 Q), moves thumb/crosshair/curve/
  aria, `is-dragging` toggles, mood changes; keyboard arrows/Home/End; preset Submerged =
  374 Hz / 12.8 Q active; Reset = 3.18 kHz / 4.9 Q; dock mute/unmute; touch run repeats
  synth-only start + meter + pad drag + mute.
- **Hover-Delta** (12 surfaces, computed style/rect must differ after hover): dock nav
  link, hero Enable Sound, hero ghost link, stem pad, mixer power pill, preset chip, reel
  credit card, cue filter chip, cue row, tier card, add-on label, gear item — all pass on
  desktop.
- **Reel**: 6 cards, 6 dots, 01/06 start, prev disabled; pinned mode on desktop: pin
  wrapper > 1200 px, vertical scroll translates the track and updates counter/progress,
  Next advances, dot 06 jumps to 06/06 with Next disabled, Prev steps back; touch and
  reduced use native rail, scrollLeft updates to 06/06, dots/Next navigate; rail scroll
  width > client width; card fits touch viewport.
- **Cue sheet**: 8 rows, initial preview, hover CS-03 previews title/metadata, filters
  Film 5 / Game 1 (auto-selects Storm State) / Commercial 2 / All 8; row click opens modal
  cue breakdown (6 stats, 4 instrumentation, 3 stems, 4 chain steps, 3 deliverables,
  waveform canvas, scene/note text, no horizontal overflow), Escape closes and focus
  returns to the row button, X button closes, "Request a brief like this" hands off to
  BookingDialog with CS-04 reference + Commercial preselected + brief prefix; touch opens
  the dialog inside the viewport.
- **Tiers**: 3 cards, Commercial default $3,800; Indie $2,400; +Surround +Live players =
  $3,950 (3 lines, "2 add-ons"); unchecking drops correctly; Game $5,200 + players $900 =
  $6,100, +Trailer = $6,600; estimate CTA and tier CTA pass tier + add-ons + project type
  into booking context.
- **Studio & gear**: 5 timeline items; 20 gear tools; Synths filter → 4, detail changes;
  clicking Prophet-6 updates detail; All → 20 keeps selection; touch Mics filter → 4.
- **Booking dialog**: modal open from dock, focus on name; empty submit → 7 inline errors
  + "Please fix 7 fields below." + focus first invalid + `aria-invalid`; invalid email
  rejected; valid form + consent → receipt with `KS-2026-\d{4}`, name/email/type/timeline/
  budget/brief echoed, no horizontal overflow; Edit restores values; Done/close returns
  focus to dock trigger; backdrop click closes; Escape closes; reduced motion validation
  works.
- **Footer**: 2 rows, 5 nav links + mailto; back-to-top reaches scrollY < 60.
- **Reveals & overflow**: after scrolling through all sections every `.reveal` is visible
  (`opacity 1`); `documentElement.scrollWidth − innerWidth ≤ 0` at load and at the end of
  every config; cue table inner overflow ≤ 1 px on touch/landscape; dialog scrollWidth ≤
  clientWidth.
- **Zero-CLS**: PerformanceObserver layout-shift (excluding recent input) < 0.01 — measured
  0.0000 at load and 0.0000 at the end of the desktop run, and < 0.01 on touch & reduced.
- **App errors**: 0 page errors, 0 app console errors on every config (local & live; the
  csb.app host's phishing-check 400/CORS and banner font are excluded only in live mode).

Screenshots captured from the live URL via `kaito-verify/capture-live.mjs`:

- `downloads/kaito-sato-sound-live.png` — 1440×900 hero at scroll 0, preloader gone,
  custom cursor hidden for a clean plate.
- `downloads/kaito-sato-sound-mixer.png` — 1440×900 mixer console framed under the dock
  with **Sound On / ENGINE LIVE**, all four meters live (levels 0.18–0.24 at capture),
  X/Y pad dragged to **2.20 kHz / 9.8 Q · DEEP CUT · RESONANT**, real post-filter master
  waveform on the oscilloscope and the frequency-ring cursor parked on the pad.
- Extra local probes live in `kaito-verify/shots/` (`probe-desktop-*`, `probe-mobile-*`,
  `probe-landscape-*`, `audio-*`, `live-*`).

Report files: `kaito-verify/verify-local.json` + `verify-local.log` (185 / 185) and
`kaito-verify/verify-live.json` + `verify-live.log` (185 / 185). Deploy record:
`kaito-verify/deploy.json` (`sandbox_id: 6zxcsx`, 4 files, 936,778 chars).

---

## 8. 5-minute remix guide

This template is built around a **Creator / Sound Designer** archetype, but the structure
carries over to any sound-adjacent or creator practice with a data swap in
`src/data/content.js` and a few copy lines:

| Swap to | Change in `content.js` / copy | Keep |
| --- | --- | --- |
| **Music producer / beatmaker** | Change `SITE`, STEMS names (e.g. 808 / Keys / Vocal Chop / Vinyl), credits → releases, cue sheet → tracklist, tiers → beat licence tiers (Lease / Exclusive / Custom). Adjust `engine.js` patterns for a different BPM/key. | Mixer, XY pad, reel, cue sheet, tiers, booking |
| **Podcast / audio drama studio** | Credits → seasons/episodes, cue sheet → episode cue log, tiers → episode edit / sound design / full season, add-ons → music bed, multiple voices, audiogram cut. | Hero sphere, mixer, dialogs |
| **Film school / director** | Hero tagline → director statement, studio → process, reel → film reel/portfolio, tiers → production & post packages. | Reel, cue sheet, gear/process |
| **Sound installation artist** | Credits → exhibitions/installations, cue sheet → installation cue list, tiers → commission tiers (gallery / public / permanent), add-ons → sensors, multichannel mix, touring. | WebGL sphere, mixer, studio story |
| **Game audio designer** | Already supported: Game Audio tier + adaptive cues. Swap credits for shipped titles, gear cards for SFX categories (Magical / UI / Ambience / Weapons). | Web Audio engine, adaptive states |
| **Brand / commercial composer** | Credits → campaigns, cue sheet → 15s/30s/60s cuts, tiers → single / campaign / retainer with buyout options. | Tiers + estimate, booking form |
| **Foley artist** | Stem names → Footsteps / Cloth / Props / Ambience; gear → microphones/recorders; tiers → per-shoot-day / per-reel / library. | Mixer visual language, studio/gear |

Quick swap checklist:

1. `src/data/content.js` — `SITE` (name, role, locations, email, bpm), `NAV_LINKS` labels
   if section names change, `STEMS`, `PAD_PRESETS`, `CREDITS`, `CUES`, `TIERS`, `ADDONS`,
   `TIMELINE`, `GEAR`, booking options.
2. `index.html` — title, description, theme color, favicon SVG.
3. `src/audio/engine.js` — `TRIM` levels, `KICK_STEPS`, `SNARE_STEPS`, `SUB_NOTES`,
   `MELODY`, `audio.bpm` default, cutoff/resonance bounds.
4. `src/styles/base.css` — the CSS custom properties at `:root` (palette, fonts, radius).
   If you change display font, update `main.js` `faces` list and regenerate
   `src/assets/fonts.css` with `kaito-work/build_fonts.py`.
5. `src/three/audioSphere.js` — `detail`, `radius`, point colours (`VIOLET`, `CYAN`),
   idle bands.
6. Rebuild (`npm run build`), redeploy `dist/` as static files (`sandbox.config.json`
   `{"template":"static"}`, no `package.json`).

---

## 9. Credits, licences & honesty notes

- **Fictional content**: Kaito Sato, all studios (Lantern Tide Films, Orbital Pictures,
  Northbound Athletic, Tidewater Docs, Hollow Lantern Games, Kumo House), films, games,
  directors, awards, cue sheets, prices, timelines and email are invented for this
  portfolio template. No real person, client, festival, studio or fee is represented.
- **Gear names**: real instruments and tools (Moog, Sequential, Soma, Roland, Tascam,
  Teac, Chandler Limited, Warm Audio, Genelec, Sennheiser, Coles, Sound Devices, Ableton,
  Reaper, FabFilter, Valhalla DSP, Make Noise, Mutable Instruments, Intellijel, Strymon)
  appear as nominative references describing a fictional studio rack; no endorsement,
  affiliation or sponsorship is implied.
- **Fonts**: Syne (Bonjour Monde, SIL OFL 1.11), Instrument Sans (Rodrigo Fuenzalida, SIL
  OFL 1.1), JetBrains Mono (JetBrains, SIL OFL 1.1). Latin variable subsets, self-hosted
  as WOFF2 data URIs.
- **Media**: no photographs, no raster images, no audio files, no external media. All
  imagery is WebGL, Canvas 2D or inline SVG generated at runtime.
- **Privacy**: no cookies, no analytics, no external requests from the app; audio is
  generated locally and stops when the tab closes. The booking form is a demo — it
  validates locally, displays a receipt, sends nothing and stores nothing.
- **No `.zip`** was created for this delivery (as instructed); source, built `dist/`,
  verification artefacts and screenshots are listed above.

---

## 10. Search keywords, typo aliases & discovery terms

> Dense keyword block for main-site search indexing — includes common misspellings,
> adjacent roles, synonyms and a few non-English terms. Lower-case on purpose.

kaito sato, kaito sato portfolio, kaito sato sound, kaito sato sound designer, kaito
sato composer, kaito sato vue, kaito sato template, kaito sato modular, kaitosato,
kaito-sato-sound-vue, creator portfolio, creator portfolio template, sound designer
portfolio, sound designer portfolio template, film composer portfolio, composer
portfolio, music composer portfolio, modular sound designer, modular synth portfolio,
sound design portfolio, audio portfolio, music portfolio template, musician portfolio,
producer portfolio, beatmaker portfolio, foley portfolio, podcast audio portfolio, game
audio portfolio, interactive audio portfolio, creative portfolio template, dark
portfolio template, single page portfolio, vue portfolio, vue 3 portfolio, vue3
portfolio, vue js portfolio, vuejs portfolio, vue vite portfolio, vue 3.5 portfolio,
vite 5 portfolio, vite template, three.js portfolio, threejs portfolio, three js hero,
webgl portfolio, webgl hero, three.js audio visualizer, audio visualizer, audio reactive
sphere, particle sphere, particle globe, audio reactive particles, 3d oscilloscope, 3d
waveform, waveform ring, spectrum ring, fresnel shader, glsl shader sphere, geodetic
wireframe, three js sphere, web audio api, web audio synthesizer, web audio synth,
webaudio, browser synthesizer, synth in the browser, in-browser synth, 4 stem mixer, four
stem mixer, 4-stem mixer, four-stem mixer, live mixer, online mixer, web mixer, stem
mixer, stem toggles, stems, drums stem, sub bass stem, analog synth stem, tape texture
stem, tape texture, tape saturation, wow and flutter, tape hiss, analog pad, saw arp,
synth arp, 808 kick, drum synthesis, noise snare, hi-hat synthesis, sub bass synthesis,
oscillator, lowpass filter, low pass filter, resonant filter, biquad filter, biquad
filter q db, filter curve, frequency response curve, cutoff, cut-off, resonance, x y
pad, xy pad, x/y pad, xy filter pad, filter pad, touch pad, kaoss pad style, synth
control pad, bpm, 112 bpm, 440 hz, 440hz calibration, calibrating, sine wave lock,
audio context, audiocontext, opt-in audio, no autoplay, sound on off, sound toggle,
mute, live meters, vu meter, audio meter, level meter, analyser node, analysernode,
frequencyspectrum, master oscilloscope, oscilloscope, osciloscope, osciloscópio,
osilloscope, oscilloscope canvas, waveform canvas, canvas waveform, audio preview,
hover preview, hover waveform, cue sheet, cue-sheet, cues, cue breakdown, film credits,
reel, film reel, horizontal reel, horizontal scroller, horizontal scroll gallery, pinned
horizontal scroll, sticky horizontal scroll, scroll gallery, credit scroller, credits
scroller, sticky scroll, scroll snap rail, film credits scroller, poster cards, svg
poster art, generative svg art, licensing tiers, scoring tiers, pricing tiers, tier
cards, indie film composer, indie film score, commercial sound design, commercial
composer, brand film music, game audio, adaptive score, adaptive music, adaptive game
audio, fmod, wwise, unity audio, audio licensing, sync licence, sync license, buyout,
licensing estimate, scope add-ons, add-ons, add-ons calculator, budget estimate,
pricing estimate, studio story, studio gear, gear rack, gear list, modular rack, eurorack,
synth rack, music gear, studio timeline, career timeline, signal chain, field recording,
composer bio, studio about, booking dialog, booking form, scoring brief, project brief,
contact dialog, form validation, dialog form validation, native dialog element, modal
dialog, accessible dialog, focus trap, focus return, escape close, backdrop close,
floating dock, floating navbar, glassmorphic navbar, glass dock, magnetic links,
magnetic nav, scroll spy, active nav link, bpm readout, sound toggle in nav, mobile
menu, mobile drawer, burger menu, full screen menu, custom cursor, frequency ring
cursor, pulsing ring cursor, custom pointer, preloader, audio preloader, oscilloscope
preloader, shutter wipe, 440 hz preloader, reveal animations, scroll reveal, hover
delta, hover-delta, zero cls, zero cumulative layout shift, cls 0, layout shift, no
layout shift, reduced motion, prefers-reduced-motion, accessible, a11y, aria, keyboard
accessible, keyboard xy pad, aria-valuetext, role switch, focus visible, semantic
html, responsive, mobile responsive, tablet responsive, landscape responsive, 1440x900,
390x844, 844x390, dark theme, studio obsidian, deep studio obsidian, signal violet,
acid cyan, crisp ivory, obsidian violet cyan, violet cyan dark palette, syne font,
instrument sans, jetbrains mono, self-hosted fonts, self hosted woff2, data uri fonts,
no google fonts, no cdn, no external requests, no cookies, no images, canvas only, svg
only, no photos, no cutout, no photo grid, vue 3.5, vue 3.5.48, vite 5.4, vite 5.4.21,
three.js 0.170, three 0.170, @vitejs/plugin-vue, script setup, composition api, sfc,
single file component, reactive audio state, codesandbox, csb.app, code sandbox,
codesandbox define api, static deploy, static hosting, sandbox.config.json, dist,
single page application, spa, no router, no pinia, no vuetify, no ui framework, zero
dependency runtime, zero-dependency components, performance, 60fps, gpu transforms,
prefers reduced motion, fallback orb, webgl fallback, fictional portfolio, portfolio
demo template, sound designer website, composer website, musician website, music
website template, audio engineer website, sound artist website, recording studio
website, post-production portfolio, film sound portfolio, sonic branding portfolio,
sound branding, motion and sound portfolio, creative technologist portfolio,
interactive sound portfolio, sound art portfolio, generative art portfolio, media art
portfolio, multimedia portfolio, audiovisual portfolio, portfolio for composers,
portfolio for sound designers, portfolio for producers, portfolio for musicians,
portfolio for film students, portfolio for game audio designers, portfolio for
foley artists, portfolio for podcasters, 音效设计师, 作曲家, 配乐, 声效设计, 声音设计,
作曲家作品集, 作品集模板, サウンドデザイナー, 作曲家ポートフォリオ, 音響デザイナー,
ポートフォリオ, サウンドデザイン, 작곡가, 사운드 디자이너, 포트폴리오, 음악 포트폴리오,
diseñador de sonido, compositor de bandas sonoras, portfolio de sonido, portafolio de
música, compositor de cine, diseñador de audio, compositeur de musique de film,
ingénieur du son, portfolio sonore, créateur audio, Komponist, Sounddesigner,
Musikportfolio, Tonstudio, tontechniker, compositore di colonne sonore, sound designer
portfolio italiano, compositor de trilhas sonoras, portfólio de som, música para
cinema, templete, template, tempelate, templet, templat, templte, templayt, temlpate,
tempalte, templlate, tempplate, portofolio, portfolo, portfoli, protfolio, portofilio,
portfoloio, portiflio, porfolio, portfoloi, portfolium, portofilo, portfoilo, sound
desinger, sound disigner, sounddesinger, sounddesign, sound-desing, sound desgn, sound
designr, snd designer, composer portfolioo, componer, composser, composr, compuser,
composser portfolio, muscian, musican, musisian, musican portfolio, synthasizer,
syntesizer, synthesizer, synthasiser, synthetizer, osciloscope, osilloscope,
osciloscope, oscilliscope, osciloscópio, wavefrom, wave form, waveform, wavefourm,
reel scroller, reel scroler, cue sheat, cuesheet, cuesheet template, licensing teirs,
tier pricing, priceing, pricing table, addons, add ons, mixxer, mixser, mixer ui, audio
ui, synth ui, daw ui, daw template, console ui, studio console ui, sound console, audio
console, mixing console, mixing desk, channel strips, channel strip, meter bridge,
oscilloscope display, signal flow, input output, master bus, lowpass, highpass,
bandpass, lfo, wow flutter, patch bay, modular patching, cable patching, eurorack
portfolio, berlin studio, tokyo composer, film composer tokyo, sound designer berlin,
sound designer tokyo, vue sound template, vue audio template, three js audio template,
web audio template, sound designer vue template, film composer vue template, creator
vue template, music portfolio vue 3, audio portfolio vue 3, threejs web audio vue,
interactive portfolio for sound designers, vue 3 three.js web audio, sound designer
landing page, composer landing page, music producer landing page, creative audio
landing page, kaito sato sound vue template, kaito sato portfolio template, kaito sato
3d interactive sound portfolio.
