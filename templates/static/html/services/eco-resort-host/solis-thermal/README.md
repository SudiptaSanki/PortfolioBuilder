# Solis Thermal

A four page site for a geothermal bathhouse and architecture studio at Vikanes, on the Hardangerfjord. Deep fjord teal ground, mist ice plates, and one coral that marks everything you can press. The buttons are perforated, the rings are made of dots, and the water temperatures move while you watch them.

Open `index.html` in a browser. There is no build step, no package manager and no server. Every page, style, script, font and photograph travels with the folder.

## Pages

| File | What is on it |
| --- | --- |
| `index.html` | Split hero with live water telemetry and dotted ring CTAs, the four pools with temperature anchored surfaces, a linked temperature scale, the twelve step OKLCH ramp with a chroma taper chart, the studio note and a closing band |
| `baths.html` | Eight thermal circuits with working filters and a live count, a spec dialog for each circuit, and a temperature and contrast explorer that mixes colour in OKLab and measures its own ink |
| `architecture.html` | The building in one paragraph, a north wall section you can select material by material, measured label contrast on each material, and the five stage stone and steam accordion |
| `visit.html` | A reservation brief with inline errors, an error summary, a live estimate, a generated reference, a prepared mail draft and a full reset |

## Stack

Plain HTML, CSS and JavaScript. No framework, no bundler, no dependencies.

- `assets/css/main.css` holds every style, the responsive rules, the landscape drawer rules and the reduced motion block.
- `assets/js/site.js` is one file with a module per page. Each module waits for its own elements, so all four pages share it.
- `assets/fonts.css` carries Schibsted Grotesk and IBM Plex Mono as woff2 data URIs, latin and latin-ext, so the type renders the same offline and on a static host that stores text only.
- `assets/img/` holds four photographs, 1024 by 1536 for the two portrait frames and 1536 by 1024 for the two landscapes.
- `sandbox.config.json` sets `{"template": "static"}` so CodeSandbox serves the folder as it is.

## The colour system

The palette is written in OKLCH so lightness is a real axis. Two colours with the same L read as equally bright, and chroma can be tapered without the hue drifting.

| Role | Hex | OKLCH | Where it lands |
| --- | --- | --- | --- |
| Fjord ground | `#0d2e33` | `oklch(28% 0.039 209)` | Page ground, hero copy, navigation |
| Deep plate | `#082226` | `oklch(23.4% 0.032 209)` | Footer, drawer, winter pool plate, shadows |
| Lifted plate | `#12393f` | `oklch(32% 0.044 209)` | Circuit cards, explorer panel, close band |
| Mist ice | `#d8ecee` | `oklch(92.9% 0.021 204)` | Light cards, the ramp frame, dialog, inputs on light |
| Seafoam | `#9fe3d8` | `oklch(86.7% 0.070 184)` | Cool water, dot fields, secondary marks |
| Thermal coral | `#ff6b35` | `oklch(70.5% 0.193 39)` | Every primary control, warm water, live telemetry, focus |
| Deep ink | `#0b2124` | `oklch(23.1% 0.028 207)` | Ink on coral and on mist plates |

Coral is never paired with white text. `#ff6b35` on `#0b2124` measures 5.89:1, and the same coral on white measures 2.84:1, so every coral control takes the dark ink. The explorer and the material panel compute their ratios in the browser rather than trusting a label.

The twelve step teal ramp on `index.html` is generated from the same numbers the CSS uses. Chroma peaks at step 500 (0.072) and tapers to 0.008 at step 050 and 0.030 at step 1000, so the light end loses colour before it loses lightness. The strip sits on a mist frame, which is what keeps the darkest steps reading as teal rather than as a hole in the page.

Temperature anchoring runs through the build. Cool water recedes: lower tone, less chroma, a thin seafoam edge, a smaller plate. Warm water advances: more chroma, a coral edge, a heavier tinted shadow. Each pool carries a `--warmth` value from 0.05 at the fjord intake to 1 at the hot spring, and the card mixes its own border, tint and shadow from it. Shadows use `color-mix(in oklch, #061b1f 28%, transparent)`, never black. Gradients declare `in oklch` where the hue should stay put.

