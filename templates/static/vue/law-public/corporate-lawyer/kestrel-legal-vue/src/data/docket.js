// The active docket — seven fictional live matters across the four benches.
// Every party, docket number, court listing and date is invented for the demo.

export const DOCKET_TABS = [
  { id: 'all', label: 'All benches' },
  { id: 'copyright', label: 'Copyright' },
  { id: 'patent', label: 'Patent' },
  { id: 'media', label: 'Media' },
  { id: 'ai', label: 'AI-Rights' },
]

export const DOCKET = [
  {
    id: 'KL-2026-0418',
    no: 'KL-2026-0418',
    title: 'Harrow & Finch v Meridian Press Group',
    category: 'media',
    forum: 'High Court · King’s Bench Division',
    status: 'Reserved',
    next: '14 Jan 2027',
    counsel: 'E. Kestrel KC · P. Raghunathan',
    step: 3,
    stepLabel: 'Judgment awaited',
    summary:
      'Confidence and contempt claim over serialised memoir extracts. The interim injunction continues, limited to the confidential passages, pending judgment on the public-interest carve-out.',
    tags: ['Confidence', 'Injunction'],
  },
  {
    id: 'KL-2026-0421',
    no: 'KL-2026-0421',
    title: 'Solaris Loom Ltd v Aveline Systems BV',
    category: 'patent',
    forum: 'Patents Court',
    status: 'Hearing',
    next: '19 Jan 2027',
    counsel: 'D. Ashby · E. Kestrel KC',
    step: 2,
    stepLabel: 'FRAND trial listed',
    summary:
      'Standard-essential licence dispute over four weaving-control patents. Comparables disclosure is complete; the trial will fix the worldwide portfolio rate and the cap.',
    tags: ['SEP', 'FRAND'],
  },
  {
    id: 'KL-2026-0402',
    no: 'KL-2026-0402',
    title: 'Atelier Senn v Marlow & Thread Studio',
    category: 'copyright',
    forum: 'IP Enterprise Court',
    status: 'Mediation',
    next: '08 Jan 2027',
    counsel: 'T. Ferreira',
    step: 3,
    stepLabel: 'Settlement window',
    summary:
      'Textile print infringement claim. Liability has been admitted; quantum, a recall schedule and a design credit are being settled in mediation.',
    tags: ['Substantial part', 'Quantum'],
  },
  {
    id: 'KL-2026-0433',
    no: 'KL-2026-0433',
    title: 'Marlowe v ClearScribe Labs Ltd',
    category: 'ai',
    forum: 'High Court · Commercial Court',
    status: 'Brief',
    next: '22 Jan 2027',
    counsel: 'T. Ferreira · E. Kestrel KC',
    step: 1,
    stepLabel: 'Particulars drafted',
    summary:
      'Training-data reproduction claim for a collective of non-fiction authors. The letter of claim has been answered; particulars of claim are in preparation.',
    tags: ['Training data', 'Fair dealing'],
  },
  {
    id: 'KL-2026-0397',
    no: 'KL-2026-0397',
    title: 'Harbour & Fen Records v Northgate Radio plc',
    category: 'copyright',
    forum: 'Copyright Tribunal',
    status: 'Hearing',
    next: '05 Feb 2027',
    counsel: 'P. Raghunathan',
    step: 2,
    stepLabel: 'Reference filed',
    summary:
      'Reference on needle-drop rates for a daily breakfast broadcast. Comparable licences have been exchanged and a joint expert meeting is listed.',
    tags: ['Rates', 'Broadcast'],
  },
  {
    id: 'KL-2026-0440',
    no: 'KL-2026-0440',
    title: 'The Lumen Review v Broadcast Standards Authority',
    category: 'media',
    forum: 'King’s Bench · pre-action',
    status: 'Brief',
    next: '16 Jan 2027',
    counsel: 'P. Raghunathan',
    step: 1,
    stepLabel: 'Pre-action letter',
    summary:
      'Appeal against a regulator’s finding over an interactive listener poll. Grounds of appeal and the editorial-boundary evidence bundle are under review.',
    tags: ['Regulator', 'Interactive'],
  },
  {
    id: 'KL-2026-0412',
    no: 'KL-2026-0412',
    title: 'Nordhaus Optics Ltd v Verity Imaging plc',
    category: 'patent',
    forum: 'Court of Appeal',
    status: 'Reserved',
    next: '29 Jan 2027',
    counsel: 'D. Ashby',
    step: 4,
    stepLabel: 'Appeal reserved',
    summary:
      'Inventive-step appeal after a first-instance win on the lens-stabiliser patent. Skeleton arguments have been filed and judgment is reserved.',
    tags: ['Inventive step', 'Appeal'],
  },
]

export const DOCKET_COUNT_BY_CAT = DOCKET.reduce((acc, d) => {
  acc[d.category] = (acc[d.category] || 0) + 1
  return acc
}, { all: DOCKET.length })
