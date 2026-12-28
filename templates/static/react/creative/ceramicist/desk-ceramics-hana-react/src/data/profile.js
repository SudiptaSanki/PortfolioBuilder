// Hana Cho — Ceramicist's Glaze Workbench (Template #173)
// Every word of copy, every vessel, glaze test tile, kiln log entry and notebook page in one place.
// 100% original fictional practice: Hana Cho, stoneware ceramicist & glaze chemist, Jeju / Seoul.

export const PERSON = {
  name: 'Hana Cho',
  short: 'Hana',
  role: 'Stoneware Ceramicist · Glaze Chemist',
  studio: 'Cho Kiln Studio',
  email: 'kiln@hanacho.example',
  receiptPrefix: 'HC-26',
  ref: 'HC-26-173',
  base: 'Jeju · Seoul',
  tagline: 'Thrown on Jeju clay, glazed from wood ash, fired slow at cone ten.',
  intro:
    'I am a stoneware ceramicist and glaze chemist working between a converted tangerine storehouse on Jeju and a small studio in Seoul. I throw functional vessels on a wooden banding wheel, test every glaze on numbered tiles, and fire twice — a slow bisque, then a reduction glaze firing to cone ten.',
};

export const NAV = [
  { key: 'vessels', label: 'Vessels' },
  { key: 'glazes', label: 'Glazes' },
  { key: 'process', label: 'Process' },
  { key: 'contact', label: 'Inquire' },
];

/* ------------------------------------------------------------------ vessels */
// Order matches the six vessel forms mounted on the banding wheel (vessel index 0..5).

