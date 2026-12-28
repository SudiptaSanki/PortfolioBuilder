/* Niko Lindholm — Coordinate-Grid Kinetic Portfolio.
   Everything a new owner needs to edit lives in this one file: identity, hero tokens,
   the seven builds, engagement tiers, stack, timeline, testimonials and form options. */

export const PROFILE = {
  name: 'Niko Lindholm',
  wordmark: 'LINDHOLM',
  role: 'Independent Motion & Creative Developer',
  email: 'hello@nikolindholm.studio',
  location: 'Helsinki, Finland',
  coords: '60.1709°N · 24.9384°E',
  timezone: 'Europe/Helsinki',
  availability: 'Q1 2027 · 1 slot open',
  bookingFrom: 'Booking from 5 Jan 2027',
  responseTime: 'Replies within one working day',
  dayRate: '€950',
  dayRateNote: 'Day rate for studios and agencies. Minimum two days.',
  socials: [
    ['GitHub', '@niko-lindholm'],
    ['X', '@niko_grid'],
    ['LinkedIn', 'in/nikolindholm'],
    ['Read.cv', 'niko']
  ]
};

export const NAV = [
  { id: 'builds', no: '01', label: 'Index' },
  { id: 'services', no: '02', label: 'Services' },
  { id: 'stack', no: '03', label: 'Stack' },
  { id: 'timeline', no: '04', label: 'Timeline' },
  { id: 'words', no: '05', label: 'Words' },
  { id: 'contact', no: '06', label: 'Contact' }
];

/* Scattered kinetic type. x/y are anchor percentages inside the hero box.
   `tone` maps to ink colour, `size` to the type scale, `rot` is the resting tilt.
   Kept deliberately sparse: three role words, the availability line, one
   coordinate, one scroll cue. */
export const HERO_TOKENS = [
  { id: 'motion', text: 'MOTION', x: '15%', y: '20%', tone: 'bone', size: 'lg', rot: -2.2 },
  { id: 'creative', text: 'CREATIVE', x: '19.5%', y: '28%', tone: 'red', size: 'lg', rot: 0 },
  { id: 'developer', text: 'DEVELOPER', x: '25%', y: '35.5%', tone: 'red', size: 'lg', rot: 0 },
  { id: 'available', text: 'AVAILABLE', x: '40%', y: '26.5%', tone: 'red', size: 'lg', rot: 0 },
  { id: 'for', text: 'FOR', x: '54%', y: '26.5%', tone: 'red', size: 'lg', rot: 0 },
  { id: 'freelance', text: 'FREELANCE', x: '40%', y: '33.5%', tone: 'red', size: 'lg', rot: 0 },
  { id: 'projects', text: 'PROJECTS', x: '47.5%', y: '40.5%', tone: 'red', size: 'lg', rot: 0 },
  { id: 'coords', text: 'HELSINKI · 60.17°N', x: '66%', y: '16%', tone: 'steel', size: 'mono', rot: 0 },
  { id: 'scroll', text: 'SCROLL\nDOWN', right: '5.5%', y: '57%', tone: 'red', size: 'md', rot: 0, align: 'right' }
];

export const DISCIPLINES = ['All', 'WebGL', 'Motion', 'Design Systems', 'Audio'];

