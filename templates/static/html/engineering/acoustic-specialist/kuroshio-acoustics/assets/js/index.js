/* Kuroshio Acoustics — bench page
   live spectrum · scroll explode · pour gauge · polar readout toast */

import { $, $$, clamp, REDUCED, trackProgress, toast } from './site.js';

/* ==========================================================================
   live spectrum — the chamber's room tone, drawn from a fixed curve so the
   tile is honest about being an illustration of a measurement.
   ========================================================================== */
const canvas = $('[data-fft]');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const BARS = 84;
  let w = 0;
  let h = 0;
  let raf = null;
  let visible = true;

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  /* fixed room-tone shape: rumble at the bottom, a soft presence shelf,
     and the ribbon's roll-off above 14 kHz */
  const curve = (i) => {
    const x = i / (BARS - 1);
    const low = 0.78 * Math.exp(-x * 5.4);
    const hum = 0.3 * Math.exp(-Math.pow((x - 0.045) / 0.028, 2));
    const shelf = 0.2 * Math.exp(-Math.pow((x - 0.44) / 0.22, 2));
    const air = 0.1 * Math.exp(-Math.pow((x - 0.68) / 0.12, 2));
    const roll = 1 / (1 + Math.pow(x / 0.82, 14));
    return (low + hum + shelf + air) * roll;
  };

  const draw = (t) => {
    ctx.clearRect(0, 0, w, h);
    const baseY = h - 4;
    const top = 12;
    const bw = w / BARS;

    const vals = [];
    for (let i = 0; i < BARS; i += 1) {
      const wobble = REDUCED ? 0 : Math.sin(t / 900 + i * 0.42) * 0.035 + Math.sin(t / 370 + i * 1.13) * 0.018;
      vals.push(clamp(curve(i) + wobble, 0.015, 1));
    }

    const grad = ctx.createLinearGradient(0, baseY, 0, top);
    grad.addColorStop(0, 'rgba(16,185,129,0.05)');
    grad.addColorStop(0.55, 'rgba(16,185,129,0.35)');
    grad.addColorStop(1, 'rgba(52,211,153,0.9)');

    ctx.beginPath();
    ctx.moveTo(0, baseY);
    vals.forEach((v, i) => {
      const x = i * bw + bw / 2;
      const y = baseY - v * (baseY - top);
      ctx.lineTo(x, y);
    });
    ctx.lineTo(w, baseY);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    vals.forEach((v, i) => {
      const x = i * bw + bw / 2;
      const y = baseY - v * (baseY - top);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = 'rgba(52,211,153,0.95)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    /* the 214 Hz null marker */
    const nx = Math.round((0.075 + 0.02) * w);
    ctx.fillStyle = 'rgba(244,63,94,0.85)';
    ctx.fillRect(nx, top, 1, baseY - top);
  };

  const loop = (t) => {
    draw(t);
    if (!REDUCED && visible) raf = requestAnimationFrame(loop);
  };

  size();
  draw(0);
  if (!REDUCED) raf = requestAnimationFrame(loop);

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      size();
      draw(performance.now());
    }, 140);
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !REDUCED && raf == null) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
  }
}

/* ==========================================================================
   scroll explode — each layer gets its own progress so the body opens in order
   ========================================================================== */
