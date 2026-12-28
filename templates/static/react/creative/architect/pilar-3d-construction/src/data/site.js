// PILAR · 3D Construction & Structural Engineering — site content & stage timing.
// Every number here is used by both the experience and the below-fold sections.

export const FRAME_COUNT = 72;

// Normalised scroll progress (0..1) across the pinned experience track.
export const STAGE = {
  heroEnd: 0.18,
  heroFadeStart: 0.14,
  roadStart: 0.18,
  roadEnd: 0.52,
  portalStart: 0.50,
  portalEnd: 0.62,
  timelapseStart: 0.62,
  trackHeightVh: 760
};

export const HERO_SPEC = {
  section: 'HEB 220',
  grade: 'S355',
  mass: '11.9 t',
  lift: '640 t/day'
};

export const PHASES = [
  { id: '01', name: 'Excavation', short: 'EXCAV', startDay: 1, endDay: 96, note: '6,400 m³ cut · piling mat' },
  { id: '02', name: 'Caissons & Slab', short: 'SLAB', startDay: 97, endDay: 240, note: '38 caissons · C40/50 raft' },
  { id: '03', name: 'Steel & Core', short: 'STEEL', startDay: 241, endDay: 500, note: '3,200 t HEB frame · 9 levels' },
  { id: '04', name: 'Facade & Handover', short: 'HANDOVER', startDay: 501, endDay: 640, note: '1,840 panels · final commissioning' }
];

export const LEVELS = [
  {
    level: 1,
    zone: 'Podium & Lobby',
    area: '1,860 m²',
    slab: '300 mm PT raft, C40/50',
    frame: 'HEB 300 · S355',
    height: '6.2 m',
    load: '5.0 kN/m²',
    system: 'Double-height lobby, caisson caps and main riser intake.',
    status: 'Handover · Day 640'
  },
  {
    level: 2,
    zone: 'Structural Bay',
    area: '1,740 m²',
    slab: '240 mm PT slab, C40/50',
    frame: 'HEB 220 · S355',
    height: '3.8 m',
    load: '4.0 kN/m²',
    system: 'Open workplace floor with primary transfer beam on grid C.',
    status: 'Handover · Day 640'
  },
  {
    level: 3,
    zone: 'Structural Bay',
    area: '1,710 m²',
    slab: '220 mm PT slab, C40/50',
    frame: 'HEB 220 · S355',
    height: '3.6 m',
    load: '4.0 kN/m²',
    system: 'Typical steel-framed bay with unitized curtain-wall anchor zone.',
    status: 'Handover · Day 640'
  },
  {
    level: 4,
    zone: 'Structural Bay',
    area: '1,680 m²',
    slab: '220 mm PT slab, C40/50',
    frame: 'HEB 220 · S355',
    height: '3.6 m',
    load: '4.0 kN/m²',
    system: 'Primary steel frame, integrated service ribbon and fire-rated core.',
    status: 'Handover · Day 640'
  },
  {
    level: 5,
    zone: 'Structural Bay',
    area: '1,600 m²',
    slab: '220 mm PT slab, C40/50',
    frame: 'HEB 220 · S355',
    height: '3.6 m',
    load: '4.0 kN/m²',
    system: 'Mid-height re-entrant corner with wind-bracing bay at grid A.',
    status: 'Handover · Day 640'
  },
  {
    level: 6,
    zone: 'Structural Bay',
    area: '1,520 m²',
    slab: '200 mm PT slab, C40/50',
    frame: 'HEB 220 · S355',
    height: '3.6 m',
    load: '4.0 kN/m²',
    system: 'Steel bay with 1.2 m perimeter zone for the facade maintenance rail.',
    status: 'Handover · Day 640'
  },
  {
    level: 7,
    zone: 'Structural Bay',
    area: '1,420 m²',
    slab: '200 mm PT slab, C40/50',
    frame: 'HEB 220 · S355',
    height: '3.6 m',
    load: '4.0 kN/m²',
    system: 'Structural bay with 11 m clear span and acoustic ceiling raft.',
    status: 'Handover · Day 640'
  },
  {
    level: 8,
    zone: 'Sky Terrace',
    area: '1,180 m²',
    slab: '220 mm PT slab, C40/50',
    frame: 'HEB 240 · S355',
    height: '3.8 m',
    load: '6.0 kN/m²',
    system: 'Set-back terrace floor with planter loading and wind screen posts.',
    status: 'Handover · Day 640'
  },
  {
    level: 9,
    zone: 'Plant & Crown',
    area: '860 m²',
    slab: '180 mm composite slab',
    frame: 'HEB 200 · S355',
    height: '4.1 m',
    load: '7.5 kN/m²',
    system: 'Roof plant, lift overrun and the illuminated crown screen.',
    status: 'Handover · Day 640'
  }
].map((lvl) => ({
  ...lvl,
  label: `Level ${String(lvl.level).padStart(2, '0')} — ${lvl.zone} · ${lvl.area}`
}));

