/* Kuroshio Acoustics — content
   Instruments, bench sessions, chamber measurements, SPL ladder, FAQ.
   Everything the pages show is defined here; edit copy in one place. */

export const INSTRUMENTS = [
  {
    id: 'k-1',
    name: 'K-1 Tide',
    family: 'ribbon',
    kicker: 'Long ribbon · the reference',
    blurb:
      'The microphone the workshop is built around. A 1.8 µm ribbon, corrugated by hand, hung in a 0.21 T gap. It hears the front and the back of the room at once and refuses to flatter either.',
    specs: {
      Pattern: 'Figure-8',
      Response: '30 Hz – 16 kHz',
      Impedance: '200 Ω',
      'Max SPL': '132 dB',
      Ribbon: '1.8 µm aluminium',
      Weight: '684 g'
    },
    price: 318000,
    maxSpl: 132,
    finish: 'nickel',
    art: { kind: 'ribbon', variant: 0 }
  },
  {
    id: 'k-2',
    name: 'K-2 Shoal',
    family: 'ribbon',
    kicker: 'Compact ribbon · close work',
    blurb:
      'A shorter ribbon in a slimmer body, voiced for the 40 cm in front of a guitar cab or a brass bell. Same figure-8, less room, more bite.',
    specs: {
      Pattern: 'Figure-8',
      Response: '40 Hz – 15 kHz',
      Impedance: '200 Ω',
      'Max SPL': '128 dB',
      Ribbon: '1.5 µm aluminium',
      Weight: '512 g'
    },
    price: 264000,
    maxSpl: 128,
    finish: 'graphite',
    art: { kind: 'ribbon', variant: 1 }
  },
  {
    id: 'k-3',
    name: 'K-3 Straits',
    family: 'ribbon',
    kicker: 'Matched pair · stereo',
    blurb:
      'Two K-1 ribbons from the same sheet, tensioned within 0.4 dB of each other across the band. Shipped in a case with the serial pair stamped on the base.',
    specs: {
      Pattern: 'Figure-8 ×2',
      Response: '30 Hz – 16 kHz',
      Impedance: '200 Ω',
      'Max SPL': '132 dB',
      Ribbon: '1.8 µm, matched',
      Weight: '1,368 g (pair)'
    },
    price: 596000,
    maxSpl: 132,
    finish: 'nickel',
    art: { kind: 'ribbon', variant: 2 }
  },
  {
    id: 'k-4',
    name: 'K-4 Eddy',
    family: 'ribbon',
    kicker: 'Active ribbon · long cable',
    blurb:
      'The passive ribbon with a discrete FET buffer inside the body. Forty-eight volts, 150 Ω, and a hundred metres of cable without a preamp argument.',
    specs: {
      Pattern: 'Figure-8',
      Response: '25 Hz – 18 kHz',
      Impedance: '150 Ω',
      'Max SPL': '138 dB',
      Ribbon: '1.8 µm aluminium',
      Weight: '706 g'
    },
    price: 382000,
    maxSpl: 138,
    finish: 'graphite',
    art: { kind: 'ribbon', variant: 3 }
  },
  {
    id: 'k-5',
    name: 'K-5 Undertow',
    family: 'ribbon',
    kicker: 'Long ribbon · low voice',
    blurb:
      'A 2.5 µm ribbon in a deeper chassis, made for double bass, spoken word and the bottom of a piano. It starts at 20 Hz and stays honest about it.',
    specs: {
      Pattern: 'Figure-8',
      Response: '20 Hz – 14 kHz',
      Impedance: '300 Ω',
      'Max SPL': '126 dB',
      Ribbon: '2.5 µm aluminium',
      Weight: '812 g'
    },
    price: 348000,
    maxSpl: 126,
    finish: 'nickel',
    art: { kind: 'ribbon', variant: 4 }
  },
  {
    id: 'c-1',
    name: 'C-1 Salt',
    family: 'condenser',
    kicker: 'Small diaphragm · cardioid',
    blurb:
      'A 12 mm capsule in a machined brass tube. It is the microphone we reach for when a room needs measuring rather than remembering.',
    specs: {
      Pattern: 'Cardioid',
      Response: '20 Hz – 20 kHz',
      Impedance: '200 Ω',
      'Max SPL': '146 dB',
      Capsule: '12 mm gold-sputtered',
      Weight: '186 g'
    },
    price: 186000,
    maxSpl: 146,
    finish: 'nickel',
    art: { kind: 'condenser', variant: 0 }
  },
  {
    id: 'c-2',
    name: 'C-2 Pool',
    family: 'condenser',
    kicker: 'Large diaphragm · dual',
    blurb:
      'Two 34 mm diaphragms back to back, switchable cardioid, omni and figure-8. The switch is mechanical, because a relay is one more thing to fail.',
    specs: {
      Pattern: 'Cardioid · Omni · Figure-8',
      Response: '18 Hz – 20 kHz',
      Impedance: '200 Ω',
      'Max SPL': '142 dB',
      Capsule: '34 mm, dual',
      Weight: '624 g'
    },
    price: 296000,
    maxSpl: 142,
    finish: 'graphite',
    art: { kind: 'condenser', variant: 1 }
  },
  {
    id: 'c-3',
    name: 'C-3 Mist',
    family: 'condenser',
    kicker: 'Pencil pair · omni',
    blurb:
      'A matched omni pair for rooms and choirs, with the capsules measured and numbered. The pair ships with a stereo bar and an RT60 card from the chamber.',
    specs: {
      Pattern: 'Omni ×2',
      Response: '20 Hz – 18 kHz',
      Impedance: '200 Ω',
      'Max SPL': '140 dB',
      Capsule: '12 mm, matched',
      Weight: '372 g (pair)'
    },
    price: 342000,
    maxSpl: 140,
    finish: 'nickel',
    art: { kind: 'condenser', variant: 2 }
  },
  {
    id: 'c-4',
    name: 'C-4 Foam',
    family: 'condenser',
    kicker: 'Wide cardioid · speech',
    blurb:
      'A 26 mm capsule with a broad cardioid for voice. Off-axis stays warm rather than hollow, so two people can share it without one disappearing.',
    specs: {
      Pattern: 'Wide cardioid',
      Response: '30 Hz – 18 kHz',
      Impedance: '200 Ω',
      'Max SPL': '144 dB',
      Capsule: '26 mm',
      Weight: '428 g'
    },
    price: 228000,
    maxSpl: 144,
    finish: 'graphite',
    art: { kind: 'condenser', variant: 3 }
  },
  {
    id: 'sm-1',
    name: 'SM-1 Yoke',
    family: 'mount',
    kicker: 'Brass yoke · 5/8 and 3/8',
    blurb:
      'The stock mount for every K body: a machined brass yoke with a knurled clamp that holds angle without a second hand.',
    specs: {
      Fit: 'K-1, K-2, K-4, K-5',
      Thread: '5/8 in + 3/8 in',
      'Load limit': '1.8 kg',
      Material: 'Machined brass',
      Weight: '214 g'
    },
    price: 42000,
    maxSpl: 0,
    finish: 'brass',
    art: { kind: 'mount', variant: 0 }
  },
  {
    id: 'sm-2',
    name: 'SM-2 Shockmount',
    family: 'mount',
    kicker: 'Floating cradle · baffle arms',
    blurb:
      'A floating cradle that hangs the microphone between two baffle arms, isolating it from the panel and letting you place the baffle to the millimetre.',
    specs: {
      Fit: 'K bodies, C-2',
      Thread: '5/8 in',
      'Load limit': '2.4 kg',
      Material: 'Brass and cedar',
      Weight: '486 g'
    },
    price: 78000,
    maxSpl: 0,
    finish: 'brass',
    art: { kind: 'mount', variant: 1 }
  },
  {
    id: 'sm-3',
    name: 'SM-3 Clip',
    family: 'mount',
    kicker: 'Silicone clip · quick',
    blurb:
      'A silicone-isolated clip for pencil pairs and quick placements. It grips the body, not the grille, and costs less than the cable it saves.',
    specs: {
      Fit: 'C-1, C-3, C-4',
      Thread: '3/8 in',
      'Load limit': '0.9 kg',
      Material: 'Silicone / aluminium',
      Weight: '96 g'
    },
    price: 28000,
    maxSpl: 0,
    finish: 'graphite',
    art: { kind: 'mount', variant: 2 }
  },
  {
    id: 'sm-4',
    name: 'SM-4 Bar',
    family: 'mount',
    kicker: 'Stereo bar · 240 mm',
    blurb:
      'A 240 mm bar with engraved degree marks and two sliding clamps, for ORTF and Blumlein without a protractor in the room.',
    specs: {
      Fit: 'All K and C bodies',
      Thread: '5/8 in',
      'Load limit': '3.2 kg',
      Material: 'Anodised aluminium',
      Weight: '302 g'
    },
    price: 56000,
    maxSpl: 0,
    finish: 'graphite',
    art: { kind: 'mount', variant: 3 }
  },
  {
    id: 'b-60',
    name: 'B-60 Cedar',
    family: 'baffle',
    kicker: 'Baffle · 60 mm cedar',
    blurb:
      'Sixty millimetres of laminated cedar, faced with a wool felt. Placed behind a ribbon it takes 6 dB of the rear lobe without deadening the top.',
    specs: {
      Size: '600 × 900 mm',
      Thickness: '60 mm',
      Absorption: '0.62 at 500 Hz',
      Facing: 'Wool felt',
      Weight: '6.4 kg'
    },
    price: 96000,
    maxSpl: 0,
    finish: 'cedar',
    art: { kind: 'baffle', variant: 0 }
  },
  {
    id: 'b-90',
    name: 'B-90 Slate',
    family: 'baffle',
    kicker: 'Baffle · 90 mm slate',
    blurb:
      'A heavier baffle for tracking rooms with a hard floor. Ninety millimetres of slate composite on a steel foot; it stops a kick drum two metres away.',
    specs: {
      Size: '600 × 1200 mm',
      Thickness: '90 mm',
      Absorption: '0.74 at 250 Hz',
      Facing: 'Slate composite',
      Weight: '14.8 kg'
    },
    price: 148000,
    maxSpl: 0,
    finish: 'slate',
    art: { kind: 'baffle', variant: 1 }
  },
  {
    id: 'b-30',
    name: 'B-30 Panel Pair',
    family: 'baffle',
    kicker: 'Portable pair · 30 mm',
    blurb:
      'Two 30 mm panels that fold into a canvas sleeve. They are not a studio wall; they are the difference between a corridor and a room.',
    specs: {
      Size: '500 × 750 mm ×2',
      Thickness: '30 mm',
      Absorption: '0.44 at 1 kHz',
      Facing: 'Recycled felt',
      Weight: '3.1 kg (pair)'
    },
    price: 64000,
    maxSpl: 0,
    finish: 'felt',
    art: { kind: 'baffle', variant: 2 }
  }
];