export const VESSELS = [
  {
    id: 'dawn-ash-chawan',
    no: 'HC-26-001',
    form: 'Chawan',
    korean: '다완 · tea bowl',
    name: 'Dawn Ash Chawan',
    glaze: 'Celadon Crackle',
    glazeKey: 'celadon',
    clay: 'Jeju volcanic stoneware, 22% iron',
    cone: 'Cone 10 · reduction',
    dimensions: 'Ø 122 × 78 mm · 340 g',
    date: 'Thrown 9 Nov 2026 · fired 21 Nov',
    edition: 'Edition of 12 — 7 remaining',
    accent: '#7D9B91',
    summary:
      'A low, generous tea bowl cut with a bamboo chasen curve and finished in a pale jade crackle that pools thin and icy at the rim.',
    detail:
      'Thrown in one pull from a 1.4 kg ball of Jeju clay and trimmed to a narrow cut foot ring. The crackle is a deliberate fit mismatch between glaze and body, held open with a thin wash of iron at the well so the tea reads darker against the jade.',
    notes: [
      'Glaze: 40 feldspar, 30 quartz, 20 sieved wood ash, 10 kaolin',
      'Colour: 1.5% iron oxide; 0.4% bentonite for suspension',
      'Applied by pouring, twice, with a 4-hour dry between coats',
    ],
    characters: [
      'Hand-cut foot ring with three spur marks',
      'Crackle pattern unique to this firing',
      'Holds 240 ml to the rim',
      'Food-safe, dishwasher-safe, not for oven',
    ],
    specs: [
      ['Form', 'Chawan (tea bowl)'],
      ['Clay body', 'Jeju volcanic stoneware'],
      ['Firing', 'Cone 10, reduction'],
      ['Dimensions', 'Ø 122 × 78 mm'],
      ['Glaze', 'Celadon Crackle'],
      ['Edition', '12 pieces, 2026'],
    ],
  },
  {
    id: 'moon-jar-full',
    no: 'HC-26-002',
    form: 'Moon Jar',
    korean: '달항아리 · moon jar',
    name: 'Full Moon Jar',
    glaze: 'Ash Shino',
    glazeKey: 'shino',
    clay: 'Porcelain stoneware blend, 8% iron',
    cone: 'Cone 10 · reduction',
    dimensions: 'Ø 268 × 284 mm · 3.1 kg',
    date: 'Thrown 2 Nov 2026 · fired 21 Nov',
    edition: 'Edition of 6 — 3 remaining',
    accent: '#D9A078',
    summary:
      'Two thrown hemispheres joined at the equator, left a little uneven on purpose so the shoulder catches the light like a moon rising off water.',
    detail:
      'A direct nod to the Joseon moon jar: the seam is not burnished away, and the shino glaze breaks from straw to a warm peach blush where the reduction cloud passed over the shoulder. The interior is sealed with a clear liner glaze for dried flowers only.',
    notes: [
      'Glaze: 60 feldspar, 20 wood ash, 10 spodumene, 10 ball clay',
      'Colour: no colourant; the blush is iron from the body and ash',
      'Fired on a wad of kaolin and rice husk to protect the foot',
    ],
    characters: [
      'Two halves joined at the equator',
      'Shino blush on the reduction side',
      'Inner liner glaze, watertight',
      'Not microwave-safe',
    ],
    specs: [
      ['Form', 'Moon jar (dalhangari)'],
      ['Clay body', 'Porcelain stoneware blend'],
      ['Firing', 'Cone 10, reduction'],
      ['Dimensions', 'Ø 268 × 284 mm'],
      ['Glaze', 'Ash Shino'],
      ['Edition', '6 pieces, 2026'],
    ],
  },
  {
    id: 'iron-tenmoku-tokkuri',
    no: 'HC-26-003',
    form: 'Tokkuri',
    korean: '도쿠리 · sake flask',
    name: 'Iron Tenmoku Tokkuri',
    glaze: 'Iron Tenmoku',
    glazeKey: 'tenmoku',
    clay: 'Dark stoneware, 26% iron',
    cone: 'Cone 10 · reduction',
    dimensions: 'Ø 156 × 212 mm · 610 g',
    date: 'Thrown 16 Nov 2026 · fired 21 Nov',
    edition: 'Edition of 10 — 6 remaining',
    accent: '#5A3A26',
    summary:
      'A bulbous flask with a slender neck and a flared lip — the iron-saturated tenmoku has run into amber beads just above the foot.',
    detail:
      'Thrown off the hump in two sections and joined at the shoulder. The glaze is saturated with iron oxide so it goes almost black where thick and breaks to rust on every edge; it was held for the final thirty minutes at temperature to let the beads form.',
    notes: [
      'Glaze: 35 feldspar, 25 quartz, 15 whiting, 12 iron oxide, 8 kaolin',
      'Applied thin at the neck, flooded at the belly',
      'Held 30 min at cone 10 for the amber runs',
    ],
    characters: [
      'Flared pouring lip, thumb-rest ring at the neck',
      'Amber beads above the foot ring',
      'Holds 320 ml',
      'Not for boiling liquids',
    ],
    specs: [
      ['Form', 'Tokkuri (sake flask)'],
      ['Clay body', 'Dark stoneware'],
      ['Firing', 'Cone 10, reduction'],
      ['Dimensions', 'Ø 156 × 212 mm'],
      ['Glaze', 'Iron Tenmoku'],
      ['Edition', '10 pieces, 2026'],
    ],
  },
  {
    id: 'oxblood-yunomi',
    no: 'HC-26-004',
    form: 'Yunomi',
    korean: '윤미 · tea cup',
    name: 'Oxblood Yunomi',
    glaze: 'Copper Oxblood',
    glazeKey: 'oxblood',
    clay: 'Porcelain-throwing body, 3% iron',
    cone: 'Cone 10 · reduction',
    dimensions: 'Ø 84 × 108 mm · 250 g',
    date: 'Thrown 18 Nov 2026 · fired 21 Nov',
    edition: 'Edition of 16 — 11 remaining',
    accent: '#7C322E',
    summary:
      'A tall, straight-sided tea cup glazed in copper oxblood — deep liver red with a whisper of green where the reduction ran thin at the lip.',
    detail:
      'Thrown with a slight waist so it sits comfortably between finger and thumb. The red depends entirely on reduction: the same copper glaze fires emerald green in oxidation, as the test tiles on the board show.',
    notes: [
      'Glaze: 40 feldspar, 22 quartz, 14 whiting, 10 boron frit, 6 copper carbonate, 2 tin oxide',
      'Soaked 45 min in heavy reduction at cone 10',
      'Fired in the lower kiln zone where reduction is steadiest',
    ],
    characters: [
      'Soft waist for the grip',
      'Green flashing at the rim',
      'Holds 180 ml',
      'Food-safe',
    ],
    specs: [
      ['Form', 'Yunomi (tea cup)'],
      ['Clay body', 'Porcelain-throwing blend'],
      ['Firing', 'Cone 10, reduction'],
      ['Dimensions', 'Ø 84 × 108 mm'],
      ['Glaze', 'Copper Oxblood'],
      ['Edition', '16 pieces, 2026'],
    ],
  },
  {
    id: 'cobalt-slip-plate',
    no: 'HC-26-005',
    form: 'Flat Plate',
    korean: '접시 · plate',
    name: 'Cobalt Slip Plate',
    glaze: 'Cobalt Slip',
    glazeKey: 'cobalt',
    clay: 'White stoneware, 1% iron',
    cone: 'Cone 8 · oxidation',
    dimensions: 'Ø 286 × 44 mm · 780 g',
    date: 'Thrown 22 Nov 2026 · fired 24 Nov',
    edition: 'Edition of 8 — 5 remaining',
    accent: '#2B4B7E',
    summary:
      'A wide sharing plate with a brushed cobalt slip line circling the well — painted freehand, so the band thickens and thins like ink on paper.',
    detail:
      'Thrown on a plaster bat to keep the rim flat, then trimmed through to a thin foot so the plate balances on one finger. Slip is brushed on in a single continuous turn of the banding wheel, then sealed under a clear glaze.',
    notes: [
      'Slip: 50 white slip, 25 feldspar, 12 kaolin, 8 cobalt carbonate',
      'Clear overglaze: 55 feldspar, 30 quartz, 15 whiting',
      'Fired in oxidation so the cobalt stays true blue, not grey',
    ],
    characters: [
      'Hand-brushed cobalt band',
      'Balanced on a single-finger foot',
      'Cutlery-mark safe',
      'Dishwasher-safe',
    ],
    specs: [
      ['Form', 'Flat plate'],
      ['Clay body', 'White stoneware'],
      ['Firing', 'Cone 8, oxidation'],
      ['Dimensions', 'Ø 286 × 44 mm'],
      ['Glaze', 'Cobalt Slip'],
      ['Edition', '8 pieces, 2026'],
    ],
  },
  {
    id: 'raw-bisque-ikebana',
    no: 'HC-26-006',
    form: 'Ikebana Vase',
    korean: '화기 · flower vessel',
    name: 'Raw Bisque Ikebana Vase',
    glaze: 'Raw Bisque',
    glazeKey: 'bisque',
    clay: 'Grogged stoneware, 32% iron',
    cone: 'Cone 06 · bisque',
    dimensions: 'Ø 112 × 196 mm · 540 g',
    date: 'Thrown 24 Nov 2026 · fired 26 Nov',
    edition: 'Edition of 6 — 4 remaining',
    accent: '#A08A70',
    summary:
      'Left unglazed so the hand shows: a pinched shoulder, a tall neck and a toothed rim cut with a loop tool for stems to grip.',
    detail:
      'The vase is fired once to cone 06 and left raw. Every throwing line, thumb press and tool mark stays visible; the tooth-cut rim is designed to hold a single branch without a kenzan. Seal the water with a glass tube if you plan to use fresh stems.',
    notes: [
      'No glaze — the body is the surface',
      'Fine grog 8%, sand 12% for tooth and texture',
      'Bisque to cone 06, held 20 minutes, slow-cooled',
    ],
    characters: [
      'Tooth-cut rim holds stems',
      'Visible throwing lines and finger marks',
      'Use a glass tube for fresh water',
      'Not dishwasher-safe',
    ],
    specs: [
      ['Form', 'Ikebana vase'],
      ['Clay body', 'Grogged stoneware'],
      ['Firing', 'Cone 06, bisque'],
      ['Dimensions', 'Ø 112 × 196 mm'],
      ['Glaze', 'Raw Bisque'],
      ['Edition', '6 pieces, 2026'],
    ],
  },
];

