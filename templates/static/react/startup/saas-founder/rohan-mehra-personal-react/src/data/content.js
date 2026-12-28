/* All words, numbers and sample links for Rohan Mehra's personal portfolio.
   Swap this file to make the template your own. Photography is loaded from Pexels
   with &fm=jpg pinned so every browser gets a paintable JPEG. */

export const pexels = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const PHOTOS = {
  about: pexels(928804, 1400),
  ledgerline: pexels(12969403, 1200),
  sift: pexels(3861957, 1200),
  kite: pexels(3471423, 1200),
  northstar: pexels(34803985, 1200),
  fieldnote: pexels(8961008, 1200),
  ananya: pexels(30004320, 320),
  vikram: pexels(33261955, 320)
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'builds', label: 'Builds' },
  { id: 'stack', label: 'Stack' },
  { id: 'notes', label: 'Notes' },
  { id: 'contact', label: 'Contact' }
];

export const HERO = {
  name: 'Rohan Mehra',
  role: 'Product builder',
  eyebrow: 'Portfolio / 2026',
  availability: 'Open for 2027 collaborations',
  lede:
    "I help small teams turn tangled ideas into calm, useful software — then obsess over the last 1% that makes it stick.",
  primaryCta: 'Explore Builds',
  secondaryCta: 'Say Hello',
  dragHint: 'Drag to orbit the stack',
  years: '07',
  yearsLabel: 'years shipping',
  yearsNote: 'Independent since 2019',
  productCount: '18',
  productLabel: 'products shipped',
  productNote: '0 → 1, across six industries',
  nowTitle: 'Now',
  nowText: 'Calmer finance ops for independent studios — now in private beta.',
  nowLink: 'Peek at the build',
  heroStats: [
    { value: '07', label: 'years shipping' },
    { value: '18', label: 'products shipped' },
    { value: 'BLR', label: 'Bengaluru · remote' }
  ]
};

export const PROOF_STRIP = ['Ledgerline', 'Sift', 'Northstar', 'Kite', 'Fieldnote'];

export const ABOUT = {
  story: [
    "I'm Rohan, a product builder based in Bengaluru. For the last seven years I've worked where product, design and engineering blur: writing the first spec, drawing the flow, building the prototype, then sitting with the edge cases until the thing feels calm.",
    "Most of my work has been 0→1 or the awkward second act — fintech ops, AI research tools, design systems, developer docs, field software. I usually join as the person who keeps the whole shape of the product in their head while shipping the next slice.",
    "I care about small teams, honest interfaces and software that leaves people with a little more attention than they arrived with. The rest is detail work, and the detail work is most of the job."
  ],
  signature: '— Rohan',
  photoCaption: 'My desk, most mornings. Filter coffee on the left, whiteboard in reach.',
  stats: [
    { value: '7 yrs', label: 'shipping software' },
    { value: '18', label: 'products launched' },
    { value: 'Bengaluru', label: 'remote, worldwide' }
  ],
  principles: [
    {
      n: '01',
      title: 'Make the next step obvious',
      body: "If someone has to ask what to do next, the screen isn't finished."
    },
    {
      n: '02',
      title: 'Respect attention like a budget',
      body: 'Fewer screens, fewer choices, fewer things pretending to be urgent.'
    },
    {
      n: '03',
      title: 'Ship, then sharpen',
      body: 'A live product teaches faster than another week of debate. I build for the feedback.'
    }
  ]
};

