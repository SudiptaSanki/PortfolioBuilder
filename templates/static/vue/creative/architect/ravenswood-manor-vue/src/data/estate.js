// Ravenswood Estate — all editorial content lives here.
// Every name, date, ledger transcription and figure is original fictional copy
// written for this template. Nothing in this file refers to a real place.

export const EMAIL = 'archive@ravenswood.example'

export const ROOMS = [
  {
    id: 'foyer',
    index: 0,
    numeral: 'I',
    label: 'Foyer',
    proper: 'The Arrival Hall',
    blurb: 'Checker marble, a fluted colonnade and the Keeper’s Seal above the niche — the estate’s formal threshold.',
    detail: 'Entered from the east terrace. A single arched niche closes the hall; the colonnade carries the ceiling on eight fluted sandstone columns.',
    x: 0,
    clueIds: ['seal', 'key'],
  },
  {
    id: 'library',
    index: 1,
    numeral: 'II',
    label: 'Library',
    proper: 'The Long Library',
    blurb: 'Nine bays of walnut shelving, a moonlit arched window and the surveyor’s astrolabe on the reading table.',
    detail: 'Fitted 1897–1900. The window faces the mill stream; the tide-mark on its sill records the flood of November 1911.',
    x: 14.8,
    clueIds: ['astrolabe', 'ledger'],
  },
  {
    id: 'conservatory',
    index: 2,
    numeral: 'III',
    label: 'Conservatory',
    proper: 'The Glasshouse',
    blurb: 'An iron-and-glass vault rebuilt in 1926, planted with palms, ferns and citrus around the solstice orrery.',
    detail: 'The ridge runs east to west so the brass moon of the orrery crosses the roof glass on the shortest night of the year.',
    x: 29.6,
    clueIds: ['orrery'],
  },
  {
    id: 'study',
    index: 3,
    numeral: 'IV',
    label: 'Study',
    proper: 'The Cartographer’s Study',
    blurb: 'Panelled walnut, a working hearth and the 1903 estate map still under glass, with the surveyor’s sextant beside it.',
    detail: 'The smallest room in the enfilade and the warmest. Two surveys were made from this table; their plans disagree by nine feet.',
    x: 44.4,
    clueIds: ['sextant'],
  },
]

