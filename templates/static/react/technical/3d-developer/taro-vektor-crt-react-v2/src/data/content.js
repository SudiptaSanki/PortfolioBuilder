/* Taro Vektor v2: all copy for the scrollable CRT portfolio.
   Written in a plain, specific first-person voice. No middle-dot chains, no em dashes. */

export const PROFILE = {
  name: 'Taro Vektor',
  role: 'Creative technologist and shader engineer',
  base: 'Kyoto and Rotterdam',
  email: 'hello@tarovektor.com',
  availability: 'Open for one commission in Q1 2027'
};

export const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'archive', label: 'Archive' },
  { id: 'notes', label: 'Notes' },
  { id: 'studio', label: 'Studio' },
  { id: 'contact', label: 'Contact' }
];

export const HERO = {
  title: 'I build real-time graphics and quiet light installations.',
  lede:
    'Taro Vektor is an independent creative technologist and shader engineer. Ten years between Kyoto and Rotterdam, mostly close to the screen: shaders, colour tools, and phosphor pieces that run unattended in public rooms.',
  scrollLabel: 'Scroll'
};

export const WORK = {
  heading: 'Selected work',
  lede: 'Seven projects from 2024 to 2026. Open a row for the full notes.'
};

export const PROJECTS = [
  {
    id: 'chroma-drift',
    title: 'CHROMA DRIFT',
    year: '2026',
    discipline: 'Software',
    ongoing: true,
    status: 'Studio pilot with four motion teams',
    line: 'Diffusion colour engine for motion teams',
    summary:
      'Chroma Drift treats a live frame the way a darkroom treats a print. It splits incoming video into five density curves, lets a colourist push, pull and wash them with one trackball, and previews the full-resolution result in under a millisecond.',
    approach:
      'Most grading tools ask you to build a node tree before you see anything. I wanted the opposite: open the lens, move the light, watch the frame answer. Five parallel film-response curves run on the GPU and export an ACES-compatible LUT for the rest of the pipeline.',
    stack: 'WebGPU, WGSL, Rust, TypeScript',
    role: 'Concept, shader architecture, tool design',
    output: '0.8 ms per 4K frame on a laptop GPU',
    plate: { kind: 'chroma', bg: '#06100e' }
  },
  {
    id: 'halide-bloom',
    title: 'HALIDE BLOOM',
    year: '2026',
    discipline: 'Software',
    ongoing: true,
    status: 'Open-source beta, v0.9',
    line: 'Real-time lens halation for live graphics',
    summary:
      'A compact bloom pipeline that models how real film halation spreads across a frame: warm highlight bleed, soft edge falloff and grain that moves with the image, at 120 fps in the browser.',
    approach:
      'Instead of one blur radius, Halide Bloom stacks four weighted mip levels and tints them like a light leak through the base of the film. Exposure is measured in the composite pass, so highlights roll off instead of clipping.',
    stack: 'Three.js, GLSL, TypeScript',
    role: 'Research, shader author, documentation',
    output: '120 fps at 1440p in a browser tab',
    plate: { kind: 'halide', bg: '#120b06' }
  },
  {
    id: 'lumen-field',
    title: 'LUMEN FIELD',
    year: '2026',
    discipline: 'Installation',
    ongoing: true,
    status: 'Installed in Rotterdam, 2026',
    line: 'Twelve-screen phosphor light installation',
    summary:
      'Twelve stacked phosphor screens breathe in slow response to the ambient sound of the room. Commissioned for a quiet lobby, it has no interface, no screen text, and one switch behind the wall.',
    approach:
      'The piece is tuned to the noise floor of a building. Each screen listens through a contact microphone, follows the low hum of the room over a twenty-second window, and answers with a slow warm pulse. Visitors usually notice it only after they stop talking.',
    stack: 'ESP32, custom LED matrix, fused glass',
    role: 'Commission, electronics, enclosure, tuning',
    output: 'Twelve 42-inch screens on one ambient loop',
    plate: { kind: 'lumen', bg: '#07110c' }
  },
  {
    id: 'understory',
    title: 'UNDERSTORY',
    year: '2025',
    discipline: 'Research',
    ongoing: false,
    status: 'Study complete, notes available',
    line: 'Hand-held volumetric scan of a coastal pine forest',
    summary:
      'A field study that turns five hectares of coastal pine into a walkable point cloud. Every tree is captured hand-held at dusk and kept as found, with no smoothing and no invented foliage.',
    approach:
      'I wanted the scan to keep the weather in it. The capture rig is a single LiDAR puck and a laptop in a dry bag. The processing keeps the gaps and grain that hand-held scanning leaves behind, because that is what walking through the trees actually feels like.',
    stack: 'LiDAR, Gaussian splats, Rust',
    role: 'Field capture, processing pipeline, web viewer',
    output: '5.2 hectares from 61 capture walks',
    plate: { kind: 'understory', bg: '#06100c' }
  },
  {
    id: 'soft-error',
    title: 'SOFT ERROR',
    year: '2025',
    discipline: 'Motion',
    ongoing: false,
    status: 'Screened at three short-film festivals',
    line: 'Title sequence for a short film about memory',
    summary:
      'A forty-second title sequence built from analogue tape faults, hand-painted scanlines and real CRT phosphor decay. It was composited frame by frame and slowed until the noise started to look like remembering.',
    approach:
      'Every frame comes from a physical screen recorded at high shutter speed, then photographed again through a projector. The type was set in Azeret Mono, scanned off a monochrome display, and left to bend with the tube.',
    stack: 'CRT capture, custom GLSL, After Effects',
    role: 'Concept, capture, compositing',
    output: '40 seconds at 24 fps, 2K',
    plate: { kind: 'soft-error', bg: '#0c0a10' }
  },
  {
    id: 'kiln',
    title: 'KILN',
    year: '2024',
    discipline: 'Software',
    ongoing: false,
    status: 'Used in a Kyoto ceramics studio',
    line: 'Physical glaze simulation for stoneware',
    summary:
      'A small simulation of glaze melt on stoneware. Colour, viscosity, pooling and crackle all emerge from one firing curve, so a potter can try twelve glazes before touching clay.',
    approach:
      'The simulation treats glaze as a thin liquid with a temperature-dependent viscosity. Crackle is not drawn. It emerges from a cooling pass where the glass layer contracts faster than the body beneath it.',
    stack: 'WebGL, JavaScript, Python',
    role: 'Simulation, visualisation, studio testing',
    output: '12 glazes tested per firing curve',
    plate: { kind: 'kiln', bg: '#120c08' }
  },
  {
    id: 'night-signal',
    title: 'NIGHT SIGNAL',
    year: '2025',
    discipline: 'Publication',
    ongoing: false,
    status: 'Issue 04 in progress',
    line: 'Twice-yearly journal on light and attention',
    summary:
      'A twice-yearly journal about light, screens and attention. It is printed in one fluorescent ink on uncoated stock, with a companion web edition that lets you dim the pages the way you would dim a room.',
    approach:
      'The print edition uses a single fluorescent spot colour over two greys; everything you see is made by dot gain and paper. The web edition mirrors that palette and keeps one slow control at the foot of each page: a dimmer, nothing else.',
    stack: 'Print, editorial, small web reader',
    role: 'Editor, designer, typographer',
    output: 'Issue 03: 96 pages, a run of 400',
    plate: { kind: 'night-signal', bg: '#080b14' }
  }
];

