/* Kuroda Robotics — site content.
   All vessels, sites, dives and prices are fictional demo content. */

export const FLEET = [
  { id: 'KR-110', name: 'Suzume', chassis: 'inspection', klass: 'Inspection',
    depth: 3000, payload: 45, endurance: 62, thrusters: 4, serial: 'A-1104', year: 2021,
    status: 'Ready', accent: false, arm: false,
    blurb: 'A 38 kg eyeball with a fibre tether. Built for riser intervals, hull plate seams and anything that needs a second look before the diver goes in.' },
  { id: 'KR-114', name: 'Hadal', chassis: 'intervention', klass: 'Intervention',
    depth: 6000, payload: 320, endurance: 52, thrusters: 6, serial: 'B-1141', year: 2024,
    status: 'On charter', accent: false, arm: true,
    blurb: 'Our flagship 6,000 m intervention vehicle: twin seven-function manipulators, 320 kg tool basket, and a hydraulic package rated to 600 bar.' },
  { id: 'KR-121', name: 'Tsubame', chassis: 'inspection', klass: 'Inspection',
    depth: 2000, payload: 30, endurance: 48, thrusters: 4, serial: 'A-1212', year: 2022,
    status: 'Ready', accent: true, arm: false,
    blurb: 'Short-hull inspection platform for confined penstocks and intake tunnels. Flies nose-down at 90° with a 250 mm ducted prop.' },
  { id: 'KR-208', name: 'Amagumo', chassis: 'work', klass: 'Work-class',
    depth: 4000, payload: 250, endurance: 40, thrusters: 6, serial: 'C-2080', year: 2019,
    status: 'Refit', accent: false, arm: true,
    blurb: 'The workhorse airframe: 2.7 m frame, 250 kg payload, tool basket, torque tool and a five-function arm. Currently in refit for a new sonar head.' },
  { id: 'KR-212', name: 'Ooyodo', chassis: 'work', klass: 'Work-class',
    depth: 6000, payload: 300, endurance: 44, thrusters: 6, serial: 'C-2124', year: 2023,
    status: 'Ready', accent: true, arm: true,
    blurb: 'Deep-rated work-class with a 6,000 m pressure hull and a fibre-optic telemetry link. Built for trench work where the riser cannot reach.' },
  { id: 'KR-233', name: 'Shirakumo', chassis: 'work', klass: 'Work-class',
    depth: 3500, payload: 220, endurance: 38, thrusters: 6, serial: 'C-2331', year: 2020,
    status: 'On charter', accent: false, arm: true,
    blurb: 'Deck-space efficient work-class vehicle for 3,500 m manifolds. Fits a 12 ft container and launches from an A-frame in 18 minutes.' },
  { id: 'KR-301', name: 'Nagisa', chassis: 'survey', klass: 'Survey',
    depth: 1500, payload: 25, endurance: 30, thrusters: 5, serial: 'D-3016', year: 2022,
    status: 'Ready', accent: false, arm: false,
    blurb: 'Spherical survey frame with a nine-beam multibeam and 24 MP still camera. Hovers dead still in 0.4 knots of current.' },
  { id: 'KR-307', name: 'Umino', chassis: 'survey', klass: 'Survey',
    depth: 3000, payload: 40, endurance: 34, thrusters: 5, serial: 'D-3073', year: 2024,
    status: 'Ready', accent: true, arm: false,
    blurb: 'Back-arc survey platform with a sub-bottom profiler and laser scale. Used on the Izu-Ogasawara transects every spring.' },
  { id: 'KR-402', name: 'Kite', chassis: 'glider', klass: 'Autonomous',
    depth: 6000, payload: 12, endurance: 168, thrusters: 0, serial: 'E-4028', year: 2023,
    status: 'On charter', accent: true, arm: false,
    blurb: 'Buoyancy glider with a 6,000 m hull and 168-hour mission endurance. Flies a sawtooth to 1,000 m and phones home through the Iridium window.' },
  { id: 'KR-405', name: 'Albatross', chassis: 'glider', klass: 'Autonomous',
    depth: 4000, payload: 10, endurance: 192, thrusters: 0, serial: 'E-4051', year: 2021,
    status: 'Ready', accent: false, arm: false,
    blurb: 'Long-endurance glider with a 900 km range. No thrusters, no tether, no ship: launch it and collect it eight days later.' },
  { id: 'KR-501', name: 'Tako', chassis: 'crawler', klass: 'Resident',
    depth: 3000, payload: 80, endurance: 720, thrusters: 0, serial: 'R-5019', year: 2022,
    status: 'Deployed', accent: false, arm: true,
    blurb: 'Resident crawler that lives on a 300 m rail at the Kashima diffuser. Thirty days on station, tracks the outfall, comes home on a fibre drop.' },
  { id: 'KR-508', name: 'Isopod', chassis: 'crawler', klass: 'Resident',
    depth: 6000, payload: 120, endurance: 960, thrusters: 0, serial: 'R-5082', year: 2025,
    status: 'Deployed', accent: true, arm: true,
    blurb: 'Six-thousand-metre crawler with a 40-day battery and a trench-rated arm. Currently parked beside the Nankai observatory junction box.' },
  { id: 'KR-612', name: 'Hayabusa', chassis: 'intervention', klass: 'Intervention',
    depth: 4500, payload: 280, endurance: 46, thrusters: 6, serial: 'B-6127', year: 2021,
    status: 'Ready', accent: false, arm: true,
    blurb: 'Intervention vehicle with a 2.1 m stroke torque tool and a class-4 hydraulic cutter. The hull was rebuilt after a 900 m free-fall in 2023.' },
  { id: 'KR-618', name: 'Kestrel', chassis: 'intervention', klass: 'Intervention',
    depth: 6000, payload: 340, endurance: 50, thrusters: 6, serial: 'B-6184', year: 2025,
    status: 'On charter', accent: true, arm: true,
    blurb: 'Newest hull in the yard. 340 kg payload, twin manipulators, and a fibre multiplexer that carries four 4K cameras and a 600 W LED array.' },
  { id: 'KR-702', name: 'Minnow', chassis: 'inspection', klass: 'Inspection',
    depth: 1000, payload: 18, endurance: 26, thrusters: 4, serial: 'A-7022', year: 2020,
    status: 'Ready', accent: true, arm: false,
    blurb: 'One-person deployable inspection micro-ROV. 14 kg, 26 minutes on a hot swap, and a 1,000 m tether on a shoulder reel.' },
  { id: 'KR-709', name: 'Pike', chassis: 'inspection', klass: 'Inspection',
    depth: 2500, payload: 34, endurance: 44, thrusters: 4, serial: 'A-7093', year: 2024,
    status: 'Refit', accent: false, arm: false,
    blurb: 'Slim inspection vehicle for jacket legs and J-tubes. Six-axis station keeping, 34 kg payload, and a cleaning brush on the tool rail.' }
];

