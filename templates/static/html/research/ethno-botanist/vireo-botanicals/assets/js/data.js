/* Vireo Botanicals — content.
   Every specimen, climate row, spotlight and FAQ lives here so the pages stay thin. */

export const SITE = {
  name: 'Vireo Botanicals',
  glasshouse: 'Glasshouse 04',
  place: 'Kodaikanal, Palani Hills',
  lat: '10.2381° N',
  lon: '77.4892° E',
  elevation: '2,130 m',
  founded: 2016,
  accessions: 212,
  living: 184,
  woolOnly: 28,
  cultures: 46,
  keeper: 'Meera Raghunathan',
  email: 'archive@vireo.botanical',
};

/* group: ferns | aroids | orchids | succulents | mosses | fungi */
export const SPECIMENS = [
  {
    id: 'staghorn', name: 'Hart’s Tongue Fern', latin: 'Asplenium scolopendrium', group: 'ferns',
    acc: 'VB-014', humidity: 70, light: 2, difficulty: 'Steady',
    origin: 'Europe & North Africa', bench: 'Fern gully · F2',
    note: 'An undivided frond, which is a scandal among ferns. Ours sits in a lime-rich mix against the north wall and produces a new tongue every six weeks.',
    care: ['Deep shade', 'Lime-rich mix', 'Never quite dry'],
  },
  {
    id: 'maidenhair', name: 'Maidenhair Fern', latin: 'Adiantum raddianum', group: 'ferns',
    acc: 'VB-021', humidity: 78, light: 2, difficulty: 'Fussy',
    origin: 'Brazil', bench: 'Fern gully · F1',
    note: 'The diva of the gully. One dry afternoon and it sulks into straw; one good soak and it pretends nothing happened.',
    care: ['Keep soil damp', 'Shade only', 'No draughts'],
  },
  {
    id: 'treefern', name: 'Coin Tree Fern', latin: 'Cyathea cooperi', group: 'ferns',
    acc: 'VB-038', humidity: 82, light: 3, difficulty: 'Steady',
    origin: 'New South Wales, AU', bench: 'Tall house · T3',
    note: 'A fiddlehead unrolls about one centimetre a day. We mark each new coil with a copper tag so the growth is on record.',
    care: ['Drench the trunk', 'Filtered light', 'Room to unfurl'],
  },
  {
    id: 'birdsnest', name: "Bird’s Nest Anthurium", latin: 'Anthurium hookeri', group: 'aroids',
    acc: 'VB-047', humidity: 76, light: 3, difficulty: 'Easy',
    origin: 'Lesser Antilles', bench: 'Understory · U4',
    note: 'Leaves stack in a tight rosette that catches leaf litter. Ours has not been repotted since 2019 and is thriving on the insult.',
    care: ['Water at the rim', 'Medium light', 'Loose bark mix'],
  },
  {
    id: 'clarinervium', name: 'Velvet Cardboard', latin: 'Anthurium clarinervium', group: 'aroids',
    acc: 'VB-052', humidity: 74, light: 2, difficulty: 'Patient',
    origin: 'Chiapas, MX', bench: 'Understory · U2',
    note: 'The white veining is structural, not painted. Touch it and the leaf keeps the shine of your thumb for an hour.',
    care: ['Humid air', 'No direct sun', 'Dry between drinks'],
  },
  {
    id: 'obliqua', name: 'Skeleton Monstera', latin: 'Monstera obliqua', group: 'aroids',
    acc: 'VB-058', humidity: 85, light: 3, difficulty: 'Fussy',
    origin: 'Amazon basin', bench: 'Wet room · W1',
    note: 'More hole than leaf. Two leaves, eighteen openings, and a waiting list of forty-one people who would like a cutting.',
    care: ['85% RH or more', 'Warm roots', 'Never cold water'],
  },
  {
    id: 'melano', name: 'Velvet Philodendron', latin: 'Philodendron melanochrysum', group: 'aroids',
    acc: 'VB-063', humidity: 80, light: 3, difficulty: 'Steady',
    origin: 'Colombia', bench: 'Wet room · W3',
    note: 'New leaves emerge copper and darken over nine days. We photograph the shift at noon so the colour is comparable.',
    care: ['Climb a moss pole', 'Damp, not wet', 'Warmth at night'],
  },
  {
    id: 'phalaenopsis', name: 'Moth Orchid', latin: 'Phalaenopsis amabilis', group: 'orchids',
    acc: 'VB-071', humidity: 66, light: 3, difficulty: 'Easy',
    origin: 'Maluku, ID', bench: 'Orchid bench · O1',
    note: 'Our oldest flowering accession, in bloom on a nine-month rhythm since 2017. The spikes are staked with split bamboo.',
    care: ['Bark, not soil', 'Morning light', 'Cool nights to set bud'],
  },
  {
    id: 'ludisia', name: 'Jewel Orchid', latin: 'Ludisia discolor', group: 'orchids',
    acc: 'VB-077', humidity: 72, light: 1, difficulty: 'Easy',
    origin: 'Sumatra, ID', bench: 'Orchid bench · O3',
    note: 'Grown for the leaf, not the flower. The copper pinstripe is strongest on the newest three leaves, then fades to olive.',
    care: ['Deep shade', 'Terrestrial mix', 'Even moisture'],
  },
  {
    id: 'vanilla', name: 'Vanilla Vine', latin: 'Vanilla planifolia', group: 'orchids',
    acc: 'VB-083', humidity: 78, light: 4, difficulty: 'Patient',
    origin: 'Veracruz, MX', bench: 'Vine rail · V2',
    note: 'Hand-pollinated at 09:00 with a bamboo splinter. Two pods set in 2024; both went to the seed library, neither to a kitchen.',
    care: ['Strong support', 'Bright and warm', 'Pollinate by hand'],
  },
  {
    id: 'lithops', name: 'Living Stone', latin: 'Lithops salicola', group: 'succulents',
    acc: 'VB-091', humidity: 24, light: 5, difficulty: 'Strict',
    origin: 'Free State, ZA', bench: 'Arid shelf · A1',
    note: 'Two fused leaves and a window on top. Water it in April and October only; every other month is a test of your nerve.',
    care: ['Full sun', 'Grit, no peat', 'Twice-yearly water'],
  },
  {
    id: 'echeveria', name: 'Rosette Echeveria', latin: 'Echeveria elegans', group: 'succulents',
    acc: 'VB-096', humidity: 32, light: 4, difficulty: 'Easy',
    origin: 'Hidalgo, MX', bench: 'Arid shelf · A4',
    note: 'Offsets freely. The farina on the leaf is a sunscreen — wiping it off to see the colour is a small act of vandalism.',
    care: ['Six hours sun', 'Soak, then dry', 'Do not wipe the bloom'],
  },
  {
    id: 'haworthia', name: 'Zebra Haworthia', latin: 'Haworthia fasciata', group: 'succulents',
    acc: 'VB-101', humidity: 30, light: 2, difficulty: 'Easy',
    origin: 'Eastern Cape, ZA', bench: 'Arid shelf · A6',
    note: 'The white bands are raised tubercles, not stripes. A dry-window plant that prefers the dim end of the shelf.',
    care: ['Bright shade', 'Gritty mix', 'Monthly water'],
  },
  {
    id: 'cushionmoss', name: 'Cushion Moss', latin: 'Leucobryum glaucum', group: 'mosses',
    acc: 'VB-108', humidity: 88, light: 1, difficulty: 'Steady',
    origin: 'Nilgiri shola', bench: 'Moss wall · M1',
    note: 'Harvested from a fallen branch in the shola above the glasshouse, never from the ground. It holds eleven times its weight in water.',
    care: ['Constant damp', 'Shade', 'Rainwater only'],
  },
  {
    id: 'sheetmoss', name: 'Sheet Moss', latin: 'Hypnum cupressiforme', group: 'mosses',
    acc: 'VB-112', humidity: 84, light: 2, difficulty: 'Easy',
    origin: 'Palani Hills', bench: 'Moss wall · M3',
    note: 'The carpet of the pour bench. Every felt terrarium base is packed with a cutting of this so the wool has something to be wrong about.',
    care: ['Mist often', 'Cool air', 'Low light'],
  },
  {
    id: 'coral', name: 'Coral Fungus', latin: 'Ramaria stricta', group: 'fungi',
    acc: 'VB-119', humidity: 90, light: 1, difficulty: 'Brief',
    origin: 'Shola floor, IN', bench: 'Wet room · W6',
    note: 'Fruits for nine days after the first monsoon rain and then collapses. We keep a felt stand-in on the bench for the other 356.',
    care: ['Do not cultivate', 'Observe only', 'Log the flush'],
  },
];

