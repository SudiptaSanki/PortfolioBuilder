// Vexor R1 — all site copy, product facts and editions in one place.

export const BRAND = {
  name: 'Vexor Instruments',
  short: 'Vexor',
  product: 'Vexor R1',
  email: 'reserve@vexorinstruments.example',
  support: 'support@vexorinstruments.example',
  address: '441 Foundry Row, Portland, Oregon',
  note: 'Vexor R1 is a concept product built for this template. The brand, the board and the receipts are fiction.'
};

export const NAV = [
  { id: 'layers', label: 'Layers' },
  { id: 'specs', label: 'Specs' },
  { id: 'editions', label: 'Editions' },
  { id: 'reserve', label: 'Reserve' }
];

// Five hardware layers, top to bottom. Index matches the 3D layer groups.
export const LAYERS = [
  {
    id: 'shell',
    name: 'Top matte shell',
    meta: 'Glass-filled nylon, 1.6 mm',
    lead: 'A cutaway hood, bead-blasted and ceramic-coated. The window over the VX64 keeps the board in view, and the seam is traced in copper.',
    caption: 'Top matte shell. A 24% glass-filled nylon hood, ceramic-coated and cut away over the VX64. Eight screws hold it; glue holds nothing.',
    specs: [
      ['Material', '24% glass-filled PA12'],
      ['Finish', 'Bead-blasted matte ceramic coat'],
      ['Window', '3 mm smoked polycarbonate'],
      ['Weight', '38 g']
    ]
  },
  {
    id: 'controls',
    name: 'Controls layer',
    meta: 'Hall-effect sticks, D-pad, face buttons, bumpers',
    lead: 'Both magnetic thumbsticks, the beveled D-pad, four face buttons and two aluminum bumpers sit on a single carrier that lifts out in one piece.',
    caption: 'Controls layer. Two Hall-effect sticks, a beveled D-pad, four magnetic face buttons and aluminum bumpers. All five sub-assemblies lift out on one tray.',
    specs: [
      ['Sticks', 'Magnetic Hall-effect, 3.2 mm travel'],
      ['Caps', 'Textured POM, replaceable'],
      ['Face buttons', 'Magnetic micro-switch, 45 gf'],
      ['Bumpers', 'Anodized 6063 aluminum']
    ]
  },
  {
    id: 'pcb',
    name: 'Main board',
    meta: '6-layer FR-4, forest solder mask, ENIG pads',
    lead: 'A six-layer board in a dark forest solder mask. Gold ENIG pads, symmetrical copper routing and a central VX64 that samples every input at 1,000 Hz.',
    caption: 'Main board. Six-layer FR-4 in dark forest solder mask, gold ENIG pads, copper traces routed in pairs from each stick, and twelve labelled test points for repair.',
    specs: [
      ['Board', '6-layer, 1.2 mm FR-4'],
      ['Finish', 'Dark forest solder mask, ENIG'],
      ['Controller', 'VX64 at 1,000 Hz'],
      ['Service', 'SWD header, 12 labelled test points']
    ]
  },
  {
    id: 'motors',
    name: 'Rumble motors & cell',
    meta: 'Copper-wound eccentric motors, 1,200 mAh Li-Po',
    lead: 'Two copper-wound eccentric-mass motors sit in the grips. A slim 1,200 mAh cell balances the middle, charges over USB-C and is a replaceable part.',
    caption: 'Rumble motors and cell. Two copper-wound eccentric motors, one in each grip, and a 1,200 mAh Li-Po that clips free of the board without solder.',
    specs: [
      ['Cell', '1,200 mAh Li-Po, 3.7 V, replaceable'],
      ['Motors', '2 × 8 mm eccentric mass'],
      ['Battery life', 'Up to 42 hours wireless'],
      ['Charging', 'USB-C, 0–80% in 45 minutes']
    ]
  },
  {
    id: 'bottom',
    name: 'Rear paddles & grip shell',
    meta: 'Four remappable paddles, textured grip shell',
    lead: 'Four rear paddles bolt to the back shell. The grip is a single molded part, so scuffed edges or a tired battery door take a minute to swap.',
    caption: 'Rear paddles and grip shell. Four remappable magnetic paddles and a single textured PA12 grip shell, held by eight captive T6 Torx screws.',
    specs: [
      ['Paddles', '4 × remappable, magnetic micro-switch'],
      ['Shell', '30% glass-filled PA12, soft-touch texture'],
      ['Fasteners', '8 × T6 Torx, captive'],
      ['Weight', '258 g without cell']
    ]
  }
];

