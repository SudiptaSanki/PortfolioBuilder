# Driftwave Synth — Template #179

**A complete, usable sound design studio profile and interactive four-stem remix console, with a live reactive Three.js r170 / GLSL sound stage. Strictly muted on load: no audio is created, scheduled or played until you press Play.**

| | |
| --- | --- |
| **Template** | #179 — Driftwave Synth (driftwave-remix-nextjs) |
| **Live preview** | https://9y4tvp.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/9y4tvp |
| **Sandbox ID** | `9y4tvp` |
| **Stack** | Next.js 15.5.31 App Router (`output: 'export'`) · React 19.1.1 · Three.js r170 · lucide-react 0.469 |
| **Source folder** | `templates/driftwave-remix-nextjs/` |
| **Static export** | `templates/driftwave-remix-nextjs/out/` (21 text files, ~1.60 M chars, zero binaries) |
| **Brand** | Driftwave Synth — fictional sound design studio of Ines Varga, Porto |
| **Mood / era** | Obsidian studio rack, luminous electric accents, late-night synth lab |
| **Primary keywords** | sound design studio, composer portfolio, remix console, four-stem mixer, Web Audio synthesizer, 3D audio visualizer, stem pack licensing, custom score inquiry |

---

## 1. What this is

Driftwave Synth is a working, single-page studio profile for a fictional sound designer and composer — **not** a static poster. A visitor can:

1. **Watch and drag a live 3D sound sculpture** that reacts to tempo, scene presets and four audio stems (Three.js r170, custom GLSL displacement and emissive bands, planar reflection, 64-bar frequency crown).
2. **Play a real procedural synth engine** (Web Audio API — oscillators, filtered-noise drums, biquad filters, feedback delay, generated convolution reverb) and operate a **4-stem tactile remix deck**: Drums, Bass, Pad, Lead, each with Mute, Solo, a level fader and a rotary cutoff knob. Three scene presets — *Night Drive*, *Glass Echo*, *Peak Pulse* — change tempo, key, stem levels, filter positions, audio program and stage lighting together.
3. **Read the studio profile**: owner, city, working since, session hours, delivery formats, studio email, and five selected credits for fictional clients (Kiteboat Games, Fieldnote Films, Northline Rail, Orbital Field, Papergrain Books).
4. **Check real commercial terms**: three services with from-prices and inclusions, plus a four-tier licensing ladder (personal, single release, studio/sync, exclusive buyout) written in plain language.
5. **Browse a six-release archive** (original EPs DW-EP-01 … DW-EP-06) that open native `<dialog>` sheets with tracklist, BPM/key, delivery specs and exact license terms — and an **“Audition in the deck”** action that loads the release’s scene into the mixer.
6. **Send a practical booking brief**: validated form (name, email, project, service, budget, tempo, deadline, brief, stem checkbox) that generates a deterministic `DW-26-####` reference, builds a complete `mailto:` draft to `studio@driftwavesynth.example`, and offers one-tap **Copy email**.

Everything visible is fictional and original: names, client list, catalog codes, copy, cover art (generative SVG) and sound (synthesised live). Nothing is fetched at runtime — fonts are inlined WOFF2 data URIs and there are no image or audio files.

> Design inspiration note: the brief references the December 2026 FWA winner *REMIX LAB — Drive the Sound*. This build takes only the high-level idea of “drive the sound with a reactive stage + remix deck” and rebuilds it as an original studio profile with its own brand, layout, copy, scene presets, audio programs, palette and 3D sculpture. No source names, copy, art or assets were copied.

---

## 2. Strictly muted on load (audio guarantee)