export const PROJECTS = [
  {
    id: 'aurelia-flux',
    no: '01',
    name: 'Aurelia Flux',
    client: 'Aurelia Lighting',
    discipline: 'WebGL',
    year: '2026',
    role: 'Creative direction, GLSL, front-end',
    timeline: '6 weeks',
    demo: 'flux',
    descriptor: 'A real-time light simulator for a Nordic architectural lighting studio.',
    summary: 'Fluid light in a fragment shader, with the copy riding on top.',
    stack: ['Three.js', 'GLSL', 'FBO simulation', 'Vite'],
    metric: { value: '60', unit: 'fps', label: 'locked on a 4-year-old Android' },
    metrics: [
      { value: '60', unit: 'fps', label: 'locked on mid-range Android' },
      { value: '4.1', unit: 'MB', label: 'first load, fonts included' },
      { value: '2.3×', unit: '', label: 'more project inquiries' }
    ],
    brief:
      'Aurelia Lighting wanted a homepage that behaved like their fixtures: light moving through a dark room. Static renders made the product look like every other lamp catalogue.',
    approach:
      'I built a small fluid simulation that runs in a fragment shader. Pointer movement stirs the light field, and the page copy sits on top with a measured frame budget for mid-range phones.',
    outcome:
      'The launch page went live in February 2026. Inquiry forms doubled in the first quarter, and the studio now opens pitch meetings with the simulator running.',
    highlights: [
      'Adaptive resolution scaler keeps frame time under 14 ms',
      'A pre-rendered loop covers browsers without WebGL2',
      'Ships as 4.1 MB total with every font inlined'
    ]
  },
  {
    id: 'kide-waveform',
    no: '02',
    name: 'Kide Waveform',
    client: 'Kide Audio',
    discipline: 'Audio',
    year: '2026',
    role: 'Design, Web Audio engineering',
    timeline: '5 weeks',
    demo: 'wave',
    descriptor: 'A browser synth and generative player for an independent sample label.',
    summary: 'Twelve pads, eight oscillators and a waveform you can play with one finger.',
    stack: ['Web Audio API', 'React', 'Canvas 2D', 'Tone.js'],
    metric: { value: '11', unit: 'ms', label: 'tap-to-sound latency' },
    metrics: [
      { value: '11', unit: 'ms', label: 'tap-to-sound latency' },
      { value: '18k', unit: '', label: 'sessions in month one' },
      { value: '+41', unit: '%', label: 'sample pack conversion' }
    ],
    brief:
      'Kide sells sample packs to producers who audition everything on their phones. The old player was a list of download buttons and a waveform image.',
    approach:
      'One small synthesizer with eight oscillators and a delay bus. Visitors get a playable twelve-pad grid and a generative Waveform mode that redraws as it plays. Keyboard and MIDI input work on desktop.',
    outcome:
      '18,000 sessions in the first month. The Waveform page became the label\'s most-shared link, and sample pack conversion rose 41% against the previous quarter.',
    highlights: [
      'AudioWorklet keeps interaction latency at 11 ms',
      'Silent by default: sound starts only after one clear tap',
      'Keyboard mapping and MIDI input on desktop'
    ]
  },
  {
    id: 'takt-motion-kit',
    no: '03',
    name: 'Takt Motion Kit',
    client: 'Takt Studio',
    discipline: 'Motion',
    year: '2025',
    role: 'Motion system, scroll engine',
    timeline: '4 weeks',
    demo: 'ease',
    descriptor: 'Twenty-four named motion moves and a scroll engine for a product launch.',
    summary: 'One physics model, named moves, no more guessing durations.',
    stack: ['GSAP', 'Spring solver', 'Lenis', 'IntersectionObserver'],
    metric: { value: '24', unit: 'moves', label: 'on one 6 kB physics core' },
    metrics: [
      { value: '24', unit: 'moves', label: 'named and documented' },
      { value: '12', unit: 'ms', label: 'worst frame time on M1' },
      { value: '3', unit: 'days', label: 'to roll out six feature pages' }
    ],
    brief:
      'Takt was launching six features in one week and every team animated things differently. The brief asked for a shared vocabulary the teams could ship with.',
    approach:
      'I wrote 24 motion moves as small named functions on one spring solver. Mass, stiffness and overshoot come from three tokens, so a move feels the same wherever it is used.',
    outcome:
      'Three product teams shipped the launch in three days. New pages now borrow moves by name, like card-settle or rail-tick, instead of guessing numbers. The kit became part of Takt\'s internal design system.',
    highlights: [
      '24 named moves in a single 6 kB module',
      'prefers-reduced-motion handled inside every move',
      'Transform-only animation, measured at 60 fps'
    ]
  },
  {
    id: 'norr-layout-system',
    no: '04',
    name: 'Norr Layout System',
    client: 'Norr Type Foundry',
    discipline: 'Design Systems',
    year: '2025',
    role: 'Design engineering, documentation',
    timeline: '8 weeks',
    demo: 'tokens',
    descriptor: 'A token pipeline and layout kit for a growing type foundry.',
    summary: 'One source for 240 tokens, exported to CSS, TypeScript and the docs.',
    stack: ['Figma variables', 'React', 'Style Dictionary', 'MDX'],
    metric: { value: '68', unit: '%', label: 'faster specimen page assembly' },
    metrics: [
      { value: '240', unit: 'tokens', label: 'from one Figma source' },
      { value: '68', unit: '%', label: 'faster page assembly' },
      { value: '0', unit: '', label: 'axe violations at launch' }
    ],
    brief:
      'Norr\'s specimen pages were rebuilt by hand each time, with six spacing scales and colour values copied from whichever file was open.',
    approach:
      'One token source in Figma variables, exported through Style Dictionary into CSS custom properties and TypeScript. On top sits a twelve-column layout kit with fourteen named page recipes.',
    outcome:
      'Assembling a new specimen page went from two days to about half a day. The team tracks one spacing scale, and the launch audit passed with zero violations.',
    highlights: [
      '240 tokens, one source, three outputs',
      'Fourteen layout recipes cover every page archetype',
      'A weekly check keeps Figma and code in sync'
    ]
  },
  {
    id: 'meridian-particle-field',
    no: '05',
    name: 'Meridian Particle Field',
    client: 'Meridian Optics',
    discipline: 'WebGL',
    year: '2025',
    role: 'Creative developer',
    timeline: '3 weeks',
    demo: 'particles',
    descriptor: 'A 280,000-particle title sequence for an optics conference.',
    summary: 'Glass refraction from the client\'s own lens data, in one draw call.',
    stack: ['WebGL2', 'GLSL', 'GPU instancing', 'Canvas 2D fallback'],
    metric: { value: '280k', unit: 'particles', label: 'in a single draw call' },
    metrics: [
      { value: '280k', unit: 'particles', label: 'in one draw call' },
      { value: '60', unit: 'fps', label: 'on the venue laptop' },
      { value: '9', unit: 's', label: 'seamless loop length' }
    ],
    brief:
      'The opening film for Meridian\'s annual optics summit had to feel like light bending through glass, played live from a laptop in the front row.',
    approach:
      'Every particle is simulated in a vertex shader and drawn with one instanced call. The path follows a refraction model lifted from Meridian\'s own lens data, so the motion matches the products on stage.',
    outcome:
      'Played live for 1,200 attendees and shipped as a loop for the trade stand. The same rig now drives Meridian\'s investor deck hero.',
    highlights: [
      '280,000 particles drawn in a single instanced call',
      'Lens curvature data comes from the client\'s own models',
      'Fixed nine-second loop with a manual scrub mode for talks'
    ]
  },
  {
    id: 'sisu-pulse-campaign',
    no: '06',
    name: 'Sisu Pulse Campaign',
    client: 'Sisu Coffee Roasters',
    discipline: 'Motion',
    year: '2024',
    role: 'Motion identity, template system',
    timeline: '4 weeks',
    demo: 'type',
    descriptor: 'A kinetic motion identity for a coffee roaster\'s first national campaign.',
    summary: 'Thirty-six templates driven by one idea: steam rises, then settles.',
    stack: ['After Effects', 'Lottie', 'Figma', 'Easing presets'],
    metric: { value: '4.6M', unit: 'views', label: 'in the first eight weeks' },
    metrics: [
      { value: '4.6M', unit: 'views', label: 'across the eight-week campaign' },
      { value: '+31', unit: '%', label: 'average completion lift' },
      { value: '36', unit: 'templates', label: 'across three aspect ratios' }
    ],
    brief:
      'Sisu had a logo and a wordmark but no motion rules. Their first national campaign needed 36 social cuts, made by two people.',
    approach:
      'The motion kit hangs on one behaviour: steam. Every transition rises from the bottom edge with a slow start and a fast tail. Two tokens, rise and settle, define both timing and easing.',
    outcome:
      'The campaign reached 4.6 million views in eight weeks. Average completion rose 31% against the previous ad set, and the two-person team still edits the templates a year later.',
    highlights: [
      '36 social templates across three aspect ratios',
      'Two motion tokens drive every cut',
      'Full After Effects project plus Lottie exports'
    ]
  },
  {
    id: 'helmi-component-grid',
    no: '07',
    name: 'Helmi Component Grid',
    client: 'Helmi Health',
    discipline: 'Design Systems',
    year: '2024',
    role: 'Component architecture, accessibility',
    timeline: '10 weeks',
    demo: 'grid',
    descriptor: 'An accessible React component library and docs for a health platform.',
    summary: '112 components, keyboard-first, tested where it matters.',
    stack: ['React 18', 'TypeScript', 'Radix Primitives', 'Storybook', 'Playwright'],
    metric: { value: '112', unit: 'components', label: 'adopted by 11 product teams' },
    metrics: [
      { value: '112', unit: 'components', label: 'documented with live examples' },
      { value: '94', unit: '%', label: 'branch coverage in Playwright' },
      { value: '11', unit: 'teams', label: 'adopted inside two quarters' }
    ],
    brief:
      'Helmi\'s patient portal and clinic tools were built by five teams from four different kits, with inconsistent keyboard behaviour and mismatched form controls.',
    approach:
      'We set an accessibility baseline first, then settled on 112 components built over Radix primitives. Every interactive state is covered by Playwright tests, and the docs show running code next to the API table.',
    outcome:
      'Eleven product teams adopted the library in two quarters. Keyboard-only flows passed the external audit on the first pass, and visual regression caught 38 bugs before release.',
    highlights: [
      '112 components documented with live examples',
      'Playwright suite at 94% branch coverage',
      'First external accessibility audit: zero critical findings'
    ]
  }
];

