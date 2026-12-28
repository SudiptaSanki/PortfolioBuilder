// Sable Meridian -- all copy, case studies, studio details and demo data are original fictional content.

export const CASE_STUDIES = [
  {
    id: 'ledgerline',
    client: 'Ledgerline',
    discipline: 'Payments',
    sector: 'Marketplace payouts',
    year: '2026',
    headline: 'Payouts that land before the doubt does',
    summary:
      'A settlement console for marketplace finance teams that answers one question first: where is this money right now?',
    plate: 'timeline',
    overview: [
      'Ledgerline moves payouts for about forty marketplaces across twelve currencies. Its old console listed every transfer in one long table and left finance teams to work out the rest. Disputes about timing arrived in the support queue every Monday morning. We spent the first fortnight sitting with three operations teams during their morning reconciliation, then rebuilt the console around the payout lifecycle instead of the database.',
      'Each payout now reads as a short journey from capture to bank arrival, with the one step holding it up pulled forward in plain language. Exceptions collect in a single queue where an analyst can retry, pause or split a transfer without leaving the record.',
    ],
    architecture: [
      'A typed event schema in TypeScript models every payout state, so the interface and the ledger share one vocabulary and impossible transitions fail at compile time.',
      'Server state sits in a small query layer. Only reversible actions such as adding a note or pausing a schedule update optimistically; anything that touches money waits for the ledger to confirm.',
      'The console runs on a fixed-height row grid, so a list of four hundred transfers scrolls smoothly and keeps its column headings in place.',
    ],
    outcomes:
      'Analysts now finish their morning reconciliation in a little under an hour, down from nearly two, and timing questions sent to support fell by roughly two thirds in the first quarter after launch. The clearest sign it worked: the operations team asked for the exception queue to be copied into two other internal tools.',
    deliverables: [
      'Payout lifecycle console',
      'Exception queue and retry flow',
      'Typed event schema and interface kit',
      'Reconciliation report layouts',
      'Motion and accessibility notes',
    ],
    team: 'Design director and principal engineer from Sable Meridian, with two Ledgerline engineers, over fourteen weeks.',
  },
  {
    id: 'bourse',
    client: 'Bourse',
    discipline: 'Trading UI',
    sector: 'Fixed-income desk',
    year: '2025',
    headline: 'An order book a trader can read in one glance',
    summary:
      'A trading interface for a municipal bond desk, where price, depth and risk sit on one quiet screen instead of four loud ones.',
    plate: 'depth',
    overview: [
      'Bourse runs a request-for-quote desk for municipal bonds. Traders watched three monitors and a spreadsheet, and new hires took months to learn which numbers mattered. We reduced the screen to one order book, a position panel and a risk strip, borrowing hierarchy from printed market sheets rather than video game dashboards.',
      'Depth sits as a soft horizontal weight behind each price instead of a bar chart across the top, so the eye reads size and price in one movement. Colour carries one meaning per screen: emerald for bids that lifted the book, champagne for offers, with everything else in neutral ink.',
    ],
    architecture: [
      'Market data arrives over a WebSocket feed and is coalesced to a single animation frame before React sees it. Paint stays steady at any tick rate and the main thread remains free for typing.',
      'Numeric cells use tabular figures with fixed decimal alignment per instrument, and any number can be copied from the keyboard without leaving its row.',
      'A headless table engine handles sorting, grouping and keyboard movement while the visual layer is plain CSS grid, which keeps the bundle small and easy to test.',
    ],
    outcomes:
      'Median time to price a small inquiry dropped from about ninety seconds to under forty, measured against the desk’s own ticket log. Junior traders were pricing independently after two weeks rather than six, and the firm kept the interface when it moved to a new clearing vendor the following year.',
    deliverables: [
      'Order book and depth grid',
      'Position and risk panels',
      'Keyboard command map',
      'Feed coalescing layer',
      'Instrument settings drawer',
    ],
    team: 'Design director and motion lead from Sable Meridian, with one product engineer embedded on the desk for nine weeks.',
  },
  {
    id: 'tessellate',
    client: 'Tessellate',
    discipline: 'Design Systems',
    sector: 'European neobank',
    year: '2025',
    headline: 'One token file, eleven product teams',
    summary:
      'A design system that gave eleven squads at a neobank a shared language without asking them to work the same way.',
    plate: 'swatches',
    overview: [
      'Tessellate had grown from a component sticker sheet into seventy React packages with four names for the same button. Teams shipped fast, but the app felt assembled from different banks. We wrote a token pipeline around a single source file and rebuilt the six components that carry most of the customer journey.',
      'Each squad keeps its own layouts and its own naming. Tokens cover colour, spacing, radius, type and motion duration, exported to CSS custom properties and TypeScript in the same build. Components document their states on the page where they are used, not in a separate wiki that goes stale.',
    ],
    architecture: [
      'Design decisions live in one JSON source of truth and build to CSS variables, a typed token map and a small utility set. A continuous integration check fails any pull request that introduces a raw colour value.',
      'Components use CSS cascade layers and container queries, which lets a squad drop a card into any width without shipping layout overrides.',
      'The documentation site imports the built package rather than a local copy, so an example cannot quietly drift from the component that ships.',
    ],
    outcomes:
      'The bank retired thirty-four duplicate packages in a single quarter and cut its interface bundle by 31 percent. An onboarding screen that once took two squads a month is now assembled by one designer and one engineer in a few days. The token file has since become the reference for the marketing site as well.',
    deliverables: [
      'Token pipeline and CI check',
      'Six core components in CSS layers',
      'Contribution guide and review checklist',
      'Docs site importing shipped packages',
      'Design to code handoff notes',
    ],
    team: 'Design systems lead and design director from Sable Meridian, with two platform engineers at the bank, over sixteen weeks.',
  },
  {
    id: 'kitewire',
    client: 'Kitewire',
    discipline: 'Payments',
    sector: 'Cross-border invoicing',
    year: '2024',
    headline: 'Invoicing that stops chasing its own tail',
    summary:
      'A cross-border invoicing tool for creative studios, where chasing a late payment belongs to the product instead of the studio owner’s inbox.',
    plate: 'invoice',
    overview: [
      'Kitewire serves small design and film studios billing clients in several currencies. Payments arrived late because invoices were vague about what would actually land in the bank on the other side. We redesigned the invoice composer and the payment status view together, starting with the moment a studio owner presses send.',
      'Each invoice now states the amount in the client’s currency, the studio’s currency and the exact fee in one line, with an estimated arrival date that updates as the transfer moves. Reminders are drafted in the studio’s own voice and scheduled from the same screen that shows who still owes them.',
    ],
    architecture: [
      'Currency quotes are fetched and cached per pair with an expiry timer. The composer shows when the quote was taken and refreshes quietly before it lapses.',
      'The invoice editor is a controlled document with an undo stack built on native inputs and a print stylesheet, so the PDF export matches the screen without a headless browser.',
      'Status events map to a small finite state machine, keeping the icon, colour and wording for each stage in one place across email, app and webhooks.',
    ],
    outcomes:
      'Studios on the platform now send about 60 percent of their invoices without writing a manual reminder, and the average time from invoice to cleared funds fell by nine days. Support tickets mentioning fees dropped by more than half after the fee line moved above the fold.',
    deliverables: [
      'Invoice composer and print sheet',
      'Payment status timeline',
      'Reminder schedules and templates',
      'Currency quote hook',
      'Email and webhook templates',
    ],
    team: 'Design director and product engineer from Sable Meridian, with a payments specialist at Kitewire, over ten weeks.',
  },
  {
    id: 'volta-rates',
    client: 'Volta Rates',
    discipline: 'Trading UI',
    sector: 'Rates hedging platform',
    year: '2024',
    headline: 'Rate curves without the spreadsheet scars',
    summary:
      'A rates hedging platform for mid-sized manufacturers, where the finance lead is not a trader but the numbers still have to behave like a trader’s.',
    plate: 'curve',
    overview: [
      'Volta Rates helps finance teams at manufacturers hedge interest rate exposure. Before the redesign, the product expected users to think in swap tenors and basis points, and most onboarding calls stalled on the same screen. We drew a curve that explains itself, then built the controls around it.',
      'The main chart shows the current curve beside the curve at the time of the last trade, with a draggable switch point and one plain sentence describing the change. Quote tables appear only when a user opens them, so the first view is a chart and a recommendation.',
    ],
    architecture: [
      'The curve renders in SVG on a shared scale with monotone interpolation, which keeps the chart crisp at any zoom and exposes the same numbers as an accessible data table underneath.',
      'Every drag or keyboard adjustment recalculates local state and defers the heavier quote request by 180 milliseconds, cancelling stale responses by token.',
      'Charts and tables share one formatting module with tabular figures, fixed precision and explicit currency labels, so a tooltip and a confirmation never disagree.',
    ],
    outcomes:
      'Onboarding calls now reach a first self-serve quote in about twelve minutes instead of forty. More than half of new customers place their first hedge without calling support, and renewing customers point to the plain-language chart toggle when asked what kept them.',
    deliverables: [
      'Yield curve chart and data table',
      'Hedge recommendation panel',
      'Quote drawer',
      'Number formatting module',
      'Onboarding walkthrough',
    ],
    team: 'Design director and data visualisation engineer from Sable Meridian, with a rates analyst at Volta Rates, over twelve weeks.',
  },
  {
    id: 'fernpath',
    client: 'Fernpath',
    discipline: 'Design Systems',
    sector: 'Climate-focused bank',
    year: '2023',
    headline: 'A climate bank’s first design system, built to be handed over',
    summary:
      'The first design system for a small climate bank, documented so an internal team could own it from the first week.',
    plate: 'flow',
    overview: [
      'Fernpath lends to community solar and retrofit projects. Its product team had grown from four engineers to eighteen and hiring was still climbing. The bank asked for a design system. What it needed was a way to onboard new engineers without one senior person reviewing every pixel.',
      'We built nine components covering identity, money movement and project progress, wrote a decision record for each, and ran a weekly open session where anyone could bring a screen for a live review. After twelve weeks, two Fernpath engineers were leading those sessions themselves.',
    ],
    architecture: [
      'The package is a workspace with no runtime styling dependencies: plain CSS custom properties and React components that accept refs and spread HTML attributes.',
      'Testing pairs visual snapshots with keyboard and screen reader checks on every interactive state, catching focus traps and missing labels before review.',
      'A one-page decision log sits beside each component, giving new engineers the reasoning as well as the API.',
    ],
    outcomes:
      'New screens now start from the system about three quarters of the time, based on a pull request audit after handover. The design review queue stopped growing while the product team kept hiring, and Fernpath’s own engineers have since added a payments component without help from us.',
    deliverables: [
      'Nine core components',
      'Decision log site template',
      'Visual and accessibility test setup',
      'Live review format',
      'Handover manual',
    ],
    team: 'Design systems lead and design director from Sable Meridian, over twelve weeks.',
  },
];

