// Maison Varel — studio facts, About copy and Contact configuration.
// Every name, address, number and client below is fictional sample content
// written for this template. Swap in real studio details before publishing.

export const SITE = {
  name: 'Maison Varel',
  descriptor: 'Art direction & still-life photography',
  city: 'Antwerp',
  timeZone: 'Europe/Brussels',
  email: 'studio@maisonvarel.example',
  phone: '+32 3 555 01 48',
  phoneHref: 'tel:+3235550148',
  address: {
    lines: ['Kloosterstraat 88', '2000 Antwerp', 'Belgium'],
    short: 'Kloosterstraat 88, 2000 Antwerp',
  },
  hours: 'Monday to Friday, 09:00 – 18:00 CET',
  founded: 2018,
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Behance', href: 'https://www.behance.net/' },
  ],
}

export const ABOUT = {
  statement:
    'Maison Varel is a small studio for art direction and still\u2011life photography. We make quiet images for people who make considered things.',
  intro:
    'The studio was founded in Antwerp in 2018 by Maud Varel, after eight years of assisting set designers and photographing factory floors for trade journals. That double apprenticeship still shapes the work: we care as much about how a steel column is bolted as about where the shadow lands on the wall beside it.',
  paragraphs: [
    'Most commissions begin with a conversation and one image we can already see. We keep the crew small, light with what we have, and spend the time we save on looking. A plate usually leaves the studio after two sittings, not twenty.',
    'We work for architects, manufacturers, publishers, galleries and the occasional private client. The subjects differ, the approach does not: one idea, one light, enough time.',
  ],
  services: [
    {
      title: 'Art direction',
      body: 'Image systems for campaigns, catalogues and monographs, from the first reference board to the final print check.',
    },
    {
      title: 'Still-life photography',
      body: 'Objects, materials and products photographed with daylight or a single source. Set builds and prop sourcing handled in-house or with trusted makers.',
    },
    {
      title: 'Architectural & industrial reportage',
      body: 'Buildings, factory floors and working sites photographed as they are used, on weekdays, with the people or without them.',
    },
    {
      title: 'Editorial & print',
      body: 'Book covers, spreads and exhibition plates, with colour management for uncoated paper and archival pigment output.',
    },
  ],
  facts: [
    { label: 'Founded', value: '2018' },
    { label: 'Studio', value: 'Kloosterstraat 88, Antwerp' },
    { label: 'Team', value: 'Four, plus a short list of regular collaborators' },
    { label: 'Languages', value: 'Dutch, French, English' },
  ],
  clients: [
    'Bureau Noord',
    'Studiebureau Verhaeghe',
    'Metaalwerken Vos',
    'Atelier Dormer',
    'Uitgeverij Hal',
    'Glasblazerij Aerts',
    'Huis Verbeke',
    'Bureau Van Dijk',
  ],
  recognition: [
    { year: '2026', text: 'Selected for the Antwerp Architecture Book Fair, photography' },
    { year: '2025', text: 'Cover and portfolio feature, Flemish Design Annual' },
    { year: '2023', text: 'Shortlist, Still Life Photographer of the Year (Benelux)' },
  ],
}

export const CONTACT = {
  heading: 'Tell us what you are making.',
  intro:
    'Send a few lines about the project, when the images are needed, and what you would like them to do. A reply usually arrives within two working days.',
  types: ['Commission', 'Editorial', 'Exhibition', 'Something else'],
  timelines: ['As soon as possible', 'In the next three months', 'Later this year', 'Still planning'],
  preferences: 'We photograph on location across Belgium, the Netherlands and northern France, and in our Antwerp studio for objects up to two metres.',
}
