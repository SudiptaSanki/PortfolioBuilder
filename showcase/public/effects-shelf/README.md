# Effects Shelf — production build

7,357 interface pieces in a static ES-module project, a Motion Index that names forty motion-design effects in two parts and explains when to use each, a Page Lab that composes seven of them into a themed page, and a symbols page holding 232 copyright-free marks.

The shelf is one theme: a pure developer dark. Near-black canvas (`#09090b`), graphite cards (`#111114`), hairline rules (`#1f1f24`), light ink (`#f4f4f5`) and grey secondary text (`#a1a1aa`). There is no light mode, no surface preset picker and no warm paper tone in the chrome. The stage a component is previewed on is dark too, so the specimens sit in the same world as the shelf; a component that ships its own light surface keeps it.

The count is 4,477 pieces from the first build, plus 144 from the six kinetic families added in the restyle, plus 384 from the sixteen design families of the second design set, plus 312 from the thirteen design-engineering families in the Charles Liu pack, plus 360 from the fifteen developer-craft families, plus 120 from the five interaction-craft families, plus 48 from the two view-craft families, plus 120 from the five editorial-collage families, plus 96 from the four scroll-and-bento families, plus 96 from the four dotted-and-colour-craft families, plus 96 from the four harmony-and-controls families, plus 480 from the twenty motion-encyclopedia families, plus 72 from the three wave-and-spine families in that wave, plus 72 from the three liquid-glass-and-marquee families, plus 480 from the twenty motion-encyclopedia part-two families in this wave. Every older id and family ladder stays exactly where it was: 7,357 pieces across 414 families.

Live: a static CodeSandbox deployment served from this folder (each upload gets a fresh `*.csb.app` id). Serve it locally with the two lines below, or open the id shared with you.

## Run it

There is no build step and no `package.json`. Serve this folder as static files:

```
npx serve .        # or: python3 -m http.server
```

Open `index.html`. Modules load over `http(s)`; opening the file directly from disk will hit the browser's module CORS rule.

## Structure

