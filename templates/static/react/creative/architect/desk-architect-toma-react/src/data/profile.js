// Kagawa Atelier — every word of copy, every work, every sheet in one place.
// 100% original fictional practice: Toma Kagawa, residential & civic architect, Kyoto / Osaka.

export const PERSON = {
  name: 'Toma Kagawa',
  short: 'Toma',
  role: 'Architect · Residential & Civic',
  studio: 'Kagawa Atelier',
  email: 'desk@tomakagawa.example',
  receiptPrefix: 'TK-26',
  ref: 'TK-26-165',
  base: 'Kyoto / Osaka',
  tagline: 'Light buildings, drawn slowly, built to be repaired.',
  intro:
    'Residential and civic architect working between Kyoto and Osaka. I draw small, build in timber where it makes sense, and stay on site until the last joint is closed.',
};

export const NAV = [
  { key: 'model', label: 'Models' },
  { key: 'blueprint', label: 'Blueprints' },
  { key: 'practice', label: 'Practice' },
  { key: 'contact', label: 'Contact' },
];

/* ------------------------------------------------------------------ works */
// order matches the six massing models built in scene.js (massing index 0..5)

export const WORKS = [
  {
    id: 'kamo-library',
    title: 'Kamo Timber Library',
    place: 'Kamo, Kyoto',
    year: 2021,
    area: 2480,
    kind: 'Civic · Public library',
    storeys: '2',
    site: '3,200 m²',
    structure: 'Hinoki post-and-beam frame, CLT roof decks on a stone plinth',
    status: 'Completed 2021',
    summary:
      'Two long reading halls sit either side of a planted courtyard, each under its own pitched timber roof. The archive tucks under the north hall so the ground floor stays open to the neighbourhood.',
    detail:
      'The roof was set out with the joinery workshop before the plans were frozen: every beam size in the sections is a size the mill in Nara could actually cut. Fourteen bays run east to west, and the courtyard slots between bays four and five so light reaches the lowest shelf.',
    specs: [
      ['Gross floor area', '2,480 m²'],
      ['Footprint', '1,310 m²'],
      ['Structural bay', '4.2 m × 6.0 m'],
      ['Roof', 'Pitched hinoki trusses, zinc standing seam'],
      ['Envelope', 'Sugi cladding, lime plaster, low-iron glazing'],
      ['Energy', 'Net-zero ready; 62 kWp rooftop array'],
    ],
    deliverables: ['Concept & schematic design', 'Planning approval set', 'Joinery details at 1:5', 'Tender & construction documents', 'Site supervision to hand-over'],
    accent: '#D4A84B',
  },
  {
    id: 'sora-courtyard',
    title: 'Sora Courtyard House',
    place: 'Suita, Osaka',
    year: 2023,
    area: 310,
    kind: 'Private residence',
    storeys: '1',
    site: '420 m²',
    structure: 'Timber frame on raft slab, exposed cedar joists',
    status: 'Completed 2023',
    summary:
      'Three single-storey wings wrap a 42 m² courtyard for a family of five. Deep eaves and a cedar screen keep the western sun off the glass in summer.',
    detail:
      'Every room opens onto the courtyard rather than the street. The driveway doubles as a bench, and the kitchen wing can be closed off with a single sliding timber wall when the family grows quieter in winter.',
    specs: [
      ['Gross floor area', '310 m²'],
      ['Footprint', '248 m²'],
      ['Courtyard', '42 m², open to sky'],
      ['Roof', 'Flat, warm deck with wide eaves'],
      ['Envelope', 'Cedar screen, plaster, triple glazing'],
      ['Energy', 'UA 0.38 W/m²K; ground-source heat pump'],
    ],
    deliverables: ['Site & daylight study', 'Concept & schematic design', 'Building permit drawings', 'Interior & joinery details', 'Hand-over & first-year review'],
    accent: '#7FB6D6',
  },
  {
    id: 'tsubame-terminal',
    title: 'Tsubame Ferry Terminal',
    place: 'Osaka Bay, Sakai',
    year: 2024,
    area: 3650,
    kind: 'Civic · Transport',
    storeys: '2',
    site: '6,800 m²',
    structure: 'Glulam arches, steel tie rods, timber deck on piled piers',
    status: 'Completed 2024',
    summary:
      'A 96 m timber canopy covers two ferry berths and a waiting hall that opens completely to the water. The long roof dips at the middle so the gangway reads as the front door.',
    detail:
      'The section was developed with the port authority and a marine engineer: the arches are sized for wind uplift over the quay, and the deck sits 1.4 m above the highest recorded tide. Passengers cross the roof line twice on the way to a boat.',
    specs: [
      ['Gross floor area', '3,650 m²'],
      ['Footprint', '2,940 m²'],
      ['Canopy span', '96 m long, 18 m clear'],
      ['Roof', 'Curved glulam arches, zinc roof'],
      ['Envelope', 'Timber deck, open colonnade, glass hall'],
      ['Energy', 'Sea-water heat exchange, 100% natural ventilation'],
    ],
    deliverables: ['Feasibility & brief', 'Maritime coordination drawings', 'Canopy structural concept', 'Wayfinding & interiors', 'Tender package & site support'],
    accent: '#E04A32',
  },
  {
    id: 'nijo-tea-pavilion',
    title: 'Nijo Tea Pavilion',
    place: 'Nijo, Kyoto',
    year: 2020,
    area: 96,
    kind: 'Cultural · Pavilion',
    storeys: '1',
    site: '610 m²',
    structure: 'Raised hinoki frame on stone footings, hipped roof',
    status: 'Completed 2020',
    summary:
      'A raised twelve-mat pavilion on a stone base, with a hipped hinoki roof and an engawa deck that steps down into a moss garden.',
    detail:
      'Every joint is visible and cut by hand: sixty-two pieces of timber, four wood species, no hidden fixings inside the main room. The pavilion was mocked up at full size in the workshop before the roof was closed.',
    specs: [
      ['Gross floor area', '96 m²'],
      ['Footprint', '74 m²'],
      ['Deck', 'Engawa, 38 m²'],
      ['Roof', 'Hipped hinoki, copper sheet'],
      ['Envelope', 'Shoji screens, plaster panels, hinoki boards'],
      ['Energy', 'Passive; underfloor heating only'],
    ],
    deliverables: ['Measured survey', 'Concept design', '1:1 joinery mock-up', 'Fabrication drawings', 'Craft supervision'],
    accent: '#B9895A',
  },
  {
    id: 'higashiyama-gallery',
    title: 'Higashiyama Gallery',
    place: 'Higashiyama, Kyoto',
    year: 2022,
    area: 1140,
    kind: 'Cultural · Gallery',
    storeys: '3',
    site: '1,450 m²',
    structure: 'Concrete frame with a steel-and-timber upper volume',
    status: 'Completed 2022',
    summary:
      'Two offset volumes stack so the upper room cantilevers toward the eastern hills. A ribbed timber stair links three galleries around a top-lit hall.',
    detail:
      'The client asked for rooms that could go dark. We put the daylight on the ceiling: north light enters from above a series of baffles, so the walls stay free for hanging and the floor never catches glare.',
    specs: [
      ['Gross floor area', '1,140 m²'],
      ['Footprint', '520 m²'],
      ['Cantilever', '7.5 m upper room'],
      ['Roof', 'Flat, roof-light baffles to north'],
      ['Envelope', 'Board-formed concrete, smoked oak, glass'],
      ['Energy', 'Hybrid ventilation, 41 kWp array'],
    ],
    deliverables: ['Competition entry', 'Concept design', 'Façade & daylight studies', 'Exhibition fit-out coordination', 'Construction administration'],
    accent: '#7FB6D6',
  },
  {
    id: 'arashi-bathhouse',
    title: 'Arashi Bathhouse',
    place: 'Arashiyama, Kyoto',
    year: 2025,
    area: 640,
    kind: 'Hospitality · Bathhouse',
    storeys: '1',
    site: '1,900 m²',
    structure: 'Glulam portal frames, stone basins, timber screen wall',
    status: 'Completed 2025',
    summary:
      'One low roof covers two bathing halls, a timber screen wall and an open-air basin garden beside the Oi River.',
    detail:
      'Steam is treated as part of the architecture: every roof has a high venting ridge, and the changing rooms are lined in lime plaster that can take a wet brush without complaint. The screen wall hides the changing court from the riverside path.',
    specs: [
      ['Gross floor area', '640 m²'],
      ['Footprint', '540 m²'],
      ['Roof span', 'Glulam portals at 4.8 m centres'],
      ['Roof', 'Low pitched, patinated copper'],
      ['Envelope', 'Lime plaster, hinoki boarding, cedar screen'],
      ['Energy', 'Waste-heat recovery from baths; 78% hot water re-use'],
    ],
    deliverables: ['Concept design', 'Bath & water systems coordination', 'Timber screen details', 'Site supervision', 'Signage & wayfinding'],
    accent: '#D4A84B',
  },
];

