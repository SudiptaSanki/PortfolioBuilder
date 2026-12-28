import stageAurora from '../assets/img/stage-aurora-spine.webp';
import stageBlackwater from '../assets/img/stage-blackwater-ring.webp';
import stageTidewall from '../assets/img/stage-tidewall.webp';
import stagePrism from '../assets/img/stage-prism-yard.webp';
import stageNightshift from '../assets/img/stage-nightshift.webp';
import showTidalBloom from '../assets/img/show-tidal-bloom.webp';
import showStaticBloom from '../assets/img/show-static-bloom.webp';
import showOchreNights from '../assets/img/show-ochre-nights.webp';
import showHalfmoon from '../assets/img/show-halfmoon-grove.webp';
import showVoltagePier from '../assets/img/show-voltage-pier.webp';
import showAfterhours from '../assets/img/show-afterhours-relay.webp';

export const BRAND = {
  name: 'Voltaic Sound Lab',
  shortName: 'Voltaic',
  email: 'advance@voltaicsound.example',
  base: 'Lisbon and Seoul',
  replyWindow: 'two working days'
};

export const NAV = [
  { id: 'stages', label: 'Stages' },
  { id: 'shows', label: 'Shows' },
  { id: 'rig', label: 'Rig' },
  { id: 'studio', label: 'Studio' },
  { id: 'contact', label: 'Contact' }
];

export const TEMPOS = [96, 120, 128];

export const HERO = {
  title: 'Built to shake open air.',
  lede: 'Stage design, sound, light and LED visuals for festivals, tours and one-off nights that need to move a crowd.',
  tempoLabel: 'Set the pulse',
  cta: 'Book a stage',
  audioOff: 'Play pulse',
  audioOn: 'Mute pulse',
  scroll: 'Scroll to the stages'
};

export const STAGES = [
  {
    id: 'aurora-spine',
    title: 'Aurora Spine',
    kind: 'Open-air festival main stage',
    image: stageAurora,
    imageAlt: 'Festival crowd facing a wide outdoor stage lit with coral and magenta lamps',
    summary: 'A three-tier scaffold main stage with one LED spine running straight through the crowd sightline.',
    capacity: '38,000 people',
    rigging: '12-point ground support with a 44 m LED spine',
    lighting: 'Coral wash, cool cyan beam fans and low haze',
    note: '1.2 MW service, 38-minute changeover and two delay rings at front of house'
  },
  {
    id: 'blackwater-ring',
    title: 'Blackwater Ring',
    kind: 'Arena in the round',
    image: stageBlackwater,
    imageAlt: 'Blue and cyan light beams fan out over an arena crowd',
    summary: 'A centre-stage rig that keeps every seat within 48 m of the main array.',
    capacity: '18,500 people',
    rigging: '360-degree cable bridge with 24 winched trusses over the floor',
    lighting: 'Cold cyan searchlights, hard white strobes and blackouts on the beat',
    note: '96 motor points, 360-degree PA and a 42 dB low-end limit at the upper rim'
  },
  {
    id: 'tidewall',
    title: 'Tidewall',
    kind: 'Waterfront festival stage',
    image: stageTidewall,
    imageAlt: 'Night festival stage with tall cyan LED wall panels behind a crowd',
    summary: 'Built on the quay at low tide, with a pixel wall that runs live visuals all night.',
    capacity: '22,000 people',
    rigging: '18 m LED wall towers on marine ballast and sealed truss',
    lighting: 'Phosphor cyan and magenta blocks with a slow tidal chase',
    note: 'Salt-air sealed cabinets, 24 mm pixel pitch read cleanly at 40 m'
  },
  {
    id: 'prism-yard',
    title: 'Prism Yard',
    kind: 'Touring sculptural stage',
    image: stagePrism,
    imageAlt: 'White sculptural stage spikes cutting through haze above a crowd in silhouette',
    summary: 'A touring set piece that folds flat into six trailers and assembles before soundcheck.',
    capacity: '14,000 people',
    rigging: 'Self-climbing portal frame with 16 corner winches',
    lighting: 'White sculpture spikes, amber floor lights and tight smoke drapes',
    note: 'Six-hour load-in, 20 trucks and a 4-tonne roof point limit'
  },
  {
    id: 'nightshift-room',
    title: 'Nightshift Room',
    kind: 'Warehouse club rig',
    image: stageNightshift,
    imageAlt: 'Band playing a small club stage washed in violet and magenta light',
    summary: 'A compact club system that fits a 7 m ceiling and still hits in the back row.',
    capacity: '1,200 people',
    rigging: 'Low-hung mirror ball rig with six floor totems',
    lighting: 'Magenta wash, tight violet beams and a hand-followed lead vocal',
    note: '96 dB LAeq limit at the mixer, with no delay stack needed'
  }
];