export const ARCHIVE = [
  {
    id: 'borrowed-light',
    title: 'BORROWED LIGHT',
    year: '2026',
    kind: 'Shader study',
    line: 'A single pass that takes its colour from the pixels next door',
    summary:
      'Borrowed Light blurs each pixel toward the average of its neighbours, then pushes the difference back into the frame. Edges gain a soft coloured fringe and flat areas stay flat.',
    approach:
      'The study was written to understand how far a cheap neighbourhood sample can go before it starts to look like a filter. It runs in one WGSL pass with a 5 by 5 kernel and no extra textures.',
    stack: 'WGSL, WebGPU',
    role: 'Concept, shader',
    output: 'One pass, 0.4 ms at 1080p',
    status: 'Notes published on request'
  },
  {
    id: 'half-tone-halation',
    title: 'HALF-TONE HALATION',
    year: '2026',
    kind: 'Shader study',
    line: 'A halation pass that sorts its bloom into a dot screen',
    summary:
      'A variation on the Halide Bloom pipeline where the warm highlight bleed is ordered through a rotated dot screen before it lands back on the frame.',
    approach:
      'Print halftones have a fixed cell size, so the glow stops being a haze and starts being a pattern. The pass is four screen-space taps and a threshold, and it breaks down nicely at low resolution.',
    stack: 'GLSL, Three.js',
    role: 'Shader, tests',
    output: 'Four taps, runs under 1 ms at 1440p',
    status: 'Study, folded into Halide Bloom v0.9'
  },
  {
    id: 'frame-garden',
    title: 'FRAME GARDEN',
    year: '2026',
    kind: 'Open-source tool',
    line: 'A small browser tool for laying out contact sheets from any folder of stills',
    summary:
      'Drop a folder of stills onto the page and Frame Garden arranges them on a page with the right crop, a consistent gutter and a filenames list you can export.',
    approach:
      'I built it for my own capture trips, where I come home with several hundred frames from three cameras. Everything runs in the browser; no image leaves the machine.',
    stack: 'TypeScript, WebGL, Vite',
    role: 'Design, development, documentation',
    output: 'MIT licence, single static page',
    status: 'Open source, source on request'
  },
  {
    id: 'phosphor-index',
    title: 'PHOSPHOR INDEX',
    year: '2025',
    kind: 'Open-source library',
    line: 'A tiny library of CRT response curves for people building screen shaders',
    summary:
      'Phosphor Index collects twelve measured decay curves from consumer tubes and broadcast monitors, packaged as one GLSL include with a lookup table and a small helper.',
    approach:
      'Each curve was measured from a single flash photographed at high shutter speed, then fitted to two exponentials. The library is deliberately small: one table, one function, no dependencies.',
    stack: 'GLSL, JavaScript',
    role: 'Measurement, shader code, docs',
    output: 'Twelve curves in one include file',
    status: 'Open source, used in Soft Error and Lumen Field'
  },
  {
    id: 'soft-reset',
    title: 'SOFT RESET',
    year: '2025',
    kind: 'Experiment',
    line: 'A video synth that wipes its own buffer every fourteen seconds',
    summary:
      'Soft Reset is a live video experiment that builds up layers of a camera feed until the timer runs out, then clears the buffer and begins again.',
    approach:
      'The wipe is not a cut. The oldest layer fades under the new one over two seconds, so there is a moment where both images are present. I ran it for a day on a studio wall and recorded the better stretches.',
    stack: 'WGSL, Web Audio analysis',
    role: 'Concept, shader, capture',
    output: 'One-day run, two-channel recording',
    status: 'Experiment, clips available on request'
  },
  {
    id: 'strip-test',
    title: 'STRIP TEST',
    year: '2025',
    kind: 'Experiment',
    line: 'A week of photographing one broadcast monitor at different convergence settings',
    summary:
      'Fifty small photographs of the same test card on the same tube, each taken as the convergence ring was nudged a quarter turn from the last.',
    approach:
      'The series started as calibration notes for Soft Error. It turned into a record of how little it takes to change the temperature of a white field, which has been useful in every screen piece since.',
    stack: 'CRT capture, 35 mm, darkroom scans',
    role: 'Photography, printing',
    output: 'Fifty prints, one contact sheet',
    status: 'Experiment, prints in a Kyoto flat file'
  },
  {
    id: 'slow-tube',
    title: 'SLOW TUBE',
    year: '2024',
    kind: 'Workshop',
    line: 'A Saturday workshop on driving old CRT tubes from a microcontroller',
    summary:
      'Six people, one soldering iron each, and a crate of small green-phosphor tubes pulled from oscilloscopes. By the end of the day everyone had drawn something on glass.',
    approach:
      'We worked directly with the deflection yoke and kept the voltages low enough to be safe at a shared table. The notes cover the wiring, the two mistakes everyone makes, and where to find parts.',
    stack: 'ESP32, CRT yoke drivers',
    role: 'Teaching, notes, parts sourcing',
    output: 'One-day workshop, six participants',
    status: 'Workshop, notes available on request'
  },
  {
    id: 'dot-gain',
    title: 'DOT GAIN',
    year: '2024',
    kind: 'Print experiment',
    line: 'A test book about how one fluorescent ink behaves on six uncoated papers',
    summary:
      'Six short runs of the same drawing in the same orange ink, each on a different uncoated stock, bound together with the printer notes beside each sample.',
    approach:
      'The cover of Night Signal came out of this book. Printing the same line six times taught me more about ink density than any spec sheet, and the notes now sit on the studio shelf.',
    stack: 'Risograph, letterpress, print production',
    role: 'Design, print tests',
    output: 'Six-paper test book, edition of 30',
    status: 'Print experiment, copy in the studio'
  }
];