- The `DriftwaveAudio` class **does not touch `AudioContext` in its constructor**. The context, graph and every node are built lazily inside `_build()`, called only from `start()` — i.e. on the first click of **Play** (header or deck).
- Before Play: `data-playing="false"`, `data-audio="idle"`, `window.__dwAudioBuilt` is `undefined`, and the stage is driven by a deterministic **simulated tempo clock** (`lib/energy.js`) so the sculpture still breathes.
- **Play** calls `ctx.resume()`, ramps the master from silence (0 → 0.78 over 90 ms) and starts the 30 ms lookahead 16th-note scheduler. **Mute** ramps the master to zero, stops scheduling and suspends the context after 700 ms.
- All hover states are decorative only; hovering Play never creates audio.

### Signal flow (`app/lib/audioEngine.js`)

```
 voices (kick · snare · hat · saw/sine bass · detuned pad · square/triangle lead)
   │
   ├─▶ stem input ─▶ gain ─▶ biquad lowpass (cutoff) ─▶ bus gate (mute/solo) ─┐
   ├─▶ pad / lead sends ─▶ dotted-eighth delay (feedback 0.36 + lowpass) ────▶ mix
   ├─▶ pad / lead sends ─▶ convolver reverb (generated 2.6 s stereo impulse) ─▶ mix
   │
 mix ─▶ DynamicsCompressor (-16 dB, 5:1) ─▶ master out ─▶ AnalyserNode (FFT 512) ─▶ destination
```

- **Drums** — sine kick with 158→46 Hz pitch drop + noise click; band-passed noise snare with triangle body; high-passed noise hats (closed/open).
- **Bass** — detuned saw + sine sub through per-note envelope.
- **Pad** — two saws (±7 cents) + triangle per chord note, slow attack, 0.7 s release, reverb send 0.42.
- **Lead** — square + triangle arp with dotted-eighth delay send (0.40) and light reverb.
- **Cutoff mapping** — each stem maps 0–100 % to `cutMin · (cutMax/cutMin)^cut`: Drums 220 Hz–11 kHz, Bass 70 Hz–9 kHz (Q 2.2), Pad 160 Hz–10.5 kHz, Lead 260 Hz–12 kHz (Q 1.6).
- **Solo/mute logic** — `audible = anySolo ? (solo && !mute) : !mute` (`audibleMap()` in `data/content.js`). A muted solo stem is silent.
- **Analysis** — when the engine is running, `DriftwaveAudio.sample()` maps `AnalyserNode.getByteFrequencyData` (256 bins) to 64 log-ish bands plus bass/mid/high/beat/level energies that the stage consumes.

### Scene presets

| Scene | BPM | Key | Audio program (16 steps) | Stage accents (A/B/C) | Character |
| --- | --- | --- | --- | --- | --- |
| **Night Drive** | 96 | A minor | Dub four-on-the-floor, round bass, 2 chord variants per bar, sparse lead | Teal / Violet / Tangerine | Slow, wide, patient |
| **Glass Echo** | 116 | D dorian | Light kit, long bass notes, 5-note pad chords, 8th-note arp with long delay | Violet / Teal / Chalk | Airy, bright, echoing |
| **Peak Pulse** | 128 | F# minor | Kick + pickup, 16th hats, rolling offbeat bass, chord stabs, 16th pluck arp | Tangerine / Teal / Violet | Full energy, open filters |

Selecting a scene sets tempo, stem gains, cutoffs, mute/solo reset, the audio program and the 3D palette together (scene cards show `aria-pressed`).

---

## 3. The reactive 3D stage (`app/lib/scene.js`)

