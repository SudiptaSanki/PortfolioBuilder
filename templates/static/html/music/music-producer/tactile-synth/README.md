# Tactile Synth

A four-page template for an independent modular field synthesizer and drum-machine
workshop. Background-less transparent cutout hardware, an exploded six-layer
instrument driven by scroll, and a cool ash / matte charcoal / signal lime / cobalt
system.

## Pages

| Page | What it carries |
| --- | --- |
| `index.html` | Oversized top-band display type, six-layer scroll-driven exploded cutout synth, Web Audio poly pad, pour-scroll cell and gain meter, firmware/MIDI toasts |
| `modules.html` | Sixteen floating cutout modules with no card boxes, category chips, search and empty state, high-pass and voice sliders with a live filter curve, module modal / mobile bottom sheet, paginated panel revisions, skeleton-loaded drops |
| `acoustics.html` | Harmonic heat map with hover readout and click-to-audition, ASCII scroll-reveal waveform patcher, eyes-follow oscilloscope VU badge, tooltips and popover, field-recording carousel |
| `custom.html` | Three-step colourway and switch-weight builder with a live recoloured preview and running total, bat-toggle extras, accordion, validated build-request form |

## Stack

- Static HTML, one stylesheet per page plus `main.css`, ES modules per page.
- Self-hosted Switzer (400/500/600/700) and Commit Mono (400/700) as woff2 in
  `assets/fonts/`, declared in `assets/fonts.css`.
- All hardware art is hand-authored inline SVG with no raster assets: every part is
  a transparent cutout, and the top plate's holes are real `fill-rule="evenodd"`
  cut-outs so the studio band shows through the assembled instrument.
- Web Audio (no libraries) for the poly pad, harmonic audition and carousel motifs.
- `prefers-reduced-motion` respected for the explosion, ASCII reveal, eyes and scope.

## Run

Serve the folder over HTTP (ES modules need it), for example:

```
python3 -m http.server 8000
```

`sandbox.config.json` is set to `{"template":"static"}` for CodeSandbox delivery.