```
index.html            entry document, links the eight stylesheets and src/main.js
sandbox.config.json   {"template":"static"} for CodeSandbox
styles/
  tokens.css          the single dark token set and base type
  shell.css           top bar, sidebar, the phone category sheet, hero, filters, pager, toast
  showcase.css        the 3D deck on the home page: fan, cards menu, previews
  cards.css           the grid and the card frame
  playground.css      the per-component studio
  lab.css             the Page Lab
  symbols.css         the symbols page: header, toolbar, detail strip, tile grid
  motion.css          the Motion Index: header, hero, filter pills, effect cards, live demos
src/
  main.js             boot, hash router, deep links, console handles
  home/showcase.js    the deck geometry, scroll progress, card actions
  core/
    engine.js         variant axes, family registry, variant ladder, catalogue, content cache
    live-tokens.js    colour maths, CSS variable resolution, radius/motion/glow tuning
    theme.js          locks the one dark theme and the browser chrome colour
    fit.js            scales a piece to fit its preview box instead of cropping it
    filters.js        category nav, the category sheet, type pills, search, paging, cards
    ui.js             toast, clipboard, badge
  exporters/
    html.js           HTML to JSX and TSX attribute conversion
    css.js            CSS flavour with the :root token block
    tailwind.js       utility markup plus the CSS utilities cannot express
    react.js          React component with useEffect wiring
    nextjs.js         App Router .tsx client component
    js.js             plain JS runner scoped to one instance
    index.js          exportContent / previewContent bundles
  playground/
    state.js          the piece on the bench, its tuning, DOM handles
    playground.js     header, tokens table, code flavours, open/close, tilt, fit
    controls.js       colour studio and tailored sliders
    replay.js         mounting a piece and restarting its timeline
    wire-demo.js      interaction wiring for the hand-built pieces
  lab/
    palettes.js       204 curated 60-30-10 palettes with sources and notes
    contrast.js       WCAG 2.1 and APCA (0.0.98G-4g) scores for a palette
    composer.js       slots, piece extraction, the composed page builder, palette tokens
    lab-export.js     Tailwind, React and Next.js documents
    lab.js            the Lab interface: slots, palette studio, drawer, preview, code
  families/
    curated.js        67 hand-built pieces
    nav.js mobile.js buttons.js cards.js hover.js glow-forms.js
    tabs-sliders.js page-3d.js canvas.js editorial-loaders.js tools.js
    text-reveals.js timelines.js customer-designs.js more.js
    shaders.js backgrounds.js bento-pricing.js overlays-cmd.js scroll-motion.js
    designs.js        the 2026 set: twenty families across page, proof, bento, editorial and cards
    kinetic.js        the restyle set: foil tilt, velocity preview, wipe, magnetic label,
                      split-text marquee, aurora mesh ripples (24 variants each)
    designs-more.js   the second design set: sixteen families for page sections, pricing,
                      proof, people, editorial openers, footers, nav and two controls
    charles-liu-craft.js  thirteen design-engineering families: press feedback, hit areas,
                      anchored popovers, tooltip chains, odometers and recovery states
    dev-craft-packs.js    fifteen developer-craft families: gesture and spring physics,
                      keyboard and ⌘K command UI, data and SaaS micro-UI
    interaction-craft.js  five interaction-craft families: spring lag, spatial toast stack,
                      zero-lag command switcher, midpoint unlock, feedback morph
    view-craft.js     two view-craft families: exclusion clip-path tabs and the
                      View Transition shared card
    editorial-collage.js  five families from the newest builds: torn-paper divider,
                      taped note card, postage-stamp quote, depth stage, reel badge
    scroll-bento-craft.js four families: a view() curtain reveal, a gyroscope radar,
                      a living blob tile and a keyable activity heatmap
    dotted-color-craft.js four families: a dot-matrix button, a stitched ticket toggle,
                      an OKLCH chromatic-shadow card and a tone-locked status badge
    harmony-combos.js four families: a triad split button, a jewel segmented switcher,
                      a perceptual gradient card and a temperature-anchored tile
    motion-encyclopedia.js  the first twenty named motion effects, one dedicated family each:
                      zoom through, pop-in, liquid transition, count-up, particles,
                      mask transition, kinetic typography, shape morph, parallax, glitch,
                      burst, shape transition, typewriter, motion trail, flip, liquid
                      motion, line draw, overshoot, light sweep and impact shake
    motion-encyclopedia-part2.js  the second twenty, one dedicated family each: shatter,
                      exploded view, text scramble, pixelate, page curl, wave text,
                      cube transition, kaleidoscope, text mask, push transition, variable
                      font animation, motion path, blinds transition, repeater, text on a
                      path, stop-motion style, wiggle, ping-pong loop, line boil, split screen
    wave-spine-craft.js  three families: a canvas sine-wave refraction with a gaussian
                      click ripple, a 3D book-spine shelf with a foil sweep and a
                      colophon note, and a champagne-foil letterpress ticket button
  symbols/
    library.js        the 232 CC0 marks and glyphs, seven categories, 24 x 24 grid
    symbols.js        the symbols page: search, categories, formats, stroke, size, tint, copy
  motion/
    data.js           the forty effects: name, aliases, category, what, when, technique, part
    motion.js         the #motion view: cards, lazy live demos, search, pills, Browse → shelf
```

Every family module imports the shared axes and helpers from `core/engine.js` and registers itself with `F({...})` at import time. `main.js` calls `buildCatalog(COMPONENTS)` once, after the modules have registered, which produces 15 variants per family.

A family registered with `FX({...})` instead of `F({...})` is marked `extra`: it stays out of the round-robin that fills the original 4,477 and runs a fixed ladder of its own afterwards. That is how every later pack adds pieces without shifting a single existing id.

## The home deck

The top of the home page is a pinned run of 1.2 screens. Six cards arrive as a fanned 3D deck and, as the page scrolls, lie down into the cards menu that is already laid out underneath. Scrolling writes one custom property (`--p`) on the section; each card's transform is plain CSS from that number, so the frames stay on the compositor. The fan is measured from the real 3×2 (or 2×3) grid, so the menu is the resting state and the deck is the departure. Cards filter the shelf (`Canvas & Shaders`, `Text Effects & Animations`, `Timelines & How It Works`, `Customer Designs`, `3D & Perspective`) or open the Page Lab. `prefers-reduced-motion` skips the run entirely and shows the deck flat.

## The developer-craft packs

