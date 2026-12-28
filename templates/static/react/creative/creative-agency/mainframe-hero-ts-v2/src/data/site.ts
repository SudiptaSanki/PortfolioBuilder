export const CONTACT_EMAIL = 'hello@mainframe.example';

export const SECTION_IDS = ['labs', 'studio', 'openings', 'shop', 'contact'] as const;

export const NAV_LINKS = [
  { label: 'Labs', href: '#labs', id: 'labs' },
  { label: 'Studio', href: '#studio', id: 'studio' },
  { label: 'Openings', href: '#openings', id: 'openings' },
  { label: 'Shop', href: '#shop', id: 'shop' }
] as const;

export interface Discipline {
  name: string;
  line: string;
}

export const DISCIPLINES: Discipline[] = [
  { name: 'Brand identity and systems', line: 'Wordmarks, palettes, type systems and the manuals that keep them honest.' },
  { name: 'Digital product design', line: 'Websites, storefronts and tools that load fast and read clearly.' },
  { name: 'Motion and film', line: 'Title sequences, launch films and the edit that makes them land.' },
  { name: 'Editorial and print', line: 'Books, journals and packaging, from first grid to press check.' },
  { name: 'Spatial and exhibition', line: 'Signage, wayfinding and show graphics that work at arm\u2019s length.' },
  { name: 'Type and lettering', line: 'Custom wordmarks and the occasional small typeface.' }
];

export const STUDIO_STEPS = [
  {
    name: 'Listen',
    line: 'One long first conversation, then a short written brief we both sign off before any pixels appear.'
  },
  {
    name: 'Make',
    line: 'Two directions at most, shown in the places they will actually live: a shelf, a phone, a street.'
  },
  {
    name: 'Hand over',
    line: 'Files, rules and a working session with the people who will run the work after we leave.'
  }
];

export const STUDIO_FACTS = [
  { label: 'Founded', value: '2019' },
  { label: 'Team', value: 'Nine people' },
  { label: 'Studios', value: 'Lisbon and Bengaluru' },
  { label: 'Engagements', value: 'Six to twelve weeks' }
];

export interface Opening {
  id: string;
  title: string;
  place: string;
  type: string;
  summary: string;
  about: string;
  duties: string[];
  looking: string[];
  offer: string[];
}

export const OPENINGS: Opening[] = [
  {
    id: 'senior-brand-designer',
    title: 'Senior Brand Designer',
    place: 'Lisbon or remote',
    type: 'Full-time',
    summary: 'Lead identity projects from the first conversation to handover.',
    about:
      'You will run two or three identity projects a year with a small team and a real budget for print. We are looking for someone who can hold a room, defend a choice, and still enjoy the file-naming part.',
    duties: [
      'Lead identity projects from first call to handover',
      'Direct photography and print production on your projects',
      'Present work to founders and boards without hiding behind slides',
      'Mentor one junior designer each year'
    ],
    looking: [
      'Five years or more in brand or editorial design',
      'Two or three projects you can talk about for an hour',
      'Ready to work in English with a team across two countries'
    ],
    offer: [
      'Four-day studio week with Fridays kept quiet',
      'A yearly budget for typefaces, books and workshops',
      'Time on every project for a proper handover'
    ]
  },
  {
    id: 'motion-designer',
    title: 'Motion Designer',
    place: 'Lisbon',
    type: 'Full-time',
    summary: 'Make title sequences, launch films and the little movement that ties a brand together.',
    about:
      'Most of our film work is thirty to sixty seconds long and starts as a storyboard on paper. You will work with the brand team from the first sketch and own the edit, the sound brief and the final delivery.',
    duties: [
      'Design and animate title sequences and launch films',
      'Build small motion kits that clients can actually use',
      'Brief composers and sound designers, then sit in the mix',
      'Keep our studio reel honest and current'
    ],
    looking: [
      'Three years or more in motion design or film',
      'Fluent in After Effects and either Blender or Cinema 4D',
      'A showreel under ninety seconds'
    ],
    offer: [
      'Four-day studio week',
      'A kit budget for lenses, drives and plugins',
      'First-name credit on everything that ships'
    ]
  },
  {
    id: 'design-engineer',
    title: 'Design Engineer',
    place: 'Remote',
    type: 'Contract to full-time',
    summary: 'Turn the studio\u2019s designs into fast, quiet websites and storefronts.',
    about:
      'You will sit between design and build on three or four client sites a year, plus the occasional internal tool. Our sites are small on purpose; we care more about typography, loading speed and clean handover than about frameworks.',
    duties: [
      'Build and deploy client websites and storefronts',
      'Set up design tokens and component libraries that survive contact with editors',
      'Write the handover notes so a client\u2019s team can carry the site',
      'Keep an eye on accessibility, Core Web Vitals and print styles'
    ],
    looking: [
      'Strong HTML, CSS and TypeScript, with React or Vue on real projects',
      'A feel for type, motion and detail that matches ours',
      'Two or more years working directly with designers'
    ],
    offer: [
      'Contract first, then full-time if we both want it',
      'Remote-first, overlap of four hours with Lisbon',
      'Hardware and software of your choosing'
    ]
  }
];

export interface ShopItem {
  id: string;
  name: string;
  spec: string;
  price: string;
  stock: string;
}

export const SHOP_ITEMS: ShopItem[] = [
  { id: 'aria-print', name: 'A.R.I.A Study Print', spec: 'A2 risograph on 170 gsm stock, edition of 120', price: '\u20ac48', stock: 'In stock' },
  { id: 'type-sampler', name: 'Mainframe Type Sampler', spec: '64-page specimen booklet, thread-bound', price: '\u20ac18', stock: 'In stock' },
  { id: 'asterisk-pin', name: 'Asterisk Enamel Pin', spec: '22 mm soft enamel, black nickel, on a backing card', price: '\u20ac9', stock: 'In stock' },
  { id: 'studio-notebook', name: 'Studio Notebook', spec: 'A5, 128 plain pages, cloth cover, lies flat', price: '\u20ac22', stock: 'Made to order' }
];

export const TOPICS = ['New project pitch', 'General hello', 'Careers', 'Shop', 'Something else'] as const;