- **Faceted harmonic torus knot** — `TorusKnotGeometry(1.06, 0.36, 84, 8, 2, 3)` converted to non-indexed flat facets, `MeshPhysicalMaterial` (metalness 0.82, roughness 0.24, clearcoat 1, iridescence 1.0 / IOR 1.55). GLSL injected via `onBeforeCompile`: vertex displacement along face normals driven by `uBass / uBeat / uMid / uTime`, fragment emissive bands mixing `uColA → uColB` plus a `uColC` beat spark.
- **Faceted core** — icosahedron that scales and glows with beat + bass and spins with highs.
- **64-bar frequency crown** — `InstancedMesh` ring (radius 2.52) whose bar heights follow a smoothed 64-band spectrum; colours run A→B→C around the ring and brighten on the beat; the crown rotates slowly.
- **Two tilted halo rings** + **two glowing floor rings** scaled per viewport.
- **Planar reflection stage** — `Reflector` (three/addons, 768² render target, clipBias 0.004, multisample 0) under a translucent radial gloss plane (`toneMapped: false`, `fog: false`) so reflections fade into the exact background colour without a horizon seam; the backdrop plane, fog and clear colour share `#101219`.
- **Additive dust** — 360 GPU points with a small custom shader (twinkle + beat lift).
- **Procedural HDRI** — `PMREMGenerator.fromScene` over an env scene of emissive softbox panels (teal left, violet right, tangerine front, blue-white back, white top) — zero network fetches.
- **Lights** — hemisphere + key directional + three rim point lights (A/B/C) whose intensity pulses with beat, bass, mid and high.
- **Input** — pointer drag orbits the sculpture (`rotY += dx·0.0075`, `rotX ±0.38/0.46`, `touch-action: pan-y` so vertical scrolling still works on phones); mouse hover adds a small parallax; camera breathes with the bass.
- **Framing** — four responsive camera setups in `resize()`: portrait phone (`aspect < 0.72`, fov 54, dist 11.0, group 0.72), tablet portrait, short landscape (`h < 560`, dist 10.6), desktop (fov 42, dist 8.0, group 0.85).
- **Reduced motion** — `prefers-reduced-motion: reduce` stops the RAF loop after a single static frame (`STATIC_T = 4.6 s` of the simulated clock) and redraws one frame (`renderOnce()`) whenever a scene, stem, BPM or drag changes.
- **Fallback & resilience** — `?no3d=1` (or no WebGL) mounts `lib/fallback2d.js`, a Canvas 2D visualizer with the same 64-band + energy interface (radial bars, faceted body, core, halo ellipses, floor glow, drag rotation). A `webglcontextlost` handler swaps the live Three.js stage for the 2D fallback without a reload (`data-render="canvas2d-lost"`).
- **Performance** — `ResizeObserver` sizing, DPR capped at 1.6, rendering skipped while the hero is offscreen (`IntersectionObserver`), all geometries/materials disposed on unmount.

---

## 4. Page architecture (connected single scroll)

| # | Section | What it does |
| --- | --- | --- |
| 0 | **Top bar** (fixed) | Wordmark · `BPM 96 / 116 / 128` segmented control · `Play / Mute` primary button · `Mixer` anchor. Nothing else. |
| 1 | **Hero — reactive stage** | Full-bleed 3D/2D canvas, headline “Drive the sound.”, live state readout (scene, tempo, engine state, audible stems), “Open the remix deck” scroll cue. |
| 2 | **Client credits band** | “Selected work for” + five fictional clients. |
| 3 | **The studio** (`#studio`) | Profile copy, pull quote, facts grid (based, since 2017, sessions, delivery, languages, email) and selected credits table with roles. |
| 4 | **The remix console** (`#mixer`) | Three scene cards, Play/Mute engine button with engine note, four stem strips (state label, 7-bar CSS meter tied to BPM, level fader, cutoff knob, Mute/Solo), deck footnote. |
| 5 | **Services & licensing** (`#services`) | Three service rows (from-prices, unit, inclusions) and a 2×2 licensing grid (personal, single release, studio/sync, exclusive buyout). |
| 6 | **Release archive** (`#archive`) | Six release cards (asymmetric 7/5 + 4/4/4 + banner spans) with generative SVG covers; each opens a native `<dialog>` release sheet. |
| 7 | **Start a brief** (`#booking`) | Process steps 1–3, availability note, response-time promise, direct email, and the validated brief form → receipt with `DW-26-####`, mailto draft, Copy email, Edit brief. |
| 8 | **Footer** | Wordmark, location line, no-audio guarantee, section nav, studio email, back-to-top, credits. |

