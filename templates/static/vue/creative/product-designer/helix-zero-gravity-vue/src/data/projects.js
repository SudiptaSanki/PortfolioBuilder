// Helix 6 — eight selected projects. Every plate artwork is drawn procedurally
// on Canvas 2D from the `art` descriptors below (zero external images).

export const CATEGORIES = ['All', 'Spatial', 'Hardware', 'Brand']

export const PROJECTS = [
  {
    id: 'orbit-lens',
    index: '01',
    title: 'Orbit Lens',
    category: 'Spatial',
    year: '2026',
    client: 'Field Atelier',
    headline: 'A handheld optical lens that pins 3D notes onto real surfaces.',
    summary:
      'A palm-sized optical instrument that recognises structural markers and holds annotations in place as you walk around them.',
    body: [
      'Field Atelier came to us with a surveyor’s loupe and a stubborn problem: site teams still carry paper notes up scaffolding. Orbit Lens reads structural markers and keeps annotations fixed in space, legible in direct sun, with no screen at all.',
      'We designed the optical path, the cylindrical aluminium body and the spatial interface that floats at the edge of your view. Notes appear at a fixed focal distance and are dismissed with a half turn of the focus ring. The final tool weighs less than a set of keys.',
    ],
    metrics: [
      { value: '14 wk', label: 'concept to tooling' },
      { value: '38 g', label: 'titanium and glass body' },
      { value: '3.2 mm', label: 'anchor drift at two metres' },
    ],
    deliverables: [
      'Optical bench prototype',
      'Industrial and CMF design',
      'Spatial UI motion spec',
      'Anodise and glass finish samples',
      'Tooling handoff pack',
      'Launch film direction',
    ],
    role: 'Industrial design, optics, interface motion',
    art: {
      motif: 'aperture',
      bg: ['#0E2E9E', '#2B61FF'],
      ink: '#FFFFFF',
      accent: '#9CC8FF',
      accent2: '#2BD3A2',
    },
  },
  {
    id: 'tide-chair',
    index: '02',
    title: 'Tide Chair',
    category: 'Hardware',
    year: '2026',
    client: 'Marlow Furniture',
    headline: 'A cantilevered lounge chair that flexes like a diving board.',
    summary:
      'One bent aluminium blade, a cast foot and a glass-fibre seat that gives 18 mm under load and recovers in under a second.',
    body: [
      'Marlow asked for a lounge chair thin enough to read as a single gesture. Tide is a single bent aluminium blade held in a cast-iron foot, with a glass-fibre seat that breathes under weight and settles back without a sound.',
      'We prototyped seven curvature profiles and tested the final blade through forty thousand cycles. The cool grey anodise picks up whatever light the room gives it, so the chair changes temperature with the space around it.',
    ],
    metrics: [
      { value: '7', label: 'curvature profiles tested' },
      { value: '40k', label: 'load cycles passed' },
      { value: '11.4 kg', label: 'total chair weight' },
    ],
    deliverables: [
      'Ergonomic and form studies',
      'Structural prototyping',
      'Anodise and surface specification',
      'Assembly jig design',
      'Seat fabric tooling',
      'Launch photography direction',
    ],
    role: 'Industrial design, structural prototyping',
    art: {
      motif: 'arc',
      bg: ['#EDF1F6', '#B9CBDE'],
      ink: '#18202A',
      accent: '#2455FF',
      accent2: '#0EA57A',
    },
  },
  {
    id: 'lumen-case',
    index: '03',
    title: 'Lumen Case',
    category: 'Hardware',
    year: '2026',
    client: 'Lumen Audio',
    headline: 'A phone case that turns any tabletop into a soft speaker.',
    summary:
      'A single milled pocket of acoustic channels that couples to the table like a resonator, with no battery and no electronics.',
    body: [
      'Lumen Audio wanted a case that makes a phone louder without a battery or a port. We designed one milled pocket of acoustic channels in the back plate that couples to furniture like a resonator, lifting output by nine decibels with no electronics at all.',
      'Twelve rounds tuned the channel depth and the edge seal. The outside stays a clean matte slate, with one small mint dot marking the acoustic vent so you know where to rest your thumb.',
    ],
    metrics: [
      { value: '+9 dB', label: 'measured at 500 Hz' },
      { value: '0 mAh', label: 'no battery inside' },
      { value: '12', label: 'acoustic iterations' },
    ],
    deliverables: [
      'Acoustic chamber design',
      'CNC aluminium prototypes',
      'Polymer material research',
      'Colour and finish system',
      'Packaging concept',
      'Trade-show prototype run',
    ],
    role: 'Hardware design, acoustics, CMF',
    art: {
      motif: 'waves',
      bg: ['#131A24', '#2C3B4E'],
      ink: '#FFFFFF',
      accent: '#7FCBFF',
      accent2: '#2BD3A2',
    },
  },
  {
    id: 'vantablue-identity',
    index: '04',
    title: 'Vantablue Identity',
    category: 'Brand',
    year: '2026',
    client: 'Vantablue Climate Bureau',
    headline: 'An identity for a climate data bureau, cool blues on silver stock.',
    summary:
      'A wordmark that loses a letter to the horizon, four inks and a data-visual language with fixed type sizes and colour bands.',
    body: [
      'Vantablue publishes air-quality readings that city governments actually act on, but the old brand read like a lab report. We built a wordmark that slips below a horizon line, a cool blue printed on silver stock, and a chart language where every reading has a fixed type size and colour band.',
      'The system runs on four inks and ships as a ninety-six page guidelines book plus a live type-and-chart kit that the bureau’s analysts can drop into any report without a designer.',
    ],
    metrics: [
      { value: '4 inks', label: 'print and screen system' },
      { value: '96 pp', label: 'guidelines book' },
      { value: '22', label: 'data chart components' },
    ],
    deliverables: [
      'Wordmark and monogram',
      'Colour and data bands',
      'Type and grid system',
      'Chart component kit',
      'Guidelines book',
      'Stationery and report covers',
    ],
    role: 'Brand strategy, identity design, data typography',
    art: {
      motif: 'glyph',
      bg: ['#F7F9FC', '#CAD7E7'],
      ink: '#18202A',
      accent: '#2455FF',
      accent2: '#0EA57A',
    },
  },
  {
    id: 'form-zero',
    index: '05',
    title: 'Form Zero',
    category: 'Spatial',
    year: '2026',
    client: 'Forma Biennale',
    headline: 'An exhibition system of suspended glass panels for a design biennale.',
    summary:
      'Nineteen glass panels hung at shoulder height from a single rail, each holding a live model, pushed aside by visitors and reset by gravity.',
    body: [
      'Form Zero was the entrance hall of a design biennale: nineteen glass panels hung from one overhead rail, each holding a live CAD model. Visitors pushed panels aside to walk through, and the arrangement swung back into line on its own.',
      'We engineered the rail and cable tensions, then wrote the projected typography that travels across each pane as it swings. The room reads as a single instrument that the crowd plays without touching a button.',
    ],
    metrics: [
      { value: '19', label: 'suspended glass panels' },
      { value: '6 wk', label: 'install window' },
      { value: '240 m²', label: 'exhibition floor' },
    ],
    deliverables: [
      'Spatial concept and choreography',
      'Rail and cable engineering',
      'Panel graphics and typography',
      'Projection calibration',
      'Visitor flow testing',
      'Install supervision',
    ],
    role: 'Spatial design, exhibition engineering, motion',
    art: {
      motif: 'panels',
      bg: ['#EEF5F4', '#BFD7E2'],
      ink: '#18202A',
      accent: '#2455FF',
      accent2: '#0EA57A',
    },
  },
  {
    id: 'pulse-deck',
    index: '06',
    title: 'Pulse Deck',
    category: 'Hardware',
    year: '2026',
    client: 'Pulse Labs',
    headline: 'A haptic mixing surface for spatial audio studios.',
    summary:
      'Twelve fader lanes that push back against your fingers, showing where a sound sits in height and depth without a glance.',
    body: [
      'Pulse Deck is a twelve-fader surface for engineers working in spatial audio. Each lane carries a small linear actuator, so the desk pushes back against your fingers to show where a source sits in height and depth.',
      'We designed the layout, the machined aluminium plate and the force curve that stays legible after a ten-hour session. The haptics are tuned to feel like a soft detent rather than a vibration, so the ears stay on the mix.',
    ],
    metrics: [
      { value: '12', label: 'force-feedback lanes' },
      { value: '1 kHz', label: 'haptic update rate' },
      { value: '18 mo', label: 'from sketch to run' },
    ],
    deliverables: [
      'Interface layout and ergonomics',
      'Actuator and force-curve tuning',
      'Desk body and plate design',
      'Keycap and fader manufacture',
      'Firmware interaction spec',
      'Studio beta programme',
    ],
    role: 'Hardware design, haptics, interface',
    art: {
      motif: 'bars',
      bg: ['#101B3E', '#2455FF'],
      ink: '#FFFFFF',
      accent: '#7FE0FF',
      accent2: '#2BD3A2',
    },
  },
  {
    id: 'aster-roof',
    index: '07',
    title: 'Aster Roof',
    category: 'Spatial',
    year: '2026',
    client: 'Aster Gardens',
    headline: 'A responsive canopy that opens and closes with the weather.',
    summary:
      'Thirty-six glass-fibre petals pulled by one cable that reads rain, wind and sun, closing in forty seconds when the sky turns.',
    body: [
      'Aster Roof is a fourteen-metre canopy over a public garden pavilion. Thirty-six translucent petals are pulled by a single cable that reads rain, wind and sun sensors on the ridge. On a bright day the petals open into a sixty percent shade pattern; when rain arrives they close in under forty seconds.',
      'We developed the petal geometry, the cable logic and the small public display that tells visitors what the roof is about to do, so the mechanism reads as a living thing rather than a machine.',
    ],
    metrics: [
      { value: '36', label: 'glass-fibre petals' },
      { value: '40 s', label: 'full close under rain' },
      { value: '14 m', label: 'clear span' },
    ],
    deliverables: [
      'Petal geometry and folding study',
      'Cable and sensor control logic',
      'Structural engineering liaison',
      'Weather response tuning',
      'Public display and signage',
      'On-site commissioning',
    ],
    role: 'Spatial design, mechanism, interaction',
    art: {
      motif: 'petals',
      bg: ['#E4EEF9', '#98B8E6'],
      ink: '#18202A',
      accent: '#2455FF',
      accent2: '#0EA57A',
    },
  },
  {
    id: 'kite-os',
    index: '08',
    title: 'Kite OS',
    category: 'Brand',
    year: '2026',
    client: 'Kite Logistics',
    headline: 'Design system and motion language for a drone logistics startup.',
    summary:
      'A compact identity, forty glyphs and a motion rule where every element travels on a shallow arc before it settles.',
    body: [
      'Kite moves lab samples between hospitals by drone, and needed a brand that felt calm at sixty metres up. Kite OS is a compact identity, a forty-glyph icon set and a motion language borrowed from the flight path of the aircraft.',
      'Every interface element travels along a shallow arc before it settles, a rule shared by the control-room dashboard, the flight status app and the livery on all three airframes.',
    ],
    metrics: [
      { value: '40', label: 'custom glyphs' },
      { value: '6', label: 'surfaces shipped' },
      { value: '1', label: 'motion spec for product and film' },
    ],
    deliverables: [
      'Identity and wordmark',
      'Forty-glyph icon set',
      'Livery for three airframes',
      'Motion language and tokens',
      'Control-room dashboard UI',
      'Flight status mobile app',
    ],
    role: 'Brand systems, motion design, product UI',
    art: {
      motif: 'orbit',
      bg: ['#0C1524', '#1E3459'],
      ink: '#FFFFFF',
      accent: '#7FA0FF',
      accent2: '#2BD3A2',
    },
  },
]