/* ----------------------------------------------------------- blueprints */
// Three sheets that unroll from the bundle of drawings.

export const BLUEPRINTS = [
  {
    key: 'site',
    title: 'Site Plans',
    drawing: 'A-101',
    scale: '1:200',
    subject: 'Kamo Timber Library',
    stage: 'Ground floor & site plan',
    note: 'Two reading halls, a planted courtyard, and the archive tucked under the north hall.',
  },
  {
    key: 'sections',
    title: 'Sections',
    drawing: 'A-201',
    scale: '1:100',
    subject: 'Kamo Timber Library',
    stage: 'Longitudinal section A–A',
    note: 'Where the roof height meets the shelf height. Level +4.200 is the reading gallery.',
  },
  {
    key: 'elevations',
    title: 'Elevations',
    drawing: 'A-301',
    scale: '1:150',
    subject: 'Kamo Timber Library',
    stage: 'North & south elevations',
    note: 'Sugi fins shade the west light; the north elevation keeps the clerestory clear.',
  },
];

/* -------------------------------------------------- practice & awards */
// Three tracing-paper sheets: Process, Studio, Exhibitions.

export const PRACTICE_SHEETS = [
  {
    key: 'process',
    label: 'Process',
    title: 'How the work is made',
    lead:
      'Four stages, roughly eight months from first walk to breaking ground on a house, longer on civic work. One of us stays with the project from start to finish.',
    steps: [
      { k: '1', name: 'Listen & walk the site', text: 'Two visits before any drawing: one with the client, one alone with a notebook and a scale. We mark sun, wind, noise and the way people already cross the ground.' },
      { k: '2', name: 'Measure & model', text: 'A 1:200 massing model, then a 1:50 plan that actually fits the brief. We test the section first; the elevation is a result, not a target.' },
      { k: '3', name: 'Detail & make', text: 'Joinery details at 1:5 and full-size mock-ups with the workshop. The awkward joint gets solved in the hand before it reaches the builder.' },
      { k: '4', name: 'Build & revisit', text: 'Weekly site visits, a photo record of every closed-up layer, and a twelve-month check after hand-over to see how the building has settled.' },
    ],
    note: '“The drawing is not the building. It is the promise we keep with the people who will live next to it.”',
  },
  {
    key: 'studio',
    label: 'Studio',
    title: 'A small practice, near the joinery',
    lead:
      'Kagawa Atelier was founded in 2017 and works from a converted timber warehouse near Nijo, Kyoto, with a site office in Osaka. Seven people: four architects, two model-makers and a studio manager who keeps the archive honest.',
    facts: [
      ['Founded', '2017, Kyoto'],
      ['Team', 'Seven, plus one studio dog'],
      ['Studios', 'Kyoto (Nijo) · Osaka (Suita site office)'],
      ['Clients', 'Municipalities, housing associations, families, small hotels'],
      ['Collaborators', 'Structural engineers, joinery workshops, landscape architects'],
      ['Registered', 'First-class architect, Japan — registration 26-1650'],
    ],
    awards: [
      { year: '2025', name: 'Kansai Timber Prize', work: 'Arashi Bathhouse' },
      { year: '2024', name: 'JIA Emerging Practice Award', work: 'Kagawa Atelier' },
      { year: '2023', name: 'Kyoto Urban Design Citation', work: 'Sora Courtyard House' },
      { year: '2021', name: 'Civic Architecture Prize, Kansai', work: 'Kamo Timber Library' },
      { year: '2019', name: 'Osaka Bay Gateway Competition', work: 'Shortlist — Tsubame Ferry Terminal' },
    ],
  },
  {
    key: 'exhibitions',
    label: 'Exhibitions',
    title: 'Work on the wall',
    lead:
      'Occasional shows of models, sections and the messy drawings in between. All of them are open to the public and most travel afterwards.',
    exhibitions: [
      { year: '2025', name: 'Frame & Grain', place: '21st Century Annex, Kyoto', note: '1:20 models and 1:5 joinery for the Arashi Bathhouse; 14,000 visitors.' },
      { year: '2024', name: 'Drawings for a Ferry', place: 'Osaka Maritime Gallery', note: 'Forty-one section studies and the full-size canopy joint.' },
      { year: '2023', name: 'Nine Courtyards', place: 'Kyoto Design Week, Nijo', note: 'A walk-through courtyard built from paper tubes and drawing boards.' },
      { year: '2022', name: 'The Section as Site', place: 'Gallery Kiyomizu, Kyoto', note: 'Group show with three engineers and a sculptor; one long drawing, six metres.' },
    ],
    note: 'Next: “Timber, Weather, Time” — Osaka, autumn 2027. Ask at the desk for the preview sheet.',
  },
];

