// Mina Park — Template #161 · 3D Tactile Desk Portfolio.
// Every string, project, metric and link below is original to this persona.

export const PERSON = {
  name: 'Mina Park',
  first: 'Mina',
  handle: '@minapark.dev',
  email: 'hello@minapark.example',
  role: 'Computer Science & Interactive Systems',
  year: '3rd year',
  badgeId: 'MP-26 · 161',
  availability: 'Open to Summer 2027 SWE / ML internships',
  hours: 'Replies within 48h · usually online 10:00–19:00 (UTC+9)',
  bio: 'I study computer science and interactive systems, and I like the whole climb: raw data, a model that holds up, and an interface people actually enjoy using. On the research side I take models apart to see why they work. I plan the projects as well as build them. And when I look up, I wonder what machine learning could do in orbit.',
  facts: [
    ['Study', '3rd-year CS & Interactive Systems'],
    ['Shipped', '6 solo & team projects'],
    ['Lab', 'Vision & Learning Lab, ML research assistant'],
    ['Looking for', 'Summer 2027 software / ML internship'],
  ],
  socials: [
    { label: 'GitHub', handle: 'minapark-dev', href: 'https://github.com/minapark-dev' },
    { label: 'LinkedIn', handle: 'in/minapark-dev', href: 'https://www.linkedin.com/in/minapark-dev' },
    { label: 'X', handle: '@minapark_dev', href: 'https://x.com/minapark_dev' },
    { label: 'Read.cv', handle: 'minapark', href: 'https://read.cv/minapark' },
  ],
};

export const CATEGORIES = ['All', 'ML', 'DevTools', 'Data'];