// Six glowing brass artifacts in the 3D enfilade. Each opens a ledger clue.
export const CLUES = [
  {
    id: 'seal',
    room: 'foyer',
    name: 'The Keeper’s Seal',
    material: 'Cast brass, 1894',
    folio: 'Ledger I · folio 4',
    lines: [
      'Laid this fourth day of October, 1894.',
      'The first Keeper sets his seal above the arch,',
      'that every room beyond be numbered and kept.',
    ],
    reading:
      'The raven-and-key seal was cast from the original foundation hinge. Conservators note that the beak points to true north rather than magnetic north, which suggests the surveyor, not the founder, approved the final cast.',
    dossier: 'arrival-hall',
  },
  {
    id: 'key',
    room: 'foyer',
    name: 'The Threshold Key',
    material: 'Brass and wrought iron, 1894',
    folio: 'Ledger I · folio 11',
    lines: [
      'One key for the east door, cut to match the west.',
      'It has not turned since the flood of 1911.',
      'The lock itself was lifted and laid in the cellar.',
    ],
    reading:
      'The bit carries a second, finer cut — most likely a false ward added to confuse a copyist. The key was found in a writing desk during the 1988 restoration and set under glass beside the hall table, where the brass keeps its tone.',
    dossier: 'arrival-hall',
  },
  {
    id: 'astrolabe',
    room: 'library',
    name: 'The Meridian Astrolabe',
    material: 'Brass with a blued-steel alidade, 1896',
    folio: 'Ledger II · folio 23',
    lines: [
      'Set at 51 degrees 36 minutes north, the astrolabe',
      'was used to align the library with the solstice sun.',
      'The ninth shelf is false.',
    ],
    reading:
      'The instrument is signed by an Edinburgh maker and still turns on its original pin. Its rete is set to a latitude that places Ravenswood some distance from where the house actually stands — a deliberate error, conservators believe, meant to disguise the true alignment of the room.',
    dossier: 'long-library',
  },
  {
    id: 'ledger',
    room: 'library',
    name: 'The Drowned Ledger',
    material: 'Vellum, oak-gall ink, brass corners, 1911',
    folio: 'Ledger II · folio 41',
    lines: [
      'Water reached the fourth shelf in November 1911.',
      'Nine volumes were dried above the kitchen stove;',
      'this one was left in the window to remember the height.',
    ],
    reading:
      'The tide-mark runs through folio 41, where the librarian recorded the loss of nine volumes and the salvage of thirty-one. The text is still legible below the stain; above it, the oak-gall ink has faded to a pale ghost.',
    dossier: 'long-library',
  },
  {
    id: 'orrery',
    room: 'conservatory',
    name: 'The Solstice Orrery',
    material: 'Brass, blued steel and walnut, 1926',
    folio: 'Ledger III · folio 58',
    lines: [
      'The orrery turns once each minute, set so that the',
      'brass moon crosses the glasshouse roof on the',
      'shortest night of the year.',
    ],
    reading:
      'Built as the centrepiece of the rebuilt glasshouse, the orrery’s nine rings reproduce the planets known in 1926. Its sun is a hollow amber glass bead, first lit by candle and later by a single filament lamp that still glows today.',
    dossier: 'glasshouse',
  },
  {
    id: 'sextant',
    room: 'study',
    name: 'The Cartographer’s Sextant',
    material: 'Brass, silver mirrors, ebony handle, 1903',
    folio: 'Ledger IV · folio 72',
    lines: [
      'With this sextant the estate was measured twice:',
      'once from the roof, once from the vault.',
      'The two plans disagree by nine feet.',
    ],
    reading:
      'The index arm is engraved with a nine-foot correction. The 1903 survey maps show a service passage running east from the study; no passage has ever been found. The discrepancy remains the estate’s favourite unsolved question.',
    dossier: 'map-room',
  },
]

