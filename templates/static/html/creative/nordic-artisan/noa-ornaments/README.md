# Noa Ornaments

A four-page template for a fictional two-person ornament and wooden-toy workshop
above Ringebu, Norway. Turns, paint, cedar boxes, and a shelf you can spin.

**Palette** midnight emerald `#06231D` · snow `#F8FAFC` · ruby `#E11D48` ·
gold foil `#FBBF24`. No warm cream, no terracotta.
**Type** Switzer (display and body) and Commit Mono (labels), both self-hosted as
base64 WOFF2 so the build travels as plain text with no external CDN.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Full-viewport Three.js workshop shelf: a turned snowman, a nutcracker and a gift trio on one plank, snow, work-lamp (flashlight) mode, galaxy hover band |
| `workshop.html` | Bench reels ribbon, a painted nutcracker whose eyes follow the pointer, wood and lacquer notes, seasonal figure carousel |
| `editions.html` | 24-piece catalogue with chips, price/height sliders, halftone plates, inspector dialog (bottom sheet on phones), pagination, skeleton and empty states |
| `order.html` | Three-step custom order with a live docket, gold-leaf / cedar-box switches, validated address form, shipping accordion |

## Architecture

- **3D Interactive Shelf Stage + Bottom-Left Drawer Index.** Every page's navigation
  is the circular *Index* tab at the bottom left, which opens a drawer holding the
  four-page index plus in-page links. It traps focus, closes on Escape and restores
  focus to the tab.
- The shelf scene is built from lathed profiles (`LatheGeometry`), extrusions and
  tube curves: the snowman's body and head are a single turning, the nutcracker's
  jaw is hinged on a pivot, and the gift bows are tube curves. No models, no
  photographic assets. Wood grain, the shelf label and the flake sprite are
  generated on canvas at runtime.
- The three workshop reels are 5-second H.264 clips generated frame by frame and
  embedded as data URIs (`assets/js/reels.js`) because the static deployment stores
  text only.
- All figure illustrations come from `assets/js/art.js`, one SVG drawing per kind,
  shared by the carousel, catalogue, inspector and order page.
- `prefers-reduced-motion` stops the shelf turning, the snow drifting, the reel
  marquee and the galaxy twinkle. Every control is operable from the keyboard, and
  dialogs, drawers and popovers restore focus.

## Run it

Any static server from this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

Deployed as a static CodeSandbox (`sandbox.config.json` set to `{"template":"static"}`).
No build step, no dependencies beyond the vendored `assets/vendor/three.module.min.js`
(Three.js r160, MIT).
