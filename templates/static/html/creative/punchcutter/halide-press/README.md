# Halide Press

A four page static site for an independent type foundry and risograph workshop in Sheffield. Clay paper carries the page, Prussian ink holds the structure, vermilion runs the press and chartreuse stamps the parts you press. Every control is built from dots: stitched borders, perforated edges, halftone fills.

The foundry, its typefaces, editions, prices, staff, address and phone numbers are invented. Replace them before use.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Home: hero plate with a circular studio stamp, live impressions counter, drum status, pull a proof, stock strip, current plates, the ink system, the five families, the four passes, a client quote and a perforated closing panel |
| `specimens.html` | Twelve specimens with a sticky filter bar (All, Display, Text, Mono, Prints), a sheet dialog for every item, a proof list that collects what you want, a dotted button lab and an overprint tester |
| `pressroom.html` | The four passes as a tab stepper with a drum schematic that follows the pass, a nine step OKLCH tone table with measured contrast against three grounds, a chromatic shadow comparison, the drum schedule and the paper library |
| `contact.html` | A validated print brief with inline errors, error summary, reference number and reset, plus the workshop address, hours and what to send |

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

There is no build step, no framework, no package file and no network request at runtime. Fonts are embedded as WOFF2 data URIs in `assets/fonts/fonts.css`, photographs sit in `assets/img/`.

## The colour system

Tokens live at the top of `assets/css/main.css`.

```
--clay         #f0d9d0   90%  canvas, the paper
--clay-deep    #e6c8bb    band behind the steps and the paper library
--card         #f7ebe6    raised cards, form panel, dialog
--ink          #14233c    structure, text, dark bands
--ink-mute     #40536e    secondary text, 5.8:1 on clay
--verm         #d94e28    the identity vermilion, halftone, stamps, rules
--verm-btn     #c8431f    filled buttons, 4.91:1 with white
--verm-deep    #a83718    links and errors on clay, 4.82:1
--chart        #c9e23f    stamps, active marks, 10.81:1 on Prussian
```

Three rules are doing the work beyond a 60 / 30 / 10 split:

**Tone distance, not just hue.** Every light surface is a clay tint and every dark surface is a Prussian tint, so the page reads as one family of colour. The tone table on `pressroom.html` walks hue 261 from tone 15 to 95 in steps of 10 with a chroma taper at both ends, and prints the measured WCAG ratio against clay, card and Prussian. The numbers are measured, not estimated, and the table marks whichever rows clear 4.5:1 on the ground you pick.

**Chromatic shadows.** Nothing casts a grey shadow. Every elevation is mixed from the ink:

```css
box-shadow: 0 12px 28px -8px color-mix(in oklch, #14233c 22%, transparent);
```

The pressroom has a switch that swaps the chromatic shadow for a neutral grey, so the difference is visible on the same card.

**Perceptual gradients.** The ink discs use `linear-gradient(in oklch 135deg, ...)`, which keeps the midpoint saturated instead of dropping through grey the way an sRGB gradient does.

There is no pure black and no warm cream anywhere in the build. The darkest value is Prussian ink `#14233c` and the lightest is the form field paper `#fbf3ef`.

### Contrast, measured

| Pair | Ratio |
| --- | --- |
| Ink `#14233c` on clay `#f0d9d0` | 11.64:1 |
| White on vermilion button `#c8431f` | 4.91:1 |
| Chartreuse `#c9e23f` on Prussian `#14233c` | 10.81:1 |
| Mist `#eef3f9` on Prussian | 14.10:1 |
| Muted `#40536e` on clay | 5.80:1 |
| Vermilion link `#a83718` on clay | 4.82:1 |
| Vermilion `#d94e28` on clay | 3.06:1, graphic use only |

The identity vermilion `#d94e28` sits below 4.5:1 for small text, so filled buttons use `#c8431f`, the same hue two steps deeper, and `#d94e28` stays for dots, rules, halftone and large display marks.

## The dotted controls

Every button shares one recipe. A dotted stitch sits inside the fill, and a halftone dot matrix fades in on hover.

```css
.btn::before {
  content: "";
  position: absolute;
  inset: 4px;
  border: 2px dotted rgba(255, 255, 255, 0.85);
}
.btn::after {
  background-image: radial-gradient(currentColor 1.05px, transparent 1.2px);
  background-size: 6px 6px;
  opacity: 0;
  mix-blend-mode: soft-light;
}
.btn:hover::after { opacity: 0.75; }
```

The lab on `specimens.html` exposes dot size, dot gap, stitch style and ink, renders the button live and prints the CSS for the current settings. Copy puts it on the clipboard, or selects it for a manual copy when the browser blocks the clipboard.

Four stitch styles come out of the same panel: dotted, dashed, solid and perforated. The perforated closing panel on the home page cuts its scalloped edge with repeated radial gradients painted in the page colour, which survives the shadow and any zoom level.

## The interactions

