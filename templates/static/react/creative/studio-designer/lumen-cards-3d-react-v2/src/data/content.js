// Lumen Atelier — content model (v2 collector profile): five collectible
// editions with pricing, run status and framing options, four art-directed
// look presets, the seven live FX switches, the three formations, and the
// studio's provenance, archive and reservation copy.

export const EDITIONS = [
  {
    id: 'meridian',
    serial: 'LA-01',
    name: 'Meridian Nocturne',
    tagline: 'A moon held over quiet water',
    material: 'Champagne brass trim · obsidian stock',
    edition: 'No. 007 / 240',
    editionOf: 240,
    story:
      'Drawn from a survey of harbour meridians at first light. The disc sits low, the arcs sweep east, and the foil only wakes when the card turns toward the key light.',
    specs: ['Brushed brass edge, 1.6 mm', 'Cold-foil moon, double pass', 'Matte obsidian core'],
    foil: 'Concentric arcs',
    trim: '#D6B47B',
    trimLight: '#F0D6A4',
    accent: '#E7C690',
    ink: '#0F141C',
    foilA: [1.0, 0.84, 0.58],
    foilB: [0.55, 0.78, 1.0],
    seed: 0.13,
    price: 180,
    remaining: 14,
    status: 'open',
    run: 'No. 001 to 240',
    substrate: 'Champagne brass edge, obsidian slate core',
  },
  {
    id: 'halo',
    serial: 'LA-02',
    name: 'Brutalist Halo',
    tagline: 'Concrete steps up to an open sky',
    material: 'Brushed titanium trim · slate stone core',
    edition: 'No. 041 / 180',
    editionOf: 180,
    story:
      'Five monoliths stacked against a circular cut. The dotted halo is struck in titanium foil so it breaks into pinpoints as the card tilts.',
    specs: ['Titanium edge, 1.4 mm', 'Dotted foil halo', 'Stone-matte core'],
    foil: 'Dotted halo ring',
    trim: '#D7DEE6',
    trimLight: '#F3F7FB',
    accent: '#C3CEDB',
    ink: '#12161C',
    foilA: [0.82, 0.9, 1.0],
    foilB: [0.62, 0.72, 0.95],
    seed: 0.37,
    price: 220,
    remaining: 0,
    status: 'waitlist',
    run: 'No. 001 to 180',
    substrate: 'Brushed titanium edge, slate stone core',
  },
  {
    id: 'tidal',
    serial: 'LA-03',
    name: 'Tidal Archive',
    tagline: 'Thirty-two contours, one tide',
    material: 'Pale brass trim · deep teal core',
    edition: 'No. 112 / 240',
    editionOf: 240,
    story:
      'Every line is a recorded water level from a fictional estuary. Foil follows the crests, so the surface shimmers along the same rhythm the tide keeps.',
    specs: ['Pale brass edge, 1.5 mm', 'Crest-line foil, 11 passes', 'Teal enamel core'],
    foil: 'Crest contours',
    trim: '#E0C48C',
    trimLight: '#F6E3B8',
    accent: '#9FD9CF',
    ink: '#09161A',
    foilA: [0.95, 0.86, 0.62],
    foilB: [0.3, 0.86, 0.84],
    seed: 0.59,
    price: 190,
    remaining: 38,
    status: 'open',
    run: 'No. 001 to 240',
    substrate: 'Pale brass edge, deep teal enamel core',
  },
  {
    id: 'solar',
    serial: 'LA-04',
    name: 'Solar Lattice',
    tagline: 'A rose window built for noon',
    material: 'Rose copper trim · aubergine core',
    edition: 'No. 019 / 120',
    editionOf: 120,
    story:
      'Twenty-four spokes radiate from a copper hub, scaled like the tracery of a small chapel window. The spokes carry a warm foil that flares gold before it cools.',
    specs: ['Rose copper edge, 1.6 mm', 'Spoke foil, radial press', 'Aubergine soft-touch core'],
    foil: 'Radial spokes & rings',
    trim: '#C8927A',
    trimLight: '#EBC0A8',
    accent: '#FFB066',
    ink: '#150D11',
    foilA: [1.0, 0.72, 0.45],
    foilB: [1.0, 0.5, 0.72],
    seed: 0.71,
    price: 260,
    remaining: 2,
    status: 'final',
    run: 'No. 001 to 120',
    substrate: 'Rose copper edge, aubergine soft-touch core',
  },
  {
    id: 'aurora',
    serial: 'LA-05',
    name: 'Aurora Index',
    tagline: 'Four ribbons, measured in light',
    material: 'Iridescent steel trim · indigo core',
    edition: 'No. 063 / 200',
    editionOf: 200,
    story:
      'Vertical ribbons drift across an indigo field, each one indexed by a fine tick at the foot. The foil shifts from emerald to violet across a single tilt.',
    specs: ['Iridescent steel edge, 1.4 mm', 'Ribbon-core foil, 3 layers', 'Indigo linen core'],
    foil: 'Aurora ribbon cores',
    trim: '#BCC9D9',
    trimLight: '#E6EEF8',
    accent: '#7FE3C8',
    ink: '#0A1022',
    foilA: [0.42, 0.95, 0.78],
    foilB: [0.62, 0.48, 1.0],
    seed: 0.87,
    price: 160,
    remaining: 21,
    status: 'open',
    run: 'No. 001 to 200',
    substrate: 'Iridescent steel edge, indigo linen core',
  },
];

