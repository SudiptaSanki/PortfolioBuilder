// Lindström Field Herbarium — every word of copy, every specimen sheet and field note in one place.
// 100% original fictional practice: Sofia Lindström, field botanist & botanical illustrator, Gothenburg.

export const PERSON = {
  name: 'Sofia Lindström',
  short: 'Sofia',
  role: 'Field Botanist · Botanical Illustrator',
  studio: 'Lindström Field Herbarium',
  email: 'herbarium@sofialindstrom.example',
  receiptPrefix: 'SL-26',
  ref: 'SL-26-169',
  base: 'Gothenburg, Sweden',
  tagline: 'Pressed with care, numbered in pencil, and kept for the next hundred years.',
  intro:
    'Field botanist and botanical illustrator working along the Bohuslän coast and across Västergötland. I survey, collect under permit, press, mount and draw the plants of western Sweden — one sheet, one label, one habit at a time.',
};

export const NAV = [
  { key: 'specimens', label: 'Specimens' },
  { key: 'field', label: 'Field' },
  { key: 'notes', label: 'Notes' },
  { key: 'contact', label: 'Contact' },
];

/* ---------------------------------------------------------------- specimens */
// Order matches the six mounted sheets inside the plant press (sheet index 0..5).

export const SPECIMENS = [
  {
    id: 'pulsatilla-vernalis',
    no: 'SL-26-001',
    latin: 'Pulsatilla vernalis',
    authority: '(L.) Mill.',
    common: 'Spring pasqueflower',
    swedish: 'vårsippa',
    family: 'Ranunculaceae',
    locality: 'Ramhultafallet, Bohuslän',
    province: 'Bohuslän',
    elevation: '185 m',
    date: '14 May 2024',
    substrate: 'South-facing gneiss ledge, thin dry heath soil',
    status: 'Locally common — no permit required',
    duplicate: 'Duplicate to Göteborg Herbarium (GBH)',
    sheet: 'Sheet 1 of 6',
    summary:
      'The first flower on the granite: a violet bell that opens almost at ground level while last winter’s leaves are still flat against the rock.',
    detail:
      'Drawn from a single cushion on the sheltered side of the ridge, where the snow leaves two weeks early. The whole plant is wrapped in silky white down in April; by late June only the feathery seed heads are left standing in the wind.',
    characters: [
      'Six hairy violet tepals forming a nodding cup',
      'Leaves deeply pinnate, cut into narrow lobes',
      'Whole plant in silky white down while young',
      'Feathery seed heads by late June',
    ],
    specs: [
      ['Family', 'Ranunculaceae'],
      ['Locality', 'Ramhultafallet, Bohuslän'],
      ['Elevation', '185 m'],
      ['Collected', '14 May 2024'],
      ['Substrate', 'Gneiss ledge, dry heath'],
      ['Status', 'Locally common'],
    ],
    accent: '#8A6FA8',
  },
  {
    id: 'linnaea-borealis',
    no: 'SL-26-002',
    latin: 'Linnaea borealis',
    authority: 'L.',
    common: 'Twinflower',
    swedish: 'linnea',
    family: 'Caprifoliaceae',
    locality: 'Änggården old spruce wood, Gothenburg',
    province: 'Västergötland',
    elevation: '85 m',
    date: '21 June 2024',
    substrate: 'Mossy conifer floor, deep summer shade',
    status: 'Common — woodland indicator',
    duplicate: 'Duplicate to Göteborg Herbarium (GBH)',
    sheet: 'Sheet 2 of 6',
    summary:
      'Two pale pink bells on one Y-shaped stalk: the little twinflower named for Linnaeus, creeping across a north slope under old spruce.',
    detail:
      'The stems root at intervals and a single clone can cover several square metres and live for centuries. Collected where a wind-thrown spruce had opened the canopy; the mat beneath had not flowered so freely in a decade.',
    characters: [
      'Evergreen round leaves in opposite pairs',
      'Slender stem forking once, carrying two nodding bells',
      'Bell interiors lined with fine pink hairs',
      'Spreads by runners, rarely by seed',
    ],
    specs: [
      ['Family', 'Caprifoliaceae'],
      ['Locality', 'Änggården, Gothenburg'],
      ['Elevation', '85 m'],
      ['Collected', '21 June 2024'],
      ['Substrate', 'Moss, spruce litter'],
      ['Status', 'Common woodland indicator'],
    ],
    accent: '#C98A9B',
  },
  {
    id: 'nymphaea-candida',
    no: 'SL-26-003',
    latin: 'Nymphaea candida',
    authority: 'J.Presl & C.Presl',
    common: 'Snow-white water lily',
    swedish: 'vit näckros',
    family: 'Nymphaeaceae',
    locality: 'Stora Hålsjön, Västergötland',
    province: 'Västergötland',
    elevation: '64 m (lake surface)',
    date: '12 July 2024',
    substrate: 'Sheltered bay, peaty silt in 0.4–1.2 m of water',
    status: 'Protected in places — collected with lake permit',
    duplicate: 'Duplicate to Göteborg Herbarium (GBH)',
    sheet: 'Sheet 3 of 6',
    summary:
      'A single flower cut low on the water at noon: white petals in four rings around a tight ring of golden stamens.',
    detail:
      'Collected with the written permission of the lake association — one floating leaf and one flower, no rootstock. The petals close in the afternoon and the stalk coils down as the seed ripens on the lake bed.',
    characters: [
      'Floating leaves round, notched to the stalk',
      'Flowers 8–12 cm, white with a pale yellow centre',
      'Petals many, in four graduated rows',
      'Pollinated above water; seeds ripen underwater',
    ],
    specs: [
      ['Family', 'Nymphaeaceae'],
      ['Locality', 'Stora Hålsjön, Västergötland'],
      ['Elevation', '64 m (lake surface)'],
      ['Collected', '12 July 2024'],
      ['Substrate', 'Peaty silt, 0.4–1.2 m water'],
      ['Status', 'Collected under permit'],
    ],
    accent: '#C2A25F',
  },
  {
    id: 'aconitum-lycoctonum',
    no: 'SL-26-004',
    latin: 'Aconitum lycoctonum',
    authority: 'L.',
    common: 'Wolf’s-bane',
    swedish: 'gulstormhatt',
    family: 'Ranunculaceae',
    locality: 'Jonsered ravine, Västergötland',
    province: 'Västergötland',
    elevation: '140 m',
    date: '2 August 2024',
    substrate: 'Damp oak–hazel ravine, stream edge',
    status: 'Occasional — toxic, handled with gloves',
    duplicate: 'Duplicate to Göteborg Herbarium (GBH)',
    sheet: 'Sheet 4 of 6',
    summary:
      'Pale yellow hooded flowers on a tall raceme, collected along a shaded stream where the ravine keeps its damp all summer.',
    detail:
      'All parts contain aconitine, so this sheet is pressed in gloves and kept in its own folder in the cabinet. The hood is a single sepal; the two smaller petals inside are hidden and do the pollinating.',
    characters: [
      'Hood-shaped upper sepal, pale yellow',
      'Palmate leaves in three to five lobes',
      'Raceme of 15–30 flowers',
      'Whole plant toxic; handled with gloves',
    ],
    specs: [
      ['Family', 'Ranunculaceae'],
      ['Locality', 'Jonsered ravine, Västergötland'],
      ['Elevation', '140 m'],
      ['Collected', '2 August 2024'],
      ['Substrate', 'Damp ravine, stream edge'],
      ['Status', 'Toxic — separate folder'],
    ],
    accent: '#D8B65A',
  },
  {
    id: 'pinguicula-vulgaris',
    no: 'SL-26-005',
    latin: 'Pinguicula vulgaris',
    authority: 'L.',
    common: 'Common butterwort',
    swedish: 'tätört',
    family: 'Lentibulariaceae',
    locality: 'Kungsbacka mosses, Halland',
    province: 'Halland',
    elevation: '22 m',
    date: '9 June 2024',
    substrate: 'Iron-rich seepage over granite, wet mire',
    status: 'Common in mires — insectivorous',
    duplicate: 'Duplicate to Göteborg Herbarium (GBH)',
    sheet: 'Sheet 5 of 6',
    summary:
      'A violet flower lifted on a slender stalk above a sticky rosette of fleshy leaves: a carnivorous butterwort found on wet granite seepage.',
    detail:
      'The pale yellow-green rosette traps small midges on a sticky film, then curls its edges over the meal. Collected well away from the open water so the seepage stays undisturbed; the winter bud lies flat and tight on the moss.',
    characters: [
      'Rosette leaves pale green, ovate, sticky',
      'One flower per stalk, violet with a spur',
      'Spur shorter than the corolla tube',
      'Hibernates as a tight winter bud',
    ],
    specs: [
      ['Family', 'Lentibulariaceae'],
      ['Locality', 'Kungsbacka mosses, Halland'],
      ['Elevation', '22 m'],
      ['Collected', '9 June 2024'],
      ['Substrate', 'Granite seepage, wet mire'],
      ['Status', 'Insectivorous — common in mires'],
    ],
    accent: '#8E72C0',
  },
  {
    id: 'cypripedium-calceolus',
    no: 'SL-26-006',
    latin: 'Cypripedium calceolus',
    authority: 'L.',
    common: 'Lady’s-slipper orchid',
    swedish: 'guckusko',
    family: 'Orchidaceae',
    locality: 'Fårö alvar, Gotland',
    province: 'Gotland',
    elevation: '18 m',
    date: '18 June 2024',
    substrate: 'Calcareous alvar scrub, thin dry soil',
    status: 'Protected — surveyed by permit, never picked',
    duplicate: 'Illustration from live survey; petal only',
    sheet: 'Sheet 6 of 6',
    summary:
      'The rarest plate in the cabinet: a butter-yellow slipper with twisting maroon sepals, drawn from a permitted survey on Gotland and never picked.',
    detail:
      'Protected across Sweden. This sheet holds only a single fallen petal from a wind-damaged stem and the illustration made on site from the living plant, with the survey warden’s count recorded on the back label.',
    characters: [
      'Labellum swollen into a yellow slipper',
      'Sepals and petals maroon, twisting',
      'Leaves broad, pleated, in two ranks',
      'Protected — survey by permit only',
    ],
    specs: [
      ['Family', 'Orchidaceae'],
      ['Locality', 'Fårö alvar, Gotland'],
      ['Elevation', '18 m'],
      ['Collected', '18 June 2024 (fallen petal only)'],
      ['Substrate', 'Calcareous alvar, thin soil'],
      ['Status', 'Protected — permit survey'],
    ],
    accent: '#C87D28',
  },
];