/* ------------------------------------------------------------------- glazes */
// Twelve test tiles pinned on the board, left to right, top to bottom (tile index 0..11).
// `red` = reduction palette, `ox` = oxidation palette (real chemistry: copper turns green, celadon turns olive).

export const GLAZES = [
  {
    id: 'celadon',
    code: 'G-01',
    name: 'Celadon Crackle',
    family: 'Jade · iron reduced',
    atmosphere: 'Reduction',
    cone: 'Cone 10',
    surface: 'Glossy · deliberate crackle',
    colorRed: '#8FA79B',
    colorOx: '#B9C49A',
    recipe: [
      ['Kona feldspar', 40],
      ['Quartz', 30],
      ['Sieved wood ash', 20],
      ['Kaolin', 10],
      ['Iron oxide', 1.5],
    ],
    notes:
      'A classic ash celadon. In reduction the iron turns jade over the darker Jeju body; in oxidation the same tile goes olive to straw. The crackle is an intentional body–glaze expansion mismatch.',
    firing: '1300 °C · reduction 8 h · slow cool from 750 °C',
  },
  {
    id: 'tenmoku',
    code: 'G-02',
    name: 'Iron Tenmoku',
    family: 'Amber to black · iron saturate',
    atmosphere: 'Reduction',
    cone: 'Cone 10',
    surface: 'Glossy · runs amber at edges',
    colorRed: '#4A2A1C',
    colorOx: '#8A5A2B',
    recipe: [
      ['Kona feldspar', 35],
      ['Quartz', 25],
      ['Whiting', 15],
      ['Iron oxide', 12],
      ['Kaolin', 8],
      ['Bentonite', 2],
    ],
    notes:
      'Iron-saturated and held at temperature so the glaze runs and beads above the foot. Thick it reads black-oil, thin it breaks rust on every edge.',
    firing: '1300 °C · reduction 8 h · 30 min hold at cone 10',
  },
  {
    id: 'oxblood',
    code: 'G-03',
    name: 'Copper Oxblood',
    family: 'Liver red · copper reduced',
    atmosphere: 'Reduction',
    cone: 'Cone 10',
    surface: 'Glossy · green flashing at the lip',
    colorRed: '#7C322E',
    colorOx: '#4E7A5E',
    recipe: [
      ['Kona feldspar', 40],
      ['Quartz', 22],
      ['Whiting', 14],
      ['Boron frit', 10],
      ['Copper carbonate', 6],
      ['Tin oxide', 2],
    ],
    notes:
      'Copper is a mood ring: in heavy reduction it precipitates as metal and glows oxblood red, in oxidation it stays green. Flip the kiln mood switch to see the tile change.',
    firing: '1300 °C · heavy reduction soak 45 min',
  },
  {
    id: 'shino',
    code: 'G-04',
    name: 'Ash Shino',
    family: 'Straw to peach blush',
    atmosphere: 'Reduction',
    cone: 'Cone 10',
    surface: 'Satin · orange-peel blush',
    colorRed: '#D9A078',
    colorOx: '#E3C6A0',
    recipe: [
      ['Kona feldspar', 60],
      ['Wood ash', 20],
      ['Spodumene', 10],
      ['Ball clay', 10],
    ],
    notes:
      'No colourant at all — the blush comes from the iron in the body and the ash. Thickly applied it crawls and turns orange-peel; thin it is straw-white.',
    firing: '1300 °C · reduction from cone 08 to 10',
  },
  {
    id: 'cobalt',
    code: 'G-05',
    name: 'Cobalt Slip',
    family: 'Ink blue · cobalt',
    atmosphere: 'Oxidation',
    cone: 'Cone 8',
    surface: 'Glossy under a clear overglaze',
    colorRed: '#33466E',
    colorOx: '#2B4B7E',
    recipe: [
      ['White slip', 50],
      ['Kona feldspar', 25],
      ['Kaolin', 12],
      ['Cobalt carbonate', 8],
      ['Manganese dioxide', 2],
    ],
    notes:
      'Brushed on the wheel in one turn. Fired in oxidation so the cobalt stays true blue; in reduction the same slip greys. Sealed under a clear feldspathic overglaze.',
    firing: '1240 °C · oxidation 7 h',
  },
  {
    id: 'bisque',
    code: 'G-06',
    name: 'Raw Bisque',
    family: 'Body · no glaze',
    atmosphere: 'Bisque',
    cone: 'Cone 06',
    surface: 'Dry · grogged',
    colorRed: '#A08A70',
    colorOx: '#A08A70',
    recipe: [
      ['Jeju stoneware body', 80],
      ['Fine grog', 8],
      ['Sand', 12],
    ],
    notes:
      'The control tile: no glaze, fired once to cone 06. It shows the raw iron-flecked colour every glaze sits on and how the grog opens the surface.',
    firing: '1000 °C · bisque 9 h · slow cool',
  },
  {
    id: 'nuka',
    code: 'G-07',
    name: 'Nuka Rice-Husk Ash',
    family: 'Milky white · soft blue',
    atmosphere: 'Reduction',
    cone: 'Cone 10',
    surface: 'Semi-gloss · opalescent',
    colorRed: '#D5D2C2',
    colorOx: '#DED7C4',
    recipe: [
      ['Kona feldspar', 50],
      ['Rice-husk ash', 30],
      ['Quartz', 12],
      ['Kaolin', 8],
    ],
    notes:
      'Rice-husk ash from a mill near Jeju city. Opalesces blue-white where thick; over the dark body the edges run a warm milky rim.',
    firing: '1300 °C · reduction 8 h',
  },
  {
    id: 'iron-lustre',
    code: 'G-08',
    name: 'Iron Lustre',
    family: 'Rust · metallic sheen',
    atmosphere: 'Oxidation',
    cone: 'Cone 6',
    surface: 'Satin · metallic streaks',
    colorRed: '#B06A35',
    colorOx: '#B06A35',
    recipe: [
      ['Nepheline syenite', 45],
      ['Quartz', 20],
      ['Whiting', 12],
      ['Iron oxide', 10],
      ['Rutile', 8],
      ['Kaolin', 5],
    ],
    notes:
      'A medium-fire lustre glaze — rutile and iron streak downward and catch a bronze sheen. Used for the small side tableware line fired in the electric kiln.',
    firing: '1230 °C · oxidation 7 h',
  },
  {
    id: 'ash-matt',
    code: 'G-09',
    name: 'Wood-Ash Matt',
    family: 'Olive grey · satin matt',
    atmosphere: 'Reduction',
    cone: 'Cone 10',
    surface: 'Matt · dry, buttery',
    colorRed: '#8A8A6E',
    colorOx: '#9A9472',
    recipe: [
      ['Wood ash (unwashed)', 40],
      ['Kona feldspar', 35],
      ['Kaolin', 15],
      ['Quartz', 10],
    ],
    notes:
      'Unwashed ash carries enough flux to turn matt and dry. It grips the fingers the way a fine tin cup should. Thin on the rim so it breaks lighter.',
    firing: '1300 °C · reduction 8 h',
  },
  {
    id: 'copper-green',
    code: 'G-10',
    name: 'Copper Green (Ox)',
    family: 'Emerald · copper oxidised',
    atmosphere: 'Oxidation',
    cone: 'Cone 10',
    surface: 'Glossy · speckled emerald',
    colorRed: '#4E7A5E',
    colorOx: '#3F8A6E',
    recipe: [
      ['Kona feldspar', 40],
      ['Quartz', 22],
      ['Whiting', 14],
      ['Boron frit', 10],
      ['Copper carbonate', 6],
      ['Tin oxide', 2],
    ],
    notes:
      'The same recipe as G-03, fired in oxidation. The copper stays green and speckles where the glaze is thin — the clearest proof that atmosphere writes the colour.',
    firing: '1300 °C · oxidation 8 h',
  },
  {
    id: 'cobalt-wash',
    code: 'G-11',
    name: 'Cobalt Wash over Ash',
    family: 'Denim · brushed wash',
    atmosphere: 'Reduction',
    cone: 'Cone 10',
    surface: 'Satin · soft brushed edge',
    colorRed: '#4A5E82',
    colorOx: '#38537F',
    recipe: [
      ['Ash Matt base (G-09)', 92],
      ['Cobalt carbonate', 6],
      ['Iron oxide', 2],
    ],
    notes:
      'A pour-and-wipe wash over the garden-ash matt glaze. It lives in the throwing rings and breaks denim blue on the raised lines.',
    firing: '1300 °C · reduction 8 h',
  },
  {
    id: 'jeju-clay',
    code: 'G-12',
    name: 'Jeju Volcanic Slip',
    family: 'Basalt brown · raw clay',
    atmosphere: 'Bisque',
    cone: 'Cone 06',
    surface: 'Tactile · brushed slip',
    colorRed: '#6A5548',
    colorOx: '#6A5548',
    recipe: [
      ['Jeju volcanic clay', 70],
      ['Ball clay', 20],
      ['Grog', 10],
    ],
    notes:
      'The raw clay as dug, sieved and slipped over itself. Shows what the island’s basalt gives before any firing or ash touches it.',
    firing: '1000 °C · bisque 9 h',
  },
];