// Four art-directed looks. Each one drives the HDRI studio palette, the
// practical key / rim / fill lights, fog, shafts, dust, bloom and the grade.
export const LOOKS = [
  {
    id: 'gallery',
    name: 'Obsidian Gallery',
    blurb: 'Slate air, champagne key, icy rim',
    ui: 'dark',
    bg: '#14171D',
    fog: '#14171D',
    fogDensity: 0.032,
    floorTint: '#333B48',
    reflectorTint: '#7C8590',
    key: { color: '#FFE4BD', intensity: 3.2 },
    rim: { color: '#A8D8FF', intensity: 2.6 },
    fill: { color: '#93A7C2', intensity: 0.5 },
    shaftA: '#FFD8A2',
    shaftB: '#8ED0FF',
    shaftC: '#E6C692',
    shaftIntensity: 0.3,
    dust: '#FFE8C6',
    dustIntensity: 0.95,
    bloom: { strength: 0.32, radius: 0.5, threshold: 0.9 },
    grade: {
      exposure: 1.07,
      lift: [0.0, 0.004, 0.012],
      gamma: [1.0, 1.0, 1.01],
      gain: [1.02, 0.99, 0.95],
      sat: 1.04,
      contrast: 1.03,
      vignette: 0.44,
      grain: 0.028,
    },
    env: {
      key: [1.0, 0.85, 0.64, 22],
      rim: [0.45, 0.72, 1.0, 9],
      accent: [1.0, 0.82, 0.55, 6.5],
      fill: [0.35, 0.45, 0.62, 3.2],
      bounce: [0.05, 0.065, 0.09],
      dome: [0.012, 0.015, 0.022],
    },
  },
  {
    id: 'golden',
    name: 'Golden Hour',
    blurb: 'Amber low key, peach haze, sunlit dust',
    ui: 'dark',
    bg: '#221510',
    fog: '#2A1A12',
    fogDensity: 0.04,
    floorTint: '#43302A',
    reflectorTint: '#8F7C6C',
    key: { color: '#FFB264', intensity: 3.3 },
    rim: { color: '#FF8A5C', intensity: 2.4 },
    fill: { color: '#FFC68F', intensity: 0.55 },
    shaftA: '#FFB066',
    shaftB: '#FF7E5A',
    shaftC: '#FFD49A',
    shaftIntensity: 0.3,
    dust: '#FFD9A0',
    dustIntensity: 1.15,
    bloom: { strength: 0.34, radius: 0.54, threshold: 0.88 },
    grade: {
      exposure: 1.04,
      lift: [0.014, 0.006, 0.0],
      gamma: [1.02, 1.0, 0.95],
      gain: [1.08, 0.96, 0.83],
      sat: 1.09,
      contrast: 1.04,
      vignette: 0.5,
      grain: 0.034,
    },
    env: {
      key: [1.0, 0.66, 0.34, 24],
      rim: [1.0, 0.42, 0.25, 9],
      accent: [1.0, 0.78, 0.45, 7],
      fill: [0.6, 0.35, 0.2, 2.6],
      bounce: [0.085, 0.045, 0.025],
      dome: [0.03, 0.018, 0.01],
    },
  },
  {
    id: 'nordic',
    name: 'Nordic Mist',
    blurb: 'Blue-grey fog, alabaster softboxes',
    ui: 'light',
    bg: '#8B9AA8',
    fog: '#94A3B0',
    fogDensity: 0.046,
    floorTint: '#C3CED8',
    reflectorTint: '#B4BFC9',
    key: { color: '#FFF7E8', intensity: 2.5 },
    rim: { color: '#CFE4F2', intensity: 1.9 },
    fill: { color: '#DFE9F2', intensity: 0.6 },
    shaftA: '#F3F7FB',
    shaftB: '#CFE2F0',
    shaftC: '#E8EEF4',
    shaftIntensity: 0.24,
    dust: '#FFFFFF',
    dustIntensity: 1.0,
    bloom: { strength: 0.24, radius: 0.5, threshold: 0.92 },
    grade: {
      exposure: 0.98,
      lift: [0.014, 0.018, 0.022],
      gamma: [1.0, 1.0, 1.0],
      gain: [0.99, 1.0, 1.03],
      sat: 0.82,
      contrast: 0.97,
      vignette: 0.3,
      grain: 0.022,
    },
    env: {
      key: [1.0, 0.97, 0.92, 18],
      rim: [0.72, 0.85, 0.96, 8],
      accent: [0.95, 0.98, 1.0, 5],
      fill: [0.6, 0.68, 0.76, 3.6],
      bounce: [0.22, 0.25, 0.28],
      dome: [0.16, 0.19, 0.22],
    },
  },
  {
    id: 'cyber',
    name: 'Cyber Noir',
    blurb: 'Indigo shadow, magenta and cyan shafts',
    ui: 'dark',
    bg: '#060918',
    fog: '#070B1C',
    fogDensity: 0.04,
    floorTint: '#1E2442',
    reflectorTint: '#7276A4',
    key: { color: '#6FE3FF', intensity: 2.3 },
    rim: { color: '#FF3FC4', intensity: 3.3 },
    fill: { color: '#5566FF', intensity: 0.55 },
    shaftA: '#FF42C6',
    shaftB: '#4FE6FF',
    shaftC: '#7A6BFF',
    shaftIntensity: 0.34,
    dust: '#C9E8FF',
    dustIntensity: 1.05,
    bloom: { strength: 0.42, radius: 0.56, threshold: 0.8 },
    grade: {
      exposure: 1.06,
      lift: [0.0, 0.008, 0.022],
      gamma: [0.98, 1.0, 1.03],
      gain: [1.0, 0.95, 1.08],
      sat: 1.13,
      contrast: 1.1,
      vignette: 0.52,
      grain: 0.03,
    },
    env: {
      key: [0.45, 0.85, 1.0, 18],
      rim: [1.0, 0.25, 0.8, 12],
      accent: [0.35, 0.8, 1.0, 8],
      fill: [0.4, 0.3, 0.95, 3],
      bounce: [0.03, 0.02, 0.08],
      dome: [0.008, 0.01, 0.03],
    },
  },
];