export const FILTERS = [
  { id: 'all', label: 'All', count: CASE_STUDIES.length },
  { id: 'design-systems', label: 'Design Systems', count: 2 },
  { id: 'payments', label: 'Payments', count: 2 },
  { id: 'trading-ui', label: 'Trading UI', count: 2 },
];

export const FILTER_DISCIPLINES = {
  all: null,
  'design-systems': 'Design Systems',
  payments: 'Payments',
  'trading-ui': 'Trading UI',
};

export const TOKEN_PACKS = [
  { id: 'emerald', name: 'Emerald', color: '#2DD4BF' },
  { id: 'champagne', name: 'Champagne', color: '#E2C78E' },
  { id: 'frost', name: 'Frost', color: '#9CC7BF' },
];

export const STEP_TITLES = ['Card', 'Billing', 'Review'];

export const COMMANDS = [
  { id: 'draft', label: 'Create payout draft', hint: 'Draft', icon: 'plus', effect: 'draft' },
  { id: 'emerald', label: 'Switch accent to emerald', hint: 'Theme', icon: 'palette', effect: 'emerald' },
  { id: 'champagne', label: 'Switch accent to champagne', hint: 'Theme', icon: 'palette', effect: 'champagne' },
  { id: 'compact', label: 'Toggle compact rows', hint: 'Layout', icon: 'rows', effect: 'compact' },
  { id: 'reference', label: 'Show settlement reference', hint: 'Copy', icon: 'hash', effect: 'reference' },
  { id: 'reset', label: 'Reset demo state', hint: 'Reset', icon: 'rotate', effect: 'reset' },
];