export const BUILDS = [
  {
    id: 'ledgerline',
    index: '01',
    name: 'Ledgerline',
    descriptor: 'Finance ops, minus the spreadsheet archaeology',
    category: 'Fintech · 0→1 product',
    year: '2026',
    role: 'Product lead + design engineer',
    cover: PHOTOS.ledgerline,
    coverAlt: 'Laptop showing a financial analytics dashboard on a desk',
    metric: '14 hrs',
    metricLabel: 'saved per studio every week',
    tags: ['React', 'TypeScript', 'Postgres', 'Stripe'],
    summary:
      'A calm workspace that pulls invoices, payouts and project margins into one weekly view for independent studios.',
    views: [
      {
        id: 'brief',
        tab: '01 Problem',
        title: 'Nine tabs, one question',
        body: [
          "Studio owners were running six-figure businesses from a patchwork of bank exports, invoicing tools and a colour-coded spreadsheet. Every Friday someone lost half a day checking what had actually been paid.",
          "The brief was simple to say and hard to build: show me what I earned, what is late, and what I should chase — before my second coffee."
        ],
        points: [
          'Owners checked the numbers four to six times a week',
          'Late invoices were usually spotted after thirty days',
          "Every tool kept its own version of 'customer'"
        ]
      },
      {
        id: 'build',
        tab: '02 Approach',
        title: 'One weekly number, then the receipts',
        body: [
          'I started with a single reconciled view and a rules engine that maps payouts back to invoices. The interface leads with one net figure, then lets you pull the thread down to a line item without losing your place.',
          'Payments run on Stripe with idempotent webhooks and a nightly reconciliation job. The hardest design work was the exception state: showing a mismatch without making every screen feel like an audit.'
        ],
        points: [
          'Single-source money model with an append-only ledger',
          'Stripe and bank-feed reconciliation with a short review queue',
          'Keyboard-first invoice actions and bulk reminders'
        ]
      },
      {
        id: 'impact',
        tab: '03 Outcome',
        title: 'Friday afternoons back',
        body: [
          'Ledgerline moved from a spreadsheet import to a daily habit in six weeks. Studios now open it on Monday to plan the week, not only at month-end to check the damage.',
          'The first ten design partners stayed past the paid beta, and the average time to send a reminder dropped from four days to under one.'
        ],
        metrics: [
          { value: '14 hrs', label: 'saved per studio / week' },
          { value: '92%', label: 'of invoices reconciled automatically' },
          { value: '4.8/5', label: 'average beta rating' }
        ]
      }
    ],
    links: [
      { label: 'Visit live product', href: 'https://ledgerline.studio', kind: 'live' },
      { label: 'Repo / build notes', href: 'https://github.com/rohanmehra/ledgerline', kind: 'repo' }
    ]
  },
  {
    id: 'sift',
    index: '02',
    name: 'Sift',
    descriptor: 'Research notes that arrive already thinking',
    category: 'AI research desk',
    year: '2025',
    role: 'Founding product engineer',
    cover: PHOTOS.sift,
    coverAlt: 'Laptop displaying a live data graph with a blue research backdrop',
    metric: '3.2×',
    metricLabel: 'faster research synthesis',
    tags: ['Next.js', 'OpenAI', 'pgvector', 'Edge'],
    summary:
      'An AI research desk that clusters interviews and support tickets into evidence you can trace back to the source.',
    views: [
      {
        id: 'brief',
        tab: '01 Problem',
        title: 'Forty tabs, no thread',
        body: [
          "Product teams were drowning in interview recordings, support threads and sales notes. Summaries existed everywhere; the actual why behind a decision was buried in a transcript nobody had time to reopen.",
          'The team wanted AI to do more than autocomplete a paragraph. They wanted a living map of what customers kept bringing up, with every claim linked to the exact sentence that proved it.'
        ],
        points: [
          'Insights were scattered across four tools and a shared drive',
          'Synthesis took a full week after every research sprint',
          'Teams distrusted summaries they could not verify'
        ]
      },
      {
        id: 'build',
        tab: '02 Approach',
        title: 'Clusters with receipts',
        body: [
          'Sift ingests interviews, tickets and call notes, then builds semantic clusters that a researcher names and edits. Every cluster opens into the source snippets, with speaker, date and project kept in view.',
          'I designed the citation-first interaction and built the ingestion pipeline: chunking, embeddings in pgvector, resumable jobs and streaming edge responses. The AI suggests the shape; the researcher keeps the pen.'
        ],
        points: [
          'Traceable AI summaries linked to timestamped source quotes',
          'Editable theme boards that update as new research lands',
          'Resumable ingestion for hour-long interviews and messy exports'
        ]
      },
      {
        id: 'impact',
        tab: '03 Outcome',
        title: 'From transcripts to decisions',
        body: [
          'What used to be a week of highlighting became an afternoon of arguing about the right thing: what the evidence meant and what to build next.',
          'Six weeks after launch, most active teams were opening Sift between research sprints, not just at the end of one. The source link became the most-clicked thing in the product.'
        ],
        metrics: [
          { value: '3.2×', label: 'faster synthesis' },
          { value: '68%', label: 'weekly active among paid teams' },
          { value: '12k', label: 'sources indexed in the first quarter' }
        ]
      }
    ],
    links: [
      { label: 'Visit live product', href: 'https://sift.design', kind: 'live' },
      { label: 'Repo / build notes', href: 'https://github.com/rohanmehra/sift', kind: 'repo' }
    ]
  },
  {
    id: 'kite',
    index: '03',
    name: 'Kite',
    descriptor: 'A motion system small teams can actually run',
    category: 'Design engineering',
    year: '2025',
    role: 'Design engineer',
    cover: PHOTOS.kite,
    coverAlt: 'Designer sketching a mobile interface prototype on paper at a desk',
    metric: '46%',
    metricLabel: 'less design-to-dev handoff time',
    tags: ['React', 'Framer Motion', 'Storybook', 'Figma'],
    summary:
      'A documented motion language and component kit that turned animation from a last-minute scramble into a shared default.',
    views: [
      {
        id: 'brief',
        tab: '01 Problem',
        title: 'Every screen moved differently',
        body: [
          'The product had good screens and no shared idea of how they should behave. Modals slid in one place and faded in another; every new feature meant another negotiation about duration and easing.',
          'The brief was to give a five-person team a small, opinionated motion system they could use without hiring a motion specialist or reading a 90-page manual.'
        ],
        points: [
          'Twelve different modal transitions across one product',
          'Animation usually added after the feature was already late',
          'No agreed timing, easing or reduced-motion behaviour'
        ]
      },
      {
        id: 'build',
        tab: '02 Approach',
        title: 'Three speeds and a rule of thumb',
        body: [
          'I distilled the library to three durations and two easing curves, then built each pattern as a React primitive with an honest Storybook page. Enter, exit and reduced-motion states live in the same file as the component.',
          'The docs lead with when to use something, not just how. A drawer is for a side task; a dialog is for a decision. If neither is true, do not use either. That one page killed most of the inconsistency.'
        ],
        points: [
          'Motion tokens: 120ms, 220ms and 360ms with two curves',
          'Accessible primitives for drawers, dialogs, toasts and lists',
          'Figma mirrors the code tokens so design and build stay in step'
        ]
      },
      {
        id: 'impact',
        tab: '03 Outcome',
        title: 'Animation stops being a favour',
        body: [
          'New screens started arriving with movement already built in. Designers stopped drawing three interaction states and hoping; engineers stopped guessing at timing in review.',
          'The kit is still the default two years on. More importantly, keyboard users and people who ask for reduced motion now get the same considered experience as everyone else.'
        ],
        metrics: [
          { value: '46%', label: 'less handoff time' },
          { value: '120', label: 'components on one shared language' },
          { value: '60 fps', label: 'on mid-range Android devices' }
        ]
      }
    ],
    links: [
      { label: 'Visit live kit', href: 'https://kite.design', kind: 'live' },
      { label: 'Repo / build notes', href: 'https://github.com/rohanmehra/kite', kind: 'repo' }
    ]
  },
  {
    id: 'northstar',
    index: '04',
    name: 'Northstar',
    descriptor: 'Docs people read before filing a ticket',
    category: 'Developer experience',
    year: '2024',
    role: 'Product designer + front-end',
    cover: PHOTOS.northstar,
    coverAlt: 'Laptop showing a design reference page in blue and purple light',
    metric: '31%',
    metricLabel: 'fewer support tickets',
    tags: ['MDX', 'Astro', 'Algolia', 'Design tokens'],
    summary:
      'A rebuilt developer documentation home with runnable examples, sharper search and a route back to the right product screen.',
    views: [
      {
        id: 'brief',
        tab: '01 Problem',
        title: 'Good docs, wrong front door',
        body: [
          "The documentation was accurate and almost impossible to navigate. Search returned eleven near-identical pages; code samples were screenshots; and readers who found the right answer had no path back to the screen where it mattered.",
          "Support tickets were climbing even though the answers already existed. The problem was not coverage. It was finding, trust and follow-through."
        ],
        points: [
          'Search success was below one in three sessions',
          'Code samples could not be copied or tried',
          'Every guide was a dead end with no next step'
        ]
      },
      {
        id: 'build',
        tab: '02 Approach',
        title: 'Search for intent, not keywords',
        body: [
          'I mapped the top fifty support questions to real reader intents, then restructured navigation around jobs: Connect, Build, Ship, Fix. Each page opens with the shortest route to a working result.',
          'Code blocks are live and copyable. A small help rail points back to the matching product view, and search results surface the exact heading instead of dumping people at the top of a long page. Everything ships as static MDX with a tiny token layer.'
        ],
        points: [
          'Intent-based sidebar and task-first page hierarchy',
          'Copyable, syntax-highlighted examples with shared snippets',
          'Search anchored to sections plus a contextual help rail'
        ]
      },
      {
        id: 'impact',
        tab: '03 Outcome',
        title: 'Fewer tickets, shorter fixes',
        body: [
          'Within a quarter, support volume dropped by almost a third while self-serve activation went up. The docs team edited one content layer instead of chasing stale screenshots.',
          'The strongest signal was smaller: engineers started pasting documentation links in customer replies without being asked. The docs had become the shortest path again.'
        ],
        metrics: [
          { value: '31%', label: 'fewer support tickets' },
          { value: '2.4×', label: 'engagement with key guides' },
          { value: '0.9s', label: 'median page load on mobile' }
        ]
      }
    ],
    links: [
      { label: 'Visit live docs', href: 'https://northstar.tools', kind: 'live' },
      { label: 'Repo / build notes', href: 'https://github.com/rohanmehra/northstar', kind: 'repo' }
    ]
  },
  {
    id: 'fieldnote',
    index: '05',
    name: 'Fieldnote',
    descriptor: 'Inspection notes that survive a real work site',
    category: 'Civic · Mobile',
    year: '2023–24',
    role: 'Co-founder & product lead',
    cover: PHOTOS.fieldnote,
    coverAlt: 'Engineer in a hard hat reviewing site plans on a tablet',
    metric: '8,400',
    metricLabel: 'site logs in the first quarter',
    tags: ['React Native', 'Offline-first', 'SQLite', 'Maps'],
    summary:
      'Offline-first mobile software for city inspectors: photo evidence, repeat issues and a clean handover to the public works team.',
    views: [
      {
        id: 'brief',
        tab: '01 Problem',
        title: 'Paper that never made it back',
        body: [
          'City inspectors worked basements, culverts and half-built roads — places where a signal goes to die. Notes came home on damp paper, got typed up days later, and arrived at the engineering team without the detail that mattered.',
          'We spent six weeks shadowing crews. The real requirement was not a prettier form. It was a way to finish an inspection on site and know it would still be there tomorrow.'
        ],
        points: [
          'No reliable signal at most inspection sites',
          'Photos and notes lived on different devices and chats',
          'Repeat defects were spotted months late, if at all'
        ]
      },
      {
        id: 'build',
        tab: '02 Approach',
        title: 'Offline first, office second',
        body: [
          'Fieldnote is built around a local-first data model: every inspection, photo and pin is saved on the device first, then synced quietly when a connection appears. Conflicts resolve at the field level with a visible history, never a silent overwrite.',
          'I designed the crew flow for one thumb, bright sun and gloves: a quick checklist, pinned photos, and a map that works from cached tiles. The office dashboard turns those notes into a clean, prioritised work order for public works.'
        ],
        points: [
          'Local SQLite store with resumable background sync',
          'Pinned photo evidence and voice notes compressed on device',
          'Cached maps, large touch targets and high-contrast outdoor UI'
        ]
      },
      {
        id: 'impact',
        tab: '03 Outcome',
        title: 'Notes that make it back',
        body: [
          'Crews logged more than eight thousand inspections in the first quarter, with ninety-four percent reaching the office before the end of the day. Repeat defects started showing up as patterns instead of surprises.',
          'Twenty-two municipalities now run their field programme on Fieldnote. The most rewarding feedback came from an inspector who said it was the first time software felt like it had actually been to the site with them.'
        ],
        metrics: [
          { value: '8,400', label: 'site logs in the first quarter' },
          { value: '94%', label: 'synced before end of day' },
          { value: '22', label: 'municipalities onboarded' }
        ]
      }
    ],
    links: [
      { label: 'Visit live product', href: 'https://fieldnote.app', kind: 'live' },
      { label: 'Repo / build notes', href: 'https://github.com/rohanmehra/fieldnote', kind: 'repo' }
    ]
  }
];