Fifteen families, 24 variants each, registered with `FX` and written with the same `currentColor` and accent variables as the rest of the shelf. Each one carries its wiring, and the note on the card says what the technique is called.

**Gesture & spring physics**

- **Swipe-to-dismiss card**: the action behind the card names itself as it moves; past 92 px the card commits, and Undo puts it back.
- **Drag-detent bottom sheet**: peek, half and full, dragged by the grabber; release snaps to the nearest detent instead of stopping mid-air.
- **Pull-to-refresh spring**: under 56 px the list returns, past it the arrow becomes a spinner at the moment of release.
- **Shared-element FLIP morph card**: First, Last, Invert, Play on the real rectangles, so the avatar and the title never move twice.
- **Spring reorder list**: the lifted row is the only one with a shadow and the others step aside by one row height; the drop commits the new order to the DOM.

**Keyboard & ⌘K command UI**

- **⌘K command palette**: subsequence filtering, arrow-key highlight, Enter to run and Escape to clear, with the working keys printed in the footer.
- **Roving-tabindex action menu**: five actions in one tab stop; arrows move inside, Home and End jump to the ends, Escape hands focus back to the trigger.
- **Focus-ring showcase**: a 2 px ring with 2 px of offset and a dark halo, drawn only by `:focus-visible`, with a button that previews it on all three controls.
- **Reduced-motion transition pair**: one state change on two timelines, and a badge that reads the machine's real preference.
- **Shortcut keycap tester**: a real key test that depresses the matching keycap and echoes the combo the browser reported.

**Data & SaaS micro-UI**

- **Hover-scrubbing sparkline**: the readout follows the nearest sample, not the nearest pixel.
- **Skeleton-to-content blur crossfade**: both layers in one grid cell, 2 px of blur in 180 ms, no height change.
- **Inline click-to-edit cell**: the cell becomes an input sized to its own text; Enter or blur commits, Escape reverts.
- **Copy-with-checkmark code block**: the button becomes the result for 1.6 s.
- **Focusable bar chart**: every bar is a button with its own label, and the arrow keys move along the week.

## The interaction-craft pack

Five families, 24 variants each, from the interaction notes of Emil Kowalski (animations.dev) and Rauno Freiberg (rauno.me/craft/interaction-design). Each piece is one rule made touchable.

- **Spring-interpolated scrubber**: the pointer sets the target, the knob and readout chase it on a damped spring, and a Snap toggle closes the gap. Arrow keys move the target, and reduce motion starts it in Snap.
- **Spatial-consistent toast stack**: new toasts rise from the bottom edge and older ones move up behind them; a dismissed toast leaves on the same vertical line, with swipe-down dismiss.
- **Zero-friction Raycast switcher**: no entrance animation at all, a 90 ms highlight that skips its transition on key repeat, and the reopen time printed in the footer.
- **Gesture-midpoint unlock slider**: crossing 50% commits while the finger is still down, so the release only finishes the gesture; an early release springs back.
- **Purposeful feedback morph**: a 0.97 press, then one crisp morph to a narrower Archived pill with a drawn check, a sheen and a six second undo bar.

## The view-craft pack

Two families, 24 variants each, from Paco Coursey's craft notes (`paco.me/craft`), Linear's tab treatment and the CSS View Transitions API.

- **Exclusion clip-path tabs**: one `clip-path: inset(… round …)` carries the highlight, and a duplicate label layer in the opposite ink is cut by the same shape, so a letter flips exactly as the particle of colour passes it. Click or use ← → (Home and End jump), and the footer prints the live inset. With reduce motion on, the mask is placed without a transition.
- **View-transition shared card**: `document.startViewTransition()` swaps a compact release card for its detail view while the title and version badge keep one `view-transition-name` each, so both travel instead of fading. The detail arrives through `@starting-style`, the footer reports the measured animation time, and without the API (or with reduce motion) the swap is a FLIP of the two named elements or an instant cut.

## The editorial-collage pack

Five families, 24 variants each, pulled from the three newest builds: Kora Darkroom, Alder Flight and Soren Sato. Paper, tape, a stamp and a sealed count, all drawn with CSS masks and `clip-path` rather than photographs.

