// World layout for Camille Beauregard's light-table desk.
// x → right, z → down-screen, y → up off the desk (camera looks down, up = (0, 0, -1)).
// Two compositions: landscape (default) and portrait (props pulled into a tall frame).

export const LAYOUT = {
  desk: { cx: 0.05, cz: 0.1, halfW: 9.3, halfH: 5.85, tiltDeg: 12, fov: 35 },
  deskPortrait: { cx: 0.0, cz: 1.15, halfW: 5.6, halfH: 5.0, tiltDeg: 9, fov: 35 },

  table: {
    x: 0.1,
    z: 0.36,
    w: 8.5,
    d: 4.46,
    h: 0.36,
    glassW: 7.66,
    glassD: 3.62,
    glassY: 0.372,
    colX: [-2.76, -0.92, 0.92, 2.76],
    rowZ: [-0.71, 0.71],
    mountW: 1.56,
    mountD: 1.12,
    sqMount: 1.14,
    mountT: 0.05,
    winW: 1.3,
    winH: 0.8667,
    sqWin: 0.97,
    power: { x: 3.2, z: -1.54 },
  },

  loupe: { lensR: 0.72, ringOuter: 0.9, y: 0.47, zoom: 2.5, handleAng: 0.86 },

  camera: { x: -7.12, z: -3.98, rotY: -0.4 },
  cameraPortrait: { x: -0.72, z: -8.05, rotY: -0.34 },

  book: { x: 6.92, z: -0.42, w: 2.72, d: 3.62, blockW: 2.62, blockD: 3.5, blockH: 0.3, coverT: 0.085, hingeX: -1.36 },
  bookPortrait: { x: 2.5, z: 7.35 },
  bookPress: { x: 1.7, z: 0.42, y: 0.386 },

  canisters: { x: 6.62, z: 4.02 },
  canistersPortrait: { x: -1.75, z: 7.4 },
  pencil: { dx: -0.27, dz: 1.02, rotY: 0.235 },

  print: { x: 6.72, z: -4.12, rot: 0.05 },
  printPortrait: { x: 2.95, z: -5.45, rot: 0.08 },

  mounts: { x: -7.15, z: -0.25, rot: -0.12 },
  mountsPortrait: { x: 4.0, z: 4.95, rot: -0.16 },

  negStrip: [
    [-9.2, 3.35],
    [-8.0, 4.62],
    [-6.45, 4.25],
    [-5.3, 5.12],
    [-4.3, 5.6],
  ],
  negStripPortrait: [
    [-5.0, 3.85],
    [-3.85, 5.15],
    [-2.5, 4.65],
    [-1.25, 5.35],
    [-0.1, 5.65],
  ],
};

// Prop positions for the active orientation.
export function propsLayout(portrait) {
  const L = LAYOUT;
  if (!portrait) {
    return {
      desk: L.desk,
      camera: L.camera,
      book: L.book,
      canisters: L.canisters,
      print: L.print,
      mounts: L.mounts,
      negStrip: L.negStrip,
    };
  }
  return {
    desk: L.deskPortrait,
    camera: L.cameraPortrait,
    book: L.bookPortrait,
    canisters: L.canistersPortrait,
    print: L.printPortrait,
    mounts: L.mountsPortrait,
    negStrip: L.negStripPortrait,
  };
}

// Slide centre in table-local coordinates (table group origin at the table centre).
export function slideLocal(i) {
  const T = LAYOUT.table;
  return { x: T.colX[i % 4], z: T.rowZ[Math.floor(i / 4)] };
}

// Slide centre in world coordinates.
export function slideWorld(i) {
  const T = LAYOUT.table;
  const s = slideLocal(i);
  return { x: T.x + s.x, y: T.glassY + 0.03, z: T.z + s.z };
}

// World centre of the open-book spread and its half extents (for the Press overlay + camera).
export function spreadWorld() {
  const B = LAYOUT.bookPress;
  const anchorX = B.x + LAYOUT.book.hingeX;
  return { x: anchorX, y: B.y + 0.36, z: B.z, halfW: 2.66, halfD: 1.76 };
}
