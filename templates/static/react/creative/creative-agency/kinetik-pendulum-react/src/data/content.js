// Kinetik Lab — content, palettes and the six case studies. Copy stays short on purpose.

export const PALETTES = [
  {
    id: 'lime',
    name: 'Acid Lime',
    bgA: '#C6FF3D', fgA: '#0F1400', // question world
    bgB: '#0F1400', fgB: '#C6FF3D', // answer world
    tile: '#11180A', tileHi: '#33470F', mark: '#C6FF3D'
  },
  {
    id: 'cobalt',
    name: 'Electric Cobalt',
    bgA: '#2563EB', fgA: '#F8FAFC',
    bgB: '#F8FAFC', fgB: '#1D4ED8',
    tile: '#0E1F55', tileHi: '#2447B8', mark: '#BFDBFE'
  },
  {
    id: 'vermilion',
    name: 'Vermilion',
    bgA: '#FF4D1C', fgA: '#1A0702',
    bgB: '#12100F', fgB: '#FF7A4D',
    tile: '#1E0E07', tileHi: '#5A2410', mark: '#FF6A3D'
  },
  {
    id: 'emerald',
    name: 'Emerald',
    bgA: '#10B981', fgA: '#03150F',
    bgB: '#051A14', fgB: '#34D399',
    tile: '#07231B', tileHi: '#0F4A3A', mark: '#34D399'
  },
  {
    id: 'violet',
    name: 'Ultraviolet',
    bgA: '#C084FC', fgA: '#160424',
    bgB: '#12061E', fgB: '#D8B4FE',
    tile: '#1A0B2A', tileHi: '#45206B', mark: '#D8B4FE'
  },
  {
    id: 'solar',
    name: 'Solar',
    bgA: '#FFD83D', fgA: '#171204',
    bgB: '#14110A', fgB: '#FFD83D',
    tile: '#1C1608', tileHi: '#56440F', mark: '#FFD83D'
  }
];

export const PRESETS = [
  {
    id: 'agency', label: 'Agency', palette: 'lime', brand: 'Kinetik Lab',
    questions: ['Need branding?', 'Need a website?', 'Need motion?', 'Need growth?'],
    answer: 'We got you.', tagline: 'Brand · Motion · Web', site: 'kinetiklab.studio'
  },
  {
    id: 'studio', label: 'Studio', palette: 'cobalt', brand: 'Kinetik Lab',
    questions: ['Need a reel?', 'Need a launch?', 'Need a site?', 'Need a sound?'],
    answer: 'We make it.', tagline: 'Film · Sound · Motion', site: 'kinetik.studio'
  },
  {
    id: 'architecture', label: 'Architecture', palette: 'vermilion', brand: 'Kinetik Lab',
    questions: ['Need plans?', 'Need renders?', 'Need a space?', 'Need a tour?'],
    answer: 'We shape it.', tagline: 'Plans · Renders · Spaces', site: 'kinetiklab.studio'
  },
  {
    id: 'saas', label: 'SaaS', palette: 'emerald', brand: 'Kinetik Lab',
    questions: ['Need a launch?', 'Need a site?', 'Need motion?', 'Need growth?'],
    answer: 'We ship it.', tagline: 'Product · Web · Growth', site: 'kinetiklab.studio'
  },
  {
    id: 'audio', label: 'Audio', palette: 'violet', brand: 'Kinetik Lab',
    questions: ['Need a score?', 'Need a mix?', 'Need a logo?', 'Need a launch?'],
    answer: 'We tune it.', tagline: 'Score · Sound · Sonic ID', site: 'kinetiklab.studio'
  },
  {
    id: 'editorial', label: 'Editorial', palette: 'solar', brand: 'Kinetik Lab',
    questions: ['Need a story?', 'Need a layout?', 'Need a cover?', 'Need a print?'],
    answer: 'We set it.', tagline: 'Story · Layout · Print', site: 'kinetiklab.studio'
  }
];

export const DEFAULT_PRESET = PRESETS[0];

export const pexels = (id, w = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const PROJECTS = [
  {
    id: 'halcyon', n: '01', title: 'Halcyon Coffee', cat: 'Brand', year: '26', photo: '33757156',
    scope: 'Identity · Packaging', metric: '3× shelf pickup',
    alt: 'Specialty coffee bags lined up on a wooden shelf'
  },
  {
    id: 'vela', n: '02', title: 'Vela Records', cat: 'Motion', year: '26', photo: '11518796',
    scope: 'Title sequence · Tour visuals', metric: '42M views',
    alt: 'Long-exposure light trails in blue and gold on a night road'
  },
  {
    id: 'northline', n: '03', title: 'Northline', cat: 'Web', year: '25', photo: '7147459',
    scope: 'Site · 3D motion', metric: '0.9s load',
    alt: 'Minimal desk with an open laptop against a white wall'
  },
  {
    id: 'serein', n: '04', title: 'Serein', cat: 'Brand', year: '25', photo: '36731172',
    scope: 'Rebrand · Lookbook', metric: '+61% recall',
    alt: 'Designer working on a laptop in a bright studio'
  },
  {
    id: 'mono', n: '05', title: 'Mono FM', cat: 'Motion', year: '25', photo: '6244838',
    scope: 'Sonic ID · Launch film', metric: '1.2M listeners',
    alt: 'Retro camera silhouette crossed by green and violet light bars'
  },
  {
    id: 'atelier', n: '06', title: 'Atelier V', cat: 'Spatial', year: '24', photo: '30699851',
    scope: 'Exhibition · Wayfinding', metric: '12 cities',
    alt: 'Curved white staircase inside a modern gallery'
  }
];

export const WORK_PHOTOS = {
  halcyon: pexels('33757156', 900),
  vela: pexels('11518796', 900),
  northline: pexels('7147459', 900),
  serein: pexels('36731172', 900),
  mono: pexels('6244838', 900),
  atelier: pexels('30699851', 900)
};

export const STUDIO_PHOTOS = {
  far: pexels('31907873', 1600),
  lens: pexels('6441443', 1000),
  arch: pexels('30136446', 1000),
  glass: pexels('15781048', 1000)
};

export const CATEGORIES = ['All', 'Brand', 'Motion', 'Web', 'Spatial'];

export const CATEGORY_TO_NEED = {
  Brand: 'Brand',
  Motion: 'Motion',
  Web: 'Website',
  Spatial: 'Motion'
};

export const NEEDS = ['Brand', 'Website', 'Motion', 'Growth'];
