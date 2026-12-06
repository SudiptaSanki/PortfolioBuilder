# Foley — Web Audio UI Foley Kit

A zero-dependency workbench for interface sounds. Twelve clicks, chimes, whooshes and pulses, each synthesised from oscillators and filtered noise — no `.mp3`, no `.wav`, no build step. Tune a sound, watch its waveform and envelope, then copy one standalone function or download the whole kit as a single ES module.

Live: <https://dw43ny.csb.app/> · Editor: <https://codesandbox.io/s/dw43ny>

## What it does

**01 · Twelve interactive sound pads**

Every card carries a working UI widget, not a picture of one. The widget plays the sound as you use it, and each card also has a plain Play button for auditioning.

| # | Sound | Widget | Interaction |
|---|-------|--------|-------------|
| 01 | Tactile Switch Click | Rocker switch | Toggle; the down-click is pitched lower |
| 02 | Soft Toggle | Settings switch | Toggle; up and down differ slightly |
| 03 | Slider Tick | 21-step range slider | One tick per detent, rising across the track |
| 04 | Success Chime | Publish button | Plays a C6–E6–G6 arpeggio, shows a shipped state |
| 05 | Error Thud | Send invite button | Shakes, shows the field error, drops to 60 Hz |
| 06 | Copy Snap | Copy chip | Copies the import line, flashes Copied |
| 07 | Drawer Whoosh | Mini file browser | Slides a drawer in and out |
| 08 | Modal Open | Open dialog button | Dialog scales in, then dismisses itself |
| 09 | Modal Close | Dialog × | Closes the dialog; a quiet Reopen resets it |
| 10 | Notification Ping | Bell | Rings, drops a toast, plays a two-note ping |
| 11 | Hover Detent | Nav rows | Pointer or keyboard focus ticks quietly |
| 12 | Countdown Pulse | Countdown | 3–2–1 with a lifted final pulse |

**02 · Live synth rack**

- Waveform: `sine`, `triangle`, `square`, `sawtooth`, applied to every tonal layer.
- Base pitch 80 Hz–4 kHz (logarithmic), decay 20–1200 ms, lowpass cutoff 140 Hz–14 kHz, gain 5–90%.
- A Canvas 2D readout drawn from the same layer data: per-column peak envelope (lime), min/max waveform (ink), a playhead on each trigger, and peak / duration / layer / node counts.
- Sliders reshape the sound on release; the waveform, card metadata and generated code follow on every input.
- Per-sound tuning is kept in `localStorage`; Reset restores the recipe.

**03 · Export drawer**

- **playSound()** — the exact tuned layers for the selected sound plus a compact scheduler, with lazy `AudioContext`, compressor, master gain, mute guard and a `prefers-reduced-motion` guard. Paste into a `<script>`; call `playSound()`.
- **ui-foley.js** — one ES module with all twelve sounds at the current tuning, `playSound(name, { volume, pitch })`, `setMuted(on)`, `NAMES`, and a default export. Copy it or download it as `ui-foley.js`.
- Copy uses the Clipboard API with a visible confirmation; the download is a Blob, generated in the page.

Standalone snippets measure roughly 2.7–3.1 KB including the scheduler and buses; the layer data for one sound is about 0.3 KB. The module with all twelve is about 7 KB.

## Run it

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8080
```

Runtime files: `index.html`, `sandbox.config.json`, and `src/` (`fonts.css`, `styles.css`, `recipes.js`, `audio.js`, `codegen.js`, `app.js`). No package manager, no bundler, no network requests.

## Files

```
webaudio-foley-kit/
├── index.html
├── sandbox.config.json       # {"template": "static"}
├── src/
│   ├── fonts.css             # Switzer + Commit Mono, WOFF2 data URIs
│   ├── styles.css
│   ├── recipes.js            # the twelve recipes and their layer builders
│   ├── audio.js              # context, scheduler, offline sampler
│   ├── codegen.js            # standalone snippet + ES module writer
│   └── app.js                # rack, widgets, canvas, drawer, keyboard
└── verify/                   # Puppeteer suite, screenshots, results (not deployed)
```

## Verification

`verify/verify.mjs` runs 99 checks in headless Chromium at `1440×900`, `390×844` and `844×390`: layout overflow, every play button and every widget trigger, slider → waveform → code propagation, waveform switching, reset, drawer tabs, clipboard, real download, module import through a mocked `AudioContext`, snippet execution and its mute guard, mute/volume, keyboard shortcuts, persistence, reduced motion, and console cleanliness.

```bash
LD_LIBRARY_PATH=/workspace/tools/atklibs/root/usr/lib/x86_64-linux-gnu:/workspace/tools/atklibs/extra \
  node verify/verify.mjs
```

## Sound design notes

- No voice starts at full gain: every layer ramps in over at least 0.5 ms, which is what keeps a click a click and not a pop.
- Noise is a single looped 1.5 s buffer, band- or high-passed per layer; tonal layers run through a lowpass at the rack's cutoff.
- The compressor sits at −16 dB threshold, ratio 4, so stacked chimes stay under control without a limiter.
- `prefers-reduced-motion` mutes the exported sound by default, as requested; delete the single guard line to keep sound for those visitors.
- The in-app mute button and master volume are separate from the exported guards; exports carry a mute flag (`setFoleyMuted` / `setMuted`).

## Fonts

- **Switzer Variable** — Indian Type Foundry, free via Fontshare (ITF Free Font License).
- **Commit Mono** — Eigil Nikolajsen, SIL Open Font License 1.1.

Both are embedded locally as WOFF2 data URIs. No `Inter`, `Geist`, `Space Grotesk` or `Instrument` anywhere.
