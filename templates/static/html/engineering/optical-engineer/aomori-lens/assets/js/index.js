/* ==========================================================================
   Aomori Lens — index: hero stack, scroll explode, field-of-view gauge,
   bench calibration toasts
   ========================================================================== */

import { StackRenderer, STACK_LAYERS } from './art.js';
import { boot, toast, reduced } from './core.js';

boot();

const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const frame = () => new Promise((r) => requestAnimationFrame(() => r()));

/* ---------------- hero assembly ---------------- */

const heroCv = document.getElementById('heroCanvas');
const hero = heroCv ? new StackRenderer(heroCv, { idle: true, fit: "hero", base: 0.125, cy: 0.5 }) : null;

if (hero) {
  const stage = heroCv.parentElement;
  let visible = true;

  const sizeHero = () => {
    const r = stage.getBoundingClientRect();
    hero.resize(Math.round(r.width), Math.round(r.height));
  };
  new ResizeObserver(sizeHero).observe(stage);
  sizeHero();

  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(stage);

  if (!reduced()) {
    const spin = (t) => {
      if (visible) {
        hero.time = t;
        hero.draw();
      }
      requestAnimationFrame(spin);
    };
    requestAnimationFrame(spin);
  }
}

/* ---------------- exploded assembly ---------------- */

const sec = document.querySelector('[data-explode]');
const stackCv = document.getElementById('stackCanvas');
const stack = stackCv ? new StackRenderer(stackCv, { idle: false }) : null;
const pctOut = document.querySelector('[data-explode-pct]');
const readout = document.querySelector('[data-readout]');
const picksHost = document.querySelector('[data-picks]');
const labelsHost = document.querySelector('[data-labels]');
const wrap = document.querySelector('[data-canvas-wrap]');

let active = null;
const labels = [];

function describe(i) {
  const L = STACK_LAYERS[i];
  return `${L.no} — ${L.name}. ${L.spec}`;
}

function setActive(i) {
  active = i === active ? null : i;
  if (stack) stack.setActive(active);
  labels.forEach((el, idx) => {
    el.classList.toggle('is-active', idx === active);
    el.setAttribute('aria-pressed', String(idx === active));
  });
  Array.from(picksHost?.children || []).forEach((el, idx) => {
    el.setAttribute('aria-pressed', String(idx === active));
  });
  if (readout) {
    readout.textContent = active == null
      ? 'Pick a layer: the assembly is seven parts, front ring to mount.'
      : `${STACK_LAYERS[active].no} — ${STACK_LAYERS[active].name}. ${STACK_LAYERS[active].spec}. ${STACK_LAYERS[active].blurb}`;
  }
}

if (stack && wrap) {
  const sizeStack = () => {
    const r = wrap.getBoundingClientRect();
    stack.resize(Math.round(r.width), Math.round(r.height));
    layoutLabels();
  };
  new ResizeObserver(sizeStack).observe(wrap);

  STACK_LAYERS.forEach((L, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'layer-label ' + (i % 2 === 0 ? 'layer-label--r' : 'layer-label--l');
    btn.innerHTML = `<b><span>${L.no}</span>${L.short}</b><strong>${L.short}</strong><small>${L.spec}</small>`;
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', describe(i));
    btn.addEventListener('click', () => setActive(i));
    labelsHost.appendChild(btn);
    labels.push(btn);

    const pick = document.createElement('button');
    pick.type = 'button';
    pick.className = 'layer-pick';
    pick.textContent = `${L.no} ${L.short.split(' ')[0]}`;
    pick.setAttribute('aria-pressed', 'false');
    pick.addEventListener('click', () => setActive(i));
    picksHost.appendChild(pick);
  });

  stackCv.addEventListener('click', (e) => {
    const r = stackCv.getBoundingClientRect();
    const hit = stack.hitTest(e.clientX - r.left, e.clientY - r.top);
    if (hit != null) setActive(hit);
  });

  function layoutLabels() {
    if (!labels.length) return;
    const W = wrap.clientWidth;
    const LW = 176;
    stack.geometry.forEach((g, i) => {
      if (!g) return;
      const el = labels[i];
      const gapPx = 46;
      const rightAnchor = g.x + g.rx * 0.98 + gapPx;
      const leftAnchor = g.x - (g.rx * 0.98 + gapPx);
      let onRight = W >= 900 ? i % 2 === 0 : true;
      if (onRight && rightAnchor + LW > W - 10) onRight = false;
      if (!onRight && leftAnchor - LW < 10) onRight = true;
      if (onRight) {
        el.style.left = rightAnchor + 'px';
        el.style.right = 'auto';
      } else {
        el.style.right = (W - leftAnchor) + 'px';
        el.style.left = 'auto';
      }
      el.style.top = g.y + 'px';
      el.classList.toggle('layer-label--r', onRight);
      el.classList.toggle('layer-label--l', !onRight);
    });
  }

  let lastP = -1;
  const onScroll = () => {
    const rect = sec.getBoundingClientRect();
    const total = Math.max(1, rect.height - window.innerHeight);
    const p = clamp(-rect.top / total);
    if (Math.abs(p - lastP) > 0.0015 || lastP < 0) {
      lastP = p;
      stack.setProgress(p);
      layoutLabels();
      if (pctOut) pctOut.textContent = String(Math.round(p * 100)).padStart(2, '0') + '%';
      if (p > 0.55 && !window.__aomoriOpen) {
        window.__aomoriOpen = true;
        toast({ title: 'Assembly open', msg: 'Seven layers separated. Pick one to read its spec.', tone: 'cyan' });
      }
      labels.forEach((el, i) => {
        const near = stack.geometry[i];
        el.style.opacity = near && p > 0.2 ? String(clamp((p - 0.2) * 4)) : '0';
      });
    }
  };
  window.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
  sizeStack();
  onScroll();
}