- **Torn-paper edge divider**: one `clip-path: polygon()` of about a hundred and eighty uneven points in pixels, written by the script from a seeded generator so the teeth stay paper-sized at any width. Re-tear draws a new edge and prints the point count, so the divider can change with the page it sits on. The cream strip keeps its own warm paper tone inside the dark stage.
- **Masking-taped note card**: two strips of striped tape and a binder clip hold a cream card to the board. Each tape is a real button with `aria-pressed`; peel one and that corner lifts, peel both and the card swings down over the line written on the board beneath.
- **Clothesline postage-stamp quote**: four repeating radial-gradient masks intersected give the perforated edge, so the stamp stays crisp at any width. It hangs from a drawn rope by an inline clothespin, the arrows step through three quotes, and the paper swings on the line unless reduce motion is on.
- **Multi-layer depth stage**: five planes (sky, back ridge, front ridge, cloud deck, foreground) move at 0.10×, 0.18×, 0.25×, 0.50× and 1.15× from one `--p` custom property, with pointer parallax on top. The altitude rail climbs 2,400 to 36,000 ft, the aircraft banks with it, and the intro runs once when the piece scrolls into view.
- **Warm paper & saffron reel badge**: a cream card with a seal that follows the accent, a dashed ring that turns a quarter step on each pick, and two reel pills that swap the title, gauge and runtime. The saffron rule along the card's foot and the seal's ring stay fixed to the warm palette the piece came from.

## The scroll & bento pack

Four families, 24 variants each, from two sources: the scroll-timeline demos at `scroll-driven-animations.style` and the bento grids where a tile carries an instrument instead of a paragraph.

- **Scroll curtain reveal**: the plate is pinned and the travel below it is a spacer, so the mask lifts over a still picture instead of sliding away with it. A `view()` timeline on that spacer starts a fifth of the way in, which is why the top of the plate already shows at rest. The slider scrubs the same scroll and the header prints the inset read back from the computed style; without view timelines the plate ships open.
- **Gyroscope skill radar**: five scores become one `clip-path` polygon on a plane turned 62° inside a single perspective, with three hoops cut through it at different angles. Click a chip to raise an axis, arrow down to lower it, and the polygon, the dots and the average move together.
- **Living blob tile**: four circles behind one SVG filter. A blur widens their edges, then an alpha matrix pulls the soft part back to a hard threshold, so circles that come close merge instead of stacking. The pointer writes one pair of custom properties, each blob reads it through a transition of its own length, and the outer circles arrive last.
- **Activity heatmap tile**: eighty-four days as eighty-four buttons in a real grid. One roving tab stop, arrows between days, Home and End for the ends of a row, Enter to pin a day, and a polite readout that names the day, the count and the level. The five levels are one accent at five alphas, so the ramp recolours with the tile.

## The dotted & colour craft pack

Four families, 24 variants each, from the dot-lattice and ticket printing that hardware and transit interfaces have always used, and from the colour work CSS Color 4/5 made native.

- **Dot-matrix button**: the dotted border is `stroke-dasharray: .1 6.4` with round caps on an SVG rect, so the dots follow the real corner radius and `stroke-dashoffset` is the whole march — no sprite, no background stepping. Inside, a 5 px lattice sits at 14% and a 9 px halftone blooms under the pointer through a mask that travels with it. Fourteen dots orbit the button and lean a quarter of the way toward the pointer, then spring back. The stamped button below is a real perforation: two repeating radial masks punch the tooth row and nothing is drawn. The footer prints the dot count measured from `getTotalLength()`.
- **Stitched ticket toggle**: two stitches on one ticket — a running stitch dashed 5 on 4 that walks its offset forever, and a basting stitch at 2 on 3 eight pixels inside it. The tear is two radial masks cutting a 5.5 px notch into a 76 px stub, and the notch bites through both stitch lines, which is why the frame breaks there. The stub holds a vertical track and a 22 px knob that travels 20 px between states. The tag above it splits the accent into cyan and pink at 1.2 px a side, with offset box shadows in the same two hues.
- **Chromatic shadow card**: every tint is relative colour — `oklch(from var(--accent) tone chroma h)` — so one hue carries the whole ramp, the panel and the shadows. The plate sits on a hue-shifted twin of its own shadow at 85% and 82% opacity, never black. The two bars share their stops and differ only in interpolation: sRGB averages the encoded values, OKLCH averages perception, and the readout prints the lightness and chroma each reaches at the midpoint so the disagreement is a number rather than a claim. Click a ramp step to pin the card's tone, drag the chroma slider to retint the ramp live.
- **Tone-locked status badge**: Material's tonal idea — a container tone and an ink tone of one hue — run in OKLCH lightness, so a pair swaps with two custom properties and nothing reflows. Four pairs (90/10, 80/20, 95/40, 70/30) are painted in their own tones; pick one with a click or the arrow keys and the badge repaints, the ruler moves both markers and the readout grades the result. The readout does not trust the token: it reads the painted background and the painted ink back out of the element, converts both to luminance through OKLCH and divides. The chips beside it are the accent encoded for Display-P3, then stretched to 1.5× chroma, and the `P3` tag only appears on a wide-gamut screen.

