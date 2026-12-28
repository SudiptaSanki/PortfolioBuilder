# Kenzo Sato — Vinyl Producer & Sound Engineer Console Desk · Template #168

A top-down, interactive **3D vinyl mastering desk** — the fourth build in the 10-different-kinds tactile desk series. Built with **Svelte 5 + Vite 5.4 + Three.js r170 + lucide-svelte**. Everything you see is generated in code: the smoked-walnut desk, the brushed-steel faceplate, the grooved record and its six swappable labels, the VU meter, the six cassette J-cards, the liner sleeve stamp — all drawn with Canvas 2D at load. Zero image files, zero network requests, zero binary assets in `dist/`.

| | |
| --- | --- |
| **Live site (csb.app)** | https://23vmll.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/23vmll |
| **Sandbox id** | `23vmll` (static template, deployed through the Define API) |
| **Source folder** | `templates/desk-vinyl-kenzo-svelte/` |
| **Build output** | `templates/desk-vinyl-kenzo-svelte/dist/` — `index.html` + one CSS bundle + one JS bundle (4 text files with `sandbox.config.json`, ~1.04 M chars) |
| **Profession** | Mastering engineer, vinyl producer & sound designer |
| **Identity** | Kenzo Sato · Kogane Mastering · 2-14-6 Shimokitazawa, Setagaya, Tokyo · `studio@kenzosato.example` · reference prefix `KS-26-####` |
| **Palette** | Smoked Walnut `#241C18` · Brushed Steel `#9AA1A8` · Matte Charcoal Platter `#1C1F24` · VU Meter Amber `#F5A623` · Tape Teal `#2AA198` · Liner Cream-Silver `#EAEDF0` |
| **Type** | Fraunces (display serif) · Manrope (UI sans) · IBM Plex Mono (console labels) — all self-hosted WOFF2 as data URIs |
| **Template number** | #168 (Desk #4 of the 10-different-kinds 3D tactile desk series: #161 Mina Park, #165 Toma Kagawa, #166 Camille Beauregard, #167 Matteo Ferretti, **#168 Kenzo Sato**) |

Everything about Kenzo Sato, Kogane Mastering, the six releases, the artists, the labels and the machines is **original and fictional**. No real person, label, studio or product is referenced.

---

## 1. What is on the desk

Five physical props, each with its own behaviour and its own view or dialog. All of them answer to pointer, touch and keyboard, and they all move with springs — never with CSS-only fakes.

### 1.1 Direct-drive 12" turntable — centre (KS-1200)

* Smoked-walnut plinth with a printed charcoal top plate (`KENZO SATO · KS-1200 · DIRECT DRIVE`), a **brushed-steel strobe ring with 48 dots and one bold amber arc** on the felt slipmat, a grooved 12" record, a **swinging tonearm** on a gimballed pivot with counterweight, headshell, teal cartridge and stylus, an arm rest, a cue lever, two speed caps (33⅓ / 45) and a pitch cap.
* **Click / tap the deck (or the `Needle` pill, or press `N`)** → the tonearm sweeps from its rest position (78°) across to the groove (145.2°) on a spring, lowers onto the record, and the platter spins up to 33⅓ rpm (3.4907 rad/s spring with slow spin-up). Click again → the arm lifts, returns to the rest and the platter coasts down.
* **Swappable record label**: the centre label and the audio chord follow the release currently in your hand in the crate (six 512×512 labels generated at load, one per release, each with its own paper colour, wedge, title, artist, side and BPM).
* **Mute-default Web Audio**: nothing is created until the needle drops on a real user gesture. Then a quiet four-oscillator pad tuned to the release's key plus looping vinyl crackle plays through a three-band EQ chain (see §6). When the needle lifts the master gain ramps to zero.
* **VU feedback**: the analog VU meter on the EQ block wakes up while the record spins — twin needles deflect with a slow wobble (static deflection under `prefers-reduced-motion`), the face backlight brightens and the spill on the walnut warms up. A small strobe lamp on the plinth lights amber while spinning.

### 1.2 Clear cassette tape crate — left

* A transparent acrylic crate (side walls, back wall, hinged **front wall that falls open**, corner posts, inner dividers, and a **clear etched lid** reading `KOGANE MASTERING … Releases · 06 / SIX TAPES · ONE CRATE`) holding **six labelled cassettes**:
  **Midnight Express 12"** (Lumen Yokochi) · **Harbor Dub** (Mina Tidal) · **Analog Rain** (Sora Amemiya) · **Kuro Tape 04** (Kei Kuroda) · **Brass Loops** (Seven Brass) · **Subway Signal** (Ginza Ghosts).
