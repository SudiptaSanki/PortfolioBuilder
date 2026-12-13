# Sable Film & Sound House

A four-page portfolio for a fictional film and sound house in Lisbon: six directors, two grade suites and a sound stage in a converted tram depot. Every image on the site is drawn in Canvas 2D from the project's seed, so the template carries no photography and loads no outside files.

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Full-viewport horizontal filmstrip pinned to vertical scroll, with a draggable timecode scrubber and a frame counter. Below it, the slate is a hover-reveal ledger: pointing at a line brings up a floating frame preview with the project's grade in it. |
| `reels.html` | Screening room: a large still, a filterable programme list that loads any film into the screen, and a grade room where a draggable split wipe compares the flat Log-C scan with the finished grade. |
| `directors.html` | Roster of five horizontal strips. Each strip expands on hover, click or arrow key; the open strip inverts to silver mist and shows a portrait, a short note, selected credits and a direct address. |
| `lab.html` | Gate weave and grain lab: frame rate (12 to 60 fps), gate weave, grain density and anamorphic squeeze are drawn live in Canvas 2D, with an honest frame counter that follows the selected rate. |

## Stack

Plain HTML, CSS and ES modules. No framework, no build step, no dependency.

```
assets/fonts/fonts.css   Apfel Grotezk, Switzer, Commit Mono, embedded as base64 WOFF2
assets/css/main.css      tokens, layout, components
assets/js/data.js        the slate: nine films, five directors
assets/js/still.js       the frame painter: nine scenes, grade transform, portraits
assets/js/index.js       pinned reel, scrubber, ledger preview
assets/js/reels.js       screening room, filters, grade comparator
assets/js/directors.js   expanding strips
assets/js/lab.js         gate renderer and console
assets/js/site.js        drawer, reveals, footer year
```

Serve the folder over HTTP (`python3 -m http.server`) because the pages use ES modules; opening the files directly will not load the scripts.

## Palette

Deep obsidian slate `#11131A` and smoked charcoal `#191C26` for the base, cool silver mist `#EEF1F5` for reading sections, electric cyan `#00D4FF` for the one action on a page, and crimson `#E11D48` only where a camera would show REC. Type: Apfel Grotezk for display, Switzer for text, Commit Mono for timecode and frame numbers.

## Notes

- The reel pins on pointer-sized screens and switches to a swipeable, snap-scrolling strip on phones and short landscape windows. The scrubber drives whichever mode is active.
- Every control works from the keyboard: the scrubber, the comparator (arrow keys, Home, End), the director strips (arrows move between names), the filters and both sliders.
- `prefers-reduced-motion` removes the pinning, transitions and canvas motion.
- The frame painter uses a fixed seed per project and year, so a film looks the same on every visit and on every page.