export const PROJECTS = [
  {
    id: 'echolens',
    name: 'EchoLens',
    category: 'ML',
    year: '2026',
    role: 'Solo build',
    accent: '#9ECAB8',
    tagline: 'A browser audio stem separator. Drop in a track and get vocals, drums, bass and keys back in seconds, without uploading anything.',
    stack: ['WebAudio', 'ONNX Runtime Web', 'Demucs-lite', 'React', 'Web Workers'],
    metrics: [
      { value: '4 stems', label: 'vocals, drums, bass, keys' },
      { value: '6.2×', label: 'faster than real time on a laptop CPU' },
      { value: '0 bytes', label: 'of audio ever leave the tab' },
    ],
    problem:
      'Musicians and music students wanted stems for practice and remixes, but the usual options mean uploading masters to a server or paying per minute.',
    built: [
      'Quantised a Demucs variant down to 2.1 MB and ran it through ONNX Runtime Web on WebAssembly SIMD.',
      'Chunked the waveform with overlap-add inside four Web Workers so the interface never stalls while it separates.',
      'Built solo, mute and loop lanes on a canvas waveform, plus WAV and FLAC export.',
    ],
    deliverables: ['Installable web app that works offline', 'Model card and quantisation notebook', 'Benchmark sheet against two hosted separators'],
  },
  {
    id: 'frameshift',
    name: 'FrameShift',
    category: 'DevTools',
    year: '2026',
    role: 'Solo build',
    accent: '#E7D47A',
    tagline: 'A DevTools overlay that shows what a CSS or WebGL change actually costs: paint, composite and frame budget, live.',
    stack: ['TypeScript', 'Chrome DevTools Protocol', 'WebGL2', 'Canvas 2D', 'Vite'],
    metrics: [
      { value: '12', label: 'frame-budget rules ship with it' },
      { value: '60 fps', label: 'overlay timeline with dropped probes handled' },
      { value: '1,900', label: 'developers installed the beta' },
    ],
    problem:
      'Reading a flame chart after the fact tells you that a frame was slow. It does not tell you which rule or layer caused it while you are still editing.',
    built: [
      'A floating panel that samples layer trees and paint rectangles over the DevTools Protocol, then pins each spike to the selector or draw call behind it.',
      'A WebGL pass inspector that flags oversized textures, redundant uniform uploads and layout-triggering reads.',
      'A CI mode that fails a pull request when a page regresses past its saved frame budget.',
    ],
    deliverables: ['Chrome extension and standalone CLI', 'Rule pack with suggested fixes', 'Docs site with six annotated traces'],
  },
  {
    id: 'tiledock',
    name: 'TileDock',
    category: 'DevTools',
    year: '2025',
    role: 'Solo build',
    accent: '#6994A6',
    tagline: 'A tiling window manager for macOS and Linux that behaves like a sticky-note board: snap, stack, scribble, close.',
    stack: ['Swift', 'AppKit', 'Rust', 'Lua config'],
    metrics: [
      { value: '9', label: 'layouts, from 1-up to 6 tiles' },
      { value: '11 MB', label: 'resident memory for the daemon' },
      { value: '140 ms', label: 'cold start to first snap' },
    ],
    problem:
      'Tiling window managers are fast but rigid, and the ones with nice gestures cost a subscription or a weekend of config.',
    built: [
      'A Rust daemon that owns window geometry, with a thin Swift menu-bar app on top for layouts and gestures.',
      'Named workspaces that remember their layout when an external display is unplugged and plugged back in.',
      'A readable Lua config with live reload and a migration script for people coming from yabai.',
    ],
    deliverables: ['Signed macOS build and an AUR package', 'Config playground web page', 'Contributing guide and issue templates'],
  },
  {
    id: 'querygarden',
    name: 'QueryGarden',
    category: 'Data',
    year: '2026',
    role: 'Solo build',
    accent: '#A9BCEB',
    tagline: 'A natural-language SQL notebook that shows its work. Every answer arrives with the query, the schema path and a way to edit it.',
    stack: ['Python', 'FastAPI', 'Postgres', 'DuckDB', 'Ollama', 'React'],
    metrics: [
      { value: '88%', label: 'execution accuracy on 60 internal questions' },
      { value: '0 rows', label: 'sent to a hosted model' },
      { value: '3 s', label: 'median answer on a 40-table schema' },
    ],
    problem:
      'Text-to-SQL demos look like magic until the query is wrong and nobody can see why. Analysts need to read, fix and reuse the query.',
    built: [
      'A schema graph that retrieves the right 6 to 10 tables before a local model writes a single line of SQL.',
      'Notebook cells that keep the generated SQL editable, with a diff view whenever you rewrite it.',
      'A test runner that replays every saved question against a fresh database snapshot.',
    ],
    deliverables: ['Self-hosted app with a Docker Compose file', 'Evaluation set and scoring script', 'Write-up on schema linking failures'],
  },
  {
    id: 'papercut',
    name: 'PaperCut',
    category: 'DevTools',
    year: '2025',
    role: 'Solo build',
    accent: '#C29B70',
    tagline: 'A local-first PDF reader that turns every citation you highlight into a graph you can walk.',
    stack: ['Tauri', 'Rust', 'SQLite', 'PDF.js', 'React'],
    metrics: [
      { value: '1,200', label: 'papers indexed fully offline' },
      { value: '30 ms', label: 'full-text search across the library' },
      { value: '100%', label: 'on-device, zero cloud calls' },
    ],
    problem:
      'Reference managers hoard PDFs, but the links between papers are what actually help when a deadline is close.',
    built: [
      'A citation extractor that reads reference sections and DOIs, then matches them against what is already in your library.',
      'A force-directed graph of 1,200 papers that stays at 60 fps by drawing on a WebGL layer.',
      'Annotation export into Markdown, so notes live in the same folder as the reading list.',
    ],
    deliverables: ['macOS and Linux desktop app', 'SQLite schema with a migration tool', 'Sample library of 120 open-access papers'],
  },
  {
    id: 'skypulse',
    name: 'SkyPulse',
    category: 'ML',
    year: '2025',
    role: 'Research project, 2-person team',
    accent: '#D95C4A',
    tagline: 'A satellite cloud-drift classifier that predicts where cloud cover moves in the next hour, from open Sentinel-2 tiles.',
    stack: ['PyTorch', 'Sentinel-2', 'Rasterio', 'FastAPI', 'ONNX'],
    metrics: [
      { value: '0.91', label: 'F1 on held-out cloud masks' },
      { value: '4×', label: 'fewer parameters than the baseline U-Net' },
      { value: '240 ms', label: 'per tile at inference' },
    ],
    problem:
      'Solar forecasters and field teams lean on models that refresh hourly. The raw satellite imagery is already there, but slow to read at scale.',
    built: [
      'Assembled an 18-month tile dataset across three climate zones, checking cloud labels against weather-station readings.',
      'Trained a lightweight U-Net with a temporal shift module for short-range cloud drift, then exported it to ONNX.',
      'Wrapped it in a FastAPI service that tiles, predicts and returns GeoJSON contours.',
    ],
    deliverables: ['Model weights and reproducible training config', 'Tile pipeline scripts', 'Research poster and a four-minute demo'],
  },
];

export const PROJECT_BY_ID = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

