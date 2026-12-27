/* Kuroda Atelier — project index.
   Photography: Pexels (free licence). See assets/img/credits.md */

const PX = (id, w, h) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

const PROJECTS = [
  {
    id: "hikari-library",
    name: "Hikari Civic Library",
    type: "Larch screen over in-situ concrete",
    kind: "Hybrid",
    use: "Public",
    location: "Otaru, Hokkaido",
    year: 2025,
    area: "2,140 m²",
    structure: "CLT roof, board-formed concrete core",
    status: "Completed",
    client: "Otaru City Board of Education",
    img: PX(37753207, 1600, 1200),
    text: [
      "Six kilometres of larch batten wrap the reading rooms in a screen that opens to the harbour on the south and closes against the sea wind on the north. The battens are milled from two thinning lots in the Shiribeshi forest and fixed with stainless clips so every one can be replaced without scaffolding.",
      "Behind the screen, a board-formed concrete core carries the book stacks and the stair. The boards came out of our workshop after the cedar formwork for the Yotsuya archive, re-used twice before they were burnt."
    ]
  },
  {
    id: "yotsuya-archive",
    name: "Yotsuya Concrete Archive",
    type: "Board-formed archive and reading court",
    kind: "Concrete",
    use: "Cultural",
    location: "Shinjuku, Tokyo",
    year: 2024,
    area: "1,380 m²",
    structure: "Reinforced concrete, 180 mm shell",
    status: "Completed",
    client: "Yotsuya Municipal Archive Trust",
    img: PX(17330516, 1200, 1500),
    text: [
      "A city archive that keeps its storage floors dark and its reading court bright. Two concrete towers, one at 8 °C and one at 20 °C, are tied together by a stair that never quite lets you see the end of it.",
      "The formwork was laid in 180 mm cedar boards with a 600 mm tie grid, so the walls carry the memory of the pour: the seams, the lift lines, the occasional blow-hole left open."
    ]
  },
  {
    id: "sakurazaka-terrace",
    name: "Sakurazaka Terrace",
    type: "Stacked timber balconies",
    kind: "Timber",
    use: "Residential",
    location: "Sapporo, Hokkaido",
    year: 2023,
    area: "860 m²",
    structure: "Glulam frame, 5 storeys",
    status: "Completed",
    client: "Private development",
    img: PX(24603645, 1200, 1500),
    text: [
      "Eight apartments over a shared workshop, each with a balcony that is also the building's weather screen. The vertical larch battens project 450 mm past the glazing line, deep enough to hold snow without loading the slab.",
      "The frame is glulam on a concrete ground floor. All connections are exposed and bolted on site, so the structure can be taken apart and the members re-milled."
    ]
  },
  {
    id: "otaru-boathouse",
    name: "Otaru Boathouse",
    type: "Timber hall on a concrete quay",
    kind: "Hybrid",
    use: "Cultural",
    location: "Otaru, Hokkaido",
    year: 2024,
    area: "1,020 m²",
    structure: "Glulam trusses, concrete quay",
    status: "Completed",
    client: "Otaru Maritime Heritage Association",
    img: PX(39467795, 1600, 1100),
    text: [
      "A winter store for six wooden boats, built on the old freight quay. The larch screen lets the nor'west wind through but keeps the driving snow off the hulls.",
      "The hall is a single 34-metre span of glulam trusses with a steel tension tie, assembled on the quay in four days and lifted in two."
    ]
  },
  {
    id: "kanda-stair",
    name: "Kanda Stair Hall",
    type: "Concrete stair, oak treads",
    kind: "Concrete",
    use: "Cultural",
    location: "Chiyoda, Tokyo",
    year: 2022,
    area: "410 m²",
    structure: "Concrete cantilever, oak treads",
    status: "Completed",
    client: "Kanda Arts Foundation",
    img: PX(18891783, 1600, 1100),
    text: [
      "A single stair cantilevered off a concrete spine, lit from a clerestory that opens for two hours each afternoon. The treads are solid oak, set dry and left to move.",
      "The hall is used for readings with 120 seats; the stair doubles as the balcony. Nothing is fixed to the wall that could not be undone with a spanner."
    ]
  },
  {
    id: "kita-market",
    name: "Kita Market Roof",
    type: "Long-span timber canopy",
    kind: "Timber",
    use: "Public",
    location: "Asahikawa, Hokkaido",
    year: 2021,
    area: "3,460 m²",
    structure: "Larch glulam arches, 26 m span",
    status: "Completed",
    client: "Asahikawa Wholesale Market",
    img: PX(997606, 1600, 1100),
    text: [
      "Forty-two larch arches over a wholesale floor that works from three in the morning. The roof gathers at nine lanterns that drop daylight into the middle of the plan, so the market needs almost no electric light before eight.",
      "Snow load governed everything: the arches are sized for 3.2 kN/m² and the gutters are heated only where the melt runs slow."
    ]
  },
  {
    id: "furano-pavilion",
    name: "Furano Snow Pavilion",
    type: "Glass and larch pavilion",
    kind: "Hybrid",
    use: "Public",
    location: "Furano, Hokkaido",
    year: 2023,
    area: "240 m²",
    structure: "Glulam posts, steel roof",
    status: "Completed",
    client: "Furano Tourism Office",
    img: PX(30850426, 1600, 1100),
    text: [
      "A warm room at the edge of a ski field: 240 m² of glass between larch posts, with a concrete bench that runs the length of the north wall and holds the heat of the stove.",
      "In winter the pavilion sits half-buried. The roof is a single plane at 6°, set low enough that the snow slides off on its own."
    ]
  },
  {
    id: "asahikawa-house",
    name: "Asahikawa Timber House",
    type: "Cross-laminated house",
    kind: "Timber",
    use: "Residential",
    location: "Asahikawa, Hokkaido",
    year: 2020,
    area: "186 m²",
    structure: "CLT panels, exposed internally",
    status: "Completed",
    client: "Private",
    img: PX(34472791, 1300, 1600),
    text: [
      "The first house we built entirely from CLT panels cut in our own workshop. Three layers of larch, crossed and pressed, left exposed inside so the wall is the finish.",
      "The plan is a single heated volume with a glazed winter garden on the south. Heating demand is 38 kWh/m²a, measured over two winters."
    ]
  },
  {
    id: "kobe-annex",
    name: "Kobe Civic Annex",
    type: "Concrete annex and colonnade",
    kind: "Concrete",
    use: "Civic",
    location: "Kobe, Hyogo",
    year: 2019,
    area: "4,720 m²",
    structure: "Reinforced concrete, precast fins",
    status: "Completed",
    client: "Kobe City",
    img: PX(4328661, 1600, 1100),
    text: [
      "An annex to a 1960s civic block, set back to keep the original colonnade in view. The new facade is precast concrete fins on a 1.2 m grid, cast against steel plate for a dull, non-reflective surface.",
      "Offices sit behind a 900 mm deep screen; the public counter is at street level under the old colonnade, unchanged."
    ]
  },
  {
    id: "machiya-loft",
    name: "Machiya Loft",
    type: "Timber loft in a townhouse shell",
    kind: "Timber",
    use: "Residential",
    location: "Kanazawa, Ishikawa",
    year: 2018,
    area: "142 m²",
    structure: "Existing timber frame, new CLT floor",
    status: "Completed",
    client: "Private",
    img: PX(38281828, 1600, 1100),
    text: [
      "A 1920s townhouse kept with its street facade and rebuilt behind it. The new floor is a CLT slab laid on the old posts, so the house gains a room without new foundations.",
      "The rafters are the original cedar, cleaned and left with the smoke of a century of cooking in them."
    ]
  },
  {
    id: "niseko-cabin",
    name: "Niseko Cabin",
    type: "A-frame ski cabin",
    kind: "Timber",
    use: "Residential",
    location: "Niseko, Hokkaido",
    year: 2017,
    area: "78 m²",
    structure: "Glulam A-frame, steel shoes",
    status: "Completed",
    client: "Private",
    img: PX(2438678, 1600, 1100),
    text: [
      "Two glulam legs and a ridge beam, on steel shoes that lift the timber clear of the snow line. The cabin is unheated for eight months of the year and takes a day to bring up to temperature.",
      "Built as a test of the A-frame joint that later went into the Furano pavilion."
    ]
  }
];

const MATERIALS = [
  {
    name: "Larch CLT",
    latin: "Larix kaempferi · Hokkaido thinning lots",
    img: PX(36299688, 1300, 1100),
    specs: [
      ["Density", "480 kg/m³"],
      ["Moisture", "12 ± 2 %"],
      ["Finish", "Brushed, lye + white oil"]
    ]
  },
  {
    name: "Board-formed concrete",
    latin: "C40/50 · cast against cedar boards",
    img: PX(3964575, 1100, 1300),
    specs: [
      ["Strength", "C40/50"],
      ["Formwork", "180 mm cedar"],
      ["Tie grid", "600 × 600 mm"]
    ]
  }
];

window.KURODA = { PROJECTS, MATERIALS, PX };