### Booking flow details

- **Validation** (inline, `aria-invalid` + `aria-describedby`, focus jumps to the first invalid field): name ≥ 2 chars; email regex; service required; budget required; brief ≥ 20 characters; deadline must be today or later.
- **Reference code** — `DW-26-####`, a deterministic FNV-1a hash of the brief fields (`makeRef()`), so resubmitting the same brief reproduces the same code (verified: `DW-26-7775` for the harness brief).
- **Mailto draft** — subject `Score inquiry DW-26-####: <service> for <project>`; body lists reference, name, email, project, service, tempo, budget, deadline, stem request and the brief. Nothing is sent by the page.
- **Copy email** — `navigator.clipboard.writeText('studio@driftwavesynth.example')` with a textarea `execCommand` fallback; button label flips to “Copied”.
- `studio@driftwavesynth.example` uses the reserved `.example` TLD on purpose — it cannot receive mail; swap it for a real address before commercial use (single constant in `app/data/content.js`).

---

## 5. Design system

| Token | Value | Role |
| --- | --- | --- |
| Carbon Rack | `#111318` | Page ground (no pure black) |
| Carbon Deep | `#0c0e13` | Credits band / footer |
| Anodized Graphite | `#1e222b` | Console surfaces, stem strips |
| Stage backdrop | `#101219` | WebGL clear/fog/gloss seam colour |
| Electric Teal | `#20e3b2` | Primary accent, active states, Play glow |
| Signal Tangerine | `#ff6b35` | Drums, Mute-pressed, warm rim light |
| Ultraviolet | `#8b5cf6` | Pad, secondary rim light, quote rule |
| Studio Chalk | `#f0f2f5` | Text, Solo-pressed, Play button |

- **Type** — self-hosted **Space Grotesk** (500/600/700, geometric grotesk for display + UI) and **JetBrains Mono** (400/500/700, readouts, catalog codes, BPM values, knob values), both inlined as latin WOFF2 data URIs (SIL OFL 1.1). Tabular numerals on every counter/price.
- **Radii** — 13–26 px on surfaces, concentric (deck 26 → stem 18 → control 12/13).
- **Motion** — ease-out `cubic-bezier(0.16, 0.84, 0.3, 1)`; no `ease-in`, no `scale(0)`; hover lifts `translateY(-1…-4px)`; press `scale(0.94–0.988)`; dialog enters from `translateY(12px) scale(0.965)`; hero copy rises with 80/140/220 ms stagger (transform + opacity only → zero CLS).
- **Hover isolation** — every `:hover` rule lives inside `@media (hover: hover)`; touch devices never latch hover.
- **Focus** — instant `:focus-visible` 2 px teal ring; knobs expose `role="slider"` with `aria-valuenow/text` and arrow/Home/End/PageUp-Down keys.
- **Touch** — every interactive control ≥ 44×44 px (buttons, selects, ranges, knobs 64 px, scene cards, pack cards, dialog close).
- **Radical restraint** — no HUD clutter, no fake telemetry, no uppercase eyebrow spam, no `01/02/03` badge rows, no `→` clutter, no pill badges; visible chrome is limited to functional controls and live state.

---

## 6. Verification (Playwright, headless Chromium + SwiftShader)

Harness: `/workspace/driftwave-verify/verify.mjs` (profiles `desktop`, `mobile`, `landscape`, `reduced`, `no3d`; results in `verify-local-all.json` and `verify-live-*.json`).

### Check counts — **159 / 159 pass on both local export and live csb.app**