## The harmony & controls pack

Four families, 24 variants each, from the way colour is chosen before a control is drawn: a triad instead of one accent, a jewel setting instead of a flat pill, a perceptual gradient instead of an encoded one, and a temperature anchor instead of a black shadow.

- **Triad split button**: the three targets are three hues at one lightness and chroma — 0°, 120° and 240° from the accent — so nothing but hue moves and a light-on-light pair cannot happen. The second segment is a chevron that cycles, the three chips pick directly with arrows and Home/End, the stamp prints the hue it moved to and splits its own shadow into the two hues it did not choose. Both halves dip to 0.97 and translate a pixel into their own shadow on press.
- **Jewel pill switcher**: one indicator element translates and resizes to the chosen segment, measured from that button's own box, so any label width fits and the track shows no seam. The pill is cut like a stone: one saturated fill, a bright top bevel, a dark bottom bevel and a single specular sweep when the selection changes. Labels step from 52% ink to full accent-ink, and the readout prints the pill's measured width against the track.
- **Perceptual gradient card**: three stops that never move, and three ways to travel between them. sRGB averages encoded values and greys out mid-journey; `in oklch` averages perception and keeps the chroma; P3 converts the same stops per channel into Display-P3 with extra chroma pushed in, guarded by `@supports (color: color(display-p3 1 1 1))` and reporting `clamped` where the panel cannot show it. The angle slider writes one custom property that every layer reads.
- **Temperature-anchored chrome tile**: a cool structural surface with exactly one warm focal object — a chrome rail with real specular stops and two rivets, then a badge whose shadow is mixed in oklch from the badge's own hue. The anchor control moves badge lightness and chroma, shadow hue and the gauge thumb together, so the tile never holds two temperatures by accident.

## The design-engineering pack

Thirteen families, 24 variants each, built from Charles Liu's thirty UI and motion rules (`tools/design-skills/charles-liu-ui-rules.md`). Every card's note carries the number the rule turns on: tactile press, submit lock, 44 px hit areas, no-flicker child lift, arc travel, origin-aware popovers, tooltip chains, odometer digits, blur crossfades, staggered entrances, blur validation, hover-pausing toasts and recovery states.

## The motion encyclopedia

Forty families, 24 variants each (960 pieces) in two parts, one for every motion-design effect the shelf is now indexed by. Each family demonstrates the effect rather than decorating a card with it, and each card note says what the technique is called and what it costs.