export const PRACTICE_PILLARS = [
  {
    icon: 'orbit',
    title: 'Spatial interfaces',
    body: 'Product interfaces that live in three dimensions: AR anchors, camera-driven views, spatial audio controls and the motion rules that keep them calm.',
    points: ['Spatial UI and motion specs', 'WebGL and shader prototypes', 'Testing in device and in room'],
  },
  {
    icon: 'box',
    title: 'Industrial hardware',
    body: 'From the first ergonomic sketch to tooling: enclosures, mechanisms, acoustics and finishes that survive a production line.',
    points: ['Form and CMF studies', 'Mechanism and acoustic prototypes', 'Tooling and supplier handoff'],
  },
  {
    icon: 'pen',
    title: 'Brand and motion',
    body: 'Identity systems built to move: wordmarks, data typography, icon sets and a motion language product teams can actually implement.',
    points: ['Identity and typography', 'Design systems and tokens', 'Launch films and motion kits'],
  },
]

export const ROSTER = [
  { initials: 'MO', name: 'Mira Okafor', role: 'Creative director', base: 'Rotterdam' },
  { initials: 'JV', name: 'Jonas Vestergaard', role: 'Industrial designer', base: 'Copenhagen' },
  { initials: 'IC', name: 'Ines Carvalho', role: 'Interaction engineer', base: 'Lisbon' },
  { initials: 'RT', name: 'Ren Takahashi', role: 'Motion and shaders', base: 'Kyoto' },
  { initials: 'PN', name: 'Priya Natarajan', role: 'Brand systems', base: 'Bengaluru' },
  { initials: 'SH', name: 'Sami Haddad', role: 'Prototyping lead', base: 'Beirut' },
]

export const ENGAGEMENTS = ['Spatial interface', 'Industrial hardware', 'Brand and motion', 'Not sure yet']
export const TIMELINES = ['Within 3 months', '3 to 6 months', '6 to 12 months', 'Just exploring']

export const STUDIO_EMAIL = 'studio@helixsix.example'
