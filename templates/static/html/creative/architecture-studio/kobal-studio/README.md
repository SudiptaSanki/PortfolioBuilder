# Kobal Studio

A four page site for a coastal architecture and wayfinding practice in Panaji, Goa. Deep cobalt ground, ice plates, and one persimmon colour for anything you can press.

Open `index.html` in a browser. There is no build step, no package manager and no server. Every page, style, script, font and photograph travels with the folder.

## Pages

| File | What is on it |
| --- | --- |
| `index.html` | Split hero with a field note plate and a tide card, studio facts, a services ticker, the practice statement with three rules, three selected projects, the four stage route, the 60 30 10 colour note, and a persimmon closing band |
| `projects.html` | Eight case studies with working type filters and a live count, each opening a native dialog with its area, client, status and materials |
| `practice.html` | Studio photograph and statement, four people as typographic plates, a five stage accordion, and the interactive palette and material inspector |
| `contact.html` | A validated project brief with inline errors, an error summary, a generated reference, a summary of what was sent and a prepared mail link |

## Stack

Plain HTML, CSS and JavaScript. No framework, no bundler, no dependencies.

- `assets/css/main.css` holds every style, the responsive rules, the landscape drawer rules and the reduced motion block.
- `assets/js/site.js` is one file with a module per page, and each module waits for its own elements, so all four pages share it.
- `assets/fonts.css` carries Big Shoulders Display, Archivo and IBM Plex Mono as woff2 data URIs, latin and latin-ext, so the type renders the same offline and on a static host that stores text only.
- `sandbox.config.json` sets `{"template": "static"}` so CodeSandbox serves the folder as it is.

## The 60 30 10 palette

| Share | Colour | Hex | Where it lands |
| --- | --- | --- | --- |
| 60% | Maritime cobalt | `#0d2444`, lifted `#13315c` | Page ground, hero, footer, dialog photography surround |
| 30% | Ice blue and mid cobalt | `#e8f1fa` plates, `#1b3e70` panels | Sign plates, the brief panel, the inspector, project cards, active nav pill |
| 10% | Electric persimmon | `#ff5a26`, hover `#e64817` | Every primary button, active filter, live dot, focus ring, one word in a headline, the sign mock |

There is no black and no warm cream anywhere in the stylesheet. The darkest value is `#0a1b34`, a cobalt shadow, and every light surface is tinted blue.

The inspector on `practice.html` reads its own contrast ratios: ice on cobalt, cobalt on ice and cobalt on persimmon. The ratio is computed in the browser with the WCAG relative luminance formula, so the badges follow from the hex values rather than from a fixed label.

## The inspector

Two tools in one panel.

The mix sliders keep the total at 100 percent. Move one and the other two take up the difference in their previous proportion. The bar, the three readouts and the system verdict follow the numbers, and the verdict turns off system when cobalt leaves 52 to 68 percent or the accent passes 14.

The material row walks seven materials used on the coast. Each one carries origin, use, a salt rating out of five, an embodied carbon bar and a service life. The swatch is built from layered CSS gradients rather than a photograph, and the sign mock on it takes the material colour with whichever ink, cobalt or ice, has the better measured contrast. Available over `file://` and offline.

## Replace the content

1. Swap the four photographs in `assets/img/` and keep the file names, or update the `src` values. Three are 3:2 landscape, and the studio image is 4:5 portrait.
2. Edit the copy in the four HTML files. Names, clients, addresses, projects, awards and figures are sample content for a template.
3. Change the colours at the top of `assets/css/main.css`. The three palette anchors are `--cobalt`, `--ice` and `--persimmon`, and the inspector reads `data-*` elements rather than hard coded values.
4. The project dialog is filled from the `data-` attributes on each `.proj` card: `data-title`, `data-cat`, `data-cat-label`, `data-place`, `data-year`, `data-area`, `data-client`, `data-status`, `data-materials`, `data-img`, `data-alt`, `data-desc`, `data-index`. Category values must match the filter buttons in lowercase. Add a card and the filter counts in the buttons are yours to update.
5. Materials live in the `materials` array at the top of the inspector module in `assets/js/site.js`, and each pill in `practice.html` points at an `id` with `data-mat`.
6. The brief form validates from the `rules` array in the contact module. Add a field in the HTML, then a rule with the same `id`.
7. The studio clock and open state are pinned to `Asia/Kolkata` in `initClock`. Change the time zone and the hours there.

## Notes

Every control on the four pages works: the drawer opens, closes on Escape and traps focus; filters change the count and restore all eight cards; the dialog closes on the button, on Escape and on a backdrop click; the accordion opens one stage at a time; the sliders, reset and material pills all repaint; the form rejects an empty submit, validates each field and restores itself.

The layout has been checked at 1440 by 900, 390 by 844 and in landscape at 844 by 390, with no horizontal overflow and no console errors.
