// Content model for Oskar Lindqvist's watchmaker's bench (Template #172).
// Every name, calibre, ledger entry, award and price is original fiction written for this
// template — no real maker, brand or person is referenced.

export const PERSON = {
  name: 'Oskar Lindqvist',
  short: 'O. Lindqvist',
  initials: 'OL',
  role: 'Independent watchmaker & movement restorer',
  studio: 'Werkstatt Lindqvist, Bern',
  email: 'bench@oskarlindqvist.example',
  refPrefix: 'OL-26-',
  shortBio:
    'I restore and finish mechanical movements in a narrow workshop off the Aarbergergasse in Bern — one calibre on the bench at a time, from a 1944 field watch brought back to 64 hours of power reserve to a single-axis tourbillon built for the Zytglogge’s 800th year.',
  availability:
    'The bench takes three commissions a season. Repair intake is open on Tuesdays and Thursdays, 9 to 17.',
};

// Six commissioned timepieces / calibres on the movement holder (centre of the desk).
// `beatHz` drives the 3D balance-wheel oscillation; `plate` keys the procedural plate texture.
export const CALIBRES = [
  {
    id: 'zytglogge',
    n: '01',
    calibre: 'Cal. OL-01',
    model: 'Zytglogge Observatory',
    type: 'Hand-wound single-axis tourbillon',
    jewels: 29,
    beat: '18,000 vph · 2.5 Hz',
    beatHz: 2.5,
    power: '96 h',
    caseSize: '41 mm · brushed steel',
    year: '2024',
    finish: 'Rhodium perlage · blued screws',
    plate: 'perlage',
    provenance:
      'Built for the Zytglogge tower’s 800th year and shown once at the Bern horological symposium. One of one, signed under the balance cock.',
    note: 'A single-axis tourbillon suspended beneath a hand-bevelled steel bridge. The cage turns once a minute while the main plate is snailed by hand, one overlapping circle at a time.',
    arch: [
      'Main plate — rhodium perlage, 214 hand-cut circles',
      'One-minute tourbillon cage, 0.31 g, three-arm steel',
      'Free-sprung balance, 18,000 vph, overcoil hairspring',
      '96-hour twin barrels in series',
    ],
    tone: { plate: '#c3cad0', ink: '#23342c', accent: '#2d588a', jewel: '#b52343' },
  },
  {
    id: 'aare',
    n: '02',
    calibre: 'Cal. OL-02',
    model: 'Aare Chronograph',
    type: 'Column-wheel chronograph',
    jewels: 27,
    beat: '28,800 vph · 4 Hz',
    beatHz: 4.0,
    power: '62 h',
    caseSize: '40 mm · steel with brass bezel',
    year: '2022',
    finish: 'Côtes de Genève · gilt wheels',
    plate: 'cotes',
    provenance:
      'Commissioned by a Bernese rowing club to time the Aare regatta. No. 3 of 8, engraved with the club’s three-wave oar mark.',
    note: 'A horizontal column-wheel chronograph with a vertical clutch and a brass bezel turned from the same billet as the club’s centenary trophy. The chronograph seconds hand snaps back to zero on a ruby-tipped hammer.',
    arch: [
      'Column wheel with twelve teeth, blued steel',
      'Horizontal clutch and brass escape wheel',
      'Côtes de Genève bridges, six stripes each',
      'Instant-reset heart cams, ruby-tipped hammer',
    ],
    tone: { plate: '#b4bcc4', ink: '#23342c', accent: '#c8a14b', jewel: '#b52343' },
  },
  {
    id: 'kornhaus',
    n: '03',
    calibre: 'Cal. OL-03',
    model: 'Kornhaus Perpetual',
    type: 'Perpetual calendar, hand-wound',
    jewels: 30,
    beat: '21,600 vph · 3 Hz',
    beatHz: 3.0,
    power: '84 h',
    caseSize: '39 mm · brushed steel',
    year: '2023',
    finish: 'Gilt plate · grained bridges',
    plate: 'gilt',
    provenance:
      'A private commission for a family of Bern grain merchants, delivered on the Kornhaus’s tercentenary. Leap-year cam set for 2024 through 2096.',
    note: 'A perpetual calendar that will not need correcting until 2100. The gilt main plate is frosted and grained by hand; the date lever is filed from a single piece of hardened steel.',
    arch: [
      'Gilt brass main plate, frost-grained',
      'Leap-year cam, 48-tooth, gold-capped',
      'Date, day and month star wheels on one bridge',
      '84-hour mainspring in a hand-turned barrel',
    ],
    tone: { plate: '#c8a14b', ink: '#23342c', accent: '#2d588a', jewel: '#b52343' },
  },
  {
    id: 'munster',
    n: '04',
    calibre: 'Cal. OL-04',
    model: 'Münster Minute Repeater',
    type: 'Minute repeater',
    jewels: 34,
    beat: '18,000 vph · 2.5 Hz',
    beatHz: 2.5,
    power: '58 h',
    caseSize: '40.5 mm · brushed steel',
    year: '2025',
    finish: 'Frosted steel · gold engraving',
    plate: 'frosted',
    provenance:
      'Won the silver Prix du Mouvement in 2025. Its two gongs are tuned to F♯ and A, the opening tones of the Berner Münster organ.',
    note: 'Two polished steel gongs and a governor that lets the hours, quarters and minutes ring clearly. Every lever of the striking train is finished with straight-grained bevelling.',
    arch: [
      'Governor with brass weights, 1.8 s per chime',
      'Two gongs tuned to F♯ and A',
      'Striking train with 11 ruby bearings',
      'Frosted steel plate, gold-filled engraving',
    ],
    tone: { plate: '#a8b2ba', ink: '#23342c', accent: '#c8a14b', jewel: '#b52343' },
  },
  {
    id: 'gurten',
    n: '05',
    calibre: 'Cal. OL-05',
    model: 'Gurten Field Watch',
    type: 'Restored manual calibre, 1944',
    jewels: 17,
    beat: '21,600 vph · 3 Hz',
    beatHz: 3.0,
    power: '64 h',
    caseSize: '38 mm · fixed steel bars',
    year: '1944 · restored 2021',
    finish: 'Patinated nickel · new steel pinions',
    plate: 'patina',
    provenance:
      'Found in a drawer on the Gurten with a snapped balance staff. Restored in 2021 — four parts turned from scratch and the original patina left untouched.',
    note: 'The honest one: a wartime field watch rebuilt to run as new without erasing its history. The plate keeps its stains; the staff, pinions and mainspring are new steel cut on an 8 mm lathe.',
    arch: [
      'New balance staff turned from 0.8 mm steel rod',
      'Three replacement pinions, cut on the 8 mm lathe',
      'Original patinated nickel plate, cleaned only',
      '64-hour mainspring, modern alloy in the old barrel',
    ],
    tone: { plate: '#9fa89f', ink: '#23342c', accent: '#b52343', jewel: '#b52343' },
  },
  {
    id: 'bundeshaus',
    n: '06',
    calibre: 'Cal. OL-06',
    model: 'Bundeshaus Dress Calibre',
    type: 'Hand-wound dress movement',
    jewels: 21,
    beat: '21,600 vph · 3 Hz',
    beatHz: 3.0,
    power: '72 h',
    caseSize: '36 mm · steel, onion crown',
    year: '1961 · restored 2020',
    finish: 'Blued steel plate · brass lettering',
    plate: 'blued',
    provenance:
      'Made in 1961 for a clerk of the Federal Palace and restored as a keepsake for his grandson. The blued plate was re-coloured in three passes over the alcohol flame.',
    note: 'A quiet dress calibre with a blued-steel plate and brass-filled lettering. The restoration kept the original bridges and added a modern balance spring for a steadier rate.',
    arch: [
      'Blued steel plate, three-pass heat colour',
      'Brass-filled engraving, hand-burnished',
      '17-tooth escape wheel, heat-blued',
      '72-hour power reserve after restoration',
    ],
    tone: { plate: '#31577f', ink: '#e8dfc8', accent: '#c8a14b', jewel: '#b52343' },
  },
];