export const SERVICES = [
  {
    id: 'sprint',
    no: '01',
    name: 'Sprint',
    price: '€4,800',
    unit: 'fixed · one week',
    term: '5 working days',
    flag: '',
    best: 'One sharp problem: a hero shader, a motion study, a performance rescue.',
    includes: [
      'One focused outcome, scoped on day one',
      'Daily async updates with a build link',
      'Two rounds of revisions',
      'Source files and handover notes'
    ],
    cta: 'Book a sprint'
  },
  {
    id: 'build',
    no: '02',
    name: 'Build',
    price: 'from €14,000',
    unit: '3–6 weeks',
    term: 'Full project',
    flag: 'Most booked',
    best: 'A launch site or interactive piece taken from design to production.',
    includes: [
      'Discovery, prototype, build and QA',
      'Motion and WebGL work included',
      'Tested on real mid-range phones',
      'Two weeks of launch support'
    ],
    cta: 'Scope a build'
  },
  {
    id: 'retainer',
    no: '03',
    name: 'Retainer',
    price: '€6,500',
    unit: 'per month',
    term: '2 days a week',
    flag: '',
    best: 'A creative development partner on call for your product team.',
    includes: [
      'Eight days a month, reserved in your calendar',
      'Embedded in your stand-ups and boards',
      'Motion reviews and pair sessions',
      'Pause with two weeks\' notice'
    ],
    cta: 'Start a retainer'
  }
];