* **Click / tap the crate (or the `Releases` pill)** → the camera springs to the crate, the lid hinges up at the back, the front wall falls forward, and the **release index** (a cream paper card — six rows with title, artist, format, BPM, key) is projected beside the crate on desktop and **docked to the right on short landscape phones** and **docked to the bottom on portrait phones**.
* **Scroll the mouse wheel, swipe up/down on touch, drag vertically, or use the arrow keys** → the crate flips: the spring `crateF` slides from tape *n* to *n+1* (wrapping both ways), one cassette rises to the front and the rest stay filed behind it. Every flip also swaps the record label on the platter and retunes the pad. One tape per swipe gesture (extra movement inside the same gesture is ignored so a fidget never skips two).
* **Click / tap a cassette (3D) or an index row** → its release sheet `<dialog>` opens (see §4).

### 1.3 Analog EQ / patchbay fader block — top-right (KS·EQ-3)

* A brushed-steel faceplate on a charcoal chassis with a **cream-faced analog VU meter** (512×288 canvas, redrawn live: printed dB scale −20…+3, amber zone, twin needles, glass sheen, live backlight), **three vertical faders** (`LOW`, `MID`, `HIGH`, engraved ticks + dB legend, cream caps with amber index lines), **three latched voicing buttons** (`FLAT`, `WARM`, `CLUB`) and a row of six patchbay jacks.
* **Faders** — drag the cap (pointer) or tap anywhere in the slot (pointer and touch) to jump the value. The value drives the audio EQ gains in real time (`low ±7 dB`, `mid ±6 dB`, `high ±7 dB` around the voicing curve).
* **Voicing toggle — FLAT / WARM / CLUB**:
  * `FLAT` — uncoloured lathe reference curve, VU backlight amber `#F5A623`, faders `[0.5, 0.5, 0.5]`.
  * `WARM` — low shelf +5 dB, high shelf −5 dB (low-pass 950 Hz), VU backlight teal `#2AA198`, faders `[0.80, 0.45, 0.34]`.
  * `CLUB` — low shelf +7 dB, high shelf +3 dB, VU backlight cream `#EAEDF0`, faders `[0.84, 0.50, 0.80]`.
  Clicking a button (or pressing `1` / `2` / `3`) springs the faders to that preset, latches the button (it sinks 0.035 world units and glows), recolours the VU backlight, the EQ point light and the desk spill, and shows a one-line toast describing the curve.

### 1.4 Coiled studio headphones — top-left

* Yamane YH-3 planar headphones: dark hoop with a walnut leather pad, two ear cups — the left ringed in **tape teal**, the right in walnut leather — with brushed-steel driver plates and centre rings, and a **coiled teal cable** that spirals out to a steel 6.35 mm jack plug. They sit on a generous invisible hit pad (pickable anywhere over the headphones and coil).
* **Click / tap (or `Rig` pill)** → the camera springs to the headphones and the **Studio Rig & Credits** panel opens: the three machines (Todoroki TR-2 tape machine, Kogane Sum-8 console, Shimada VG-74 lathe), the signal chain, outboard & tape, room & monitors, and ten selected credits.

### 1.5 Stamped liner sleeve / booking card — bottom-right

* A 12" cream-silver liner sleeve with a teal rubber **KS stamp** (`KOGANE MASTERING · TOKYO / MASTERED & CUT BY HAND / KS · EST. 2014`), a `KS-26 SESSION CARD` box, the headline *Book a session.*, a dark footer band (`STUDIO@KENZOSATO.EXAMPLE · KS·26`), a printed rate card peeking underneath and a teal marker pen resting beside it.
* **Click / tap (or `Book` pill)** → the camera springs to the sleeve and **Book a Session** opens: availability, four rates (Single master from ¥48,000 · Album master from ¥220,000 · Lacquer cut from ¥95,000 · Mix & dub session ¥18,000/hour), **Copy email**, a printable **Gear list** `<dialog>`, and a **validated form** that returns a **`KS-26-####` receipt**, a copyable brief and a `mailto:studio@kenzosato.example?subject=Session%20KS-26-####…` draft. Nothing is sent from the page.

### 1.6 Decorative props (not interactive)

* Bottom-left: a stack of three 12" sleeves — the top one an abstract teal/amber cover *Low Tide* (Kogane Editions · Vol. 3) with a 7" disc half out of it.
* Top-centre-left: a teal anodised splice block with ruler ticks, razor blade, a strip of splicing tape and an amber grease pencil.
* Top-right behind the EQ: a small cutting-log cue sheet.
* A teal patch cable runs from the EQ block across the walnut to the turntable.
* The desk itself: **smoked walnut** 2048×1280 procedural planks (five boards, wavy grain, cathedral arches, pores, satin sheen bands, light pool, dust).