// Tools, Finishing & Craft — the accordion panel opened by the brass loupe & screwdrivers.
export const CRAFT = {
  intro:
    'A watchmaker’s bench is mostly restraint: a mat that shows every screw, a loupe that never mistimes and light that falls where the work is. These are the two hundred hours around the twenty on the dial.',
  sections: [
    {
      id: 'bench',
      title: 'The bench',
      kicker: 'Where the six calibres are built',
      body: 'A green rubber mat on an old linden bench, a fibreglass movement holder, and a brass ring that catches dropped screws before they bounce. The height is set so the elbows rest at ninety degrees and the loupe can be worn for an hour without strain.',
      points: [
        'Green rubber bench mat — the only surface a loose screw may touch',
        'Brass movement holder with three clamping jaws',
        '8 mm Geneva-pattern lathe and a screw-head polishing jig',
        'Timing machine logging rate, beat error and amplitude for ten days',
        'Ultrasonic bath, alcohol lamp, pegwood and pith for cleaning',
      ],
    },
    {
      id: 'finishing',
      title: 'Finishing',
      kicker: 'The slow part, done last',
      body: 'Every plate is finished before a single wheel goes in. Perlage is cut circle by circle with a 1.2 mm wooden dowel and diamond paste; Côtes de Genève are drawn in six stripes across a bridge; every screw slot is black-polished on a cast-iron plate. Blued screws are coloured in three passes over the alcohol lamp and quenched in oil.',
      points: [
        'Perlage — overlapping hand-cut circles, 0.4 mm deep',
        'Côtes de Genève — six stripes per bridge, drawn in one pass',
        'Anglage — bevelled and burnished edges on every bridge',
        'Black polish — screw heads and hands, each one by hand',
        'Thermal bluing — 290 °C in three passes over the flame',
      ],
    },
    {
      id: 'restoration',
      title: 'Restoration method',
      kicker: 'From a seized movement to a daily watch',
      body: 'Each restoration starts with a written condition report and photographs. The movement is stripped to the bare plate, cleaned, and every pivot measured against a micron gauge. Worn pivots are re-bushed or re-pivoted; missing parts are turned from solid steel rod. Nothing is replaced that can honestly be saved.',
      points: [
        'Condition report and estimate before any work begins',
        'Full strip-down, ultrasonic clean, worn bushings re-made',
        'Balance staff, pinions and screws turned from steel rod in-house',
        'Hairspring re-isochronised and rate checked in five positions',
        'Ten-day observation run, then a 12-month written guarantee',
      ],
    },
    {
      id: 'tools',
      title: 'Tools & materials',
      kicker: 'What lives on the mat',
      body: 'A small kit, kept sharp and clean. The loupe is a 3× brass eyepiece, the screwdrivers are the five brass-handled sizes used on almost every calibre, and the tweezers are rhodium-plated with hand-ground tips so they never mark a wheel.',
      points: [
        'Brass eyepiece loupe, 3× with a black-rimmed doublet',
        'Five precision screwdrivers — 0.5 to 1.6 mm blades',
        'Rhodium-plated Dumont-style tweezers, two pairs',
        'Oilers with ruby tips, Moebius-grade oils and greases',
        'Rodico, pegwood, pith, and a glass dish for parts',
      ],
    },
  ],
};