export const STAGE_COPY = {
  heroTitle: 'Vexor R1',
  heroSub: 'A Hall-effect controller engineered to be opened. Five layers, eight screws, nothing hidden.',
  cue: 'Scroll to open',
  captionDefault: 'Hover any part of the controller to isolate it. Tap again to clear.',
  captionFocus: 'PCB focus. Six-layer board in dark forest solder mask, gold ENIG pads, and the VX64 controller sampling both sticks and all four face buttons.',
  captionExploded: 'Five layers, fully separated. Pick any part to isolate it, or scroll on to look straight at the board.'
};

// Precision specs — grouped, plain rows. No counters, no badges.
export const SPEC_GROUPS = [
  {
    title: 'Sensing',
    rows: [
      ['Thumbsticks', 'Hall-effect, 12-bit, 3.2 mm travel', 'Contact-free magnetic sensing on both axes. No potentiometers to wear or drift.'],
      ['Triggers', 'Dual-stage, 2.4 mm pull', 'A micro-switch click at 1.3 mm with a linear Hall reading behind it.'],
      ['Circularity', 'Under 0.9% error', 'Calibrated per unit at the factory and re-calibratable in Vexor Studio.']
    ]
  },
  {
    title: 'Switches',
    rows: [
      ['Face buttons', 'Magnetic micro-switch, 45 gf', '0.9 mm pre-travel, rated for 80 million presses.'],
      ['D-pad', 'Single-piece beveled cross', 'Four independent contacts under one molded cap.'],
      ['Rear paddles', '4 remappable', 'Magnetic latches, no tools to swap, profiles stored on board.']
    ]
  },
  {
    title: 'Connection',
    rows: [
      ['Polling', '1,000 Hz wired, 500 Hz 2.4 GHz', '250 Hz over Bluetooth 5.3 LE.'],
      ['Wired latency', '2.1 ms end to end', 'Measured over USB-C at 1,000 Hz into a Windows 11 host.'],
      ['Compatibility', 'PC, Mac, Android, Steam Deck', 'X-input on USB-C and the 2.4 GHz dongle. Switch 2 mode in firmware.']
    ]
  },
  {
    title: 'Power',
    rows: [
      ['Cell', '1,200 mAh Li-Po, replaceable', 'Clips into the rear shell with a two-pin connector, no solder.'],
      ['Battery life', 'Up to 42 hours wireless', 'At 500 Hz over the dongle, rumble off, sticks active.'],
      ['Charging', 'USB-C, 0–80% in 45 min', 'Charge through the top port while wired, or through the dongle dock.']
    ]
  },
  {
    title: 'Body',
    rows: [
      ['Weight', '296 g with cell', '302 g with the two 18 g trigger blocks fitted.'],
      ['Dimensions', '161 × 108 × 58 mm', 'Grip span 108 mm at the widest point.'],
      ['Fasteners', '8 × T6 Torx, captive', 'A single driver opens every layer. Nothing is glued.'],
      ['Warranty', 'Two years, parts for five', 'Cells, caps, paddles and stick modules ship as individual parts.']
    ]
  }
];