export const CAPABILITIES = [
  {
    n: '01',
    title: 'Frontend & Motion',
    blurb: 'Interfaces that feel fast before the benchmark says so.',
    items: [
      ['React & TypeScript', 'Product UI at scale'],
      ['Framer Motion', 'Interaction with restraint'],
      ['Three.js / WebGL', 'Depth that earns its weight'],
      ['CSS systems', 'Tokens, fluid type, layout'],
      ['Accessibility', 'Keyboard first, WCAG 2.2'],
      ['Performance', 'Core Web Vitals budgets']
    ]
  },
  {
    n: '02',
    title: 'Systems & APIs',
    blurb: 'Boring, legible backends that make the product easy to trust.',
    items: [
      ['Node.js', 'APIs and background jobs'],
      ['PostgreSQL', 'Schema first, clear ownership'],
      ['Edge functions', 'Fast reads, small surfaces'],
      ['Event queues', 'Idempotent, resumable flows'],
      ['Auth & payments', 'Stripe, sessions, webhooks'],
      ['Observability', 'Logs and traces that answer questions']
    ]
  },
  {
    n: '03',
    title: 'Design & Craft',
    blurb: 'From a blank page to a decision, without a six-week handoff.',
    items: [
      ['Product strategy', 'Choosing what not to build'],
      ['Figma', 'Flows before frames'],
      ['Design systems', 'Components with opinions'],
      ['Prototyping', 'Clickable, testable, throwaway'],
      ['Copy & narrative', 'Saying the real thing'],
      ['User interviews', 'Watch what people do']
    ]
  }
];

