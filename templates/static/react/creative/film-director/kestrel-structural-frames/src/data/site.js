// Kestrel Structural · KESTREL · 72 — content model
// All photography is real, licence-free Pexels photography pinned with &fm=jpg
// (Pexels otherwise serves AVIF to Chromium, which can stall in headless paints).

export const pexels = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const FRAME_COUNT = 72;
export const TRACK_VH = 420;

// Chapter boundaries follow the brief: 01 0–24%, 02 25–52%, 03 53–78%, 04 79–100%.
export const CHAPTERS = [
  {
    id: 'site-steel',
    num: '01',
    short: 'Site & Steel',
    range: '0–19%',
    from: 0,
    to: 0.2,
    frame: 12,
    eyebrow: '01 / SITE & FOUNDATION',
    title: 'We engineer, lift and frame the structures that hold cities up.',
    body:
      'Groundworks first. Caissons, a level datum and a clearing sequence that gets the steel to site on time — on an empty urban lot with live streets on all four sides.',
    stats: [
      { k: 'Caissons', v: '38' },
      { k: 'Excavation', v: '6,400 m³' },
      { k: 'Datum', v: '±0 mm' }
    ]
  },
  {
    id: 'crane-core',
    num: '02',
    short: 'Crane & Core',
    range: '20–52%',
    from: 0.2,
    to: 0.525,
    frame: 32,
    eyebrow: '02 / RISING FRAME',
    title: 'From an empty lot to a 9-storey tower.',
    body:
      'A luffing-jib tower crane sets HEB 220 primary beams one floor at a time. Core pours run two storeys ahead of the steel; floor plates follow on a six-day cycle.',
    chips: ['640 t/day', 'HEB 220', 'C40/50']
  },
  {
    id: 'curtain-wall',
    num: '03',
    short: 'Curtain Wall',
    range: '53–78%',
    from: 0.525,
    to: 0.785,
    frame: 54,
    eyebrow: '03 / CORE & GLAZING',
    title: 'Millimetre tolerance. Forty-metre wind load.',
    body:
      'Unitized curtain-wall panels are lifted, docked and locked floor by floor once the frame has been surveyed. Each panel meets its neighbour to ±1.5 mm across the whole facade.',
    chips: ['±1.5 mm tolerance', '2.4 kN/m² wind load', '1,840 panels']
  },
  {
    id: 'illuminated-tower',
    num: '04',
    short: 'Illuminated Tower',
    range: '79–100%',
    from: 0.785,
    to: 1,
    frame: 72,
    eyebrow: '04 / BLUE-HOUR COMPLETION',
    title: 'Framed in 414 days. Lit for the next fifty years.',
    body:
      'The hoarding comes down, the tower lights come on, and the lot that stood empty is a nine-storey glass-and-timber workplace.',
    stats: [
      { k: 'Storeys', v: '9' },
      { k: 'GFA', v: '42,000 m²' },
      { k: 'Steel', v: '3,200 t' },
      { k: 'Programme', v: '414 days' }
    ],
    cta: true
  }
];

export const EDITORIAL_CELLS = [
  { label: 'DISCIPLINE', value: 'STEEL · CONCRETE · CIVIL' },
  { label: 'FLAGSHIP', value: 'MERIDIAN WHARF · 9 STOREYS' },
  { label: 'FRAME SYSTEM', value: 'HEB 220 · S355' },
  { label: 'LIFT LOG', value: '72 FRAMES · 640 T/DAY' }
];

export const TICKER_ITEMS = [
  'STEEL STRUCTURES',
  'CONCRETE',
  'CIVIL',
  'CURTAIN WALL',
  'DEEP CAISSONS',
  'TOWER CRANES',
  'POST-TENSIONED SLABS',
  'EARTHWORKS'
];

export const COMPARE = {
  steel: {
    id: 32239084,
    label: 'BARE FRAME',
    caption: 'HEB 220 primary steel lattice — 14 bays, S355',
    alt: 'Bare structural steel lattice frame against a deep blue sky',
    credit: 'Pexels #32239084'
  },
  glass: {
    id: 19336094,
    label: 'GLAZED FACADE',
    caption: 'Unitized curtain wall — 1,840 panels, ±1.5 mm',
    alt: 'Close-up of a completed glass curtain wall facade',
    credit: 'Pexels #19336094'
  },
  panels: 1840,
  telemetry: [
    { k: 'BARE FRAME', v: 'HEB 220 · 14 bays · S355' },
    { k: 'GLAZED FACADE', v: 'Unitized curtain wall · 1,840 panels' },
    { k: 'ENVELOPE LIMIT', v: '±1.5 mm joint · 2.4 kN/m² wind load' }
  ]
};

