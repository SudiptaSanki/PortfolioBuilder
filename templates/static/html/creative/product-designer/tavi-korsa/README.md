# Tavi Korsa

A four-page portfolio for a product and brand designer working with workshops, small factories and museums. Warm stone paper, pastel bento tiles, and two kinds of motion: pointer toys in the grid and scroll-driven reveals in the work list.

Plain HTML, CSS and one JavaScript file. No package.json, no build step, no framework.

## Pages

- `index.html` is the bento index. A portrait and status tile, a tilting skills radar, a living blob drawn as an SVG path, a studio facts strip, an interactive activity heatmap, a spring constellation, a marquee and three project tiles. Below it sit three case cards that open a native `<dialog>` with an `@starting-style` entrance.
- `lab.html` holds nine experiments with filters and a three column strip that scrolls in two directions.
- `notes.html` is five studio notes in native `<details>` elements, plus a sticky rail with a studio log and current reading.
- `contact.html` is the brief form with inline validation, a budget slider and a confirmation panel carrying a reference number.

## Running it

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. Cross-document links are ordinary, so `file://` works too, though a local server keeps image paths predictable.

## The bento tiles

The radar is an SVG hexagon. Six skill values set the polygon, and the tile leans with the pointer by setting two rotation custom properties. The nearest vertex, within 34 units, takes a coral fill and its name appears in the readout. Leave the tile and it returns to the yearly split.

The blob is one SVG path. A radial function adds three harmonics (three lobes, five ripples, one slow breath) and rewrites 120 points every frame in a 300 unit viewBox. The centre eases away from the pointer by up to 26 units and springs back when it leaves. With reduced motion the loop never starts and a single still frame stays on screen.

The heatmap is eighteen weeks by seven days, generated from a fixed seed so the same square always tells the same story. Every cell is a button. The grid is one tab stop; arrow keys move between cells, and hover, focus or tap all update the note below.

The constellation has six nodes on springs. Lines are quadratic curves with a fixed sag, redrawn each frame from the live node positions, so the diagram bends instead of jittering. The animation loop stops itself when the springs settle, which keeps an idle page cheap.

## Scroll-driven animation

- The header shrinks from 84 to 62 pixels and gains a shadow across the first 260 pixels of the page, on a `scroll()` timeline. The progress bar under it is a `scaleX` on the same timeline.
- Each case card opens with `clip-path: inset(...)` on a `view()` timeline, and its image settles from a 1.12 scale.
- The lab strip moves its outer columns against the page on `view()` timelines. The middle column stays still.

There is a JavaScript fallback for browsers without `animation-timeline`. It uses an IntersectionObserver to add a class and lets the same clip-path transition run. To test that path in a browser that supports timelines, add `?fallback=1` to any URL.

## Motion and input

`prefers-reduced-motion: reduce` stops the blob loop, removes the marquee and radar lean, keeps the work cards open, holds the strip columns still, and leaves every reveal visible. The header stays compact through a class rather than an animation. Nothing on the page depends on a hover.

Touch works throughout. Project tiles and case buttons open the dialog, cells respond to a tap, and the arrow keys are only an extra.

## Type and colour

Bricolage Grotesque for display and Instrument Sans for text, both embedded as WOFF2 data URIs in `assets/fonts.css`, with DM Mono for labels. The template makes no font requests.

The palette is warm stone `#f4f1ea`, deep ink `#181715`, and four pastel tiles: mint `#d8f3dc`, butter `#fef3c7`, sky `#dbeafe` and coral `#ffd6cc`.

## Form and links

Validation and the confirmation panel run in the browser. There is no backend, so point the form at your own endpoint before launch. Email links use `mailto:`, and the address, phone and studio details are placeholders to replace.

## Images

Four photographs, compressed to about 580 KB total: `tavi-portrait.jpg`, `proj-1.jpg`, `proj-2.jpg`, `proj-3.jpg`. Replace them with your own work and keep the alt text honest.
