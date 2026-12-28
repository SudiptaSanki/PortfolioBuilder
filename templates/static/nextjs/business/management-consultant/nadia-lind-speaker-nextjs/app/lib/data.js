// Nadia Lind — Keynote Speaker & Brand Strategist — content model.
// Every name, client, stage and date below is fictional content written for this template.

export const SITE = {
  name: 'Nadia Lind',
  role: 'Keynote speaker & brand strategist',
  email: 'hello@nadalind.com',
  pressEmail: 'press@nadalind.com',
  base: 'Stockholm, Sweden',
  bureau: 'Northlight Speakers Bureau',
  bureauEmail: 'bookings@northlightspeakers.example',
};

export const NAV = [
  { id: 'practice', label: 'Practice', index: '01' },
  { id: 'talks', label: 'Talks & keynotes', index: '02' },
  { id: 'calendar', label: 'Calendar', index: '03' },
  { id: 'clients', label: 'Clients', index: '04' },
  { id: 'press', label: 'Press kit', index: '05' },
];

export const HERO = {
  script: 'Clarity',
  caps: ['Builds', 'What', 'Lasts'],
  roleLine: 'Keynote speaker & brand strategist',
  scroll: 'Scroll',
  portraitAlt: 'Nadia Lind, keynote speaker and brand strategist',
  coords: {
    a: 'x: 356  y: 300',
    b: 'x: 764  y: 244',
    c: 'x: 444  y: 810',
    d: 'x: 684  y: 868',
    e: 'x: 1236  y: 148',
  },
};

export const PRACTICE = {
  kicker: '01 / Practice',
  script: 'The work',
  caps: 'What I do',
  lead: 'A brand is the sentence your customer repeats after you leave the room. My job is to make that sentence true, short, and worth saying.',
  paragraphs: [
    'I spent nine years inside brand teams at two consumer companies and one stubborn family firm. Since 2018 I have run my own practice, working with founders and leadership teams on the question they keep circling: what is this company actually for?',
    'Most of that work happens before anyone writes a deck. I read the customer mail, the sales call transcripts and the exit surveys, then sit with the people who have to explain the company at a dinner party. The strategy that comes out of it is usually shorter than the one we started with.',
    'Keynotes are where that work gets tested in public. Every talk below comes from a real engagement, with the names changed and the lessons kept.',
  ],
  facts: [
    ['Based in', 'Stockholm, Sweden'],
    ['Languages', 'English, Swedish, German'],
    ['Speaking since', '2012'],
    ['Formats', 'Keynote, workshop, fireside, virtual'],
  ],
};