export const NOW = [
  {
    label: 'Building',
    title: 'Ledgerline 2.0',
    body: 'A calmer close-the-month flow for small studios: cash view, smarter reminders and a review queue that takes minutes, not an afternoon. Private beta lands in Q1 2027.'
  },
  {
    label: 'Reading',
    title: 'The Design of Everyday Things',
    body: "A yearly re-read, alongside The Mom Test. Both keep pulling me back to the same reminder: watch what people do, then make the right thing easier."
  },
  {
    label: 'Off the clock',
    title: 'Dal tadka & a film camera',
    body: 'Learning to make a dal my mother approves of, training for a half marathon, and shooting one roll of 35mm a month — badly, slowly, happily.'
  }
];

export const ESSAYS = [
  {
    id: 'last-five-percent',
    issue: 'No. 03',
    category: 'Craft',
    date: 'Nov 2026',
    readTime: '6 min read',
    title: 'The last 5% is the product',
    excerpt:
      'Most of the value lives after the demo: the empty state, the undo, the slow network, the sentence nobody wanted to write.',
    quote: 'Polish is not decoration. It is the difference between a user trusting you and merely tolerating you.',
    paragraphs: [
      "There is a moment in almost every build when the demo works. The main path loads, the happy case saves, and everyone in the room can finally see the idea. It is tempting to call that the product. It isn't. It is the invitation.",
      "The product is what happens when the wifi drops in a basement. It's the button that says what it does, and the error that says what went wrong without blaming the person holding the phone. It's the undo sitting quietly beside the destructive action, and the empty state that helps someone begin instead of announcing that they have nothing.",
      "Teams often call this polish and schedule it for a later pass. Sales calls it v2. Design calls it good to have. But your users never experience the roadmap. They experience this Tuesday, on this screen, with this amount of patience left.",
      "I've found that the last five percent is also where the biggest product decisions hide. Writing a clear empty state forces you to admit what the first useful action really is. Designing a good exception screen reveals whether your data model is honest. Shortening a confirmation dialog from five sentences to one tells you what you actually believe about the person using it.",
      "So I've stopped treating the edges as finishing work. I draft them early. I write the microcopy before the layout. I test the slow network on purpose. It makes the middle of the build slower for a week and the product better for years.",
      "The demo is there to earn attention. The last five percent is what returns it."
    ]
  },
  {
    id: 'first-screen',
    issue: 'No. 02',
    category: 'Product',
    date: 'Sep 2026',
    readTime: '5 min read',
    title: 'Make the first screen earn the second',
    excerpt:
      "Onboarding is not a tour. It's a series of kept promises, each one small enough to believe.",
    quote: 'Nobody wants to finish onboarding. They want to get on with the thing they came for.',
    paragraphs: [
      "Most onboarding tries to teach the whole product before letting anyone use it. We build a five-step tour, explain the navigation, and ask three questions for 'personalisation'. It looks responsible in a planning meeting and feels like a queue to the person on the other side.",
      "The alternative is simpler to say: let the first screen keep one concrete promise. If the product helps people send a proposal, help them see the start of a real proposal — not a sample one, not a video about one. The first useful outcome is a better teacher than any tooltip.",
      "This changes what you build. Instead of a carousel, you need a sensible default. Instead of an empty dashboard, you need one clear next action. Instead of a checklist of features, you need a small piece of work that matters to the person doing it.",
      "I've used this test on three very different products now. For Ledgerline, the first promise was 'see what you earned this month', so we let studios connect a bank export and watch one number appear before asking for anything else. For Sift, it was 'bring one interview in and see what themes come out'. Both took less than four minutes.",
      "Not every first session ends in conversion. That's fine. A first screen only has to earn the second one: a reason to return, or a reason to trust that returning will be worth it.",
      "Cut the tour. Keep the promise."
    ]
  },
  {
    id: 'boring-infrastructure',
    issue: 'No. 01',
    category: 'Engineering',
    date: 'Jul 2026',
    readTime: '4 min read',
    title: 'Small teams should build boring infrastructure',
    excerpt:
      "The point of a simple stack is not purity. It's buying back the hours you'll spend on the parts users actually feel.",
    quote: 'Every clever piece of infrastructure is a support rota you have not met yet.',
    paragraphs: [
      "Early in my career I thought the best stack was the most interesting one. New queue, new edge runtime, a database shape I'd been meaning to try. It felt like momentum. Looking back, most of that momentum was spent on things no customer would ever thank us for.",
      "Now I ask a less exciting question: what is the simplest system that lets this team keep a promise? Usually that's a relational database, a handful of well-instrumented endpoints and a job runner that retries without swallowing errors. Sometimes it's one framework and a folder. Rarely is it an architecture diagram with more arrows than a season finale.",
      "Boring infrastructure is not the same as careless infrastructure. It still needs backups, migrations you trust, logs that explain a bad afternoon, and a clear owner. The difference is that every piece has a known failure mode and a person on the team who can fix it at nine in the morning.",
      "The payoff shows up in product work. When a deploy is uneventful, you can spend your sharpest hours on onboarding, latency on the screen someone uses every day, or that stubborn edge case that makes support calls. That's where the value is.",
      "The right stack is not the one that would impress a conference talk. It's the one that leaves your team enough attention to make the product feel considered.",
      "Build for the road you're on. Keep the cleverness for the part that customers can actually feel."
    ]
  }
];

