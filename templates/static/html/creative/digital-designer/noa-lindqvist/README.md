# Noa Lindqvist

A four-page static portfolio for a creative director working between identity, web and motion. Warm paper, one vermilion accent, and a set of cursor behaviours that are the point rather than a decoration.

Plain HTML, CSS and one JavaScript file. No build step, no package.json, no framework. Open `index.html` from a local server and it runs.

## Pages

- `index.html` is the front page: a portrait that develops under the cursor, an image trail across the hero, five commissions in a hover-revealed list, the practice, three numbers and a contact strip.
- `work.html` is the archive. Nine projects, five discipline filters that update the count, and a case panel that opens in a native `<dialog>` with an `@starting-style` entrance.
- `about.html` is the long version: the studio, how a project runs, a timeline, clients, tools and a short note about what happens off screen.
- `contact.html` is the inquiry form: required name, email, project type and message, optional company, budget and timeline, inline errors and a confirmation panel with a reference number. Validation and the confirmation run in the browser; there is no backend, so point the form at your own endpoint before launch.

## Running it

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. Cross-document links are ordinary, so `file://` also works, though a local server keeps image paths predictable.

## The cursor behaviour

The portrait is two photographs of the same frame: a clean studio shot and a vermilion halftone print. The print sits in a second layer masked by `radial-gradient(circle var(--lens-r) at var(--lens-x) var(--lens-y), ...)`. Pointer coordinates are eased toward the real cursor in `requestAnimationFrame`, so the lens lags slightly and softens at the edge. The lens widens with pointer speed. Two thin rings around the head scale and rotate with the same movement.

A separate trail follows the cursor across the hero. It is a small chain: one ring plus seven dots, each easing toward the position of the one before it, so the chain bends through a turn. It only exists over the hero and disposes itself when the pointer leaves.

The image trail spawns a node every 52 pixels of travel, with a 46 millisecond floor. Each node is a paper-mounted still, rotated slightly against the direction of movement, and lives for 720 milliseconds while it scales in and drops away. The pool is capped at fourteen nodes; the oldest is removed when the next one arrives. All six stills are preloaded in the document head.

Project rows open a floating preview. On `mouseenter` the script compares the pointer's entry point with the row rectangle and sets the card's entry offset: from the left, right, top or bottom. The card then follows the pointer with a lerp, clamps itself inside the viewport, and tilts a few degrees against horizontal velocity. It is a fixed element with `pointer-events: none`, so it never steals a click from the row.

## When the pointer is not a mouse

Touch devices do not get the floating card, cursor chain or image trail. Tapping a project row opens a preview panel inside the list instead; a second tap follows the link. The portrait gets a visible "Show the print layer" button that reveals a fixed lens at the centre of the face. Project cards show their open arrow at rest.

`prefers-reduced-motion: reduce` removes the cursor systems entirely, stops the ticker, disables the reveal transitions, and marks every scroll-revealed block as visible. The print-layer button stays, because it is the accessible way to see the second image. Nothing is hidden behind a hover.

## Type and colour

Familjen Grotesk for display and text, DM Mono for labels and numbers. Both are embedded as WOFF2 data URIs in `assets/fonts.css`, so the template makes no font requests. The headline uses the italic cut for its second line, which is the only place italic appears at scale.

The palette is `#f0ece3` paper, `#17140f` ink, `#d93a17` vermilion and `#9d2609` for small red text that needs contrast. Sections are separated by hairlines rather than cards. A grain overlay is drawn with an inline SVG turbulence filter and multiplied over the page at low opacity.

## Accessibility

Skip link, one `h1` per page, landmark elements, visible focus rings, and labelled controls. The case dialog is a native `<dialog>` opened with `showModal()`, closes on Escape or a backdrop click, and returns focus to the card that opened it. Filters are buttons with `aria-pressed`; the result count is `aria-live="polite"`. Form errors are tied to their fields with `aria-describedby` and shown in text, not colour alone. The hover preview is decorative and `aria-hidden`, because every row is already a link with its own visible label.

## Browser support

Chromium 117 and later gets everything, including `@starting-style` and `allow-discrete` on the dialog. Firefox and Safari get the pages, the filters, the dialog and the form; the dialog entrance becomes an instant state change and the mask still follows the pointer, because `mask-image` is supported. Nothing except polish is behind feature detection.

## Files

```
index.html
work.html
about.html
contact.html
assets/fonts.css        Familjen Grotesk and DM Mono, data URIs
assets/css/main.css     tokens, layout, components, motion, responsive rules
assets/js/site.js       cursor systems, rows, filters, dialog, validation
assets/img/             two portrait states and nine project stills
sandbox.config.json     {"template":"static"}
```

Copy is original. Noa Lindqvist, the clients and the projects are invented for the template. The photographs were generated for this build, with a fictional subject.