export const PROCESS = [
  {
    title: 'Listen first',
    body: 'Two weeks inside your team before we draw anything. We watch the work, read the tickets and talk to the people who use the product at nine on a Monday morning.',
  },
  {
    title: 'Draw the system',
    body: 'We map the few patterns that repeat, then sketch the interface around them. You see rough work early, while it is still cheap to disagree.',
  },
  {
    title: 'Build beside you',
    body: 'A designer and an engineer work in your repository from the first week. No handover cliff, and no prototype that has to be rebuilt before it can ship.',
  },
  {
    title: 'Leave it maintainable',
    body: 'Docs, decision notes and tests go out with the code. Before we leave, someone on your team has already run a release without us.',
  },
];

export const ROSTER = [
  {
    name: 'Ada Okonjo',
    role: 'Founder and design director',
    bio: 'Ten years between a fixed-income trading floor and a payments platform. Draws the first sketches and stays for the last pull request.',
  },
  {
    name: 'Milan Horvat',
    role: 'Principal engineer',
    bio: 'Ledger systems, typed SDKs and the unglamorous parts of state. Believes a good interface starts with a clear data model.',
  },
  {
    name: 'Priya Raman',
    role: 'Design systems lead',
    bio: 'Tokens, accessibility and documentation people actually open. Previously built component libraries for two retail banks.',
  },
  {
    name: 'Theo Lindqvist',
    role: 'Motion and interaction lead',
    bio: 'Shader work, prototypes and the timing of small transitions. Joins early enough to shape the layout, not just decorate it.',
  },
];

export const CLIENTS = [
  'Ledgerline',
  'Bourse',
  'Tessellate',
  'Kitewire',
  'Volta Rates',
  'Fernpath',
  'Aster Bank',
  'Northfleet',
  'Orchard Pay',
  'Halden Capital',
  'Ostrom Insurance',
  'Quill and Co',
];

export const STUDIO_EMAIL = 'hello@sablemeridian.example';

export const SCOPES = [
  'Design system',
  'Payments interface',
  'Trading UI',
  'Something else',
];
