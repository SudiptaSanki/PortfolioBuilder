// Simulated energy clock for Driftwave Synth.
// When the audio engine is muted (the default on load) the 3D stage and the 2D fallback
// are driven by this deterministic tempo model instead of an AnalyserNode, so the
// sculpture still breathes with the active BPM, scene preset and stem states.
import { SCENE_MAP, STEM_ORDER, audibleMap } from '../data/content.js';

export const BAND_COUNT = 64;

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const gauss = (x, c, w) => Math.exp(-((x - c) * (x - c)) / (w * w));

export function createBands() {
  return new Float32Array(BAND_COUNT);
}

export function createEnergy() {
  return { bass: 0, mid: 0, high: 0, beat: 0, level: 0 };
}

export function simulate(st, t, bands, e) {
  const sc = SCENE_MAP[st.sceneId] || SCENE_MAP['night-drive'];
  const bpm = st.bpm || sc.bpm;
  const sim = sc.sim;

  const beatPos = (t * bpm) / 60;
  const beatPhase = beatPos - Math.floor(beatPos);
  const beat = Math.exp(-beatPhase * 5.4);
  const s16 = beatPos * 4 - Math.floor(beatPos * 4);
  const gate16 = Math.pow(1 - s16, 2.4);

  const aud = audibleMap(st.stems);
  const g = {};
  for (const id of STEM_ORDER) g[id] = aud[id] ? st.stems[id].gain * sim[id] : 0;

  const kick = g.drums * (0.8 * beat * beat + 0.09);
  const hats =
    g.drums * (0.3 + 0.44 * gate16) * (0.72 + 0.28 * Math.sin(t * 11.7 + Math.sin(t * 2.1) * 1.6));
  const bass =
    g.bass *
    (0.6 + 0.4 * Math.sin(t * (0.85 + bpm / 260))) *
    (0.78 + 0.22 * (0.5 + 0.5 * Math.sin(beatPos * Math.PI * 2)));
  const pad = g.pad * (0.56 + 0.28 * Math.sin(t * 0.34) + 0.1 * Math.sin(t * 0.83 + 1.4));
  const lead =
    g.lead *
    (0.3 + 0.7 * st.stems.lead.cut) *
    (0.36 + 0.64 * gate16) *
    (0.7 + 0.3 * Math.sin(t * 7.1 + Math.sin(t * 1.3) * 2.2));
  const padCut = 0.5 + 0.5 * st.stems.pad.cut;
  const master = sim.master || 1;
  const shimmerAmp = 0.4 + 0.6 * Math.min(1, g.drums + g.pad + g.lead);
  const anyAudible = g.drums + g.bass + g.pad + g.lead > 0.001;

  for (let i = 0; i < BAND_COUNT; i++) {
    const x = i / (BAND_COUNT - 1);
    const l1 = gauss(x, 0.08, 0.1);
    const l2 = gauss(x, 0.24, 0.085);
    const md = gauss(x, 0.46, 0.165);
    const hi = gauss(x, 0.8, 0.16);
    const shim =
      anyAudible ? 0.055 * (0.5 + 0.5 * Math.sin(t * (2.1 + i * 0.31) + i * 1.93)) : 0;
    let v =
      kick * (l1 + l2 * 0.36) +
      bass * (l1 * 0.72 + l2 * 0.56) +
      pad * padCut * (md * 0.82 + l2 * 0.2) +
      lead * (hi * 0.78 + md * 0.2) +
      hats * (hi * 0.62 + 0.16) +
      shim * (0.25 + 0.75 * hi) * shimmerAmp;
    bands[i] = clamp01(v * master);
  }

  e.bass = clamp01(kick * 0.95 + bass * 0.68 + g.pad * 0.16);
  e.mid = clamp01(g.pad * 0.8 + lead * 0.34 + g.drums * 0.16);
  e.high = clamp01(hats * 0.66 + lead * 0.86 + g.drums * 0.1);
  e.beat = clamp01(beat * (aud.drums || aud.bass ? 1 : 0.4));
  e.level = (e.bass + e.mid + e.high) / 3;
}