/* ------------------------------------------------------ field expeditions */
// Each expedition maps to one seed jar on the tray (jar 0..3).

export const EXPEDITIONS = [
  {
    key: 'bohuslan',
    jar: 0,
    jarLabel: 'Pulsatilla · Bohuslän 24',
    year: '2024',
    title: 'Bohuslän Ridge Survey',
    place: 'Ramhulta — Lysekil',
    days: '14 days in May',
    count: '84 sheets · 41 species',
    note:
      'A spring pass over exposed granite ridges from Ramhulta down to the Lysekil ferry. Three new parish records for spring pasqueflower, and the first full set of sketches for the violet plate.',
    detail:
      'Walked every ridge from the road to the water with the county flora group. Seeds were banked, not taken: 210 achenes went to the Nordic seed vault.',
  },
  {
    key: 'angarden',
    jar: 1,
    jarLabel: 'Linnaea · Änggården 24',
    year: '2024',
    title: 'Änggården Coppice Watch',
    place: 'Änggården, Gothenburg',
    days: 'Weekly, April — September',
    count: '56 sheets · 29 species',
    note:
      'A seasonal watch on the twinflower mats under old spruce, logged after a wind-throw opened the canopy. Flowering doubled in the first summer after the gap.',
    detail:
      'Permanent 10 × 10 m quadrats marked with brass pegs, read every second Friday. The herbarium keeps one voucher sheet per year from the same clone.',
  },
  {
    key: 'vanern',
    jar: 2,
    jarLabel: 'Nymphaea · Vänern 24',
    year: '2024',
    title: 'Vänern Shallows',
    place: 'Stora Hålsjön & Skaraborg shore',
    days: '6 days in July',
    count: '23 sheets · 17 species',
    note:
      'Water lilies and pondweeds surveyed from a rowing boat in the sheltered bays, under permit from the lake association. No rootstocks were taken.',
    detail:
      'A small inflatable dinghy, a bathyscope and a water thermometer. The pink water-lily hybrid was recorded for the first time in the bay.',
  },
  {
    key: 'gotland',
    jar: 3,
    jarLabel: 'Cypripedium · Gotland 24',
    year: '2024',
    title: 'Gotland Alvar Survey',
    place: 'Fårö alvar, Gotland',
    days: '9 days in June',
    count: '31 sheets · 34 species',
    note:
      'A permitted orchid survey on the limestone alvar with the county warden. Lady’s-slipper counts were up on last year; every hill was mapped by hand.',
    detail:
      'No living orchid was picked. The sheet at the desk carries one wind-fallen petal and an in-situ illustration, with the warden’s count pencilled on the back.',
  },
];