// The oxblood leather ledger — two tabs: Restoration Log and Archive & Awards.
export const LEDGER = {
  intro: 'Service ledger · Vol. VII — kept in ink as well as pixels',
  log: {
    lead: 'Every piece that leaves the bench is written in the ledger in ink: what was wrong, what was made, and what it ran at when it went home.',
    entries: [
      {
        year: '2025',
        piece: 'Vogt & Bärtschi pocket watch, 1912',
        work: 'Re-pivoted third wheel, turned a new pinion, re-blued six screws',
        result: 'Runs +4 s/day after a ten-day check',
      },
      {
        year: '2025',
        piece: 'Keller Frères lever watch, 1936',
        work: 'New balance staff, re-isochronised hairspring, re-bushed two pivot holes',
        result: 'Amplitude 285°, beat error 0.2 ms',
      },
      {
        year: '2024',
        piece: 'Alpenrose Watch Co. tonneau, 1928',
        work: 'Rebuilt the winding train, made a new ratchet wheel from brass rod',
        result: '62-hour reserve, returned to daily wear',
      },
      {
        year: '2024',
        piece: 'Lindenhof & Söhne desk clock, 1950',
        work: 'Re-lumed hands, polished the case by hand, new mainspring',
        result: 'Within 2 s/day on the mantel',
      },
      {
        year: '2023',
        piece: 'Frey-Stauffer officer’s watch, 1917',
        work: 'Replaced a cracked ruby jewel, re-coloured the blued plate in three passes',
        result: 'Kept the original patina, runs −3 s/day',
      },
      {
        year: '2022',
        piece: 'Weissenstein & Co. chronograph, 1948',
        work: 'Rebuilt the column wheel, new heart cams, reset hammer re-tipped',
        result: 'Chronograph snaps back to zero cleanly',
      },
    ],
  },
  archive: {
    lead: 'Calibres, restorations and the workshop, shown in a few quiet rooms.',
    exhibitions: [
      { year: '2025', title: 'Six Calibres', where: 'Museum für Uhrmacherei, Le Locle — group show' },
      { year: '2024', title: 'Zytglogge 800 symposium', where: 'Bern — tourbillon presentation, one of one' },
      { year: '2023', title: 'Slow Time', where: 'Galerie Aarbergerhof, Bern — solo show, 14 pieces' },
      { year: '2022', title: 'Aare Regatta timekeeping', where: 'Bern — Aare Chronograph No. 3 of 8 unveiled' },
    ],
    press: [
      '“A restorer first and a maker second — and that is the higher compliment.” — Berner Zeitung, 2025',
      '“The Münster repeater’s chime is the first one in years that made the jury lean forward.” — Revue Horlogère, 2025',
      '“Lindqvist keeps the patina and rebuilds the guts. The Gurten field watch is proof.” — Handwerk Quarterly, 2023',
    ],
    awards: [
      { year: '2025', title: 'Prix du Mouvement — silver medal', body: 'Académie Horlogère Romande, for the Münster Minute Repeater' },
      { year: '2024', title: 'Berner Handwerkspreis — finalist', body: 'Bernese craft prize, watchmaking category, for the Zytglogge Observatory' },
      { year: '2023', title: 'Fondation du Temps — young master’s grant', body: 'For the restoration of the 1944 Gurten field watch' },
      { year: '2021', title: 'Certificate of the Guild', body: 'Brevet de maître horloger, Bern guild examination' },
    ],
  },
};

