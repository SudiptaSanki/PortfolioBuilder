# Lyra Collective

A four page static template for an independent motion, title sequence and spatial audio studio. Deep royal aubergine carries the page, twilight violet holds the surfaces, and a single electric citron runs through every button, tab and timecode. The palette is built on a 60 / 30 / 10 split in the spirit of Josef Albers: one dominant field, one supporting field, one accent that only appears where something can be pressed or is alive.

The studio, its people, clients, addresses and phone numbers are invented. Replace them before using the template for a real practice.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Home: kinetic hero with a reel frame that plays and pauses, scrolling marquee, three selected releases with a cursor following preview, studio statement with counting stats, four expandable capability rows, a client quote and a closing call |
| `releases.html` | Twelve reels in a filterable grid (All, Titles, Motion, Audio, Idents) with a preview player dialog: generated waveform scope, play and pause, a scrubbable timeline, credits, tags and previous / next |
| `studio.html` | Seven person studio, a scroll driven timeline from 2019 to 2026 with a filling rail, craft delivery specs, the four stage process, and the team |
| `contact.html` | Two studio addresses, what to send, and a validated project brief form with inline errors and a confirmation state issuing a reference number |

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

There is no build step, no framework, no package file and no network request at runtime. Fonts are embedded as WOFF2 data URIs in `assets/fonts.css`, images live in `assets/img/`.

## The colour system

Tokens sit at the top of `assets/css/main.css`.

```
--aubergine      #261336   60%  canvas, page background
--aubergine-deep #1c0d29   ink, footer, button text
--violet         #381d4f   30%  cards, quote band, raised surfaces
--lilac          #efe6fa   30%  light cards, spec sheet, form panel
--citron         #d9ff3f   10%  buttons, active filters, progress, timecode
```

There is no neutral black and no warm cream anywhere in the build. The darkest value is the aubergine ink `#1c0d29`, and every light surface is lilac rather than paper.

## The reel player

Each card on `releases.html` holds a slug. `assets/js/releases.js` keeps the full record for all twelve reels at the top: notes, credits, tags, duration and still. Opening a card fills the dialog and starts the preview.

- The scope on the canvas is generated in 2D from the reel's own progress, so it moves with the scrub instead of sitting on a loop.
- The play button stops and starts the animation; the scrub range seeks and keeps the state; the timecode counts in 24 fps frames.
- Previous and next walk the list that the current filter left visible, not the full twelve.
- The dialog is a native `<dialog>` opened with `showModal()`, so focus is trapped and `Escape` closes it without extra code.

## The timeline

`studio.html` has a vertical rail with a citron progress line. On scroll, the line fills to the viewport mark and each year lights up as its marker passes. The height and the active state come from one throttled scroll listener, and both stop mattering under `prefers-reduced-motion` because nothing moves except the line's height.

## Editing

**Copy.** Everything is plain HTML. Search for `Lyra` to find the placeholders.

**Photographs.** Four files in `assets/img/`, all 1100 × 1100. Replace them with stills from the studio; the cards and the hero crop with `object-fit`.

**Reels.** Open `assets/js/releases.js` and edit the `REELS` object. Each key is a slug that must match `data-slug` on a card in `releases.html`. The visible card text (title, client, year) is in the HTML, so update it there as well.

**Filters.** Chips carry `data-filter` values that match `data-cat` on the cards. The count in each chip and the "showing N of 12" line are static in the HTML, so change them when the number of reels changes.

**Colour.** Change the five tokens at the top of `main.css`. The citron is used for interaction only; if you swap it, keep the contrast against the aubergine ink at the same strength.

**Type.** Syne for display, Instrument Sans for text, JetBrains Mono for timecodes and labels. All three are embedded latin subsets. `assets/fonts.css` holds the base64, so the page never flashes a fallback.

**The form.** `assets/js/contact.js` validates on submit, marks fields with `aria-invalid`, writes the message next to each field, focuses the first problem, and shows a confirmation with a reference like `LC-2612-4821`. Nothing is sent anywhere: the form is a demonstration. To make it live, point the `<form>` at your own endpoint and remove the `preventDefault()` call.

## Accessibility

Skip link, one `h1` per page, landmarks throughout, and visible citron focus rings. The menu is a full screen drawer with `aria-expanded`, `inert` when closed, focus trap, `Escape` to close, and scroll lock; it also closes itself when the window grows past 1100 px. Filter chips use `aria-pressed`, and the count is announced through `aria-live`. Form errors are tied to their fields through `aria-describedby`. The reel dialog returns focus to its card. Under `prefers-reduced-motion` the reveals, marquee, counters, hero rise and smooth scrolling stop.

The drawer scrolls on its own, which matters on short landscape phones; check `max-height: 540px` rules if you add links.

## Files

```
index.html
releases.html
studio.html
contact.html
sandbox.config.json
assets/
  css/main.css
  fonts.css
  fonts/            syne-600.woff2, instrument-sans-400.woff2, jetbrains-mono-400.woff2
  img/              hero-frame.jpg, reel-01.jpg, reel-02.jpg, reel-03.jpg
  js/site.js        chrome, drawer, timecode, reveals, counters, accordion, timeline
  js/releases.js    reel data, filters, preview player
  js/contact.js     validation and confirmation
```