export const FAMILY_LABEL = {
  ribbon: 'Ribbon',
  condenser: 'Condenser',
  mount: 'Mount',
  baffle: 'Baffle'
};

/* Bench sessions — the chamber carousel. */
export const SESSIONS = [
  {
    id: 'S-06',
    room: 'Chamber A, 96 m³',
    pair: 'K-3 Straits · #014 / #015',
    rt60: '0.42 s',
    date: '11 Dec 2026',
    note: 'Matched pair re-tensioned after the autumn run. Figure-8 null held at 214 Hz to within 0.8 dB.'
  },
  {
    id: 'S-05',
    room: 'Ice house, 210 m³',
    pair: 'K-1 Tide · #092',
    rt60: '1.18 s',
    date: '28 Nov 2026',
    note: 'Long ribbon against the north wall. The rear lobe gave the room its length; the baffle pulled 5 dB of it back.'
  },
  {
    id: 'S-04',
    room: 'Chamber B, 41 m³',
    pair: 'C-1 Salt · #221 / #222',
    rt60: '0.21 s',
    date: '19 Nov 2026',
    note: 'Omni pair for a choir rehearsal. Spaced 840 mm, measured 0.6 dB apart at 1 kHz.'
  },
  {
    id: 'S-03',
    room: 'Loading bay, 640 m³',
    pair: 'K-2 Shoal · #137',
    rt60: '2.06 s',
    date: '02 Nov 2026',
    note: 'Concrete floor, steel door. The compact ribbon kept the guitar and lost the bay behind it.'
  },
  {
    id: 'S-02',
    room: 'Bench room, 28 m³',
    pair: 'K-4 Eddy · #011',
    rt60: '0.31 s',
    date: '14 Oct 2026',
    note: 'Active ribbon at 40 m of cable, phantom 48 V. Noise floor 3.2 dB(A) above the interface alone.'
  },
  {
    id: 'S-01',
    room: 'Chamber A, 96 m³',
    pair: 'K-5 Undertow · #004',
    rt60: '0.42 s',
    date: '30 Sep 2026',
    note: 'First run of the 2.5 µm ribbon. Response held to 22 Hz before the chamber\'s own floor took over.'
  }
];

