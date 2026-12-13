/* Kestrel Rail — line data. All distances in km from Veyra Nord, all heights in m. */

export const STATIONS = [
  { id: 'vey', name: 'Veyra Nord', elev: 412, km: 0.0, side: 'up', major: true, note: 'Line terminus. Two platforms under the glass train shed.' },
  { id: 'bra', name: 'Brannoch', elev: 604, km: 6.4, side: 'down', major: false, note: 'Timber halt; the last level crossing before the grade.' },
  { id: 'san', name: 'Sankt Ull', elev: 780, km: 12.8, side: 'up', major: true, note: 'Village church, water tower, and the first rack section.' },
  { id: 'och', name: 'Ochenreut', elev: 921, km: 20.1, side: 'down', major: false, note: 'Junction for the eastern freight branch.' },
  { id: 'tal', name: 'Talvane', elev: 1040, km: 27.6, side: 'up', major: true, note: 'Lake platform, 210 m of open water in midwinter.' },
  { id: 'alp', name: 'Alpe Morra', elev: 1186, km: 34.2, side: 'down', major: false, note: 'Dairy halt. Cheese is loaded here at 04:20.' },
  { id: 'gra', name: 'Grauhof', elev: 1312, km: 40.8, side: 'up', major: false, note: 'Avalanche gallery begins; 1.4 km of concrete roof.' },
  { id: 'wol', name: 'Wolkensteg', elev: 1455, km: 47.9, side: 'down', major: true, note: 'Snow line station. Boarding is from the enclosed footbridge.' },
  { id: 'fje', name: 'Fjellund', elev: 1602, km: 54.4, side: 'up', major: true, note: 'Sleeper siding and the dining car turn.' },
  { id: 'ros', name: 'Rosshalde', elev: 1744, km: 60.2, side: 'down', major: false, note: 'Hairpin above the valley; the cable rail joins here.' },
  { id: 'sil', name: 'Silberkehre', elev: 1868, km: 65.9, side: 'up', major: true, note: 'Last staffed signal box on the climb.' },
  { id: 'ksp', name: 'Kestrelspitze', elev: 2011, km: 70.8, side: 'down', major: true, note: 'Summit station, 48 m platform, one departure board.' },
  { id: 'hgr', name: 'Hohler Grat', elev: 2100, km: 74.0, side: 'up', major: true, note: 'North portal. The line ends at the tunnel mouth.' },
];

export const STATION = Object.fromEntries(STATIONS.map((s) => [s.id, s]));

/* Service types used by chips, tags and the board. */
export const TYPES = {
  sleeper: { label: 'Sleeper', color: 'emerald' },
  panorama: { label: 'Panorama', color: 'ice' },
  express: { label: 'Express', color: 'amber' },
  local: { label: 'Local', color: 'steel' },
  dining: { label: 'Dining', color: 'amber' },
};