- **Zoom through** — four planes sit 780 px behind the glass and travel to 210 px in front of it inside one fixed 520 px perspective. Each plane starts 620 ms after the one before, so four separate moves read as one tunnel.
- **Pop-in** — 85% scale at zero opacity, 104% at the 62% mark, 100% at rest, four rows 90 ms apart, on `cubic-bezier(.34, 1.56, .64, 1)`.
- **Liquid transition** — two bodies become one behind `feGaussianBlur` (6), an alpha matrix row of `19 -8` and `feBlend`; the separation slider snaps the bridge.
- **Count-up** — one clipped 1em slot per digit, the old figure leaving at the top and the new one arriving from below, tabular numerals throughout, 55 ms apart.
- **Particles** — sixty embers on one 2D canvas, repelled by the pointer, with a loop that stops when the node leaves the document.
- **Mask transition** — one `clip-path` on one layer, with the inset wipe, the iris and the two-door split as three real shapes.
- **Kinetic typography** — one span per letter on a looping wave with a per-letter delay, a ticker underneath, and one duration the slider rewrites for both.
- **Shape morph** — two eight-point outlines listed in the same order, interpolated point by point, with the polygon printed as it is painted.
- **Parallax** — five planes at 0.06×, 0.22×, 0.5×, 1.15× and 1.6× from one pointer value, plus a slow idle drift so the scene is never frozen.
- **Glitch** — two offset copies of the same word clipped into slices on a stepped timeline, a scanline layer, and a class that removes itself after 720 ms.
- **Burst** — twelve sparks on transform transitions and two expanding rings, all removed from the DOM afterwards.
- **Shape transition** — one box grows from 138 × 38 at 999 px to 252 × 130 at 16 px while the pill fades out and the panel fades in behind it.
- **Typewriter** — 55 ms to type a character, 26 ms to remove one, a 1.1 s hold, and a caret with its own blink.
- **Motion trail** — eight ghosts, each chasing the one in front, so the trail bends around a corner instead of retracing the path.
- **Flip** — a real `rotateY(180deg)` card and a First-Last-Invert-Play chip that prints the delta it travelled.
- **Liquid motion** — three blurred bodies on 6 s, 9 s and 12 s border-radius keyframes, multiplied together by one viscosity control.
- **Line draw** — `getTotalLength()` becomes the dasharray and the dashoffset runs to zero, with the measured length printed.
- **Overshoot** — a spring integrated frame by frame (k 520, damping 26 → 14) that reports how far past the stop it went.
- **Light sweep** — a skew-18° white band on translateX across a brushed plate, plus a pointer-driven glare.
- **Impact shake** — halving amplitude over 460 ms, under a degree of rotation, with the class removed on animationend.

### Part two

- **Shatter** — twelve clip-path quads cut from one jittered four-by-three grid, so they tessellate while whole and fly on twelve vectors when broken; one crack path drawn by dashoffset and a single flash.
- **Exploded view** — five plates on a real Z axis inside a 620 px perspective turned 58° on X, each displaced by its index from one `--ex` number, with the millimetres printed from the same value.
- **Text scramble** — a 46-glyph pool, letter *i* locking at frame 12 + 5*i*, 34 ms per frame, real character swaps rather than opacity tricks.
- **Pixelate** — two posters drawn once offscreen, then sampled through a small buffer with smoothing off; the cell size is a bell curve from 2 px to 32 px and back, with the scene swap at the midpoint.
- **Page curl** — the corner is cut out of the sheet's own clip-path and a matching triangle folds back over it with a 315° gradient and a drop-shadow that follows the clipped shape.
- **Wave text** — one keyframe, a negative delay of *i* × 160 ms per glyph, and a single amplitude variable the slider rewrites.
- **Cube transition** — four faces at `rotateY(n × 90deg) translateZ(65px)` in one 560 px perspective; one angle on the parent, plus a drag that adds degrees and snaps to the nearest face.
- **Kaleidoscope** — one motif drawn into a wedge, mirrored with `scale(-1, 1)`, then repeated by rotating the canvas 360°/n; petals and spin are live sliders.
- **Text mask** — `background-clip: text` with a 220%-wide gradient, a stripe pattern and a 9 px dot matrix, all animated through background position.
- **Push transition** — three scenes already in a 300% flex track; one translateX pushes both panels at the same speed, and dots, arrows and the button move one index.
- **Variable font animation** — `font-variation-settings: 'wght'` from 100 to 900 with tracking derived from the same number; Inter ships wght and opsz, so width is honestly labelled as tracking.
- **Motion path** — the dot asks the path for `getPointAtLength` every frame; scrubbing writes the same length, and drawing on the stage replaces the geometry under the same measurement.
- **Blinds transition** — nine slats, each sampling its band of the outgoing gradient with background-size 900% and a −12.5% step, collapsing on scaleY with alternating origins.
- **Repeater** — one bar in sixteen copies; angle, radius, scale, opacity and delay all come from the index, and the ring turns on the parent.
- **Text on a path** — real SVG `textPath` on a defined path, animated only by `startOffset`, so the glyphs keep kerning around the bend.
- **Stop-motion style** — `steps()` poses at 8, 12 or 24 fps, alternating leg poses held for two frames, and a frame counter on the same clock.
- **Wiggle** — a four-corner loop with rotation, amplitude as a pixel variable and duration as 1 ÷ Hz, both on live sliders.
- **Ping-pong loop** — `animation-direction: alternate` on the ball and the phase meter, with a clock that switches FORWARD/REVERSE and pauses with the CSS.
- **Line boil** — three deterministic redraws of every path, coordinates nudged under 1.2 px, swapped at 8 fps.
- **Split screen** — one `--split` percentage driving two inset clip-paths, the seam and the grip, over two panes whose bands run on the same clock.