| Profile | Viewport / mode | Local | Live |
| --- | --- | --- | --- |
| desktop | 1440×900 | 87 / 87 | 87 / 87 |
| mobile | 390×844, touch, DPR 2 | 26 / 26 | 26 / 26 |
| landscape | 844×390, touch, DPR 2 | 13 / 13 | 13 / 13 |
| reduced | 1440×900, `prefers-reduced-motion: reduce` | 17 / 17 | 17 / 17 |
| no3d | 1440×900, `?no3d=1` (Canvas 2D fallback) | 16 / 16 | 16 / 16 |
| **Total** | | **159 / 159** | **159 / 159** |

- **Console errors:** 0 app console/page errors on every profile and every live run (CodeSandbox host-origin `/api/v1/sandboxes/{id}/phishing` 400 pings — 4 per page load — are filtered as host noise, never app errors).
- **Overflow:** `documentElement.scrollWidth - clientWidth = 0 px` on load, at the bottom of the page, and inside every profile (desktop, mobile, landscape, reduced, no3d).
- **CLS:** 0.0129 desktop live, < 0.02 in all profiles.
- **Fonts:** `document.fonts.check('600 16px "Space Grotesk"')` and `'500 12px "JetBrains Mono"'` true; zero external requests.

### Measured pixel diffs (canvas clips, threshold = per-pixel |ΔRGB| sum > 36)

| Measurement | Local | Live |
| --- | --- | --- |
| Muted motion (simulated clock, ~650 ms) | 0.1663 | 0.1687 |
| Pointer drag orbit (150 px drag; rotY 1.125 rad) | 0.2034 | 0.1557 |
| Preset Night Drive → Peak Pulse (live stage) | 0.1922 | 0.1934 |
| Mute Drums while muted (visual low-band drop) | 0.1215 | 0.1425 |
| Playing vs muted shot | 0.1588 | 0.1567 |
| Hover delta — Play button | 0.0357 | 0.0357 |
| Press delta — 96 BPM segment (`:active`) | 0.0651 | 0.0651 |
| Hover delta — release card | 0.1309 | 0.1311 |
| Mobile muted motion (~700 ms) | 0.1239 | 0.1003 |
| Landscape muted motion (~700 ms) | 0.0659 | 0.1029 |
| Reduced-motion exact: BPM 96 → 128 | 0.0248 | 0.0248 |
| Reduced-motion exact: preset Night Drive → Peak Pulse | 0.0894 | 0.0894 |
| Reduced-motion exact: mute Drums | 0.1461 | 0.1461 |
| Reduced-motion exact: solo Pad | 0.1206 | 0.1206 |
| Reduced-motion exact: drag orbit | 0.1782 | 0.1782 |
| no3d fallback motion | 0.0721 | 0.0828 |
| no3d fallback drag | 0.0918 | 0.1024 |
| no3d fallback preset switch | 0.1451 | 0.1336 |
| no3d fallback all stems muted | 0.0682 | 0.0757 |

### Behavioural checks covered (highlights)

- Boot: muted, audio idle, no AudioContext before Play, Play label, webgl canvas mounted, render loop advancing, canvas painted (bright fraction > 0.02).
- BPM selector updates `data-bpm` + `aria-pressed` and redraws the stage.
- Scene preset updates scene, BPM, faders, knobs, `aria-pressed` and stage pixels.
- Mute / Solo state machine (audible counts 4 → 3, solo Lead → 1, solo+mute → 0, reset → 4), labels, data attributes.
- Faders via programmatic input, keyboard ArrowRight, and real touch tap (25 % for a 28 % tap); knobs via ArrowUp and pointer drag; kHz readout.
- Dialogs: modal open, tracklist (4/5/6 tracks), license text, viewport fit, background scroll lock, Escape close + focus restore to card, backdrop click close, “Audition in the deck” applies scene and scrolls the mixer into view; mobile dialog scrollable; landscape 844×390 dialog fits and scrolls.
- Audio engine: Play → AudioContext `running`, analyser energy reaches the stage (`level ≈ 0.47–0.56`), scene switch while playing keeps the engine running, Mute → `suspended` + Play label; audio also runs with the 2D fallback.
- Form: empty submit errors + focus, invalid email/brief, past deadline, valid receipt `DW-26-####`, deterministic repeat, mailto target/subject/body content, clipboard copy, Copied label, Edit brief restores values.
- CSS audit: 0 `:hover` rules outside `@media (hover: hover)`, 0 `ease-in`, 0 `scale(0)`, `overscroll-behavior: contain` present, transparent tap highlight.
- Touch audit: 0 controls under 44×44 px on desktop, mobile, landscape.
- Reduced motion: single static frame (frame counter unchanged, 0.0000 pixel diff between frames), stems metres animation disabled, all reveal sections visible, state-change redraws exact.
- `?no3d`: root + stage `data-render="canvas2d"`, no WebGL canvas, 2D loop advancing, drag, preset, mute-all, audio + analyser energy.