/* The 16 alpine segments and sleeper routes. */
export const ROUTES = [
  {
    code: 'KX 01', name: 'Kestrel Night Sleeper', from: 'vey', to: 'ksp', type: 'sleeper',
    hours: 11.7, nights: 1, fare: 320, grade: 4.2, tunnels: 11,
    stops: ['vey', 'bra', 'san', 'och', 'tal', 'alp', 'gra', 'wol', 'fje', 'ros', 'sil', 'ksp'],
    note: 'The long one. Board at 23:40, wake above the cloud at 1,868 m, take breakfast as the summit comes in.',
  },
  {
    code: 'KX 02', name: 'Panorama Day', from: 'vey', to: 'hgr', type: 'panorama',
    hours: 6.2, nights: 0, fare: 148, grade: 4.4, tunnels: 9,
    stops: ['vey', 'san', 'tal', 'gra', 'wol', 'fje', 'ros', 'sil', 'ksp', 'hgr'],
    note: 'Glass-roofed coach, eight stops, and the whole 1,688 m climb in daylight. Runs on clear days only.',
  },
  {
    code: 'KX 03', name: 'Glacier Spur', from: 'san', to: 'sil', type: 'panorama',
    hours: 4.4, nights: 0, fare: 118, grade: 4.8, tunnels: 6,
    stops: ['san', 'och', 'tal', 'alp', 'gra', 'wol', 'fje', 'sil'],
    note: 'The steepest regular passenger working on the line, with a 4.8% rack section above Grauhof.',
  },
  {
    code: 'KX 04', name: 'Blizzard Shuttle', from: 'och', to: 'wol', type: 'local',
    hours: 2.8, nights: 0, fare: 46, grade: 3.6, tunnels: 3,
    stops: ['och', 'tal', 'alp', 'gra', 'wol'],
    note: 'Six cars, no reservations, and the only service that will run in a full closure.',
  },
  {
    code: 'KX 05', name: 'Kestrel Express', from: 'vey', to: 'ksp', type: 'express',
    hours: 5.1, nights: 0, fare: 132, grade: 4.2, tunnels: 12,
    stops: ['vey', 'san', 'tal', 'gra', 'fje', 'sil', 'ksp'],
    note: 'Four stops, 78 km, no dawdling. Engine 2101 usually takes it up.',
  },
  {
    code: 'KX 06', name: 'Frostline Sleeper', from: 'bra', to: 'hgr', type: 'sleeper',
    hours: 9.3, nights: 1, fare: 286, grade: 4.6, tunnels: 10,
    stops: ['bra', 'san', 'och', 'tal', 'alp', 'gra', 'wol', 'fje', 'ros', 'hgr'],
    note: 'Boards late at Brannoch and picks up the mail at Ochenreut. Twin compartments and one dining car.',
  },
  {
    code: 'KX 07', name: 'Talvane Loop', from: 'tal', to: 'tal', type: 'local',
    hours: 3.7, nights: 0, fare: 54, grade: 2.9, tunnels: 2,
    stops: ['tal', 'alp', 'gra', 'wol', 'gra', 'alp', 'tal'],
    note: 'Out along the lake, up the gallery, back down the same rails. Cheapest way to see the snow line.',
  },
  {
    code: 'KX 08', name: 'Morra Halt', from: 'alp', to: 'gra', type: 'local',
    hours: 1.6, nights: 0, fare: 28, grade: 3.1, tunnels: 1,
    stops: ['alp', 'gra', 'wol', 'gra'],
    note: 'Dairy service. Two coaches, milk churns in the van, and a guard who knows every farm by name.',
  },
  {
    code: 'KX 09', name: 'Starlight Sleeper', from: 'vey', to: 'fje', type: 'sleeper',
    hours: 7.9, nights: 1, fare: 244, grade: 4.0, tunnels: 8,
    stops: ['vey', 'bra', 'san', 'tal', 'alp', 'gra', 'wol', 'fje'],
    note: 'Lights out at Sankt Ull. The observation bay stays open all night on the summit side.',
  },
  {
    code: 'KX 10', name: 'Summit Cable Rail', from: 'ros', to: 'hgr', type: 'panorama',
    hours: 1.2, nights: 0, fare: 62, grade: 8.4, tunnels: 1,
    stops: ['ros', 'ksp', 'hgr'],
    note: 'The only cable-hauled section open to passengers. 84% gradient on the final 900 m.',
  },
  {
    code: 'KX 11', name: 'Snowdrift Local', from: 'vey', to: 'och', type: 'local',
    hours: 1.9, nights: 0, fare: 26, grade: 2.4, tunnels: 0,
    stops: ['vey', 'bra', 'san', 'och'],
    note: 'Commuter working for the valley. Runs hourly until 01:10, then again at 05:00.',
  },
  {
    code: 'KX 12', name: 'Kettle & Cream Dining', from: 'wol', to: 'ros', type: 'dining',
    hours: 2.1, nights: 0, fare: 88, grade: 4.1, tunnels: 5,
    stops: ['wol', 'fje', 'ros'],
    note: 'Two hours, one sitting, five courses. The slowest scheduled 15 km on the network and worth it.',
  },
  {
    code: 'KX 13', name: 'Silberkehre Nightline', from: 'sil', to: 'vey', type: 'sleeper',
    hours: 8.5, nights: 1, fare: 262, grade: 4.2, tunnels: 9,
    stops: ['sil', 'ros', 'fje', 'wol', 'gra', 'alp', 'tal', 'och', 'san', 'vey'],
    note: 'Downhill all the way, in theory. Four berths, no lounge, and the quietest compartments on the line.',
  },
  {
    code: 'KX 14', name: 'Fjellund Milk Run', from: 'fje', to: 'bra', type: 'local',
    hours: 6.8, nights: 0, fare: 72, grade: 3.8, tunnels: 7,
    stops: ['fje', 'wol', 'gra', 'alp', 'tal', 'och', 'san', 'bra'],
    note: 'Stops wherever someone waves. Bring a flask; there is no buffet south of Fjellund.',
  },
  {
    code: 'KX 15', name: 'Hohler Grat Dawn', from: 'ksp', to: 'hgr', type: 'express',
    hours: 0.9, nights: 0, fare: 44, grade: 5.1, tunnels: 1,
    stops: ['ksp', 'hgr'],
    note: 'Nine minutes through the north portal. Leaves at first light, weather permitting.',
  },
  {
    code: 'KX 16', name: 'Veyra Night Shuttle', from: 'vey', to: 'alp', type: 'dining',
    hours: 3.2, nights: 0, fare: 68, grade: 3.3, tunnels: 4,
    stops: ['vey', 'bra', 'san', 'och', 'tal', 'alp'],
    note: 'Late supper service from the low valley to the dairy halt. Kitchen closes at Talvane.',
  },
];