export const FX_ITEMS = [
  { key: 'pbr', label: 'PBR Foil', detail: 'Clearcoat, iridescence, holo film' },
  { key: 'shadows', label: 'Soft Shadows', detail: '2048 PCF cast + contact plates' },
  { key: 'hdri', label: 'HDRI Lighting', detail: 'Procedural studio softbox dome' },
  { key: 'reflection', label: 'Planar Reflection', detail: 'Mirror table under slate' },
  { key: 'fog', label: 'Volumetric Fog', detail: 'Exponential haze + light shafts' },
  { key: 'particles', label: 'Particles', detail: '380 dust motes + flip burst' },
  { key: 'grading', label: 'Colour Grading', detail: 'ACES, bloom glints, vignette, grain' },
];

export const FORMATIONS = [
  { id: 'fan', label: 'Fan' },
  { id: 'stack', label: 'Stack' },
  { id: 'focus', label: 'Focus' },
];

export const DEFAULT_FX = {
  pbr: true,
  shadows: true,
  hdri: true,
  reflection: true,
  fog: true,
  particles: true,
  grading: true,
};

export const LOOK_MAP = Object.fromEntries(LOOKS.map((l) => [l.id, l]));

// ----------------------------------------------------------------------------
// Collector profile data (v2)
// ----------------------------------------------------------------------------