/* ---------------- iris control ---------------- */

const iris = document.querySelector('[data-iris]');
const fstopRead = document.querySelector('[data-fstop-read]');
const irisNote = document.querySelector('[data-iris-note]');
const barFstop = document.querySelector('[data-bar-fstop]');

function paintSliders() {
  document.querySelectorAll('.slider').forEach((el) => {
    const min = Number(el.min);
    const max = Number(el.max);
    const v = Number(el.value);
    el.style.setProperty('--fill', ((v - min) / (max - min)) * 100 + '%');
  });
}

function apertureCopy(f) {
  const opening = 55 / f;
  const blades = f > 11 ? 'the opening is a clean eleven-sided polygon' : 'the blades overlap by 0.9 mm at this setting';
  return `Opening ${opening.toFixed(1)} mm across. Eleven blades hand-lapped flat, ${blades}.`;
}

if (iris) {
  const apply = () => {
    const f = Number(iris.value);
    if (stack) stack.setAperture(f);
    if (fstopRead) fstopRead.textContent = 'f/' + (f < 10 ? f.toFixed(1) : Math.round(f));
    if (barFstop) barFstop.textContent = (f < 10 ? f.toFixed(1) : Math.round(f));
    if (irisNote) irisNote.textContent = apertureCopy(f);
    paintSliders();
  };
  iris.addEventListener('input', apply);
  apply();
} else {
  paintSliders();
}

/* ---------------- field of view ---------------- */

