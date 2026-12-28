/**
 * showcase/src/lib/smartSearch.ts
 * Harsh, Typo-Tolerant, Semantic Search Engine for Portfolio Builder.
 *
 * Design principles:
 *  - No brittle per-query hardcoded rules: general IR pipeline combining
 *    compound normalization, filler-word stripping, Porter-lite stemming,
 *    Damerau-Levenshtein typo correction (against live corpus + concept lexicon),
 *    weighted semantic meaning graph, and real HSL color/tone + code-verified style matching.
 *  - Harsh conjunction & cutoff: multi-concept queries require EVERY substantive
 *    concept to pass a strict evidence floor (>= 0.50). If zero templates satisfy
 *    the full combination (e.g. "y2k healthcare"), returns mode='no-exact-combo'
 *    with transparent per-concept counts and explicitly separated partial matches.
 */

export interface SearchableTemplate {
  id: string;
  name: string;
  role?: string;
  roleSlug?: string;
  category: string;
  subCategory?: string;
  subCategoryLabel?: string;
  aliases?: string[];
  stack: string;
  libraries?: string[];
  theme?: string;
  tags?: string[];
  path: string;
  headline?: string;
  palette?: { bg: string; fg: string; accent: string };
  description?: string;
  tone?: string;
  colors?: string[];
  styles?: string[];
  keywords?: string[];
  registeredAt?: string;
  platform?: string;
  framework?: string;
  rendering?: string;
  profession?: string;
  deployment?: Record<string, unknown>;
  contributor?: Record<string, unknown>;
  source?: { repository?: string };
}

export interface InterpretedTerm {
  raw: string;
  canonical: string;
  correctedFrom?: string;
  matchCount: number;
  directTagCount: number;
}

export interface SearchMatch<T extends SearchableTemplate = SearchableTemplate> {
  item: T;
  score: number;
  exactAll: boolean;
  matchedConcepts: string[];
  missingConcepts: string[];
  reasons: string[];
}

export interface SmartSearchResult<T extends SearchableTemplate = SearchableTemplate> {
  rawQuery: string;
  mode: 'idle' | 'strict' | 'no-exact-combo' | 'empty';
  terms: InterpretedTerm[];
  corrections: Array<{ from: string; to: string }>;
  strictMatches: SearchMatch<T>[];
  partialMatches: SearchMatch<T>[];
  fallbackMatches: SearchMatch<T>[];
  suggestedQueries: string[];
}

// Single-character starter intents so even 1-letter typing immediately surfaces live templates
const SINGLE_CHAR_CONCEPTS: Record<string, string> = {
  a: 'architect',
  b: 'brutalist',
  c: 'cyberpunk',
  d: 'dark',
  e: 'editorial',
  f: 'fitness',
  g: 'gaming',
  h: 'healthcare',
  i: 'illustrator',
  j: 'javascript',
  k: 'kinetic',
  l: 'luxury',
  m: 'minimal',
  n: 'neon',
  o: 'organic',
  p: 'photographer',
  q: 'quantum',
  r: 'retro',
  s: 'startup',
  t: 'technical',
  u: 'uiux',
  v: 'vintage',
  w: 'webgl',
  x: 'experimental',
  y: 'y2k',
  z: 'zen',
  '3': '3d',
  '8': 'pixel',
};

const DEFAULT_SUGGESTED_QUERIES = [
  '3d websites',
  'cyberpunk 3d',
  'fantasy 3d',
  'ai bento',
  'y2k gaming',
  'cream minimal doctor',
];

// Generic query filler words stripped ONLY when other substantive terms exist
const FILLER_WORDS = new Set([
  'template', 'templates', 'website', 'websites', 'site', 'sites', 'portfolio', 'portfolios',
  'page', 'pages', 'design', 'designs', 'style', 'styles', 'theme', 'themes', 'layout', 'layouts',
  'web', 'webpage', 'homepage', 'landing', 'for', 'with', 'and', 'or', 'the', 'a', 'an', 'in',
  'of', 'to', 'on', 'my', 'me', 'show', 'find', 'get', 'want', 'need', 'looking', 'best', 'top',
  'good', 'nice', 'cool', 'great', 'awesome', 'free', 'open', 'source', 'made', 'using', 'like',
]);

// Multi-word compound phrases normalized before tokenizing
const COMPOUND_PATTERNS: Array<[RegExp, string]> = [
  [/\by\s*2\s*k\b|\by2-?k\b/gi, 'y2k'],
  [/\bhealth\s+care\b/gi, 'healthcare'],
  [/\bgame\s+dev(?:eloper|elopment)?\b/gi, 'gamedev'],
  [/\bvideo\s+game(?:s)?\b/gi, 'gaming'],
  [/\be[\s-]?sports?\b/gi, 'esports'],
  [/\b3\s*d\s+web(?:site|sites|page|pages)?\b/gi, '3d'],
  [/\b3\s*d\b/gi, '3d'],
  [/\bcyber\s+punk\b/gi, 'cyberpunk'],
  [/\bmulti[\s-]?verse\b/gi, 'multiverse'],
  [/\bday[\s/-]?night\b/gi, 'daynight'],
  [/\bchat[\s-]?bot\b/gi, 'chatbot'],
  [/\bbento\s+grid\b/gi, 'bento'],
  [/\bweb\s+gl\b/gi, 'webgl'],
  [/\be[\s-]?commerce\b/gi, 'ecommerce'],
  [/\bonline\s+(?:shop|store)\b/gi, 'ecommerce'],
  [/\bneo[\s-]?brutalis[mt]\b|\bneo[\s-]?brutal\b/gi, 'brutalist'],
  [/\bui\s*\/?\s*ux\b/gi, 'uiux'],
  [/\bsci[\s-]?fi\b/gi, 'scifi'],
  [/\bdark\s+mode\b/gi, 'dark'],
  [/\blight\s+mode\b/gi, 'light'],
  [/\bblack\s+(?:and|&)\s+white\b|\bb\s*&\s*w\b|\bb\/w\b/gi, 'monochrome'],
  [/\bfrutiger\s+aero\b/gi, 'y2k'],
  [/\bstudio\s+ghibli\b/gi, 'ghibli'],
  [/\bmid[\s-]?century\b/gi, 'midcentury'],
  [/\bart\s+deco\b/gi, 'artdeco'],
  [/\bart\s+nouveau\b/gi, 'artnouveau'],
  [/\bstreamline\s+moderne\b/gi, 'streamline'],
  [/\bpop\s+art\b/gi, 'popart'],
  [/\bspace[\s-]?age\b/gi, 'spaceage'],
  [/\b8[\s-]?bit\b|\b16[\s-]?bit\b/gi, 'pixel'],
  [/\breal\s+estate\b/gi, 'realestate'],
  [/\bdata\s+scien(?:ce|tist)\b/gi, 'datascience'],
  [/\bmachine\s+learning\b/gi, 'ml'],
  [/\bfull[\s-]?stack\b/gi, 'fullstack'],
  [/\bfront[\s-]?end\b/gi, 'frontend'],
  [/\bback[\s-]?end\b/gi, 'backend'],
  [/\bcyber\s+security\b/gi, 'cybersecurity'],
  [/\bsound\s+design(?:er)?\b/gi, 'audio'],
  [/\bweb\s+audio\b/gi, 'audio'],
  [/\bnext\.?\s*js\b/gi, 'nextjs'],
  [/\bthree\.?\s*js\b/gi, 'threejs'],
];

