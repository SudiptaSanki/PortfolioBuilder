import csLedgerbird from '../assets/photos/cs-ledgerbird.jpg';
import csHalden from '../assets/photos/cs-halden.jpg';
import csVerta from '../assets/photos/cs-verta.jpg';
import csNordform from '../assets/photos/cs-nordform.jpg';
import csKlinik from '../assets/photos/cs-klinik.jpg';
import csTern from '../assets/photos/cs-tern.jpg';
import leaderIngrid from '../assets/photos/leader-ingrid.jpg';
import leaderAmara from '../assets/photos/leader-amara.jpg';
import leaderTobias from '../assets/photos/leader-tobias.jpg';
import heroNight from '../assets/photos/hero-night.jpg';
import accStrategy from '../assets/photos/acc-strategy.jpg';
import accUx from '../assets/photos/acc-ux.jpg';
import accBrand from '../assets/photos/acc-brand.jpg';
import accEng from '../assets/photos/acc-eng.jpg';

// Real, license-free Pexels photographs fetched with `&fm=jpg` (HTTP 200 verified),
// colour-graded locally to the Midnight Emerald & Platinum palette and inlined into
// the bundle as data URIs so the static deploy is fully self-contained.
export const PHOTOS = [
  { key: 'cs-ledgerbird', pexels: 3861957, by: 'ThisIsEngineering', use: 'Case study 01 — Ledgerbird' },
  { key: 'cs-halden', pexels: 37730212, by: 'panumas nikhomkhai', use: 'Case study 02 — Halden Cloud' },
  { key: 'cs-verta', pexels: 5025643, by: 'Artem Podrez', use: 'Case study 03 — Verta Supply' },
  { key: 'cs-nordform', pexels: 34221997, by: 'Freek Wolsink', use: 'Case study 04 — Nordform' },
  { key: 'cs-klinik', pexels: 39192338, by: 'Vitaly Gariev', use: 'Case study 05 — Klinik OS' },
  { key: 'cs-tern', pexels: 35105445, by: 'Quang Nguyen Vinh', use: 'Case study 06 — Tern Energy' },
  { key: 'leader-ingrid', pexels: 13188831, by: 'Marcos Felipe', use: 'Leadership — Ingrid Vahl' },
  { key: 'leader-amara', pexels: 36819477, by: 'Speak Media Uganda', use: 'Leadership — Amara Osei' },
  { key: 'leader-tobias', pexels: 29576609, by: 'Nazar Aslan', use: 'Leadership — Tobias Lindqvist' },
  { key: 'hero-night', pexels: 39971471, by: 'Pexels contributor', use: 'Hero stage — night tower' },
  { key: 'acc-strategy', pexels: 7180965, by: 'Pexels contributor', use: 'Accordion 01 — Strategy' },
  { key: 'acc-ux', pexels: 34212988, by: 'Pexels contributor', use: 'Accordion 02 — Interface' },
  { key: 'acc-brand', pexels: 8489951, by: 'Pexels contributor', use: 'Accordion 03 — Brand & Web' },
  { key: 'acc-eng', pexels: 4164418, by: 'Pexels contributor', use: 'Accordion 04 — Engineering' }
];

// Hero stage photograph (plane L1 of the 4-plane parallax stage).
export const IMAGES = {
  heroNight
};