### Known caveats (honest notes)

- **SwiftShader in headless Chromium** renders the live WebGL stage at ~2–4 fps (frame counter 2–4 per second). Motion thresholds were calibrated against that; on real GPUs the stage runs smoothly at display refresh rate.
- **Live host noise:** CodeSandbox emits 3–4 host-origin console/network messages per preview load (`/api/v1/sandboxes/{id}/phishing` 400, codesandbox.io API); they are filtered by the harness and are not app errors.
- **Email is intentionally non-deliverable:** `studio@driftwavesynth.example` is on the reserved `.example` TLD, as a fictional studio. The brief form only prepares a `mailto:` draft and clipboard copy; nothing is sent from the page.
- **Audio is synthesised**: there are no audio files, stems or downloads behind the archive; “Audition in the deck” loads a release’s scene preset into the live engine rather than a recorded track. Prices and licensing are illustrative fiction for the template.
- **Client names, credits, rates, EP titles and tracklists are fictional** and original to this template.
- The release archive cards are buttons opening dialogs (no checkout/payment). “Buy” flows are out of scope.

---

## 7. File map

```
templates/driftwave-remix-nextjs/
├── package.json              next 15.5.31 · react 19.1.1 · three 0.170.0 · lucide-react 0.469
├── next.config.mjs           output: 'export', trailingSlash, images.unoptimized
├── sandbox.config.json       {"template":"static"} (CodeSandbox)
├── README.md                 this file
├── out/                      static export (deployed to https://9y4tvp.csb.app/)
└── app/
    ├── layout.js             metadata, keywords (incl. typo aliases), viewport, icon
    ├── page.js               server entry → <Studio />
    ├── fonts.css             inlined WOFF2 data URIs (Space Grotesk, JetBrains Mono)
    ├── styles/studio.css     the whole design system (~1,500 lines, 385 rules)
    ├── data/content.js       STUDIO, STEMS, SCENES, CREDITS, SERVICES, LICENSES, PROCESS, PACKS, helpers
    ├── lib/
    │   ├── audioEngine.js    DriftwaveAudio class + AUDIO_PROGRAMS
    │   ├── energy.js         deterministic 64-band simulator (muted clock)
    │   ├── scene.js          Three.js r170 stage (knot GLSL, core, bars, reflector, dust…)
    │   └── fallback2d.js     Canvas 2D fallback (?no3d / no WebGL / context lost)
    └── components/
        ├── Studio.jsx        client root: state, audio lifecycle, scroll reveals, hero
        ├── Stage.jsx         canvas host + mode selection + sample routing
        ├── SiteHeader.jsx    fixed top bar (WaveMark, BPM selector, Play/Mute, Mixer)
        ├── StudioProfile.jsx credits band + studio profile/credits
        ├── RemixDeck.jsx     scene cards, engine transport, four StemStrips
        ├── Knob.jsx          accessible rotary slider (pointer drag + keyboard)
        ├── Services.jsx      services list + licensing grid
        ├── ReleaseArchive.jsx archive grid + native <dialog> release sheet
        ├── PackCover.jsx     six generative SVG cover compositions
        ├── Booking.jsx       validated brief form, receipt, mailto, copy email
        └── Footer.jsx        footer
```