export const TESTIMONIALS = [
  {
    quote:
      "Rohan has the rare habit of asking a better question than the one in the brief. He shipped Ledgerline's first version in nine weeks, then kept refining it until customers described it the way we'd always hoped.",
    name: 'Ananya Rao',
    role: 'COO, Ledgerline',
    context: 'Worked together · 2025—2026',
    photo: PHOTOS.ananya,
    alt: 'Portrait of Ananya Rao'
  },
  {
    quote:
      "He moves easily between a whiteboard and production code. The design system Rohan built is still the backbone of our product two years later — and people still enjoy working in it.",
    name: 'Vikram Sethi',
    role: 'Founder, Northstar Tools',
    context: 'Worked together · 2024—2025',
    photo: PHOTOS.vikram,
    alt: 'Portrait of Vikram Sethi'
  }
];

export const COFFEE_SLOTS = [
  { id: 'tue-1030', day: 'Tuesday', date: '12 January 2027', time: '10:30 IST' },
  { id: 'thu-1600', day: 'Thursday', date: '14 January 2027', time: '16:00 IST' },
  { id: 'tue-0900', day: 'Tuesday', date: '19 January 2027', time: '09:00 IST' }
];

export const COFFEE_TOPICS = [
  'A new product idea',
  'Design engineering help',
  'Fractional product partnership',
  'Just saying hello'
];

export const CONTACT = {
  email: 'hello@rohanmehra.studio',
  response: 'I reply within two working days.',
  location: 'Bengaluru, India (IST) · working across time zones',
  goodFit: [
    '0→1 product builds',
    'Design engineering sprints',
    'Fractional product partnerships'
  ]
};
