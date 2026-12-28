// DITHER GATE — editorial content. All projects, people and quotes are fiction
// written for this template.

export const EMAIL = 'desk@dithergate.example';

export const MODES = [
  { id: 'split', label: 'Split', hint: 'Dither outside, ASCII inside the gate' },
  { id: 'ascii', label: 'ASCII', hint: 'The whole frame drawn as glyphs' },
  { id: 'dither', label: 'Dither', hint: 'The whole frame drawn in 4x4 Bayer dots' },
];

export const FILTERS = ['All', 'Shaders', 'Print', 'Web'];

/**
 * Six original commissions. `art` selects one of the procedural canvas covers
 * in lib/coverArt.js; `span` drives the asymmetric 12-column editorial grid.
 */
export const CASES = [
  {
    id: 'halftone-atlas',
    code: 'DG-01',
    name: 'Halftone Atlas',
    type: 'Shaders',
    year: '2026',
    line: 'A museum collection rendered as living four-by-four Bayer print.',
    art: 'atlas',
    ratio: '4 / 3',
    span: 7,
    blurb:
      'A natural-history museum wanted its specimen photographs to feel like plates from an old monograph, not thumbnails in a database. We built a WebGL viewer that renders every image through a live 4x4 Bayer dither, reprinting the plate whenever a visitor changes the light.',
    scope:
      'Art direction, shader system, viewer interface and exhibition graphics for a touring natural-history collection.',
    stack: 'WebGL2, Three.js, GLSL, Next.js, IIIF image API',
    outcome:
      'The touring show opened in March. Average session length rose from 2:10 to 6:40, and the print catalogue sold out in five weeks.',
    deliverables: [
      'Shader library and lighting presets',
      'IIIF dither viewer',
      'Gallery touch-table build',
      'Exhibition poster series',
      'Catalogue print files',
    ],
    quote: {
      text: 'For the first time the digital collection looks like something you could hold.',
      who: 'Dr. Ines Halvorsen, Head of Collections',
    },
  },
  {
    id: 'quadrant-courier',
    code: 'DG-02',
    name: 'Quadrant Courier',
    type: 'Print',
    year: '2025',
    line: 'A quarterly broadsheet that sets its photographs in ordered dots.',
    art: 'quadrant',
    ratio: '3 / 4',
    span: 5,
    blurb:
      'An architecture practice wanted a quarterly journal that felt built rather than laid out. We designed a risograph broadsheet whose photographs are dithered to two inks, then mirrored its twelve-column imposition on a quiet web reader.',
    scope:
      'Editorial design, print production and a responsive web edition for an independent architecture practice.',
    stack: 'Risograph, newsprint, twelve-column imposition, Astro, variable fonts',
    outcome:
      'Three issues shipped at a run of 4,000 each. The web reader doubled the average reading time of the print articles.',
    deliverables: [
      'Broadsheet template and imposition',
      'Dither photo pipeline',
      'Web reader with issue archive',
      'Cover system for four issues',
      'Paper and ink specification',
    ],
    quote: {
      text: 'It reads like the buildings it writes about: structural, unhurried, a little stubborn.',
      who: 'Mira Solheim, Editor',
    },
  },
  {
    id: 'ramp-index',
    code: 'DG-03',
    name: 'Ramp Index',
    type: 'Shaders',
    year: '2026',
    line: 'Sixty-four glyph ramps tested against live video for an art school.',
    art: 'ramp',
    ratio: '5 / 4',
    span: 5,
    blurb:
      'An art school asked for a teaching tool that makes character ramps tangible. Ramp Index runs camera or file video through sixty-four ramps, plots their density curves side by side, and exports print-ready specimen sheets.',
    scope:
      'Concept, ramp engine, teaching interface and specimen print system for a foundation course in computational design.',
    stack: 'Canvas 2D, WebGL, MediaDevices, Node export, Next.js',
    outcome:
      'Used in two foundation courses in its first term, with 11,000 specimen sheets downloaded by students and teachers.',
    deliverables: [
      'Ramp playground and density plots',
      'Camera and video inputs',
      'Specimen sheet generator',
      'Course notes and exercises',
    ],
    quote: {
      text: 'Students stop guessing which glyph belongs to which brightness after one afternoon.',
      who: 'Prof. Teodor Brandt, Computational Design',
    },
  },
  {
    id: 'gatefold-04',
    code: 'DG-04',
    name: 'Gatefold 04',
    type: 'Print',
    year: '2025',
    line: 'A box-set catalogue where every portrait is halftoned to newsprint.',
    art: 'gatefold',
    ratio: '4 / 3',
    span: 7,
    blurb:
      'For the fourth edition of a photography biennale we designed a gatefold box-set catalogue. Sixty-eight portraits were dithered to two inks on uncoated stock, and a fold-out seam splits the cover image in two.',
    scope:
      'Catalogue design, cover portraiture, print supervision and a fold-out system for a photography biennale.',
    stack: 'InDesign, custom dither exports, uncoated stock, foil, box binding',
    outcome:
      'The limited run of 1,200 boxes sold out before the closing weekend and was reprinted once for the archive.',
    deliverables: [
      'Sixty-eight dither portrait plates',
      'Gatefold cover and fold-out poster',
      'Box and slipcase artwork',
      'Printer specifications',
      'Launch window graphics',
    ],
    quote: {
      text: 'You can see the ink breathe on the page.',
      who: 'Asa Lindqvist, Biennale Director',
    },
  },
  {
    id: 'nocturne-terminal',
    code: 'DG-05',
    name: 'Nocturne Terminal',
    type: 'Web',
    year: '2024',
    line: 'An interactive annual report for an independent record label.',
    art: 'nocturne',
    ratio: '16 / 11',
    span: 6,
    blurb:
      'An independent label releases twenty-two records a year. Nocturne Terminal turns their annual report into a dusk-lit browser piece: waveforms rise as ASCII ridges, cover art dithers on scroll, and every release gets a single page.',
    scope:
      'Art direction, interaction design, front-end build and motion for an independent record label annual report.',
    stack: 'Three.js, GLSL, Canvas 2D, React, headless CMS',
    outcome:
      'Twelve thousand visits in the first month and a 38 percent lift in newsletter sign-ups.',
    deliverables: [
      'Hero waveform field',
      'Release catalogue and pages',
      'Share cards and print insert',
      'CMS schema',
    ],
    quote: {
      text: 'The numbers felt like music again.',
      who: 'Jae Park, Label Founder',
    },
  },
  {
    id: 'signal-field',
    code: 'DG-06',
    name: 'Signal Field',
    type: 'Web',
    year: '2026',
    line: 'A browser instrument that gates dither and ASCII with one rectangle.',
    art: 'signal',
    ratio: '4 / 3',
    span: 6,
    blurb:
      'A public radio station wanted a playful explanation of how it processes signal. Signal Field lets listeners drag a rectangular gate across a live dither and ASCII field; whatever enters the gate is redrawn as glyphs.',
    scope:
      'Concept, shader build, sound-reactive visuals and accessibility for a public radio education programme.',
    stack: 'Three.js, Web Audio API, GLSL, React, static export',
    outcome:
      'Pinned to the station homepage for six months and used in eighteen school workshops.',
    deliverables: [
      'Gated dither and ASCII shader',
      'Live audio input and file mode',
      'Workshop guide',
      'Embeddable widget',
    ],
    quote: {
      text: 'Kids understand sampling before lunch.',
      who: 'Roula Benoit, Education Producer',
    },
  },
];

