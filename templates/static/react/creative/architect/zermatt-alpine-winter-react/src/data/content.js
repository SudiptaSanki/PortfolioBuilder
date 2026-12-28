/* --------------------------------------------------------------------------
   Zermatt & Ice — Alpine Architecture & Glacial Engineering · 2,588 m
   Single content source. Every photograph is a verified Pexels image pinned
   with &fm=jpg (Pexels serves AVIF to Chrome unless fm=jpg is forced), and the
   two foreground cut-outs are local rembg WebP files in /public.
   -------------------------------------------------------------------------- */

export const PHOTOS = {
  hero: 34192223,            // Matterhorn snow peak — L1 hero plate
  compare: 6552568,          // modern timber houses in snowy forest — paint-reveal survey
  'p-glacier-vault': 26690658,   // flooded blue ice cave
  'p-chalet-bianca': 4969837,    // snow-covered chalet below the Matterhorn
  'p-gornergrat': 20367493,      // Gornergrat observatory with Matterhorn
  'p-gondola': 32733087,         // cable car over snowy Swiss slope
  'p-ice-tunnel': 27080018,      // blue ice cave formations
  'p-refuge': 38606146,          // alpine hut at twilight
  'p-aframe': 6550305,           // warmly lit A-frame in deep snow
  'p-timber-row': 12932834,      // contemporary timber cabin on snowy hill
  'p-frozen-falls': 41201355,    // frozen waterfall with icicles
  'p-shelter': 32654475,         // illuminated night shelter on snowy slope
  'p-lake-overlook': 28624220,   // glacier tongue and lake
  'p-train-depot': 35093469,     // red Gornergrat train in snowy landscape
  'x-skier': 36638158,           // skier carving a turn
  'x-cabin-night': 31299067,     // snowy cabin glowing at night
  'x-matterhorn-wide': 36052159, // Matterhorn winter panorama
  'x-cablecar': 36097091         // red cable car against frost-covered forest
};

export function photo(key, w = 1200) {
  const id = PHOTOS[key];
  if (!id) return '';
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;
}

export const NAV = [
  { id: 'home', no: '01', label: 'Base Camp', route: '#/' },
  { id: 'projects', no: '02', label: 'Projects', route: '#/projects' },
  { id: 'lab', no: '03', label: 'Snow-Lab', route: '#/lab' },
  { id: 'bookings', no: '04', label: 'Lodge', route: '#/bookings' }
];

export const CATEGORIES = [
  { id: 'all', label: 'All sites' },
  { id: 'glacier', label: 'Glacier & ice' },
  { id: 'lodging', label: 'Lodging' },
  { id: 'transit', label: 'Transit' },
  { id: 'summit', label: 'Summit & science' },
  { id: 'public', label: 'Public terrain' }
];