State lives in `Studio.jsx` (`sceneId`, `bpm`, `stems`, `playing`, `audioState`, `renderMode`); the latest snapshot is mirrored into a ref read by the render loop, and the root `.dw-app` exposes `data-playing`, `data-scene`, `data-bpm`, `data-render`, `data-audio`, `data-audible` for debugging/testing.

---

## 8. Run, build, deploy

```bash
# Node 20 is not on the default PATH in this workspace:
export PATH="/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH"

cd templates/driftwave-remix-nextjs
npm run dev          # local dev on http://localhost:3000
npx next build       # static export → out/
```

- **Deploy (CodeSandbox Define API, create-only):** `/workspace/driftwave-verify/deploy.py` packs every text file in `out/` (skips `index.txt`, adds `sandbox.config.json`) and POSTs to `https://codesandbox.io/api/v1/sandboxes/define?json=1`. Current deployment: `9y4tvp`.
- **Verify:** `/workspace/driftwave-verify/run.sh verify.mjs` (local server on :8978) or `BASE=https://9y4tvp.csb.app PART=desktop ./run.sh verify.mjs`; `deliver.mjs` regenerates the four delivery screenshots from live.
- **Delivery screenshots:** `/workspace/downloads/driftwave-live.png` (1440×900 hero), `driftwave-mixer.png` (1440×900 deck), `driftwave-sheet.png` (1440×900 dialog), `driftwave-mobile.png` (390×844 @2x portrait).

---

## 9. Search index & typo aliases

**Canonical terms:** Driftwave Synth · Template #179 · driftwave-remix-nextjs · sound design studio template · composer studio profile · music producer portfolio · sound designer portfolio · remix console · remix deck · four-stem mixer · 4 stem mixer · stem mixer · multitrack stem player · Web Audio synthesizer demo · procedural audio showcase · Three.js r170 audio visualizer · GLSL audio reactive sculpture · reactive 3D sound stage · Next.js 15 static export template · React 19 interactive landing page · dark audio studio website · obsidian studio rack · electric teal tangerine ultraviolet · night drive preset · glass echo preset · peak pulse preset · BPM selector 96 116 128 · sound pack licensing page · EP store template · release archive dialogs · custom score inquiry form · film score booking form · game audio composer · stem pack store · licensing tiers personal single release sync buyout · generative SVG cover art · self-hosted Space Grotesk JetBrains Mono · muted on load audio · accessible range slider knob · reduced motion 3D fallback · ?no3d Canvas 2D visualizer · CodeSandbox static deploy.

**Inspired-by queries (original rebuild):** remix lab drive the sound inspired template · FWA December 2026 remix lab style · interactive remix lab alternative · drive the sound website template · FWA 2026 winner style website · spatial sound lab template.

**Common typos / aliases:** driftwaav · driftwav · drfitwave · driftwavee · drifwave · dirftwave · driftwae · drift wave synth · driftwave sinth · driftwave synthh · driftwave remix · driftwave remix template · driftwave audio template · driftwave nextjs template · driftwave next.js · driftwave-remix · remix lab template · remix-lab template · remixlab style · stem mixer templat · stem mixxer · four stem mixr · sound studio portfolo template · sound designer portfoli template · musc studio template · audio visualizer tempate · 3d audio visualiser · threejs audio visualizer template · three js sound reactive template · web audio api mixer template · webaudio synth template · nextjs 15 audio template · next js music studio template · react 19 audio visualizer · template 179 · template #179 · driftwave 179 · DW-26 brief reference · DW-EP-01 · DW-EP-02 · DW-EP-03 · DW-EP-04 · DW-EP-05 · DW-EP-06.