/**
 * Weighted semantic concept map:
 * Maps a user's concept -> related canonical tokens/styles/colors/domains with
 * explicit semantic similarity weights (0.55 - 0.96).
 * Only verified strong relationships live here so distant noise never passes the harsh floor.
 */
const SEMANTIC_EXPANSIONS: Record<string, Array<[string, number]>> = {
  // Visual aesthetics & eras
  y2k: [
    ['y2k-vaporwave', 0.96],
    ['vaporwave', 0.92],
    ['holographic', 0.80],
    ['hologram', 0.78],
    ['retro-arcade', 0.68],
    ['cyberpunk', 0.62],
    ['glitch', 0.62],
    ['crt', 0.64],
    ['pixel', 0.58],
    ['iridescent', 0.76],
    ['synthwave', 0.72],
  ],
  vaporwave: [
    ['y2k-vaporwave', 0.96],
    ['holographic', 0.76],
    ['synthwave', 0.84],
    ['cyberpunk', 0.68],
    ['neon', 0.60],
  ],
  cyberpunk: [
    ['cyberpunk', 1.0],
    ['cyber', 0.92],
    ['dystopian', 0.86],
    ['y2k-vaporwave', 0.72],
    ['glitch', 0.78],
    ['holographic', 0.70],
    ['neon', 0.64],
  ],
  cyber: [
    ['cyberpunk', 0.92],
    ['cybersecurity', 0.78],
    ['glitch', 0.70],
    ['holographic', 0.68],
    ['y2k-vaporwave', 0.68],
  ],
  scifi: [
    ['cyberpunk', 0.84],
    ['holographic', 0.82],
    ['3d-webgl', 0.68],
    ['orbital', 0.78],
    ['quantum', 0.72],
    ['space', 0.72],
    ['spatial', 0.68],
  ],
  futuristic: [
    ['holographic', 0.86],
    ['cyberpunk', 0.82],
    ['y2k-vaporwave', 0.74],
    ['3d-webgl', 0.70],
    ['spatial', 0.70],
    ['neon', 0.60],
  ],
  retro: [
    ['retro-arcade', 0.95],
    ['vintage', 0.88],
    ['arcade', 0.88],
    ['crt', 0.84],
    ['pixel', 0.80],
    ['analog', 0.78],
    ['vinyl', 0.74],
    ['70s', 0.78],
    ['80s', 0.82],
    ['90s', 0.80],
    ['chiptune', 0.82],
    ['y2k-vaporwave', 0.68],
  ],
  vintage: [
    ['vintage', 1.0],
    ['analog', 0.88],
    ['retro-arcade', 0.74],
    ['darkroom', 0.74],
    ['vinyl', 0.78],
    ['16mm', 0.74],
    ['typewriter', 0.78],
  ],
  pixel: [
    ['pixel', 1.0],
    ['retro-arcade', 0.88],
    ['chiptune', 0.82],
    ['arcade', 0.80],
    ['8bit', 0.92],
    ['crt', 0.74],
  ],
  arcade: [
    ['retro-arcade', 0.96],
    ['arcade', 1.0],
    ['crt', 0.86],
    ['pixel', 0.78],
    ['chiptune', 0.78],
  ],
  brutalist: [
    ['brutalist', 1.0],
    ['brutalism', 0.96],
    ['swiss', 0.72],
    ['bauhaus', 0.74],
    ['monolith', 0.76],
    ['concrete', 0.68],
  ],
  minimal: [
    ['minimalist', 0.96],
    ['minimal', 1.0],
    ['clean', 0.80],
    ['zen', 0.76],
    ['nordic', 0.76],
    ['swiss', 0.74],
    ['monochrome', 0.68],
    ['alabaster', 0.72],
  ],
  minimalist: [
    ['minimalist', 1.0],
    ['minimal', 0.96],
    ['clean', 0.78],
    ['zen', 0.74],
    ['nordic', 0.74],
    ['swiss', 0.72],
  ],
  glass: [
    ['glassmorphism', 0.96],
    ['frosted', 0.82],
  ],
  glassmorphism: [
    ['glassmorphism', 1.0],
    ['glass', 0.88],
    ['frosted', 0.80],
  ],
  ghibli: [
    ['ghibli', 1.0],
    ['pastoral', 0.90],
    ['storybook', 0.86],
    ['meadow', 0.72],
  ],
  skeuomorphic: [
    ['skeuomorphic', 1.0],
    ['skeuomorph', 0.96],
    ['tactile', 0.84],
    ['hardware', 0.74],
    ['2010s', 0.78],
  ],
  skeuomorph: [
    ['skeuomorphic', 0.96],
    ['skeuomorph', 1.0],
    ['tactile', 0.84],
  ],
  bauhaus: [
    ['bauhaus', 1.0],
    ['1920s', 0.82],
    ['swiss', 0.76],
    ['geometric', 0.74],
  ],
  victorian: [
    ['victorian', 1.0],
    ['1890s', 0.86],
    ['herbarium', 0.82],
    ['botanical', 0.78],
  ],
  midcentury: [
    ['midcentury', 1.0],
    ['mid-century', 0.96],
    ['1950s', 0.86],
    ['50s', 0.82],
  ],
  artdeco: [
    ['artdeco', 1.0],
    ['deco', 0.90],
    ['1920s', 0.84],
  ],
  artnouveau: [
    ['artnouveau', 1.0],
    ['nouveau', 0.90],
    ['1900s', 0.84],
    ['belle', 0.78],
  ],
  memphis: [
    ['memphis', 1.0],
    ['1980s', 0.84],
    ['80s', 0.80],
    ['postmodern', 0.80],
  ],
  synthwave: [
    ['synthwave', 1.0],
    ['1980s', 0.86],
    ['80s', 0.82],
    ['crt', 0.82],
    ['laser', 0.78],
  ],
  popart: [
    ['popart', 1.0],
    ['halftone', 0.88],
    ['comic', 0.84],
  ],
  spaceage: [
    ['spaceage', 1.0],
    ['1960s', 0.84],
    ['orbital', 0.80],
  ],
  streamline: [
    ['streamline', 1.0],
    ['1930s', 0.86],
    ['aviation', 0.78],
  ],
  terminal: [
    ['terminal-cli', 0.96],
    ['terminal', 1.0],
    ['cli', 0.90],
    ['console', 0.84],
    ['bloomberg', 0.80],
    ['hacker', 0.80],
    ['telemetry', 0.72],
  ],
  cli: [
    ['terminal-cli', 0.96],
    ['terminal', 0.92],
    ['console', 0.84],
  ],
  '3d': [
    ['3d-webgl', 0.96],
    ['threejs', 0.90],
    ['webgl', 0.90],
    ['spatial', 0.80],
    ['isometric', 0.80],
    ['shader', 0.76],
    ['holographic', 0.70],
  ],
  webgl: [
    ['3d-webgl', 0.96],
    ['threejs', 0.90],
    ['shader', 0.84],
    ['glsl', 0.84],
  ],
  shader: [
    ['shader', 1.0],
    ['glsl', 0.90],
    ['3d-webgl', 0.82],
    ['iridescent', 0.74],
  ],
  editorial: [
    ['editorial', 1.0],
    ['magazine', 0.86],
    ['monograph', 0.84],
    ['newspaper', 0.82],
    ['journal', 0.78],
    ['broadsheet', 0.82],
  ],
  luxury: [
    ['luxury', 1.0],
    ['atelier', 0.84],
    ['boutique', 0.80],
    ['bespoke', 0.82],
    ['estate', 0.74],
    ['gold', 0.62],
    ['watchmaker', 0.78],
    ['perfume', 0.76],
  ],
  bento: [
    ['bento', 1.0],
    ['dashboard', 0.84],
    ['masonry', 0.78],
  ],
  dashboard: [
    ['dashboard', 1.0],
    ['bento', 0.84],
    ['analytics', 0.80],
    ['telemetry', 0.76],
    ['ai', 0.66],
  ],
  fantasy: [
    ['fantasy', 1.0],
    ['dragon', 0.90],
    ['castle', 0.88],
    ['magical', 0.86],
    ['magic', 0.86],
    ['enchanted', 0.86],
    ['storybook', 0.78],
    ['medieval', 0.76],
    ['realm', 0.80],
  ],
  dragon: [
    ['dragon', 1.0],
    ['fantasy', 0.90],
    ['castle', 0.80],
    ['3d-webgl', 0.70],
  ],
  multiverse: [
    ['multiverse', 1.0],
    ['portal', 0.92],
    ['dimension', 0.88],
    ['nexus', 0.80],
    ['cyberpunk', 0.70],
    ['fantasy', 0.70],
  ],
  portal: [
    ['portal', 1.0],
    ['multiverse', 0.92],
    ['gateway', 0.86],
    ['dimension', 0.82],
  ],
  globe: [
    ['globe', 1.0],
    ['earth', 0.86],
    ['planet', 0.82],
    ['orbital', 0.78],
  ],
  chatbot: [
    ['chatbot', 1.0],
    ['assistant', 0.88],
    ['ai', 0.74],
    ['interactive', 0.72],
  ],
  daynight: [
    ['daynight', 1.0],
    ['light-dark', 0.96],
    ['toggle', 0.74],
  ],
  react: [
    ['react', 1.0],
    ['vite', 0.76],
    ['frontend', 0.74],
    ['nextjs', 0.70],
  ],
  designer: [
    ['designer', 1.0],
    ['creative', 0.84],
    ['artist', 0.80],
    ['ui', 0.78],
    ['ux', 0.78],
    ['studio', 0.72],
  ],
  motion: [
    ['kinetic-motion', 0.92],
    ['kinetic', 0.90],
    ['gsap', 0.86],
    ['animation', 0.82],
    ['animator', 0.82],
    ['parallax', 0.76],
  ],
  animated: [
    ['kinetic-motion', 0.90],
    ['gsap', 0.84],
    ['canvas-interactive', 0.80],
    ['3d-webgl', 0.74],
  ],
  interactive: [
    ['canvas-interactive', 0.88],
    ['3d-webgl', 0.84],
    ['kinetic-motion', 0.78],
    ['audio-interactive', 0.76],
  ],
  organic: [
    ['organic-craft', 0.94],
    ['botanical', 0.86],
    ['biophilic', 0.86],
    ['artisan', 0.78],
    ['natural', 0.76],
    ['ceramic', 0.72],
  ],
  comic: [
    ['comic-zine', 0.95],
    ['manga', 0.88],
    ['graffiti', 0.76],
    ['illustrator', 0.70],
    ['zine', 0.82],
  ],
  graffiti: [
    ['comic-zine', 0.90],
    ['graffiti', 1.0],
    ['mural', 0.86],
    ['street', 0.76],
  ],
  saas: [
    ['corporate-saas', 0.92],
    ['startup', 0.86],
    ['platform', 0.80],
    ['dashboard', 0.80],
    ['fintech', 0.78],
    ['enterprise', 0.76],
  ],
  corporate: [
    ['corporate-saas', 0.94],
    ['enterprise', 0.90],
    ['business', 0.86],
    ['executive', 0.84],
    ['consultant', 0.78],
    ['advisor', 0.76],
  ],

  // Domains & Professions
  healthcare: [
    ['medical', 0.96],
    ['doctor', 0.94],
    ['clinic', 0.94],
    ['hospital', 0.92],
    ['dentist', 0.90],
    ['dental', 0.88],
    ['surgeon', 0.92],
    ['surgical', 0.92],
    ['physician', 0.94],
    ['orthodontist', 0.88],
    ['biomedical', 0.86],
    ['therapist', 0.76],
    ['wellness', 0.64],
    ['nutritionist', 0.72],
    ['ayurveda', 0.66],
    ['clinical', 0.92],
    ['patient', 0.82],
  ],
  medical: [
    ['medical', 1.0],
    ['doctor', 0.94],
    ['clinic', 0.92],
    ['dentist', 0.90],
    ['surgeon', 0.92],
    ['surgical', 0.92],
    ['clinical', 0.92],
    ['biomedical', 0.88],
    ['healthcare', 0.94],
  ],
  doctor: [
    ['doctor', 1.0],
    ['medical', 0.92],
    ['surgeon', 0.90],
    ['physician', 0.94],
    ['clinic', 0.86],
    ['dentist', 0.80],
  ],
  clinic: [
    ['clinic', 1.0],
    ['medical', 0.92],
    ['doctor', 0.88],
    ['dentist', 0.90],
    ['clinical', 0.90],
  ],
  wellness: [
    ['wellness-sports', 0.94],
    ['wellness', 1.0],
    ['yoga', 0.86],
    ['fitness', 0.82],
    ['nutritionist', 0.86],
    ['therapist', 0.82],
    ['ayurveda', 0.80],
    ['spa', 0.76],
  ],
  gaming: [
    ['gaming', 1.0],
    ['game', 0.94],
    ['gamedev', 0.94],
    ['gamer', 0.94],
    ['esports', 0.92],
    ['streamer', 0.88],
    ['arcade', 0.86],
    ['vr', 0.76],
    ['unity', 0.80],
    ['godot', 0.80],
    ['unreal', 0.80],
    ['biome', 0.76],
    ['boardgame', 0.82],
  ],
  gamedev: [
    ['gaming', 0.94],
    ['game', 0.94],
    ['arcade', 0.80],
    ['unity', 0.82],
    ['godot', 0.82],
    ['vr', 0.78],
  ],
  game: [
    ['gaming', 0.94],
    ['game', 1.0],
    ['arcade', 0.84],
    ['esports', 0.84],
    ['streamer', 0.78],
  ],
  developer: [
    ['developer', 1.0],
    ['engineer', 0.84],
    ['technical', 0.78],
    ['programmer', 0.92],
    ['frontend', 0.88],
    ['backend', 0.88],
    ['fullstack', 0.88],
    ['software', 0.88],
    ['coder', 0.90],
  ],
  programmer: [
    ['developer', 0.94],
    ['engineer', 0.86],
    ['software', 0.90],
    ['technical', 0.80],
  ],
  coder: [
    ['developer', 0.94],
    ['engineer', 0.84],
    ['software', 0.88],
    ['terminal-cli', 0.70],
  ],
  ai: [
    ['ai', 1.0],
    ['ml', 0.90],
    ['neural', 0.86],
    ['datascience', 0.80],
    ['robotics', 0.76],
  ],
  ml: [
    ['ml', 1.0],
    ['ai', 0.90],
    ['neural', 0.84],
    ['datascience', 0.84],
  ],
  crypto: [
    ['crypto', 1.0],
    ['cryptocurrency', 0.96],
    ['blockchain', 0.90],
    ['web3', 0.90],
    ['fintech', 0.76],
  ],
  web3: [
    ['crypto', 0.90],
    ['blockchain', 0.94],
    ['fintech', 0.74],
  ],
  shop: [
    ['retail', 0.92],
    ['store', 0.94],
    ['boutique', 0.88],
    ['ecommerce', 0.92],
    ['bakery', 0.74],
    ['florist', 0.74],
    ['bookstore', 0.78],
  ],
  ecommerce: [
    ['retail', 0.94],
    ['store', 0.92],
    ['shop', 0.92],
    ['boutique', 0.88],
  ],
  food: [
    ['bakery', 0.88],
    ['coffee', 0.84],
    ['chef', 0.90],
    ['culinary', 0.90],
    ['restaurant', 0.90],
    ['roaster', 0.84],
    ['patisserie', 0.88],
    ['sommelier', 0.78],
  ],
  cafe: [
    ['coffee', 0.92],
    ['roaster', 0.88],
    ['bakery', 0.84],
    ['restaurant', 0.78],
  ],
  photo: [
    ['photo-film', 0.94],
    ['photographer', 0.96],
    ['photography', 0.96],
    ['darkroom', 0.86],
    ['camera', 0.86],
    ['lens', 0.82],
  ],
  photography: [
    ['photo-film', 0.94],
    ['photographer', 0.96],
    ['darkroom', 0.88],
    ['analog', 0.74],
  ],
  film: [
    ['photo-film', 0.92],
    ['filmmaker', 0.96],
    ['cinematographer', 0.94],
    ['cinema', 0.92],
    ['director', 0.84],
    ['16mm', 0.88],
    ['35mm', 0.88],
    ['colorist', 0.82],
  ],
  music: [
    ['music', 1.0],
    ['audio-interactive', 0.88],
    ['musician', 0.96],
    ['composer', 0.92],
    ['producer', 0.84],
    ['dj', 0.86],
    ['vinyl', 0.84],
    ['synth', 0.84],
    ['band', 0.86],
    ['guitar', 0.82],
    ['chiptune', 0.82],
  ],
  audio: [
    ['audio-interactive', 0.94],
    ['sound', 0.92],
    ['music', 0.84],
    ['podcast', 0.86],
    ['synth', 0.84],
    ['foley', 0.84],
  ],
  architect: [
    ['architect', 1.0],
    ['architecture', 0.96],
    ['interior', 0.82],
    ['spatial', 0.78],
    ['structural', 0.72],
  ],
  finance: [
    ['fintech', 0.90],
    ['financial', 0.96],
    ['business', 0.82],
    ['venture', 0.84],
    ['trader', 0.86],
    ['crypto', 0.76],
    ['bloomberg', 0.82],
  ],
  lawyer: [
    ['law-public', 0.94],
    ['legal', 0.94],
    ['attorney', 0.96],
    ['law', 0.94],
  ],
  teacher: [
    ['educator', 0.96],
    ['professor', 0.90],
    ['school', 0.88],
    ['tutor', 0.88],
    ['academic', 0.84],
    ['coach', 0.74],
  ],
  fitness: [
    ['wellness-sports', 0.94],
    ['fitness', 1.0],
    ['trainer', 0.92],
    ['gym', 0.90],
    ['yoga', 0.82],
    ['coach', 0.84],
    ['athlete', 0.88],
  ],
  uiux: [
    ['product', 0.84],
    ['interaction', 0.88],
    ['ux', 0.96],
    ['ui', 0.96],
    ['designer', 0.82],
  ],

  // Color & tone synonyms (mapped onto exact code-verified HSL palette tokens)
  dark: [['dark', 1.0], ['obsidian', 0.90], ['black', 0.88], ['midnight', 0.84], ['charcoal', 0.84]],
  black: [['black', 1.0], ['obsidian', 0.92], ['dark', 0.82]],
  noir: [['dark', 0.92], ['black', 0.90], ['monochrome', 0.82], ['obsidian', 0.84]],
  light: [['light', 1.0], ['white', 0.90], ['ivory', 0.88], ['cream', 0.86], ['paper', 0.84]],
  white: [['white', 1.0], ['ivory', 0.90], ['light', 0.82], ['paper', 0.80]],
  bright: [['light', 0.90], ['white', 0.84], ['pastel', 0.76], ['neon', 0.72]],
  cream: [['cream', 1.0], ['beige', 0.92], ['ivory', 0.90], ['paper', 0.86], ['sand', 0.82]],
  beige: [['beige', 1.0], ['cream', 0.92], ['sand', 0.88], ['warm', 0.72]],
  monochrome: [['monochrome', 1.0], ['mono', 0.92], ['minimalist', 0.68]],
  gold: [['gold', 1.0], ['amber', 0.90], ['brass', 0.90], ['yellow', 0.74], ['bronze', 0.76]],
  golden: [['gold', 0.96], ['amber', 0.88], ['brass', 0.86]],
  red: [['red', 1.0], ['crimson', 0.92], ['burgundy', 0.82], ['coral', 0.74]],
  crimson: [['crimson', 1.0], ['red', 0.90], ['burgundy', 0.82]],
  pink: [['pink', 1.0], ['rose', 0.92], ['magenta', 0.88], ['blush', 0.88]],
  magenta: [['magenta', 1.0], ['pink', 0.88], ['violet', 0.74]],
  purple: [['purple', 1.0], ['violet', 0.94], ['indigo', 0.84], ['lavender', 0.84]],
  violet: [['violet', 1.0], ['purple', 0.94], ['indigo', 0.80]],
  blue: [['blue', 1.0], ['cobalt', 0.92], ['navy', 0.90], ['sky', 0.88], ['cyan', 0.74]],
  navy: [['navy', 1.0], ['midnight', 0.88], ['cobalt', 0.82], ['blue', 0.78]],
  cyan: [['cyan', 1.0], ['aqua', 0.94], ['teal', 0.90], ['sky', 0.78]],
  teal: [['teal', 1.0], ['cyan', 0.90], ['aqua', 0.86]],
  green: [['green', 1.0], ['emerald', 0.92], ['sage', 0.88], ['mint', 0.88], ['lime', 0.86], ['forest', 0.86], ['olive', 0.84]],
  emerald: [['emerald', 1.0], ['green', 0.90], ['forest', 0.80]],
  orange: [['orange', 1.0], ['terracotta', 0.88], ['coral', 0.86], ['amber', 0.82], ['copper', 0.82]],
  brown: [['brown', 1.0], ['terracotta', 0.86], ['copper', 0.84], ['bronze', 0.82]],
  yellow: [['yellow', 1.0], ['amber', 0.88], ['gold', 0.84], ['lime', 0.72]],
  neon: [['neon', 1.0], ['cyberpunk', 0.74], ['y2k-vaporwave', 0.66]],
  pastel: [['pastel', 1.0], ['blush', 0.82], ['lavender', 0.82], ['mint', 0.80]],
  warm: [['warm', 1.0], ['cream', 0.78], ['amber', 0.76], ['terracotta', 0.78]],
  cool: [['cool', 1.0], ['cyan', 0.76], ['blue', 0.74], ['navy', 0.74]],
};

