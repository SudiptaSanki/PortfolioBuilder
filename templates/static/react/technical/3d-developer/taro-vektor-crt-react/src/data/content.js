/* Taro Vektor — all original content for the CRT phosphor portfolio.
   Every project, note and line of copy is 100% original to this build. */

export const PROFILE = {
  name: 'TARO VEKTOR',
  role: 'CREATIVE TECHNOLOGIST & SHADER ENGINEER',
  tagline: 'LIGHT IS A MATERIAL.',
  base: 'KYOTO — ROTTERDAM',
  clockZone: 'Asia/Tokyo',
  clockLabel: 'JST',
  email: 'hello@tarovektor.com',
  availability: 'OPEN FOR COMMISSIONS — Q1 2027',
  volume: 'PORTFOLIO VOL. 04'
};

export const NAV = [
  { id: 'work', label: 'WORK', action: 'work' },
  { id: 'archive', label: 'ARCHIVE', action: 'archive' },
  { id: 'notes', label: 'NOTES', action: 'notes' },
  { id: 'studio', label: 'STUDIO', action: 'studio' },
  { id: 'contact', label: 'CONTACT', action: 'contact' }
];

export const PROJECTS = [
  {
    id: 'chroma-drift',
    index: '01',
    title: 'CHROMA DRIFT',
    year: '2026',
    discipline: 'SOFTWARE',
    ongoing: true,
    status: 'Studio pilot — four motion teams',
    line: 'Diffusion colour engine for motion teams',
    summary:
      'Chroma Drift treats a live frame the way a darkroom treats a print. It splits incoming video into five density curves, lets a colourist push, pull and wash them with one trackball, and previews the full-resolution result in under a millisecond.',
    approach:
      'Most grading tools ask you to build a node tree before you see anything. I wanted the opposite: open the lens, move the light, watch the frame answer. Five parallel film-response curves run on the GPU and export an ACES-compatible LUT for the rest of the pipeline.',
    stack: 'WebGPU · WGSL · Rust · TypeScript',
    role: 'Concept, shader architecture, tool design',
    output: '0.8 ms per 4K frame on a laptop GPU',
    plate: { kind: 'chroma', bg: '#06100e' }
  },
  {
    id: 'halide-bloom',
    index: '02',
    title: 'HALIDE BLOOM',
    year: '2026',
    discipline: 'SOFTWARE',
    ongoing: true,
    status: 'Open-source beta — v0.9',
    line: 'Real-time lens halation for live graphics',
    summary:
      'A compact bloom pipeline that models how real film halation spreads across a frame: warm highlight bleed, soft edge falloff and grain that moves with the image — at 120 fps in the browser.',
    approach:
      'Instead of one blur radius, Halide Bloom stacks four weighted mip levels and tints them like a light leak through the base of the film. Exposure is measured in the composite pass, so highlights roll off instead of clipping.',
    stack: 'Three.js · GLSL · TypeScript',
    role: 'Research, shader author, documentation',
    output: '120 fps at 1440p in a browser tab',
    plate: { kind: 'halide', bg: '#120b06' }
  },
  {
    id: 'lumen-field',
    index: '03',
    title: 'LUMEN FIELD',
    year: '2026',
    discipline: 'INSTALLATION',
    ongoing: true,
    status: 'Installed — Rotterdam, 2026',
    line: 'Twelve-screen phosphor light installation',
    summary:
      'Twelve stacked phosphor screens breathe in slow response to the room’s ambient sound. Commissioned for a quiet lobby; there is no interface, no screen text, and one switch behind the wall.',
    approach:
      'The piece is tuned to the noise floor of a building. Each screen listens through a contact microphone, follows the room’s low hum over a twenty-second window, and answers with a slow warm pulse. Visitors usually notice it only after they stop talking.',
    stack: 'ESP32 · Custom LED matrix · Fused glass',
    role: 'Commission, electronics, enclosure, tuning',
    output: 'Twelve 42-inch screens, one ambient loop',
    plate: { kind: 'lumen', bg: '#07110c' }
  },
  {
    id: 'understory',
    index: '04',
    title: 'UNDERSTORY',
    year: '2025',
    discipline: 'RESEARCH',
    ongoing: false,
    status: 'Study complete — notes available',
    line: 'Hand-held volumetric scan of a coastal pine forest',
    summary:
      'A field study that turns five hectares of coastal pine into a walkable point-cloud. Every tree is captured hand-held at dusk and kept as found — no smoothing, no invented foliage.',
    approach:
      'I wanted the scan to keep the weather in it. The capture rig is a single LiDAR puck and a laptop in a dry bag; the processing keeps the gaps and grain that hand-held scanning leaves behind, because that is what walking through the trees actually feels like.',
    stack: 'LiDAR · Gaussian splats · Rust',
    role: 'Field capture, processing pipeline, web viewer',
    output: '5.2 hectares, 61 capture walks',
    plate: { kind: 'understory', bg: '#06100c' }
  },
  {
    id: 'soft-error',
    index: '05',
    title: 'SOFT ERROR',
    year: '2025',
    discipline: 'MOTION',
    ongoing: false,
    status: 'Screened at three short-film festivals',
    line: 'Title sequence for a short film about memory',
    summary:
      'A forty-second title sequence built from analogue tape faults, hand-painted scanlines and real CRT phosphor decay — composited frame by frame, slowed until noise starts to look like remembering.',
    approach:
      'Every frame comes from a physical screen recorded at high shutter speed, then re-photographed through a projector. The type was set in Azeret Mono, scanned off a monochrome display, and left to bend with the tube.',
    stack: 'CRT capture · Custom GLSL · After Effects',
    role: 'Concept, capture, compositing',
    output: '40 seconds · 24 fps · 2K',
    plate: { kind: 'soft-error', bg: '#0c0a10' }
  },
  {
    id: 'kiln',
    index: '06',
    title: 'KILN',
    year: '2024',
    discipline: 'SOFTWARE',
    ongoing: false,
    status: 'Used in a Kyoto ceramics studio',
    line: 'Physical glaze simulation for stoneware',
    summary:
      'A small simulation of glaze melt on stoneware. Colour, viscosity, pooling and crackle all emerge from one firing curve, so a potter can try twelve glazes before touching clay.',
    approach:
      'The simulation treats glaze as a thin liquid with a temperature-dependent viscosity. Crackle is not drawn; it emerges from a cooling pass where the glass layer contracts faster than the body beneath it.',
    stack: 'WebGL · JavaScript · Python',
    role: 'Simulation, visualisation, studio testing',
    output: '12 glazes tested per firing curve',
    plate: { kind: 'kiln', bg: '#120c08' }
  },
  {
    id: 'night-signal',
    index: '07',
    title: 'NIGHT SIGNAL',
    year: '2025',
    discipline: 'PUBLICATION',
    ongoing: false,
    status: 'Issue 04 in progress',
    line: 'Twice-yearly journal on light and attention',
    summary:
      'A twice-yearly journal about light, screens and attention — printed in one fluorescent ink on uncoated stock, with a companion web edition that lets you dim the pages the way you would dim a room.',
    approach:
      'The print edition uses a single fluorescent spot colour over two greys; everything you see is made by dot gain and paper. The web edition mirrors that palette and keeps one slow control at the foot of each page: a dimmer, nothing else.',
    stack: 'Print · Editorial · Small web reader',
    role: 'Editor, designer, typographer',
    output: 'Issue 03 — 96 pages, run of 400',
    plate: { kind: 'night-signal', bg: '#080b14' }
  }
];

