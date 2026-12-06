# Kintaro Atelier

A four-page editorial and industrial-craft template driven entirely by real photography: no geometric
character shapes, no illustration, no icon set. The movement comes from the photographs and from four
interactive mechanics — a blinds reveal, a scroll-pinned collection track, a four-layer exploded view,
a draggable split comparator and a page-curl spread viewer.

Open `index.html` in a browser, or serve the folder with any static server.

```
index.html        Work — split photographic hero, horizontal collection track, exploded no. 4
craft.html        Craft — raw/finished comparator, material ledger, tolerance sheet
journal.html      Journal — page-curl spread viewer, field notes
commission.html   Commission — live specification estimate, enquiry form
assets/css/main.css
assets/fonts.css       Familjen Grotesk + IBM Plex Mono, embedded WOFF2 (latin)
assets/js/site.js      menu, blinds, track pin, exploded view, scroll reveals
assets/js/craft.js     split comparator, ledger preview plate
assets/js/journal.js   page curl, spread navigation, swipe
assets/js/commission.js estimate engine, form validation, inline confirmation
sandbox.config.json    {"template": "static"} for CodeSandbox deploys
```

## Design system

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#101E2B` | Body text on sand, dark sections |
| Sand paper | `#EFECE4` | Page ground, type on ink |
| Burnished copper | `#C86432` | The single hero call to action, rules, handles, marks |
| Steel blue | `#4A7C9B` | Reserved for photography-adjacent accents |

Contrast, measured:

- Ink on sand **14.32:1**, sand on ink **14.32:1** — used for all body copy.
- Copper fill with `#0A141F` text **4.70:1** — the hero CTA only.
- Copper `#A8501F` on sand **4.64:1** — the one copper text link in the masthead and small copper copy.
- Raw copper `#C86432` on sand is **3.34:1**, so it is used for large display type (24 px+), hairlines
  and graphics only, never for small text.

Type: **Familjen Grotesk** (display, 400–700 variable) and **IBM Plex Mono** (labels, specs,
captions), both self-hosted as base64 WOFF2 so the folder works offline and on static hosts.

The layout breaks the repeated "picture above text" rhythm on purpose: the collection is a
horizontally-pinned shelf, the ledger is a specification table with a sticky preview plate, the journal
is a book spread, and the commission page pairs a form column with a dark estimate panel. No pills, no
uppercase eyebrows, no section numbering, no boxed card grids.

## The mechanics

**Blinds reveal (index hero).** Seven sand slats scale from the top in sequence, uncovering the hero
photograph. `Run the reveal again` replays it. Disabled under `prefers-reduced-motion`, where the image
is simply shown.

**Scroll-pinned collection track (index).** The six pieces sit in one horizontal row inside a sticky
stage. Vertical scroll moves the row sideways; the copper progress hairline at the bottom follows it.
Below 900 px the pin is released and the row becomes a native horizontal scroll with snap points.

**Four-layer exploded view (index).** One photograph is cut into four horizontal bands of the No. 4
camera. A slider — or a vertical drag on the stage — pulls the bands apart, revealing the sand ground
between layers while the labels on the right track each band. It separates itself once when scrolled
into view, then stays under the visitor's control. The slider is a native range input, so arrow keys
work.

**Draggable split (craft).** Two photographs of the same camera — a tray of components and the assembled
body — share one frame. A native range input sits invisibly over the image for pointer and keyboard
control, while the copper grip and seam follow it. The raw side is desaturated to read as the earlier
state.

**Material ledger (craft).** Five material lines; hovering a line swaps the sticky photograph plate and
its caption. On phones the plate is hidden and each line opens its own photograph in place.

**Page curl (journal).** Four spreads, each a text page facing a photograph. `Turn forward` / `Turn
back`, the spread dots, the arrow keys, or dragging a page corner rotate a real leaf over the spine,
with the next spread's page on its back. Below 900 px the spreads stack and swipe, with a short page-in
transition instead of the 3D curl.

**Specification estimate (commission).** Piece, material, finish and quantity recompute an estimate
range, lead time and deposit as they change. The enquiry form validates on blur, marks each field in
place, moves focus to the first problem, and replaces itself with an inline confirmation and reference
code. The form is a demonstration: nothing is sent or stored.

## Motion and accessibility

Every control is a real button, link, range input or `<details>`; nothing depends on a hover-only
affordance to work. Focus styles are two-pixel copper outlines. `prefers-reduced-motion` removes the
blinds, the pin travel, the curl and the reveal transitions while keeping every piece of content
visible. The page uses one `<h1>` at each page, descriptive `alt` text on every photograph, and
`aria-current` for the active page and spread.

## Photography

All photographs are loaded from Unsplash's image CDN at the exact width needed (`images.unsplash.com`,
`auto=format`). They are used under the [Unsplash licence](https://unsplash.com/license); no attribution
is required, credit is given in the footer. Replace the URLs in the HTML (and in the `--photo` variables
on the exploded bands, and in the `data-photo` attributes in the ledger) with your own photography to
make the template yours.

Source IDs, in order of appearance:

- Hero, No. 2 vise, brass ring: `photo-1562052579-b30d05e1ec93`, `photo-1551868561-30774828a98c`, `photo-1551868561-f2cdee310ecf`
- Collection: `photo-1486574655068-162e94137442`, `photo-1699662585308-fcb113a0a4ba`, `photo-1792955104456-fb797e4abd21`, `photo-1683470157197-ee1eb03d67cc`, `photo-1551868561-de29bc57af4f`
- Exploded view and comparator: `photo-1462926795244-b273f8a5454f`, `photo-1520500374161-c2f4f955fda5`
- Ledger: `photo-1705919034530-5da5e29b3aa4`, `photo-1647502191516-68a4f8c74ed4`, `photo-1656230776385-c40b3ec3feb7`
- Journal spreads: `photo-1595142571206-88f8c64a9845`

## Verification

Checked in headless Chromium at `1440×900`, `390×844` and `844×390`: 12 page loads, every image
`naturalWidth > 0`, zero horizontal overflow on all pages, zero console/page errors, and a scripted
click-through of each control (blinds replay, menu open/Escape close on every page, track pinning,
exploded slider and arrow keys, split comparator, ledger hover and tap, page curl forward/back/dots,
mobile page turn, estimate updates, invalid and valid form submissions, landscape drawer). Run
`node tools/jstest/kintaro-verify.mjs` from the workspace root to repeat it.