// Lightweight morphological stemmer (clean, predictable, zero external deps)
function stemToken(word: string): string {
  const w = word.toLowerCase();
  if (w.length <= 3) return w;
  if (w.endsWith('ies') && w.length > 4) return w.slice(0, -3) + 'y';
  if (w.endsWith('ing') && w.length > 5) {
    const base = w.slice(0, -3);
    // Keep "gaming" -> "gam", "coding" -> "cod" normalized cleanly
    return base.endsWith('e') ? base : base;
  }
  if (w.endsWith('ers') && w.length > 5) return w.slice(0, -1);
  if (w.endsWith('ists') && w.length > 5) return w.slice(0, -1);
  if (w.endsWith('es') && w.length > 4 && /(sh|ch|x|z|s)es$/.test(w)) return w.slice(0, -2);
  if (w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us') && !w.endsWith('is') && w.length > 3) {
    return w.slice(0, -1);
  }
  return w;
}

function tokenizeField(raw: string | string[] | undefined): string[] {
  if (!raw) return [];
  const text = Array.isArray(raw) ? raw.join(' ') : raw;
  if (!text) return [];
  const out: string[] = [];
  const pieces = text
    .toLowerCase()
    .replace(/[^a-z0-9+#-]+/g, ' ')
    .split(/\s+/);
  for (const p of pieces) {
    const clean = p.replace(/^-+|-+$/g, '');
    if (!clean) continue;
    out.push(clean);
    if (clean.includes('-')) {
      for (const part of clean.split('-')) {
        if (part.length >= 2) out.push(part);
      }
      out.push(clean.replace(/-/g, ''));
    }
  }
  return out;
}

/**
 * Optimal String Alignment (Damerau-Levenshtein) distance with early-abort cap.
 * Handles transpositions (gmaing -> gaming), omissions (helthcare -> healthcare),
 * insertions (y2kk -> y2k), and substitutions (medikal -> medical).
 */
export function damerauLevenshtein(a: string, b: string, maxDist = 2): number {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > maxDist) return maxDist + 1;
  if (a === b) return 0;

  const d: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) d[i][0] = i;
  for (let j = 0; j <= n; j++) d[0][j] = j;

  for (let i = 1; i <= m; i++) {
    let rowMin = maxDist + 1;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        v = Math.min(v, d[i - 2][j - 2] + 1);
      }
      d[i][j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > maxDist) return maxDist + 1;
  }
  return d[m][n];
}

