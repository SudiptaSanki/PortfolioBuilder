# Solis Velvet — Winter Holiday Gifting & Botanical Scent House

A four-page static template for a small botanical perfume house in Lisbon, built for the
December gifting season. No framework, no build step, no external CDN. Type is self-hosted
(Switzer + Commit Mono) and every bottle, box and botanical drawing is hand-authored SVG.

## Pages

| Page | What it holds |
| --- | --- |
| `index.html` | Asymmetric curtain-split hero with a scent-mist particle field, a pinned horizontal runway of five gift sets, the four scent moods, and how the box arrives. |
| `gifts.html` | Twelve objects on the shelf: category chips, dual price range, minimum bottle volume, halftone hover plates, modal / bottom-sheet preview, pagination, a replayable skeleton state and an empty state. |
| `notes.html` | Distillation journal: the still-room ribbon (eight animated frames, pausable), Quina the house bottle with eyes that follow the pointer, six botanical origins with tooltips and popovers, and a carousel of winter limited editions. |
| `atelier.html` | Three-step gift-box builder with a live preview: size and scent picks, an engraving with live proof, wrapping and wax-seal switches, a validated concierge form, and a holiday FAQ accordion. |

## Palette

| Role | Colour |
| --- | --- |
| Canvas, 60% | `#1E0F24` deep plum-aubergine |
| Alternating band, 30% | `#F5F3F7` frosted pearl |
| Ink | `#FAF5FF` on dark, `#1E0F24` on light |
| Primary action, 10% | `#DB2777` hot magenta |
| Accent thread | `#F59E0B` champagne amber |

## Run it

Any static server works:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080/index.html`. `sandbox.config.json` is included for a
CodeSandbox `static` template, which is how it is served on `csb.app`.

## Notes for whoever picks it up

- The pinned runway only applies at 1024px and wider. Below that, the same track becomes a
  native swipe runway with scroll snap; the page height is never stretched.
- Curtain panels, the mist field, the ribbon and the reveals all stand down under
  `prefers-reduced-motion: reduce`.
- Wishlist state lives in `localStorage` under `solis-velvet-wishlist`, shared by all four
  pages and surfaced in the drawer. The undo action sits in the toast for five seconds.
- The concierge form validates in the page and then shows a confirmation panel. It does not
  post anywhere: wire `send()` in `assets/js/atelier.js` to your endpoint.
- Prices, stock counts, growers and cut-off dates are written as copy, not pulled from a
  data source. `ITEMS` in `assets/js/gifts.js` is the single place to edit the shelf.