const explode = $('[data-explode]');
if (explode) {
  const stage = $('[data-explode-stage]');
  const layers = $$('.layer', explode);
  const parts = $$('[data-part]', explode);
  const labels = $('.mic-labels', explode);
  const rail = $('[data-explode-rail]');
  const pct = $('[data-explode-pct]');

  const order = [
    'layer--grille',
    'layer--magL',
    'layer--magR',
    'layer--ribbon',
    'layer--transformer'
  ];
  const starts = { 'layer--grille': 0, 'layer--magL': 0.14, 'layer--magR': 0.14, 'layer--ribbon': 0.3, 'layer--transformer': 0.46 };

  trackProgress(explode, (p) => {
    /* keep the drawing assembled for the first tenth and finished by 82% */
    const span = clamp((p - 0.08) / 0.7);
    const eased = 1 - Math.pow(1 - span, 2.4);

    layers.forEach((layer) => {
      const name = order.find((n) => layer.classList.contains(n));
      if (!name) {
        layer.style.setProperty('--p', eased.toFixed(4));
        return;
      }
      const local = clamp((eased - starts[name]) / (1 - starts[name]));
      const softened = 1 - Math.pow(1 - local, 1.7);
      layer.style.setProperty('--p', softened.toFixed(4));
    });

    const active = Math.min(parts.length - 1, Math.floor(eased * parts.length + 0.0001));
    parts.forEach((li, i) => li.classList.toggle('is-on', i <= active));

    if (labels) labels.classList.toggle('is-on', eased > 0.62);
    if (rail) rail.style.setProperty('--railp', (eased * 100).toFixed(1) + '%');
    if (pct) pct.textContent = String(Math.round(eased * 100)).padStart(2, '0');
    if (stage) stage.dataset.open = String(eased > 0.62);
  });
}

/* ==========================================================================
   pour gauge — 20 to 120 dB on a scroll-driven column
   ========================================================================== */
const pour = $('[data-pour]');
const ladder = [
  { db: 28, label: 'Room tone', note: 'Susaki at night, shutters down. The floor of every measurement we publish.' },
  { db: 38, label: 'A page turning', note: 'Paper on a wooden bench, one metre out. The ribbon still resolves it.' },
  { db: 52, label: 'Conversation', note: 'Two people at the far end of the chamber. Off-axis, the figure-8 lets it in.' },
  { db: 68, label: 'Fingerpicked guitar', note: 'Forty centimetres from the grille, where the K-2 does its work.' },
  { db: 82, label: 'Brass, three metres', note: 'Trumpet at the far mark. The ribbon does not compress; the preamp does.' },
  { db: 94, label: 'Drum kit, room', note: 'A kit in the ice house. This is where a passive ribbon needs the baffle.' },
  { db: 106, label: 'Bass cab, 1 m', note: 'Cabinet port at one metre. The 2.5 µm ribbon takes it with a 12 dB pad.' },
  { db: 118, label: 'Feedback threshold', note: 'Where a monitor and a figure-8 agree to disagree. We stop the ladder here.' }
];

if (pour) {
  const tube = $('.pour-tube', pour);
  const fill = $('[data-pour-fill]');
  const head = $('[data-pour-head]');
  const splEl = $('[data-spl]');
  const labelEl = $('[data-spl-label]');
  const noteEl = $('[data-spl-note]');
  const marks = $$('[data-mark]', pour);
  const ladderHost = $('[data-ladder]', pour);

  if (ladderHost) {
    ladderHost.innerHTML = ladder
      .map((s) => `<li data-stop="${s.db}"><b>${s.db}</b><span>${s.label}</span></li>`)
      .join('');
  }
  const stops = $$('[data-stop]', pour);

  let last = -1;
  trackProgress(pour, (p) => {
    const db = 28 + p * 90;
    const frac = clamp((db - 20) / 100, 0.02, 1);
    tube.style.setProperty('--fill', frac.toFixed(4));
    if (head) head.querySelector('b').textContent = db.toFixed(1);
    if (splEl) splEl.textContent = db.toFixed(1);

    let idx = 0;
    ladder.forEach((s, i) => {
      if (db >= s.db) idx = i;
    });
    if (idx !== last) {
      last = idx;
      const stop = ladder[idx];
      if (labelEl) labelEl.textContent = stop.label;
      if (noteEl) noteEl.textContent = stop.note;
      stops.forEach((li) => li.classList.toggle('is-on', Number(li.dataset.stop) <= stop.db));
      marks.forEach((m) => m.classList.toggle('is-on', Number(m.dataset.mark) <= db));
    }
  });
}

/* ==========================================================================
   polar tile — click for the measurement behind the drawing
   ========================================================================== */
const polar = $('[data-polar]');
if (polar) {
  const reveal = () => toast('Figure-8, measured', 'Null at 214 Hz · rear lobe −0.4 dB at 1 kHz');
  polar.addEventListener('click', reveal);
  polar.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      reveal();
    }
  });
}

/* the sound prompt's enable button sits on this page too; site.js handles it */
