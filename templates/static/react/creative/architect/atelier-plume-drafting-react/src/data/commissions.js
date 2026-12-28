// Five commissions for the sheet register. Original studio, clients, places and figures.
// Pin coordinates are in the 3D pavilion study's local space (metres, 1 unit = 1 m).

export const COMMISSIONS = [
  {
    id: 'maree-haute',
    no: '01',
    sheet: 'C-01',
    title: 'Marée Haute',
    subtitle: 'Tasting pavilion for the Atlantic coast',
    sector: 'Cultural tourism',
    city: 'Saint-Nazaire, FR',
    area: '420 m²',
    budget: '€1.8M',
    budgetBand: '€1.5M–€3M',
    timeline: '14 weeks on site',
    year: '2025',
    status: 'Completed',
    blurb:
      'A pleated timber hall on the shipyard quay, with three tasting islands under a lantern roof.',
    description:
      'A low, pleated timber hall on the old shipyard quay. Three tasting islands sit under a lantern roof, and a tidal stair steps visitors down toward the estuary mouth. The service walls are built as cutaways, so the kitchen and oyster bar stay visible from the queue.',
    scope: [
      'Spatial concept and visitor master plan',
      'Exhibition detail set, 80 sheets',
      'Pleated timber shell and joinery packages',
      'Lighting and wayfinding schedule',
      'Site supervision, snagging and handover'
    ],
    materials: [
      { name: 'Lime-washed birch ply', hex: '#D9C2A3' },
      { name: 'Honed terrazzo', hex: '#C9C6BD' },
      { name: 'Blackened brass', hex: '#3A352F' },
      { name: 'Marine rope weave', hex: '#B49A76' }
    ],
    outcome: '41,000 visitors in the first season. Shell assembled from 38 flat-packed frames in 11 days.',
    program: '420 m² · three tasting islands · 96 seats · tidal stair',
    pin: { x: 0.75, y: 1.25, z: 1.95 },
    pinLabel: '01 · Plinth court',
    typeKey: 'Exhibition pavilion'
  },
  {
    id: 'maison-verrier',
    no: '02',
    sheet: 'C-02',
    title: 'Maison Verrier',
    subtitle: 'Glassworks heritage gallery',
    sector: 'Heritage & craft',
    city: 'Nancy, FR',
    area: '280 m²',
    budget: '€1.1M',
    budgetBand: '€750k–€1.5M',
    timeline: '10 weeks on site',
    year: '2024',
    status: 'Completed',
    blurb: 'A gallery inside a 1908 crystal works, lit from restored north-light lanterns.',
    description:
      'A gallery set inside a 1908 crystal works. Two restored lantern roofs pour north light across a row of low oak plinths, each holding one piece of glass. The kiln wall stays exposed as the backdrop, with its old temperature marks left in place.',
    scope: [
      'Heritage interpretation plan',
      'Vitrine and plinth system',
      'Skylight lantern restoration drawings',
      'Cool-spectrum lighting design for glass',
      'Fabricator tendering and workshop checks'
    ],
    materials: [
      { name: 'Restored steel lanterns', hex: '#33424F' },
      { name: 'Sand-blasted oak', hex: '#CDB08A' },
      { name: 'Low-iron glass', hex: '#DDEAF2' },
      { name: 'Raw lime plaster', hex: '#E7E1D4' }
    ],
    outcome: '14 glass pieces rehoused. Daylight factor of 3.2% measured under the lanterns.',
    program: '280 m² · 14 vitrines · two lantern roofs · reading wall',
    pin: { x: -2.45, y: 3.2, z: -2.1 },
    pinLabel: '02 · Skylight gallery',
    typeKey: 'Museum or gallery fit-out'
  },
  {
    id: 'salle-sillage',
    no: '03',
    sheet: 'C-03',
    title: 'Salle Sillage',
    subtitle: 'Touring sound exhibition',
    sector: 'Music & culture',
    city: 'Nantes → Brussels → Porto',
    area: '190 m²',
    budget: '€640k',
    budgetBand: '€250k–€750k',
    timeline: '6 weeks per venue',
    year: '2024–25',
    status: 'Touring',
    blurb: 'A listening show in nine crates that opens in six hours.',
    description:
      'A listening exhibition that packs into nine crates and opens in under six hours. Felt baffles fold out of two hinge walls, six listening booths line the back, and a gentle ramp carries the whole route from entry to exit without a step.',
    scope: [
      'Modular kit design, nine shipping crates',
      'Acoustic baffle and booth engineering',
      'Wall graphics and listener guide',
      'Venue adaptation manual',
      'Tour fit-up supervision, three cities'
    ],
    materials: [
      { name: 'Anodised aluminium', hex: '#AEB7BF' },
      { name: 'Wool felt baffles', hex: '#6E7C8C' },
      { name: 'Ash-veneer cassette', hex: '#D8C3A0' },
      { name: 'Recycled rubber floor', hex: '#4A4F57' }
    ],
    outcome: 'Nine crates per venue, 380 kg total. Fit-up takes two people and one afternoon.',
    program: '190 m² · 6 listening booths · 48-seat audio room · 1:12 ramp',
    pin: { x: -5.35, y: 2.05, z: -0.35 },
    pinLabel: '03 · Cutaway wall',
    typeKey: 'Touring exhibition'
  },
  {
    id: 'jardin-des-mesures',
    no: '04',
    sheet: 'C-04',
    title: 'Jardin des Mesures',
    subtitle: 'Science court for weights, light and time',
    sector: 'Science & education',
    city: 'Rennes, FR',
    area: '350 m²',
    budget: '€980k',
    budgetBand: '€750k–€1.5M',
    timeline: '12 weeks on site',
    year: '2023',
    status: 'Completed',
    blurb: 'A courtyard of granite, brass and sunlines beside the old printing quarter.',
    description:
      'A small science court in the old printing quarter. Granite plinths carry brass weights, a sundial is inlaid across the paving, and a larch stair climbs to a roof terrace where the longest measure sits. Signs are set in French, Breton and English.',
    scope: [
      'Courtyard master plan and levels',
      'Stone plinth and brass instrument set',
      'Sun stair and canopy geometry',
      'Interpretation graphics in three languages',
      'Weathering and maintenance plan'
    ],
    materials: [
      { name: 'Brushed granite', hex: '#A9A9A3' },
      { name: 'Patinated brass', hex: '#A98B4F' },
      { name: 'Larch slats', hex: '#C49B6B' },
      { name: 'Stainless sunlines', hex: '#9FB0BC' }
    ],
    outcome: 'Open every day of the year. Sundial reads within four minutes through the year.',
    program: '350 m² · 12 granite plinths · sundial inlay · roof terrace',
    pin: { x: 3.85, y: 1.7, z: -1.15 },
    pinLabel: '04 · Stair & terrace',
    typeKey: 'Public installation'
  },
  {
    id: 'porte-7',
    no: '05',
    sheet: 'C-05',
    title: 'Porte 7',
    subtitle: 'Mobility hub showroom and public room',
    sector: 'Transport & civic',
    city: 'Lille, FR',
    area: '310 m²',
    budget: '€1.4M',
    budgetBand: '€750k–€1.5M',
    timeline: '16 weeks on site',
    year: 'Opens 2027',
    status: 'In fabrication',
    blurb: 'A station-side showroom for a rail-car cutaway and public sessions.',
    description:
      'A station-side showroom that doubles as a public room. A cutaway rail car is pulled into the wall, model plinths line the window, and a glazed meeting room opens onto the platform whenever the hub holds public sessions.',
    scope: [
      'Showroom and public-space brief',
      'Cutaway rolling-stock wall, 1:1 detail',
      'Plinth court for scale models',
      'Public boardroom for hub meetings',
      'Fabrication review, drawings at 90%'
    ],
    materials: [
      { name: 'Powder-coated steel', hex: '#54606C' },
      { name: 'Reclaimed platform granite', hex: '#8E8C86' },
      { name: 'Polycarbonate', hex: '#D6E4EE' },
      { name: 'Perforated acoustic panel', hex: '#B8C0C8' }
    ],
    outcome: 'On site from February 2027. The boardroom seats 24 at platform level.',
    program: '310 m² · 1:1 cutaway rail car · 9 model plinths · glazed boardroom',
    pin: { x: -3.8, y: 1.3, z: 4.05 },
    pinLabel: '05 · Entrance',
    typeKey: 'Showroom or brand space'
  }
];

export const SECTORS = ['All', 'Cultural tourism', 'Heritage & craft', 'Music & culture', 'Science & education', 'Transport & civic'];

export function findCommission(idOrNo) {
  return COMMISSIONS.find((c) => c.id === idOrNo || c.no === idOrNo) || null;
}