/* --------------------------------------------------------- kiln firing log */
// Matches the reduction and oxidation moods shown in the Glaze panel.

export const FIRING_LOG = [
  { date: '24 Nov 2026', kiln: 'Electric test kiln', cone: 'Cone 8 · oxidation', load: '14 tiles + 8 plates', result: 'Cobalt true blue; copper turned emerald on tile G-10.' },
  { date: '21 Nov 2026', kiln: 'Gas catenary kiln', cone: 'Cone 10 · reduction', load: '42 vessels, 3 shelves', result: 'Body reduction steady; tenmoku runs clean, oxblood deep.' },
  { date: '26 Nov 2026', kiln: 'Electric test kiln', cone: 'Cone 06 · bisque', load: '31 greenware forms', result: 'Slow bisque, no dunt; ikebana rims intact.' },
  { date: '7 Nov 2026', kiln: 'Gas catenary kiln', cone: 'Cone 10 · reduction', load: '38 vessels, 2 shelves', result: 'Ash shino blushed peach on the moon jars.' },
  { date: '30 Oct 2026', kiln: 'Gas catenary kiln', cone: 'Cone 10 · reduction', load: 'Glaze tests G-01 to G-12', result: 'G-09 ash matt matured dry and buttery; celadon crackle held.' },
];

