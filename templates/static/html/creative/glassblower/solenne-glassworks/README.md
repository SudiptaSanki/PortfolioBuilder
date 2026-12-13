# Solenne Glassworks

A four-page site for a borosilicate workshop: a flipped, right-aligned editorial hero with a
full-height transparent column drawing that comes apart at the joints as you scroll, a
sixteen-piece glassware catalogue drawn as line art, an annealing page with a kiln heat map
and a polariscope that watches the pointer, and a three-step commission form that prices the
work as you choose.

Everything runs from the folder. No build step, no package manager, no server code.

| Page | What it holds |
| --- | --- |
| `index.html` | Right-aligned editorial hero, left-bleed fractionating column that explodes on scroll, vacuum gauge that draws down with the page, leak-check simulation, five-part anatomy on the frost band, bench log, glass-harmonica and burner audio toggle, toasts. |
| `glassware.html` | Sixteen transparent SVG cutouts (condensers, columns, flasks, traps, manifolds, a PTFE key), chips and two range sliders, skeleton first paint, empty state, paging, and a detail modal that becomes a bottom sheet on a phone. |
| `annealing.html` | Twelve-hour kiln heat map with 96 readings and tooltips, the cooling curve printed and revealed in ASCII, dual polariscope eyes whose pupils follow the pointer, popovers for the strain/annealing/softening points, and a kiln-programme carousel. |
| `custom.html` | Three-step stepper with per-step validation, range and select controls, three switches, a live bench card with a running estimate, review block, `SG-26-####` receipt and reset, plus a four-question accordion. |

## Run it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8080
```

## Files

```
index.html · glassware.html · annealing.html · custom.html
sandbox.config.json            static template for CodeSandbox hosting
assets/fonts.css               Switzer + Commit Mono, embedded as data URIs
assets/css/main.css            all layout and type
assets/js/site.js              drawer, toasts, glass harmonica + burner
assets/js/index.js             scroll explosion, gauge, leak check
assets/js/glassware.js         catalogue data, filters, paging, detail sheet
assets/js/annealing.js         heat map, ASCII curve, eyes, popovers, carousel
assets/js/custom.js            stepper, bench card, validation, receipt
verify/                        headless Chromium harness (not part of the site)
```

## Type and colour

- **Switzer** (Fontshare, free licence) for text and display. Weights 400, 500, 600, 700, 800.
- **Commit Mono** (SIL Open Font License, v1.43) for readings, joints, prices, part numbers. Not used as decoration.
- Deep Petrol Blue `#071622` base, Frost Silver `#F1F5F9` alternating band.
- Electric Cyan `#06B6D4` is the primary action and instrument colour; Neon Coral `#F43F5E` is the secondary, used for hot readings, the stopcock key and the commission note.
- On the frost band the palette holds the same hues at a readable weight: petrol text, `#0E7490` accents, `#BE123C` for the warm notes.

## The drawings

There is no stock imagery in this folder. The hero column and all sixteen catalogue pieces are
hand-drawn SVG line art with transparent fills, so nothing sits in a box: the column bleeds off
the left edge, and each catalogue piece floats on the page between hairlines. Gradients are
defined once in `glassware.html` and referenced by each `<symbol>`; the detail sheet reuses the
same symbol, so a piece looks identical in the grid and in the sheet.

The hero column is five groups (`data-part="coil|vigreux|jacket|flask|stopcock"`). Scroll sets
`--p` on the hero from 0 to 1; each group translates by a different amount, the joints show as
dashed gaps, and the callout labels fade as the parts separate. The same value drives the
vacuum gauge needle and its mbar readout, from 1013 down to 8.

## The interactions

- **Audio**: the Sound button starts a five-oscillator glass harmonica (sine, slow tremolo) and
  a filtered-noise burner through one gain stage. It only builds an `AudioContext` on a real
  click, ramps to silence on a second press, and suspends on `pagehide`.
- **Leak check**: a 2.4 s pump-down that moves the readout from 1013 to 8.2 mbar, fills the bar
  and raises a toast.
- **Heat map**: hover or focus any of the 96 cells for zone, hour, temperature and stress.
- **ASCII curve**: generated from the cooling function at run time (84 × 20 characters), revealed
  in proportion to how much of the sheet is visible, with a replay button.
- **Eyes**: pupils track the pointer with a clamped offset; arrow keys move them when an eye has
  focus; the strain slider shifts the fringe colours from cyan through white to coral and changes
  the λ readings and the verdict.
- **Commission**: each step validates before it advances; the bench card updates live; the final
  submit writes an `SG-26-####` receipt and a toast, and the reset clears everything.

Motion respects `prefers-reduced-motion`: the vapour animation and blink interval stop, the
ASCII curve appears complete, transitions collapse to nearly instant.

## Verified

214 automated checks across `1440×900`, `390×844` and `844×390` in headless Chromium, 0 failures,
plus the same page-level pass again on the live `csb.app` build. The harness lives in `verify/`:
`lib.mjs` (static server and browser helpers), `audit.mjs` (interactions), `smoke.mjs`
(overflow, fonts, console), `shots.mjs` (section captures), `deploy.py` (CodeSandbox Define API).

Each page is checked at all three viewports for: HTTP 200, no console/page/network errors,
`documentElement.scrollWidth - clientWidth === 0`, both fonts loaded, an h1, the burger drawer
opening with focus inside and closing on Escape with the body unlocked, and the nav marking the
current page. Interaction coverage is listed in the checks themselves: scroll explosion, gauge,
audio, toasts, filters, sliders, paging, skeleton, empty state, modal focus trap, bottom sheet,
popovers, tooltips, carousel (buttons, dots, keys, wrap), stepper validation, switches, accordion,
receipt and reset.

## Notes

- Brand, address, phone, prices and batch numbers are invented for this template.
- The workshop runs Tuesday to Saturday; the copy says so, and nothing depends on the clock.
- The bench estimate is `base by form + length factor + finish options`, rounded to £5. It is
  labelled an estimate, never a quote.