// The four colored sheets tucked inside the folder. Order = fan order left → right.
export const SHEETS = [
  {
    key: 'experience',
    title: 'Experience',
    heading: 'experience',
    note: 'work, labs & teaching',
    paper: '#6994A6',
    ink: '#0E1E32',
    entries: [
      { title: 'ML research assistant', org: 'Vision & Learning Lab', when: 'May 2026 – now', lines: ['Edge-camera vision models, 4× smaller.', 'Label pipeline for 40k frames.'] },
      { title: 'Frontend engineer, intern', org: 'Northlight Tools', when: 'Jun – Aug 2025', lines: ['Shipped a WebGL graph for audit.', 'Cut first paint 2.4 s to 0.8 s.'] },
      { title: 'Course assistant, Data Structures', org: 'CS Department', when: 'Sep 2024 – May 2025', lines: ['Weekly labs for 120 students.', 'Autograder for 9 assignments.'] },
    ],
  },
  {
    key: 'community',
    title: 'Community',
    heading: 'community',
    note: 'people around the code',
    paper: '#C29B70',
    ink: '#2A1C0F',
    entries: [
      { title: 'WiT++ chapter mentor', org: 'campus chapter', when: '2025 – now', lines: ['Pairs 30 first-years with seniors.', 'Fortnightly code-review nights.'] },
      { title: 'Hack nights, co-organiser', org: 'student builders club', when: '2025', lines: ['Three events, 180 attendees, 11 demos.'] },
      { title: 'Open source', org: '9 merged pull requests', when: '2024 – now', lines: ['Three.js docs, two Vite plugins,', 'a Postgres linter.'] },
      { title: 'STEM workshop volunteer', org: 'local middle school', when: '2024', lines: ['Scratch and Python for 60 students.'] },
    ],
  },
  {
    key: 'study',
    title: 'Study & Certs',
    heading: 'study & certs',
    note: 'classes & certificates',
    paper: '#E7D47A',
    ink: '#241E09',
    entries: [
      { title: 'BSc Computer Science & Interactive Systems', org: '3rd year · GPA 3.9 / 4.0', when: 'expected Jun 2027', lines: ['Coursework: ML, computer vision,', 'graphics, HCI, distributed systems.'] },
      { title: 'Certificates', org: 'four, all verified', when: '2024 – 2025', lines: ['Deep Learning Specialization', 'Three.js Journey · WebGL craft', 'AWS Cloud Practitioner · Figma'] },
      { title: 'Awards', org: 'department picks', when: '2025', lines: ['Top project, Computer Graphics', 'Best first-year pitch, Build Night'] },
    ],
  },
  {
    key: 'contact',
    title: 'Contact',
    heading: 'contact',
    note: 'the fastest ways to reach me',
    paper: '#9ECAB8',
    ink: '#0C2820',
    entries: [
      { title: 'hello@minapark.example', org: 'email', when: 'replies in ~48h', lines: ['Best for internships and collabs.'] },
      { title: 'github.com/minapark-dev', org: 'code', when: '', lines: ['Six pinned repos, tools I use daily.'] },
      { title: 'in/minapark-dev', org: 'linkedin', when: '', lines: ['Work history, short version.'] },
      { title: 'Pick up the phone', org: 'say hi', when: '', lines: ['Copy the email, grab the résumé', 'or send a note.'] },
    ],
  },
];

// The handwritten lined sheet at the bottom right.
export const TOOLS = [
  { label: 'Languages', items: ['Python · TypeScript', 'C++ · SQL'], detail: 'Python for models and data, TypeScript for everything web, C++ for graphics coursework, SQL daily.' },
  { label: 'Web & 3D', items: ['React · Three.js', 'WebGL · Vite'], detail: 'React 18, Three.js r170, custom GLSL shaders and Vite builds. Two years of shipping interactive pages.' },
  { label: 'Servers & Data', items: ['FastAPI · Postgres', 'Redis · Docker'], detail: 'REST and WebSocket services, schema design, caching and containerised deploys.' },
  { label: 'ML & Vision', items: ['PyTorch · OpenCV', 'ONNX · NumPy'], detail: 'Training, quantising and serving vision models, plus dataset tooling and evaluation.' },
  { label: 'Design', items: ['Figma · Blender', 'Rive'], detail: 'Interface design systems, fast 3D mock-ups and small motion pieces.' },
  { label: 'Hosting', items: ['Vercel · Fly.io', 'GitHub Actions'], detail: 'Static and container hosting, CI checks, preview deploys and basic observability.' },
];

export const RESUME = {
  summary:
    'Third-year Computer Science & Interactive Systems student who ships: ML models that run on real hardware, developer tools people keep installed, and WebGL interfaces with a point of view. Looking for a Summer 2027 software or ML engineering internship.',
  education: [
    { title: 'BSc Computer Science & Interactive Systems', org: '3rd year · GPA 3.9 / 4.0', when: 'expected Jun 2027', detail: 'Coursework: machine learning, computer vision, computer graphics, HCI, distributed systems.' },
  ],
  experience: SHEETS[0].entries,
  community: SHEETS[1].entries,
  certificates: ['Deep Learning Specialization · 5 courses · 2025', 'Three.js Journey · WebGL craft · 2025', 'AWS Certified Cloud Practitioner · 2025', 'Figma for Interfaces · 2024'],
  projects: PROJECTS.map((p) => ({ name: p.name, tagline: p.tagline, stack: p.stack, year: p.year })),
  skills: TOOLS.map((t) => ({ label: t.label, items: t.items.join(' · ') })),
};
