// World layout for the desk (1 world unit ≈ 110 px at 1440×900).
// x → right, z → down-screen, y → up off the desk.
// Two compositions: landscape (default) and portrait (props pulled into a tall frame).

export const LAYOUT = {
  desk: { cx: 0, cz: 0.1, halfW: 8.75, halfH: 4.85, tiltDeg: 13, fov: 36 },
  deskPortrait: { cx: -0.45, cz: 1.05, halfW: 4.95, halfH: 4.6, tiltDeg: 10, fov: 36 },

  laptop: {
    cx: -0.8, cz: -0.5, w: 10.2, d: 7.2, baseH: 0.22, lidT: 0.1,
    hingeZ: -4.1,
    pivotY: 0.235,
    openDeg: 105,
    screenW: 9.0, screenD: 5.6, screenZ: 3.6,
  },

  folder: {
    x: -0.85, y: 0.325, z: -0.35, w: 8.4, d: 6.1, hingeLocalX: -4.2,
    coverYClosed: 0.2, coverYOpen: 0.028,
    slide: { x: -9.3, y: 0.02, z: 2.55, rotY: -0.34, rotZ: 0.34 },
  },
  card: { w: 6.2, d: 4.1 },
  sheet: { w: 3.15, d: 4.33 },

  spread: {
    landscape: {
      card: { x: 0.0, z: -2.72, scale: 0.86, rotZ: 0.014 },
      sheets: [
        { x: -5.25, z: 1.42, rotZ: -0.05 },
        { x: -1.75, z: 1.5, rotZ: 0.032 },
        { x: 1.75, z: 1.44, rotZ: -0.03 },
        { x: 5.25, z: 1.4, rotZ: 0.045 },
      ],
      bounds: { cx: 0, cz: -0.45, halfW: 7.3, halfH: 4.55 },
      note: { x: 2.35, y: 0.03, z: 4.9, rotZ: -0.3 },
    },
    portrait: {
      card: { x: 0.0, z: -2.55, scale: 0.86, rotZ: 0.014 },
      sheets: [
        { x: -1.78, z: 2.5, rotZ: -0.03 },
        { x: 1.78, z: 2.56, rotZ: 0.026 },
        { x: -1.78, z: 6.95, rotZ: 0.03 },
        { x: 1.78, z: 7.0, rotZ: -0.022 },
      ],
      bounds: { cx: 0, cz: 2.38, halfW: 3.8, halfH: 6.98 },
      note: { x: 4.9, y: 0.03, z: 0.5, rotZ: -0.3 },
    },
  },

  tools: { x: 6.72, z: 2.42, w: 3.7, d: 5.824, rotY: 0.03 },
  toolsPortrait: { x: 2.55, z: 6.1 },
  phone: { x: 7.36, z: 2.52, w: 1.72, d: 3.62, rotY: -0.02, bodyT: 0.11, screenW: 1.56, screenD: 3.44 },
  phoneOffset: { dx: 0.74, dz: 0.1 },

  badge: { x: -6.95, z: 1.2, yaw: -0.3, baseY: 0.335, sleeveW: 3.3, sleeveD: 2.26, cardW: 3.05, cardD: 2.0, cardDy: -0.1 },
  badgePortrait: { x: -3.15, z: 4.42 },

  matcha: { x: 7.05, z: -3.35 },
  matchaPortrait: { x: 3.2, z: -5.95 },
  stickers: { x: -8.38, z: -2.7, w: 1.7, d: 2.32, rotY: 0.16 },
  stickersPortrait: { x: -3.95, z: 8.05, rotY: 0.2 },

  tabs: [
    { key: 'experience', label: 'Experience', color: '#6994A6', wx: -3.45, z: -3.7, rotZ: -0.028, y: 0.05 },
    { key: 'community', label: 'Community', color: '#C29B70', wx: -1.45, z: -3.68, rotZ: 0.02, y: 0.07 },
    { key: 'study', label: 'Study & Certs', color: '#E7D47A', wx: 0.55, z: -3.66, rotZ: -0.016, y: 0.09 },
    { key: 'contact', label: 'Contact', color: '#9ECAB8', wx: 2.45, z: -3.62, rotZ: 0.024, y: 0.11 },
  ],
  tab: { w: 2.15, d: 0.638 },
};

// Prop positions for the active orientation.
export function propsLayout(portrait) {
  const L = LAYOUT;
  const toolsPos = portrait ? L.toolsPortrait : { x: L.tools.x, z: L.tools.z };
  return {
    matcha: portrait ? L.matchaPortrait : L.matcha,
    tools: { x: toolsPos.x, z: toolsPos.z },
    phone: { x: toolsPos.x + L.phoneOffset.dx, z: toolsPos.z + L.phoneOffset.dz },
    badge: { x: (portrait ? L.badgePortrait : L.badge).x, z: (portrait ? L.badgePortrait : L.badge).z, yaw: L.badge.yaw },
    stickers: portrait
      ? { x: L.stickersPortrait.x, z: L.stickersPortrait.z, rotY: L.stickersPortrait.rotY }
      : { x: L.stickers.x, z: L.stickers.z, rotY: L.stickers.rotY },
    desk: portrait ? L.deskPortrait : L.desk,
  };
}

// World centre of the printed badge card for a given prop layout.
export function badgeCardCenter(b) {
  return {
    x: b.x + 0.1 * Math.sin(b.yaw),
    y: LAYOUT.badge.baseY + 0.119,
    z: b.z + 0.1 * Math.cos(b.yaw),
  };
}
