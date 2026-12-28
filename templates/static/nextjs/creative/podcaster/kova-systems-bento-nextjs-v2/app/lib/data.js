// Kova Systems v2 — fictional demo content for the Mina Kova portfolio template.
// Everything below is original copy written for this build: case studies, CV, PR queue, contact topics.

export const EMAIL = 'mina@kova.systems';

export const NOW_ROWS = [
  { k: 'Currently', v: 'Staff design engineer at Halcyon Pay' },
  { k: 'Focus', v: 'Design systems, payments and developer tools' },
  { k: 'Based', v: 'Lisbon, working remote-first' },
];

export const CASES = [
  {
    id: 'halcyon',
    art: 'receipt',
    title: 'Sending money in one swipe',
    cardTitle: 'Settle, for Halcyon Pay',
    cardSummary:
      "I rebuilt Halcyon's payment link around one deliberate swipe, then wrote the motion behind it.",
    meta: [
      { k: 'Role', v: 'Staff design engineer' },
      { k: 'Timeline', v: '2025 to 2026' },
      { k: 'Team', v: '4 engineers, 1 PM, 1 researcher' },
    ],
    context:
      "Halcyon's payment links were accurate, but sending money felt like paperwork: three confirmation screens, two date formats, and a Pay button that fell below the fold on most phones. People told us they wanted to send money the way they send a message.",
    changed: [
      'Replaced the confirmation stack with one swipe that arms at 80%, so a send is deliberate without becoming a chore.',
      'Wrote the motion spec as tokens: spring, overshoot and release timings shared between Figma and the React package.',
      'Designed the receipt first, so every success state shows amount, recipient, time and a reference on one screen.',
    ],
    results: [
      { k: 'Checkout completion', v: '+14%' },
      { k: 'Median time to send', v: '9.2s to 3.8s' },
      { k: 'Receipt support tickets', v: 'Down 31%' },
      { k: 'Screens before money moves', v: '3 to 1' },
    ],
    outcome:
      'Settle shipped to all Halcyon personal accounts in March 2026 and now carries 61% of peer-to-peer volume.',
    action: { label: 'Try the swipe demo', target: 'payment-demo' },
  },
  {
    id: 'atlas',
    art: 'tokens',
    title: 'One radius scale, six product teams',
    cardTitle: 'Atlas, the shared design system',
    cardSummary:
      'Five overlapping component libraries became one token set and a release train six teams actually use.',
    meta: [
      { k: 'Role', v: 'Design systems lead' },
      { k: 'Timeline', v: '2023 to 2025' },
      { k: 'Team', v: '3 designers, 5 engineers' },
    ],
    context:
      'Six product teams had six ideas of what a button was. Fixing that took shared tokens, a migration path and a changelog people trusted.',
    changed: [
      'Rebuilt the foundation as 1,284 tokens for colour, space, radius and motion, generated once and used by web, iOS and Android.',
      'Set the radius rule as a formula (outer equals inner plus padding), so nested surfaces line up without manual review.',
      'Shipped codemods with every release and ran a weekly clinic until the last legacy button retired.',
    ],
    results: [
      { k: 'Components shipped', v: '214' },
      { k: 'Token contracts', v: '1,284' },
      { k: 'Teams on one release', v: '6 of 6' },
      { k: 'Time to a new surface', v: '40% less' },
    ],
    outcome:
      'Atlas is now the default system across Halcyon, with 94% adoption in the internal design survey.',
    action: { label: 'Spin the Atlas token', target: 'token-demo' },
  },
  {
    id: 'rivet',
    art: 'checks',
    title: 'A review queue that clears itself',
    cardTitle: 'Rivet, a pull-request queue',
    cardSummary:
      'A review feed where passing checks hand the merge decision straight back to the author.',
    meta: [
      { k: 'Role', v: 'Product designer and front-end' },
      { k: 'Timeline', v: '2024' },
      { k: 'Team', v: '2 engineers' },
    ],
    context:
      'Small teams lose hours to the same ritual: open a pull request, wait for checks, wait for a glance, merge on Tuesday. Rivet asks what review looks like when the checks are the reviewer.',
    changed: [
      'Designed the review row as one object: checks run in order, pass visibly, and hand the merge decision to the author.',
      'Animated the collapse on grid rows instead of height, keeping the queue smooth as a row leaves.',
      'Made the merged log the only history, so the queue never turns into a second inbox.',
    ],
    results: [
      { k: 'Median pull request open time', v: '6h to 38m' },
      { k: 'Merges per working session', v: '9.4' },
      { k: 'Setup time', v: 'under 4 min' },
      { k: 'Teams in the beta', v: '12' },
    ],
    outcome:
      'Rivet ran as a closed beta for two quarters, and every team that joined kept its queue under ten open rows.',
    action: { label: 'Merge a pull request', target: 'pr-demo' },
  },
];