/* ------------------------------------------------------- process accordion */

export const PROCESS = [
  {
    key: 'throwing',
    name: 'Wedging & throwing',
    items: '2 hours · 1.4 kg per form',
    detail:
      'Jeju volcanic clay is wedged by hand across the table for twenty minutes until the spiral is even. Every vessel is thrown on the wooden banding wheel in one or two pulls, then trimmed to a narrow foot ring the next morning.',
  },
  {
    key: 'trimming',
    name: 'Trimming & drying',
    items: 'day 2–10 · 8% leather-hard',
    detail:
      'Foot rings are turned with a loop tool; sigils and rims are cut by hand. Vessels dry slowly under cloth in the storehouse for a week to ten days, then rest overnight in the kiln room before bisque.',
  },
  {
    key: 'bisque',
    name: 'Bisque firing',
    items: 'Cone 06 · 1000 °C · 9 hours',
    detail:
      'A slow ramp at 80 °C per hour with a two-hour hold at 200 °C to clear the last moisture, then up to cone 06. The kiln is left to cool overnight so the body never dunts.',
  },
  {
    key: 'glazing',
    name: 'Glazing & slip',
    items: 'recipes from the tiles on the board',
    detail:
      'Wood ash is sieved and washed at the bench. Glazes are mixed by weight to the G-01 to G-12 recipes, poured twice or brushed in one turn of the banding wheel, then wiped from the foot with a damp sponge.',
  },
  {
    key: 'glazefire',
    name: 'Glaze firing',
    items: 'Cone 10 · 1300 °C · 8 hours',
    detail:
      'The gas catenary kiln is taken up over seven hours to cone 10 and held in heavy reduction from cone 08. That is where copper goes oxblood, iron goes jade, and ash goes peach. Cool down takes a full day.',
  },
  {
    key: 'wheel',
    name: 'Banding wheel & kiln specs',
    items: 'bench notes',
    detail:
      'Banding wheel: walnut head Ø 300 mm, steel bearings, no motor — turned by a flick of the palm. Gas catenary kiln: 34 L chamber, fibre board lid, cones 06 to 10, 3 shelves. Test kiln: electric, 6 L, cone 06 to 8.',
  },
];