export const EDITION_TYPES = [
  {
    id: 'card',
    name: 'Unframed foil card',
    short: 'Unframed',
    add: 0,
    blurb: 'Archival sleeve and rigid mailer',
    includes: ['4-mil archival sleeve', 'Rigid acid-free mailer', 'Numbered certificate in glassine'],
  },
  {
    id: 'frame',
    name: 'Archival museum frame',
    short: 'Museum frame',
    add: 140,
    blurb: 'White oak, UV acrylic, 6 cm mount',
    includes: [
      'Solid white-oak frame, 22 × 30 cm',
      'UV-filtering acrylic glazing',
      'Acid-free mount and backing board',
      'Hanging wire and felt bumpers',
    ],
  },
  {
    id: 'slipcase',
    name: 'Collector slipcase set',
    short: 'Slipcase set',
    add: 95,
    blurb: 'Clamshell slipcase, gloves, signed certificate',
    includes: ['Foil-stamped clamshell slipcase', 'Cotton handling gloves', 'Signed and numbered certificate', 'Felt-lined interior'],
  },
];

export const FINISHES = [
  { id: 'holo', name: 'Standard holo', add: 0, blurb: 'Cold-foil film, the house finish', swatch: 'holo' },
  { id: 'brass', name: 'Brushed brass', add: 35, blurb: 'Hand-brushed brass leaf over the foil plate', swatch: 'brass' },
  { id: 'obsidian', name: 'Obsidian matte', add: 25, blurb: 'Soft-touch matte laminate, foil on the motif only', swatch: 'obsidian' },
];

export const STATUS_LABEL = {
  open: 'Taking orders',
  final: 'Final copies',
  waitlist: 'Waitlist',
};

export const STATUS_NOTE = {
  open: (ed) => `${ed.remaining} of ${ed.editionOf} still available`,
  final: (ed) => `Only ${ed.remaining} left of ${ed.editionOf}`,
  waitlist: (ed) => `The run of ${ed.editionOf} is closed. Reservations join the numbered waitlist.`,
};

export const VAULT_STATES = [
  { id: 'owned', label: 'Owned' },
  { id: 'wanted', label: 'Wanted' },
  { id: 'onhold', label: 'On hold' },
];

export const STUDIO = {
  name: 'Lumen Atelier',
  founder: 'Mara Sequeira',
  email: 'concierge@lumenatelier.example',
  address: ['Studio 4, 18 Rua do Farol', 'Lisbon 1200-109, Portugal'],
  founded: 2023,
  hours: [
    ['Tuesday to Friday', '11:00 to 18:00'],
    ['Saturday', '11:00 to 16:00'],
    ['Sunday and Monday', 'Closed'],
  ],
  viewing: 'Viewings run by appointment. Write to the studio at least two days ahead, and say which edition you would like to see.',
  bio: [
    'Mara Sequeira trained as a lithographer in Porto and spent nine years printing exhibition posters for museums and record labels. In 2023 she opened Lumen Atelier in a former sail loft above the Lisbon docks, with one press, a guillotine and a rule she still keeps: print a small run, number every card, and retire the plate when the run closes.',
    'The studio is three people. Mara draws the editions and runs the press. Tomás Cunha handles framing and dispatch, and a rotating apprentice takes care of foiling, gluing and the Saturday viewings.',
  ],
};

