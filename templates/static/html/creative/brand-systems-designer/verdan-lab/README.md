# Verdan Lab

A four-page static template for a botanical packaging and sensory identity studio. Built around a printed-label system: sage paper as the canvas, forest pine for the sections that carry weight, and plum used only where something is meant to be pressed.

No build step, no dependencies, no framework. Open `index.html` and it runs.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Split hero with a specimen plate, colour ratio strip, studio manifesto and facts, three services on pine, three featured editions, four-step process with a sticky photograph, founder quote, intake call |
| `editions.html` | Nine documented editions in a filterable grid, a spec sheet dialog on every card, the label lab (six colourways, three stocks, shortlist), current batch log |
| `journal.html` | Four process notes in a sticky card deck, the shelf test as a measured bar chart, a printed quarterly block |
| `contact.html` | Validated inquiry form with project type, run size, launch window, reference number and a reset path, plus studio and intake panels |

`sandbox.config.json` keeps CodeSandbox on the plain static template.

## Palette

The whole site is built on a triadic 60 / 30 / 10 split, stated on the homepage as a colour key and repeated in the footer.

| Share | Role | Colour |
| --- | --- | --- |
| 60% | Canvas and quiet bands | Sage `#d9ecdc`, sage deep `#cbe4cf` |
| 30% | Bands, service cards, footer | Forest pine `#163829`, `#1d4a37`, `#0f2a1e` |
| 30% | Cards on pine, type on pine | Mint white `#f0f8f1`, text `#eef7ef` |
| 10% | Buttons and lab accents | Plum berry `#8e2458`, hover `#731a46` |
| 10% | Micro badges and status marks | Terracotta `#c84b31` |

No `#09090b` and no warm cream (`#f4f1ea` / `#f6f4ef`) anywhere in the build.

## Type

| Face | Use | Delivery |
| --- | --- | --- |
| Fraunces | Headlines, quotations, edition titles | Variable woff2, embedded in `assets/fonts.css` |
| Instrument Sans | Body copy, navigation, controls | Variable woff2, embedded |
| DM Mono | Specimen labels, metadata, buttons | 300 / 400 / 500 woff2, embedded |

Fonts are data URIs, so the folder renders identically offline and on a static host with no font requests.

## Interactions

**Header and drawer.** The header gains a hairline after 12px of scroll. Below 980px the navigation becomes a `<dialog>` drawer that opens from the right, closes on Escape, on the close button, on a backdrop click, on any link, and on resize past the desktop breakpoint. Focus returns to the menu button and the page scroll is locked while it is open.

**Edition filters.** Five chips (All, Preserves, Infusions, Tinctures, Confectionery) show and hide cards, update a live count, mark the pressed chip, and reveal an empty state with a reset link.

**Spec sheets.** Every edition card opens a dialog with its category, batch size, stock, print method, colourway and a production note. Escape, the close button and the backdrop all dismiss it. `Try this colourway` closes the sheet, selects that colourway in the label lab and scrolls to it.

**Label lab.** Six colourways repaint a live label proof (background, ink, accent stripe and name). Three stocks change the surface: uncoated, brushed foil, kraft. Each ink was set against its own background; the lowest pair still measures 4.31:1. The shortlist holds one entry per colourway, can remove single entries and clears fully.

**Sticky notes.** Journal notes pin in a deck with increasing top offsets, so headers stack while the body slides over. Below 980px they become ordinary stacked cards so nothing is trapped under the header.

**Inquiry form.** Six validation rules, inline messages, `aria-invalid`, focus on the first invalid field, a generated reference in the form `VL-26-0000`, a summary of the chosen scope, and a reset that returns a clean form.

**Motion.** Sections reveal with an IntersectionObserver and a small stagger. `prefers-reduced-motion: reduce` removes the reveal, the deck and the bar animation. A `<noscript>` block keeps all content visible without JavaScript.

## Files

```
verdan-lab/
  index.html  editions.html  journal.html  contact.html
  sandbox.config.json
  assets/
    css/main.css        tokens, layout, components, responsive, motion
    js/site.js          drawer, reveal, filters, spec sheet, lab, form
    fonts.css           seven embedded woff2 faces
    img/                ten generated photographs
```

## Photography

Ten images were generated with the `images` command and compressed to 82% JPEG: the hero collection, a preserve jar, a tea tin, a tisane bowl, an orange marmalade, a cordial bottle, a tincture dropper, salted bonbons, honey caramels, and the studio wrapping bench. Total weight is 1.8 MB. Every maker, client and studio detail in the copy is fictional.

To swap in real photography, replace the files in `assets/img/` and keep the `width` / `height` attributes in step with the new dimensions.

## Local preview

Open `index.html` directly, or serve the folder:

```
python3 -m http.server 8080
```

## Deploying

```
node tools/jstest/verdan-deploy.mjs
```

The script posts the folder to the CodeSandbox Define API with `sandbox.config.json` set to `static`. Each photograph is converted once to a 1000px WebP and inlined as a data URI, so the live sandbox stays a plain text project and every image still loads; the local folder keeps the JPEG originals. There is no `package.json`, which keeps CodeSandbox from switching to a bundler and serving an HTML fallback for assets.

The form is front end only: it validates, produces a reference and resets, but nothing is sent anywhere. Wire it to a form endpoint or mail handler before use.