export const GROUPS = [
  { id: 'all', label: 'All accessions' },
  { id: 'ferns', label: 'Ferns' },
  { id: 'aroids', label: 'Aroids' },
  { id: 'orchids', label: 'Orchids' },
  { id: 'succulents', label: 'Succulents' },
  { id: 'mosses', label: 'Mosses' },
  { id: 'fungi', label: 'Fungi' },
];

/* Climate — twelve benches, one day. Values are generated from the bench profile
   so the matrix stays internally consistent. */
export const BIOMES = [
  { name: 'Canopy', code: 'C1', base: 27.4, swing: 5.2, rh: 71 },
  { name: 'Understory', code: 'U4', base: 25.8, swing: 3.1, rh: 76 },
  { name: 'Fern gully', code: 'F1', base: 24.1, swing: 2.4, rh: 84 },
  { name: 'Moss wall', code: 'M1', base: 22.6, swing: 1.8, rh: 89 },
  { name: 'Epiphyte deck', code: 'E2', base: 26.3, swing: 4.6, rh: 68 },
  { name: 'Orchid bench', code: 'O3', base: 24.9, swing: 3.4, rh: 72 },
  { name: 'Vine rail', code: 'V2', base: 26.9, swing: 4.1, rh: 74 },
  { name: 'Wet room', code: 'W1', base: 25.2, swing: 1.6, rh: 92 },
  { name: 'Prop bench', code: 'P2', base: 26.1, swing: 2.2, rh: 80 },
  { name: 'Nursery', code: 'N1', base: 27.8, swing: 5.8, rh: 66 },
  { name: 'Cool room', code: 'K1', base: 18.4, swing: 1.2, rh: 61 },
  { name: 'Arid shelf', code: 'A4', base: 29.6, swing: 7.4, rh: 29 },
];