export const ROUTE = Object.fromEntries(ROUTES.map((r) => [r.code, r]));

/* Tonight at Veyra Nord — the six services on the hero board.
   offsets are minutes from the moment the page is opened. */
export const BOARD = [
  { code: 'KX 01', to: 'ksp', platform: 4, offset: 34, cars: 9, stand: 'A' },
  { code: 'KX 09', to: 'fje', platform: 2, offset: 69, cars: 7, stand: 'B' },
  { code: 'KX 02', to: 'hgr', platform: 3, offset: 106, cars: 8, stand: 'A' },
  { code: 'KX 05', to: 'ksp', platform: 6, offset: 241, cars: 6, stand: 'C' },
  { code: 'KX 11', to: 'och', platform: 1, offset: 322, cars: 3, stand: 'B' },
  { code: 'KX 16', to: 'alp', platform: 5, offset: 452, cars: 5, stand: 'A' },
];

/* Status per season: [blizzard, starlight] */
export const BOARD_STATUS = [
  { blizzard: 'boarding', starlight: 'boarding' },
  { blizzard: 'ontime', starlight: 'ontime' },
  { blizzard: 'delayed', starlight: 'ontime' },
  { blizzard: 'ontime', starlight: 'ontime' },
  { blizzard: 'delayed', starlight: 'ontime' },
  { blizzard: 'ontime', starlight: 'ontime' },
];

export const STATUS_LABEL = {
  ontime: 'On time',
  boarding: 'Boarding',
  delayed: 'Delayed',
};

/* Sleeper cabins — used by cabins.html */
export const CABINS = [
  {
    id: 'bunk', name: 'Bunk Sleeper', price: 128, berth: '6 berths',
    desc: 'Curtained berth in a shared six-berth compartment. The classic night train, unchanged since 1968 except for the reading lights.',
    plan: 'bunk', includes: ['Curtained berth', 'Washroom at coach end', 'Luggage shelf', 'Ladder to upper'],
  },
  {
    id: 'twin', name: 'Twin Compartment', price: 196, berth: '2 berths',
    desc: 'A whole compartment for two, with a washbasin, a folding table and a window wide enough to watch the gallery go past.',
    plan: 'twin', includes: ['Two lower berths', 'Washbasin', 'Folding table', 'Window bay'],
  },
  {
    id: 'suite', name: 'Panorama Suite', price: 348, berth: '2 berths',
    desc: 'The end compartment of the panorama car: private window bay, en-suite shower and a door that opens onto the observation deck.',
    plan: 'suite', includes: ['Private window bay', 'En-suite shower', 'Lounge access', 'Deck door'],
  },
  {
    id: 'pod', name: 'Solo Pod', price: 96, berth: '1 berth',
    desc: 'A single pod with a full-length bed, privacy screen and enough shelf for one bag. Booked by people who sleep well on trains.',
    plan: 'pod', includes: ['Single bed', 'Privacy screen', 'USB + reading light', 'Shared washroom'],
  },
];

export const EXTRAS = [
  { id: 'lounge', name: 'Panorama Lounge', price: 34, desc: 'Seats, maps and a bar at the rear of the train. Open 06:00–01:00.' },
  { id: 'breakfast', name: 'Breakfast Car', price: 19, desc: 'Served from 06:40 above the snow line. Bread, cheese, coffee, no menu.' },
];

/* Dining car — telemetry carousel */
export const DISHES = [
  { n: 'Barley broth, smoked cheese', course: 'First', serve: '18:40', car: 'Kettle & Cream', line: 'Barley, cream, a spoon of smoked cheese from Alpe Morra.' },
  { n: 'Rye-crusted arctic char', course: 'Main', serve: '19:10', car: 'Kettle & Cream', line: 'Char from the lake at Talvane, rye crust, brown butter.' },
  { n: 'Alpine mushroom tart', course: 'Main', serve: '19:10', car: 'Kettle & Cream', line: 'Wild mushrooms under the gallery, thyme, a little hard cheese.' },
  { n: 'Black bread, brown butter', course: 'Side', serve: 'All sittings', car: 'Kettle & Cream', line: 'Baked in Sankt Ull at noon. Served warm until it runs out.' },
  { n: 'Cloudberry cream', course: 'Sweet', serve: '19:40', car: 'Kettle & Cream', line: 'Cloudberry, cream, nothing else. Only while the season lasts.' },
];

export const SEASON_COPY = {
  blizzard: {
    label: 'Winter blizzard',
    wx: 'Heavy snow · −9 °C at Veyra · −18 °C summit',
    note: 'Two services delayed, north portal on snow clearing.',
    snowline: 1400,
  },
  starlight: {
    label: 'Clear starlight',
    wx: 'Clear · −14 °C at Veyra · −26 °C summit',
    note: 'All services running to timetable. Aurora visible above 1,600 m.',
    snowline: 1520,
  },
};