export const PR_ROWS = [
  { id: 'pr412', num: '#412', title: 'Replace corner radius scale', branch: 'ui/tokens', checks: ['build', 'visual', 'a11y'] },
  { id: 'pr418', num: '#418', title: 'Focus ring contrast on dark', branch: 'ui/input', checks: ['build', 'visual', 'a11y'] },
  { id: 'pr421', num: '#421', title: 'Align motion curve tokens', branch: 'ui/motion', checks: ['build', 'visual', 'a11y'] },
];

export const LOADER_PATTERNS = [
  { id: 'orbit', name: 'Orbit', caption: 'Three satellites circling an 11 by 11 grid' },
  { id: 'wave', name: 'Wave', caption: 'Two crossed sine ridges, interfering' },
  { id: 'pulse', name: 'Pulse', caption: 'A radial ripple that fades with distance' },
  { id: 'cascade', name: 'Cascade', caption: 'A diagonal sweep that wraps and trails' },
];

export const TOKEN_ROWS = [
  { k: 'Colour, space and radius tokens', v: '1,284' },
  { k: 'Components shipped', v: '214' },
  { k: 'Motion curves', v: '32' },
  { k: 'Contrast floor', v: 'AA+' },
  { k: 'Teams on the release', v: '6' },
];

export const CV = {
  name: 'Mina Kova',
  role: 'Staff Design Engineer',
  profile:
    'Staff design engineer with nine years across product design and front-end architecture. I turn vague interface problems into small, durable systems such as tokens, motion curves and components, then ship them in the browser myself.',
  experience: [
    {
      company: 'Halcyon Pay',
      role: 'Staff Design Engineer',
      dates: '2023 to now',
      place: 'Lisbon, remote-first',
      points: [
        "Lead design engineer on Settle, Halcyon's one-swipe payment link. I wrote the motion and token layer shared by web and mobile.",
        'Own the front-end architecture for the payments design system: 38 shipped components, with interaction states covered by Playwright.',
      ],
    },
    {
      company: 'Northline Studio',
      role: 'Senior Product Designer',
      dates: '2020 to 2023',
      place: 'Remote',
      points: [
        'Design systems and product interfaces for fintech and developer-tool clients, working with client engineers from discovery to launch.',
        "Built the studio's React prototyping kit, which cut the time from concept to testable build from weeks to days.",
      ],
    },
    {
      company: 'Independent practice',
      role: 'Product Designer and Front-End',
      dates: '2017 to 2020',
      place: 'Lisbon',
      points: [
        'Small-team product work across banking dashboards, booking flows and internal tools.',
        'Started writing and maintaining the production code for what I designed.',
      ],
    },
  ],
  selected: [
    { name: 'Settle', note: 'One-swipe payment link for Halcyon Pay' },
    { name: 'Atlas', note: 'The shared design system for six product teams' },
    { name: 'Rivet', note: 'A self-clearing pull-request queue' },
  ],
  capabilities: [
    { k: 'Design systems', v: 'Token architecture, component APIs, Figma libraries, documentation, release planning' },
    { k: 'Interface and motion', v: 'Information hierarchy, accessible contrast, interaction design, motion tokens, prototyping' },
    { k: 'Engineering', v: 'React, TypeScript, Next.js, CSS architecture, canvas and SVG, performance budgets, Playwright' },
    { k: 'How I work', v: 'Design critique, migration planning, pairing with engineers, writing docs people read' },
  ],
  education: [
    { k: 'BFA, Interaction Design', v: 'Aalto University, 2013 to 2017' },
    { k: 'Talk', v: 'Ledger Conference 2025: "Shipping the system, not the spec"' },
    { k: 'Languages', v: 'English, Portuguese, Russian' },
  ],
};

export const CONTACT = {
  intro:
    "I'm taking on one new role or project for spring 2026. Tell me what you're building and I'll reply within two working days.",
  location: 'Lisbon, working remote-first',
  reply: 'Usually within two working days',
  topics: ['A full-time role', 'Contract or freelance work', 'A design system project', 'Something else'],
  demoNote:
    'Demo form. Nothing is stored or sent from this page; the next step opens a ready-to-send draft in your own mail app.',
};
