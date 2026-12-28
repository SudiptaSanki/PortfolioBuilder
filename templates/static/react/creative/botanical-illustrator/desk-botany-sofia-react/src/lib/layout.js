// World layout for the herbarium desk.
// x → right, z → down-screen, y → up off the desk. Two compositions: landscape and portrait.

export const PALETTE = {
  desk: '#1E2620', // Moss Slate
  deskDeep: '#141A15',
  sage: '#6F8F72', // Specimen Sage
  parchment: '#E6ECE7', // Pressed Parchment-Cool
  amber: '#C87D28', // Amber Glass
  brass: '#C2A25F', // Brass Caliper
  ink: '#2B302C', // Ink Charcoal
  oak: '#8A6644',
  oakDark: '#5B4330',
  oakLight: '#B08A5F',
  baize: '#3C4A3E',
  leaf: '#5E7C60',
  leafDry: '#7A8460',
};

export const DESK_PLANE = { w: 22.4, d: 14.9 };

export const PRESS = {
  w: 4.05, // outer footprint width (x)
  d: 4.95, // outer footprint depth (z)
  rail: 0.34, // frame rail thickness
  railH: 0.3,
  bedW: 3.25, // interior bed
  bedD: 4.15,
  bedY: 0.2,
  sheetW: 2.86,
  sheetD: 3.94,
  lidY: 0.60, // resting height of the closed lid centre
  lidThick: 0.15,
  openRise: 0.42, // extra height the lid lifts before swinging
  openAngle: 1.71, // ~98° hinge-back about the rear edge
  rodInsetX: 1.72,
  rodInsetZ: 2.11,
  rodTop: 0.64,
  nutRestY: 0.69,
  nutRise: 0.34,
};

export const NOTEBOOK = {
  w: 2.65,
  d: 3.45,
  coverT: 0.065,
  pagesT: 0.14,
  coverPivotY: 0.235,
  pageY: 0.196,
  openShiftX: -1.32, // centre of the open spread relative to the closed centre
};

export const TRAY = {
  w: 2.55,
  d: 3.2,
  // jar centres in tray-local coordinates (jar index 0..3)
  jars: [
    { x: -0.58, z: -0.98, h: 1.06, r: 0.4, kind: 'amber' },
    { x: 0.58, z: -0.98, h: 0.9, r: 0.4, kind: 'clear' },
    { x: -0.58, z: 0.04, h: 1.22, r: 0.38, kind: 'amber' },
    { x: 0.58, z: 0.04, h: 0.96, r: 0.4, kind: 'clear' },
  ],
  lensRest: { x: 0.05, z: 1.2, rot: -0.42 },
};

export const LAYOUT = {
  desk: { cx: -0.1, cz: 0.1, halfW: 8.75, halfH: 4.82, tiltDeg: 12.5, fov: 36 },
  deskPortrait: { cx: -0.05, cz: 0.0, halfW: 3.05, halfH: 7.1, tiltDeg: 7.5, fov: 36 },

  sunlamp: { x: -6.85, z: -3.3, rotY: 0.1 },
  sunlampPortrait: { x: -2.05, z: -5.15, rotY: 0.14 },

  press: { x: -0.2, z: -0.15 },
  pressPortrait: { x: -0.05, z: -0.45 },

  jars: { x: 5.45, z: -2.55, rotY: -0.04 },
  jarsPortrait: { x: 1.28, z: -4.45, rotY: -0.02 },

  notebook: { x: -5.25, z: 3.02, rotY: 0.045 },
  notebookPortrait: { x: -1.42, z: 4.05, rotY: 0.03 },

  tag: { x: 5.3, z: 2.9, rotY: -0.05 },
  tagPortrait: { x: 1.5, z: 4.45, rotY: -0.03 },

  pencil: { x: 6.55, z: 1.55, rotY: -0.5 },
  pencilPortrait: { x: 2.2, z: 3.05, rotY: -0.62 },

  paperStack: { x: 1.95, z: 3.62, rotY: 0.12 },
  paperStackPortrait: { x: 2.0, z: 2.82, rotY: 1.49 },
};

export function propsLayout(portrait) {
  const L = LAYOUT;
  return {
    portrait,
    desk: portrait ? L.deskPortrait : L.desk,
    sunlamp: portrait ? L.sunlampPortrait : L.sunlamp,
    press: portrait ? L.pressPortrait : L.press,
    jars: portrait ? L.jarsPortrait : L.jars,
    notebook: portrait ? L.notebookPortrait : L.notebook,
    tag: portrait ? L.tagPortrait : L.tag,
    pencil: portrait ? L.pencilPortrait : L.pencil,
    paperStack: portrait ? L.paperStackPortrait : L.paperStack,
  };
}

// World-space jar centres for the active orientation (used to park the magnifier).
export function jarWorld(L) {
  const c = Math.cos(L.jars.rotY);
  const s = Math.sin(L.jars.rotY);
  return TRAY.jars.map((j) => ({
    x: L.jars.x + j.x * c + j.z * s,
    z: L.jars.z - j.x * s + j.z * c,
    top: 0.1 + j.h + 0.1,
  }));
}