export const GRANTS = [
  { year: '2025', name: 'Nordic Flora Micro-Grant', body: 'Swedish Botanical Society', sum: 'SEK 45,000', use: 'Archival mounting paper and a flat-file herbarium cabinet.' },
  { year: '2024', name: 'Västergötland Field Fund', body: 'County Natural History Society', sum: 'SEK 28,000', use: 'Travel and boat hire for the Vänern shallows survey.' },
  { year: '2024', name: 'Print & Plate Support', body: 'Gothenburg Natural History Society', sum: 'SEK 12,000', use: 'Gouache and vellum for the six plates on the desk.' },
  { year: '2023', name: 'Conservation Survey Award', body: 'Bohuslän Conservation Trust', sum: 'SEK 35,000', use: 'Field equipment and seed-bank envelopes for the ridge survey.' },
  { year: '2022', name: 'Art & Science Seed Grant', body: 'Konstnärsnämnden / Formas', sum: 'SEK 60,000', use: 'A shared residency between the herbarium and the illustration studio.' },
];

/* ------------------------------------------------------------ field notes */
// Three tabs shown on the open pages of the linen field notebook.

export const NOTES = [
  {
    key: 'method',
    label: 'Method',
    title: 'How a sheet is made',
    lead:
      'Every sheet in the cabinet follows the same four steps, from the ridge to the drawer. Nothing is pressed that has not first been seen alive.',
    steps: [
      { k: '1', name: 'Collect with restraint', text: 'One plant in twenty where it is common, and never the last of a stand. Protected species are photographed, drawn and counted — like the lady’s-slipper, never picked.' },
      { k: '2', name: 'Press within the hour', text: 'Into the slatted oak press between blotters, with the leaves turned to show both faces. The brass wingnuts are snugged twice a day and the blotter changed until the stem is dry.' },
      { k: '3', name: 'Mount & label', text: 'Acid-free parchment, linen strips across the stem, and a label in ink with locality, elevation, date and collector. The number is written in pencil so the sheet can be re-filed.' },
      { k: '4', name: 'Illustrate & verify', text: 'A plate of the living plant at the desk, checked against the pressed sheet by a second botanist. The illustration and voucher live side by side in the cabinet.' },
    ],
    note: '“A dried plant without a label is a flower without a name, and a flower without a name cannot be looked after.”',
  },
  {
    key: 'plates',
    label: 'Sketch Plates',
    title: 'Plates from the desk',
    lead:
      'Four plates in progress, drawn from living plants and checked against the pressed sheet. Ink line first, then thin gouache washes on vellum.',
    plates: [
      { no: 'Plate 11', title: 'Pulsatilla vernalis — dissection', medium: 'Ink & gouache on vellum, 210 × 297 mm', note: 'Tepal, stamen row and feathery seed head at 4× life size.' },
      { no: 'Plate 14', title: 'Linnaea borealis — twin bells', medium: 'Ink line with pink wash, 210 × 297 mm', note: 'Drawn at 6× to show the hairs inside the bell.' },
      { no: 'Plate 19', title: 'Nymphaea candida — flower & pad', medium: 'Watercolour on vellum, 297 × 420 mm', note: 'Petal rows numbered clockwise; pad shows the sinus notch.' },
      { no: 'Plate 24', title: 'Cypripedium calceolus — in situ', medium: 'Pencil & gouache on site, 210 × 297 mm', note: 'Survey drawing made standing on the alvar; no part taken.' },
    ],
    note: 'Each plate is drawn twice: once in pencil at the plant, once clean at the desk the same evening.',
  },
  {
    key: 'publications',
    label: 'Publications',
    title: 'Notes & papers',
    lead:
      'Field notes and illustrated surveys, mostly regional journals. Offprints live in the folder at the back of the notebook.',
    pubs: [
      { year: '2025', title: 'Spring pasqueflower on the Bohuslän granite ridges', where: 'Acta Phytogeographica Suecica · with K. Berg', note: 'A 14-day ridge survey and eleven new parish records.' },
      { year: '2024', title: 'The twinflower after the gap: two years of coppice watch', where: 'Svensk Botanisk Tidskrift · sole author', note: 'Flowering response of Linnaea borealis to canopy opening.' },
      { year: '2024', title: 'Water lilies of the Vänern shallows', where: 'Västergötlands Natur · with L. Holm', note: 'A field key to Nymphaea and Nuphar in sheltered bays.' },
      { year: '2023', title: 'Drawing what you press: notes on illustration as a verification tool', where: 'Journal of the Swedish Herbarium Curators', note: 'How a plate can catch a mislabelled sheet.' },
      { year: '2022', title: 'Lady’s-slipper counts on the Fårö alvar, 2019–2022', where: 'Gotland Natural History Society', note: 'Four summers of survey counts and pollinator observations.' },
    ],
    note: 'Longer survey reports are available on request — write to the desk.',
  },
];

