// World layout for the tailor's cutting table (x → right, z → down-screen, y → up off the table).
// Two compositions: landscape (default) and portrait (props pulled into a tall frame).

export const LAYOUT = {
  desk: {
    land: { cx: 0, cz: 0.42, halfW: 8.95, halfH: 4.95, tiltDeg: 12, fov: 36, margin: 1.04 },
    port: { cx: 0, cz: -0.45, halfW: 4.5, halfH: 9.0, tiltDeg: 8, fov: 36, margin: 1.0 },
  },

  // Linen-bound swatch book (centre)
  book: {
    w: 4.6,
    d: 6.0,
    t: 0.07,
    coverW: 4.66,
    coverD: 6.06,
    coverT: 0.05,
    swW: 2.95,
    swD: 4.06,
    swT: 0.055,
    hingeX: -1.5,
    hingeZ: 0.4,
    stackY0: 0.33,
    stackStep: 0.011,
    pileY0: 0.104,
    pileStep: 0.016,
    openDeg: 180,
    activeTiltDeg: 0,
  },

  shears: { pivotR: 0.16, bladeLen: 2.62, openDeg: 13.5, chalkW: 1.0, chalkD: 0.56, chalkH: 0.4 },
  pattern: { w: 2.72, d: 3.5, w2: 2.88, d2: 3.66 },
  tray: { r: 1.22, h: 0.1 },
  ticket: { w: 2.72, d: 1.56 },

  props: {
    land: {
      book: { x: 0, z: -0.35, yaw: 0.02 },
      shears: { x: -5.95, z: -3.0, yaw: -0.1 },
      pattern: { x: 5.9, z: -3.0, yaw: 0.06 },
      spools: { x: -5.7, z: 2.6, yaw: 0.04 },
      ticket: { x: 5.6, z: 2.62, yaw: -0.1 },
      yard: { x: -0.15, z: -4.12, yaw: 0.015 },
      remnant: { x: 0.55, z: 4.42, yaw: 0.05 },
      pincushion: { x: -2.15, z: 4.4 },
      buttons: { x: 3.45, z: 4.3 },
      decalL: { x: -3.8, z: 0.2, rot: -0.1 },
      decalR: { x: 3.85, z: 0.35, rot: 0.12 },
    },
    port: {
      book: { x: 0, z: -2.3, yaw: 0.02 },
      shears: { x: -2.05, z: -7.85, yaw: -0.1 },
      pattern: { x: 2.15, z: -7.75, yaw: 0.06 },
      spools: { x: -2.1, z: 5.35, yaw: 0.04 },
      ticket: { x: 2.05, z: 5.15, yaw: -0.1 },
      yard: { x: 0, z: -6.55, yaw: 0.015 },
      remnant: { x: 0.1, z: 7.95, yaw: 0.04 },
      pincushion: { x: -1.5, z: 2.55 },
      buttons: { x: 1.45, z: 2.6 },
      decalL: { x: 0.2, z: 3.7, rot: -1.5 },
      decalR: null,
    },
  },
};

export function propsLayout(portrait) {
  return portrait ? LAYOUT.props.port : LAYOUT.props.land;
}

// Camera framing for a zoomed view, per orientation.
export function viewFrame(name, portrait, extra = {}) {
  const P = propsLayout(portrait);
  switch (name) {
    case 'book': {
      const b = P.book;
      return {
        // frame the swatch page itself; the opened cover and the turned swatches sit just off the left edge
        target: { x: b.x + 0.02, y: 0.24, z: b.z + 0.6 },
        halfW: portrait ? 2.3 : 2.7,
        halfH: portrait ? 2.62 : 2.52,
        tilt: 4,
        fov: 34,
        up: [0, 0, -1],
      };
    }
    case 'process': {
      const p = P.pattern;
      return {
        target: { x: p.x + 0.05, y: 0.5, z: p.z + 0.02 },
        halfW: portrait ? 2.0 : 2.75,
        halfH: portrait ? 2.35 : 1.95,
        tilt: 10,
        fov: 34,
        anchor: { x: p.x + 0.05, y: 0.52, z: p.z + 0.02, halfW: portrait ? 1.9 : 2.55, halfH: portrait ? 2.0 : 1.75 },
        minWf: portrait ? 0.95 : 0,
        minHf: portrait ? 0.74 : 0,
      };
    }
    case 'atelier': {
      const s = P.spools;
      return {
        target: { x: s.x + 0.42, y: 0.5, z: s.z + 0.35 },
        halfW: portrait ? 2.05 : 2.8,
        halfH: portrait ? 2.3 : 1.9,
        tilt: 10,
        fov: 34,
        anchor: { x: s.x + 0.42, y: 0.52, z: s.z + 0.35, halfW: portrait ? 1.95 : 2.55, halfH: portrait ? 2.0 : 1.7 },
        minWf: portrait ? 0.95 : 0,
        minHf: portrait ? 0.74 : 0,
      };
    }
    case 'fitting': {
      const t = P.ticket;
      return {
        target: { x: t.x + 0.05, y: 0.3, z: t.z + 0.08 },
        halfW: portrait ? 1.95 : 2.4,
        halfH: portrait ? 2.3 : 1.62,
        tilt: 8,
        fov: 34,
        anchor: { x: t.x + 0.05, y: 0.32, z: t.z + 0.1, halfW: portrait ? 1.86 : 2.1, halfH: portrait ? 2.05 : 0.95 },
        minWf: portrait ? 0.95 : 0,
        minHf: portrait ? 0.74 : 0,
      };
    }
    default:
      return null;
  }
}
