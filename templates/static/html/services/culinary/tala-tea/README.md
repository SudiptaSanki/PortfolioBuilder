# Tala Tea

A four-page site for a winter solstice tea house and porcelain studio on the Ume River, in Sävar,
Västerbotten. Static HTML, CSS and vanilla JavaScript. No build step, no dependencies, no external
requests.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Sticky plate-deck home. Hero with a pond surface you can ripple by hand, the daylight ruler for 21 December against 21 June, a tasting journal whose two-page spread turns, a season swap that fills the cup, a steep timer with corner toasts, the glaze list and visit details. |
| `harvests.html` | The shelf: season chips plus two range sliders (water temperature, elevation), twelve cultivar plates with a halftone wash on hover, tasting notes in a dialog that becomes a bottom sheet on phones, pagination, a skeleton pass while filtering and an empty state. |
| `ceremony.html` | A steam particle field revealed by the pointer, Tsubo the teapot whose eyes follow you, four glaze cards with firing popovers and term tooltips, a teaware carousel and the winter kiln log. |
| `reserve.html` | Three-step reservation: date and sitting, room and pairing with two switches and a live total, then name and notes with validation. Six dietary and access questions sit in an accordion below. |

## Stack and structure

```
index.html · harvests.html · ceremony.html · reserve.html
sandbox.config.json          {"template":"static"}
assets/css/main.css          tokens, plate deck, dock, every page style
assets/fonts.css             @font-face with the woff2 files inlined as data URIs
assets/fonts/*.woff2         the same files, kept for a normal static host
assets/js/data.js            harvests, seasons, journal, teaware, glazes, FAQ
assets/js/site.js            dock, auto-hide, plate deck, reveal, toasts, dates
assets/js/ripple.js          pond surface: ripples, leaf drift, lamp reflection
assets/js/book.js            journal spread and page turn
assets/js/seasons.js         season tabs, cup liquor, specs, notes
assets/js/steep.js           steep timer and the ready toast
assets/js/harvests.js        filters, cards, skeleton, empty state, dialog, pager
assets/js/ceremony.js        steam field, eyes, glaze popovers, teaware rail
assets/js/reserve.js         stepper, switches, total, validation, FAQ accordion
```

Open `index.html`, or serve the folder as static files (`python3 -m http.server` is enough).
Upload the folder as it is for a static host; omit `package.json` so the site is not treated as a
bundler project. `assets/fonts.css` carries the fonts inline, so the folder works even where binary
uploads are not available, and `assets/fonts/` can be dropped if you only need the inlined files.

## Design

60 % matcha mist (`#E4ECE0`) and its tints, 30 % deep moss (`#14261C`) for the ink bands and the
dark plates, 10 % crimson berry (`#BE123C`) for every action, with sky teal (`#0D9488`) as the
second voice for data, toggles and the timer. No warm cream, no beige, no terracotta.

Switzer sets display and text; Commit Mono is used for dates, weights, temperatures and every
readout. Both are self-hosted, four Switzer weights and two Commit Mono weights.

The architecture is a floating top-corner dock over a deck of plates. Each plate sits sticky with a
small offset from the one before it, so the deck peeks and stacks as you scroll. Plates alternate
their tight and generous corners and their left and right insets, which is what keeps the composition
asymmetric rather than centred. The dock hides while you scroll down and comes back when you scroll
up or reach the top.

Nothing on the site is a photograph. The pond, the cup, the teaware, the teapot and the steam field
are all drawn with Canvas 2D or hand-authored SVG.

## Interaction and accessibility

- Winter list dates, the next table and the reservation calendar are computed from today, so the
  site does not go stale.
- The journal turns with a 3D page flip above 720 px; below that the two pages stack and the arrows
  move between spreads.
- Season tabs use `role="tab"` with arrow, Home and End keys; the cup, the numbers and the notes all
  follow the selection.
- The steep timer is a circular countdown that posts a toast at zero, pauses, resumes and resets.
- Filters, pagination and the tasting-notes dialog are all keyboard reachable; the dialog traps Tab,
  closes on Escape and returns focus, and becomes a bottom sheet under 720 px.
- Glaze popovers open on click, close on Escape, on an outside click or when the card scrolls out of
  view. Firing terms carry focusable tooltips.
- The carousel is a native scroll-snap rail with arrows, dots that match the reachable positions and
  arrow-key control.
- The reservation stepper validates each step, announces errors in text, keeps a live total and
  shows a reference code on success.
- Everything respects `prefers-reduced-motion`: the steam field, ripples, plate scaling and the page
  turn go still or instant.
- Layout is checked at 1440×900, 390×844 and 844×390 with zero horizontal overflow.

## Content

The tea house, the people, the harvests, prices, opening hours and the kiln log are fictional demo
content written for this template. Replace them in `assets/js/data.js` and in the HTML.

## Fonts

Switzer by Indian Type Foundry (Fontshare, free licence). Commit Mono by Eigil Nikolajsen (SIL Open
Font Licence 1.1). Both are self-hosted; the woff2 files are inlined in `assets/fonts.css`.