**Press counter.** `site.js` starts at 148,206 and adds an impression every 1.4 seconds, with a live Sheffield clock from `Intl.DateTimeFormat`. Pull a proof adds one, flashes the figure and issues a proof number such as `HP-2612-5209`. Under `prefers-reduced-motion` the count stays still.

**Filters.** `specimens.js` matches `data-filter` against `data-cat`, updates `aria-pressed` and the count line, and writes the filter into the URL so a link like `specimens.html?filter=print` opens on the right shelf.

**Specimen sheet.** A native `<dialog>` opened with `showModal()`, so focus is trapped and Escape closes it without extra code. The record for all twelve items sits at the top of `specimens.js`: glyph lines, styles, glyph count, formats, printing note, stock, drum settings and price. Closing returns focus to the button that opened it, and a click on the backdrop closes it too.

**Proof list.** Adding an item fills the bar at the bottom with a count and the names, and the bar can be dismissed out of the way. It is in memory only, which suits a demonstration; wire it to a store if you want it to survive a page load.

**Dotted button lab.** Four controls write CSS custom properties onto the live button and rebuild the code panel. The code is the same recipe the site uses, so anything you build there can be pasted straight into `main.css`.

**Overprint tester.** Two ink pickers, a blend mode and a coverage slider. The shapes use a halftone dot field whose radius and spacing follow coverage, and the readout multiplies the two ink colours in the same way the press does, then measures the result against clay and Prussian. The default pair, vermilion under Prussian, comes out at `#110b09` at full ink.

**Four pass stepper.** Tabs with proper `role="tab"`, `aria-selected` and `tabindex`, arrow key support, previous and next buttons, and a drum schematic that dims the parts not in play. Each panel carries its own specs.

**Tone table.** Nine measured ratios against three grounds. Choosing a ground marks every row that clears 4.5:1 and reports the count.

**Print brief.** `contact.js` checks six fields, writes a message under each, marks `aria-invalid`, focuses the first problem and fills the alert region. A valid brief hides the form, shows a confirmation with a reference in the `HP-2612-0000` form and the facts that were sent, then moves focus to the heading. Send another resets everything and returns focus to the name.

## Type

Fraunces (variable, optical size 9 to 144) for display, Familjen Grotesk for text, DM Mono for labels, figures and ink codes. All three are latin subsets embedded in `assets/fonts/fonts.css`, so there is no flash of a fallback face and no request to a font service.

The specimen tiles set the ghost letter with `::after` at a 4px offset in vermilion, which is how a two drum print looks when the registration is a hair out.

## Accessibility

Skip link, one `h1` per page, landmarks, visible focus rings (chartreuse on dark bands, ink on clay), and a drawer with `aria-expanded`, `inert` when closed, a focus trap, Escape to close, scroll lock and a self close when the window grows past 980 px. The drawer and the specimen sheet both scroll on their own, which matters on short landscape phones. Filter chips use `aria-pressed`, counters use `role="status"`, form errors are tied to their fields with `aria-describedby`, and the dialog returns focus. Under `prefers-reduced-motion` the reveals, marquee, counter, press flash and smooth scrolling stop.

Photographs carry descriptive `alt` text, the drum schematic is a labelled figure, and decorative marks are hidden from assistive tech.

## Editing

**Copy.** Everything is plain HTML. Search for `Halide` to find the placeholders. There are no em dashes or en dashes anywhere in the copy on purpose.

**Photographs.** Four files in `assets/img/`: `hero-press.jpg` at 1500 x 1125 and three plates at 1100 x 1100. Replace them at the same aspect ratio and keep the JPEG quality moderate, because the deploy inlines them.

**Catalogue.** Items live twice: the card in `specimens.html` and the record in `specimens.js`. Change both, and keep the `data-slug` and the object key in step. Counts in the filter chips and the "Showing" line are written by the filter script from the cards, so they stay right when you add or remove one, as long as you update the numbers in the chip labels.

**Tone table.** Every row carries `data-clay`, `data-card` and `data-prus` ratios plus the measured values printed in the cells. If you change a hex, recompute all four numbers or the table starts lying.

**Form.** The brief is a demonstration and sends nothing. To make it live, point the `<form>` at your own endpoint and remove the `preventDefault()` call. The reference number is generated on the client.

**Colour.** Change the tokens at the top of `main.css`. If you swap the vermilion, keep the filled button pair at 4.5:1 or better with white, and keep the chartreuse above 7:1 on Prussian.

## Files

```
index.html
specimens.html
pressroom.html
contact.html
sandbox.config.json
assets/css/main.css
assets/js/site.js
assets/js/specimens.js
assets/js/pressroom.js
assets/js/contact.js
assets/fonts/fonts.css
assets/fonts/fraunces-normal.woff2
assets/fonts/familjen-grotesk.woff2
assets/fonts/dm-mono-400.woff2
assets/img/hero-press.jpg
assets/img/plate-overprint.jpg
assets/img/plate-inks.jpg
assets/img/plate-pull.jpg
```