/* ------------------------------------------------------------ specs & tools */

export const TOOLS = [
  {
    key: 'cad',
    name: 'CAD & BIM',
    items: ['ArchiCAD 27', 'Rhino 8 + Grasshopper', 'Revit 2024', 'AutoCAD', 'Enscape', 'Blender'],
    detail: 'Coordinated IFC models from first sketch to shop drawings. Every sheet set is issued with a matching model.',
  },
  {
    key: 'joinery',
    name: 'Timber joinery',
    items: ['Kigumi joinery', 'Mortise & tenon', 'Dovetail', 'Scarf joints', 'Hidden steel shoes'],
    detail: 'Draughted at 1:5 and cut at 1:1 with our joinery partners before a single beam is ordered.',
  },
  {
    key: 'fabrication',
    name: 'Fabrication',
    items: ['3-axis CNC', 'Plywood formwork', '3D-printed details', '1:20 massing', '1:1 mock-ups'],
    detail: 'An in-house model shop and a small CNC. The hard detail is tested in the hand before it goes to site.',
  },
  {
    key: 'materials',
    name: 'Materials',
    items: ['Hinoki cypress', 'Sugi cedar', 'CLT panels', 'Smoked oak', 'Lime plaster', 'Patinated brass'],
    detail: 'A short, local list. Timber comes from Kyoto, Nara and Gifu mills and is left to weather where it should.',
  },
];