---

## 2. Views, chrome & keyboard

Four camera views (`desk`, `crate`, `rig`, `booking`), all spring-interpolated (stiffness 58, damping 15.2 for the camera; ~0.6–1.1 s flight). The desk view also has **parallax** (pointer) and **click-drag pan with inertia**, clamped to ±1.4 / ±0.75 world units.

**Chrome** — deliberately quiet:

* Top-right pill row (single line, 44 px tall): **`Deck` · `Releases` · `Rig` · `Book` · `Needle`**. The active view pill inverts to cream. `Needle` is a state toggle (amber while the tonearm is down, grey dot while up) with a dynamic `aria-label`.
* Top-left: **`← Back to deck`** appears whenever the view is not `desk` (clicking a pill again, pressing `Esc` or clicking Back returns to the desk).
* Bottom-centre: **one hint pill** (`data-hint`) that changes copy per view and per pointer type (tap vs click), and is hidden while a dialog is open or when a compact bottom-sheet panel is showing on small screens.
* One **toast pill** (`data-toast`, `role="status"`) for needle, voicing and copy confirmations.
* No HUD, no uppercase eyebrows, no fake clocks, no telemetry corners, no coordinate read-outs.

**Keyboard map**

| Key | Action |
| --- | --- |
| `N` | Drop / lift the needle (any view, no dialog open) |
| `1` `2` `3` | Voicing `Flat` / `Warm` / `Club` |
| Arrow keys, `PageUp` / `PageDown` | Flip the crate in the crate view |
| `←` / `→` inside the release dialog | Previous / next release (wraps) |
| `Esc` | Close dialog, or leave the current view |

**Focus & dialogs** — native `<dialog>` with `showModal()` (real focus trap + `::backdrop` blur), focus moves to the close button on open, `overscroll-behavior: contain` on every scrollable dialog / panel / sheet, close buttons 44×44. Backdrop click closes. `:focus-visible` ring is amber, 2 px, instant. Counting and state are announced through `aria-pressed`, `aria-current`, `aria-invalid`, `role="status"` and a full `sr-only` outline (`data-sr-summary`) that lists all six releases.

---

## 3. Palette, typography & craft rules

```
Smoked Walnut       #241C18   desk ground (never pure black; #130F0D background only)
Brushed Steel       #9AA1A8   faceplate, hoops, hardware
Matte Charcoal      #1C1F24   plinth, sleeves, buttons
VU Meter Amber      #F5A623   VU backlight, Flat LED, active Needle pill, accents
Tape Teal           #2AA198   Warm LED, cable, stamp, one ear cushion, accents
Liner Cream-Silver  #EAEDF0   paper, sleeves, Club LED, active pills, text
```

* No warm cream page ground, no pure black, no repeated palette from other builds.
* Fonts self-hosted (WOFF2 data URIs in `src/styles/fonts.css`, generated by `desk-vinyl-work/fetch_fonts.py`): **Fraunces** (variable display serif, roman + italic — the display voice), **Manrope** (variable UI sans), **IBM Plex Mono** (console labels, BPM, catalogue numbers, receipt IDs; `font-variant-numeric: tabular-nums`).
* `ui-skills` / `transitions-ds` / `improve-animations` craft rules applied: concentric radii, layered shadows + 1 px borders, `@media (hover: hover)` wraps every hover rule (16 hover rules, 0 outside), no `ease-in` timing, no `scale(0)` opens, `:active { transform: scale(0.96) }` on every pill/button (10 rules), `-webkit-tap-highlight-color: transparent`, `text-wrap: balance` on headings, `aspect-ratio` on the dialog disc and cassette, 44×44 minimum on every DOM control, `CLS = 0`.

---

## 4. Dialogs & panels

### Release dialog (`ReleaseDialog.svelte`, `<dialog data-release-dialog>`)

Cream paper sheet (`min(1060px, 100vw − 28px)`), two columns:

* **Art panel** (charcoal radial): a CSS-drawn vinyl label disc in the release's own `tone` (grooved ring pattern, conic wedge, title, artist, side/catalogue, spindle hole) and a CSS-drawn cassette with a matching spine and two reel windows.
* **Body**: `Release NN / 06 — year`, title, artist · genre, a 7-cell meta grid (**bpm, key, runtime, label, catalogue, format, pressing**), the **four-step gear chain**, the **track list**, the studio note, and **Prev / Next** with a `01 / 06` counter and wrap-around.
* Switching releases inside the dialog also moves the 3D crate and swaps the record label + audio chord (`stage.focusRelease`).

