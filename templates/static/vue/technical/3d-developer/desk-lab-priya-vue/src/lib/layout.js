// World layout for Dr. Priya Nair's lab bench.
// x → right, z → down-screen, y → up off the bench (camera looks down, up = (0, 0, -1)).
// Two compositions: landscape (default) and portrait (props pulled into a tall frame).

export const LAYOUT = {
  desk: { cx: 0.05, cz: 0.1, halfW: 9.3, halfH: 5.85, tiltDeg: 12, fov: 35 },
  deskPortrait: { cx: 0.05, cz: -0.4, halfW: 5.1, halfH: 5.0, tiltDeg: 9, fov: 35 },

  // Epoxy bench-top mat under the microscope (the crisp white work surface)
  mat: { x: 0.35, z: 0.15, w: 8.4, d: 6.1, y: 0.012 },

  // 1 · Binocular fluorescence microscope (centre)
  microscope: { x: 0.25, z: 0.2 },
  microscopePortrait: { x: 0.1, z: -0.15 },
  microScale: 1.12,
  disc: { x: 0, y: 0.318, z: 0.84, r: 0.8 }, // local to the microscope group (× microScale)
  uvLamp: { x: 0.36, y: 1.36, z: -0.72 }, // local to the microscope group

  // 2 · Slide storage rack (left)
  rack: { x: -6.95, z: -0.2, rot: -0.035 },
  rackPortrait: { x: -2.72, z: -4.75, rot: -0.02 },
  rackDims: { w: 3.5, d: 3.9 },
  slide: { dx: 0, y: 0.318, dz0: -1.4, gap: 0.56, w: 2.85, h: 0.05, d: 0.52, tilt: 0.2 },

  // 3 · Pipette stand + 96-well plate (top-right)
  plate: { x: 6.45, z: -2.55, rot: 0.035 },
  platePortrait: { x: 2.5, z: -4.45, rot: 0.03 },
  plateSlot: { x: 0.55, z: 0.85, w: 3.1, d: 2.15, h: 0.3 },
  pipetteStand: { x: -1.0, z: -1.05 },
  tipBox: { x: 1.3, z: -1.1 },

  // 4 · Hardcover protocol binder (bottom-left)
  binder: { x: -6.0, z: 3.86, rot: 0.03, w: 2.95, d: 3.85, blockW: 2.86, blockD: 3.74, blockH: 0.44, coverT: 0.085, hingeX: -1.43 },
  binderPortrait: { x: -2.78, z: 4.1, rot: 0.03 },
  binderOpen: { x: 1.35, z: 0.42, y: 0.398 },

  // 5 · Laminated lab badge / contact card (bottom-right)
  badge: { x: 6.4, z: 3.72, rot: -0.085 },
  badgePortrait: { x: 2.78, z: 4.1, rot: -0.08 },
  badgeSize: { w: 2.55, d: 3.55, h: 0.055 },
};

// Prop positions for the active orientation.
export function propsLayout(portrait) {
  const L = LAYOUT;
  if (!portrait) {
    return {
      desk: L.desk,
      microscope: L.microscope,
      rack: L.rack,
      plate: L.plate,
      binder: L.binder,
      badge: L.badge,
    };
  }
  return {
    desk: L.deskPortrait,
    microscope: L.microscopePortrait,
    rack: L.rackPortrait,
    plate: L.platePortrait,
    binder: L.binderPortrait,
    badge: L.badgePortrait,
  };
}

// Slide centre in the rack's local coordinates.
export function slideLocal(i) {
  const S = LAYOUT.slide;
  return { x: S.dx, y: S.y, z: S.dz0 + i * S.gap };
}

// Slide centre in world coordinates for the active layout.
export function slideWorld(i, portrait) {
  const r = portrait ? LAYOUT.rackPortrait : LAYOUT.rack;
  const s = slideLocal(i);
  const c = Math.cos(r.rot);
  const sn = Math.sin(r.rot);
  return { x: r.x + s.x * c + s.z * sn, y: s.y + 0.02, z: r.z - s.x * sn + s.z * c };
}

// World centre of the microscope stage disc.
export function discWorld(portrait) {
  const m = portrait ? LAYOUT.microscopePortrait : LAYOUT.microscope;
  const D = LAYOUT.disc;
  const S = LAYOUT.microScale;
  return { x: m.x + D.x * S, y: D.y * S, z: m.z + D.z * S, r: D.r * S };
}

// World centre of the UV lamp cap on the microscope head.
export function uvLampWorld(portrait) {
  const m = portrait ? LAYOUT.microscopePortrait : LAYOUT.microscope;
  const U = LAYOUT.uvLamp;
  const S = LAYOUT.microScale;
  return { x: m.x + U.x * S, y: U.y * S, z: m.z + U.z * S };
}

// World centre of the 96-well plate.
export function plateWorld(portrait) {
  const p = portrait ? LAYOUT.platePortrait : LAYOUT.plate;
  const s = LAYOUT.plateSlot;
  return { x: p.x + s.x, y: s.h + 0.02, z: p.z + s.z };
}

// World centre of the pipette stand head (a second click target for the methods panel).
export function standWorld(portrait) {
  const p = portrait ? LAYOUT.platePortrait : LAYOUT.plate;
  const s = LAYOUT.pipetteStand;
  return { x: p.x + s.x, y: 0.5, z: p.z + s.z };
}

// World centre of the closed binder on the bench.
export function binderWorld(portrait) {
  const b = portrait ? LAYOUT.binderPortrait : LAYOUT.binder;
  return { x: b.x, y: 0.42, z: b.z };
}

// World centre + half extents of the open binder spread (for the overlay + camera).
export function spreadWorld() {
  const B = LAYOUT.binderOpen;
  return { x: B.x, y: B.y + 0.36, z: B.z, halfW: 2.86, halfD: 1.84 };
}

// World centre of the laminated badge.
export function badgeWorld(portrait) {
  const b = portrait ? LAYOUT.badgePortrait : LAYOUT.badge;
  return { x: b.x, y: 0.12, z: b.z };
}
