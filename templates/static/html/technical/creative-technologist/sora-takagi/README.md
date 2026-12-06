# Sora Takagi — motion and interface portfolio

A four-page template for a creative technologist or motion designer. Dark editorial layout, oversized Swiss type, one mint call to action, and a real WebGL character in the hero instead of a video.

## Type

- **Switzer** for display and body (Fontshare, ITF Free Font License), weights 400/500/600/700 embedded as WOFF2 data URIs.
- **Commit Mono** for dates, times, axis readouts and the lab's technical labels (SIL OFL 1.1, variable `wght` 200–700), embedded the same way.
- No other families. No mono on prose.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| Midnight plum | `#151026` | page ground |
| Chalk | `#F2F4F0` | text, 16:1 on plum |
| Electric mint | `#2EE59D` | the single CTA, active states, the character's glasses |
| Signal coral | `#FF5A36` | marks, dots, the brand dot, error states |

Plum on mint measures 10.4:1, so the CTA and the lab poster carry plenty of contrast.

## Stack

Hand-written HTML, CSS and ES modules. No framework, no build step, no bundler.

- `assets/css/main.css` — the whole design system, ~1,100 lines.
- `assets/js/site.js` — header, drawer, Kyoto clock, scroll reveals, ledger previews, archive filters, exploded view, form validation, line-boil timer.
- `assets/js/character.js` — Three.js hero character (module).
- `assets/js/lab.js` — the twelve-effect bench.
- `assets/vendor/three.module.min.js` — Three.js r160, self-hosted, MIT.
- `assets/fonts.css` — the two typefaces as data URIs, so the site works from a single folder with no font requests.

## What is on each page

- **index.html** — split hero with the live 3D bust, a case-study ledger with a pointer-following preview, an interactive three-layer exploded view of a transport control, a studio note, footer with live Kyoto time.
- **work.html** — twelve-project archive with working filters (`product`, `motion`, `installation`), inline detail expansion, a split-screen Kaiso case study with a sticky shutter drawing, and a four-layer camera exploded view.
- **lab.html** — the motion bench: push, cube, blinds, shatter, pixelate, page curl, kaleidoscope, repeater, text scramble, variable axis, wave text, motion path. Plus two toggles (animations, sketch boil at 8fps) and a real frame-rate readout.
- **about.html** — manifesto, five capability entries, a four-frame hand-drawn sketch strip with a turbulence boil filter stepped at 8fps, and an inquiry form that validates on blur and confirms inline.

## The character

`assets/js/character.js` builds a stylised clay bust from primitives: a lathed torso, a sphere skull and jaw, torus glasses in mint, a knit beanie, and a pupil disc per eye. The head group, glasses and pupils follow the pointer with damping; the chest breathes, the eyes blink (the eye group squashes, so the pupil never clips), and a click or tap triggers a nod, raised brows and a coral ring.

- Pointer tracking runs on `pointermove` and is clamped to the canvas, so it works with a mouse, a trackpad, a pen and a drag on touch.
- `prefers-reduced-motion` (or the lab's toggle) stops the idle loop and renders a still frame.
- The rAF loop pauses when the canvas leaves the viewport or the tab is hidden.
- If WebGL is unavailable the canvas is replaced with a plain notice; nothing else on the page changes.

## The lab

Each effect is its own implementation, no libraries:

- **DOM transitions**: push (transform), cube (3D hinge at the left edge), blinds (14 strips flipping 38ms apart), shatter (40 tiles with a mid-flight hold).
- **Canvas**: pixelate (real downscale to 16px blocks), page curl (stripe-by-stripe fold with a paper back and shadow), kaleidoscope (eight mirrored wedges drawn once, revealed with a mask), repeater (twelve aspect-correct mini posters).
- **Type**: scramble, variable weight morph on Commit Mono, per-letter wave, and an SVG motion path driven by `offset-path`.

With animations off, every bench item becomes an instant cut, and the status line says so.

## Accessibility

Skip link, visible focus rings on every control, 44px minimum hit areas, `aria-expanded` on the drawer and ledger rows, `aria-pressed` on filters and toggles, labelled range inputs, `aria-live` on the lab status, honest alt text and a `role="img"` label on the canvas. The drawer closes on Escape, on link click and when the viewport widens.

## Targets

Design studios and independent creative technologists who need a portfolio that demonstrates motion rather than describing it. It also works as a reference build for product teams that want to see a motion system carried through a whole site.

## What makes it different

Most portfolio templates show a reel. This one ships the interactions: the hero is a live 3D character, the work page has real filters, and the lab is twelve working effects with a frame-rate readout. It is also built to survive the boring tests — keyboard, reduced motion, small screens, WebGL off.

## Deploy

The folder is a static site. `sandbox.config.json` sets `{"template": "static"}` for CodeSandbox, and there is no `package.json` on purpose: with one, CodeSandbox treats the folder as a bundler project and serves the CSS as HTML.

## Notes

- All names, projects, clients and metrics are invented.
- The inquiry form is front-end only. It validates, confirms inline and offers the address to copy; wire `form.inquiry` to a form endpoint if you want it to send.
- Fonts and Three.js are third-party assets under their own licences (see above).