/* SPL ladder for the pour gauge. Each stop is a real level we can defend. */
export const SPL_LADDER = [
  { db: 28, label: 'Room tone', note: 'Susaki at night, shutters down. The floor of every measurement we publish.' },
  { db: 38, label: 'A page turning', note: 'Paper on a wooden bench, one metre out. The ribbon still resolves it.' },
  { db: 52, label: 'Conversation', note: 'Two people at the far end of the chamber. Off-axis, the figure-8 lets it in.' },
  { db: 68, label: 'Fingerpicked guitar', note: 'Forty centimetres from the grille, where the K-2 does its work.' },
  { db: 82, label: 'Brass, three metres', note: 'Trumpet at the far mark. The ribbon does not compress; the preamp does.' },
  { db: 94, label: 'Drum kit, room', note: 'A kit in the ice house. This is where a passive ribbon needs the baffle.' },
  { db: 106, label: 'Bass cab, 1 m', note: 'Cabinet port at one metre. The 2.5 µm ribbon takes it with a 12 dB pad.' },
  { db: 118, label: 'Feedback threshold', note: 'Where a monitor and a figure-8 agree to disagree. We stop the ladder here.' }
];

/* Anechoic matrix — frequencies against angle, measured at 1 m. */
export const MATRIX_FREQS = [63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
export const MATRIX_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export const PATTERNS = {
  figure8: { label: 'Figure-8', cardioid: false, omni: false },
  cardioid: { label: 'Cardioid', cardioid: true, omni: false },
  omni: { label: 'Omni', cardioid: false, omni: true }
};

/* The bench, described in five parts. Used by the exploded drawing. */
export const PARTS = [
  {
    n: '01',
    name: 'Brass chassis',
    spec: '1.6 mm wall · graphite gasket',
    body: 'Machined from a brass bar, not drawn tube. The wall is 1.6 mm so the body rings above 9 kHz, where the ribbon has already stopped.'
  },
  {
    n: '02',
    name: 'Nickel grille',
    spec: '44 % open area · woven mesh',
    body: 'Woven nickel, 44 % open. It has to breathe before the ribbon does or the top octave arrives late and slightly dull.'
  },
  {
    n: '03',
    name: 'Aluminium ribbon',
    spec: '1.8 µm · 47 corrugations',
    body: 'The ribbon is corrugated forty-seven times and tensioned to 0.22 N. Corrugation is what keeps it from twisting when the room pushes back.'
  },
  {
    n: '04',
    name: 'Neodymium gap',
    spec: '2 × N52 · 0.21 T',
    body: 'Two N52 blocks, 0.21 T across a 2.4 mm gap. The field is measured on the bench and written on the inside of the chassis.'
  },
  {
    n: '05',
    name: 'Step-up transformer',
    spec: '80 % nickel · 1:37',
    body: 'Eighty per cent nickel laminations, 1:37 step-up, hum-bucking coils. It is the reason a ribbon can talk to a preamp at all.'
  }
];

export const FAQ = [
  {
    q: 'Why a ribbon instead of a condenser?',
    a: 'A ribbon measures the velocity of the air rather than its pressure. That is why it sounds like the room instead of the microphone. It also means it is figure-8 by nature and needs a preamp with real gain.'
  },
  {
    q: 'How much gain do I need?',
    a: 'Plan for 60 to 70 dB for quiet sources. The K-4 Eddy carries its own FET buffer and needs 20 dB less, which is the reason it exists.'
  },
  {
    q: 'Can I use phantom power?',
    a: 'On the passive bodies, no. Phantom will not damage a K-1 in a correctly wired cable, but we would rather you switched it off. The K-4 needs 48 V and says so on the base.'
  },
  {
    q: 'What happens if the ribbon breaks?',
    a: 'Send the body back. We re-ribbon, re-tension and measure it in the chamber for ¥24,000, and you get the before and after plots with it.'
  },
  {
    q: 'Do you ship outside Japan?',
    a: 'Yes, by EMS with the case and the chamber card. Duties are the buyer\'s side. A pair travels in one case and is insured at replacement value.'
  },
  {
    q: 'Can I visit the workshop?',
    a: 'The bench is open on Fridays, 10:00 to 16:00, by appointment. A listening hour includes the chamber, two microphones of your choice and a baffle comparison.'
  }
];

export const YEN = (n) => '¥' + n.toLocaleString('en-US');
