// Yearbox 2026 — studio, summary and inquiry options.
// Fictional demo content for the Lumen Desk template: change these strings to
// make the page yours. The email address is intentionally on the reserved
// .example domain so nothing can ever be delivered to a real inbox.

export const site = {
  studio: 'Lumen Desk',
  handle: 'lumendesk',
  tagline: 'An interactive studio for products people remember.',
  email: 'hello@lumendesk.example',
  replyWindow: 'Replies within two working days',
  nextOpening: 'Next opening: January 2027',
  summaryLead: 'The year, out of the box.',
  summaryIntro:
    'No dashboards, no growth charts. Just the things that left the studio in 2026, and the handful of numbers that actually mean something.',
  summarySign: 'Lumen Desk — six people, one shared desk, six cities.',
  summary: [
    {
      value: '12',
      label: 'Releases shipped',
      note: 'One for every month — four products, three brands, two 3D worlds and three open-source tools.',
    },
    {
      value: '3',
      label: 'Open-source releases',
      note: 'Fold.js, Halo Icons and Yearbox itself. All MIT, all free to fork.',
    },
    {
      value: '4',
      label: 'Talks given',
      note: 'Foldcamp in Porto, Localhost Nights in Lisbon, Glass Conf in Copenhagen and Type & Motion Days in Montréal.',
    },
    {
      value: '6',
      label: 'Cities worked from',
      note: 'Lisbon, Porto, Copenhagen, Oslo, Montréal and Kyoto — usually at the same long table.',
    },
  ],
  cities: ['Lisbon', 'Porto', 'Copenhagen', 'Oslo', 'Montréal', 'Kyoto'],
  talks: [
    { name: 'Foldcamp', city: 'Porto' },
    { name: 'Localhost Nights', city: 'Lisbon' },
    { name: 'Glass Conf', city: 'Copenhagen' },
    { name: 'Type & Motion Days', city: 'Montréal' },
  ],
  inquiryTypes: ['Product', 'Brand', '3D & WebGL', 'Open source & tooling', 'Something else'],
  inquiryWindows: ['Q1 2027 · Jan–Mar', 'Q2 2027 · Apr–Jun', 'Q3 2027 · Jul–Sep', 'Q4 2027 or later', 'Flexible'],
  inquiryBudgets: ['Under €10k', '€10k – €25k', '€25k – €60k', '€60k +', 'Not sure yet'],
}

// Small helpers shared by the summary, footer and booking copy.
export const pad2 = (n) => String(n).padStart(2, '0')