// Four studio capabilities — the horizontal accordion over the hero stage.
// `caseIndex` points at the related engagement in CASES.
export const PRACTICES = [
  {
    id: 'strategy',
    no: '01',
    title: 'Strategy',
    kicker: 'Discovery · Roadmaps & positioning',
    line: 'Workshops, buyer interviews and positioning that turn a complex product into a clear B2B story.',
    meta: '9 yrs · 48 launches',
    img: accStrategy,
    w: 1100,
    h: 733,
    pos: '50% 46%',
    alt: 'A facilitator at a whiteboard leading a product strategy session with a team around a table',
    caseIndex: 0
  },
  {
    id: 'interface',
    no: '02',
    title: 'Interface',
    kicker: 'Research · Flows & design systems',
    line: 'Interfaces and design systems for dense, data-heavy workflows your customers use every day.',
    meta: '120+ screens per sprint',
    img: accUx,
    w: 1100,
    h: 619,
    pos: '50% 50%',
    alt: 'Designer sketching interface wireframes on a tablet at a dark studio desk',
    caseIndex: 2
  },
  {
    id: 'brand',
    no: '03',
    title: 'Brand & Web',
    kicker: 'Identity · Websites & motion',
    line: 'Identity, messaging and conversion-built websites that make the product easy to buy.',
    meta: '14 site launches',
    img: accBrand,
    w: 1100,
    h: 733,
    pos: '50% 52%',
    alt: 'A blank white business card resting on a dark hexagonal stone surface',
    caseIndex: 3
  },
  {
    id: 'engineering',
    no: '04',
    title: 'Engineering',
    kicker: 'React · CMS & handoff',
    line: 'Production front-end in React or Vue — accessible, fast and handed over with real documentation.',
    meta: 'WCAG 2.2 AA default',
    img: accEng,
    w: 1100,
    h: 733,
    pos: '50% 50%',
    alt: 'Close-up of HTML and JavaScript code on a dark monitor in an editor',
    caseIndex: 1
  }
];