export const CLASSES = ['All units', 'Inspection', 'Work-class', 'Intervention', 'Autonomous', 'Resident', 'Survey'];

export const MISSIONS = [
  { id: 'D-2026-041', site: 'Yonaguni vent field', unit: 'KR-114', depth: 1480, hours: 41, year: 2026, task: 'Thermal probe placement', chassis: 'intervention' },
  { id: 'D-2026-028', site: 'Sagami Bay pipeline span', unit: 'KR-618', depth: 940, hours: 26, year: 2026, task: 'Free-span survey', chassis: 'intervention' },
  { id: 'D-2025-196', site: 'Nankai trough observatory', unit: 'KR-508', depth: 3860, hours: 240, year: 2025, task: 'Resident junction service', chassis: 'crawler' },
  { id: 'D-2025-133', site: 'Kashima outfall diffuser', unit: 'KR-501', depth: 62, hours: 9, year: 2025, task: 'Plume mapping', chassis: 'crawler' },
  { id: 'D-2025-088', site: 'Kuroshio front transect', unit: 'KR-402', depth: 1200, hours: 168, year: 2025, task: 'Sawtooth CTD chain', chassis: 'glider' },
  { id: 'D-2024-254', site: 'Izu-Ogasawara back-arc', unit: 'KR-307', depth: 2100, hours: 33, year: 2024, task: 'Multibeam + sub-bottom', chassis: 'survey' }
];

export const STRATA = [
  { name: 'Sunlight', from: 0, to: 200, temp: '21.4', note: 'Working light, mixed layer, most hull inspections.' },
  { name: 'Twilight', from: 200, to: 1000, temp: '8.2', note: 'Last blue. Camera gain climbs past 400 m.' },
  { name: 'Midnight', from: 1000, to: 4000, temp: '4.1', note: 'No daylight. Sonar and floodlight only.' },
  { name: 'Abyssal', from: 4000, to: 6000, temp: '1.6', note: 'Our rated floor. 601 bar on the hull.' }
];