export const PROJECTS = [
  {
    id: 'meridian',
    code: 'P-01',
    category: 'Steel',
    title: 'Meridian Gateway',
    location: 'Docklands, Melbourne',
    year: '2025',
    metric: '9 storeys · 3,200 t',
    blurb: 'A 42,000 m² steel-framed workplace tower delivered on a live city block. HEB 220 primary frame, 24 m caissons and a 64 m tower crane on a single 640-day programme.',
    tags: ['HEB 220 · S355', 'Tower crane 64 m', '9 storeys']
  },
  {
    id: 'arcworks',
    code: 'P-02',
    category: 'Steel',
    title: 'Arc Works Long-Span Roof',
    location: 'Leeds, United Kingdom',
    year: '2024',
    metric: '58 m span · 4 girders',
    blurb: 'A column-free fabrication hall with four tapered plate girders, erected over a live rail corridor in six overnight lifts.',
    tags: ['58 m clear span', 'S460 plate girders', 'Night possession']
  },
  {
    id: 'northbank',
    code: 'P-03',
    category: 'Concrete',
    title: 'Northbank Core & Slabs',
    location: 'Rotterdam, Netherlands',
    year: '2025',
    metric: '38 caissons · 24 m deep',
    blurb: 'Deep caisson field and post-tensioned floor plates for a mixed-use block on reclaimed harbour ground. Zero measurable settlement at handover.',
    tags: ['38 caissons', 'PT slabs C40/50', '±1.5 mm tolerance']
  },
  {
    id: 'quaylight',
    code: 'P-04',
    category: 'Concrete',
    title: 'Quay Light Tower',
    location: 'Copenhagen, Denmark',
    year: '2024',
    metric: '1,840 facade panels',
    blurb: 'A slim concrete core with unitized glazing and bronze-toned fins. Built out from a compact quay site with just-in-time crane deliveries.',
    tags: ['Unitized curtain wall', '2.4 kN/m² wind load', 'Blue-hour crown']
  },
  {
    id: 'calder',
    code: 'P-05',
    category: 'Civil',
    title: 'Calder River Crossing',
    location: 'Calder Valley, United Kingdom',
    year: '2023',
    metric: '142 m crossing · 4 piers',
    blurb: 'A four-pier crossing delivered around seasonal flood windows, with precast deck units launched from the north bank.',
    tags: ['142 m crossing', '4 river piers', 'Flood-window programme']
  },
  {
    id: 'eastline',
    code: 'P-06',
    category: 'Civil',
    title: 'Eastline Underpass',
    location: 'Auckland, New Zealand',
    year: '2024',
    metric: '6,400 m³ cut · 38 piles',
    blurb: 'A cut-and-cover underpass under an operating arterial road. Excavation, dewatering and piled walls sequenced to keep two lanes open.',
    tags: ['6,400 m³ cut', 'Piled retaining wall', 'Live traffic']
  }
];

export const SERVICES = [
  {
    id: '01',
    title: 'Steel Structures',
    line: 'Primary frames, long spans and heavy lifts.',
    body: 'We model, detail and erect the steel skeleton around the way your building is used — every connection checked before a single beam reaches site.',
    specs: ['HEB 220–600', 'S355 / S460', '±1.5 mm erection']
  },
  {
    id: '02',
    title: 'Concrete & Caissons',
    line: 'Foundations, cores and post-tensioned plates.',
    body: 'From the first excavation to the final slab pour, our concrete teams own the tolerance, the cure and the programme.',
    specs: ['38 caissons · 24 m', 'C40/50 · PT slabs', '6,400 m³ cut']
  },
  {
    id: '03',
    title: 'Civil Infrastructure',
    line: 'Bridges, underpasses, earthworks and retaining.',
    body: 'Infrastructure built around live roads, rail and river windows — staged, surveyed and handed over without closing the city.',
    specs: ['142 m crossings', 'Piled retaining', 'Live-traffic staging']
  },
  {
    id: '04',
    title: 'Facade & Envelope',
    line: 'Unitized glazing and airtight building envelopes.',
    body: 'We coordinate the facade anchor zone with the primary frame so the outside of the building fits the way the structure was drawn.',
    specs: ['1,840 unitized panels', '2.4 kN/m² wind load', 'Airtightness tested']
  }
];

export const STATS = [
  { value: '640', unit: 'days', label: 'Typical tower programme' },
  { value: '9', unit: 'storeys', label: 'Workplace floors above podium' },
  { value: '42,000', unit: 'm²', label: 'Gross floor area delivered' },
  { value: '±1.5', unit: 'mm', label: 'Erection tolerance' }
];

export const NAV_LINKS = [
  { label: 'The Lift', kind: 'stage', progress: 0.0, index: '01' },
  { label: 'Haulage', kind: 'stage', progress: 0.33, index: '02' },
  { label: 'Time-Lapse', kind: 'stage', progress: 0.82, index: '03' },
  { label: 'Method', kind: 'section', target: 'method', index: '04' },
  { label: 'Selected Work', kind: 'section', target: 'projects', index: '05' }
];