// Six client case studies with measurable B2B outcomes.
export const CASES = [
  {
    id: 'ledgerbird',
    no: '01',
    client: 'Ledgerbird',
    sector: 'Fintech · B2B payments',
    year: '2025',
    metric: '+38%',
    metricLabel: 'trial-to-paid conversion',
    cardLine: 'A clearer onboarding and pricing story for a B2B payments platform.',
    headline: 'Onboarding that sells before the first sales call.',
    img: csLedgerbird,
    w: 1100,
    h: 734,
    pos: '50% 55%',
    alt: 'A laptop on a desk displaying a live data analytics graph in a modern office',
    challenge:
      'Ledgerbird had a strong payments product and a fourteen-step signup. Prospects only understood the value inside a sales demo, and pricing lived in a PDF that reps had to explain.',
    approach: [
      'Repositioned the product around “get paid in three days”, not payment rails.',
      'Rebuilt signup as four steps with a live sandbox and transparent pricing.',
      'Rewrote the pricing page and gave sales a matching one-page narrative.',
      'Shipped the new front-end in React with analytics on every step.'
    ],
    outcomes: [
      ['+38%', 'trial-to-paid conversion'],
      ['−44%', 'time to first invoice'],
      ['2.1×', 'demo requests']
    ],
    quote: {
      text: 'Northwind gave our sales team a story prospects understood before the first call.',
      name: 'Priya Raman',
      role: 'VP Marketing, Ledgerbird'
    },
    services: ['Positioning', 'UX & UI', 'Pricing page', 'React build']
  },
  {
    id: 'halden-cloud',
    no: '02',
    client: 'Halden Cloud',
    sector: 'Cloud infrastructure · DevOps',
    year: '2025',
    metric: '4.2×',
    metricLabel: 'faster customer onboarding',
    cardLine: 'A self-serve console and design system that cut cloud setup from weeks to days.',
    headline: 'Self-serve onboarding for a developer-first cloud.',
    img: csHalden,
    w: 1100,
    h: 732,
    pos: '50% 50%',
    alt: 'Close-up of server racks glowing with teal and green status lights in a data centre',
    challenge:
      'New customers needed three calls and nine days to deploy their first cluster. Support was doing onboarding by hand, and every new console screen was designed from scratch.',
    approach: [
      'Mapped six admin jobs-to-be-done and shadowed ten trial accounts.',
      'Rebuilt the console around a guided first-deploy checklist and honest empty states.',
      'Created a 42-component React design system with tokens and docs.',
      'Wrote the UX copy for every success and error state in the console.'
    ],
    outcomes: [
      ['4.2×', 'faster onboarding'],
      ['−61%', 'setup support tickets'],
      ['42', 'design-system components']
    ],
    quote: {
      text: 'Trial users went live on day one — without calling us. That had never happened before.',
      name: 'Jonas Mertens',
      role: 'CPO, Halden Cloud'
    },
    services: ['Product discovery', 'UX & UI', 'Design system', 'React build']
  },
  {
    id: 'verta-supply',
    no: '03',
    client: 'Verta Supply',
    sector: 'Procurement · Supply chain',
    year: '2024',
    metric: '−31%',
    metricLabel: 'support tickets',
    cardLine: 'Reorganising a procurement platform around the buyer’s week, not its database.',
    headline: 'A buying tool buyers could finish in one sitting.',
    img: csVerta,
    w: 1100,
    h: 619,
    pos: '50% 45%',
    alt: 'A warehouse worker in a white polo shirt using a tablet to manage shipments in front of stacked boxes',
    challenge:
      'A 400-screen legacy app hid approvals under database-shaped menus. Buyers abandoned quotes halfway and called support to finish them, generating a third of all tickets.',
    approach: [
      'Ran a two-week research sprint with fourteen buyers and six account managers.',
      'Rebuilt the information architecture around three jobs: request, approve, reorder.',
      'Designed a new approval flow with one-screen summaries and bulk actions.',
      'Rewrote the interface language and rolled out a component library for the in-house team.'
    ],
    outcomes: [
      ['−31%', 'support tickets'],
      ['+26%', 'weekly active buyers'],
      ['2.6×', 'faster quote approvals']
    ],
    quote: {
      text: 'They untangled ten years of feature debt in one quarter — and our buyers noticed immediately.',
      name: 'Maren Holst',
      role: 'Head of Product, Verta Supply'
    },
    services: ['Research', 'Information architecture', 'UX & UI', 'UX writing']
  },
  {
    id: 'nordform',
    no: '04',
    client: 'Nordform',
    sector: 'Manufacturing · ERP',
    year: '2025',
    metric: '+52%',
    metricLabel: 'qualified pipeline',
    cardLine: 'Brand and website relaunch for an ERP built for factory floors.',
    headline: 'An ERP brand that finally looks as solid as it is.',
    img: csNordform,
    w: 1100,
    h: 734,
    pos: '50% 52%',
    alt: 'Modern industrial manufacturing machine in operation inside a clean high-tech facility',
    challenge:
      'Nordform’s ERP ran some of Europe’s busiest plants, but its brand looked like a 2009 dashboard. Marketing could not explain the product, and buyers could not tell it apart from generic suites.',
    approach: [
      'Interviewed plant directors and built a sharper positioning around floor-level reliability.',
      'Designed a new identity, typography and an industrial-grade motion system.',
      'Built a 12-page marketing site in React with a modular CMS and clear demo paths.',
      'Equipped the sales team with sector pages, one-pagers and a launch playbook.'
    ],
    outcomes: [
      ['+52%', 'qualified pipeline'],
      ['3.1×', 'longer site sessions'],
      ['−38%', 'bounce rate']
    ],
    quote: {
      text: 'The first agency that treated our factory-floor ERP like a product, not a brochure.',
      name: 'Elin Bakke',
      role: 'CEO, Nordform'
    },
    services: ['Positioning', 'Identity', 'Messaging', 'Web design & build']
  },
  {
    id: 'klinik-os',
    no: '05',
    client: 'Klinik OS',
    sector: 'Health tech · Clinical operations',
    year: '2024',
    metric: '41%',
    metricLabel: 'faster task completion',
    cardLine: 'A calmer clinical workspace for nurses managing thirty patients a shift.',
    headline: 'Designing for the twelfth hour of a hospital shift.',
    img: csKlinik,
    w: 1100,
    h: 619,
    pos: '50% 50%',
    alt: 'A doctor reviewing a scan on a digital tablet in a dim consultation room',
    challenge:
      'Nurses juggled five competing panels to chart a single observation. Shadowing on two wards showed real errors were happening at shift handover, not in training.',
    approach: [
      'Shadowed twelve shifts across two hospitals and mapped handover journeys.',
      'Designed a task-focused workspace with one clear next action on every screen.',
      'Built an accessible component library tested for one-handed use at the bedside.',
      'Validated the new flow in three usability rounds with thirty-four nurses.'
    ],
    outcomes: [
      ['41%', 'faster task completion'],
      ['−28%', 'charting errors'],
      ['4.7/5', 'nurse usability score']
    ],
    quote: {
      text: 'It feels like the software finally respects what happens on the ward at 3 a.m.',
      name: 'Dr. Sofia Lindberg',
      role: 'Chief Clinical Officer, Klinik OS'
    },
    services: ['Field research', 'UX & UI', 'Design system', 'Usability testing']
  },
  {
    id: 'tern-energy',
    no: '06',
    client: 'Tern Energy',
    sector: 'Energy · Grid analytics',
    year: '2026',
    metric: '+27%',
    metricLabel: 'enterprise win rate',
    cardLine: 'Product narrative and demo platform for a grid-analytics scale-up.',
    headline: 'Making grid analytics easy to buy before the RFP.',
    img: csTern,
    w: 1100,
    h: 733,
    pos: '50% 52%',
    alt: 'Rows of solar panels stretching toward wind turbines on a hillside at sunset',
    challenge:
      'Tern had unique forecasting models and a website that read like a research paper. Enterprise buyers could not see the product until a two-week proof of concept, so deals stalled.',
    approach: [
      'Distilled the product into one buyer-facing narrative and three proof points.',
      'Designed six interactive product demos for the sales team to open any call with.',
      'Built a fast marketing site in React with live data visuals and ROI calculator.',
      'Created a pitch-to-pilot handoff kit so buyers could see value in week one.'
    ],
    outcomes: [
      ['+27%', 'enterprise win rate'],
      ['$4.8M', 'new pipeline in two quarters'],
      ['6', 'sales-ready product demos']
    ],
    quote: {
      text: 'Our account executives now open with the product instead of a slide deck.',
      name: 'Callum Reid',
      role: 'CRO, Tern Energy'
    },
    services: ['Product narrative', 'Sales demos', 'Web build', 'Motion']
  }
];

