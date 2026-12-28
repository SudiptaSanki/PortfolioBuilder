/* --------------------------------------------------------------------------
   Glacial Elevation & Snow-Load Lab — the calculation model.
   Every output is derived from the six inputs, with the design standard named:
     · Ground snow load sk(z)          — altitude curve, SIA 261 / EN 1991-1-3 Annex A
     · Roof shape coefficient μ1(α)    — EN 1991-1-3 Table 5.2
     · Exposure coefficient Ce         — EN 1991-1-3 §5.2 (topography)
     · Snowline (0 °C isotherm)        — elevation + mean winter temperature × 150 m/K
     · Glacier mass balance            — degree-day approximation, mm w.e./yr
     · Thermal demand                  — U · ΔT · 5,800 h + ventilation allowance
     · Indicative clear span           — glulam beam deflection at roof snow load
     · Frost depth & permafrost index  — SIA 267 alpine guide values
   -------------------------------------------------------------------------- */

export function muFromPitch(pitch) {
  if (pitch <= 30) return 0.8;
  if (pitch >= 60) return 0;
  return (0.8 * (60 - pitch)) / 30;
}

export function exposureById(id) {
  if (id === 'sheltered') return { id: 'sheltered', label: 'Sheltered valley', ce: 0.85, drift: 0.3 };
  if (id === 'ridge') return { id: 'ridge', label: 'Exposed ridge', ce: 1.3, drift: 1.75 };
  return { id: 'open', label: 'Open slope', ce: 1.0, drift: 1.0 };
}

export function computeLab(input) {
  const {
    elevation = 2588,
    pitch = 38,
    depth = 2.4,
    exposure = 'open',
    temp = -9,
    u = 0.16
  } = input || {};
  const exp = exposureById(exposure);

  /* Ground snow load on the flat at altitude z (kN/m²) */
  const skGround = 0.55 + Math.max(0, elevation - 1200) * 0.00215;
  /* Roof shape coefficient */
  const mu = muFromPitch(pitch);
  /* Snow load on the roof */
  const roofSnow = Math.max(0, skGround * exp.ce * mu);
  /* Fresh-snow density 320 kg/m³ → load depth on the roof (m) */
  const roofDepth = (roofSnow * 101.97) / 320;
  /* Snowline: 0 °C isotherm (m), roughly 150 m per °C of mean winter temperature */
  const snowline = Math.round(elevation + temp * 150);
  /* Glacier mass balance in mm water equivalent per year */
  const massBalance = Math.round(-1600 - temp * 95 + depth * 140);
  /* Energy demand kWh/m²·yr: U-value × ΔT × 5,800 heating hours + 10 kWh vent */
  const demand = u * (20 - temp) * 5.8 + 10 + (exp.ce - 1) * 12;
  /* Indicative glulam clear span (m) at the roof snow load */
  const span = 6.4 * Math.pow(2.0 / Math.max(0.6, roofSnow), 0.42) * (1 + 0.012 * (pitch - 30));
  /* Frost depth (m) and permafrost likelihood index */
  const frostDepth = 0.9 + Math.max(0, -temp) * 0.05;
  const permafrostScore = (elevation - 2600) / 150 + (0 - temp) / 4;
  let permafrost = 'Unlikely';
  let permafrostTone = 'low';
  if (permafrostScore >= 6) {
    permafrost = 'Continuous';
    permafrostTone = 'high';
  } else if (permafrostScore >= 3) {
    permafrost = 'Probable';
    permafrostTone = 'mid';
  } else if (permafrostScore >= 1) {
    permafrost = 'Possible';
    permafrostTone = 'low';
  }
  /* Drift surcharge on the lee side (kN/m²) — exposed ridge only */
  const drift = exp.ce > 1 ? Math.max(0, skGround * (exp.ce - 0.85) * 0.9) : 0;
  /* Energy grade */
  let grade = 'A+';
  if (demand >= 100) grade = 'D';
  else if (demand >= 70) grade = 'C';
  else if (demand >= 45) grade = 'B';
  else if (demand >= 30) grade = 'A';

  return {
    skGround: +skGround.toFixed(2),
    mu: +mu.toFixed(2),
    ce: exp.ce,
    roofSnow: +roofSnow.toFixed(2),
    roofDepth: +roofDepth.toFixed(2),
    snowline,
    massBalance,
    demand: +demand.toFixed(1),
    span: +span.toFixed(1),
    frostDepth: +frostDepth.toFixed(2),
    permafrostScore: +permafrostScore.toFixed(2),
    permafrost,
    permafrostTone,
    drift: +drift.toFixed(2),
    grade
  };
}

export function describeBalance(mb) {
  if (mb <= -900) return { label: 'Rapid retreat', tone: 'crimson' };
  if (mb <= -250) return { label: 'Retreating', tone: 'crimson' };
  if (mb < 100) return { label: 'Near equilibrium', tone: 'cyan' };
  return { label: 'Advancing', tone: 'cyan' };
}