/* Twelve built works above the tree line. Each carries a real Pexels photo. */
export const PROJECTS = [
  {
    slug: 'glacier-vault-aletsch',
    no: '01',
    title: 'Aletsch Glacier Vault',
    place: 'Grosser Aletsch · 3,240 m',
    category: 'glacier',
    year: '2025',
    photoKey: 'p-glacier-vault',
    photoPos: '50% 48%',
    structure: 'Sprayed ice-concrete shell + ETFE inner liner',
    footprint: '1,180 m²',
    snowLoad: '4.6 kN/m²',
    capacity: 'Visitor centre · 220 / hour',
    summary:
      'A visitor vault milled into the flank of the Great Aletsch. The outer shell is sprayed against a chilled formwork so the ice itself becomes the first structural layer; the ETFE liner keeps the gallery at −2 °C through July.',
    tags: ['ice', 'visitor centre', 'aletsch', 'cave', 'vault', 'glacier', 'eton']
  },
  {
    slug: 'chalet-bianca',
    no: '02',
    title: 'Chalet Bianca',
    place: 'Findel · 2,410 m',
    category: 'lodging',
    year: '2024',
    photoKey: 'p-chalet-bianca',
    photoPos: '50% 55%',
    structure: 'Larch post-and-beam on a split-stone plinth',
    footprint: '410 m²',
    snowLoad: '3.4 kN/m²',
    capacity: '6 suites · 14 beds',
    summary:
      'Six suites and a long communal table for a mountaineering family. The larch frame was cut in the Valais and left unplaned; a stone plinth lifts the timber clear of the 1.4 m frost line and the snow that piles against the north wall each January.',
    tags: ['chalet', 'lodge', 'larch', 'suites', 'findel', 'timber', 'hotel']
  },
  {
    slug: 'gornergrat-observatory',
    no: '03',
    title: 'Gornergrat Summit Observatory',
    place: 'Gornergrat · 3,089 m',
    category: 'summit',
    year: '2023',
    photoKey: 'p-gornergrat',
    photoPos: '50% 62%',
    structure: 'Rammed concrete drum + titanium dome',
    footprint: '890 m²',
    snowLoad: '5.2 kN/m²',
    capacity: 'Research · 40 seats',
    summary:
      'A high-altitude weather and glacier observation post added to the 1906 hotel terrace. The drum is rammed from local gneiss spoil; the dome rides on a heated sill so rime never locks the shutter.',
    tags: ['observatory', 'summit', 'research', 'dome', 'gornergrat', 'science', 'weather']
  },
  {
    slug: 'riffelalp-gondola',
    no: '04',
    title: 'Riffelalp Sky Gondola',
    place: 'Riffelalp · 2,222 m',
    category: 'transit',
    year: '2025',
    photoKey: 'p-gondola',
    photoPos: '50% 50%',
    structure: 'Weathering-steel terminal + cable saddle',
    footprint: '640 m²',
    snowLoad: '3.0 kN/m²',
    capacity: '2,400 p/h · 26 cabins',
    summary:
      'A two-storey lift terminal hung on the slope so the cable line clears the old forest road. The steel frame is left to rust to the colour of the larch belt; the ticket hall is heated only by the return of waste heat from the drive.',
    tags: ['gondola', 'cable car', 'lift', 'terminal', 'transit', 'riffelalp', 'ropeway']
  },
  {
    slug: 'eispalast-tunnel',
    no: '05',
    title: 'Eispalast Ice Tunnel',
    place: 'Matterhorn Glacier · 3,880 m',
    category: 'glacier',
    year: '2022',
    photoKey: 'p-ice-tunnel',
    photoPos: '50% 50%',
    structure: 'Milled ice rib + LED light field',
    footprint: '340 m loop',
    snowLoad: 'Ice surcharge · 0.9 MPa',
    capacity: 'Gallery · 90 m loop',
    summary:
      'A ninety-metre gallery re-cut each September inside the Matterhorn glacier. Compressed air and a thermally insulated light field slow the annual closure of the roof, and the ice is graded to read cyan through the entire loop.',
    tags: ['ice cave', 'tunnel', 'gallery', 'glacier', 'matterhorn', 'eispalast', 'ice']
  },
  {
    slug: 'hornli-refuge',
    no: '06',
    title: 'Hörnli Ridge Refuge',
    place: 'Hörnli · 3,260 m',
    category: 'summit',
    year: '2021',
    photoKey: 'p-refuge',
    photoPos: '50% 58%',
    structure: 'Precast anchors + larch capsule',
    footprint: '260 m²',
    snowLoad: '5.8 kN/m²',
    capacity: '24 climbers',
    summary:
      'A twenty-four-bunk refuge bolted to the Hörnli ridge for climbers waiting on a weather window. Sixteen anchors tie the capsule to the gneiss, and the leeward roof is shaped as an aerofoil so spindrift is carried over the dormitory.',
    tags: ['refuge', 'hut', 'climbers', 'hostel', 'hornli', 'ridge', 'capsule', 'mountain hut']
  },
  {
    slug: 'nocturne-aframe',
    no: '07',
    title: 'Nocturne A-Frame',
    place: 'Täsch · 1,940 m',
    category: 'lodging',
    year: '2026',
    photoKey: 'p-aframe',
    photoPos: '50% 45%',
    structure: 'Cross-laminated timber A-frame, 54° pitch',
    footprint: '185 m²',
    snowLoad: '2.6 kN/m²',
    capacity: '2 guests · one loft',
    summary:
      'A single loft for two, folded into a 54° cross-laminated A-frame. The steep pitch sheds 2.6 kN/m² of snow without a single dormer, and a narrow slot of glazing runs the full length of the ridge to catch first light on the Matterhorn.',
    tags: ['a-frame', 'cabin', 'night', 'clt', 'taesch', 'loft', 'retreat', 'nocturne']
  },
  {
    slug: 'zermatt-timber-row',
    no: '08',
    title: 'Zermatt Timber Row',
    place: 'Zermatt · 1,620 m',
    category: 'lodging',
    year: '2024',
    photoKey: 'p-timber-row',
    photoPos: '50% 52%',
    structure: 'Glulam frame + charred larch rainscreen',
    footprint: '720 m²',
    snowLoad: '2.2 kN/m²',
    capacity: '3 houses · 12 beds',
    summary:
      'Three narrow gabled houses stepping up a hillside in the village fabric. The glulam frames are exposed inside; the rainscreen is charred larch that greys to match the old barns by the second winter.',
    tags: ['timber', 'houses', 'glulam', 'village', 'row', 'larch', 'zermatt', 'homes']
  },
  {
    slug: 'frozen-falls-walk',
    no: '09',
    title: 'Frozen Falls Walk',
    place: 'Breitmatten · 2,150 m',
    category: 'public',
    year: '2023',
    photoKey: 'p-frozen-falls',
    photoPos: '50% 42%',
    structure: 'Corten catwalk + cable net',
    footprint: '1.2 km',
    snowLoad: '2.8 kN/m²',
    capacity: '4 viewing decks',
    summary:
      'A winter-only catwalk tracing the spray zone of a frozen waterfall. Corten treads sit on a cable net anchored eight metres into the cliff so ice fall passes beneath, and four cantilevered decks pause visitors at the ice curtain.',
    tags: ['waterfall', 'ice', 'catwalk', 'walk', 'viewing', 'frozen', 'public', 'trail']
  },
  {
    slug: 'trift-night-shelter',
    no: '10',
    title: 'Trift Night Shelter',
    place: 'Trift · 2,760 m',
    category: 'summit',
    year: '2022',
    photoKey: 'p-shelter',
    photoPos: '50% 55%',
    structure: 'Stone bunker + larch canopy',
    footprint: '150 m²',
    snowLoad: '4.9 kN/m²',
    capacity: 'Emergency · 10 bunks',
    summary:
      'An emergency shelter on the high traverse, buried into the slope so only the larch canopy and a sliver of lamp light show at night. Inside, ten bunks, a snow-melt stove and a radio that reaches the valley in any weather.',
    tags: ['shelter', 'night', 'emergency', 'bunker', 'trift', 'canopy', 'hut']
  },
  {
    slug: 'glacier-lake-overlook',
    no: '11',
    title: 'Glacier Lake Overlook',
    place: 'Findelgletscher · 2,980 m',
    category: 'public',
    year: '2026',
    photoKey: 'p-lake-overlook',
    photoPos: '50% 55%',
    structure: 'Cantilevered steel + laminated glass deck',
    footprint: '420 m²',
    snowLoad: '4.4 kN/m²',
    capacity: 'Deck · 80 standing',
    summary:
      'A glass-and-steel deck cantilevered twelve metres over the meltwater lake that the Findel glacier leaves behind. The deck is surveyed each spring against the retreating ice and re-anchored where the moraine has slumped.',
    tags: ['glacier', 'lake', 'deck', 'overlook', 'cantilever', 'viewpoint', 'findel']
  },
  {
    slug: 'cog-line-depot',
    no: '12',
    title: 'Gornergrat Cog Line Depot',
    place: 'Gornergrat · 3,089 m',
    category: 'transit',
    year: '2024',
    photoKey: 'p-train-depot',
    photoPos: '50% 52%',
    structure: 'Rubble-concrete arch + steel shed',
    footprint: '1,950 m²',
    snowLoad: '5.0 kN/m²',
    capacity: '6 trains · 4 tracks',
    summary:
      'A maintenance hall for the red cog trains of the Gornergrat line. Four tracks enter beneath a rubble-concrete arch; the shed roof carries 5 kN/m² of snow and a heated trough that keeps the rack rail clear of ice.',
    tags: ['train', 'railway', 'cog', 'depot', 'gornergrat', 'transit', 'shed', 'red train']
  }
];