export const SHOWS = [
  {
    id: 'tidal-bloom',
    title: 'Tidal Bloom Festival',
    city: 'Lisbon',
    year: '2026',
    role: 'Stage design and full production',
    format: 'Main stage, 3 days',
    image: showTidalBloom,
    imageAlt: 'Huge festival crowd watching the main stage at dusk',
    summary:
      'Three days on the Lisbon waterfront with a 38,000-capacity main stage, two satellite tents and one shared power grid.',
    runOfShow: [
      '14:00 Gates and a silent line check on the main arrays',
      '20:15 Headline set opens with the LED spine at full block pattern',
      '23:10 Curfew, blackout and a 45-minute load-out window'
    ],
    gear: [
      '24 × L-Acoustics K2 per side',
      'DiGiCo Quantum 338 at front of house',
      'grandMA3 full-size, 4,096 parameters',
      'ROE Visual Carbon X, 6.67 mm pitch',
      'Robe BMFL and MAC Aura PXL fixtures',
      'Brompton Tessera SX40 processing'
    ]
  },
  {
    id: 'static-bloom',
    title: 'Static Bloom Tour',
    city: 'Rotterdam',
    year: '2025',
    role: 'Lighting and LED visuals',
    format: 'Arena tour, 14 dates',
    image: showStaticBloom,
    imageAlt: 'Arena full of magenta and cyan stage beams',
    summary:
      'Fourteen arena dates across Europe. One cue stack carried the whole tour, re-timed for each room in 20 minutes.',
    runOfShow: [
      '17:30 Doors with house lights at a warm 20 percent',
      '20:45 Set opens on a single cyan beam and a sub drop',
      '22:20 Walk-out cue runs on a two-minute timecode loop'
    ],
    gear: [
      'grandMA3 full-size with four NPUs',
      '48 × Robe BMFL WashBeam',
      '24 × Martin MAC Aura PXL',
      'ROE Visual Carbon X, 4.8 mm pitch',
      'Brompton Tessera SX40 at 120 Hz',
      'MA Lighting timecode locked to the mix'
    ]
  },
  {
    id: 'ochre-nights',
    title: 'Ochre Nights',
    city: 'Seoul',
    year: '2025',
    role: 'Sound system design',
    format: 'Warehouse, 6 nights',
    image: showOchreNights,
    imageAlt: 'Indoor concert crowd with hands raised under warm stage lighting',
    summary:
      'Six nights in a concrete warehouse with a low ceiling, tight curfew and neighbours in the same block.',
    runOfShow: [
      '18:00 Room tuning and noise checks with the local sound team',
      '19:30 Doors, background playlist at 82 dB LAeq',
      '21:00 Headline set with a hard 96 dB limit at the mixer'
    ],
    gear: [
      'd&b audiotechnik KSL arrays, 16 boxes',
      '12 × d&b SL-SUB cardioid subs',
      'DiGiCo SD12 at front of house',
      'Shure Axient Digital wireless',
      'Aux-fed vocal underfill delay',
      '4 × Lab.gruppen PLM+ amps'
    ]
  },
  {
    id: 'halfmoon-grove',
    title: 'Halfmoon Grove',
    city: 'Portland',
    year: '2024',
    role: 'Stage build and rigging',
    format: 'Forest amphitheatre, 2 days',
    image: showHalfmoon,
    imageAlt: 'Dark forest venue with an LED screen stage and crowd in silhouette',
    summary:
      'A natural amphitheatre under tall firs, with a low roof line and a ban on overhead flights.',
    runOfShow: [
      '08:00 Site walk with the arborist and a ground-load check',
      '15:30 Full rigging inspection before soundcheck',
      '19:45 Sunset set, stage lights rising as the forest goes dark'
    ],
    gear: [
      'ROE Visual Black Onyx LED panels',
      '16 × L-Acoustics Kara II',
      '8 × L-Acoustics SB18 subs',
      'Robe Spiider on ground totems',
      'Avolites Diamond 9 console',
      'Silent generator distro at 64 A'
    ]
  },
  {
    id: 'voltage-pier',
    title: 'Voltage Pier',
    city: 'Osaka',
    year: '2024',
    role: 'Full production',
    format: 'Waterfront festival, 2 days',
    image: showVoltagePier,
    imageAlt: 'A massive night festival crowd facing a spider-shaped stage structure with bright beams',
    summary:
      'Two nights on reclaimed dockland: a 22,000-capacity floor, sea wind and a 23:00 hard curfew.',
    runOfShow: [
      '13:00 Rigging sign-off and wind monitoring live',
      '19:00 Doors open on the first main-stage set',
      '22:40 Final set ends with a low-end latch and a silent count'
    ],
    gear: [
      '32 × L-Acoustics K1 and Kara downfill',
      '24 × L-Acoustics KS28 subs',
      'DiGiCo Quantum 338 at monitors',
      '72 × Robe BMFL and SuperSpider',
      'grandMA3 full-size plus one light',
      '560 m² ROE Visual LED canopy'
    ]
  },
  {
    id: 'afterhours-relay',
    title: 'Afterhours Relay',
    city: 'Manchester',
    year: '2023',
    role: 'Club rig and DMX programming',
    format: 'Warehouse club, 9 nights',
    image: showAfterhours,
    imageAlt: 'DJ performing in blue and magenta smoke under bright club lights',
    summary:
      'Nine Saturday nights in a brick warehouse with a 1,200 capacity and a resident DJ roster.',
    runOfShow: [
      '22:00 Doors and a 15-minute DMX line check',
      '00:30 Peak set, haze and strobes strictly on the snare',
      '03:00 Close with house lights and a full power-down'
    ],
    gear: [
      '12 × Martin MAC Aura PXL',
      '8 × Robe Spiider',
      'grandMA3 light console',
      'Pioneer DJM-V10 mixer',
      '2 × Pioneer CDJ-3000 players',
      'XTA DP448 processing'
    ]
  }
];