export const STACK = [
  {
    group: 'Graphics',
    items: [
      ['WebGL2 / GLSL', '7 yrs', 4],
      ['Three.js', '6 yrs', 4],
      ['Canvas 2D', '9 yrs', 4],
      ['Blender', '4 yrs', 3]
    ]
  },
  {
    group: 'Motion',
    items: [
      ['GSAP', '7 yrs', 4],
      ['Spring physics', '6 yrs', 4],
      ['Web Animations API', '5 yrs', 4],
      ['Lenis', '3 yrs', 3]
    ]
  },
  {
    group: 'Engineering',
    items: [
      ['React 18', '7 yrs', 4],
      ['TypeScript', '6 yrs', 4],
      ['Vite', '4 yrs', 4],
      ['Next.js', '3 yrs', 3]
    ]
  },
  {
    group: 'Audio',
    items: [
      ['Web Audio API', '5 yrs', 4],
      ['Tone.js', '3 yrs', 3],
      ['Max / MSP', '6 yrs', 3]
    ]
  },
  {
    group: 'Craft & QA',
    items: [
      ['Figma', '8 yrs', 4],
      ['Playwright', '3 yrs', 3],
      ['Core Web Vitals', '6 yrs', 4]
    ]
  }
];

export const TIMELINE = [
  {
    period: '2019 — Now',
    role: 'Independent creative developer',
    org: 'Self-employed · Helsinki',
    note: 'WebGL, motion and design systems for studios and product teams across Europe. More than 40 launches.',
    tags: ['WebGL', 'Motion', 'Design systems']
  },
  {
    period: '2017 — 2019',
    role: 'Senior creative developer',
    org: 'Väylä Digital · Helsinki',
    note: 'Led interactive production on three flagship retail sites and built the studio\'s first motion toolkit.',
    tags: ['Three.js', 'Animation', 'Team lead']
  },
  {
    period: '2015 — 2017',
    role: 'Front-end developer',
    org: 'Studio Pohjola · Turku',
    note: 'Campaign sites and interactive installations for cultural clients. First shaders, projected on a museum wall.',
    tags: ['Campaigns', 'Installations']
  },
  {
    period: '2011 — 2015',
    role: 'BSc, Media Technology',
    org: 'Tampere Institute of Technology',
    note: 'Thesis on real-time graphics for live performance. Sold a first audio visualiser in the second year.',
    tags: ['Education']
  }
];

