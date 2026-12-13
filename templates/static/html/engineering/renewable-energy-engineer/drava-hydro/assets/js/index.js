/* ==========================================================================
   DRAVA HYDRO — hall behaviour
   stage readouts · descent rail · scroll-poured flow gauge
   ========================================================================== */

import { $, clamp, lerp, reduceMotion } from './site.js';

const stage = $('[data-stage]');
const pour = $('[data-pour]');

const hud = {
  head: $('[data-hud="head"]'),
  flow: $('[data-hud="flow"]'),
  dia: $('[data-hud="dia"]'),
  mw: $('[data-hud="mw"]')
};
const stagePct = $('[data-stage-pct]');
const stageFill = $('[data-stage-fill]');

function stageProgress() {
  if (!stage) return 0;
  const rect = stage.getBoundingClientRect();
  const span = stage.offsetHeight - window.innerHeight;
  if (span <= 0) return 0;
  return clamp(-rect.top / span, 0, 1);
}

let stageP = 0;
let pourP = 0;
let raf = 0;

function powerMw(flow, head, eff = 0.92) {
  return (9.81 * flow * head * eff) / 1000;
}

function paintStage() {
  const p = stageP;
  if (stage) stage.style.setProperty('--p', p.toFixed(3));
  if (stagePct) stagePct.textContent = String(Math.round(p * 100)).padStart(2, '0');
  if (stageFill) stageFill.style.width = (4 + p * 96).toFixed(1) + '%';
  if (hud.head) hud.head.textContent = lerp(12.4, 15.6, p).toFixed(1);
  if (hud.flow) hud.flow.textContent = lerp(28.6, 40.2, p).toFixed(1);
  if (hud.mw) {
    const head = lerp(12.4, 15.6, p);
    const flow = lerp(28.6, 40.2, p);
    hud.mw.textContent = powerMw(flow, head).toFixed(1);
  }
}

const pourFlow = $('[data-pour-flow]');
const pourBar = $('[data-pour-bar]');
const pourMarker = $('[data-pour-head]');
const pourHead = $('[data-pour-headv]');
const pourEff = $('[data-pour-eff]');
const pourMw = $('[data-pour-mw]');
const pourGate = $('[data-pour-gate]');
const pourGauge = $('.pour__gauge');

function paintPour() {
  const p = pourP;
  const flow = 2 + 42 * p;
  const head = 4 + 14 * p;
  const shape = 1 - Math.pow((p - 0.78) / 0.78, 2);
  const eff = clamp(86.4 + 6.2 * shape, 86.4, 92.4);
  const mw = powerMw(flow, head, eff / 100);
  const gate = 8 + 26 * p;

  if (pourFlow) pourFlow.textContent = flow.toFixed(1).padStart(4, '0');
  if (pourBar) pourBar.style.setProperty('--pct', (4 + p * 96).toFixed(2) + '%');
  if (pourGauge) pourGauge.style.setProperty('--pct', (4 + p * 96).toFixed(2) + '%');
  if (pourMarker) pourMarker.style.left = (4 + p * 96).toFixed(2) + '%';
  if (pourHead) pourHead.textContent = head.toFixed(1);
  if (pourEff) pourEff.textContent = eff.toFixed(1);
  if (pourMw) pourMw.textContent = mw.toFixed(2);
  if (pourGate) pourGate.textContent = String(Math.round(gate)).padStart(2, '0');
}

function pourProgress() {
  if (!pour) return 0;
  const rect = pour.getBoundingClientRect();
  const span = pour.offsetHeight - window.innerHeight;
  if (span <= 0) return 0;
  return clamp(-rect.top / span, 0, 1);
}

function onScroll() {
  stageP = stageProgress();
  pourP = pourProgress();
  if (raf) return;
  raf = requestAnimationFrame(() => {
    raf = 0;
    paintStage();
    paintPour();
  });
}

paintStage();
paintPour();
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
if (!reduceMotion) {
  // keep the numbers live while the 3D descends, even without a scroll event
  setInterval(() => {
    const before = stageP;
    const next = stageProgress();
    if (Math.abs(next - before) > 0.0005) {
      stageP = next;
      paintStage();
    }
  }, 180);
}
