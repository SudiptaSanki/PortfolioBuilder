# Maris & Reed

A four page portfolio for a studio that works between salt water and the rooms that face it: architectural objects, marine engineering, and the books that document both. Powder blue ground, warm peach and coral panels, ruby reserved for the controls.

Open `index.html` in a browser. There is no build step, no package manager and no server. Styles, script and type travel with the folder, and every drawing is inline SVG or Canvas 2D, so there are no image files to break.

## Pages

| File | What is on it |
| --- | --- |
| `index.html` | Split hero with a rotating seal and a live section drawing of a tide gate, discipline ticker, studio statement with a work-balance bar, three selected projects, a temperature note with a client quote, closing call |
| `projects.html` | Filterable index of eight projects with a spec sheet drawer (client, location, role, materials, dimensions, status), next-sheet paging, Escape and backdrop close |
| `studio.html` | Studio story, four people, a ten year record, and the house controls lab: switch between Ruby Stamp, Coral Pill and Maritime Outline buttons with a contrast readout computed from the rendered colours |
| `contact.html` | Brief form validated on blur and submit, live character counter, a prepared mail draft with reference, workshop details, hand drawn location plan, studio notes |

## Stack

Plain HTML, CSS and JavaScript. No framework, no bundler, no dependencies.

- `assets/css/main.css` holds every style, the responsive rules and the reduced motion block. Tokens live at the top.
- `assets/js/site.js` is one file with a module per page; each module waits for its own elements, so the same file serves all four pages.
- `assets/fonts.css` carries Instrument Serif, Instrument Sans and JetBrains Mono as latin woff2 data URIs, so the type renders the same offline and on a static host that stores text only.
- `assets/img/og.png` is the 1200 x 630 share card.
- `sandbox.config.json` sets `{"template": "static"}` so CodeSandbox serves the folder as it is.

## Design notes

**Palette.** Baby Blue, Peach and Ruby, a split-complementary arrangement at 60 / 30 / 10. Powder blue `#cee6f2` carries the ground, raised cards sit at `#e9f4fa`, and ink is a maritime blue `#182635` rather than black. Warm peach `#e9b796` and soft coral `#e3867d` take the panels and bands. Ruby `#962e2a` is the 10 percent and appears only on controls, so a ruby rectangle always means press me.

Measured contrast, normal text: ink on powder blue 11.86:1, ink on card 13.74:1, ink on peach 8.54:1, ink on coral 5.83:1, white on ruby 7.72:1. Ruby on peach is 4.29:1 and is used for nothing but large display type, where the bar is 3:1.

**Temperature.** Cool hues hold the structure, warm hues point at the decision. Shadows are mixed from the ink at low alpha in OKLCH, and gradients are declared `in oklab` or `in oklch` so midpoints stay clean.

**Type.** Instrument Serif for display and project names, Instrument Sans for reading, JetBrains Mono for drawing labels and specs.

**The drawing.** `#tide-section` is a Canvas 2D section through the Ballast Gate, redrawn on resize and paused when off screen or when reduced motion is requested. The waterline rises and falls over fifteen seconds between the mean high and mean low marks.

**Controls.** Ruby stamp buttons carry a dashed inner rule that tightens on hover. Outline buttons fill from the bottom. Every button sets `44px` or more, scales to `0.97` on `:active`, and hover effects sit behind `@media (hover: hover) and (pointer: fine)`.

**The lab.** The readout in `studio.html` is not a table of numbers. It reads the computed label colour and the first opaque surface behind each button, then calculates the ratio in the browser, so a new palette or a new skin reports correctly.

**Motion.** Reveals are one IntersectionObserver; the drawer and spec sheet use transforms only. Everything stops under `prefers-reduced-motion`.

## Replace the content

1. Edit the copy in the four HTML files. Names, clients, addresses and figures are sample content.
2. Project rows keep their details in `data-` attributes: `data-title`, `data-cat`, `data-catkey`, `data-year`, `data-client`, `data-loc`, `data-role`, `data-materials`, `data-dimensions`, `data-status`, `data-desc1`, `data-desc2`. `data-catkey` must match a filter value in lowercase; add a chip in `.chips` to add a category.
3. The drawing in each row is the thumbnail and the spec sheet copy at the same time. Edit the inline SVG once.
4. Change colours and type at the top of `assets/css/main.css`.
5. The brief form validates on blur in `assets/js/site.js`. Nothing is sent anywhere: the template builds a `mailto:` draft and a reference so the visitor can send it from their own mail app.
6. Replace `assets/img/og.png` and the `og:image` path in each `<head>` if you move it.

The form, the spec sheet, the filters and the lab all work offline. There is no analytics and no third party request.