export const LEDGER = [
  {
    no: '01',
    service: 'Glacier vaults & ice galleries',
    band: '2,800 – 4,200 m',
    standard: 'SIA 261 · EN 1991-1-3',
    note: 'Ice surcharge · thermal liner'
  },
  {
    no: '02',
    service: 'Summit stations & observatories',
    band: '3,000 – 4,500 m',
    standard: 'SIA 261 · ISO 4354',
    note: 'Rime, spindrift, wind uplift'
  },
  {
    no: '03',
    service: 'Alpine lodges & timber houses',
    band: '1,600 – 2,800 m',
    standard: 'SIA 265 · EN 338',
    note: 'Larch, glulam, stone plinths'
  },
  {
    no: '04',
    service: 'Ropeway & gondola terminals',
    band: '1,800 – 3,800 m',
    standard: 'EN 12930 · CEN 190',
    note: 'Cable saddle loads · drive heat'
  },
  {
    no: '05',
    service: 'Permafrost foundations & anchors',
    band: '2,400 – 4,000 m',
    standard: 'SIA 267 · EA-PSY',
    note: 'Thermosyphons · frost depth'
  },
  {
    no: '06',
    service: 'Snow retention & avalanche works',
    band: '1,800 – 3,200 m',
    standard: 'EN 1991-1-3 · SLF',
    note: 'Drift factors · 3.4 kN/m² base'
  },
  {
    no: '07',
    service: 'Interiors at altitude',
    band: '2,000 – 3,600 m',
    standard: 'Minergie-A · SNBS',
    note: 'Air-tightness · low-oxygen comfort'
  }
];