export const NOTES = [
  {
    id: 'dither',
    title: 'Ordered dithering, briefly',
    lede: 'Why a fixed small grid of thresholds beats randomness at turning a smooth image into few ink levels.',
    read: '3 min read',
    body: [
      'A dither shrinks a smooth photograph to a handful of ink levels. If you simply round each pixel to the nearest level, tones band into hard contours. Ordered dithering avoids that by adding a fixed threshold from a small repeating matrix before rounding, so the decisions weave into a regular pattern instead of a noisy cloud.',
      'Our matrix is four by four. Every tile of the picture uses the same numbers, which is why the grain stays crisp and steady on screen and survives newsprint, risograph and a photocopier. On the dither side of the gate each pixel is sampled once, then pushed to one of five levels: slate ground, two violet mid inks and chalk highlights.',
      'The matrix is tiny on purpose. It repeats every four device pixels, so a 1440-wide frame uses the same sixteen thresholds over and over. Nothing is random, which is what makes the result read as print rather than television static.',
    ],
    figure: {
      kind: 'bayer',
      caption: 'The 4x4 Bayer threshold matrix, values 0 to 15. Divide by 16 for the threshold used in the shader.',
      rows: [
        [0, 8, 2, 10],
        [12, 4, 14, 6],
        [3, 11, 1, 9],
        [15, 7, 13, 5],
      ],
    },
  },
  {
    id: 'ramp',
    title: 'Choosing a glyph ramp',
    lede: 'A ramp is a ladder of characters sorted by how much ink each one carries.',
    read: '3 min read',
    body: [
      'A glyph ramp is an ordered alphabet of characters, from nearly empty to dense. A renderer measures the brightness of a cell, picks the matching rung and draws that character on a strict monospaced grid. The eye reads the average value of the cells, so a mural of punctuation becomes a picture.',
      'The ramp here is ten rungs: space, full stop, colon, dash, equals, plus, asterisk, hash, percent and at sign. At a nine by fifteen pixel cell, weight matters more than elegance. We test every ramp against a live gradient and keep the one whose steps feel even on the grid.',
      'Two tricks sharpen the silhouette. Cells whose neighbours differ in brightness get pushed one rung higher, and the brightest edges switch from chalk to signal green. That is the line that makes the form feel cut out of the slate.',
    ],
    figure: {
      kind: 'ramp',
      caption: 'The ten-rung ramp used inside the gate, weighted by density.',
      ramp: ' .:-=+*#%@',
    },
  },
  {
    id: 'grid',
    title: 'Print-grid rhythm',
    lede: 'A baseline grid, a column measure and an ASCII cell are the same idea at three scales.',
    read: '3 min read',
    body: [
      'Print designers keep a baseline grid so every line of type sits on the same quiet lattice. We borrow that discipline for the screen. The page uses a twelve-column measure, headings sit on a fixed baseline, and every label shares the same monospaced rhythm.',
      'Inside the gate the lattice becomes literal. The frame is cut into nine by fifteen pixel cells, and each cell carries one glyph. Change the window width and the cell count changes, never the proportions, so the sculpture never looks stretched.',
      'The same thinking governs the case covers in the archive: every one is drawn on a grid you can count, with the dither or the glyph cell doing the shading. Print rhythm is not decoration here. It is the rendering engine.',
    ],
    figure: {
      kind: 'grid',
      caption: 'One glyph cell at 1440 pixels wide: 9 by 15, with a one pixel gutter inside the row.',
      cols: 12,
    },
  },
];
