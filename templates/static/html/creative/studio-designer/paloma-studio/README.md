# Paloma Studio

A four-page portfolio for a textile, spatial and editorial direction studio in Coyoacán, Mexico City. Lavender paper, deep plum structure, berry fuchsia action and saffron tags, plus three button builds that you can test on any ground in the atelier.

Plain HTML, CSS and four JavaScript files. No package.json, no build step, no framework, no external requests.

## Pages

- `index.html` is the editorial front page: a hero with a canvas-woven sample card, a ticker, five selected projects with hand-drawn SVG artwork, a plum manifesto with a dye recipe sheet, a facts strip and a closing commission band.
- `work.html` is the filterable archive: eight case studies, category pills with live counts, a grid or list view, and a detail drawer that opens from any card, closes on Escape and deep-links with a hash.
- `atelier.html` is the working bench. A button inspector lets you switch between the perforated ticket, the split pill and the saffron stamp, change the ground, the ink pair and the label size, and read the WCAG contrast beside the specimen. Below it sit a six-row palette audit and an OKLCH harmony bench that writes five CSS custom properties and copies them.
- `contact.html` is the commission form with validation on blur and on submit, a confirmation panel with a reference number, studio hours and three open-studio tickets.

## Running it

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. Cross-document links are ordinary, so `file://` works too, though a local server keeps the font stylesheet predictable.

## The three button builds

- **Perforated ticket** (`.btn--ticket`) has a dashed edge, a dotted seam at 48 px and an arrow in the stub. It is for archive links, open-studio dates and sample-book requests.
- **Split pill** (`.btn--pill`) pairs a label with a white icon disc. The pointer nudges it up to 4 px on a fine pointer, and `:active` settles it at 0.97 scale.
- **Saffron stamp** (`.btn--stamp`) is a low-radius saffron block with an inner rule, tilted 1.4 degrees. It is a label, not a door.

Every build has a 44 px minimum height and a visible focus ring.

## Colour

- Canvas: Lavender Mist `#ded4e8`; elevated cards `#f3eef8`; deeper lilac `#d2c5e2`.
- Structure and ink: Deep Plum `#21142b` and `#321f42`; muted ink `#5b4468`.
- Action: Berry Fuchsia `#c7395f` with white text (5.03:1); deeper fuchsia `#9d2246` for small accent text; Saffron `#e8ba40` with plum text (9.61:1).

Gradients are declared `in oklch`, shadows are mixed from plum rather than black, and the primary buttons gain a Display-P3 accent inside `@supports (color: color(display-p3 1 0 0))`. The palette audit on `atelier.html` lists the six pairings the site actually uses.

## Interaction and accessibility

- Sticky header with a scroll progress thread, a skip link, and a mobile drawer that traps focus, closes on Escape, on the backdrop and above 900 px.
- The archive filters update `aria-pressed`, a polite live region and the visible count. Cards are anchors, so the drawer also works as a no-JS hash target.
- The drawer traps focus, returns it to the card that opened it, and locks page scroll.
- `prefers-reduced-motion` stops the marquee, the weave animation, the magnetic pull and every reveal.
- Hover effects sit inside `@media (hover: hover) and (pointer: fine)`.

## Type

Bodoni Moda for display, Karla for text and Space Mono for labels, all embedded as WOFF2 data URIs in `assets/fonts.css` (SIL Open Font License). The page makes no font requests.

## Before launch

The form validates in the browser and then shows a confirmation panel; there is no endpoint. Point `#commission-form` at your own handler, or replace the submit block in `assets/js/contact.js`. The address, phone, email, prices and open-studio dates are placeholders. Client names, projects and material notes are fictional, written for the template.

## Structure

```
index.html  work.html  atelier.html  contact.html
assets/css/main.css      design system, header, hero, cards, manifesto, footer
assets/css/pages.css     archive, drawer, inspector, harmony bench, contact
assets/fonts.css         embedded typefaces
assets/js/site.js        nav, drawer, progress, reveals, weave canvas
assets/js/work.js        archive data, filtering, view, case drawer
assets/js/atelier.js     inspector maths, contrast, OKLCH harmony, copy
assets/js/contact.js     blur validation and confirmation
```