interface IndexedDoc<T extends SearchableTemplate> {
  item: T;
  // Map of token -> best field weight (0..1)
  tokenWeights: Map<string, number>;
  // Map of stem -> best field weight (0..1)
  stemWeights: Map<string, number>;
  // Direct style + color sets for crisp match reasons
  styleSet: Set<string>;
  colorSet: Set<string>;
  fullSearchText: string;
}

export interface SearchIndex<T extends SearchableTemplate = SearchableTemplate> {
  docs: IndexedDoc<T>[];
  vocab: Set<string>;
  vocabList: string[];
  conceptKeys: string[];
  docFreq: Map<string, number>;
  skeletonMap: Map<string, string>;
  fallbackPool: T[];
}

function consonantSkeleton(word: string): string {
  if (!word || word.length < 3) return '';
  const head = word[0];
  const rest = word.slice(1).replace(/[aeiouy]/g, '');
  // Collapse adjacent duplicate consonants (e.g. "mm" -> "m") for resilient skeleton lookup
  const collapsed = (head + rest).replace(/(.)\1+/g, '$1');
  return collapsed.length >= 3 ? collapsed : '';
}

function bigramDiceSimilarity(a: string, b: string): number {
  if (a === b) return 1;
  if (a.length < 2 || b.length < 2) return 0;
  const aBigrams = new Map<string, number>();
  for (let i = 0; i < a.length - 1; i++) {
    const bg = a.slice(i, i + 2);
    aBigrams.set(bg, (aBigrams.get(bg) || 0) + 1);
  }
  let intersection = 0;
  for (let i = 0; i < b.length - 1; i++) {
    const bg = b.slice(i, i + 2);
    const count = aBigrams.get(bg) || 0;
    if (count > 0) {
      intersection += 1;
      aBigrams.set(bg, count - 1);
    }
  }
  return (2 * intersection) / (a.length - 1 + (b.length - 1));
}