/* -------------------------------------------------------- firing timetable */

export const FIRING_TIMETABLE = [
  ['Loading', 'Candle & soak', '20 °C → 200 °C', '2 h hold', 'Clears body moisture'],
  ['Ramp', 'Slow climb', '200 °C → 900 °C', '80 °C / h', 'Bisque ramp'],
  ['Bisque', 'Hold at cone 06', '1000 °C', '20 min hold', 'Densify body'],
  ['Cool', 'Natural', '1000 °C → ambient', 'overnight', 'No dunting'],
  ['Glaze fire', 'Reduction start', '900 °C → 1300 °C', '7 h ramp', 'Body reduction from 700 °C'],
  ['Hold', 'Heavy reduction', '1300 °C · cone 10', '45 min soak', 'Oxblood, jade, amber'],
  ['Cool', 'Controlled', '1300 °C → ambient', '24 h', 'Crackle opens cleanly'],
];

/* ------------------------------------------------------- firing notebook */

export const NOTEBOOK = [
  {
    key: 'exhibitions',
    label: 'Exhibitions',
    title: 'Selected exhibitions',
    lead: 'Group and two-person shows since 2022, with the vessels each one was built around.',
    exhibitions: [
      { year: '2026', name: 'Cone Ten: Six Kilns', place: 'Jeju Stone Culture Hall', note: 'Full moon jars and a wall of raw bisque ikebana vases.', work: 'Moon Jar & Ikebana' },
      { year: '2025', name: 'Jade & Oxblood', place: 'Gallery Maru, Seoul', note: 'A two-person show pairing reduction celadon with copper red.', work: 'Chawan & Yunomi' },
      { year: '2024', name: 'Ash from the Garden', place: 'Seongsu Warehouse, Seoul', note: 'Glaze tests shown beside the vessels they became.', work: 'Ash Shino & Ash Matt' },
      { year: '2023', name: 'Table, Island', place: 'Jeju Artspace, Jeju-si', note: 'A long shared table of functional ware for everyday use.', work: 'Cobalt Slip Plate' },
      { year: '2022', name: 'First Kiln', place: 'Heyri Art Village, Paju', note: 'Graduation show for the ceramic arts course at Korea National University of Arts.', work: 'Tenmoku & Nuka' },
    ],
    note: 'Next: a solo show at Gallery Maru, Seoul — spring 2027.',
  },
  {
    key: 'stockists',
    label: 'Stockists',
    title: 'Where the work lives',
    lead: 'Small shops and restaurants that carry or use Cho Kiln ware. Each order goes out with a packing tag and wax seal.',
    stockists: [
      { name: 'Modeundo Tea Room', city: 'Seoul · Bukchon', since: '2023', note: 'Daily use: Oxblood Yunomi and Dawn Ash Chawan; reorders every season.' },
      { name: 'Tangerine Press Coffee', city: 'Jeju city', since: '2024', note: 'Cobalt Slip plates for the counter and the cupping table.' },
      { name: 'Sowon Objects', city: 'Seoul · Hannam', since: '2024', note: 'Stockist for the full edition line — small runs, 6 to 12 pieces.' },
      { name: 'Halla House', city: 'Jeju · Seogwipo', since: '2025', note: 'Ikebana vases and moon jars for the guesthouse lobby.' },
      { name: 'Moonjar Goods', city: 'Busan · Haeundae', since: '2026', note: 'New this season: tableware and yunomi by the pair.' },
    ],
    note: 'Wholesale enquiries: kiln@hanacho.example — line sheets on request.',
  },
  {
    key: 'press',
    label: 'Press',
    title: 'Press & talks',
    lead: 'Studio visits, glaze interviews and the odd lecture on why reduction matters.',
    press: [
      { year: '2026', title: '“The colour is the atmosphere”', where: 'Ceramics Monthly Korea · profile', note: 'On copper oxblood, and what the test tiles taught her.' },
      { year: '2025', title: 'Ten questions for a glaze chemist', where: 'Seoul Craft Journal', note: 'Ash washing, iron saturates and firing slow.' },
      { year: '2025', title: 'Island clay, island fire', where: 'Jeju Life Weekly', note: 'A morning in the converted tangerine storehouse.' },
      { year: '2024', title: 'Stoneware for the everyday table', where: 'Object & Table podcast · ep. 41', note: 'Function first — why a cup has to feel right before it looks right.' },
      { year: '2023', title: 'Lecture: Reduction from cone 08 to 10', where: 'Korea National University of Arts', note: 'Guest lecture and kiln-side demo for the ceramic arts course.' },
    ],
    note: 'Press kit and high-resolution images available on request.',
  },
];

