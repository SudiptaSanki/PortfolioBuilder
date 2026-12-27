export const BENCHES = [
  {
    id: 'copyright',
    no: '01',
    name: 'Copyright & Licensing',
    short: 'Copyright',
    practice: 'Copyright & Licensing',
    blurb: 'Chain of title, ownership disputes and the licences that carry a work into the world.',
    detail:
      'We act for authors, studios, labels and platforms on authorship, substantial-part claims, publishing and sync licences, collective licensing and Copyright Tribunal references.',
    photo: 'benchCopyright',
  },
  {
    id: 'patent',
    no: '02',
    name: 'Patents & Technology',
    short: 'Patent',
    practice: 'Patents & Technology',
    blurb: 'Inventive step, standard-essential portfolios and the price of a licence on fair terms.',
    detail:
      'Optics, industrial systems, software and electronics: opposition and revocation, infringement, FRAND and portfolio licences, freedom-to-operate and technical due diligence.',
    photo: 'benchPatent',
  },
  {
    id: 'media',
    no: '03',
    name: 'Media & Defamation',
    short: 'Media',
    practice: 'Media & Defamation',
    blurb: 'Pre-publication restraint, confidence, reputation and the line between press and platform.',
    detail:
      'Newspapers, broadcasters, podcasters and publishers: injunction applications, defamation and privacy claims, regulatory appeals, source protection and editorial review.',
    photo: 'benchMedia',
  },
  {
    id: 'ai',
    no: '04',
    name: 'AI & Data Rights',
    short: 'AI-Rights',
    practice: 'AI & Data Rights',
    blurb: 'Training data, model transparency, cloned voices and the rights that sit under a model.',
    detail:
      'Generative model builders and the people whose work feeds them: provenance and model cards, text-and-data mining, performer and likeness rights, regulator engagement.',
    photo: 'benchAI',
  },
]

export const BENCH_BY_ID = Object.fromEntries(BENCHES.map((b) => [b.id, b]))