export const CAPABILITIES = [
  {
    title: 'Real-time graphics and shaders',
    text: 'WebGPU, WGSL, GLSL, Three.js and small custom engines.'
  },
  {
    title: 'Tools for image makers',
    text: 'Look development, colour pipelines, plug-ins and working prototypes.'
  },
  {
    title: 'Installations',
    text: 'LED, CRT, sensors, enclosures and the long-term reliability that public rooms need.'
  },
  {
    title: 'Direction and writing',
    text: 'Technical art direction, documentation and editorial work.'
  }
];

export const STACK_LINE =
  'WebGPU, WGSL, GLSL, Three.js, TypeScript, React, Rust, Python, WebGL, ESP32, LiDAR, Gaussian splats, After Effects, and print production.';

export const NOTES = [
  {
    id: 'note-004',
    date: '12 December 2026',
    title: 'On buying a CRT in 2026',
    excerpt:
      'Finding a 1990s broadcast monitor is easy enough. Getting one serviced is another matter, and the technician who still does it is always two hours away.',
    body: [
      'I bought my fourth tube in September, a 14-inch Sony broadcast monitor that had been sitting in the boot of a car in Umeda. The seller said it worked. It did not, but the glass was clean and the case had no cracks, so I paid and carried it to the train like a very heavy suitcase.',
      'Finding a 1990s broadcast monitor is easy enough. Getting one serviced is another matter. The technician who still does this work is two hours away in Osaka, and he only takes appointments once a season. I now drive down with a boot full of tubes and a list of small faults: a little red drift in the top left corner, a buzz on the high-voltage board, a power switch that needs a second press.',
      'What I keep relearning is that a screen which is slightly out of adjustment is more trustworthy than one that is perfect. The convergence error tells you where the beam has been. The grey scale has a temperature from the room it lived in. A perfectly aligned display in a shop window looks like a television. A monitor with a faint green cast in the shadows looks like something that has shown work.',
      'For the studio I keep two calibrated units and one crooked one. The calibrated pair are only for jobs where a client needs a clean reference. The crooked one sits on the bench and gets used for tests, because it lies in a predictable way. Most of the shader work in Chroma Drift was tuned on that crooked screen first, then checked on the clean one.',
      'If you want a tube of your own, buy the smallest one you can carry, find the technician before you buy, and accept that it will hum. Mine keeps a low hum that I only hear when the room is quiet. Visitors usually notice it after they stop talking.'
    ]
  },
  {
    id: 'note-003',
    date: '3 November 2026',
    title: 'A cover that scans on purpose',
    excerpt:
      'The new Night Signal cover is one line of type scanned off a monochrome display and printed in fluorescent orange over two greys. At arm\'s length it reads as a warm page. Up close the scanlines come apart.',
    body: [
      'The cover for issue 04 of Night Signal is one line of type scanned off a monochrome display, then printed in fluorescent orange over two greys. It began as a test I did for the inside pages and I could not leave it alone.',
      'The scan adds two things at once. Every edge of every letter picks up a faint horizontal band, and the band gets wider where the stroke turns away from the beam. When the printer ran the orange over that, the dot gain pulled the banding into the grey underneath. From arm\'s length the cover reads as a warm page. Up close it falls apart into lines.',
      'The printer asked twice whether the banding was intentional. The first time I said yes. The second time I brought the original display along and showed him the tube, and he asked whether we could make it slightly less messy. We settled on a two per cent reduction in ink density, which is the smallest argument I have ever won.',
      'I like that the cover only survives at one distance. A lot of print work tries to look good in a photograph, because a photograph is how most people will see it. This one is better in the hand. The web edition borrows the same orange and keeps a dimmer at the foot of each page. There is no way to reproduce the scan on a bright screen, so I did not try.',
      'Issue 04 should come back from the bindery in February. The run is 400, on the same uncoated stock as issue 03. If you want one, write to me and I will put your name on the list.'
    ]
  },
  {
    id: 'note-002',
    date: '19 September 2026',
    title: 'Two seconds of black',
    excerpt:
      'In Soft Error the titles do not begin until two seconds of black have passed. That silence did more for the film than any transition I tried.',
    body: [
      'In Soft Error the titles do not begin until two seconds of black have passed. The director, Ana, put the black in as a place holder in the first assembly. We both kept waiting for the moment to move, and it never improved when we moved it.',
      'Before that, I had built eleven transitions. Each one took a frame of the hero and tore it sideways through a tape fault, or dipped the colour through a bad convergence, or let the scanlines roll. They looked good on their own. In the sequence they all said the same thing: look at me, something is about to happen.',
      'The two seconds of black do the opposite. They give the room a chance to settle. When the first title finally arrives it is a white word on a warm dark field, and the audience is already listening.',
      'The same rule has been useful in client work. Before adding a shader, I ask whether the frame would be better if it held still for a moment. Often it would. Asking first has saved me from adding motion that only decorates.',
      'We screened the film three times in the autumn. At the festival in Lisbon the projector made a small click at the start of the black. Nobody minded. By the second screening I had stopped thinking of it as a gap and started thinking of it as the first shot.'
    ]
  }
];