export const SYSTEMS = [
  {
    id: 'heb-220',
    index: '01',
    family: 'Steel',
    title: 'HEB 220 Primary Steel Frame',
    spec: 'S355 · 3,200 t',
    body:
      'Every primary beam is a hot-rolled HEB 220 section in S355 steel. Columns land on cast-in base plates set by total station, beams are bolted with M24 HSFG assemblies and the deck is surveyed before the next lift. A typical floor goes up in six days.',
    specs: [
      { k: 'Section', v: 'HEB 220' },
      { k: 'Grade', v: 'S355 JR' },
      { k: 'Steel mass', v: '3,200 t' },
      { k: 'Cycle', v: '6 days / floor' }
    ],
    photo: { id: 31197870, alt: 'Bare steel frame skeleton against a pale sky', credit: 'Pexels #31197870' },
    used: 'Meridian Wharf · Foundry Yard · Northbank Core'
  },
  {
    id: 'pt-slabs',
    index: '02',
    family: 'Concrete',
    title: 'Post-Tensioned Floor Slabs',
    spec: 'C40/50 · 180 mm',
    body:
      'C40/50 concrete with 180 mm post-tensioned slabs spans eight metres between beams without downstand edges. Tendons are stressed at 28 days; the slab reaches 52 MPa before the curtain wall starts.',
    specs: [
      { k: 'Mix', v: 'C40/50' },
      { k: 'Thickness', v: '180 mm' },
      { k: '28-day strength', v: '52 MPa' },
      { k: 'Span', v: '8.0 m' }
    ],
    photo: { id: 37733181, alt: 'Worker tying reinforcement on a concrete foundation', credit: 'Pexels #37733181' },
    used: 'Northbank Core · PT Slab Deck'
  },
  {
    id: 'curtain-wall',
    index: '03',
    family: 'Facades',
    title: 'Unitized Curtain Wall',
    spec: '±1.5 mm · 2.4 kN/m²',
    body:
      '1,840 unitized panels — Low-E triple glazing in a thermally broken aluminium frame — hang from adjustable brackets on the slab edge. The design wind load is 2.4 kN/m² and the inter-panel joint tolerance is ±1.5 mm.',
    specs: [
      { k: 'Panels', v: '1,840' },
      { k: 'Tolerance', v: '±1.5 mm' },
      { k: 'Wind load', v: '2.4 kN/m²' },
      { k: 'Glazing', v: 'Low-E triple' }
    ],
    photo: { id: 34376921, alt: 'Curved glass curtain wall on a modern tower', credit: 'Pexels #34376921' },
    used: 'Meridian Wharf · Halo Tower · Quay Light Veil'
  },
  {
    id: 'caissons',
    index: '04',
    family: 'Concrete',
    title: 'Deep Caisson Foundations',
    spec: '38 caissons · 24 m',
    body:
      '38 bored caissons, 1.2 m in diameter and up to 24 m deep, carry the core and the heavy bay. Pours are logged continuously and the pile cap is monitored for settlement from the first load.',
    specs: [
      { k: 'Caissons', v: '38' },
      { k: 'Depth', v: '24 m' },
      { k: 'Diameter', v: '1.2 m' },
      { k: 'Settlement', v: '0 mm' }
    ],
    photo: { id: 19408681, alt: 'Workers placing reinforcement in a deep foundation', credit: 'Pexels #19408681' },
    used: 'Meridian Wharf · Caisson Field 09'
  },
  {
    id: 'tower-crane',
    index: '05',
    family: 'Steel',
    title: 'Tower Crane & Heavy Lift',
    spec: '64 m jib · 12 t max',
    body:
      'A 64 m luffing-jib tower crane runs the steel programme at 640 tonnes a day. Every lift over two tonnes is planned against a chart, and picks are sequenced so crane time is never spent waiting on the deck crew.',
    specs: [
      { k: 'Jib', v: '64 m luffing' },
      { k: 'Max pick', v: '12 t' },
      { k: 'Daily tonnage', v: '640 t/day' },
      { k: 'Tower height', v: '78 m' }
    ],
    photo: { id: 5504388, alt: 'Yellow tower cranes on a construction site', credit: 'Pexels #5504388' },
    used: 'Meridian Wharf · Crane 04 Lift Study'
  },
  {
    id: 'bridge-deck',
    index: '06',
    family: 'Civil',
    title: 'Long-Span Bridge Deck',
    spec: '58 m span · 4 girders',
    body:
      'Four steel plate girders, 58 m each, were assembled on the bank and launched over the Calder in a single weekend closure. Deck units then went down to a 1 mm tolerance on the bearing line.',
    specs: [
      { k: 'Span', v: '58 m' },
      { k: 'Girders', v: '4' },
      { k: 'Steel', v: '3,800 t' },
      { k: 'Tolerance', v: '1 mm' }
    ],
    photo: { id: 38933029, alt: 'Bridge under construction at sunrise', credit: 'Pexels #38933029' },
    used: 'Calder River Crossing'
  },
  {
    id: 'earthworks',
    index: '07',
    family: 'Civil',
    title: 'Site Earthworks & Excavation',
    spec: '6,400 m³ cut',
    body:
      '6,400 m³ of made ground and clay were cut and carted off in 38 loads a day, with a 1.8 m engineered fill brought back to datum. Movement joints and a monitoring array ring the site perimeter.',
    specs: [
      { k: 'Cut', v: '6,400 m³' },
      { k: 'Fill', v: '1.8 m' },
      { k: 'Haulage', v: '38 loads/day' },
      { k: 'Monitoring', v: '14 pins' }
    ],
    photo: { id: 37393680, alt: 'Excavator at a construction site under a blue sky', credit: 'Pexels #37393680' },
    used: 'Basin Street Earthworks · Meridian Wharf'
  }
];