export const TALKS = [
  {
    id: 'quiet-advantage',
    index: '01',
    title: 'The Quiet Advantage',
    format: 'Keynote',
    minutes: 45,
    category: 'Brand strategy',
    blurb: 'Why the brands people remember often say the least.',
    abstract:
      'Most brands are told to get louder. Nadia looks at what happens when a company decides, on purpose, what it will not say. She draws on six years of customer interviews and two rebrands that nearly came apart, and shows where restraint earns attention and where it just looks like silence.',
    audience: 'Consumer and B2B teams, 30 to 300 people.',
    takeaways: [
      'How a brand earns attention in the first ten seconds without shouting',
      'A one-page test for deciding what not to say',
      'Where restraint stops working and plain clarity has to take over',
    ],
    rider:
      'One handheld or lavalier mic, a clicker, and an HDMI input. No podium. House lights at about 60 percent for the first half. Slides are yours to keep and arrive 48 hours before the date.',
    travel: 'Stockholm. One travel day each side for dates outside the Nordics.',
  },
  {
    id: 'what-lasts',
    index: '02',
    title: 'What Lasts',
    format: 'Keynote',
    minutes: 60,
    category: 'Long-term brand building',
    blurb: 'What customers keep when the logo, the palette and the category change.',
    abstract:
      'Companies rename themselves, change their colours and enter a new category in the same eighteen months. This talk looks at what customers keep, and why. Nadia walks through four companies she has worked with, including one whose customers still use a slogan the company retired in 2019. It is a case for building on the things a business cannot change overnight.',
    audience: 'Founders, boards and brand leads at companies that have outgrown their first story.',
    takeaways: [
      'Which parts of a brand travel through a rebrand and which get left behind',
      'How to tell a durable idea from a trend with good typography',
      'A four-question audit for the story your company tells today',
    ],
    rider:
      'Podium welcome but not required. Handheld mic, clicker, HDMI. One five-minute call with the host beforehand so the examples fit the room.',
    travel: 'Stockholm. Worldwide by arrangement.',
  },
  {
    id: 'clarity-is-a-discipline',
    index: '03',
    title: 'Clarity Is a Discipline',
    format: 'Workshop',
    minutes: 120,
    category: 'Leadership & messaging',
    blurb: 'A working session for leadership teams of eight to twenty.',
    abstract:
      'Each team brings a live message problem: a launch, a merger, or a pitch that keeps going in circles. Nadia runs the room through a short writing exercise, a set of uncomfortable questions, and two rounds of editing. Teams leave with one sentence they can use on Monday and a shared list of the words they will stop using.',
    audience: 'Leadership teams of 8 to 20 people, ideally in one room.',
    takeaways: [
      'One approved sentence for the launch or merger in question',
      'A shared list of the words the team retires',
      'A repeatable 40-minute exercise for the next time the message drifts',
    ],
    rider:
      'A room with a table per team and a screen or flip chart. Two hours plus a 15 minute break. I bring the prompts; you bring the live problem.',
    travel: 'Stockholm. A half day on site, travel day each side outside the Nordics.',
  },
  {
    id: 'customer-you-already-have',
    index: '04',
    title: 'The Customer You Already Have',
    format: 'Keynote',
    minutes: 45,
    category: 'Growth & retention',
    blurb: 'A case for looking at the people who bought once, then forgot you.',
    abstract:
      'Growth teams spend most of their budget finding strangers. This talk makes the case for looking instead at the people who already bought once. Nadia covers the three emails she reads first at any new client and what they usually show about where the next quarter of revenue is hiding.',
    audience: 'Growth, CRM, retention and lifecycle teams. Also useful for finance leaders who own the budget.',
    takeaways: [
      'The three post-purchase emails that reveal why customers leave',
      'How to tell a retention problem from a pricing problem',
      'One experiment a small team can run within two weeks',
    ],
    rider:
      'Wide screen and HDMI, lavalier mic. No podium. Happy to take questions from the back during the last ten minutes.',
    travel: 'Stockholm. One travel day each side for dates outside the Nordics.',
  },
  {
    id: 'plain-words-sell',
    index: '05',
    title: 'Plain Words Sell',
    format: 'Keynote',
    minutes: 40,
    category: 'Copy & communication',
    blurb: 'A short, funny talk about the cost of trying to sound smart.',
    abstract:
      'Nadia reads real lines from annual reports, product pages and pitch decks, then rewrites them on the spot with the audience. The talk is funny, a little uncomfortable, and ends with a short list of edits anyone can make to a company website before lunch. No jargon was spared.',
    audience: 'Any team that writes for customers, including marketers, founders and product managers.',
    takeaways: [
      'Why the shortest sentence in the deck is usually the truest one',
      'A live rewrite of three real lines from your own company, sent in advance',
      'A five-edit checklist for customer-facing pages',
    ],
    rider:
      'Lavalier or handheld mic, HDMI. If you want a live rewrite of your own copy, send three lines at least a week ahead.',
    travel: 'Stockholm. Virtual or in person.',
  },
  {
    id: 'field-notes',
    index: '06',
    title: 'Field Notes from the Front Desk',
    format: 'Fireside conversation',
    minutes: 30,
    category: 'Customer behaviour',
    blurb: 'An unscripted conversation to close a day.',
    abstract:
      'An unscripted conversation between Nadia and a host of your choosing. They talk about what has changed in customer behaviour since 2020, what has not, and what she got wrong along the way. Best placed at the end of a programme, when the room is willing to ask real questions.',
    audience: 'Conferences and internal offsites that want a closing conversation and an open Q&A.',
    takeaways: [
      'A candid account of two strategies that failed and what they taught her',
      'A view on which customer habits stuck after 2020',
      'Time for open questions from the room',
    ],
    rider:
      'Two stools and two lapel or handheld mics. No slides. The host prepares five questions; Nadia sees them on the day, not before.',
    travel: 'Stockholm. Virtual or in person.',
  },
];

export const CALENDAR = [
  {
    iso: '2027-02-12',
    weekday: 'Fri',
    day: '12',
    month: 'Feb',
    year: '2027',
    event: 'State of Brand 2027',
    city: 'Stockholm',
    country: 'SE',
    detail: 'Keynote · The Quiet Advantage',
    status: 'Confirmed',
  },
  {
    iso: '2027-03-04',
    weekday: 'Thu',
    day: '04',
    month: 'Mar',
    year: '2027',
    event: 'Founder & Brand Forum',
    city: 'Copenhagen',
    country: 'DK',
    detail: 'Fireside · Field Notes from the Front Desk',
    status: 'Invitation only',
  },
  {
    iso: '2027-04-22',
    weekday: 'Thu',
    day: '22',
    month: 'Apr',
    year: '2027',
    event: 'Quiet Marketing Summit',
    city: 'Amsterdam',
    country: 'NL',
    detail: 'Keynote · Plain Words Sell',
    status: 'Tickets open',
  },
  {
    iso: '2027-05-19',
    weekday: 'Wed',
    day: '19',
    month: 'May',
    year: '2027',
    event: 'Northline Retail Days',
    city: 'Oslo',
    country: 'NO',
    detail: 'Workshop · Clarity Is a Discipline',
    status: 'Waitlist',
  },
  {
    iso: '2027-09-09',
    weekday: 'Thu',
    day: '09',
    month: 'Sep',
    year: '2027',
    event: 'The Long Game',
    city: 'London',
    country: 'UK',
    detail: 'Keynote · What Lasts',
    status: 'Announced',
  },
  {
    iso: '2027-10-07',
    weekday: 'Thu',
    day: '07',
    month: 'Oct',
    year: '2027',
    event: 'Customer First Live',
    city: 'Berlin',
    country: 'DE',
    detail: 'Keynote · The Customer You Already Have',
    status: 'Tickets open',
  },
];

