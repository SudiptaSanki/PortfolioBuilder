/* Meridian Hydrofoil — the craft page: curtain hero, comparison bars,
   the scroll-driven foil-lift pour gauge, and the berth / spec-sheet toasts. */

import { initCurtainHero } from './hero.js';

const { toast, copyText, audio, $, $$ } = window.Meridian;

/* ------------------------------------------------------------------ hero */
const stage = $('[data-hero]');
if (stage) initCurtainHero(stage);

/* -------------------------------- lift meter follows the curtain -------- */
const lmFill = $('[data-lm-fill]');
const lmFoil = $('[data-lm-foil]');
const lmKn = $('[data-lm-kn]');
const LIFT_TOTAL = 26.0;

function setLift(share) {
  const s = Math.min(1, Math.max(0, share));
  if (lmFill) lmFill.style.transform = `scaleY(${Math.max(0.02, s)})`;
  if (lmFoil) lmFoil.textContent = String(Math.round(s * 100));
  if (lmKn) lmKn.textContent = (s * LIFT_TOTAL).toFixed(1) + ' kN lift';
}
setLift(0.46);

if (stage) {
  let lastMode = 'foil';
  stage.addEventListener('curtain', (e) => {
    const p = e.detail.p / 100;
    setLift(p);
    const mode = p > 0.5 ? 'foil' : 'hull';
    if (mode !== lastMode) {
      lastMode = mode;
      audio.setMode(mode);
    }
  });
}

/* -------------------------------------------------- comparison bars ----- */
const bars = $$('[data-bar]');
if (bars.length) {
  const paint = () => bars.forEach((b) => { b.style.width = b.dataset.bar + '%'; });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) { paint(); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(bars[0].closest('.compare') || bars[0]);
    setTimeout(paint, 2600);
  } else paint();
}

/* ------------------------------------------------ scroll lift gauge ----- */
const pourFill = $('[data-pour-fill]');
const pourVal = $('[data-pour-val]');
const pourKnob = $('[data-pour-knob]');
let pourTicking = false;

function paintPour() {
  const doc = document.documentElement;
  const max = Math.max(1, doc.scrollHeight - window.innerHeight);
  const raw = Math.min(1, Math.max(0, window.scrollY / max));
  // ease so the gauge reads flight by the time the lift section arrives
  const k = Math.min(1, raw * 1.35);
  const kn = 12.4 + (LIFT_TOTAL - 12.4) * k;
  if (pourFill) pourFill.style.height = (12 + k * 88).toFixed(1) + '%';
  if (pourVal) pourVal.textContent = kn.toFixed(1);
  if (pourKnob) pourKnob.style.bottom = (12 + k * 88).toFixed(1) + '%';
  pourTicking = false;
}
window.addEventListener('scroll', () => {
  if (!pourTicking) { pourTicking = true; requestAnimationFrame(paintPour); }
}, { passive: true });
paintPour();

/* ----------------------------------------------------------- actions ---- */
const holdBtn = $('[data-hold]');
holdBtn?.addEventListener('click', () => {
  toast({
    title: 'Berth held · Fri 18 Dec, 09:40',
    body: 'Hull M42-03, skipper Ingrid Hauge. The hold releases itself if nothing is confirmed.',
    code: 'HOLD M42-118 · 10 min',
    tone: 'teal',
  });
});

const SPEC = [
  'Meridian 42 — sea trial spec',
  'Length 8.4 m · beam 2.46 m · loaded mass 2,650 kg',
  'Draft 1.35 m hull-down / 0.15 m foil-borne',
  'Top speed 42 kt · cruise 28 kt · range 46 nm',
  'Pack 96 kWh LFP · drives 2 × 180 kW · regen 74 kW',
  'Foils: forward T-foil 6.2 m span, rear stabiliser 2.5 m',
  'Seats 12 + 2 crew · noise 48 dB at 25 m foil-borne',
].join('\n');

$('[data-copy-spec]')?.addEventListener('click', async () => {
  const ok = await copyText(SPEC);
  toast(ok
    ? { title: 'Spec sheet copied', body: 'Seven lines, paste-ready for a tender or an email.', code: 'M42 · rev 3.2' }
    : { title: 'Copy blocked by the browser', body: 'Select the text from the wake lab instead.', tone: 'coral' });
});