export const CRAFT_SPECS = [
  ['Face stock', '350 gsm cotton laminate, matte or soft-touch'],
  ['Core', '0.6 mm anodised aluminium, chamfered by hand'],
  ['Foil', 'Cold-foil transfer and iridescent thin-film laminate, up to 11 passes'],
  ['Backplate', 'Engraved 0.4 mm metal, brushed along the grain'],
  ['Master artwork', 'Drawn in-house at four times scale, 768 × 1080 px albedo'],
  ['Certificate', 'Numbered, foil-stamped and signed by the studio'],
];

export const NUMBERING = [
  'Every card is numbered on its backplate as it leaves the press. No. 007 / 240 means the seventh card of a run capped at 240.',
  'Numbers are issued in order as reservations are confirmed. A particular number cannot be held in advance.',
  'When a run closes the plate is retired and never reprinted. The studio records the closing date in the archive below.',
];

export const CARE_GUIDE = [
  'Keep frames out of direct sun. UV acrylic slows fading but does not stop it.',
  'Hang on a dry interior wall, away from radiators, stoves and kitchen steam.',
  'Dust the glazing with a dry microfibre cloth. Do not use sprays or solvents.',
  'Hold unframed cards by the edges, or wear the cotton gloves from the slipcase set.',
  'Store unframed cards flat in their sleeve at 40 to 55 percent relative humidity.',
  'The glazing is acrylic, not glass. Wipe it with gentle pressure so it does not scratch.',
];

export const SHIPPING = [
  {
    title: 'Dispatch',
    body: 'Unframed cards leave the studio within 5 working days. Frames and slipcases are made to order and add 5 working days.',
  },
  {
    title: 'Delivery',
    body: 'Insured courier with tracking. Portugal and Spain 2 to 4 days, rest of Europe 4 to 7 days, rest of the world 7 to 14 days.',
  },
  {
    title: 'Returns',
    body: '14 days from delivery, unused and in the original packaging. Refunds go back to the original payment method within 10 working days of inspection. Return postage is the buyer\u2019s.',
  },
  {
    title: 'Damage in transit',
    body: 'If the parcel arrives damaged, photograph the box before opening it and email the studio the same day. Damaged editions are replaced or refunded at no charge.',
  },
];

export const TIMELINE = [
  ['2023', 'Studio founded. Mara Sequeira starts a small press for foil editions on aluminium.'],
  ['2024', 'Season One: three litho-inspired series, now retired.'],
  ['2025', 'Cold-foil press installed. The numbering system and foil-stamped certificate come into use.'],
  ['2026', 'Lumen Editions LA-01 to LA-05, the first full series on brushed metal cores.'],
];

export const EXHIBITIONS = [
  ['2026', 'Seven Effects', 'Lisbon Print Week, booth 14', 'Lisbon'],
  ['2025', 'Small Editions', 'Galeria Norte', 'Porto'],
  ['2025', 'Paper and Light', 'Madrid Print Biennial', 'Madrid'],
  ['2024', 'First Impressions', 'Lumen Atelier open house', 'Lisbon'],
];

export const PRESS = [
  {
    quote: 'Sequeira\u2019s cards read like small windows rather than merchandise.',
    source: 'Folio Journal',
    date: 'April 2026',
  },
  {
    quote: 'The most careful foil work we saw at Lisbon Print Week.',
    source: 'Editions Quarterly',
    date: 'June 2026',
  },
];

// ----------------------------------------------------------------------------
// Helpers shared by the configurator, vault and reservation form
// ----------------------------------------------------------------------------

export const editionById = (id) => EDITIONS.find((e) => e.id === id) || EDITIONS[0];

export const typeById = (id) => EDITION_TYPES.find((t) => t.id === id) || EDITION_TYPES[0];
export const finishById = (id) => FINISHES.find((f) => f.id === id) || FINISHES[0];

export function priceOf(editionId, typeId, finishId) {
  const ed = editionById(editionId);
  return ed.price + typeById(typeId).add + finishById(finishId).add;
}

export const money = (n) => `$${Number(n).toLocaleString('en-US')}`;

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export const editionTitle = (ed) => `${ed.serial} ${ed.name}`;