export const PROJECT_FAMILIES = ['All', 'Steel', 'Concrete', 'Civil', 'Facades'];

export const PROJECTS = [
  {
    id: 'k1-meridian',
    code: 'K1',
    title: 'Meridian Wharf Tower',
    family: 'Steel',
    location: 'London, UK',
    year: '2026',
    photo: { id: 10143241, alt: 'Tower cranes silhouetted against a twilight sky' },
    blurb:
      '9-storey mixed-use tower. HEB 220 primary frame on a 640 t/day erection cycle; the blue-hour completion shot was lit over three evenings.',
    stats: [
      { k: 'Height', v: '9 storeys' },
      { k: 'Steel', v: '3,200 t' },
      { k: 'Programme', v: '414 days' }
    ],
    tags: ['Tower', 'HEB 220', 'Tower crane']
  },
  {
    id: 'k2-foundry',
    code: 'K2',
    title: 'Foundry Yard Long-Span Roof',
    family: 'Steel',
    location: 'Sheffield, UK',
    year: '2025',
    photo: { id: 39485114, alt: 'Construction worker on a high steel framework' },
    blurb:
      'A 58 m clear-span portal frame over a retained brick foundry hall. All trusses were assembled at ground level and lifted in six picks.',
    stats: [
      { k: 'Span', v: '58 m' },
      { k: 'Trusses', v: '6' },
      { k: 'Steel', v: '420 t' }
    ],
    tags: ['Long span', 'Portal frame', 'Refurbishment']
  },
  {
    id: 'k3-crane04',
    code: 'K3',
    title: 'Crane 04 Lift Study',
    family: 'Steel',
    location: 'Rotterdam, NL',
    year: '2024',
    photo: { id: 8272123, alt: 'Tower crane beside a high-rise under construction' },
    blurb:
      'A 64 m luffing-jib crane planned around a tight inner-city plot. The lift study cut the steel programme from 96 to 72 working days.',
    stats: [
      { k: 'Jib', v: '64 m' },
      { k: 'Max pick', v: '12 t' },
      { k: 'Days saved', v: '24' }
    ],
    tags: ['Heavy lift', 'Logistics', 'Luffing jib']
  },
  {
    id: 'c1-northbank',
    code: 'C1',
    title: 'Northbank Core & Slabs',
    family: 'Concrete',
    location: 'Manchester, UK',
    year: '2026',
    photo: { id: 29152268, alt: 'Concrete columns and formwork on an industrial site' },
    blurb:
      'C40/50 core walls poured ahead of the steel frame in 18 continuous jumps. Floor slabs are 180 mm post-tensioned decks.',
    stats: [
      { k: 'Concrete', v: '9,800 m³' },
      { k: 'Slab', v: '180 mm PT' },
      { k: 'Pours', v: '18' }
    ],
    tags: ['Core', 'C40/50', 'PT slab']
  },
  {
    id: 'c2-caisson09',
    code: 'C2',
    title: 'Caisson Field 09',
    family: 'Concrete',
    location: 'Glasgow, UK',
    year: '2025',
    photo: { id: 36797579, alt: 'Reinforcement and formwork across a concrete foundation' },
    blurb:
      '38 bored caissons to 24 m through made ground and dense gravel, capped with a 1.8 m transfer slab under the east bay.',
    stats: [
      { k: 'Caissons', v: '38' },
      { k: 'Depth', v: '24 m' },
      { k: 'Settlement', v: '0 mm' }
    ],
    tags: ['Piling', 'Caisson', 'Transfer slab']
  },
  {
    id: 'c3-ptdeck',
    code: 'C3',
    title: 'PT Slab Deck',
    family: 'Concrete',
    location: 'Birmingham, UK',
    year: '2024',
    photo: { id: 37733176, alt: 'Worker placing reinforcement on a slab' },
    blurb:
      'A 12,000 m² post-tensioned deck on eight-metre spans, stressed at 28 days to 52 MPa before the facade trades moved in.',
    stats: [
      { k: 'Deck', v: '12,000 m²' },
      { k: 'Strength', v: '52 MPa' },
      { k: 'Span', v: '8.0 m' }
    ],
    tags: ['Post-tensioned', 'Slab', 'C40/50']
  },
  {
    id: 'v1-calder',
    code: 'V1',
    title: 'Calder River Crossing',
    family: 'Civil',
    location: 'Leeds, UK',
    year: '2025',
    photo: { id: 39855722, alt: 'Bridge deck being lifted into position over supports' },
    blurb:
      'Four plate girders launched over a live river in one weekend closure, carrying a 58 m single-span deck on new bank seats.',
    stats: [
      { k: 'Span', v: '58 m' },
      { k: 'Girders', v: '4' },
      { k: 'Closure', v: '54 h' }
    ],
    tags: ['Bridge', 'Launch', 'Plate girder']
  },
  {
    id: 'v2-eastline',
    code: 'V2',
    title: 'Eastline Underpass',
    family: 'Civil',
    location: 'Croydon, UK',
    year: '2024',
    photo: { id: 31241244, alt: 'Concrete underpass with repeating structural bays' },
    blurb:
      'A 42 m cut-and-cover underpass threaded beneath a live rail corridor, built in fourteen 3 m wall pours with a jet-grout collar.',
    stats: [
      { k: 'Length', v: '42 m' },
      { k: 'Wall pours', v: '14' },
      { k: 'Rail closures', v: '3' }
    ],
    tags: ['Underpass', 'Cut and cover', 'Rail']
  },
  {
    id: 'v3-basin',
    code: 'V3',
    title: 'Basin Street Earthworks',
    family: 'Civil',
    location: 'Bristol, UK',
    year: '2025',
    photo: { id: 36657008, alt: 'Excavator working an earth mound on a construction site' },
    blurb:
      '6,400 m³ of cut, 1.8 m of engineered fill and a 14-pin movement array wrapped round a tight harbour-side plot.',
    stats: [
      { k: 'Cut', v: '6,400 m³' },
      { k: 'Fill', v: '1.8 m' },
      { k: 'Monitoring', v: '14 pins' }
    ],
    tags: ['Earthworks', 'Excavation', 'Footprint']
  },
  {
    id: 'f1-quayveil',
    code: 'F1',
    title: 'Quay Light Veil',
    family: 'Facades',
    location: 'Rotterdam, NL',
    year: '2026',
    photo: { id: 18319367, alt: 'Corrugated glass facade of a modern tower' },
    blurb:
      'A corrugated glass veil hung 600 mm in front of the insulated back wall, screening plant levels and catching the evening light.',
    stats: [
      { k: 'Veil', v: '1,200 m²' },
      { k: 'Offset', v: '600 mm' },
      { k: 'Panels', v: '620' }
    ],
    tags: ['Glass veil', 'Screen', 'Curtain wall']
  },
  {
    id: 'f2-halo',
    code: 'F2',
    title: 'Halo Tower Glazing',
    family: 'Facades',
    location: 'Milan, IT',
    year: '2025',
    photo: { id: 37320179, alt: 'Modern glass skyscraper against a blue sky' },
    blurb:
      '1,120 unitized panels on a curved corner with a 2.4 kN/m² wind load. Every corner unit was trial-assembled before shipping.',
    stats: [
      { k: 'Panels', v: '1,120' },
      { k: 'Wind load', v: '2.4 kN/m²' },
      { k: 'Tolerance', v: '±1.5 mm' }
    ],
    tags: ['Unitized', 'Curved', 'Low-E']
  },
  {
    id: 'f3-meridian',
    code: 'F3',
    title: 'Meridian Facade Handover',
    family: 'Facades',
    location: 'London, UK',
    year: '2026',
    photo: { id: 34362346, alt: 'Curved glass facade of a high-rise tower' },
    blurb:
      'The 1,840-panel envelope on Meridian Wharf, handed over on the same day the hoarding came down. The frame was surveyed at 71% complete.',
    stats: [
      { k: 'Panels', v: '1,840' },
      { k: 'Survey', v: '71%' },
      { k: 'Handover', v: 'Day 414' }
    ],
    tags: ['Handover', 'Curtain wall', 'Blue hour']
  }
];