export function createSearchIndex<T extends SearchableTemplate>(templates: T[]): SearchIndex<T> {
  const vocab = new Set<string>(Object.keys(SEMANTIC_EXPANSIONS));
  const docFreq = new Map<string, number>();
  for (const list of Object.values(SEMANTIC_EXPANSIONS)) {
    for (const [term] of list) vocab.add(term);
  }

  const docs: IndexedDoc<T>[] = templates.map((item) => {
    const tokenWeights = new Map<string, number>();
    const stemWeights = new Map<string, number>();
    const seenInDoc = new Set<string>();

    const addField = (raw: string | string[] | undefined, weight: number) => {
      for (const tok of tokenizeField(raw)) {
        const prev = tokenWeights.get(tok) || 0;
        if (weight > prev) tokenWeights.set(tok, weight);
        const st = stemToken(tok);
        const prevSt = stemWeights.get(st) || 0;
        if (weight * 0.94 > prevSt) stemWeights.set(st, weight * 0.94);
        if (tok.length >= 2) {
          vocab.add(tok);
          if (!seenInDoc.has(tok)) {
            seenInDoc.add(tok);
            docFreq.set(tok, (docFreq.get(tok) || 0) + 1);
          }
        }
      }
    };

    // High-signal identity, code-verified styles, and perceptual HSL colors
    addField(item.name, 1.04);
    addField(item.role || item.profession, 1.04);
    addField(item.roleSlug, 1.0);
    addField(item.category, 0.98);
    addField(item.subCategory, 0.90);
    addField(item.subCategoryLabel, 0.92);
    addField(item.styles, 1.0);
    addField(item.colors, 1.0);
    if (item.tone) addField(item.tone, 1.0);

    // Secondary structured metadata
    addField(item.theme, 0.88);
    addField(item.aliases, 0.88);
    addField(item.stack, 0.86);
    addField(item.libraries, 0.80);
    addField(item.tags, 0.74);

    // Content copy & extracted headings (never outrank true role/style/color matches)
    addField(item.headline, 0.60);
    addField(item.description, 0.55);
    addField(item.keywords, 0.54);

    const styleSet = new Set((item.styles || []).map((s) => s.toLowerCase()));
    const colorSet = new Set((item.colors || []).map((c) => c.toLowerCase()));
    if (item.tone) colorSet.add(item.tone.toLowerCase());

    const fullSearchText = [
      item.name,
      item.role,
      item.category,
      item.theme,
      item.headline,
      (item.styles || []).join(' '),
      (item.colors || []).join(' '),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return { item, tokenWeights, stemWeights, styleSet, colorSet, fullSearchText };
  });

  // Sort vocabList so higher-frequency corpus words and shorter canonical terms win prefix ties
  const vocabList = Array.from(vocab)
    .filter((w) => w.length >= 2)
    .sort((a, b) => {
      const aConcept = SEMANTIC_EXPANSIONS[a] ? 1 : 0;
      const bConcept = SEMANTIC_EXPANSIONS[b] ? 1 : 0;
      if (aConcept !== bConcept) return bConcept - aConcept;
      const dfDiff = (docFreq.get(b) || 0) - (docFreq.get(a) || 0);
      if (dfDiff !== 0) return dfDiff;
      return a.length - b.length || a.localeCompare(b);
    });

  const conceptKeys = Object.keys(SEMANTIC_EXPANSIONS).sort(
    (a, b) => (docFreq.get(b) || 0) - (docFreq.get(a) || 0) || a.length - b.length || a.localeCompare(b)
  );

  // Build vowel-drop consonant skeleton lookup over concept keys and frequent corpus words
  const skeletonMap = new Map<string, string>();
  for (const key of conceptKeys) {
    const sk = consonantSkeleton(key);
    if (sk && !skeletonMap.has(sk)) skeletonMap.set(sk, key);
  }
  for (const word of vocabList) {
    if ((docFreq.get(word) || 0) < 3) continue;
    const sk = consonantSkeleton(word);
    if (sk && !skeletonMap.has(sk)) skeletonMap.set(sk, word);
  }

  // Precompute an industry-diverse flagship fallback pool so search UI never hits 0 cards
  const sortedForFallback = [...templates].sort((a, b) => {
    const aFlag = (a.tags || []).includes('flagship') ? 0 : 1;
    const bFlag = (b.tags || []).includes('flagship') ? 0 : 1;
    if (aFlag !== bFlag) return aFlag - bFlag;
    const aNew = (a.tags || []).includes('new-wave') ? 0 : 1;
    const bNew = (b.tags || []).includes('new-wave') ? 0 : 1;
    if (aNew !== bNew) return aNew - bNew;
    return (a.name || '').localeCompare(b.name || '');
  });
  const fallbackPool: T[] = [];
  const usedCats = new Set<string>();
  for (const tpl of sortedForFallback) {
    if (fallbackPool.length >= 18) break;
    if (!usedCats.has(tpl.category)) {
      usedCats.add(tpl.category);
      fallbackPool.push(tpl);
    }
  }
  for (const tpl of sortedForFallback) {
    if (fallbackPool.length >= 18) break;
    if (!fallbackPool.includes(tpl)) fallbackPool.push(tpl);
  }

  return { docs, vocab, vocabList, conceptKeys, docFreq, skeletonMap, fallbackPool };
}

function splitMashedCompound(token: string, index: SearchIndex): string[] | null {
  if (token.length < 5 || index.vocab.has(token) || SEMANTIC_EXPANSIONS[token]) return null;
  for (let split = 2; split <= token.length - 2; split++) {
    const left = token.slice(0, split);
    const right = token.slice(split);
    const leftStrong =
      Boolean(SEMANTIC_EXPANSIONS[left]) ||
      (left.length >= 3 && (index.docFreq.get(left) || 0) >= 4);
    const rightStrong =
      Boolean(SEMANTIC_EXPANSIONS[right]) ||
      (right.length >= 3 && (index.docFreq.get(right) || 0) >= 4);
    if (leftStrong && rightStrong) {
      return [left, right];
    }
  }
  return null;
}

const LONG_FILLER_WORDS = Array.from(FILLER_WORDS).filter((w) => w.length >= 5);

function isFillerOrTypoFiller(token: string, index?: SearchIndex): boolean {
  if (FILLER_WORDS.has(token)) return true;
  if (token.length < 5) return false;
  if (index && (index.vocab.has(token) || Boolean(SEMANTIC_EXPANSIONS[token]))) {
    return false;
  }
  for (const fw of LONG_FILLER_WORDS) {
    if (Math.abs(fw.length - token.length) > 1) continue;
    if (fw[0] !== token[0]) continue;
    if (damerauLevenshtein(token, fw, 1) <= 1) return true;
  }
  return false;
}

function normalizeQueryToTokens(rawQuery: string, index?: SearchIndex): string[] {
  let q = rawQuery.toLowerCase().trim();
  if (!q) return [];
  for (const [rx, repl] of COMPOUND_PATTERNS) {
    q = q.replace(rx, ` ${repl} `);
  }
  const allClean = q
    .replace(/[^a-z0-9+#-]+/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^-+|-+$/g, ''))
    .filter((t) => t.length >= 1);

  if (allClean.length === 0) return [];

  // Keep 2+ char tokens normally; preserve 1-char token if user typed a single character (e.g. "y", "3")
  const multiChar = allClean.filter((t) => t.length >= 2);
  const rawTokens = multiChar.length > 0 ? multiChar : allClean;

  // Split hyphenated slug queries (e.g. "maru-press-velocity-svelte") unless the whole token is known
  const deHyphenated: string[] = [];
  for (const tok of rawTokens) {
    if (tok.includes('-') && !(index && index.vocab.has(tok)) && !SEMANTIC_EXPANSIONS[tok]) {
      const parts = tok.split('-').filter((p) => p.length >= 2);
      if (parts.length >= 2) {
        deHyphenated.push(...parts);
        continue;
      }
    }
    deHyphenated.push(tok);
  }

  const substantive = deHyphenated.filter((t) => !isFillerOrTypoFiller(t, index));
  const baseTokens = substantive.length > 0 ? substantive : deHyphenated;

  // Split mashed compound words like "darkgold" -> ["dark", "gold"] or "y2kgaming" -> ["y2k", "gaming"]
  const expanded: string[] = [];
  for (const tok of baseTokens) {
    const split = index ? splitMashedCompound(tok, index) : null;
    if (split) {
      expanded.push(...split);
    } else {
      expanded.push(tok);
    }
  }
  return Array.from(new Set(expanded));
}

function resolveTypo(
  token: string,
  index: SearchIndex
): { canonical: string; correctedFrom?: string; penalty: number } {
  // 0. Single-character starter query (e.g. "y" -> "y2k", "3" -> "3d")
  if (token.length === 1) {
    const mapped = SINGLE_CHAR_CONCEPTS[token];
    if (mapped) {
      return { canonical: mapped, correctedFrom: token, penalty: 0.90 };
    }
    const prefixConcept = index.conceptKeys.find((k) => k.startsWith(token));
    if (prefixConcept) {
      return { canonical: prefixConcept, correctedFrom: token, penalty: 0.88 };
    }
    return { canonical: token, penalty: 1.0 };
  }

  // 1. Exact vocabulary or semantic concept key hit (includes 2-char domain terms: ai, 3d, ui, ux, vr)
  if (index.vocab.has(token) || SEMANTIC_EXPANSIONS[token]) {
    return { canonical: token, penalty: 1.0 };
  }

  // 2. Stem exact hit (e.g. "doctors" -> "doctor", "architects" -> "architect")
  const st = stemToken(token);
  if (st !== token && (index.vocab.has(st) || SEMANTIC_EXPANSIONS[st])) {
    return { canonical: st, penalty: 0.98 };
  }

  // 3. Tier-2 Instant Prefix Expansion for 2+ character partial words (e.g. "y2" -> "y2k", "bru" -> "brutalist")
  if (token.length >= 2) {
    const prefixConcept = index.conceptKeys.find((k) => k.startsWith(token));
    if (prefixConcept) {
      return {
        canonical: prefixConcept,
        correctedFrom: token.length <= 3 ? token : undefined,
        penalty: token.length === 2 ? 0.93 : 0.95,
      };
    }
    const minDf = token.length === 2 ? 4 : token.length === 3 ? 2 : 1;
    const prefixVocab = index.vocabList.find(
      (v) => v.startsWith(token) && (index.docFreq.get(v) || 0) >= minDf
    );
    if (prefixVocab) {
      return {
        canonical: prefixVocab,
        correctedFrom: token.length <= 3 ? token : undefined,
        penalty: token.length === 2 ? 0.91 : 0.94,
      };
    }
  }

  // 4. Tier-3a Consonant Skeleton lookup for vowel-dropped words ("brtlst" -> "brutalist", "gld" -> "gold", "drk" -> "dark")
  if (token.length >= 3) {
    const sk = consonantSkeleton(token);
    if (sk) {
      const skHit = index.skeletonMap.get(sk);
      if (skHit && skHit !== token) {
        return { canonical: skHit, correctedFrom: token, penalty: 0.90 };
      }
    }
  }

  // 5. Tier-3b Damerau-Levenshtein typo correction (supports 3+ char tokens cleanly)
  if (token.length >= 3) {
    const maxDist = token.length >= 9 ? 3 : token.length >= 6 ? 2 : 1;
    let bestWord = '';
    let bestDist = maxDist + 1;
    let bestIsConcept = false;
    let bestDf = -1;

    const candidatePool = token.length === 3 ? index.conceptKeys : index.vocabList;

    for (const cand of candidatePool) {
      if (Math.abs(cand.length - token.length) > maxDist) continue;
      // First-character guard for short 3-5 char words unless transposition of first 2 characters
      if (
        token.length <= 5 &&
        cand[0] !== token[0] &&
        !(cand[0] === token[1] && cand[1] === token[0])
      ) {
        continue;
      }
      const dist = damerauLevenshtein(token, cand, maxDist);
      if (dist > maxDist) continue;
      const isConcept = Boolean(SEMANTIC_EXPANSIONS[cand]);
      const df = index.docFreq.get(cand) || 0;
      if (
        dist < bestDist ||
        (dist === bestDist && isConcept && !bestIsConcept) ||
        (dist === bestDist && isConcept === bestIsConcept && df > bestDf)
      ) {
        bestDist = dist;
        bestWord = cand;
        bestIsConcept = isConcept;
        bestDf = df;
      }
    }

    if (bestWord) {
      return {
        canonical: bestWord,
        correctedFrom: token,
        penalty: bestDist === 1 ? 0.92 : bestDist === 2 ? 0.84 : 0.78,
      };
    }
  }

  // 6. Tier-4 Substring & Character Bigram Dice similarity against high-signal concepts ("vapor" -> "vaporwave")
  if (token.length >= 4) {
    const subConcept = index.conceptKeys.find((k) => k.length >= token.length + 1 && k.includes(token));
    if (subConcept) {
      return { canonical: subConcept, correctedFrom: token, penalty: 0.86 };
    }

    let bestDice = 0;
    let bestDiceConcept = '';
    for (const cand of index.conceptKeys) {
      if (cand[0] !== token[0] && token.length < 6) continue;
      const dice = bigramDiceSimilarity(token, cand);
      if (dice >= 0.64 && dice > bestDice) {
        bestDice = dice;
        bestDiceConcept = cand;
      }
    }
    if (bestDiceConcept) {
      return { canonical: bestDiceConcept, correctedFrom: token, penalty: 0.82 };
    }
  }

  return { canonical: token, penalty: 1.0 };
}

function buildWeightedExpansions(canonical: string): Array<[string, number]> {
  const map = new Map<string, number>();
  map.set(canonical, 1.0);
  const st = stemToken(canonical);
  if (st !== canonical) map.set(st, Math.max(map.get(st) || 0, 0.96));

  const direct = SEMANTIC_EXPANSIONS[canonical] || SEMANTIC_EXPANSIONS[st];
  if (direct) {
    for (const [syn, w] of direct) {
      if (w > (map.get(syn) || 0)) map.set(syn, w);
    }
  }
  return Array.from(map.entries());
}

function scoreDocForConcept<T extends SearchableTemplate>(
  doc: IndexedDoc<T>,
  canonical: string,
  expansions: Array<[string, number]>,
  typoPenalty: number
): { score: number; matchedLabel: string; isDirect: boolean } {
  let bestScore = 0;
  let bestLabel = '';
  let isDirect = false;

  for (const [term, semWeight] of expansions) {
    const exactFieldW = doc.tokenWeights.get(term) || 0;
    if (exactFieldW > 0) {
      const candidate = exactFieldW * semWeight * typoPenalty;
      if (candidate > bestScore) {
        bestScore = candidate;
        bestLabel = term;
        isDirect = term === canonical || term === stemToken(canonical);
      }
      continue;
    }

    const st = stemToken(term);
    const stemFieldW = doc.stemWeights.get(st) || 0;
    if (stemFieldW > 0) {
      const candidate = stemFieldW * semWeight * typoPenalty;
      if (candidate > bestScore) {
        bestScore = candidate;
        bestLabel = term;
        isDirect = term === canonical || st === stemToken(canonical);
      }
      continue;
    }

    // Prefix match inside high-signal tokens (for >= 2 char user typing like "y2", "photog", or "archit")
    if (term === canonical && term.length >= 2) {
      for (const [docTok, fw] of doc.tokenWeights.entries()) {
        if (docTok.length > term.length && docTok.startsWith(term)) {
          const prefixWeight = term.length === 2 ? 0.84 : 0.88;
          const candidate = fw * prefixWeight * typoPenalty;
          if (candidate > bestScore) {
            bestScore = candidate;
            bestLabel = docTok;
            isDirect = true;
          }
        }
      }
    }
  }

  return { score: bestScore, matchedLabel: bestLabel, isDirect };
}

// Harsh per-concept relevance gate: weak accidental overlap is strictly rejected
const CONCEPT_MIN_SCORE = 0.50;

function buildFallbackMatches<T extends SearchableTemplate>(
  index: SearchIndex<T>,
  rawQuery: string
): { fallbackMatches: SearchMatch<T>[]; suggestedQueries: string[] } {
  const clean = rawQuery.toLowerCase().replace(/[^a-z0-9]/g, '');
  const suggestions: string[] = [];

  if (clean.length > 0) {
    const firstChar = clean[0];
    const mapped = SINGLE_CHAR_CONCEPTS[firstChar];
    if (mapped && !suggestions.includes(mapped)) suggestions.push(mapped);
    for (const ck of index.conceptKeys) {
      if (suggestions.length >= 4) break;
      if (ck[0] === firstChar && !suggestions.includes(ck)) {
        suggestions.push(ck);
      }
    }
  }
  for (const dq of DEFAULT_SUGGESTED_QUERIES) {
    if (suggestions.length >= 6) break;
    if (!suggestions.includes(dq)) suggestions.push(dq);
  }

  const fallbackMatches: SearchMatch<T>[] = index.fallbackPool.map((item, idx) => ({
    item,
    score: Number((0.49 - idx * 0.01).toFixed(4)),
    exactAll: false,
    matchedConcepts: [],
    missingConcepts: [],
    reasons: [item.category, ...(item.styles || []).slice(0, 2)].filter(Boolean),
  }));

  return { fallbackMatches, suggestedQueries: suggestions };
}

export function runSmartSearch<T extends SearchableTemplate>(
  index: SearchIndex<T>,
  rawQuery: string
): SmartSearchResult<T> {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return {
      rawQuery: '',
      mode: 'idle',
      terms: [],
      corrections: [],
      strictMatches: [],
      partialMatches: [],
      fallbackMatches: [],
      suggestedQueries: DEFAULT_SUGGESTED_QUERIES,
    };
  }

  const normalizedTokens = normalizeQueryToTokens(trimmed, index);
  if (normalizedTokens.length === 0) {
    const fb = buildFallbackMatches(index, trimmed);
    return {
      rawQuery: trimmed,
      mode: 'empty',
      terms: [],
      corrections: [],
      strictMatches: [],
      partialMatches: [],
      fallbackMatches: fb.fallbackMatches,
      suggestedQueries: fb.suggestedQueries,
    };
  }

  // Deduplicate after typo resolution
  const resolvedMap = new Map<
    string,
    { raw: string; canonical: string; correctedFrom?: string; penalty: number; expansions: Array<[string, number]> }
  >();
  const corrections: Array<{ from: string; to: string }> = [];

  for (const tok of normalizedTokens) {
    const res = resolveTypo(tok, index);
    if (res.correctedFrom) {
      corrections.push({ from: res.correctedFrom, to: res.canonical });
    }
    if (!resolvedMap.has(res.canonical)) {
      resolvedMap.set(res.canonical, {
        raw: tok,
        canonical: res.canonical,
        correctedFrom: res.correctedFrom,
        penalty: res.penalty,
        expansions: buildWeightedExpansions(res.canonical),
      });
    }
  }

  const concepts = Array.from(resolvedMap.values());
  const conceptMatchCounts = new Array<number>(concepts.length).fill(0);
  const conceptDirectCounts = new Array<number>(concepts.length).fill(0);

  const strictPool: SearchMatch<T>[] = [];
  const partialPool: SearchMatch<T>[] = [];
  const lowerPhrase = trimmed.toLowerCase();

  for (const doc of index.docs) {
    if (doc.item.id && doc.item.id.toLowerCase() === lowerPhrase) {
      strictPool.push({
        item: doc.item,
        score: 1000,
        exactAll: true,
        matchedConcepts: concepts.map((c) => c.canonical),
        missingConcepts: [],
        reasons: ['exact id'],
      });
      continue;
    }
    const matchedConcepts: string[] = [];
    const missingConcepts: string[] = [];
    const reasons: string[] = [];
    let scoreProduct = 1;
    let scoreSum = 0;
    let directHits = 0;

    for (let i = 0; i < concepts.length; i++) {
      const c = concepts[i];
      const hit = scoreDocForConcept(doc, c.canonical, c.expansions, c.penalty);
      if (hit.score >= CONCEPT_MIN_SCORE) {
        conceptMatchCounts[i] += 1;
        if (hit.isDirect) {
          conceptDirectCounts[i] += 1;
          directHits += 1;
        }
        matchedConcepts.push(c.canonical);
        if (hit.matchedLabel && !reasons.includes(hit.matchedLabel)) {
          reasons.push(hit.matchedLabel);
        }
        scoreProduct *= hit.score;
        scoreSum += hit.score;
      } else {
        missingConcepts.push(c.canonical);
      }
    }

    if (matchedConcepts.length === 0) continue;

    // Exact phrase bonus if full query appears verbatim in title/role/theme
    const phraseBonus = lowerPhrase.length >= 4 && doc.fullSearchText.includes(lowerPhrase) ? 0.12 : 0;
    const directBonus = (directHits / concepts.length) * 0.08;

    if (matchedConcepts.length === concepts.length) {
      // Geometric mean harshly penalizes unbalanced weak matches
      const geoMean = Math.pow(scoreProduct, 1 / concepts.length);
      const finalScore = Math.min(1.2, geoMean + phraseBonus + directBonus);
      strictPool.push({
        item: doc.item,
        score: Number(finalScore.toFixed(4)),
        exactAll: true,
        matchedConcepts,
        missingConcepts: [],
        reasons,
      });
    } else if (concepts.length >= 2) {
      const coverage = matchedConcepts.length / concepts.length;
      const avgMatched = scoreSum / matchedConcepts.length;
      const partialScore = coverage * avgMatched + directBonus * 0.5;
      partialPool.push({
        item: doc.item,
        score: Number(partialScore.toFixed(4)),
        exactAll: false,
        matchedConcepts,
        missingConcepts,
        reasons,
      });
    }
  }

  strictPool.sort(
    (a, b) =>
      b.score - a.score ||
      a.item.name.localeCompare(b.item.name)
  );
  partialPool.sort(
    (a, b) =>
      b.matchedConcepts.length - a.matchedConcepts.length ||
      b.score - a.score ||
      a.item.name.localeCompare(b.item.name)
  );

  // Harsh relative floor pruning: drop noisy tail matches far below the top match
  let prunedStrict = strictPool;
  if (strictPool.length > 0) {
    const topScore = strictPool[0].score;
    const relativeFloor = Math.max(CONCEPT_MIN_SCORE, topScore * (concepts.length >= 2 ? 0.55 : 0.60));
    prunedStrict = strictPool.filter((m) => m.score >= relativeFloor);
  }

  const terms: InterpretedTerm[] = concepts.map((c, i) => ({
    raw: c.raw,
    canonical: c.canonical,
    correctedFrom: c.correctedFrom,
    matchCount: conceptMatchCounts[i],
    directTagCount: conceptDirectCounts[i],
  }));

  if (prunedStrict.length > 0) {
    return {
      rawQuery: trimmed,
      mode: 'strict',
      terms,
      corrections,
      strictMatches: prunedStrict,
      partialMatches: [],
      fallbackMatches: [],
      suggestedQueries: DEFAULT_SUGGESTED_QUERIES,
    };
  }

  if (partialPool.length > 0) {
    // Balance partial matches round-robin across matched concepts so every valid concept is represented
    const byKey = new Map<string, SearchMatch<T>[]>();
    for (const m of partialPool) {
      const k = m.matchedConcepts.join('+');
      const arr = byKey.get(k) || [];
      arr.push(m);
      byKey.set(k, arr);
    }
    const groups = Array.from(byKey.values()).sort(
      (a, b) => b[0].matchedConcepts.length - a[0].matchedConcepts.length || b[0].score - a[0].score
    );
    const balanced: SearchMatch<T>[] = [];
    let round = 0;
    while (balanced.length < 12) {
      let added = false;
      for (const g of groups) {
        if (round < g.length && balanced.length < 12) {
          balanced.push(g[round]);
          added = true;
        }
      }
      if (!added) break;
      round++;
    }
    return {
      rawQuery: trimmed,
      mode: 'no-exact-combo',
      terms,
      corrections,
      strictMatches: [],
      partialMatches: balanced,
      fallbackMatches: [],
      suggestedQueries: terms.map((t) => t.canonical),
    };
  }

  const fb = buildFallbackMatches(index, trimmed);
  return {
    rawQuery: trimmed,
    mode: 'empty',
    terms,
    corrections,
    strictMatches: [],
    partialMatches: [],
    fallbackMatches: fb.fallbackMatches,
    suggestedQueries: fb.suggestedQueries,
  };
}