/* --------------------------------------------------------------- studio CV */

export const CV = {
  summary:
    'Sofia Lindström is a field botanist and botanical illustrator based in Gothenburg. She has surveyed the flora of Bohuslän and Västergötland since 2016, earned a national plant-identification certificate in 2019, and keeps a working herbarium of more than 1,200 mounted sheets. Her plates sit beside the pressed vouchers they verify, and she teaches field botany and botanical drawing to small groups around western Sweden.',
  experience: [
    { years: '2020 — now', role: 'Independent field botanist & illustrator', place: 'Lindström Field Herbarium, Gothenburg', note: 'Leads survey and illustration commissions for county boards, museums and nurseries; keeps the herbarium and its catalogue.' },
    { years: '2016 — 2020', role: 'Field botanist, Bohuslän Flora Project', place: 'Uddevalla / Strömstad', note: 'Mapped 240 square kilometres of coastal flora; trained twelve volunteer recorders.' },
    { years: '2014 — 2016', role: 'Herbarium assistant, Gothenburg Herbarium', place: 'University of Gothenburg', note: 'Databased 9,000 Nordic sheets and repaired mounted specimens.' },
    { years: '2013 — 2014', role: 'Botanical illustration studio', place: 'Art School of Gothenburg', note: 'Postgraduate year in scientific ink and gouache on vellum.' },
  ],
  education: [
    { years: '2013 — 2014', name: 'PgDip Botanical Illustration', note: 'Art School of Gothenburg — ink, gouache and vellum.' },
    { years: '2010 — 2013', name: 'BSc Biology (Plant Ecology)', note: 'University of Gothenburg — thesis on mire seepage flora.' },
  ],
  registration: 'Swedish Species Information Centre — certified field botanist, no. 19-208.',
  teaching: 'Guest tutor in field botany and botanical drawing, Gothenburg Botanical Garden (2021 — now); evening classes at Folkuniversitetet (2019 — 2021).',
  awards: [
    '2025 — Nordic Flora Micro-Grant, Swedish Botanical Society',
    '2024 — Västergötland Field Fund, County Natural History Society',
    '2023 — Conservation Survey Award, Bohuslän Conservation Trust',
    '2022 — Art & Science Seed Grant, Konstnärsnämnden / Formas',
    '2021 — Best Illustrated Flora Entry, Nordic Botanical Art Show',
  ],
  skills: [
    ['Field', 'Species identification · Quadrat survey · Permitted collection · Pressing & mounting'],
    ['Illustration', 'Ink line · Gouache on vellum · Dissection plates · In-situ survey drawing'],
    ['Archive', 'Herbarium curation · Label & catalogue databasing · Duplicate exchange'],
    ['Languages', 'Swedish (native) · English (fluent) · German (reading)'],
  ],
};

/* -------------------------------------------------------------- contact */

export const COMMISSION_TYPES = ['Illustration commission', 'Field survey', 'Herbarium workshop', 'Teaching / talk', 'Something else'];