There is no pure black and no warm cream anywhere in the stylesheet. The darkest value is `#082226`, a teal plate.

## The dotted system

Three treatments, used consistently.

- Perforated pill buttons: coral fill, a dot matrix printed across the fill, an inset dotted outline 6px from the edge, and an expanding dotted ring on hover and focus. The dot matrix shifts position on hover.
- Dot fields: radial gradient grids on hero corners, the hot spring plate, the cold intake plate, circuit cards and the closing band. Density follows the temperature: the warm plates carry more dots than the cool ones.
- Dot rings: circular controls and the hot spring plate use a repeating conic gradient masked to a ring, so the ring is made of separate dots. The close buttons and the spring plate rotate it slowly. Reduced motion stops it.

## Interactions

- The four telemetry readings drift every four seconds and the stamp is the current time in Oslo. The hero chip follows the long pool.
- Hovering or focusing a row on the temperature scale lights its pool and lifts its card. Enter or a click scrolls to it.
- The ramp cells are buttons. Selecting one updates the OKLCH readout, the usage note and the swatch. The taper chart is drawn from the same array.
- The circuit filters count what is left, hide the rest, and update the pressed state. The spec dialog is filled from the circuit data in `site.js`, opens with `showModal`, traps focus, closes on Escape, on the button and on a backdrop click, and returns focus to the card that opened it.
- The explorer mixes between three anchors in OKLab, converts the result back to hex and OKLCH, measures both inks with the WCAG relative luminance formula and picks the stronger one. The verdict, the badges and the dot scale follow the slider.
- The material section selects one of six materials. The wall section highlights its band, the panel swaps its copy, origin, thermal role, carbon, life and the places it lands, and the label ink is chosen from the measured contrast on that material.
- The process accordion keeps one stage open. Panels animate with `grid-template-rows` from `0fr` to `1fr`.
- The reservation form validates eight fields, rejects past dates and closed days, shows an error summary that links to each field, moves focus to the first bad field, clears errors as fields fill, updates the estimate from the circuit price and party size, and generates a reference such as `ST-2026-4821`. The mail draft is prepared but not sent. Plan another visit restores a clean form and focuses the name.
- The drawer opens under the menu button, traps Tab, closes on Escape, returns focus and unlocks the page. It scrolls to its footer in landscape.

## Replace the content

1. Swap the four photographs in `assets/img/` and keep the file names, or update the `src` values. The hero and the stone detail are portrait, the pool and the model are landscape.
2. Edit the copy in the four HTML files. Names, clients, addresses, temperatures and prices are sample content for a template.
3. Change the palette anchors at the top of `assets/css/main.css`: `--fjord`, `--fjord-deep`, `--fjord-lift`, `--mist`, `--seafoam`, `--coral`, `--ink`. The ramp in `site.js` and the explorer anchors are separate arrays, so change them together with the CSS tokens if you want the readouts to stay truthful.
4. Circuits live in the `CIRCUITS` object near the bottom of `site.js`. Each card in `baths.html` points at an id with `data-circuit`, filters read `data-cat`, and the warmth value drives the card tint.
5. Materials live in the `MATERIALS` object in `site.js`. Each pill has `data-mat-btn`, each band has `data-mat`, and the representative solid colour (`solid`) is what the contrast check uses.
6. Form rules are the `rules()` array in the visit module. Add a field in the HTML, then a rule with the same id.
7. The instants on the site are pinned to `Europe/Oslo` in `initTelemetry`. Change the time zone there and the opening hours in the four footers and the drawer.

## Verification

Checked in headless Chromium at 1440 by 900, 390 by 844 and 844 by 390 landscape on every page: no horizontal overflow, no console or page errors, no failed requests, every image decoded, every control named, every field labelled, one h1 per page, both families loaded, and no em or en dashes in the copy.

Every control was driven: filters, all eight spec dialogs, Escape and backdrop close, the explorer across its full range, every material, the accordion, the drawer with focus and scroll, the form's empty submit, closed day, valid submit, mail draft and reset.

The harness lives at `/workspace/solis-verify/verify.mjs` and records 246 checks with zero failures across the three passes.