// Commission / Service Request panel (bottom-right stamped envelope).
export const RATES = [
  {
    name: 'Full restoration',
    price: 'from CHF 1,800',
    note: 'Complete strip-down, wear corrected, parts turned in-house, ten-day check and a 12-month guarantee.',
  },
  {
    name: 'Calibre service & regulation',
    price: 'CHF 480',
    note: 'Clean, lubricate, re-seat jewels and regulate on the timing machine in five positions.',
  },
  {
    name: 'Custom commission',
    price: 'from CHF 9,500',
    note: 'One calibre a season, drawn with you from first sketch to final casing. A 40% deposit reserves the bench.',
  },
  {
    name: 'Case & dial finishing',
    price: 'from CHF 320',
    note: 'Hand satin-brushing, bevelled lugs, enamel dial repair and new luminous compound.',
  },
];

export const SERVICE_TYPES = [
  'Full restoration',
  'Calibre service & regulation',
  'Custom commission',
  'Case & dial finishing',
];

export const SERVICE_BUDGETS = [
  'Under CHF 1,000',
  'CHF 1,000 – 3,000',
  'CHF 3,000 – 10,000',
  'Above CHF 10,000',
  'Not sure yet',
];

// Printable Price & Service Guide dialog.
export const GUIDE = {
  headline: 'Price & service guide',
  sub: 'Werkstatt Lindqvist · Bern · 2026',
  contact: 'bench@oskarlindqvist.example',
  rows: [
    ['Standard service', '4–6 weeks, estimate within 3 days'],
    ['Full restoration', '8–12 weeks, written condition report first'],
    ['Intake', 'Tuesdays & Thursdays, 9–17, by appointment'],
    ['Estimate', 'Free after inspection; nothing starts without your yes'],
    ['Guarantee', '12 months on full restorations and calibre service'],
    ['Shipping', 'Insured, registered and signed-for, both ways'],
    ['Capacity', 'Three commissions a season; repair queue is rolling'],
  ],
  services: [
    'Full restoration — from CHF 1,800',
    'Calibre service & regulation — CHF 480',
    'Custom commission — from CHF 9,500',
    'Case & dial finishing — from CHF 320',
  ],
  included: [
    'Written condition report with photographs',
    'Ultrasonic cleaning and re-lubrication with Moebius-grade oils',
    'Rate checked in five positions over ten days',
    'Any part replaced is returned with the watch',
    'Parts turned in-house are charged at cost plus bench hours',
    'Every completed piece is entered in the service ledger',
  ],
  terms: [
    'A 40% deposit reserves a commission slot; the balance is due on delivery.',
    'Restoration work begins only after the estimate is accepted in writing.',
    'Pieces with historical patina are never re-polished without your consent.',
    'Watches are returned insured and registered, signed-for on delivery.',
    'The 12-month guarantee covers the movement work, not accidental damage or water ingress.',
  ],
};