export const CALENDAR_NOTE = 'Dates confirmed through October 2027. Invitations for 2028 open in March.';

export const CLIENTS = [
  { name: 'ALDERLINE', style: 'caps-wide' },
  { name: 'Marlowe', style: 'serif' },
  { name: 'North & Pine', style: 'italic' },
  { name: 'VESTER', style: 'caps-tight' },
  { name: 'bloomwell', style: 'lower' },
  { name: 'Kestrel Group', style: 'medium' },
  { name: 'Sage Theory', style: 'italic' },
  { name: 'LUMEN&CO', style: 'caps-wide' },
];

export const CLIENTS_CAPTION =
  'Selected clients and stages across retail, fintech, consumer goods and media, 2019 to 2026.';

export const PRESS = {
  kicker: '05 / Press kit',
  script: 'For the press',
  caps: 'Bio & materials',
  bioPage:
    'Nadia Lind is a keynote speaker and brand strategist based in Stockholm. She works with leadership teams on what their company is for and how to say it plainly. Her talks draw on fifteen years of brand work across retail, fintech and consumer goods.',
  quote: 'She rewrote our category story in one afternoon. Two years on, our sales team still opens with her sentence.',
  quoteBy: 'CEO, Alderline',
  facts: [
    ['Based in', 'Stockholm, Sweden'],
    ['Languages', 'English, Swedish, German'],
    ['Formats', 'Keynote, workshop, fireside, virtual'],
    ['Represented by', 'Northlight Speakers Bureau'],
  ],
  kit: {
    oneLine:
      'Nadia Lind is a keynote speaker and brand strategist in Stockholm. She helps leadership teams say what their company is for.',
    shortBio:
      'Nadia Lind is a keynote speaker and brand strategist based in Stockholm. She works with leadership teams on what their company is for and how to say it plainly. Her talks draw on fifteen years of brand work across retail, fintech and consumer goods. She is represented by Northlight Speakers Bureau.',
    longBio: [
      'Nadia Lind is a keynote speaker and brand strategist based in Stockholm. She spent nine years inside brand teams at two consumer companies and one family-owned retailer, then started her own practice in 2018. Since then she has advised founders, boards and marketing teams across retail, fintech, consumer goods and media on the question of what their company is for, and how to say it in a way that survives a budget meeting.',
      'She is known on stage for short sentences, live rewrites and a habit of reading the customer mail before the deck. Nadia has spoken at conferences and company offsites in eleven countries, and her workshop Clarity Is a Discipline has been run inside more than forty leadership teams. She lives in Stockholm, works in English, Swedish and German, and is represented by Northlight Speakers Bureau.',
    ],
    fastFacts: [
      ['Based in', 'Stockholm, Sweden'],
      ['Speaking since', '2012'],
      ['Countries', '11'],
      ['Workshop teams', '40+'],
      ['Languages', 'English, Swedish, German'],
      ['Representation', 'Northlight Speakers Bureau'],
    ],
    pastStages: [
      'State of Brand, Stockholm (2024 to 2026)',
      'Quiet Marketing Summit, Amsterdam (2023, 2025)',
      'Northline Retail Days, Oslo (2024)',
      'Customer First Live, Berlin (2025)',
      'The Long Game, London (2025)',
      'Amsterdam Brand Week (2022)',
    ],
    photoNote:
      'Headshots, stage photography and the full past-stage list are available from the press office. Please credit photography as supplied.',
  },
};

export const INQUIRY = {
  formats: ['Keynote', 'Workshop', 'Fireside conversation', 'Virtual keynote', 'Something else'],
  budgets: ['Under €5,000', '€5,000 to €10,000', '€10,000 to €20,000', 'Above €20,000', 'Prefer to discuss'],
  note: "Tell us about the room. Replies come from Nadia's team within two business days.",
  messageHint: 'Date, audience size, and what you want the room to walk away with.',
  demoNote: 'Template demo: nothing was sent or stored.',
};

export const FOOTER = {
  line: 'Have a room in mind?',
  cta: 'Start a speaking inquiry',
  copyright: '© 2026 Nadia Lind',
};