### Gear-list dialog (`GearlistDialog.svelte`, `<dialog data-gearlist-dialog>`)

Printable one-page gear list: headline, contact, *at a glance* rows (signal chain, formats, deliverables, voicings, turnaround, languages), machines, outboard & tape, room, selected credits, terms. **Print** (44 px) calls `window.print()`; `@media print` hides everything except this sheet.

### Studio Rig & Credits panel (`RigPanel.svelte`, `[data-panel="rig"]`)

Dark walnut-glass side panel (bottom sheet under 760 px, compact right panel on short landscape). Machines, numbered signal chain, outboard, room, credits.

### Book a Session panel (`BookingPanel.svelte`, `[data-panel="booking"]`)

Cream paper docket: availability, four rate rows, **Copy email**, **Gear list**, email line, and the form — Name, Email, Session (select), Budget (select), Dates or window, Brief — validated on submit with inline `role="alert"` errors + `aria-invalid` + focus to the first invalid field. A valid submit swaps the form for the **receipt**: `KS-26-####` (deterministic 4-digit hash of name|email|session|time), a summary list, **Open email draft** (`mailto:` with subject + full body), **Copy brief**, **Write another**.

### Release index (`CrateSheet.svelte`, `[data-crate-sheet]` inside `.crate-host`)

Projected beside the open crate on desktop (anchor object at `crate.x + 4.05`, half-size 2.24 × 1.96 world), docked right in short landscape (44% width, ≤ 430 px) and docked bottom on portrait phones (94% × 44% of the viewport above the pill row). Six rows (`data-crate-row="0…5"`, ≥ 50 px tall) with `aria-current` on the active release.

---

## 5. Data model — `src/data/portfolio.js`

Everything written in words lives in one file; edit it and rebuild.

| Export | What it holds |
| --- | --- |
| `PERSON` | name, role, email, handle, `refPrefix` (`KS-26-`), studio, availability, shortBio, deck blurb |
| `RELEASES[6]` | the crate order. Each: `id, n, title, artist, year, format, label, cat, bpm, key, runtime, side, genre, pressing, tone {paper, ink, mark}, gear[4], chords[4] (Hz), note, tracks[[name, len]]` |
| `VOICINGS[3]`, `VOICING_FADERS`, `FADER_LABELS` | voicing ids/labels/LED colours and the fader preset arrays |
| `RIG` | `intro`, `machines[3]` (name/kind/note), `chain[5]`, `outboard[5]`, `room[4]`, `roomNote` |
| `CREDITS[10]` | selected credits (name, kind, years) |
| `RATES[4]`, `BOOKING_TYPES[5]`, `BOOKING_BUDGETS[5]` | booking panel copy |
| `GEARLIST` | printable gear-list dialog content (rows, machines, outboard, room, credits, terms) |

Adding a seventh release: append to `RELEASES` (and add a slot to `LAYOUT.tapeSlotZ` in `src/lib/layout.js`, which is spaced for six). The labels, cassette J-cards, crate count text (`Releases · 06`) and the audio chord table are generated from the array; the visible string `Releases · 06` / `crate 06` in `textures.js` and `CrateSheet.svelte` is hard-coded and should be updated to match.

---

## 6. The Web Audio chain — `src/lib/audio.js`