// Three commercial engagement tiers.
export const TIERS = [
  {
    id: 'sprint',
    no: '01',
    name: 'Design & Prototype Sprint',
    tag: 'Fastest route',
    timeline: '10 working days',
    team: '2 designers + 1 product strategist',
    price: 'From $14,000',
    priceNote: 'fixed fee',
    summary:
      'One focused flow — onboarding, pricing or a new concept — taken from research to a clickable prototype.',
    items: [
      'Stakeholder and customer interviews',
      'Clickable high-fidelity prototype',
      'One validation session with 5 users',
      'Handoff spec and component notes',
      'Executive readout and next-step plan'
    ],
    budget: '15k–40k',
    window: 'Next 30 days'
  },
  {
    id: 'squad',
    no: '02',
    name: 'Dedicated Product Squad',
    tag: 'Most chosen',
    timeline: 'Monthly · 3-month minimum',
    team: 'Lead designer, product designer, front-end engineer, part-time strategist',
    price: 'From $26,000',
    priceNote: '/ month',
    summary: 'An embedded team that ships continuously alongside your product organisation.',
    items: [
      'Weekly design and build sprints',
      'Design system and UI QA upkeep',
      'Production React or Vue builds',
      'Monthly roadmap and metrics review',
      'Direct Slack line with the squad'
    ],
    budget: '40k–80k',
    window: '1–3 months',
    featured: true
  },
  {
    id: 'launch',
    no: '03',
    name: 'Full Brand & Web Launch',
    tag: 'End-to-end',
    timeline: '8–12 weeks',
    team: 'Brand director, UX designer, web engineer, motion designer, copy lead',
    price: 'From $58,000',
    priceNote: 'fixed scope',
    summary: 'Positioning, identity and a conversion-built website — ready to sell from day one.',
    items: [
      'Positioning and messaging platform',
      'Identity system and brand guidelines',
      '8–12 page site in React or CMS',
      'Motion system, analytics and SEO setup',
      'Launch playbook and sales assets'
    ],
    budget: '40k–80k',
    window: '1–3 months'
  }
];

export const BUDGETS = ['15k–40k', '40k–80k', '80k+', 'Not sure yet'];
export const WINDOWS = ['Next 30 days', '1–3 months', '3–6 months', 'Exploring'];