/* ------------------------------------------------- studio CV (printable) */

export const CV = {
  summary:
    'Hana Cho is a stoneware ceramicist and glaze chemist working between Jeju and Seoul. She throws functional vessels on a wooden banding wheel, keeps a working library of twelve glaze test tiles, and fires twice in a gas catenary kiln — bisque at cone 06, then reduction at cone 10. Her work is held by small stockists and tea rooms across Korea and shown in group and solo exhibitions since 2022.',
  experience: [
    { years: '2022 — now', role: 'Independent ceramicist, Cho Kiln Studio', place: 'Jeju storehouse & Seoul studio', note: 'Throws edition vessels, mixes and tests every glaze, fires the gas kiln and keeps the firing log.' },
    { years: '2020 — 2022', role: 'Studio assistant & glaze technician', place: 'Halla Pottery, Jeju', note: 'Mixed glaze batches, prepared ash, loaded and fired the wood and gas kilns.' },
    { years: '2019 — 2020', role: 'Apprentice thrower', place: 'Ondam Ceramics, Icheon', note: 'A year of production throwing — 200 yunomi a week — and trimming on the wheel.' },
  ],
  education: [
    { years: '2016 — 2020', name: 'BFA Ceramic Arts', note: 'Korea National University of Arts (K-ARTS) — thesis on ash glazes of Jeju.' },
    { years: '2021', name: 'Glaze chemistry intensive', note: 'Seger formula workshop, Ceramic Arts Institute, Icheon.' },
  ],
  registration: 'Korean Craft Association — member, no. 26-0412.',
  teaching: 'Guest tutor in glaze chemistry and reduction firing, K-ARTS (2024 — now); throwing workshops at Jeju Stone Culture Hall (2023 — now).',
  awards: [
    '2026 — Excellence Prize, Jeju Stone Culture Hall annual show',
    '2025 — Emerging Maker Grant, Korea Craft & Design Foundation',
    '2024 — Glaze Research Bursary, Korean Ceramic Society',
    '2023 — Best Functional Ware, Table, Island, Jeju Artspace',
    '2021 — Student Award, Seger Formula Workshop, Icheon',
  ],
  skills: [
    ['Throwing', 'Wheel & banding wheel · water jars & yunomi · moon jars · plates & ikebana forms'],
    ['Glaze', 'Seger formula · ash washing & sieving · copper reduction · crackle control · test tiles'],
    ['Firing', 'Gas catenary kiln · reduction to cone 10 · bisque to cone 06 · electric test kiln'],
    ['Studio', 'Edition numbering · packing & wax sealing · stockist line sheets · firing log'],
  ],
};