* **Muted by default.** `ConsoleAudio` creates no `AudioContext` until `needleDown()` is called from a user gesture; `needleUp()` ramps the master gain to 0. Nothing autoplays.
* Graph: 4 oscillators (sine/sine/triangle/sine, the release's `chords` — root, fifth, third, ninth; two detuned ±6 cents) → shared low-pass → slow tremolo LFO (0.16 Hz) → pad gain → **lowshelf 160 Hz → peaking 850 Hz (Q 0.8) → highshelf 3800 Hz** → master gain (0 → 0.5 over 0.9 s) → destination. In parallel: a 2.4 s looping noise buffer with 64 exponential pops → high-pass 1100 Hz → crackle gain → the same EQ chain.
* Voicing EQ (base dB): Flat `0 / 0 / 0`, LP 1800 Hz · Warm `+5.5 / +0.5 / −5`, LP 950 Hz · Club `+7.5 / −1 / +3`, LP 1500 Hz. Faders add `(value − 0.5) × 14` (low), `× 12` (mid), `× 14` (high) dB on top.
* Failure-tolerant: every call is guarded; `status()` reports `{ctx, down, voicing, levels, target, resumes, errors}` and the stage exposes it in `window.__desk.get().audio`.

---

## 7. Engineering notes

### Stack & build

```
svelte              ^5.19   (runes: $state, $derived, $effect, $props)
@vitejs/vite-plugin-svelte ^4.0.4 · vite ^5.4.21
three               ^0.170  (WebGLRenderer, PMREM RoomEnvironment for metal only)
lucide-svelte       ^0.468  (ArrowLeft, Check, X, ChevronLeft/Right, Printer, Copy, FileText, ArrowUpRight, RotateCcw)
```

`npm install && npm run build` → `dist/` (`base: './'`, `cssCodeSplit: false`, `assetsInlineLimit 16 MB`, `target es2020`). No binary files: fonts are inlined in CSS, all imagery is procedural. Production bundle: `index-*.js` ≈ 701 kB (196 kB gzip), `style-*.css` ≈ 332 kB (229 kB gzip, of which 287 kB is the six WOFF2 faces).

### Module map

| File | Lines | Role |
| --- | --- | --- |
| `src/lib/stage.js` | ~1290 | `DeskStage`: renderer, PMREM env (metal materials only), spring camera & all spring state, pose solver per view, raycast picking, pointer/wheel/keyboard input, fader drag + tap, crate stepping/wrap logic, VU meter driver, overlay placement, context-loss recovery, debug + screen-projection helpers for tests |
| `src/lib/scene.js` | ~860 | Builds every mesh: desk, deck (plinth, platter, record, label disc, strobe ring, sheath, tonearm with armPivot), EQ block (VU plane, 3 voicing buttons + pads, 3 fader caps + pads, glow), headphones + coil cable + jack, crate (acrylic walls, hinged front, hinged lid, dividers, 6 cassettes), liner sleeve + under-sheet + marker, sleeve stack + 7" disc, splice block, cue sheet, patch cable, lights, hit pads |
| `src/lib/textures.js` | ~1420 | 15 procedural Canvas 2D generators (see below) + `buildTextures()` (measured ~150–250 ms) |
| `src/lib/vu.js` | ~184 | VU meter painter: static cream face cached once, `paint(L, R, ledHex)` redraws backlight, twin needles, pivot cap, glass sheen |
| `src/lib/audio.js` | ~221 | `ConsoleAudio` chain (§6) |
| `src/lib/layout.js` | ~84 | landscape + portrait prop coordinates, fader/VU/button local coordinates, crate slot z positions, `propsLayout(portrait)` |
| `src/lib/util.js` | ~150 | clamp/lerp/smoothstep, seeded `rng` (mulberry32), canvas + texture helpers, letter-spaced text, `fitFont`, `fontsReady`, `copyText` |
| `src/components/*.svelte` | — | `App`, `DeskApp`, `Chrome`, `CrateSheet`, `RigPanel`, `BookingPanel`, `ReleaseDialog`, `GearlistDialog`, `FallbackPortfolio` |
| `src/styles/*.css` | — | `fonts` (inlined WOFF2), `tokens`, `app`, `chrome`, `panels`, `dialogs`, `fallback` |

### Procedural textures (all Canvas 2D, deterministic seeds)

`desk` 2048×1280 walnut planks · `deckTop` 1584×1092 turntable plate · `walnutSide` 512×96 plinth veneer · `platterRim` 1024×96 steel band + strobe dots · `strobeRing` 512×512 slipmat strobe ring + amber arc · `grooves` 1024×1024 vinyl grooves, track gaps, matrix etch, radial scribe · `sheen` 512×512 static light wedges · `labels[6]` 512×512 record labels · `eqTop` 832×1024 faceplate · `voiceLabels[3]` 256×112 button caps · `faderCap` 128×160 · `cassettes[6]` 782×493 J-cards · `crateLid` 976×880 etched acrylic · `sleeve` 1024×1024 stamped liner · `sleeveUnder` 512×512 rate card · `stackTop` 1024×1024 / `stackTop2` 512×512 sleeve art · `spliceTop` 512×220 · `cueSheet` 560×400 · `glow` 256×256. Plus the live VU canvas (512×288) and the CSS-drawn dialog disc/cassette.

### Springs (the whole motion system)

`Spring(k, c)` integrates with sub-steps of ≤ 8 ms. Camera (58 / 15.2) · FOV (70 / 17) · pan (105 / 21) · parallax (45 / 13) · needle sweep (44 / 12.5) · platter spin (3.6 / 3.4, target 0/1) · crate open (66 / 15) · crate focus `crateF` (78 / 16) · faders (190 / 24) · voicing latch (220 / 26) · VU needle `flL`/`flR` (40 / 11) · hover lifts (210 / 25: deck, crate, rig, book, tape 0–5).

### Renderer & performance

`ACESFilmicToneMapping` (exposure 1.08), sRGB output, PCF shadow map (2048²) from one key light that only re-renders when a spring or highlight is actually moving, `PMREMGenerator + RoomEnvironment` only for `metalness ≥ 0.45` materials (steel, acrylic, teal), pixel ratio capped at 1.75. Scene totals: **205 draw calls, ~22.4 k triangles, 31 textures**; 2–4 frames at rest, ~0.3–1.0 s per frame under SwiftShader in headless Chromium. The VU canvas repaints at most every 44 ms and only when its quantised key changes. `webglcontextlost` is cancelled and counted; on `webglcontextrestored` the PMREM environment is rebuilt and every material flagged `needsUpdate`. Screen helpers on the stage (`screenOfDeck/Crate/Rig/Book/Tape/Fader/FaderAtPoint/Voice/Vu`) make every 3D target reachable from tests with real pointer / touch input.

### Responsive behaviour

* **Portrait** (`aspect < 0.82`): a second prop layout (`propsLayout(true)`) stacks the desk vertically — splice block, headphones, EQ block, turntable, crate + sleeve stack, booking sleeve — with its own camera framing (`deskPortrait`). The camera re-snaps on orientation change.
* **`≤ 760 px`**: panels become bottom sheets above the pill row; the release index docks to the bottom; hint pill hides outside the desk view.
* **`≤ 559 px`**: the pill row moves to the bottom (single line, 44 px pills, 390 px wide and down to 320 px), back pill top-left.
* **Short landscape (`≤ 460 px` height)**: side panels compress (356 px wide, top 64, bottom 54) and the release index docks right (44% width). The EQ block sits lower in the landscape layout so the top-right pill row never overlaps the voicing buttons.
* **`prefers-reduced-motion: reduce`**: every spring snaps (`snapAll`/`snapTargets`), camera flights become instant, hover lifts apply instantly, the VU shows a steady deflection with no wobble, idle frames are pixel-identical. The platter still turns while the needle is down (functional state); transitions/animations collapse to 0.01 ms.

---

## 8. Verification evidence

Playwright (headless Chromium, SwiftShader) against **local `dist/`** and the **live `https://23vmll.csb.app/`**, four profiles each, plus a WebGL-off fallback pass. Scripts and raw reports live in `/workspace/desk-vinyl-verify/` (`verify.mjs`, `fallback.mjs`, `live-shots.mjs`, `deploy.py`; `verify-local.json`, `verify-live.json`, `fallback-local.json`, `fallback-live.json`, `deploy.json`).

| Profile | Viewport | Local result | Live result |
| --- | --- | --- | --- |
| `desktop` | 1440×900 | **85 / 85** | **85 / 85** |
| `mobile` (touch) | 390×844 | **84 / 84** | **84 / 84** |
| `landscape` (touch) | 844×390 | **84 / 84** | **84 / 84** |
| `reduced` (`prefers-reduced-motion`) | 1440×900 | **87 / 87** | **87 / 87** |
| **total** | | **340 / 340** | **340 / 340** |
| WebGL-off fallback (7 checks) | 1440×900 | **all true** | **all true** |

Measured pixel proofs (changed-pixel fraction inside the named region; desktop local / live):

| Proof | Region | Desktop | Mobile | Landscape | Reduced |
| --- | --- | --- | --- | --- | --- |
| Tonearm needle drop (up → down, arm + label + VU) | deck bbox | 6.0% / 6.3% | 9.6% / 9.6% | 9.0% / 9.1% | 4.9% / 4.1% |
| Platter spin between frames (label + scribe) | label bbox | 14.1% / 14.2% | 9.2% / 9.2% | 8.6% / 9.0% | 11.9% / 14.0% |
| Voicing Flat → Warm (VU backlight + fader springs) | EQ bbox | 52.0% / 52.1% | 22.6% / 22.6% | 18.9% / 18.9% | 19.0% / 19.0% |
| Fader LOW moved (drag on pointer, tap the slot on touch) | EQ bbox | 22.6% / 22.7% | 1.1% / 1.2% | 1.5% / 1.5% | 2.1% / 2.1% |
| Crate scroll / swipe → next tape | crate region | 53.7% / 53.7% | 12.4% / 12.3% | 11.8% / 11.8% | 13.0% / 53.7% |
| Release `<dialog>` open, prev / next / arrows / Esc | DOM checks | 12 checks | 12 | 12 | 12 |

Other verified facts on both local and live (every profile): title + meta description + `og:title`, fonts loaded (Fraunces, Manrope, IBM Plex Mono), **0 px horizontal overflow** at rest, **CLS = 0.00000**, zero external requests (no font CDN, no images), zero failed requests, zero console/page errors across all phases; all four 3D targets project inside the viewport; hover-lift over the deck; Web Audio `ctx: running`, `down: true`, `target: 0.5` with zero audio errors after the needle drop (and `target: 0` after lift); VU deflection > 0.3 playing and < 0.12 at rest; Warm LED `#2aa198`, Club LED `#eaedf0`, Flat returns to 0.5 faders; audio levels track the faders; 44×44 targets in desk chrome (5), crate list rows, rig panel, booking panel (5), dialogs, gear-list print button; five pills on one line; CSSOM audit — 16 hover rules all inside `@media (hover: hover)`, 0 `ease-in`, 0 `scale(0)`, 10 `:active scale(0.9x)` rules, `-webkit-tap-highlight-color`, 5 dialog/sheet + 2 panel `overscroll-behavior: contain`, reduced-motion block present; keyboard focus reaches the pills; a `KS-26-####` receipt with the session + brief and a valid `mailto:` draft containing the reference and the name; copy email / copy brief read back from the clipboard; gear-list dialog + `window.print()` stub; Back to deck folds the crate, the rig and the booking panel.

Fallback (WebGL context forced to `null`): semantic page renders with `h1` “Kenzo Sato”, six release cards, three sections, gear-list dialog opens, copy email works, no horizontal overflow, zero errors.

Screenshots (all taken from the live deployment `23vmll`):

* `/workspace/downloads/desk-vinyl-live.png` — 1440×900 hero, needle up.
* `/workspace/downloads/desk-vinyl-spin.png` — 1440×900 tonearm dropped, platter spinning, VU awake, Needle pill amber.
* `/workspace/downloads/desk-vinyl-sheet.png` — 1440×900 release dialog (Release 01 · Midnight Express 12").
* `/workspace/downloads/desk-vinyl-mobile.png` — 390×844 portrait.
* Extras in `/workspace/desk-vinyl-verify/shots/`: `live-crate.png`, `live-warm.png`, `live-rig.png`, `live-booking.png`, per-profile `local-*`/`live-*` shots and the fallback shots `fb-live-*.png`.

Headless SwiftShader occasionally force-loses the WebGL context after ~75 s of browser lifetime (`!! context lost(1) restored(1)` logged mid-run); the stage recovers and every check still passes. Not observed on real hardware.

---

## 9. Rebuilding, deploying, customising

```bash
# in templates/desk-vinyl-kenzo-svelte
export PATH="/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH"
npm install
npm run build            # → dist/ (text only)
# deploy dist/ through the CodeSandbox Define API (writes /workspace/desk-vinyl-verify/deploy.json)
python3 /workspace/desk-vinyl-verify/deploy.py
# verify local dist
cd /workspace/desk-vinyl-verify && CFG_FILTER=desktop MERGE=0 ./run.sh verify.mjs
# verify live (after changing URL to the new sandbox)
URL=https://<id>.csb.app/ TAG=live CFG_FILTER=desktop MERGE=0 ./run.sh verify.mjs
URL=https://<id>.csb.app/ TAG=live ./run.sh fallback.mjs
```

Common edits:

* **Copy / releases / rates / credits** → `src/data/portfolio.js` only.
* **Colours** → `src/styles/tokens.css` (UI) and the `C = {…}` object at the top of `src/lib/textures.js` (3D).
* **Prop positions** → `src/lib/layout.js` (`LAYOUT` landscape + `*Portrait` variants).
* **Spin speed, needle arc, voicing presets** → `LAYOUT.deck.arm.restA/playA`, `stage.js` (`3.4907` rad/s), `VOICING_FADERS` + `VOICING_EQ` in `audio.js` / `VOICINGS` in `portfolio.js`.
* **Fonts** → re-run `desk-vinyl-work/fetch_fonts.py` (Google Fonts OFL latin subsets → data URIs).

---

## 10. Known limits

* `README` screenshots and verification were produced in headless Chromium with software GL; frame timings on real GPUs will be far faster.
* The 3D platter spin rate is fixed at 33⅓ rpm for every release (the 45 rpm releases only say so in copy).
* The audio is a quiet ambient pad + crackle, not the actual records — no audio files are shipped.
* Adding a 7th release needs the extra crate slot in `layout.js` and the hard-coded “06” strings updated (see §5).
* CodeSandbox's preview shell injects its own badge and Inter font on live; the live screenshot script hides the badge. The app itself makes no external requests.

---

## 11. Search keywords & typo aliases

Use this block to make site search find the template through loose terms and misspellings.

**Names & handles:** Kenzo Sato, KenzoSato, Kenzo Satō, Kenzo Sato desk, Kenzosato, Kogane Mastering, Kogane Mastering Tokyo, KS-1200, KS·EQ-3, KS-26, KS26, studio@kenzosato.example, Vinyl Producer Console Desk, Vinyl Console Desk, Sound Engineer Console Desk, Mastering Desk, Turntable Desk, Record Producer Desk, DJ Desk, Hi-Fi Desk, Audio Engineer Portfolio, Music Producer Portfolio.

**Template codes:** #168, 168, Template 168, template #168, desk series #4, Desk #4, 3D tactile desk series, desk-vinyl-kenzo-svelte, vinyl console desk svelte, svelte 5 three.js desk.

**Professions / genres:** mastering engineer, mastering studio, vinyl producer, record producer, sound engineer, audio engineer, mixing engineer, lacquer cutting engineer, cutting engineer, mastering suite, sound designer, music studio portfolio, record label, indie label, vinyl pressing, lacquer cut, test pressing, dub plate, acetate, 12 inch single, 10 inch EP, 7 inch, LP, cassette EP, tape dub, chrome tape, Type II cassette, analog mastering, tape machine, reel to reel, summing console, passive EQ, vari-mu compressor, spring reverb, cutting lathe, direct-drive turntable, tonearm, cartridge, stylus, slipmat, strobe dots, VU meter, faders, patchbay, voicing, EQ, headphones, liner notes, liner sleeve, sleeve, J-card, session booking, booking card, album master, single master.

**Releases & fictional artists:** Midnight Express 12", Harbor Dub, Analog Rain, Kuro Tape 04, Brass Loops, Subway Signal, Lumen Yokochi, Mina Tidal, Sora Amemiya, Kei Kuroda, Seven Brass, Ginza Ghosts, Kogane Press, Bayline Records, Kogane Editions, Kuro Tapes, Brass & Bone, Platform Six.

**Machines:** Todoroki TR-2, Kogane Sum-8, Shimada VG-74, Nagase EQ-3, Kuroiwa 501, Sumida Comp-Two, Yamane YR-2, Yamane YH-3, Akiyama AM-12, Todoroki SM-911.

**Visual / craft terms:** 3D desk, top-down desk, interactive desk, tactile UI, virtual desk, mixing desk, console desk, vinyl desk, turntable, record crate, cassette crate, smoked walnut, brushed steel, matte charcoal, VU amber, tape teal, cream silver, Web Audio API, muted by default audio, spring camera, procedural textures, canvas textures, no image files, self-hosted fonts, Fraunces, Manrope, IBM Plex Mono, lucide, Three.js r170, Svelte 5 runes, Vite 5, CodeSandbox static deploy, csb.app, reduced motion, WebGL fallback, WCAG touch targets, keyboard shortcuts, N key needle, 1 2 3 voicing, dialog, printable gear list, mailto draft, KS-26 receipt, typo tolerant README.

**Common misspellings / typo aliases:** vinly, vynil, vynyl, vinyl desk, vinal, turntabel, turn table, turntble, toneram, tonearn, tone arm, tonesarm, recrod, recorde, casette, caset, cassettee, cassete, crat, cratee, faderr, fadeer, fater, mixxing, masterng, masteringg, masterin, enginer, engenier, soundengineer, produer, prouducer, producr, konsol, consol, consolee, kogane, kogame, kogagne, kenzo sato, kenszo, kenzo satoo, kenzoo, sato, yolochi, lumen yokochi, mina tidel, tidal, amemiya, amemya, kuroda, ginza gost, subway signel, harbur, harbor dub, analoge rain, brass loop, midnight expres, midnight express 12, laquer, lacqer, lacur, lathe, lathee, dubplate, dub plate, testpress, test pressing, vu meter, vue meter, vumeter, patch bay, patchbay, equilisers, equalizer, equaliser, voicing, warm, club, flat, needle, stylis, slip mat, strobe, hi-fi, hifi, hifidesk, portfoloi, portfolo, protfolio, svelte5, svelte 5, threejs, three js, webgl, 3ddesk, 3d desk, interactive3d, top down desk, topdown, topdown desk.

---

*Generated 2026-12-26 · Template #168 · Svelte 5 + Vite 5.4 + Three.js r170 + lucide-svelte · Live: https://23vmll.csb.app/*