export const DIVES = [
  {
    ref: 'D-2026-041', site: 'Yonaguni vent field', unit: 'KR-114 Hadal',
    date: '18 Nov 2026', depth: '1,480 m', bottom: '9 h 12 m', temp: '3.8 °C',
    profile: [4, 10, 26, 52, 78, 92, 96, 88, 74, 60, 44, 28, 14, 6],
    note: 'Placed three thermal probes across the Shiro plume and recovered the 2024 logger. Vent outlet measured 312 °C; the probe frame held at 1.4 °C ambient.'
  },
  {
    ref: 'D-2026-028', site: 'Sagami Bay pipeline span', unit: 'KR-618 Kestrel',
    date: '04 Nov 2026', depth: '940 m', bottom: '6 h 40 m', temp: '4.6 °C',
    profile: [6, 18, 40, 62, 84, 90, 86, 78, 66, 54, 38, 22, 12, 5],
    note: 'Eight-span run with the laser scale. The 34 m free span at KP 12.4 grew 40 mm since the March survey; the client put a clamp on the 2027 plan.'
  },
  {
    ref: 'D-2025-196', site: 'Nankai trough observatory', unit: 'KR-508 Isopod',
    date: '22 Sep 2025', depth: '3,860 m', bottom: '40 days', temp: '1.9 °C',
    profile: [8, 24, 48, 70, 88, 94, 92, 90, 88, 86, 84, 82, 80, 76],
    note: 'Resident deployment on the junction box rail. 61 connector mate cycles, zero faults, recovered on the fibre drop with 22 % battery left.'
  },
  {
    ref: 'D-2025-133', site: 'Kashima outfall diffuser', unit: 'KR-501 Tako',
    date: '11 Jul 2025', depth: '62 m', bottom: '9 h 05 m', temp: '17.2 °C',
    profile: [12, 30, 54, 68, 74, 70, 62, 58, 52, 46, 40, 32, 24, 16],
    note: 'Plume mapping on the north diffuser. Salinity front held 40 m off the port array; the crawler walked the rail twice and returned to the dock unaided.'
  },
  {
    ref: 'D-2025-088', site: 'Kuroshio front transect', unit: 'KR-402 Kite',
    date: '03 Jun 2025', depth: '1,200 m', bottom: '7 days', temp: '9.4 °C',
    profile: [10, 26, 48, 64, 80, 90, 94, 90, 78, 64, 48, 32, 18, 8],
    note: 'Glider transect across the front, 148 sawtooth profiles to 1,000 m. Two Iridium windows lost to sea state; all science payloads recovered intact.'
  }
];

export const SITES = [
  { id: 'sagami', name: 'Sagami Bay pipeline corridor', depth: '30–1,200 m', transfer: '2 h from Yokosuka', rate: '¥1.84M', dayRate: 1840000, per: 'day' },
  { id: 'nankai', name: 'Nankai trough observatory', depth: '3,800–4,200 m', transfer: '14 h from Yokosuka', rate: '¥3.10M', dayRate: 3100000, per: 'day' },
  { id: 'yonaguni', name: 'Yonaguni vent field', depth: '1,300–1,600 m', transfer: '38 h from Yokosuka', rate: '¥3.65M', dayRate: 3650000, per: 'day' }
];

export const VESSELS = [
  { id: 'hadal', name: 'KR-114 Hadal', klass: 'Intervention · 6,000 m', payload: '320 kg', note: 'Twin 7-function arms, fibre mux' },
  { id: 'ooyodo', name: 'KR-212 Ooyodo', klass: 'Work-class · 6,000 m', payload: '300 kg', note: 'Tool basket, torque tool' },
  { id: 'umino', name: 'KR-307 Umino', klass: 'Survey · 3,000 m', payload: '40 kg', note: 'Multibeam, sub-bottom, laser scale' }
];

export const ADDONS = [
  { id: 'arm', name: '7-Function manipulator', price: 240000, desc: 'Hydraulic arm with force feedback. Adds 2.4 h to the mobilisation.' },
  { id: 'usbl', name: 'USBL beacon', price: 180000, desc: 'Sub-metre acoustic positioning with a hull-mounted transceiver.' }
];

export const ACCORDION = [
  {
    q: 'What is included in a charter day?',
    a: 'One vehicle, one pilot, one technician, mobilisation and demobilisation inside the port, 12 hours of dive clock, and a raw data handover within 24 hours of recovery. The day starts when the vehicle leaves the deck, not when the ship leaves the quay.'
  },
  {
    q: 'How far ahead do you need the site coordinates?',
    a: 'Ten working days for a shelf or slope job, four weeks for anything past 3,000 m. We need the datum, the seabed classification and any acoustic noise sources on site. Late coordinates push the mobilisation, not the weather window.'
  },
  {
    q: 'What happens when the weather turns?',
    a: 'We hold for sea state 4 and below, current under 1.2 knots at the vehicle depth. Held days are billed at 30 % of the day rate. The pilot calls the hold; the client can call the abort, and the abort is free before the vehicle is wet.'
  },
  {
    q: 'Can you fly from our vessel instead of yours?',
    a: 'Yes. We ship the vehicle in a 12 ft container with a launch frame and two crew. Your deck needs 4 m of clear aft space, 440 V three-phase power and a working A-frame or crane rated to 2.5 t.'
  },
  {
    q: 'Who owns the data and the footage?',
    a: 'You do. We keep a copy for 24 months for warranty and re-processing, then delete it. Survey lines, video and stills are delivered in the formats your GIS already reads.'
  }
];