export const CLIMATE_NOTE =
  'Thermistors sit at leaf height on every bench, logged every hour. The cool room is deliberately out of family; the arid shelf is the only place in the glasshouse allowed to stay thirsty.';

export const SPOTLIGHTS = [
  {
    tag: '04:00 · Night purge',
    title: 'The roof opens for eleven minutes',
    body: 'Vents crack at four, cold hill air falls through the canopy, and the wet room drops three degrees. It is the only reason the epiphytes set flower instead of rot.',
  },
  {
    tag: 'MONSOON · Jun–Sep',
    title: 'Rain is harvested, not piped',
    body: 'Every roof channel feeds the 9,000-litre cistern under the pour bench. Last monsoon we took 41,200 litres and drew 600 from the town line.',
  },
  {
    tag: 'BENCH M3 · Sheet moss',
    title: 'A carpet with a job',
    body: 'The moss wall holds humidity against the north glass. When the misters fail — twice this year — the moss carries the fern gully for a day and a half.',
  },
  {
    tag: 'ANNUAL · Spore census',
    title: 'Counting what you cannot see',
    body: 'Once a year we swab forty surfaces and plate them. This year: 46 cultures, nine new to the glasshouse, one that ate a petri dish and was asked to leave.',
  },
  {
    tag: 'T2 · Fiddlehead watch',
    title: 'One centimetre a day',
    body: 'The tree fern unrolls on camera at noon. Since 2021 the archive has logged 1,340 days of coil, and exactly one day it went backwards.',
  },
];

export const FAQ = [
  {
    q: 'What does adopting a specimen actually pay for?',
    a: 'The plant stays here. Your yearly contribution covers its bench space, its rainwater and its share of the mist plant — about ₹1,800 for a small accession. You get its climate log, its felt twin if you ask for one, and the right to visit it.',
  },
  {
    q: 'Can I take the plant home instead?',
    a: 'No. The archive is a living collection, not a shop. We do sell propagated cuttings twice a year from the prop bench, and those are listed on the specimens page when they are ready.',
  },
  {
    q: 'How is the wool twin made?',
    a: 'Needle-felted from dyed corridale over a wire armature, at roughly 1:3 scale, by two people who have been doing this since 2018. It is a portrait, not a replica — the stitch count follows the leaf count on the day it was made.',
  },
  {
    q: 'What happens if my specimen dies?',
    a: 'We tell you the same week. The accession number is retired, a felt-only record replaces the living one in the archive, and your adoption transfers to the next plant on its bench unless you say otherwise.',
  },
  {
    q: 'When can I visit?',
    a: 'Thursday to Sunday, 09:00–16:00, by appointment. The wet room is closed during the night purge and the cool room is closed in December. Visits last about an hour and end with tea on the pour bench.',
  },
];

export const ADOPT_IDS = ['clarinervium', 'staghorn', 'ludisia', 'echeveria', 'treefern', 'cushionmoss'];

export const PRICE = {
  base: 1800,
  woolTwin: 650,
  letters: 300,
  visit: 900,
  perCareVisit: 400,
  currency: '₹',
};

export const READINGS = [61, 63, 66, 64, 68, 71, 69, 72, 70, 68, 67, 69, 72, 74, 71, 69, 68, 70, 73, 75, 72, 70, 68, 69];
