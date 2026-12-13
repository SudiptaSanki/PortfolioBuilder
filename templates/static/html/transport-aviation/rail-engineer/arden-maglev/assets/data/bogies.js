/* Arden Maglev — bogie library data.
   Sixteen service units on the Veyra–Arden corridor and its depots. */

export const FAMILIES = [
  { id: 'all', label: 'All units' },
  { id: 'levitation', label: 'Levitation' },
  { id: 'guidance', label: 'Guidance' },
  { id: 'propulsion', label: 'Propulsion' },
  { id: 'cryogenic', label: 'Cryogenic' },
  { id: 'hybrid', label: 'Hybrid' },
];

export const BOGIES = [
  {
    id: 'AB-01', name: 'Arden Lift Truck A1', family: 'levitation', short: 'Lift truck',
    lift: 640, gap: 15.0, current: 4.2, temp: 4.21, coils: 24, mass: 8.4,
    corridor: 'Veyra–Arden', year: 2029, note: 'The reference truck. Eight superconducting lift coils in four cryostats, sized for a 38-tonne car body at 580 km/h.',
    art: { kind: 'side', rows: 2, pads: 4, skirt: true, nose: true },
  },
  {
    id: 'AB-02', name: 'Arden Lift Truck A2', family: 'levitation', short: 'Lift truck',
    lift: 680, gap: 14.8, current: 4.4, temp: 4.22, coils: 28, mass: 8.7,
    corridor: 'Veyra–Arden', year: 2030, note: 'Longer coil pitch and a stiffer belly plate for the Sel Basin crosswind section. Runs paired with AB-01.',
    art: { kind: 'side', rows: 3, pads: 4, skirt: true, nose: true },
  },
  {
    id: 'AB-03', name: 'Hollin Guidance Frame G1', family: 'guidance', short: 'Guidance frame',
    lift: 240, gap: 15.1, current: 2.1, temp: 4.24, coils: 12, mass: 5.1,
    corridor: 'Hollin Tunnel', year: 2028, note: 'Lateral-only frame. Four side magnets hold the truck to the guideway centreline through the 4.2 km Hollin bore.',
    art: { kind: 'end', rows: 2, pads: 2, skirt: false, nose: false },
  },
  {
    id: 'AB-04', name: 'Hollin Guidance Frame G2', family: 'guidance', short: 'Guidance frame',
    lift: 260, gap: 15.1, current: 2.3, temp: 4.23, coils: 14, mass: 5.3,
    corridor: 'Hollin Tunnel', year: 2029, note: 'G2 adds a passive damper ring around each side magnet, cutting lateral oscillation after tunnel portals by 31%.',
    art: { kind: 'end', rows: 3, pads: 2, skirt: false, nose: false },
  },
  {
    id: 'AB-05', name: 'Veyra Stator Carriage S1', family: 'propulsion', short: 'Stator carriage',
    lift: 180, gap: 15.2, current: 1.6, temp: 4.25, coils: 8, mass: 6.0,
    corridor: 'Veyra viaduct', year: 2028, note: 'Linear synchronous motor carriage. Stator blocks are bonded to the underside; thrust is reacted entirely through the air gap.',
    art: { kind: 'plan', rows: 2, pads: 0, skirt: false, nose: false },
  },
  {
    id: 'AB-06', name: 'Veyra Stator Carriage S2', family: 'propulsion', short: 'Stator carriage',
    lift: 190, gap: 15.2, current: 1.8, temp: 4.25, coils: 10, mass: 6.2,
    corridor: 'Veyra viaduct', year: 2029, note: 'Wider stator bed for the 6.3 MN departure boost out of Veyra Terminal. Copper is nitrogen-cooled, not superconducting.',
    art: { kind: 'plan', rows: 3, pads: 0, skirt: false, nose: false },
  },
  {
    id: 'AB-07', name: 'Cryostat Quad C1', family: 'cryogenic', short: 'Cryostat module',
    lift: 520, gap: 15.0, current: 3.9, temp: 4.21, coils: 32, mass: 9.8,
    corridor: 'Arden depot', year: 2027, note: 'Four 340 mm dewars on one frame. The oldest unit still in service and the one every new cryostat is bench-marked against.',
    art: { kind: 'cryo', rows: 2, pads: 2, skirt: false, nose: false },
  },
  {
    id: 'AB-08', name: 'Cryostat Twin C2', family: 'cryogenic', short: 'Cryostat module',
    lift: 480, gap: 15.0, current: 3.6, temp: 4.22, coils: 20, mass: 7.6,
    corridor: 'Arden depot', year: 2030, note: 'Half-length dewar pair for depot moves and coupling tests. Zero-boil-off in static hold for 71 hours.',
    art: { kind: 'cryo', rows: 1, pads: 2, skirt: false, nose: false },
  },
  {
    id: 'AB-09', name: 'Hybrid Bogie H1', family: 'hybrid', short: 'Hybrid bogie',
    lift: 700, gap: 14.9, current: 4.8, temp: 4.20, coils: 36, mass: 11.2,
    corridor: 'Sel Basin', year: 2031, note: 'Lift and guidance coils share one cryostat block. Fewer penetrations, 240 kg lighter than the A-series pair it replaces.',
    art: { kind: 'side', rows: 3, pads: 6, skirt: true, nose: true },
  },
  {
    id: 'AB-10', name: 'Hybrid Bogie H2', family: 'hybrid', short: 'Hybrid bogie',
    lift: 720, gap: 14.7, current: 5.0, temp: 4.19, coils: 36, mass: 11.4,
    corridor: 'Sel Basin', year: 2032, note: 'H2 carries the corridor record: 4.82 T peak flux at 580 km/h, gap held to ±0.08 mm over a 12 km run.',
    art: { kind: 'side', rows: 4, pads: 6, skirt: true, nose: true },
  },
  {
    id: 'AB-11', name: 'Docking Truck D1', family: 'levitation', short: 'Docking truck',
    lift: 300, gap: 18.5, current: 1.4, temp: 4.26, coils: 10, mass: 5.9,
    corridor: 'Arden depot', year: 2028, note: 'Low-speed docking truck. A deliberately wider 18.5 mm gap absorbs platform misalignment under 2.5 km/h approach.',
    art: { kind: 'end', rows: 1, pads: 4, skirt: false, nose: true },
  },
  {
    id: 'AB-12', name: 'Switch Span W1', family: 'guidance', short: 'Switch span',
    lift: 360, gap: 15.3, current: 2.6, temp: 4.27, coils: 16, mass: 7.2,
    corridor: 'Veyra–Arden', year: 2029, note: 'Mounts the moving guideway blade at the Hollin crossover. Carries its own cryo loop so the switch stays cold while it swings.',
    art: { kind: 'plan', rows: 4, pads: 2, skirt: false, nose: false },
  },
  {
    id: 'AB-13', name: 'Freight Truck F1', family: 'levitation', short: 'Freight truck',
    lift: 860, gap: 14.6, current: 5.6, temp: 4.20, coils: 40, mass: 13.6,
    corridor: 'Hollin freight spur', year: 2030, note: 'Heaviest truck on the line. Ballast runs at 240 km/h; the gap does not care how tall the cargo is.',
    art: { kind: 'side', rows: 4, pads: 8, skirt: true, nose: false },
  },
  {
    id: 'AB-14', name: 'Freight Truck F2', family: 'propulsion', short: 'Freight truck',
    lift: 810, gap: 14.7, current: 5.3, temp: 4.21, coils: 30, mass: 12.9,
    corridor: 'Hollin freight spur', year: 2031, note: 'Freight stator truck with doubled motor blocks for the 6% spur grade. Regenerative braking returns 38% of climb energy.',
    art: { kind: 'plan', rows: 5, pads: 0, skirt: false, nose: false },
  },
  {
    id: 'AB-15', name: 'Instrument Cart I1', family: 'hybrid', short: 'Instrument cart',
    lift: 120, gap: 15.0, current: 0.9, temp: 4.24, coils: 4, mass: 2.4,
    corridor: 'Veyra–Arden', year: 2032, note: 'The small cart that measures the corridor. Twin optical gap sensors, flux probes and an eddy-current brake rig, all on four lift pads.',
    art: { kind: 'end', rows: 1, pads: 2, skirt: false, nose: true },
  },
  {
    id: 'AB-16', name: 'Test Rig T1', family: 'cryogenic', short: 'Test rig',
    lift: 90, gap: 22.0, current: 0.7, temp: 9.60, coils: 2, mass: 1.9,
    corridor: 'Arden test guideway', year: 2026, note: 'Bench rig. Runs deliberately warm at 9.6 K to find where flux pinning lets go — the number that sets every safety margin on the line.',
    art: { kind: 'cryo', rows: 1, pads: 0, skirt: false, nose: false },
  },
];

export const SWITCH_STATES = [
  {
    id: 'straight', label: 'Straight', blade: 0.0, lock: 'engaged',
    note: 'Blade seated on the through rail. Continuous cryo loop, 580 km/h permitted.',
  },
  {
    id: 'diverging', label: 'Diverging', blade: 2.4, lock: 'released',
    note: 'Blade swung 2.4 m to the Hollin spur. Through speed limited to 240 km/h while the crossover is cold.',
  },
  {
    id: 'locked', label: 'Locked out', blade: 2.4, lock: 'pinned',
    note: 'Maintenance lock. Blade pinned, cryo loop isolated, corridor control holds all traffic at Veyra.',
  },
];
