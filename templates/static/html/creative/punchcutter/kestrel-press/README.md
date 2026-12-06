# Kestrel Press

A four-page neo-Swiss and Japanese editorial template for an independent type foundry. Alabaster paper and cool newsprint carry the page, charcoal ink holds the text, oxblood runs the margins and signal cobalt marks the one thing to press. Type is the product here, so the layout is built around live specimen plates rather than photographs.

Kestrel Press, its six families, prices, staff, release dates and addresses are invented. Replace them before use.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Kinetic specimen broadsheet: three oversized type lines that open their spacing under the pointer and pull apart per character, a Paper / Oxblood / Cobalt proof-ink switch, a press stamp that issues a proof number, the hover-reveal library ledger with a pinned Canvas 2D plate, and three optical pairings |
| `specimens.html` | Type tester with family, cut, size, tracking, leading and custom text; a 10 to 96 px waterfall; an eight-pair kerning bench with a live spacing slider |
| `foundry.html` | Studio manifesto, a four-layer glyph study on Canvas 2D (outline, hand-set skeleton, metrics, four weights), the release ledger and a studio note |
| `license.html` | Seat and reach licence estimate with a live breakdown, the licence terms, and an inquiry form with blur validation and an inline confirmation with reference number |

Open `index.html` directly, or serve the folder:

```
python3 -m http.server 8000
```

There is no build step, no framework, no package file and no network request at runtime.

## The colour system

Tokens sit at the top of `assets/css/main.css`.

```
--paper      #F4F5F0   the page, 15.9:1 with ink
--news       #E8EAE2   plates, bands, ledger hover
--ink        #191A18   text and structure
--ink-soft   #4A4C45   secondary text, 8.0:1 on paper
--ink-mute   #67695F   captions, 5.09:1 on paper and 4.60:1 on news
--oxblood    #8B1E24   the foundry mark, active states, 8.3:1 on paper
--cobalt     #1A3DE8   selection and links, 6.66:1 on paper
--apricot    #FF8C42   the one press button, 7.55:1 with charcoal
```

Oxblood and cobalt stages invert to paper ink at 8.3:1 and 6.66:1. Apricot is never used for text on paper. No gradients, no shadows, no rounded cards: depth comes from solid bands, rules and the baseline grid.

## Type

The template is set in Apfel Grotezk (display), Switzer (text) and Commit Mono (technical specimens), embedded as WOFF2 data URIs in `assets/fonts/fonts.css` so the live preview needs no font request. The invented families map onto those files inside `assets/js/index.js` and `assets/js/specimens.js`.

Licences: Apfel Grotezk and Commit Mono are SIL OFL 1.1. Switzer is free for personal and commercial use under the Fontshare licence. Keep those notices if you redistribute the template.

## Interaction notes

- The inquiry form validates in the page and shows a confirmation with a reference, but it has no backend. Point the submit handler at your own endpoint or mail service before using it with real enquiries.

- Proof ink is a per-page switch, keyboard operable with arrow keys inside the group.
- The library ledger previews on hover or focus and selects on click; on phones the plate turns into a sticky strip above the rows.
- The menu drawer opens with `aria-expanded`, closes on Escape, backdrop click, link follow or a resize past 960 px, and traps Tab while open.
- All spacing is set in thousandths of an em; the tester writes CSS custom properties, so the waterfall follows the same family and cut.
- Reduced motion turns off the pointer kinetics and shortens transitions.

## Checking it

The page was verified in headless Chromium at 1440 × 900, 390 × 844 and 844 × 390 for console errors, horizontal overflow, drawer behaviour, tester sliders, kerning, glyph study, calculator and form validation.