// Six room-indexed archival dossiers, opened as native <dialog> sheets.
export const DOSSIERS = [
  {
    id: 'arrival-hall',
    folio: 'I',
    room: 'foyer',
    roomLabel: 'Foyer',
    title: 'Arrival Hall & Colonnade',
    built: '1894–1897',
    style: 'Arts & Crafts baronial',
    status: { label: 'Stable — monitored monthly', tone: 'stable' },
    restoration: 86,
    summary: 'The entrance block, checker-marble floor and eight-column sandstone colonnade carried on the 1894 foundation plan.',
    provenance: [
      'Laid out by the founder with a single instruction — that the house be entered slowly. The hall closes on a tall arched niche and turns east into the library, setting the enfilade that every later room follows. The checker floor of blue-black slate and Hopton limestone was relaid in 1961 using stone salvaged from the west terrace.',
      'The colonnade’s fluted columns are solid sandstone cut on site, finished with lime-plaster capitals. Two wall sconces, the chandelier ring and the brass crest above the niche are original to the room.',
    ],
    programme: [
      { phase: 'Re-point north colonnade', state: 'Complete · autumn 2025' },
      { phase: 'Wax slate checker field', state: 'Complete · spring 2026' },
      { phase: 'Rewire chandelier ring to warm LED', state: 'In progress · 70%' },
      { phase: 'Stabilise plaster at arch springers', state: 'Scheduled · spring 2027' },
    ],
    materials: [
      { name: 'Blue-black slate', hex: '#18232E' },
      { name: 'Hopton limestone', hex: '#B9C0C6' },
      { name: 'Lime plaster', hex: '#3D4855' },
      { name: 'Cast brass', hex: '#C98B3E' },
    ],
    clue: 'seal',
    plan: {
      highlight: 'arrival',
      caption: 'Ground-floor plan — entrance block, checker field and the east arch to the library.',
      notes: ['8 sandstone columns', 'Niche 3.2 m × 4.5 m', 'Checker field 13.4 × 10 m'],
    },
  },
  {
    id: 'long-library',
    folio: 'II',
    room: 'library',
    roomLabel: 'Library',
    title: 'The Long Library',
    built: '1897–1900',
    style: 'Jacobean revival',
    status: { label: 'Active restoration', tone: 'active' },
    restoration: 68,
    summary: 'Nine bays of walnut shelving, a moonlit arched window and the estate’s collection of maps, ledgers and bound surveys.',
    provenance: [
      'Fitted between 1897 and 1900 by estate joiners working walnut felled on the north slope. Nine bays of shelving wrap three walls, leaving the south window clear — a tall arch of leaded glass that faces the mill stream.',
      'The window sill still carries the tide-mark of November 1911, when the stream breached the library doors. The reading table, rolling ladder and globe are all recorded in the 1900 fitting inventory.',
    ],
    programme: [
      { phase: 'Lift and treat window sill', state: 'Complete · summer 2024' },
      { phase: 'Stabilise starling damage, bay 4', state: 'Complete · winter 2025' },
      { phase: 'Re-house 312 bound ledgers', state: 'In progress · 64%' },
      { phase: 'Re-glaze leaded window lights', state: 'Scheduled · 2027' },
    ],
    materials: [
      { name: 'Oiled walnut', hex: '#4A3122' },
      { name: 'Verdigris glass', hex: '#3A7D74' },
      { name: 'Vellum', hex: '#D8D2C4' },
      { name: 'Brass corners', hex: '#C98B3E' },
    ],
    clue: 'astrolabe',
    plan: {
      highlight: 'library',
      caption: 'Ground-floor plan — nine shelving bays around the reading table and arched window.',
      notes: ['9 walnut bays', 'Window arch 2.6 m', 'Table 3.0 × 1.15 m'],
    },
  },
  {
    id: 'glasshouse',
    folio: 'III',
    room: 'conservatory',
    roomLabel: 'Conservatory',
    title: 'The Glasshouse & Orangery',
    built: '1901 · rebuilt 1926',
    style: 'Edwardian iron & glass',
    status: { label: 'Active restoration', tone: 'active' },
    restoration: 74,
    summary: 'A vaulted iron-and-glass roof over a stone plinth, planted with palms, ferns and citrus around the solstice orrery.',
    provenance: [
      'The first orangery of 1901 lost its roof in a winter storm; the iron-and-glass vault that replaced it in 1926 was engineering of a lighter hand — 26 wrought-iron ribs carried on a stone plinth just over a metre high.',
      'The planting today follows the 1926 order book: Kentia palms, lemon trees in terracotta, and ferns along the cool north wall. The central urn marks the axis on which the orrery was set.',
    ],
    programme: [
      { phase: 'Re-putty ridge glazing bars', state: 'Complete · spring 2025' },
      { phase: 'Survey corrosion of ribs 7–14', state: 'Complete · autumn 2025' },
      { phase: 'Replace 41 glass panes', state: 'In progress · 74%' },
      { phase: 'Restore flagstone joints & drainage', state: 'Scheduled · 2027' },
    ],
    materials: [
      { name: 'Wrought iron', hex: '#2C3742' },
      { name: 'Reed-green glass', hex: '#3A7D74' },
      { name: 'York flagstone', hex: '#565E58' },
      { name: 'Terracotta', hex: '#9E3339' },
    ],
    clue: 'orrery',
    plan: {
      highlight: 'glasshouse',
      caption: 'Ground-floor plan — vaulted glasshouse with the orrery on the central axis.',
      notes: ['26 iron ribs', 'Ridge 6.5 m', 'Plate 4.4 m'],
    },
  },
  {
    id: 'map-room',
    folio: 'IV',
    room: 'study',
    roomLabel: 'Study',
    title: 'The Cartographer’s Study',
    built: '1902–1903',
    style: 'Edwardian walnut panelling',
    status: { label: 'Stable — monitored quarterly', tone: 'stable' },
    restoration: 91,
    summary: 'The smallest room in the enfilade: raised walnut panelling, a marble hearth and the 1903 estate map under glass.',
    provenance: [
      'Built for the estate surveyor, the study was panelled in walnut to keep the room warm through long winter surveys. The hearth is local grey marble on a brick core; the map table is a single slab of oiled oak.',
      'The 1903 map beneath the glass is drawn on linen-backed paper and still annotated in the surveyor’s hand. It shows a service passage running east — a passage no survey since has been able to find.',
    ],
    programme: [
      { phase: 'Consolidate walnut panelling', state: 'Complete · 2024' },
      { phase: 'Re-line hearth flue', state: 'Complete · winter 2025' },
      { phase: 'Encapsulate 1903 map in low-reflectance glass', state: 'Complete · spring 2026' },
      { phase: 'Annual wax and grain check', state: 'Routine · next spring 2027' },
    ],
    materials: [
      { name: 'Dark walnut', hex: '#3A2A20' },
      { name: 'Grey marble', hex: '#8D96A0' },
      { name: 'Map linen', hex: '#CDB98F' },
      { name: 'Wax crimson wool', hex: '#9E3339' },
    ],
    clue: 'sextant',
    plan: {
      highlight: 'study',
      caption: 'Ground-floor plan — panelled study with hearth, map table and the disputed east passage.',
      notes: ['Hearth 2.2 m', 'Map table 2.6 × 1.5 m', 'East passage: unlocated'],
    },
  },
  {
    id: 'service-wing',
    folio: 'V',
    room: null,
    roomLabel: 'Estate',
    title: 'Service Wing & Cellars',
    built: '1894 · extended 1908',
    style: 'Utility brick & slate',
    status: { label: 'Closed — survey required', tone: 'closed' },
    restoration: 32,
    summary: 'Kitchen passages, wine cellars and the well that once fed the house — documented, but not yet on the public route.',
    provenance: [
      'The service wing runs north from the hall, a plain brick range of kitchens, sculleries and stores that kept the enfilade quiet. Twelve stone steps descend to the cellars under a barrel-vault of hand-made brick.',
      'The well at the west cellar head supplied the house until 1938. The 1911 flood filled the lower cellar with silt; the threshold key’s lock is believed to be stored there still.',
    ],
    programme: [
      { phase: 'Clear lower cellar silt', state: 'Complete · 2023' },
      { phase: 'Lime-wash brick vault', state: 'In progress · 32%' },
      { phase: 'Make safe well head', state: 'Scheduled · 2026–27' },
      { phase: 'Condition survey & opening route', state: 'Awaiting grant decision' },
    ],
    materials: [
      { name: 'Hand-made brick', hex: '#8A4B3A' },
      { name: 'Welsh slate', hex: '#2E3A45' },
      { name: 'Oak post', hex: '#4A3626' },
      { name: 'Black iron', hex: '#1E252D' },
    ],
    clue: null,
    plan: {
      highlight: 'service',
      caption: 'Ground-floor plan — service wing and cellars shown hatched, closed to visitors.',
      notes: ['12 cellar steps', 'Well, 14 m depth', '280 m² floor area'],
    },
  },
  {
    id: 'roof-lanterns',
    folio: 'VI',
    room: null,
    roomLabel: 'Estate',
    title: 'Roof, Lanterns & Conservation Plan',
    built: '1894–2026 · survey',
    style: 'Whole-estate condition survey',
    status: { label: '2026 survey complete', tone: 'survey' },
    restoration: 57,
    summary: 'The 2026 condition survey: roofscapes, leadwork, sconce circuits and the five-year conservation plan for the whole estate.',
    provenance: [
      'The 2026 survey covered every roof slope, parapet and lantern circuit. Leadwork over the library is sound; the glasshouse ridges remain the estate’s most weather-exposed element. The hall chandelier, 22 wall sconces and 3 glasshouse lamps all sit on a single rewired circuit.',
      'Conservation is funded by a modest endowment, tour donations and an annual roof appeal. The plan below sets out the order of work, agreed by the Trust in March 2026.',
    ],
    programme: [
      { phase: 'Glasshouse glazing & ridge bars', state: '2026 · funded' },
      { phase: 'Library window lights', state: '2027 · funded' },
      { phase: 'Hall plaster & chandelier', state: '2027 · funded' },
      { phase: 'Service wing well head & route', state: '2028 · grant awaited' },
    ],
    materials: [
      { name: 'Milled lead', hex: '#5A6570' },
      { name: 'Sandstone', hex: '#8B9299' },
      { name: 'Crown glass', hex: '#7FA6B8' },
      { name: 'Lantern brass', hex: '#C98B3E' },
    ],
    clue: null,
    plan: {
      highlight: 'all',
      caption: 'Whole-estate plan — the four-room enfilade, service wing and lantern circuit highlighted.',
      notes: ['22 wall sconces', '3 glasshouse lamps', '1 chandelier ring'],
    },
  },
]

