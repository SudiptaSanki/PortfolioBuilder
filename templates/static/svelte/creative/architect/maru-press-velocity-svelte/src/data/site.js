// Maru Press — site content (fictional independent publisher, Tokyo & Zurich).
// All names, addresses, shops, fairs and contact details below are demo copy.

export const SITE = {
  name: 'Maru Press',
  tagline: 'Independent publisher, Tokyo and Zurich.',
  line: 'Short-run monographs on buildings, letters and the rooms between.',
  email: 'trade@marupress.example',
  address: ['Studio 4, 2-14-6 Kamimeguro', 'Meguro-ku, Tokyo 153-0051'],
  year: 2026
};

export const NAV = [
  { id: 'catalog', label: 'Catalog' },
  { id: 'notes', label: 'Press notes' },
  { id: 'bookshops', label: 'Bookshops' },
  { id: 'inquire', label: 'Inquire' }
];

// Full-width hero strip: four monograph plates, revealed by scroll-scrubbed clip-path wipes.
export const STRIP = [
  { photo: 'stripFacade', title: 'Concrete Tide', meta: 'Architecture, 2025', alt: 'Brutalist concrete facade with tall vertical fins in black and white' },
  { photo: 'stripPaper', title: 'Paper, Light, Room', meta: 'Photo, 2024', alt: 'A fan of white paper sheets curving into soft grey layers' },
  { photo: 'stripBooks', title: 'Type in Transit', meta: 'Type, 2023', alt: 'Art books standing face out on warm wooden shelves' },
  { photo: 'stripArches', title: 'Twelve Grids', meta: 'Type, 2025', alt: 'Rows of concrete columns receding into deep shadow' }
];

export const PRESS_NOTES = {
  heading: 'Press notes',
  intro:
    'Every Maru title is printed offset in Kyoto on uncoated paper, then sewn and cased in our Tokyo workshop. Runs stay small on purpose.',
  notes: [
    {
      title: 'Paper',
      body:
        'Munken Pure and Lessebo Design, both FSC-certified, chosen for how they take ink and how they age. The stock for each title is printed on its colophon sheet.'
    },
    {
      title: 'Sewn binding',
      body:
        'Every book is sewn in signatures of sixteen pages and cased by hand. Nothing is glued flat at the spine, so each copy opens fully and should outlast the shelf it sits on.'
    },
    {
      title: 'Ink',
      body:
        'Most titles run in two colours: a dense black laid down at high ink density and one warm accent. We proof on press, and the person who set the book signs off the edition.'
    }
  ],
  captionInk: 'Offset proof, Kyoto',
  captionPaper: 'Uncut stock, Munken Pure'
};

export const SHOPS = [
  { name: 'Hako Books', city: 'Tokyo', area: 'Nakameguro', note: 'Full backlist, plus launches and readings.', photo: 'shopHako' },
  { name: 'Keller & Blatt', city: 'Zurich', area: 'Kreis 4', note: 'Architecture and type. Trade orders welcome.', photo: 'shopKeller' },
  { name: 'Papierwerk', city: 'Berlin', area: 'Kreuzberg', note: 'Art, photography and small-run periodicals.', photo: 'shopPapier' },
  { name: 'Margin Row', city: 'London', area: 'Clerkenwell', note: 'Architecture and design. Keeps one signed copy of each title.', photo: 'shopMargin' },
  { name: 'Largo Livro', city: 'Lisbon', area: 'Príncipe Real', note: 'Photography and travel, with a reading room upstairs.', photo: 'shopLargo' }
];

export const FAIRS = [
  { name: 'Tokyo Art Book Fair', when: 'February 2026' },
  { name: 'Miss Read, Berlin', when: 'May 2026' },
  { name: 'Offprint London', when: 'June 2026' }
];

export const INQUIRY_KINDS = ['Trade order', 'Review copy', 'Rights & translation', 'Press & events', 'Something else'];

export const TRADE = {
  heading: 'Trade & direct inquiry',
  intro:
    'Wholesale, review copies, translation rights or a single signed copy: write to us and we will reply within two working days.',
  points: [
    { label: 'Direct', value: 'trade@marupress.example' },
    { label: 'Trade terms', value: '40% on five copies or more. Returns accepted within 90 days.' },
    { label: 'Post', value: 'Studio 4, 2-14-6 Kamimeguro, Meguro-ku, Tokyo 153-0051' }
  ]
};
