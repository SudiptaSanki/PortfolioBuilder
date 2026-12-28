// World layout for Leo Vance's risograph studio desk.
// x → right, z → down-screen, y → up off the desk (camera looks down, up = (0, 0, -1)).
// Two compositions: landscape (default) and portrait (props pulled into a tall frame).

export const LAYOUT = {
  desk: { cx: 0.05, cz: 0.1, halfW: 9.3, halfH: 5.85, tiltDeg: 12, fov: 35 },
  deskPortrait: { cx: 0.05, cz: -0.35, halfW: 5.1, halfH: 5.0, tiltDeg: 9, fov: 35 },

  // Cutting mat under the lightbox (slate grid)
  mat: { x: -0.35, z: 0.4, w: 9.3, d: 5.75, h: 0.02 },

  // 1 · Risograph registration lightbox + layered print stack (centre)
  lightbox: { x: 0.12, z: 0.38, rot: -0.012 },
  lightboxPortrait: { x: 0.0, z: -0.22, rot: 0 },
  lb: { w: 5.8, d: 4.3, h: 0.4 },
  print: { w: 4.56, d: 3.3, dx: 0, dz: 0.16, y: 0.505 },
  stack: { w: 4.7, d: 3.42, h: 0.09 },
  tab: { dz: -1.86, gap: 0.72, w: 0.62, d: 0.46, h: 0.07, y: 0.47 },

  // 2 · Ink layer drums (Pink / Blue / Yellow) on their rail left of the lightbox
  drums: { x: -4.14, z: 0.32 },
  drumsPortrait: { x: -3.98, z: -0.1 },
  drumOff: [-1.3, 0, 1.3],
  drum: { r: 0.3, len: 0.84 },

  // 3 · Ink drum switch — Daylight ↔ Blacklight proofing (top-left)
  inkSwitch: { x: -7.05, z: -2.9, rot: 0.0 },
  inkSwitchPortrait: { x: -3.44, z: -5.15, rot: 0.0 },

  // 4 · Squeegee, brushed ink roller & dip pens (top-right)
  press: { x: 6.6, z: -2.72, rot: 0.0 },
  pressPortrait: { x: 2.52, z: -5.1, rot: 0.0 },

  // 5 · Stapled zine rack (bottom-left)
  zine: {
    x: -6.35, z: 3.6, rot: 0.03,
    w: 2.72, d: 3.5, blockW: 2.62, blockD: 3.38, blockH: 0.26, coverT: 0.07, hingeX: -1.31,
  },
  zinePortrait: { x: -2.64, z: 4.45, rot: 0.02 },
  zineOpen: { x: 1.3, z: 0.48, y: 0.88 },

  // 6 · Stamped print-shop order slip (bottom-right)
  order: { x: 6.42, z: 3.66, rot: -0.07 },
  orderPortrait: { x: 2.66, z: 4.5, rot: -0.06 },
  orderSize: { w: 2.46, d: 3.3, h: 0.16 },
};

// Prop positions for the active orientation.
export function propsLayout(portrait) {
  const L = LAYOUT;
  if (!portrait) {
    return {
      desk: L.desk,
      lightbox: L.lightbox,
      drums: L.drums,
      inkSwitch: L.inkSwitch,
      press: L.press,
      zine: { x: L.zine.x, z: L.zine.z, rot: L.zine.rot },
      order: L.order,
    };
  }
  return {
    desk: L.deskPortrait,
    lightbox: L.lightboxPortrait,
    drums: L.drumsPortrait,
    inkSwitch: L.inkSwitchPortrait,
    press: L.pressPortrait,
    zine: { x: L.zinePortrait.x, z: L.zinePortrait.z, rot: L.zinePortrait.rot },
    order: L.orderPortrait,
  };
}

// Transform a point local to the lightbox group into world coordinates.
export function lightboxLocalToWorld(portrait, lx, ly, lz) {
  const lb = portrait ? LAYOUT.lightboxPortrait : LAYOUT.lightbox;
  const c = Math.cos(lb.rot);
  const s = Math.sin(lb.rot);
  return { x: lb.x + lx * c + lz * s, y: ly, z: lb.z - lx * s + lz * c };
}

// World centre of the top print sheet.
export function printWorld(portrait) {
  const P = LAYOUT.print;
  return lightboxLocalToWorld(portrait, P.dx, P.y + 0.02, P.dz);
}

// World centre of the six plate tabs along the north edge of the lightbox.
export function tabLocal(i) {
  const T = LAYOUT.tab;
  return { x: (i - 2.5) * T.gap, y: T.y + T.h, z: T.dz };
}
export function tabWorld(i, portrait) {
  const t = tabLocal(i);
  return lightboxLocalToWorld(portrait, t.x, t.y + 0.03, t.z);
}

// World centre of ink drum i (0 pink, 1 blue, 2 yellow).
export function drumWorld(i, portrait) {
  const d = portrait ? LAYOUT.drumsPortrait : LAYOUT.drums;
  return { x: d.x, y: 0.5, z: d.z + LAYOUT.drumOff[i] };
}

export function inkSwitchWorld(portrait) {
  const s = portrait ? LAYOUT.inkSwitchPortrait : LAYOUT.inkSwitch;
  return { x: s.x, y: 0.42, z: s.z };
}

export function pressWorld(portrait) {
  const p = portrait ? LAYOUT.pressPortrait : LAYOUT.press;
  return { x: p.x, y: 0.42, z: p.z };
}

export function zineWorld(portrait) {
  const z = portrait ? LAYOUT.zinePortrait : LAYOUT.zine;
  return { x: z.x, y: 0.42, z: z.z };
}

export function orderWorld(portrait) {
  const o = portrait ? LAYOUT.orderPortrait : LAYOUT.order;
  return { x: o.x, y: 0.24, z: o.z };
}

// World centre + half extents of the open zine spread (overlay + camera).
export function spreadWorld() {
  const B = LAYOUT.zineOpen;
  return { x: B.x + LAYOUT.zine.hingeX, y: B.y + 0.32, z: B.z, halfW: LAYOUT.zine.w - 0.02, halfD: LAYOUT.zine.d / 2 - 0.06 };
}

// World anchor under the lightbox's south edge for the ink dock overlay.
export function dockAnchor(portrait) {
  const lb = portrait ? LAYOUT.lightboxPortrait : LAYOUT.lightbox;
  return { x: lb.x, y: 0.42, z: lb.z + LAYOUT.lb.d / 2 + 0.1 };
}