export const CHRONOLOGY = [
  {
    year: '1894',
    title: 'Foundation stone laid',
    body: 'The founder’s seal is set above the niche in the hall, and the first wing rises between the beech avenue and the mill stream.',
    tag: 'Stone',
  },
  {
    year: '1900',
    title: 'The Long Library opens',
    body: 'Nine bays of walnut shelving are fitted around the arched window. The ledger collection begins with fifty-two volumes.',
    tag: 'Walnut & paper',
  },
  {
    year: '1903',
    title: 'Cartographer’s wing completed',
    body: 'The study and map room are finished. The estate is surveyed twice — once from the roof, once from the vault — and the two plans disagree by nine feet.',
    tag: 'Survey',
  },
  {
    year: '1911',
    title: 'The November flood',
    body: 'The mill stream breaches the library doors. Thirty-one volumes are saved, nine are lost, and the tide-mark is left on the window sill.',
    tag: 'Water',
  },
  {
    year: '1926',
    title: 'Glasshouse rebuilt',
    body: 'A new iron-and-glass vault replaces the storm-damaged orangery, crowned by the brass solstice orrery on the central axis.',
    tag: 'Iron & glass',
  },
  {
    year: '1957',
    title: 'Bequeathed to the Trust',
    body: 'The last private keeper leaves Ravenswood to the Conservation Trust, with a founding endowment for its roofs.',
    tag: 'Trust',
  },
  {
    year: '1988',
    title: 'Lanterns rewired',
    body: 'The sconce circuit and chandelier ring are rewired by hand, and the threshold key is rediscovered in a writing desk.',
    tag: 'Brass',
  },
  {
    year: '2019',
    title: 'Digital survey begins',
    body: 'Laser measurement records every room, arch and stair. The interactive enfilade on this page is drawn from that survey.',
    tag: 'Survey',
  },
  {
    year: '2026',
    title: 'Dossiers opened to visitors',
    body: 'Six archival records and the five-year conservation plan are published, and small private tours resume on Thursday to Sunday evenings.',
    tag: 'Archive',
  },
]

export const TOUR = {
  title: 'Private tours',
  intro:
    'Ravenswood opens for small private tours on Thursday to Sunday evenings. Each visit follows the four-room enfilade with a conservation officer, then settles in the study to look at ledger items not on display.',
  facts: [
    { label: 'When', value: 'Thursday – Sunday · 18:30 and 20:00' },
    { label: 'Group size', value: 'One to eight visitors' },
    { label: 'Duration', value: 'About 90 minutes, seated pause in the study' },
    { label: 'Access', value: 'Ground floor step-free; the cellars are closed' },
    { label: 'Cost', value: 'Free; a suggested £12 donation supports the roof appeal' },
  ],
  routes: [
    'Full enfilade — all four rooms',
    'Foyer & Library',
    'Conservatory & Study',
    'Conservation study visit',
  ],
  reply: 'Requests are answered by the archive office within two working days.',
}

export const FACTS = {
  email: EMAIL,
  address: 'Ravenswood Estate, Mill Stream Lane — study and archive office on the ground floor',
  trust: 'Ravenswood Estate Conservation Trust',
  year: '2026',
}
