# Frostvale — Crystal Snowglobe & Winter Market

A four-page decorative Christmas template built around a real, shakable 3D glass
snowglobe. Midnight-velvet palette, hand-built interiors, and live 3D tools for
wrapping a parcel, reading the market map and tuning the weather inside the dome.

- **Live:** https://hzszts.csb.app/
- **Editor:** https://codesandbox.io/s/hzszts
- **Stack:** plain HTML / CSS / ES modules + Three.js r160 (vendored, no CDN)
- **Deploy:** `sandbox.config.json` = `{"template":"static"}` — no build step

## Pages

| Page | What it is |
| --- | --- |
| `index.html` | Full-viewport **3D snowglobe** with drag-to-orbit, a **Shake Globe** button and counter, four interiors and a non-blocking music-box chime. |
| `gifts.html` | **Gift Studio** — a live 3D parcel: five wrap papers, five satin ribbons, four bows, a hand-written tag (34 chars) and a wax seal. |
| `market.html` | **Winter Market** — an illustrated, clickable ten-stall courtyard map with filters, keeper details, and a three-evening carol/event schedule. |
| `lab.html` | **Blizzard Lab** — the globe engine with sliders for swirl turbulence, snow count, glass tint and pedestal glow, five presets and a recipe readout. |

## What is inside the globe

- Hand-built glass dome with a fresnel rim, twin specular highlights and a
  brass + velvet pedestal carrying an engraved, curved `FROSTVALE` plaque.
- A snow-drifted bowl that meets the glass, a timber cabin with lit windows,
  smoking chimney, icicles, wreath and a string of coloured eaves lights.
- A snowman with top hat, carrot nose and velvet scarf; five ribboned gifts;
  five snowy pines; a lamp post; stone path; rim fence; drifting smoke;
  twinkling crystal sparkles.
- 1,240 snow crystals on individual orbits (up to 2,400 in the Lab) that erupt
  into a blizzard swirl when the globe is shaken.
- Four interiors — **Santa's Cabin**, **Snowman & Gifts**, **Midnight
  Starlight**, **New Year Gold** — each switching light, glass tint, snow tint,
  window glow and halo.
- A Web Audio music-box voice (off by default) that plays a short phrase on a
  theme change, a glissando on shake, and can be toggled from the header.

## Design system

**Palette — Midnight Velvet & Ruby**

| Token | Hex | Use |
| --- | --- | --- |
| Midnight Plum | `#160F24` (deep `#0C0714`) | page ground |
| Frosted Silver | `#F1F5F9` | text |
| Ruby Ribbon | `#E11D48` | primary CTA, accents |
| Champagne Spark | `#FBBF24` | eyebrows, brass, highlights |
| Ice Blue | `#93C5FD` | cool light, badges |
| Fir | `#3F7A5C` | trees, quiet success states |

**Typography:** self-hosted `Switzer` (400–800) for display and body,
`Commit Mono` (OFL) for labels, numbers and technical readouts. Both are
embedded as `data:` woff2 in `assets/css/fonts.css`, so the template travels as
plain text and never calls a font CDN.

**Layout language:** asymmetric hero, engraved double-ruled spec panels, mono
micro-labels, hairline dividers, one ornamental snowflake rule, a restrained
film-grain overlay, and a fixed header that turns to blurred plum on scroll.

## Structure

```
crystal-snowglobe-3d/
├─ index.html          home + globe
├─ gifts.html          gift studio
├─ market.html         market map + schedule
├─ lab.html            blizzard lab
├─ sandbox.config.json {"template":"static"}
├─ assets/
│  ├─ css/fonts.css    Switzer + Commit Mono (data URIs)
│  ├─ css/main.css     full design system
│  ├─ js/site.js       header, drawer, audio, reveals
│  ├─ js/globe-core.js Three.js snowglobe engine (Snowglobe class + THEMES)
│  ├─ js/index.js      home wiring
│  ├─ js/gifts.js      3D parcel studio + UI wiring
│  ├─ js/market.js     generated SVG stall map, filters, schedule
│  ├─ js/lab.js        sliders, presets, theme wiring
│  └─ vendor/three.module.min.js  Three.js r160 (MIT), vendored
└─ README.md
```

## Running locally

Any static server works; ES modules need `http://`, not `file://`.

```bash
cd crystal-snowglobe-3d
python3 -m http.server 8080
# open http://localhost:8080/
```

## Interactions & accessibility

- Canvas orbit by pointer drag (camera azimuth/polar with inertia) and arrow
  keys when the canvas is focused; `Space` shakes the globe.
- Theme controls are `aria-pressed` buttons with visible focus rings; the shake
  counter is announced via a live region.
- The mobile drawer traps focus, closes on `Escape`, scrim click, link click or
  resize past 980 px, and restores focus to the opener.
- Sliders are native `input[type=range]` with `<output>` readouts; presets are
  chips with pressed states.
- `prefers-reduced-motion` disables reveals, long transitions and camera shake.
- 3D scenes pause rendering when offscreen (IntersectionObserver) and cap DPR at 2.

## Verification (local, headless Chromium)

Run at `1440×900`, `390×844` and `844×390`:

- 4 pages × 3 viewports: **0 px horizontal overflow**, 0 console/page/network
  errors, WebGL renderers confirmed drawing (≈190 draw calls / ≈39k triangles).
- Click-through of every control: shake + counter, all 4 themes, orbit drag,
  audio toggle; all 5 papers, 5 ribbons, 4 bows, tag typing/counter, seal +
  wax, reset, spin toggle; all 10 stalls, 6 filters, 3 day tabs, keyboard
  `Enter` on a stall; all 4 sliders, 5 presets, theme buttons, shake, steady
  reset, and `lab.html?preset=gold` deep link.
- Drawer open/close, link navigation, `Escape`, and horizontal overflow of the
  panel checked on every page in portrait and landscape.
- Screenshots of the live site are saved at
  `downloads/crystal-snowglobe-3d-live.png` and
  `downloads/crystal-snowglobe-3d-gifts.png`.

## Notes

- Brand, names, prices and opening hours are fictional — this is a design
  template, not a real shop.
- Three.js is MIT; Switzer is ITF Free Font License; Commit Mono is OFL 1.1.