// Four-step delivery process.
export const PROCESS = [
  {
    no: '01',
    name: 'Discovery',
    when: 'Week 1',
    text: 'Stakeholder interviews, customer calls and a data read to find the single constraint worth solving.',
    out: 'Brief · metrics baseline · opportunity map'
  },
  {
    no: '02',
    name: 'Architecture',
    when: 'Weeks 2–3',
    text: 'Positioning, information architecture, wireframes and a design direction signed off before pixels.',
    out: 'Positioning · IA · wireframes · direction'
  },
  {
    no: '03',
    name: 'Ship',
    when: 'Weeks 4–8',
    text: 'High-fidelity design and production front-end, built and reviewed in weekly increments.',
    out: 'UI · front-end build · QA'
  },
  {
    no: '04',
    name: 'Scale',
    when: 'Weeks 9+',
    text: 'Design system, testing and iteration so your product and marketing teams can run with it.',
    out: 'Design system · testing · handoff'
  }
];

// Studio leadership — three named practitioners.
export const LEADERS = [
  {
    name: 'Ingrid Vahl',
    role: 'Founder & Creative Director',
    bio: 'Twelve years leading B2B brand and product design, previously brand director at a Nordic consultancy.',
    tag: 'Strategy · Brand',
    img: leaderIngrid,
    w: 800,
    h: 1200,
    pos: '50% 28%',
    alt: 'Studio portrait of Ingrid Vahl wearing glasses and a grey suit against a dark background'
  },
  {
    name: 'Amara Osei',
    role: 'Strategy Director',
    bio: 'Former B2B product marketer who turns buyer research into positioning sales teams actually use.',
    tag: 'Research · Positioning',
    img: leaderAmara,
    w: 800,
    h: 1111,
    pos: '50% 26%',
    alt: 'Studio portrait of Amara Osei in a dark suit with arms crossed against a black background'
  },
  {
    name: 'Tobias Lindqvist',
    role: 'Head of Product Engineering',
    bio: 'Full-stack engineer and design-systems lead who ships React that holds up in production.',
    tag: 'React · Design systems',
    img: leaderTobias,
    w: 800,
    h: 1200,
    pos: '50% 26%',
    alt: 'Studio portrait of Tobias Lindqvist smiling in a black shirt against a black background'
  }
];

// Client roster (typographic logos drawn in components/ClientMarks.jsx).
export const CLIENTS = [
  { id: 'ledgerbird', name: 'Ledgerbird' },
  { id: 'halden', name: 'Halden Cloud' },
  { id: 'verta', name: 'Verta Supply' },
  { id: 'nordform', name: 'Nordform' },
  { id: 'klinik', name: 'Klinik OS' },
  { id: 'tern', name: 'Tern Energy' }
];

export const TESTIMONIALS = [
  {
    text: 'Northwind gave our sales team a story prospects understood before the first call. Pipeline moved within a quarter.',
    name: 'Priya Raman',
    role: 'VP Marketing',
    company: 'Ledgerbird',
    metric: '+38% conversion'
  },
  {
    text: 'They rebuilt our console and our design system without slowing the roadmap. Trial users went live on day one.',
    name: 'Jonas Mertens',
    role: 'Chief Product Officer',
    company: 'Halden Cloud',
    metric: '4.2× faster onboarding'
  },
  {
    text: 'The first agency that treated our factory-floor ERP like a product, not a brochure. It was our best pipeline quarter.',
    name: 'Elin Bakke',
    role: 'Chief Executive',
    company: 'Nordform',
    metric: '+52% qualified pipeline'
  }
];


// Kinetic marquee items — capabilities strip between hero and work.
export const MARQUEE = [
  'Product Strategy',
  'UX & Interface',
  'Brand & Web',
  'Front-End Engineering',
  'Design Systems',
  'Go-to-Market'
];

// Cursor-tail image stack — shown while the pointer is over the Capabilities
// section and the Client Roster. Reuses the six case-study photographs.
export const CURSOR_STACK = [
  { img: csLedgerbird, label: 'Ledgerbird' },
  { img: csHalden, label: 'Halden Cloud' },
  { img: csVerta, label: 'Verta Supply' },
  { img: csNordform, label: 'Nordform' },
  { img: csKlinik, label: 'Klinik OS' },
  { img: csTern, label: 'Tern Energy' }
];
