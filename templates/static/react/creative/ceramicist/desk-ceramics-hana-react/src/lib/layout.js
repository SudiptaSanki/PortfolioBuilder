// World layout for the ceramicist's glaze workbench.
// x → right, z → down-screen, y → up off the desk. Two compositions: landscape and portrait.

export const PALETTE = {
  desk: '#292622', // Raw Clay Slate
  deskDeep: '#1b1916',
  celadon: '#7D9B91', // Celadon Ash
  oxblood: '#7C322E', // Oxblood Copper
  cobalt: '#2B4B7E', // Cobalt Slip
  bisque: '#CBBDA9', // Bisque Sand
  porcelain: '#ECEEEB', // Porcelain Frost
  walnut: '#6E5A48',
  walnutDark: '#463829',
  walnutLight: '#9A806A',
  kraft: '#C8B594',
  wax: '#6E2A27',
};

export const DESK_PLANE = { w: 22.4, d: 14.9 };

export const WHEEL = {
  headR: 1.5,
  headH: 0.44, // walnut head height (top at y = headH + 0.04)
  y: 0.04,
  vesselMaxR: 1.3,
  vesselMaxH: 2.45,
};

export const TILEBOARD = {
  w: 2.94,
  d: 2.26,
  cols: 3,
  rows: 4,
  frame: 0.16,
  tileW: 0.78,
  tileH: 0.4,
  // local centres of tiles 0..11 (row-major, top-left first)
  grid: { x0: -0.92, z0: -0.7, dx: 0.92, dz: 0.5 },
};

export function tileCenter(i) {
  const c = i % TILEBOARD.cols;
  const r = Math.floor(i / TILEBOARD.cols);
  return { x: TILEBOARD.grid.x0 + c * TILEBOARD.grid.dx, z: TILEBOARD.grid.z0 + r * TILEBOARD.grid.dz };
}

export const NOTEBOOK = {
  w: 2.65,
  d: 3.45,
  coverT: 0.065,
  pagesT: 0.14,
  coverPivotY: 0.235,
  pageY: 0.196,
  openShiftX: -1.32, // centre of the open spread relative to the closed centre
};

export const LAYOUT = {
  desk: { cx: -0.1, cz: 0.1, halfW: 8.75, halfH: 4.82, tiltDeg: 12.5, fov: 36 },
  deskPortrait: { cx: -0.05, cz: 0.0, halfW: 3.05, halfH: 7.1, tiltDeg: 7.5, fov: 36 },

  wheel: { x: -0.2, z: -0.15 },
  wheelPortrait: { x: -0.05, z: -1.25 },

  tiles: { x: 5.42, z: -2.62, rotY: -0.06 },
  tilesPortrait: { x: 1.34, z: -4.42, rotY: -0.03 },

  tools: { x: -5.62, z: -3.02, rotY: 0.16 },
  toolsPortrait: { x: -1.34, z: -4.5, rotY: 0.1 },

  notebook: { x: -5.25, z: 3.02, rotY: 0.045 },
  notebookPortrait: { x: -1.44, z: 4.02, rotY: 0.03 },

  tag: { x: 5.28, z: 2.92, rotY: -0.05 },
  tagPortrait: { x: 1.06, z: 4.42, rotY: -0.03 },

  bowl: { x: 2.55, z: 3.42 },
  bowlPortrait: { x: 1.95, z: 2.5 },

  cards: { x: 6.55, z: 1.12, rotY: -0.32 },
  cardsPortrait: { x: -2.2, z: 1.35, rotY: -0.22 },
};

export function propsLayout(portrait) {
  const L = LAYOUT;
  return {
    portrait,
    desk: portrait ? L.deskPortrait : L.desk,
    wheel: portrait ? L.wheelPortrait : L.wheel,
    tiles: portrait ? L.tilesPortrait : L.tiles,
    tools: portrait ? L.toolsPortrait : L.tools,
    notebook: portrait ? L.notebookPortrait : L.notebook,
    tag: portrait ? L.tagPortrait : L.tag,
    bowl: portrait ? L.bowlPortrait : L.bowl,
    cards: portrait ? L.cardsPortrait : L.cards,
  };
}