/* --------------------------------------------------------------- studio CV */

export const CV = {
  summary:
    'Toma Kagawa is a residential and civic architect based between Kyoto and Osaka. He founded Kagawa Atelier in 2017 after six years in practice and an eighteen-month carpentry apprenticeship in Nara. The studio works in timber first, keeps drawings simple enough to build from on site, and stays with each project from the first site walk to the twelve-month review.',
  experience: [
    { years: '2017 — now', role: 'Principal Architect, Kagawa Atelier', place: 'Kyoto / Osaka', note: 'Founded the practice; leads design and site work on all six works shown on this desk.' },
    { years: '2014 — 2017', role: 'Project Architect, Mori & Tsuda', place: 'Osaka', note: 'Civic libraries, a ferry waiting hall and 140 units of infill housing.' },
    { years: '2012 — 2014', role: 'Architectural Assistant, Studio Uehara', place: 'Kyoto', note: 'Small houses, a tea-house restoration and a lot of measured drawings.' },
    { years: '2010 — 2011', role: 'Carpentry apprenticeship, Matsui Joinery', place: 'Nara', note: 'Eighteen months at the bench learning kigumi joints and mill tolerances.' },
  ],
  education: [
    { years: '2012 — 2014', name: 'M.Arch, Kyoto University', note: 'Thesis: the section as a site for public life.' },
    { years: '2008 — 2012', name: 'B.Arch, Kyoto Institute of Technology', note: 'Graduated top of class; exchange year at TU Delft.' },
  ],
  teaching: 'Guest critic, Kyoto City University of Arts (2022 — now); visiting tutor, Osaka Institute of Technology (2019 — 2021).',
  registration: 'First-class registered architect, Japan — registration no. 26-1650.',
  awards: [
    '2025 — Kansai Timber Prize, Arashi Bathhouse',
    '2024 — JIA Emerging Practice Award, Kagawa Atelier',
    '2023 — Kyoto Urban Design Citation, Sora Courtyard House',
    '2021 — Civic Architecture Prize, Kansai, Kamo Timber Library',
    '2019 — Osaka Bay Gateway Competition, shortlist',
  ],
  skills: [
    ['Design', 'Concept & schematic design · Sections & plans · Daylight studies · Material palettes'],
    ['Technical', 'Joinery details at 1:5 · Building permit sets · Tender & working drawings · Site supervision'],
    ['Software', 'ArchiCAD · Rhino + Grasshopper · Revit · AutoCAD · Enscape · Blender'],
    ['Languages', 'Japanese (native) · English (fluent)'],
  ],
};

/* -------------------------------------------------------------- contact */

export const PROJECT_TYPES = ['House', 'Civic', 'Pavilion', 'Renovation', 'Something else'];
