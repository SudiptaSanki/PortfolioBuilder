# Soren Sailworks

A four-page template for a carbon wing-sail loft. Index-first directory hero,
background-less cutout wing-sail scroll-explode, polar matrix, and a three-step
rig brief. No build step, no dependencies, no bundler.

## Files

```
index.html          index-first directory hero + cutout scroll-explode
                    + apparent-wind gauge + toasts + Web Audio toggle
rigs.html           16 transparent SVG cutouts + chips + range sliders
                    + modal/bottom sheet + pagination + skeleton + empty state
aerodynamics.html   heat-map polar matrix + ASCII tuft reveal
                    + follower masthead optic + popover/tooltip + carousel
loft.html           3-step stepper + toggle switches + validated form + accordion
assets/fonts.css    Switzer + Commit Mono, inlined as woff2 data URIs
assets/css/         base, art (cutout styling), and one stylesheet per page
assets/js/          wing-art (SVG cutouts), site (chrome, audio, toasts), one per page
sandbox.config.json static CodeSandbox template
```

## Palette

| Token | Value | Role |
| --- | --- | --- |
| Deep Marine Navy | `#061326` | base band, header, tools panel |
| Crisp Salt | `#F2F6FA` | alternating band, cutout ground |
| Electric Lime | `#84CC16` | primary CTA, active states, live data |
| Signal Orange | `#F97316` | secondary marker, hydraulics, caution |

Switzer carries display and body; Commit Mono carries every number, label and
readout. Both fonts are self-hosted inside `assets/fonts.css` as base64 woff2, so
the template renders identically from a static host with no font requests.

## The cutouts

`assets/js/wing-art.js` draws every cutout as inline SVG: no raster, no
backplate, no rounded card behind the art. `rigSVG()` builds the wing-sail rig
in four configurations (single-skin sloop, twin-skin, two-element solid wing,
twin mast) and exposes each physical part as `[data-part]` so the index page can
translate them apart on scroll. `partSVG()` builds the sixteen shop components.

## Behaviours worth knowing

- **Index preview** — hover or keyboard-focus a directory row to float the rig
  cutout; the `+` button at the end of each row adds to a shortlist kept in
  `sessionStorage` and reflected in the count above the index.
- **Scroll explode** — the section is 400vh with a sticky 100vh stage; scroll
  progress translates five parts, fills the separation meter and lights the
  five annotations. Reduced-motion visitors get the exploded state, static.
- **Apparent-wind gauge** — fills with scroll position through its own band,
  from 0 to 24.6 kn apparent; the needle, AWA, true wind, boat speed and heel
  readouts all derive from that single progress value.
- **Sound** — off by default. The header toggle builds a Web Audio graph on the
  first click: a halyard clank (noise burst + three metallic partials) and a
  wind-shear bed (bandpassed noise with a slow LFO). Nothing is downloaded.
- **Rigs** — chips and two range sliders (rated load, part mass) filter
  sixteen cards; paging is recomputed from the filtered set; an impossible
  combination shows the empty state; cards open a modal that becomes a bottom
  sheet under 860px.
- **Aerodynamics** — 42 heat-map cells, each with its own CL, CD, L/D and drive
  readout; the ASCII tuft plot types itself in when it scrolls into view and can
  be replayed; the masthead optic tracks the pointer and blinks.
- **Loft** — three steps with per-step validation, a live mass/lead/budget
  estimate that reacts to the four layup switches, an edit-able summary, and a
  success panel with a reference number. Nothing is transmitted anywhere.

## Live

- Preview: https://rlscf6.csb.app/
- Editor: https://codesandbox.io/s/rlscf6

## Local check

```
python3 -m http.server 8000   # from this folder, then open localhost:8000
```

Verified at `1440×900`, `390×844` and `844×390`: zero horizontal overflow on all
four pages (scrollWidth = clientWidth at every size), 44 interaction checks on
desktop and 13 on phone, plus a live pass across all four pages on the sandbox
above.