export const PEXELS_CREDITS = [
  { id: 29224565, use: 'Hero crane hook cutout (rembg isnet-general-use)', title: 'Yellow industrial crane hook in a factory setting' },
  { id: 32239084, use: 'Compare — bare steel frame', title: 'Industrial steel framework under blue sky' },
  { id: 19336094, use: 'Compare — glazed facade', title: 'Close-up of a modern skyscraper facade' },
  { id: 31197870, use: 'Ledger 01 — HEB 220 frame', title: 'Structural steel frame against clear sky' },
  { id: 37733181, use: 'Ledger 02 — PT slabs', title: 'Worker on reinforced concrete foundation' },
  { id: 34376921, use: 'Ledger 03 — unitized curtain wall', title: 'Modern glass facade of Milan skyscraper' },
  { id: 19408681, use: 'Ledger 04 — deep caissons', title: 'Men building a foundation' },
  { id: 5504388, use: 'Ledger 05 — tower crane', title: 'Yellow tower cranes' },
  { id: 38933029, use: 'Ledger 06 — bridge deck', title: 'Large bridge construction at sunrise' },
  { id: 37393680, use: 'Ledger 07 — earthworks', title: 'Excavator at construction site under blue sky' },
  { id: 10143241, use: 'Project K1', title: 'Tower cranes under night sky' },
  { id: 39485114, use: 'Project K2', title: 'Construction worker on high steel framework' },
  { id: 8272123, use: 'Project K3', title: 'Construction site with hydraulic crane on top' },
  { id: 29152268, use: 'Project C1', title: 'Industrial construction site with concrete columns' },
  { id: 36797579, use: 'Project C2', title: 'Construction site with covered foundations and rebar' },
  { id: 37733176, use: 'Project C3', title: 'Construction worker balancing on rebar grid foundation' },
  { id: 39855722, use: 'Project V1', title: 'Massive bridge under construction with cranes' },
  { id: 31241244, use: 'Project V2', title: 'Dramatic underpass view of modern concrete bridges' },
  { id: 36657008, use: 'Project V3', title: 'Excavator at construction site with earth mound' },
  { id: 18319367, use: 'Project F1', title: 'Corrugated glass facade of a modern skyscraper' },
  { id: 37320179, use: 'Project F2', title: 'Modern glass skyscraper against blue sky' },
  { id: 34362346, use: 'Project F3', title: 'Modern skyscraper architecture in Milan' }
];
