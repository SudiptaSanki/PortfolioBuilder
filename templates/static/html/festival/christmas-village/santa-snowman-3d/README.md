# Hollyhollow — a 3D Christmas & snowman village

A four-page festive template built around a hand-modelled Three.js village. No build step, no CDN: three.js r160 and both typefaces are vendored into the folder, so it runs from any static server.

**Pages**

| Page | File | What it is |
| --- | --- | --- |
| The village | `index.html` | Full-viewport 3D square: snowman, timber cabin, lit fir, sleigh & reindeer, market stall, nine unwrappable gifts, camera presets, gift counter, festival programme, field notes, visiting details, lantern-letter form. |
| Workshop | `workshop.html` | Santa's toy & ornament bench. Live 3D preview of a bauble, bell, star or gift with glass/trim/finish/charm/size controls; a six-slot bench shelf saved to `localStorage`; craft notes and care accordion. |
| Countdown | `countdown.html` | Live countdown to the Eve bell, Christmas morning or New Year; an interactive 3D advent wreath (click a candle); a five-week advent strip; an eight-bell choir that really rings through Web Audio. |
| Decorator lab | `lab.html` | Full-bleed tree scene with four live dials — snowfall rate, fairy-light twinkle, ornament density, cabin warmth — four atmosphere presets, live stats, and a PNG "postcard" export. |

## The 3D scenes

Everything is modelled in code with three.js primitives — no external models or textures.

- **Snowman ("Bramble")** — three stacked snow spheres, coal eyes and a coal smile, carrot nose, tilted top hat with a holly band, a chunky cranberry scarf, twig arms. The head turns to follow the pointer, he breathes, and clicking him (or the canvas) makes him wave and chime.
- **Gifts** — nine wrapped boxes with crossed ribbon and hand-built bows. Click any box to lift the lid, scatter confetti and count it in the "gifts unwrapped" panel. All nine plays a peal; the reset button wraps them again.
- **Fir** — five stacked cone tiers with snow collars and clumps, 170 instanced fairy lights placed on the exposed branch skirts (twinkling shader), 34 instanced baubles, and a turning brass star.
- **Cabin** — gabled timber cabin with snow roof, icicles, a wreath, a porch lantern, nine warm eave bulbs and a chimney that smokes.
- **Sleigh & reindeer** — brass runners, red body, a seated Santa and two stylised reindeer with antlers.
- **Market stall, lamp posts, fence, snow banks, path, hills, moon, stars, aurora and 2,400 falling-snow particles.**
- **Camera** — drag to orbit, wheel to zoom, four presets (Full Village, Snowman, Gift Stack, Tree & Lights), keyboard `1`–`4`. Auto-drifts slowly when idle.
- **Advent wreath** — instanced fir sprigs, 96 snow clumps, berries, four coloured candles and a central white candle. Clicking a candle lights it, with flicker and a warm point light, and updates the DOM strip.
- **Workshop** — a turned ornament on a brass platter under a pendant lamp, with rebuildable materials: gloss/satin/velvet, six glass colours, five trims, four charms, 60–120 mm.
- **Lab** — 200-ornament instanced tree, 300-bulb shader, 2,600 snow particles, and a cabin whose windows, stove light and smoke respond to the warmth dial.

## Sound

Web Audio only, created on the first explicit sound toggle (never autoplay). A small additive-synthesis bell with a generated parish-room impulse reverb, plus filtered-noise clicks and whooshes for camera moves. Sound is off by default and the toggle lives in the header and drawer. The bell names/notes are C5–C6 in `sound.js`.

## Palette & type

| Token | Value | Use |
| --- | --- | --- |
| Deep Pine Night | `#0B2118` | ground / page |
| Pine raised | `#103026` | panels |
| Snow Crisp | `#F4F7F5` | text, snow |
| Holly Cranberry | `#D92B3A` | primary CTA, scarves, ornaments |
| Warm Fairy Gold | `#F5B731` | light, stars, accents |
| Ice Sky | `#7DD3FC` | cool highlights |

Type: **Switzer** (400–800) for display and body, **Commit Mono** (variable) for labels, figures and tickets. Both self-hosted as base64 WOFF2 in `assets/css/fonts.css`.

## Files

```
santa-snowman-3d/
├── index.html
├── workshop.html
├── countdown.html
├── lab.html
├── sandbox.config.json        {"template":"static"}
└── assets/
    ├── css/
    │   ├── fonts.css          self-hosted Switzer + Commit Mono
    │   └── main.css           design system, all four pages, responsive
    ├── js/
    │   ├── sound.js           Web Audio bell foundry
    │   ├── site.js            header, drawer, sound switch, forms, ICS, accordions
    │   ├── scene-kit.js       renderer, camera rig, snow, sky, aurora, glow helpers
    │   ├── village.js         the index scene (all builders)
    │   ├── workshop.js        ornament turntable + shelf
    │   ├── countdown.js       countdown, advent dates, wreath, bells
    │   └── lab.js             tree, cabin, sliders, presets, PNG export
    └── vendor/
        └── three.module.min.js   three.js r160 (MIT)
```

## Run it

Any static server:

```bash
cd santa-snowman-3d
python3 -m http.server 8000
# open http://localhost:8000/
```

Deploy to CodeSandbox as a static sandbox (no `package.json` — include `sandbox.config.json` with `{"template":"static"}`, then POST the file map to `https://codesandbox.io/api/v1/sandboxes/define?json=1`).

## Accessibility & performance

- Skip link, visible focus rings, ARIA pressed/selected/expanded states on every toggle, `aria-live` on counters and messages, Escape closes the drawer and mobile lab sheet.
- All controls are real buttons/inputs and work by keyboard; the 3D canvases have descriptive `role="img"` labels and clicking is never the only way to do anything (presets for camera, buttons for gifts, DOM strip for candles).
- `prefers-reduced-motion` cuts particle counts, auto-drift and long transitions.
- Renderer DPR capped at 1.7–1.8; scenes pause when the tab is hidden or the canvas leaves the viewport; all geometry is low-poly; no shadow maps larger than 2048.
- No external requests at runtime: fonts, three.js and every texture (snow sprite, awning stripes, contact shadow) are generated or embedded locally.

## Credits

- three.js r160 — MIT.
- Switzer — Indian Type Foundry, free for personal and commercial use.
- Commit Mono — Eigil Nikolajsen, SIL Open Font License.
- Everything else (models, copy, copywriting, scene design) is original for this template.
