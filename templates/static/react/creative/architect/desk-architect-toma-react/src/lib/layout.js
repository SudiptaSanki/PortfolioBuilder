// World layout for the drafting desk.
// x → right, z → down-screen, y → up off the cutting mat. 1 world unit ≈ 105 px at 1440×900.
// Two compositions: landscape (default) and portrait (props spread into a tall frame).

export const PALETTE = {
  desk: '#162332', // Blueprint Slate
  matLine: '#1D3550', // Cyan-blue cutting-mat grid
  matLineHi: '#255173',
  vellum: '#F2F4F7', // Vellum White
  brass: '#D4A84B', // Drafting Brass
  vermilion: '#E04A32', // Signal Vermilion
  ink: '#162332',
  cyan: '#7FB6D6',
  timber: '#B9895A',
  foam: '#F2F4F7',
  outerDesk: '#0F1A26',
  night: '#0B1420',
};

export const DESK_MAT = { w: 19.4, d: 11.9, r: 0.5 };

export const SHEET = {
  L: 6.0, // unrolled length along +x
  H: 4.2, // depth along z
  core: 0.25, // core radius
  spiral: 0.13, // paper thickness growth over the roll
  rollLen: 4.24,
};

export const LAYOUT = {
  desk: { cx: 0.15, cz: 0.14, halfW: 8.75, halfH: 4.82, tiltDeg: 12.5, fov: 36 },
  deskPortrait: { cx: 0.0, cz: 0.0, halfW: 3.05, halfH: 6.5, tiltDeg: 7.5, fov: 36 },

  lamp: { x: -6.85, z: -3.35, rotY: 0.06 },
  lampPortrait: { x: -2.2, z: -5.15, rotY: 0.1 },

  // bundle of three rolled drawings (roll axis along z), centre of the bundle
  bundle: { x: -4.7, z: -0.35, dx: [-0.84, 0.0, 0.84], rot: [-0.028, 0.012, 0.03] },
  bundlePortrait: { x: -1.6, z: 2.95, dx: [-0.84, 0.0, 0.84], rot: [-0.024, 0.016, 0.034] },

  // the blueprint reading stage lives far behind the desk (z = 40) on its own dark table,
  // so the unrolled sheet never collides with the props on the cutting mat.
  stage: { x: 0, z: 40, rollX: -SHEET.L / 2, park: [{ x: -1.95, z: 43.82, rotY: 0.07 }, { x: -0.62, z: 44.02, rotY: -0.05 }, { x: 0.72, z: 43.82, rotY: 0.09 }] },

  model: { x: 0.95, z: 0.1 },
  modelPortrait: { x: -0.1, z: -0.78 },
  modelBaseY: 0.26, // plinth height

  vellum: { x: 5.42, z: -2.62, rotY: 0.045, w: 2.86, d: 3.46 },
  vellumPortrait: { x: 1.18, z: -4.1, rotY: 0.05, w: 2.86, d: 3.46 },

  tools: { x: 5.35, z: 2.72, rotY: -0.03 },
  toolsPortrait: { x: 1.3, z: 2.5, rotY: -0.02 },

  card: { x: -5.12, z: 3.03, rotY: -0.055, w: 2.72, d: 1.66 },
  cardPortrait: { x: 0.95, z: 4.66, rotY: -0.03, w: 2.72, d: 1.66 },

  tSquare: { z: -4.78, x0: -8.7, x1: 4.1 },
  tSquarePortrait: { z: -6.25, x0: -2.95, x1: 2.95 },
  setSquare: { x: 2.75, z: 3.85, rotY: 0.32 },
  setSquarePortrait: { x: 2.45, z: 4.75, rotY: 0.25 },
  pencil: { x: 6.65, z: -0.95, rotY: -0.62 },
  pencilPortrait: { x: 2.62, z: -2.2, rotY: -1.2 },
};

// Prop positions for the active orientation (portrait < 0.82 aspect).
export function propsLayout(portrait) {
  const L = LAYOUT;
  return {
    portrait,
    desk: portrait ? L.deskPortrait : L.desk,
    lamp: portrait ? L.lampPortrait : L.lamp,
    bundle: portrait ? L.bundlePortrait : L.bundle,
    model: portrait ? L.modelPortrait : L.model,
    vellum: portrait ? L.vellumPortrait : L.vellum,
    tools: portrait ? L.toolsPortrait : L.tools,
    card: portrait ? L.cardPortrait : L.card,
    tSquare: portrait ? L.tSquarePortrait : L.tSquare,
    setSquare: portrait ? L.setSquarePortrait : L.setSquare,
    pencil: portrait ? L.pencilPortrait : L.pencil,
  };
}