Every one of them also carries the technique in the search index: families that already did one of these under another name (`hv-zoom`, `odometer`, `tx-glitch`, `card-flip`, `sm-parallax`, `bento-blob`, `txt-underline` and twenty more) are tagged with the canonical term, so a search for “pop-in” or “mask transition” finds the pieces that actually do it. Each matching card and playground shows the motion name as a dotted `◈` badge.

## The wave & spine pack

Three families, 24 variants each (72 pieces), from three places that treat light as material: the refraction studies Codrops publishes, the publisher Stripe Press (books as objects on a shelf) and letterpress ticket printing.

- **Wave refraction**: every vertical band is a stroked polyline whose x is one sine term of y, with a phase offset per band, so the field bends as one surface instead of a set of waves. A click seeds a gaussian ring that travels outward at 190 px/s: the ring bends the bands it crosses and strokes itself twice, once in paper ink and once in the accent. `Cell`, `Amp` and `Speed` are live sliders inside the piece, the footer prints the band count measured from the painted width, and the loop paints nothing once its node leaves the page. Reduced motion gets one still frame, labelled `still`.
- **Spine stack**: five books standing on a shelf, built as planes. Each spine is the front face of a button and its page block is a sibling turned 90° behind the right edge, all inside one 820 px perspective. The pointer writes a pair of angles on the row, so the shelf leans with the hand; pointing at a spine lifts it 20 px forward and runs one specular foil sweep. Click a spine (or press Enter on it) to open the colophon printed inside that cover — the type, the stock and the binding — and click again to close. Arrow keys tilt the row, Home resets it.
- **Foil ticket button**: champagne foil is a moving specular band clipped into the glyphs, never a yellow fill; the register ring is a 1.5 px dotted border four pixels inside the edge. The primary is embossed with two inset shadows and a foil label, the secondary is debossed ink on the raw plate, and both press to 0.97 with a pixel of travel in 120 ms at a 44 px hit height. The card itself is masked at both edges so the ticket punches are cut out rather than drawn on, the stub counts presses in tabular figures, and the keyboard gets the same press through pointer, Enter and Space.

## The Motion Index

`#motion` opens a full-window sheet from the **Motion Index** button in the header, the hero link or the footer. It is closed by Escape, the back button or the close button.

- Forty cards, each with the official name, the aliases it goes by, a category (Entrance, Transition, Text, Depth, Feedback, Ambient, Physics), **What it is**, **When to use it**, and the technique underneath. The twenty added in part two carry a `Part 2` chip.
- The demo on each card is the real component: the family's first variant, mounted from the same `content()` bundle the shelf and the playground use, with its own scoped CSS and wiring. Demos mount when the card is within 260 px of the viewport, so opening the index does not start forty animations at once.
- **Browse N components** closes the index, fills the shelf search with the exact term and scrolls to the first result. The number on the button is read from the same index the search box uses, so it is the number the shelf will show. The pieces that carry that exact motion tag are lifted to the front of the result, so the effect's own 24 variants come first and the older pieces that only mention the term follow.
- Search inside the index (`gooey`, `spring`, `dolly`, `wipe`, or `part 2`), seven category pills with live counts, and `Open in playground` on every card.

## Page Lab palettes

204 palettes, each a 60% canvas, 30% surface and 10% accent. Text, muted text, rules and the accent ink are derived from those three with contrast floors. The preview frame keeps its own palette, dark or light, so a page can be tested on any ground while the shelf around it stays black.