export const MANIFESTO = [
  {
    no: '01',
    title: 'Build with the snow, not against it',
    body:
      'Roof pitches, drift shadows and door thresholds are drawn from the February snowpack, not from a catalogue. Every section starts with a winter photograph of the site.'
  },
  {
    no: '02',
    title: 'Weight what the mountain gives',
    body:
      'Local gneiss, larch felled in the valley, and ice itself as a structural skin. What cannot be carried up the 2,000 m line should not be specified.'
  },
  {
    no: '03',
    title: 'Design for a moving snowline',
    body:
      'The 0 °C isotherm climbs every decade. Foundations, anchors and decks are surveyed each spring and detailed so they can be re-pinned, lifted or moved when the ice retreats.'
  }
];

export const FAQ = [
  {
    q: 'When is the Ice Loft lodge open?',
    a: 'The lodge hosts guests from 1 November to 30 April each winter season. Summer visits are limited to research guests at the observatory quarters (15 June – 30 September).'
  },
  {
    q: 'How do we reach the studio and lodge?',
    a: 'Zermatt is car-free. Take the Matterhorn Gotthard Bahn from Visp or Brig, or leave the car in Täsch and take the shuttle train. From the village, the Winkelmatten funicular brings you within 400 m of the Ice Loft; the last stretch is on foot or by e-vehicle.'
  },
  {
    q: 'Is 2,410 m safe for a short stay?',
    a: 'The air at the Ice Loft carries roughly a quarter less oxygen than at sea level. Guests who are pregnant, have heart or lung conditions, or have been unwell should speak to a doctor first. We keep every suite at 20 °C with mechanical ventilation and a pulse oximeter in each room.'
  },
  {
    q: 'Can you build on permafrost?',
    a: 'Yes — with monitoring. We anchor into bedrock where it is reachable, use thermosyphons to keep the permafrost frozen under heated volumes, and install temperature strings so the survey can be repeated each spring.'
  },
  {
    q: 'When do winter commissions start on site?',
    a: 'Survey work runs December to April while snow defines the loads; construction windows are June to October. A commission booked in winter typically breaks ground the following summer.'
  },
  {
    q: 'What happens if the weather closes the road?',
    a: 'If the railway or funicular is closed for more than 24 hours of your stay, nights affected are re-dated at no cost or refunded in full. We lodge every booking with the valley weather office and send an alert 24 hours ahead.'
  }
];