export const ONGOING_COUNT = PROJECTS.filter((p) => p.ongoing).length;

export const STUDIO = {
  eyebrow: 'STUDIO — INFORMATION',
  heading: 'Close to the screen, without shouting.',
  lede: 'Taro Vektor is an independent creative technologist and shader engineer working between Kyoto and Rotterdam.',
  body: [
    'I build real-time graphics, tools and quiet light installations — work that sits close to the screen but does not shout from it.',
    'For ten years my time has split between shipping software for motion and graphics teams and making physical light pieces that run unattended in public rooms. The through-line is phosphor: tubes, glow, and the tiny errors that make an image feel alive.'
  ],
  capabilities: [
    { title: 'REAL-TIME & SHADERS', text: 'WebGPU, WGSL, GLSL, Three.js and small custom engines.' },
    { title: 'TOOLS FOR IMAGE-MAKERS', text: 'Look development, colour pipelines, plug-ins and prototypes.' },
    { title: 'INSTALLATION', text: 'LED, CRT, sensors, enclosures and long-run reliability.' },
    { title: 'DIRECTION & WRITING', text: 'Technical art direction, documentation and editorial work.' }
  ],
  clients:
    'Recent collaborators — motion studios in Rotterdam, a ceramics studio in Kyoto, a short-film director in Lisbon.',
  availability: 'Open for commissions — Q1 2027. One project at a time.'
};

export const NOTES = [
  {
    id: 'note-004',
    date: '12 DEC 2026',
    title: 'On buying a CRT in 2026',
    excerpt:
      'The glass is the easy part. Getting a 1990s broadcast monitor serviced is the real work, and the technician is always two hours away.',
    body: [
      'The glass is the easy part. Getting a 1990s broadcast monitor serviced is the real work, and the technician is always two hours away. I now drive to Osaka once a season with a car boot full of tubes and a list of small faults.',
      'What I keep relearning: a screen that is slightly out of adjustment is more trustworthy than one that is perfect. The convergence error tells you where the beam has been.'
    ]
  },
  {
    id: 'note-003',
    date: '03 NOV 2026',
    title: 'A cover that scans on purpose',
    excerpt:
      'The new Night Signal cover is a single line of type scanned off a monochrome display, then printed in fluorescent orange over two greys.',
    body: [
      'The new Night Signal cover is a single line of type scanned off a monochrome display, then printed in fluorescent orange over two greys. At arm’s length it reads as a warm page; up close the scanlines come apart.',
      'The printer asked twice whether the banding was intentional. It is the only argument on the cover, so it has to be.'
    ]
  },
  {
    id: 'note-002',
    date: '19 SEP 2026',
    title: 'Two seconds of black',
    excerpt:
      'In Soft Error, the titles do not begin until two seconds of black have passed. That silence did more for the film than any transition.',
    body: [
      'In Soft Error, the titles do not begin until two seconds of black have passed. That silence did more for the film than any transition I tried.',
      'The same rule has been useful in client work: before adding a shader, ask whether the frame would be better if it simply held still for a moment.'
    ]
  }
];