- 128 house palettes across eight tone families
- Sanzo Wada, *A Dictionary of Color Combinations* (1930s): 24 three-colour pages adapted to 60-30-10
- Josef Albers, *Interaction of Color* (1963) and Johannes Itten, *The Art of Color*: 16 contrast studies, including pairs that share one accent on two grounds
- OKLCH (Björn Ottosson, 2020): 20 perceptual sets on a shared lightness and chroma, converted to sRGB with gamut clipping
- APCA (Andrew Somers, W3C silver draft): 16 luminance-first pairs

The Palette panel reports WCAG 2.1 ratios and APCA Lc for body text on canvas, body text on surface, muted text, and the accent on surface, with the source and a note on the selected palette. Filter by source, mode, tone or a word.

## What each piece carries

- a unique id derived from its family slug and round, so deep links keep working
- its own scoped CSS, and wiring where the piece moves or reacts
- a default accent chosen per family, and live colour, radius, speed, glow, blur and tilt in the playground
- the canonical motion-design name as a `◈` badge wherever the piece demonstrates one of the forty effects
- HTML, CSS, Tailwind, React JSX, Next.js and JS exports built from the same string the preview renders

## The preview stages

The shelf grid is always dark. The playground keeps its three-way stage switch (Dark, Neutral, Light) so a piece can be checked on the ground it will live on, and the Page Lab's 60-30-10 palettes do the same for a whole page. Nothing on the shelf chrome changes colour with those.

## Rules applied to the shelf itself

- The toast in `core/ui.js` pauses on hover, on focus and while the tab is hidden, then resumes with the time it had left.
- `styles/shell.css` gives anchored sections a `scroll-margin-top` under the sticky header, pads small icon buttons out to a 44 px tap target with a transparent `::before`, and puts one 0.97 press on every chrome button.
- `styles/cards.css` keeps the card lift inside `@media (hover: hover) and (pointer: fine)`.
- `index.html` carries `og:title`, `og:description` and a 1200 × 630 `og:image` plus the Twitter card equivalents, all in the dark palette.

## The symbols page

`#symbols` opens a full-window sheet from the **Symbols** button in the header, the hero link, the showcase or the footer. It is closed by Escape or the back button, and the new-window button opens the same address in its own tab. The **Motion Index** in the header works the same way and opens `#motion`.

- **232 marks** in seven categories: geometric and Bauhaus, sparkles and celestial, arrows, UI icons, editorial dividers, badges and seals, and Unicode glyphs.
- Every drawn mark is original geometry on a 24 x 24 grid. The glyph entries are characters from the Unicode standard, drawn as a centred `<text>` so the same mark works in all four copy formats.
- **Copy SVG** gives a standalone file with the chosen size, stroke and tint. **Copy JSX** gives a named React component. **Copy CSS** gives a data-URI rule. **Copy Symbol** gives the plain character for glyphs, and falls back to the SVG (with a note) for a mark that has no character.
- Live controls for stroke width (0.75 to 3), size (16 to 96 px) and tint (theme ink, page accent or any hex). A detail strip shows the selected mark at its true size with its id, and for glyphs the code point, the HTML entity and the CSS `content` escape.
- Search across names, tags and characters; category pills with live counts.

## Known limitations

- `.csb.app` first visits show CodeSandbox's preview interstitial and its "Open Sandbox" watermark; both belong to the host, not the app.
- The CodeSandbox static Define API stores text only, so the deployed share card is `og-image.svg`; a base64 PNG comes back as base64 text under an image content type. `og-image.png` is in the folder for any host that takes binary files.
- The Page Lab exports are single-file documents: Tailwind and React rely on the CDN runtime, and the Next.js file is a client component that ships its CSS in a `<style>` tag.
- Wada, Albers and Itten palettes are screen approximations of printed swatches, not reproductions.
- A handful of pieces are pure CSS with no radius, motion or shadow to tune; those get the tilt slider and the colour studio, and the tokens table says so.
- On the symbols page the stroke control only moves the drawn marks; glyph and solid marks keep their shape.
- Some older specimens were drawn for a light page and keep their own cream surface inside the dark stage; the shelf around them, and every new pack, is dark.
- The shared card needs `document.startViewTransition()` (Chrome 111+, Safari 18+). Where it is missing the piece falls back to a 340 ms FLIP of the title and badge; a copy in a framework without the API still renders and still opens.