export const RIG_MODES = [
  {
    id: 'audio',
    label: 'Line Array Audio',
    heading: 'Line Array Audio',
    blurb: 'Sound systems designed around the room first and the spec sheet second.',
    specs: [
      { label: 'Coverage', value: 'Arena floor to upper bowl, with 360-degree fill where the room asks for it' },
      { label: 'System', value: '24 × L-Acoustics K2 per side, 12 × KS28 cardioid subs under the stage' },
      { label: 'Levels', value: '102 dB LAeq at front of house, 118 dB peak at the front barrier' },
      { label: 'Control', value: 'DiGiCo Quantum 338 with 64 channels of Optocore' },
      { label: 'Tuning', value: 'Delay rings at 42 m and 78 m, phase-aligned to within 1.8 ms' }
    ]
  },
  {
    id: 'light',
    label: 'Kinetic DMX Light',
    heading: 'Kinetic DMX Light',
    blurb: 'Moving light rigs programmed on timecode, rehearsed at full trim before doors.',
    specs: [
      { label: 'Fixtures', value: '48 × Robe BMFL WashBeam plus 24 × Martin MAC Aura PXL' },
      { label: 'Control', value: 'grandMA3 full-size, 4,096 parameters over 24 sACN universes' },
      { label: 'Timing', value: '16-bit pan and tilt, 0.3 s cue crossfades locked to show tempo' },
      { label: 'Rigging', value: '12 winched trusses, each load-limited to 82 percent' },
      { label: 'Safety', value: 'Every cue rehearsed at full trim with a spotter on every truss' }
    ]
  },
  {
    id: 'led',
    label: 'Real-Time LED Visuals',
    heading: 'Real-Time LED Visuals',
    blurb: 'Pixel walls mapped, colour-matched and genlocked so the camera sees what the crowd sees.',
    specs: [
      { label: 'Surface', value: '640 m² ROE Visual Carbon X at 6.67 mm pixel pitch' },
      { label: 'Processing', value: 'Brompton Tessera SX40 at 120 Hz, genlocked to the camera system' },
      { label: 'Media', value: 'Notch and TouchDesigner playback at 60 fps, 10-bit colour' },
      { label: 'Canvas', value: '10,240 × 3,840 pixel canvas mapped across 14 processor tiles' },
      { label: 'Power', value: 'Six 400 A feeds with a clean neutral dedicated to the pixel wall' }
    ]
  }
];

