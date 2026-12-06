# Aurum Atelier

A four-page static template for a fine jewelry and metallurgy studio. Soft shell paper, lilac specimen fields, charcoal structure and canary gold for the places a hand goes. Every object is drawn by hand in SVG; the only moving picture is a Canvas study of light on polished gold, and it responds to the pointer.

The studio, its people, objects, prices, addresses and telephone numbers are invented. Replace them before using the template for a real practice.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Hero with the Canvas light study, three elastic specimen columns, the canary spread with the 22k marks, four selected objects, the lilac spread with the ring section drawing, the manifesto and process, and the commission band |
| `collection.html` | Twelve objects, filtered by category, each opening a spec drawer with materials, carats, hallmark, dimensions, weight, edition and price. A hallmark key sits below the grid |
| `atelier.html` | The metallurgy and colour lab: five alloys with composition bars and a thermal ruler, three test buttons measured live against three surfaces, and a full palette audit |
| `contact.html` | Studio details and a seven-field commission form with blur validation, a character counter and a receipt that issues a reference like `AA-26-4173` |

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

There is no build step, no framework, no package file and no network request at runtime. Fonts and scripts come from this folder.

## The spec drawer

Cards are real links (`collection.html?object=AA-014`), so a card can be shared or opened in a new tab. On the page, the link is intercepted and a native `<dialog>` opens from the right.

- `showModal()` puts the rest of the page out of reach, and `Escape` closes through the dialog's `cancel` event.
- Tab and Shift+Tab wrap inside the drawer, so focus never falls behind it.
- Closing returns focus to the card that opened it, and the `?object=` parameter is removed with `replaceState`.
- A deep link opens the right object on load; the back button moves between objects and closes the drawer.
- The close button and a click on the backdrop both close it.

## The light study

`assets/js/site.js` draws a pool of polished gold in Canvas 2D: a radial metal ground, 46 ripple rings with a specular arc on the lamp side, 96 finer polishing grooves, a broad sheet of reflected light and a hot spot that follows the pointer. The caption reports the lamp angle and sheen.

The study pauses when it scrolls out of view, when the tab is hidden, and when the visitor presses the pause button. With `prefers-reduced-motion: reduce` it draws one still frame and the button starts paused.

## The bench columns

Three vertical columns of specimens scroll at 13, 24 and 32 pixels a second. The track is cloned once so it loops without a jump. Hovering slows a column to a quarter speed; a wheel tick or a vertical drag adds an impulse that decays. With reduced motion the columns stay still.

## The lab

**Alloys.** A split-pill radiogroup (arrow keys move between metals) repaints the swatch, composition bar, composition figures, cast and anneal temperatures, hardness, and the marker on the thermal ruler. Values are plausible bench figures, not catalogue claims.

**Colour.** The three sample buttons are the studio's real buttons. Their colour is read with `getComputedStyle`, converted to sRGB through a one-pixel canvas (so `oklch()` and Display-P3 values resolve), composited over the surface, and measured with the WCAG 2.2 formula. Verdicts use 4.5:1 for normal text, 3:1 for large text and 7:1 for AAA. The outline button changes its ink on charcoal, and the reading shows why it has to.

**Palette.** Ten tokens are measured on load against the ink each one carries. Every pair in the sheet clears AA.

## The form

`assets/js/contact.js` validates on blur and on submit.

- Required: name, email, type, budget, timeline, notes. The telephone number is the only optional field.
- Errors are inline, tied to the field with `aria-describedby`, and repeated in a summary that links back to each field. Focus moves to the first error.
- The notes field counts 0 to 400 characters.
- On success the form is replaced by a receipt with a reference in the `AA-26-####` series and a summary of the brief. "Send another brief" resets everything.
- `contact.html?piece=AA-014` shows which archive piece the enquiry is about.

Nothing is sent anywhere: the form is a demonstration. To make it live, point the `<form>` at your own endpoint and remove the `preventDefault()` in `contact.js`.

## Editing

**Copy.** Everything is plain HTML. Search for `Aurum` to find the placeholders.

**Objects.** Two places hold object data: the card markup in `collection.html` and the `OBJECTS` map at the top of `assets/js/collection.js`. Add a card with `data-object="AA-000"` and `data-category="jewelry|hardware|vessels"`, then add the same key to the map. The drawer reads the map.

**Drawings.** All twelve objects are `<symbol>`s in the SVG sprite at the top of each page (ids `obj-*`). They are drawn with gradients defined once in the same sprite, so they scale cleanly. Edit a symbol and it changes wherever it is used.

**Colour.** Tokens sit at the top of `assets/css/main.css`. The five roles: `--shell` canvas, `--card` elevated surfaces, `--lilac` specimen fields, `--char` and `--bronze` structure, `--gold` for primary actions. Gold as words in running text uses `--gold-ink`, because gold on shell measures 2.6:1.

**Type.** Fraunces (variable, 300 to 600, with italic) for display, Instrument Sans for prose and labels, DM Mono for archive numbers, specs and buttons. All six files are embedded as WOFF2 data URIs in `assets/fonts/fonts.css`, so there are no font requests and no flash of fallback type.

**The bench columns.** Edit the cards inside `[data-bench-col]`. The script clones whatever is there, so any number of cards works. `data-speed` sets pixels per second.

## Accessibility

Skip link, one `h1` per page, landmarks throughout, and two-pixel focus rings that switch to gold on dark bands. Every control is a real button or link with a name. The mobile menu is a modal dialog with a focus trap, Escape, scroll lock, focus return, and a resize guard that closes it when the viewport reaches desktop width. The archive filters expose `aria-pressed` and announce the count through `aria-live`. The spec drawer traps focus and returns it. Form errors are connected to their fields. Under `prefers-reduced-motion: reduce` the reveals, the study, the columns and smooth scrolling stop.

## Files

```
index.html
collection.html
atelier.html
contact.html
sandbox.config.json
README.md
assets/css/main.css        tokens, layout, components, motion, responsive rules
assets/fonts/fonts.css     six WOFF2 files as data URIs
assets/fonts/              the same files, kept for reference
assets/js/site.js          header, menu, reveals, light study, bench columns
assets/js/collection.js    filters, spec drawer, deep links
assets/js/atelier.js       alloys, thermal ruler, contrast lab, palette audit
assets/js/contact.js       validation, counter, receipt
```

## Browser support

Chromium, Firefox and Safari current versions. `color-mix()`, OKLCH gradients, `@supports` Display-P3 accents, `<dialog>` and `dvh` are recent additions; older engines show the same layout with flatter gradients and no drawer entrance animation. Canvas 2D and `prefers-reduced-motion` are everywhere.

## Notes for hosting

The site is fully static and works from a domain root, a sub-path, or `file://`, because the scripts are classic deferred scripts rather than modules.

CodeSandbox's static template stores text only, so `fonts.css` carries the typefaces as data URIs. `sandbox.config.json` sets `{"template": "static"}` and there is deliberately no `package.json`, which would make CodeSandbox treat the folder as a bundler project and stop serving the CSS.