export const STAYS = [
  {
    id: 'ice-loft',
    name: 'The Ice Loft',
    altitude: '2,410 m',
    beds: '2 suites',
    rate: 'CHF 420 / night',
    maxGuests: 4,
    note: '400 m above Winkelmatten — wood stove, south balcony facing the Matterhorn.'
  },
  {
    id: 'trift-hut',
    name: 'Trift Hut',
    altitude: '2,760 m',
    beds: 'dormitory bunks',
    rate: 'CHF 260 / night',
    maxGuests: 6,
    note: 'A night on the high traverse — guided access, snow-melt stove, radio to the valley.'
  },
  {
    id: 'observatory-quarters',
    name: 'Observatory Quarters',
    altitude: '3,089 m',
    beds: '2 twin rooms',
    rate: 'CHF 190 / night',
    maxGuests: 2,
    note: 'Research bunk beside the dome — morning readings with the weather team, winter only.'
  }
];

/* Lab exposure classes (roof exposure coefficient Ce, EN 1991-1-3 §5.2) */
export const EXPOSURE = [
  { id: 'sheltered', label: 'Sheltered valley', ce: 0.85, drift: 0.3, note: 'Lee of ridge, forest belt' },
  { id: 'open', label: 'Open slope', ce: 1.0, drift: 1.0, note: 'Exposed meadow or moraine' },
  { id: 'ridge', label: 'Exposed ridge', ce: 1.3, drift: 1.75, note: 'Wind-scoured crest, lee drift' }
];

export const LAB_DEFAULTS = {
  elevation: 2588,
  pitch: 38,
  depth: 2.4,
  exposure: 'open',
  temp: -9,
  u: 0.16
};

export const LAB_PRESETS = [
  {
    id: 'dec-solstice',
    label: 'Dec Solstice',
    hint: '21 Dec · first snow',
    values: { elevation: 2588, pitch: 42, depth: 1.9, exposure: 'open', temp: -12, u: 0.14 }
  },
  {
    id: 'jan-deep',
    label: 'Jan Deep Winter',
    hint: '20 Jan · peak snowpack',
    values: { elevation: 2588, pitch: 38, depth: 2.8, exposure: 'ridge', temp: -16, u: 0.14 }
  },
  {
    id: 'mar-fohn',
    label: 'Mar Föhn',
    hint: '15 Mar · warm wind',
    values: { elevation: 2588, pitch: 34, depth: 2.1, exposure: 'ridge', temp: -3, u: 0.18 }
  },
  {
    id: 'apr-melt',
    label: 'Apr Melt',
    hint: '20 Apr · isothermal snow',
    values: { elevation: 2588, pitch: 30, depth: 1.2, exposure: 'open', temp: 1, u: 0.2 }
  }
];

/* Extreme ranges for the lab controls */
export const LAB_RANGE = {
  elevation: [1600, 4480, 10],
  pitch: [15, 60, 1],
  depth: [0.5, 4.0, 0.05],
  temp: [-20, 4, 0.5],
  u: [0.10, 0.40, 0.01]
};

export const TICKER = [
  'Glacier vaults',
  'Summit stations',
  'Timber at altitude',
  'Snow-load modelling',
  'Permafrost anchors',
  'Gondola transit',
  'Ice galleries',
  '2,588 metres above sea level'
];
