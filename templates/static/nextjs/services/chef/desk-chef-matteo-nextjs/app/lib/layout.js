// World layout for the chef's counter (x → right, z → down-screen, y → up off the counter).
// Two compositions: landscape (default) and portrait (props pulled into a tall frame).

export const LAYOUT = {
  desk: {
    land: { cx: 0, cz: 0.42, halfW: 8.95, halfH: 4.95, tiltDeg: 12, fov: 36, margin: 1.04 },
    port: { cx: 0, cz: -0.45, halfW: 4.5, halfH: 9.0, tiltDeg: 8, fov: 36, margin: 1.0 },
  },

  // Brass recipe index tin (center)
  tin: {
    w: 3.9,
    d: 5.0,
    wall: 0.95,
    rim: 0.1,
    cardW: 3.0,
    cardH: 4.0,
    cardT: 0.045,
    hingeZ: 1.72,
    stackY0: 0.16,
    stackStep: 0.05,
    pileStep: 0.022,
    openDeg: 104,
    activeTiltDeg: 5,
  },

  // End-grain walnut board the tin sits on (dz = board centre relative to the tin)
  board: { w: 4.6, d: 8.8, t: 0.26, dz: 1.7, r: 0.42 },

  timer: { baseR: 1.14, bodyR: 1.02, bodyH: 0.5, domeH: 0.16, knobR: 0.3, knobH: 0.4 },
  moka: { saucerR: 1.25 },
  journal: { w: 4.3, d: 3.3, coverW: 4.36, coverD: 3.36, yaw: 0.06 },
  knife: { rollLen: 2.9, rollR: 0.56, matW: 3.5, matD: 2.5 },

  props: {
    land: {
      tin: { x: 0, z: -0.55, yaw: 0.018 },
      moka: { x: -5.9, z: -2.95, yaw: -0.06 },
      timer: { x: 5.9, z: -2.95, yaw: 0.1 },
      journal: { x: -5.75, z: 2.62, yaw: 0.085 },
      knife: { x: 5.75, z: 2.55, yaw: -0.1 },
      jar: { x: 3.25, z: 4.1 },
      towel: { x: 0.0, z: -4.05, yaw: 0.02 },
      salt: { x: -3.85, z: -2.2 },
      sprig: { x: -3.0, z: -4.05, rot: 0.6 },
      spoon: { x: 2.95, z: 1.4, rot: 0.45 },
      citrus: { x: -3.15, z: 4.9 },
    },
    port: {
      tin: { x: 0, z: -2.2, yaw: 0.018 },
      moka: { x: -1.9, z: -7.85, yaw: -0.06 },
      timer: { x: 2.35, z: -7.72, yaw: 0.1 },
      journal: { x: -2.08, z: 5.56, yaw: 0.06 },
      knife: { x: 2.05, z: 4.75, yaw: -0.08 },
      jar: { x: 3.0, z: 7.55 },
      towel: { x: 0.0, z: -5.74, yaw: 0.02 },
      salt: { x: -3.72, z: -8.25 },
      sprig: { x: -3.55, z: -5.0, rot: 0.9 },
      spoon: { x: 2.8, z: 2.6, rot: 0.45 },
      citrus: { x: -3.35, z: 8.15 },
    },
  },
};

export function propsLayout(portrait) {
  return portrait ? LAYOUT.props.port : LAYOUT.props.land;
}

// Camera framing for a zoomed view, per orientation.
export function viewFrame(name, portrait, extra = {}) {
  const P = propsLayout(portrait);
  const T = LAYOUT.tin;
  switch (name) {
    case 'tin': {
      const t = P.tin;
      return {
        target: { x: t.x, y: 0.72, z: t.z + 0.08 },
        halfW: portrait ? 1.98 : 2.6,
        halfH: portrait ? 2.6 : 3.3,
        tilt: 4,
        fov: 34,
        up: [0, 0, -1],
      };
    }
    case 'moka': {
      const m = P.moka;
      return {
        target: { x: m.x + 0.12, y: 0.55, z: m.z + 0.02 },
        halfW: portrait ? 1.95 : 2.75,
        halfH: portrait ? 2.3 : 1.85,
        tilt: 10,
        fov: 34,
        anchor: { x: m.x + 0.12, y: 0.62, z: m.z + 0.02, halfW: portrait ? 1.85 : 2.55, halfH: portrait ? 1.95 : 1.72 },
        minWf: portrait ? 0.95 : 0,
        minHf: portrait ? 0.74 : 0,
      };
    }
    case 'journal': {
      const j = P.journal;
      const page = extra.page || 0;
      const off = portrait ? (page === 0 ? -1.02 : 1.02) : 0;
      return {
        target: { x: j.x + off * Math.cos(j.yaw), y: 0.22, z: j.z - off * Math.sin(j.yaw) },
        halfW: portrait ? 1.22 : 2.5,
        halfH: portrait ? 1.66 : 1.95,
        tilt: 3,
        fov: 34,
        up: [0, 0, -1],
      };
    }
    case 'reserve': {
      const k = P.knife;
      return {
        target: { x: k.x, y: 0.24, z: k.z + 0.12 },
        halfW: portrait ? 1.95 : 2.3,
        halfH: portrait ? 2.35 : 1.62,
        tilt: 6,
        fov: 34,
        anchor: { x: k.x, y: 0.28, z: k.z + 0.14, halfW: portrait ? 1.86 : 2.06, halfH: portrait ? 2.1 : 0.95 },
        minWf: portrait ? 0.95 : 0,
        minHf: portrait ? 0.74 : 0,
      };
    }
    default:
      return null;
  }
}