export const EDITIONS = [
  {
    id: 'graphite',
    name: 'Graphite',
    tagline: 'The reference finish. Bead-blasted charcoal over graphite grips, with a raw copper seam that hides nothing.',
    price: 149,
    priceText: '$149',
    run: 'First run, 600 units',
    shell: '#262A31',
    shellDark: '#171A1F',
    grip: '#14161A',
    cap: '#2E333B',
    accent: '#E87A3E',
    boardShow: '#1B2C26',
    swatches: ['#262A31', '#14161A', '#E87A3E'],
    description:
      'Graphite is the finish we calibrated everything else against. The shell is bead-blasted PA12 then ceramic-coated in a low-sheen charcoal, so fingerprints stay invisible and the copper seam ring reads as the only warm line on the desk.',
    finish: [
      ['Shell', 'Bead-blasted PA12, matte ceramic coat'],
      ['Grips', 'Soft-touch graphite elastomer'],
      ['Stick caps', 'Machined POM, dark graphite'],
      ['Seam', 'Anodized copper ring, raw finish']
    ],
    box: ['Vexor R1 controller, Graphite', '2.4 GHz USB-C dongle', '1.8 m braided USB-C cable', 'T6 Torx driver', 'Calibration card'],
    ships: 'Ships February 2027. Reservations are free and hold your place in the run.'
  },
  {
    id: 'ceramic',
    name: 'Ceramic',
    tagline: 'Chalk-white ceramic coat over graphite grips, with warm grey caps and copper hardware.',
    price: 159,
    priceText: '$159',
    run: 'First run, 400 units',
    shell: '#E4E0D6',
    shellDark: '#B9B4A8',
    grip: '#23262C',
    cap: '#3A3A40',
    accent: '#D9773F',
    boardShow: '#1B2C26',
    swatches: ['#E4E0D6', '#23262C', '#D9773F'],
    description:
      'Ceramic is a porcelain-white coat sprayed over the same charcoal composite shell, then cured at low temperature so the texture stays fine rather than chalky. The grips stay dark, because white rubber goes grey in a month. Copper buttons, copper seam, warm grey caps.',
    finish: [
      ['Shell', 'Porcelain ceramic coat over PA12'],
      ['Grips', 'Soft-touch charcoal elastomer'],
      ['Stick caps', 'Warm grey POM, replaceable'],
      ['Seam', 'Brushed copper ring']
    ],
    box: ['Vexor R1 controller, Ceramic', '2.4 GHz USB-C dongle', '1.8 m braided USB-C cable', 'T6 Torx driver', 'Calibration card'],
    ships: 'Ships February 2027. Ceramic is a low-temperature coat and is produced in smaller batches.'
  },
  {
    id: 'circuit',
    name: 'Circuit',
    tagline: 'Smoked polycarbonate over forest green, gold pad rings and copper buttons. The teardown is the finish.',
    price: 169,
    priceText: '$169',
    run: 'First run, 200 units, numbered',
    shell: '#14241F',
    shellDark: '#0C1714',
    grip: '#0F1614',
    cap: '#1E2B27',
    accent: '#D9A441',
    boardShow: '#1F4A3C',
    swatches: ['#14241F', '#1F4A3C', '#D9A441'],
    description:
      'Circuit is the board left on show. A smoked polycarbonate top shell sits over the full six-layer PCB instead of a windowed hood, so the copper routing fades in and out with the light. Each unit in the run is laser-etched with its sequence number beside the seam.',
    finish: [
      ['Shell', 'Smoked polycarbonate, 2.2 mm'],
      ['Grips', 'Soft-touch deep forest elastomer'],
      ['Stick caps', 'Forest POM, gold pad rings'],
      ['Seam', 'Gold-anodized copper ring']
    ],
    box: ['Vexor R1 controller, Circuit (numbered)', '2.4 GHz USB-C dongle', '1.8 m braided USB-C cable', 'T6 Torx driver', 'Calibration card'],
    ships: 'Ships February 2027. Numbered units are allocated in reservation order.'
  }
];

export const RESERVE = {
  orderTypes: [
    { id: 'single', label: 'Single controller' },
    { id: 'pair', label: 'Two controllers' },
    { id: 'team', label: 'Team order, 5 or more' },
    { id: 'trade', label: 'Press or wholesale inquiry' }
  ],
  intro: 'No payment is taken here. Tell us which finish you want and where it should go; we log the reservation, send a code, and come back when your unit is allocated.',
  facts: [
    ['First run', '1,200 controllers'],
    ['Ships', 'February 2027'],
    ['Deposit', 'None today'],
    ['Price', 'From $149 USD']
  ]
};
