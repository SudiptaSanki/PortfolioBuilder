// World layout for Kenzo Sato's vinyl console desk.
// x → right, z → down-screen, y → up off the desk (camera looks down, up = (0, 0, -1)).
// Two compositions: landscape (default) and portrait (props pulled into a tall frame).

export const LAYOUT = {
  desk: { cx: 0.05, cz: 0.2, halfW: 9.45, halfH: 5.92, tiltDeg: 12, fov: 35 },
  deskPortrait: { cx: 0.0, cz: 1.1, halfW: 5.6, halfH: 5.0, tiltDeg: 9, fov: 35 },

  // Direct-drive turntable (centre). Platter and tonearm coordinates are local to the deck group.
  deck: {
    x: 0.2,
    z: 0.25,
    w: 6.6,
    d: 4.55,
    h: 0.6,
    platter: { x: -0.86, z: 0.1, r: 1.68, h: 0.26 },
    recordR: 1.5,
    arm: { x: 2.28, z: -1.48, len: 2.42, restA: 78, playA: 145.2, y: 0.5 },
    restCup: { x: 2.8, z: 0.92 },
  },

  // Headphones (top-left) → Studio Rig & Credits
  rig: { x: -7.15, z: -3.45, rotY: 0.42 },
  rigPortrait: { x: -2.4, z: -6.9, rotY: 0.34 },

  // Analog EQ / patchbay fader block (top-right). Fader slot coordinates are local to the EQ group.
  eq: { x: 6.75, z: -2.2, rotY: -0.05, w: 2.6, d: 3.2, h: 0.44 },
  eqPortrait: { x: 2.05, z: -4.75, rotY: -0.04 },
  fader: { xs: [-0.82, -0.27, 0.28], zTop: -0.18, zBot: 1.08, capW: 0.24, capD: 0.3 },
  vuWindow: { x: -0.36, z: -1.02, w: 1.42, h: 0.86 },
  voiceBtns: { x: 0.84, zs: [-1.3, -0.98, -0.66], w: 0.62, d: 0.26 },

  // Clear cassette crate (left)
  crate: { x: -7.0, z: 1.05, rotY: 0.03, w: 3.05, d: 2.75, h: 1.3 },
  cratePortrait: { x: -2.35, z: 4.95, rotY: 0.05 },
  tape: { w: 2.3, h: 0.15, d: 1.45 },
  tapeSlotZ: [-0.7, -0.4, -0.1, 0.2, 0.5, 0.8],

  // Stamped liner sleeve / booking card (bottom-right)
  book: { x: 6.9, z: 3.92, rotY: -0.07, w: 3.12, d: 3.12 },
  bookPortrait: { x: 2.2, z: 7.55, rotY: -0.06 },

  // Decorative props
  stack: { x: -6.85, z: 4.45, rotY: 0.07 },
  stackPortrait: { x: 2.35, z: 4.9, rotY: 0.08 },
  splice: { x: -3.5, z: -4.42, rotY: -0.12 },
  splicePortrait: { x: -2.45, z: -9.75, rotY: -0.1 },
  sheet: { x: 7.0, z: -4.75, rotY: 0.09 },
  sheetPortrait: { x: 2.3, z: -8.2, rotY: 0.08 },
}

// Prop positions for the active orientation.
export function propsLayout(portrait) {
  const L = LAYOUT;
  if (!portrait) {
    return {
      desk: L.desk,
      deck: { x: L.deck.x, z: L.deck.z },
      rig: L.rig,
      eq: L.eq,
      crate: L.crate,
      book: L.book,
      stack: L.stack,
      splice: L.splice,
      sheet: L.sheet,
    };
  }
  return {
    desk: L.deskPortrait,
    deck: { x: 0, z: 0.15 },
    rig: L.rigPortrait,
    eq: L.eqPortrait,
    crate: L.cratePortrait,
    book: L.bookPortrait,
    stack: L.stackPortrait,
    splice: L.splicePortrait,
    sheet: L.sheetPortrait,
  };
}

// World position of a point on the turntable platter (for the verification harness).
export function platterWorld() {
  return { x: LAYOUT.deck.x + LAYOUT.deck.platter.x, y: LAYOUT.deck.h + 0.02, z: LAYOUT.deck.z + LAYOUT.deck.platter.z };
}
