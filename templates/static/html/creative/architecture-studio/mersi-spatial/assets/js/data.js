/* Mersi Spatial / project register.
   All six commissions share the same record shape so the ledger, the
   accordion plates and the spec drawer can render from one source. */

export const PROJECTS = [
  {
    id: 'ms-01',
    no: '01',
    name: 'Kade Loom',
    typology: 'Civic',
    type: 'Reading room and quay canopy',
    city: 'Lisbon, PT',
    year: '2025',
    area: '1,840 m²',
    status: 'Completed',
    client: 'Câmara Municipal de Lisboa',
    role: 'Architecture, landscape, furniture',
    engineer: 'ATK Estruturas, Vento Norte',
    contractor: 'Construtora Sul',
    materials: 'Board-formed concrete, cork, zinc, oak',
    summary: 'A reading room on a working quay, held 1.40 m above the flood line.',
    body: [
      'Eight concrete piers carry the deck so the tide passes underneath. The room sits behind a glazed wall that opens its full length to the water. A zinc canopy shades the outer walk without closing it.',
      'Cork lines the reading room for sound. The concrete was left as it came out of the formwork, and the only painted surface is the steel stair. In the 2024 spring tide the water reached 300 mm below the deck and the room stayed open.'
    ],
    facts: [['Deck height', '1.40 m'], ['Canopy run', '62 m'], ['Seats', '96'], ['Flood return', '1 in 25 yr']],
    specs: [['Status', 'Completed 2025'], ['Area', '1,840 m²'], ['Structure', 'Concrete piers, steel frame'], ['Envelope', 'Zinc standing seam'], ['Interior', 'Cork, oak, board concrete'], ['Recognition', 'Prémio Valmor, shortlist 2025']]
  },
  {
    id: 'ms-02',
    no: '02',
    name: 'Fold House',
    typology: 'Residential',
    type: 'Courtyard house on a slope',
    city: 'Bergen, NO',
    year: '2024',
    area: '210 m²',
    status: 'Completed',
    client: 'Private',
    role: 'Architecture, interiors',
    engineer: 'Fjell Byggteknikk',
    contractor: 'Vest Bygg',
    materials: 'Spruce ribs, basalt paint, slate',
    summary: 'A courtyard house where one roof folds twice to make two ground levels.',
    body: [
      'The site falls 3.8 m from the street to the garden. The roof follows it: down to the street, up over the courtyard, down again to the garden. That fold gives the house two ground levels and one continuous ceiling.',
      'Spruce ribs at 600 mm centres span wall to wall, so no beam interrupts a room. The courtyard face is glazed and the street face is closed, painted the grey of wet basalt. A ground-source loop under the garden covers the heating load.'
    ],
    facts: [['Site', '640 m²'], ['Fall', '3.8 m'], ['Bedrooms', '3'], ['Heating', '34 kWh/m²·yr']],
    specs: [['Status', 'Completed 2024'], ['Area', '210 m²'], ['Structure', 'Timber frame, ribbed roof'], ['Envelope', 'Spruce, basalt paint'], ['Energy', 'Ground-source heat pump'], ['Photography', 'Ida Solberg']]
  },
  {
    id: 'ms-03',
    no: '03',
    name: 'Blind Storey',
    typology: 'Adaptive reuse',
    type: 'Granite warehouse, three inserted floors',
    city: 'Porto, PT',
    year: '2024',
    area: '2,460 m²',
    status: 'Completed',
    client: 'Armazéns do Douro',
    role: 'Architecture, structure concept',
    engineer: 'Mensh & Falcão',
    contractor: 'Norte Edifica',
    materials: 'Granite, painted steel, oak, lime plaster',
    summary: 'Three steel floors hung inside a granite warehouse that had no windows above the second.',
    body: [
      'The granite shell could not take new load, so a steel frame stands inside it and braces against the old walls at twelve points. Three floors hang from the roof trusses and touch nothing else. One slot was cut through the west wall to bring light to the back of the plan.',
      'The ground floor keeps its cobbles and loading doors. Upper floors are open plates with a core at the centre. The steel is left bare under an intumescent coat, and the new openings are lined in oak.'
    ],
    facts: [['Floors', '3 inserted'], ['Clear height', '3.10 m'], ['Steel', '148 t'], ['New openings', '1']],
    specs: [['Status', 'Completed 2024'], ['Area', '2,460 m²'], ['Structure', 'Independent steel frame'], ['Existing', 'Granite, 1898'], ['Services', 'Exposed, zone-by-zone'], ['Award', 'Prémio Reabilitação 2024']]
  },
  {
    id: 'ms-04',
    no: '04',
    name: 'Signal Yard',
    typology: 'Spatial systems',
    type: 'Wayfinding and light field for a bus yard',
    city: 'Copenhagen, DK',
    year: '2023',
    area: '3.6 ha',
    status: 'In use',
    client: 'Movia',
    role: 'Spatial systems, product design, software',
    engineer: 'COWI, Light Bureau',
    contractor: 'MT Højgaard',
    materials: 'Timber posts, anodised aluminium, LED',
    summary: 'Wayfinding and light for a bus yard that runs in the dark for two thirds of the year.',
    body: [
      'Painted arrows were replaced with a light field. 164 posts read the wind and the timetable, switching between arrival, parking and departure patterns 40 seconds before each movement. The posts are laminated timber, 4.2 m tall, each with a single LED head.',
      'One lime line runs from the gate to the crew room and stays visible from every bay. The system takes its feed from the yard scheduling software, so it needs no operator and no separate control room.'
    ],
    facts: [['Posts', '164'], ['Bays', '88'], ['Switch lead', '40 s'], ['Draw', '3.1 kW']],
    specs: [['Status', 'In use since 2023'], ['Area', '3.6 ha'], ['System', '164 posts, mesh control'], ['Interface', 'Timetable feed, no operator'], ['Maintenance', 'Two visits a year'], ['Recognition', 'Dansk Designpris 2024']]
  },
  {
    id: 'ms-05',
    no: '05',
    name: 'Salt Archive',
    typology: 'Cultural',
    type: 'Archive for a salt cooperative',
    city: 'Marseille, FR',
    year: '2026',
    area: '2,140 m²',
    status: 'On site',
    client: 'Coopérative Salinière du Midi',
    role: 'Architecture, climate concept',
    engineer: 'SECA Ingénierie',
    contractor: 'Bouygues Sud',
    materials: 'Sealed concrete, zinc, salt-glazed tile',
    summary: 'An archive for a salt cooperative, with a dry room sealed inside a wet one.',
    body: [
      'Salt needs two climates: 30 percent humidity for the documents, 70 for the working pans. The dry room is a sealed concrete box set inside the wet hall, and the archive runs as a bridge between them so a reader can pass from one to the other without going outside.',
      'The roof gathers rain for the pans and drains through a single zinc spout on the north side. The building has been on site since March 2026. Completion is set for autumn 2027.'
    ],
    facts: [['Dry room', '30% RH'], ['Wet hall', '70% RH'], ['Archive', '4,200 lm'], ['Completion', 'Autumn 2027']],
    specs: [['Status', 'On site, 2026'], ['Area', '2,140 m²'], ['Structure', 'Concrete box inside steel hall'], ['Climate', 'Two zones, one envelope'], ['Water', 'Roof harvest, 340 m³/yr'], ['Client type', 'Cooperative, 38 members']]
  },
  {
    id: 'ms-06',
    no: '06',
    name: 'Quay Nine',
    typology: 'Infrastructure',
    type: 'Flood gate control house',
    city: 'Ghent, BE',
    year: '2023',
    area: '320 m²',
    status: 'Completed',
    client: 'Waterwegen en Zeekanaal',
    role: 'Architecture, interior',
    engineer: 'TUC Rail, Antea Group',
    contractor: 'Van Laere',
    materials: 'Stainless steel, glazed tile, polycarbonate',
    summary: 'A control house on a gate pier, built to be flooded.',
    body: [
      'Everything below +2.20 m is stainless steel or tile, because the pier goes under most winters. The operators room is a cantilevered box above that line with one window facing the gate. Machinery sits below and is reached by ladder while the water is up.',
      'The building is staffed around the clock, so the stair is outside and lit, and the door opens onto the safe level rather than onto the pier. The gate itself is 24 m wide and takes six minutes to close.'
    ],
    facts: [['Gate span', '24 m'], ['Safe level', '+2.20 m'], ['Staffing', '24 h'], ['Close time', '6 min']],
    specs: [['Status', 'Completed 2023'], ['Area', '320 m²'], ['Structure', 'Concrete pier, steel box'], ['Envelope', 'Stainless, polycarbonate'], ['Operation', '24 h, two operators'], ['Flood', 'Submersible below +2.20']]
  }
];

export const HERO_IDS = ['ms-01', 'ms-02', 'ms-04', 'ms-05'];

export const byId = (id) => PROJECTS.find((p) => p.id === id);

export const pad = (s) => String(s).padStart(2, '0');