export const STUDIO = {
  heading: 'A small crew that lives at the desk',
  paragraphs: [
    'Voltaic Sound Lab started in 2017 in a converted Lisbon warehouse with one van, a borrowed lighting desk and a stubborn idea that a stage should feel alive before the first note lands. Today we are a tight crew of designers, audio engineers, lighting programmers and LED technicians who follow a show from the first site visit to the last load-out.',
    'We keep the crew small on purpose. The person who draws your stage is the person standing at the desk during the show call, and nobody hands your room to a subcontractor without telling you.'
  ],
  crewHeading: 'Who you will meet on the advance',
  crew: [
    {
      name: 'Mara Solberg',
      role: 'Production designer',
      line: 'Draws the stage, sightlines and crowd flow. Fifteen years on festival sites and four main stages.'
    },
    {
      name: 'Dev Raghunathan',
      role: 'Head of audio',
      line: 'Designs and tunes every PA, from 1,200-cap rooms to 38,000 outdoors.'
    },
    {
      name: 'Lena Okafor',
      role: 'Lighting director',
      line: 'Writes the show, runs timecode and keeps every cue on the beat.'
    },
    {
      name: 'Tobias Varela',
      role: 'LED and playback lead',
      line: 'Maps pixels, builds the playback rig and keeps 640 m² of wall alive.'
    },
    {
      name: 'Hana Petrov',
      role: 'Technical producer',
      line: 'Owns the advance: rigging plans, power, permits, trucks and call sheets.'
    }
  ],
  processHeading: 'How an advance runs',
  process: [
    {
      title: 'Advance and drawings',
      body: 'Six to twelve weeks out we trade drawings, venue specs, power, rigging loads and curfew times. You get one advance document with everything the local crew needs.'
    },
    {
      title: 'Load-in and focus',
      body: 'Two to four days before doors the local crew builds to our drawings while we focus fixtures, shoot the PA and run every cue at full level.'
    },
    {
      title: 'Show call',
      body: 'On show day we own the room from midday. We call doors, run the set with stage management and stay through load-out until the dock is clear.'
    }
  ]
};

export const CONTACT = {
  heading: 'Tell us about the room',
  lede: 'Share the date, the scale and what you need the stage to do. We reply to every advance note within two working days.',
  inboxLabel: 'Advance inbox',
  copyLabel: 'Copy email',
  copiedLabel: 'Copied',
  scales: [
    'Club (up to 1,500)',
    'Theatre (1,500 to 4,000)',
    'Arena (4,000 to 20,000)',
    'Festival (20,000+)'
  ],
  fields: {
    name: 'Name',
    email: 'Email',
    date: 'Event date',
    scale: 'Stage scale',
    note: 'Note'
  },
  placeholders: {
    name: 'Your name',
    email: 'you@studio.com',
    scale: 'Choose a scale',
    note: 'Room, city, dates and what you need from the rig'
  },
  errors: {
    name: 'Enter your name.',
    email: 'Enter a valid email address.',
    date: 'Choose a date from today onward.',
    scale: 'Choose a stage scale.',
    note: 'Tell us a little about the event (at least 10 characters).'
  },
  submit: 'Send booking inquiry',
  receiptHeading: 'Advance note ready',
  receiptHint: 'Open the email draft to send it to the advance inbox, or copy the address and send it from your own mail app.',
  mailtoLabel: 'Open email draft',
  resetLabel: 'Write another inquiry'
};