/* ------------------------------------------------ printable schedule dialog */

export const SCHEDULE = {
  title: 'Price & firing schedule',
  note: 'All prices in KRW, VAT included. Each piece is made to order from the next open kiln load; edition numbers are stamped and sealed.',
  prices: [
    ['Chawan (tea bowl)', '₩180,000 – ₩240,000', 'Edition of 12 · 6–8 weeks'],
    ['Yunomi (tea cup)', '₩95,000 – ₩130,000', 'Edition of 16 · 5–7 weeks'],
    ['Tokkuri (sake flask)', '₩210,000 – ₩280,000', 'Edition of 10 · 6–8 weeks'],
    ['Flat plate, Ø 286 mm', '₩150,000 – ₩190,000', 'Edition of 8 · 5–7 weeks'],
    ['Ikebana vase', '₩260,000 – ₩340,000', 'Edition of 6 · 8–10 weeks'],
    ['Moon jar', '₩780,000 – ₩1,200,000', 'Edition of 6 · 10–12 weeks'],
  ],
  studio: [
    ['Studio visit', '90 min, Jeju storehouse', 'Free, by appointment'],
    ['Throwing workshop', 'Half day, 1–4 people', '₩90,000 per person'],
    ['Glaze lab afternoon', 'Test-tile session, 1–4 people', '₩120,000 per person'],
  ],
  firing: [
    ['Bisque firing', 'Cone 06 · 1000 °C', '9–10 h, cool overnight'],
    ['Glaze firing', 'Cone 10 · 1300 °C, reduction', '8 h ramp, 45 min hold, 24 h cool'],
    ['Test firing', 'Cone 8 · oxidation, electric kiln', '7 h, same week'],
    ['Next open glaze load', 'Loaded 12 December 2026', 'Ships from 15 December'],
  ],
  terms: [
    'A 30% deposit reserves an edition number on the next kiln load; the balance is due before dispatch.',
    'Every order is packed by hand with a stamped pack tag, wax seal and a copy of its firing record.',
    'Korean shipping is free above ₩150,000; international shipping is quoted per order. No returns on custom editions.',
  ],
  contact: 'kiln@hanacho.example · replies within two working days.',
};

/* -------------------------------------------------------------- inquiry */

export const COMMISSION_TYPES = ['Studio commission', 'Stockist order', 'Wholesale tableware', 'Workshop / firing', 'Something else'];
