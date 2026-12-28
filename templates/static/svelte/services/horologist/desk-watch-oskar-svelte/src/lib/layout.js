// World layout for Oskar Lindqvist's watchmaker bench.
// x → right, z → down-screen, y → up off the mat (camera looks down, up = (0, 0, -1)).
// Two compositions: landscape (default) and portrait (props pulled into a tall frame).

export const LAYOUT = {
  desk: { cx: 0.05, cz: 0.2, halfW: 9.5, halfH: 5.95, tiltDeg: 11, fov: 35 },
  deskPortrait: { cx: 0.0, cz: 1.1, halfW: 5.6, halfH: 5.0, tiltDeg: 9, fov: 35 },

  // Disassembled mechanical movement on its brass holder (centre). Local to movementGroup.
  mov: {
    x: 0.1,
    z: 0.15,
    holderR: 2.98,
    plateR: 2.34,
    top: 0.42, // height of the main plate top above the mat
    balance: { x: -1.12, z: -0.32, r: 0.66 },
    train: { x: 0.92, z: 0.5 }, // escapement gear cluster (click → calibre dossier)
    inspect: { x: 0, z: 3.5, w: 1.9, d: 0.62 },
  },

  // Articulated bench worklamp (top-left) → toggles daylight ↔ warm loupe spotlight
  lamp: { x: -6.85, z: -3.45, rotY: -0.48 },
  lampPortrait: { x: -2.5, z: -6.55, rotY: -1.2 },

  // Brass eyepiece loupe & precision screwdrivers (top-right) → Craft accordion panel
  tools: { x: 6.55, z: -3.1, rotY: -0.06 },
  toolsPortrait: { x: 2.1, z: -4.75, rotY: -0.05 },

  // Oxblood leather service ledger (bottom-left) → hinges open 180° to log + archive tabs
  ledger: { x: -6.8, z: 3.2, rotY: 0.055 },
  ledgerPortrait: { x: -2.85, z: 4.8, rotY: 0.04 },
  ledgerSize: { w: 3.12, d: 3.92 },

  // Stamped service envelope (bottom-right) → Commission / Service Request panel
  envelope: { x: 6.75, z: 3.45, rotY: -0.085 },
  envelopePortrait: { x: 2.15, z: 7.45, rotY: -0.06 },
  envelopeSize: { w: 3.6, d: 2.55 },

  // Decorative bench dressing (non-interactive)
  rule: { x: -0.25, z: -4.92, rotY: 0.014 },
  rulePortrait: { x: -2.3, z: -9.55, rotY: 0.02 },
  dish: { x: 4.02, z: 4.38, rotY: 0.2 },
  dishPortrait: { x: 2.3, z: -8.25, rotY: 0.2 },
  oil: { x: 4.12, z: -4.42, rotY: 0.3 },
  oilPortrait: { x: 2.35, z: 5.2, rotY: 0.3 },
  strap: { x: -3.95, z: 4.42, rotY: -0.4 },
  strapPortrait: { x: -2.45, z: -4.85, rotY: -0.4 },
};

// Prop positions for the active orientation.
export function propsLayout(portrait) {
  const L = LAYOUT;
  if (!portrait) {
    return {
      desk: L.desk,
      mov: { x: L.mov.x, z: L.mov.z },
      lamp: L.lamp,
      tools: L.tools,
      ledger: L.ledger,
      envelope: L.envelope,
      rule: L.rule,
      dish: L.dish,
      oil: L.oil,
      strap: L.strap,
    };
  }
  return {
    desk: L.deskPortrait,
    mov: { x: 0, z: 0.3 },
    lamp: L.lampPortrait,
    tools: L.toolsPortrait,
    ledger: L.ledgerPortrait,
    envelope: L.envelopePortrait,
    rule: L.rulePortrait,
    dish: L.dishPortrait,
    oil: L.oilPortrait,
    strap: L.strapPortrait,
  };
}

// World position of the movement centre (for the verification harness).
export function movementWorld() {
  return { x: LAYOUT.mov.x, y: LAYOUT.mov.top + 0.2, z: LAYOUT.mov.z };
}