export const STUDIO = {
  lede:
    'An independent practice, which mostly means one person, a bench and a rotating cast of collaborators.',
  paragraphs: [
    'I work between Kyoto and Rotterdam. My time splits between shipping software for motion and graphics teams and making physical light pieces that run unattended in public rooms. The thread through both is phosphor: tubes, glow and the small errors that make an image feel alive.',
    'Projects usually start with a conversation and a probe. That might be a shader test, a borrowed monitor, or a week of measuring how a room sounds at night. I keep the scope small enough that one person can hold it, and bring in collaborators for hardware, fabrication and sound when a piece needs them.',
    'I answer email myself, usually within two working days. If a project is not a fit I will say so in the first reply and try to point you somewhere better.'
  ],
  availability: 'Open for one commission in Q1 2027'
};

export const PROCESS = [
  {
    title: 'First conversation',
    text:
      'We talk through what the piece has to do, where it will live and when it has to be ready. You leave with a rough shape and a budget range.'
  },
  {
    title: 'Probe',
    text:
      'Before a full build I make a small test of the riskiest part, usually the shader or the sensor rig, so we both see how it really behaves.'
  },
  {
    title: 'Build',
    text:
      'Work happens in short rounds with a working link at each one. You can comment on anything, and nothing is fixed until you have seen it running.'
  },
  {
    title: 'Handover',
    text:
      'You get the source, notes on maintenance and enough documentation that your team can keep it alive without me.'
  }
];

export const EXPERIENCE = [
  { years: '2022 to now', role: 'Independent practice', place: 'Kyoto and Rotterdam' },
  {
    years: '2019 to 2022',
    role: 'Colour and pipeline tools, freelance',
    place: 'Remote, for post houses across Europe'
  },
  { years: '2016 to 2019', role: 'Shader and motion work', place: 'A motion studio in Rotterdam' }
];

export const CLIENTS = {
  text:
    'Recent collaborators include motion studios in Rotterdam, a ceramics studio in Kyoto and a short-film director in Lisbon. Most of the work comes from people who saw a piece running in a room.',
  talks: [
    { year: '2026', text: 'On buying a CRT, a small print fair in Kyoto' },
    { year: '2025', text: 'Two seconds of black, a short-film panel in Lisbon' },
    { year: '2024', text: 'Phosphor decay, an evening talk at a design school in Rotterdam' }
  ]
};

export const CONTACT = {
  heading: 'Contact',
  lede:
    'Tell me what you are making and what it has to run on. I read every note and reply within two working days.'
};

export const FOOTER = {
  credit: 'Taro Vektor, independent practice, 2026.'
};