const pour = document.querySelector('[data-pour]');
if (pour) {
  const focalOut = document.querySelector('[data-focal]');
  const copyOut = document.querySelector('[data-focal-copy]');
  const fovOut = document.querySelector('[data-fov]');
  const closeOut = document.querySelector('[data-close]');
  const threadOut = document.querySelector('[data-thread]');
  const fill = document.querySelector('[data-gauge-fill]');
  const head = document.querySelector('[data-gauge-head]');
  const gauge = document.querySelector('[data-gauge]');
  const coneFill = document.querySelector('[data-cone-fill]');
  const coneTop = document.querySelector('[data-cone-top]');
  const coneBot = document.querySelector('[data-cone-bot]');

  const MIN = 18, MAX = 135;
  const marks = [18, 24, 35, 50, 85, 135];

  if (gauge) {
    for (const m of marks) {
      const tick = document.createElement('div');
      tick.className = 'gauge__mark is-major';
      tick.style.left = ((m - MIN) / (MAX - MIN)) * 100 + '%';
      gauge.appendChild(tick);
      const n = document.createElement('span');
      n.className = 'gauge__num';
      n.textContent = m;
      n.style.left = ((m - MIN) / (MAX - MIN)) * 100 + '%';
      gauge.appendChild(n);
    }
  }

  const copy = (f) => {
    if (f < 24) return 'Wide. Corners hold without a filter, and the room stays in the frame.';
    if (f < 41) return 'Reportage. Two people at a table, nothing between them.';
    if (f < 71) return 'Standard. What the eye takes in before it starts choosing.';
    if (f < 111) return 'Short tele. Faces at four metres, the background drops away.';
    return 'Long. The ridge line compresses into one plane and the light stacks up.';
  };

  let lastF = -1;
  const onPour = () => {
    const rect = pour.getBoundingClientRect();
    const total = Math.max(1, rect.height - window.innerHeight);
    const p = clamp(-rect.top / total);
    const f = Math.round(lerp(MIN, MAX, Math.pow(p, 0.85)));
    if (f === lastF) return;
    lastF = f;
    const fov = 2 * Math.atan(43.27 / (2 * f)) * 180 / Math.PI;
    if (focalOut) focalOut.textContent = f;
    if (copyOut) copyOut.textContent = copy(f);
    if (fovOut) fovOut.textContent = fov.toFixed(1) + '°';
    if (closeOut) closeOut.textContent = (f < 35 ? 0.25 : f < 60 ? 0.45 : f < 100 ? 0.7 : 1.0).toFixed(2) + ' m';
    if (threadOut) threadOut.textContent = (f < 28 ? 52 : f < 60 ? 62 : 72) + ' mm';
    const frac = (f - MIN) / (MAX - MIN);
    if (fill) fill.style.width = frac * 100 + '%';
    if (head) head.style.left = frac * 100 + '%';
    const half = 150 * (Math.tan((fov / 2) * Math.PI / 180) / Math.tan(50 * Math.PI / 180));
    const h = Math.max(14, Math.min(146, half));
    if (coneTop) coneTop.setAttribute('d', `M72 150 L560 ${150 - h}`);
    if (coneBot) coneBot.setAttribute('d', `M72 150 L560 ${150 + h}`);
    if (coneFill) coneFill.setAttribute('d', `M72 150 L560 ${150 - h} L560 ${150 + h} Z`);
  };
  window.addEventListener('scroll', () => requestAnimationFrame(onPour), { passive: true });
  onPour();
}

/* ---------------- calibration toasts ---------------- */

const log = document.querySelector('[data-log]');

function logLine(html) {
  if (!log) return;
  const d = document.createElement('div');
  d.innerHTML = html;
  log.appendChild(d);
  while (log.children.length > 9) log.removeChild(log.firstElementChild);
}

const RUNS = {
  rangefinder: {
    title: 'Rangefinder',
    steps: [
      ['Patching at 1 m', '<b>1 m</b> · patch within 0.4 arcmin'],
      ['Patching at 3 m', '<b>3 m</b> · patch within 0.3 arcmin'],
      ['Patching at infinity', '<b>∞</b> · patch within 0.2 arcmin'],
      ['Locked', '<i>Cam set</i> · medium thread locker, 2 h cure']
    ]
  },
  infinity: {
    title: 'Infinity stop',
    steps: [
      ['Collimating', 'Target 60 m equivalent, collimator 2,800 mm'],
      ['Reading', 'Focus at <b>+0.018 mm</b> past the stop'],
      ['Shimming', '0.05 mm shim removed, re-read'],
      ['Locked', '<b>+0.004 mm</b> · within tolerance']
    ]
  },
  blades: {
    title: 'Aperture sweep',
    steps: [
      ['Sweeping 1.4 to 16', 'Eleven blades, dry cycle'],
      ['Checking equal gaps', 'Widest gap <b>0.03 mm</b>, narrowest <b>0.02 mm</b>'],
      ['Returning to open', 'No oil trace on the blades'],
      ['Done', '<i>Iris clean</i> · 240 cycles logged']
    ]
  }
};

document.querySelectorAll('[data-run]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const run = RUNS[btn.dataset.run];
    if (!run) return;
    btn.disabled = true;
    logLine(`RUN · ${run.title.toLowerCase()}`);
    for (let i = 0; i < run.steps.length; i++) {
      await new Promise((r) => setTimeout(r, 520));
      const [t, m] = run.steps[i];
      logLine(`${i === run.steps.length - 1 ? 'PASS' : '...'} · ${t} — ${m}`);
      if (i === run.steps.length - 1) {
        toast({ title: run.title + ' complete', msg: m.replace(/<[^>]+>/g, ''), tone: 'ok' });
      }
    }
    btn.disabled = false;
  });
});

export { frame };