export const TESTIMONIALS = [
  {
    quote:
      'Niko rebuilt our launch page around a shader people still email us about. He asked better questions than our agency did, and shipped two days early.',
    name: 'Eeva Koskinen',
    role: 'Brand Director · Aurelia Lighting',
    year: '2026'
  },
  {
    quote:
      'The synth is the best sales tool we have. Producers play with it for a minute, then they buy the pack. Nobody has to be told what to do.',
    name: 'Mikkel Sørensen',
    role: 'Founder · Kide Audio',
    year: '2026'
  },
  {
    quote:
      'Our teams stopped arguing about spacing within a month. The docs are plain, the components hold up, and nobody has opened a ticket about the grid in a year.',
    name: 'Priya Raman',
    role: 'Head of Product Design · Helmi Health',
    year: '2025'
  }
];

export const FORM = {
  disciplines: ['WebGL / shader work', 'Motion system', 'Design system', 'Audio / interactive', 'Not sure yet'],
  budgets: ['Under €5k', '€5k – €12k', '€12k – €25k', '€25k +', 'Need guidance'],
  timelines: ['As soon as possible', 'Q1 2027', 'Q2 2027', 'Second half of 2027', 'Flexible']
};

export const CV = {
  profile:
    'Motion and creative developer with nine years of experience in WebGL, kinetic typography, audio and design systems. Solo since 2019, working directly with founders and in-house teams from first sketch to launch.',
  experience: [
    ['2019 — Now', 'Independent creative developer', 'Helsinki · clients across Europe'],
    ['2017 — 2019', 'Senior creative developer', 'Väylä Digital, Helsinki'],
    ['2015 — 2017', 'Front-end developer', 'Studio Pohjola, Turku']
  ],
  selected: [
    ['2026', 'Aurelia Flux', 'Real-time WebGL light simulator for Aurelia Lighting'],
    ['2026', 'Kide Waveform', 'Browser synth and sample player for Kide Audio'],
    ['2025', 'Takt Motion Kit', '24-move motion system for Takt Studio'],
    ['2025', 'Norr Layout System', 'Token pipeline and layout kit for Norr Type Foundry'],
    ['2024', 'Helmi Component Grid', '112-component React library for Helmi Health']
  ],
  capabilities: [
    'WebGL2 / GLSL · Three.js · Canvas 2D',
    'GSAP · spring physics · Web Animations API',
    'React 18 · TypeScript · Vite · Next.js',
    'Web Audio API · Tone.js · Max / MSP',
    'Figma · Style Dictionary · Playwright'
  ],
  education: 'BSc, Media Technology · Tampere Institute of Technology · 2011–2015',
  languages: 'Finnish (native) · English (fluent) · Swedish (working)'
};
