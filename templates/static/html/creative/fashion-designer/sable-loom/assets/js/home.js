/* Sable & Loom — home: shed accordion, loom explode, warp-tension gauge */
(() => {
  'use strict';
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ---------------- shed accordion ---------------- */
  const sheds = Array.from(document.querySelectorAll('.shed'));
  let active = 0;
  const activate = (i, sound) => {
    if (i < 0 || i >= sheds.length) return;
    if (i !== active) {
      sheds.forEach((s, n) => {
        s.classList.toggle('is-active', n === i);
        s.setAttribute('aria-expanded', String(n === i));
      });
      active = i;
      if (sound && window.SL) window.SL.audio.clack(0.7);
    }
  };
  sheds.forEach((shed, i) => {
    shed.addEventListener('pointerenter', () => { if (finePointer.matches) activate(i, false); });
    shed.addEventListener('click', () => {
      activate(i, true);
      if (window.SL) window.SL.audio.clack(0.6);
    });
    shed.addEventListener('focus', () => activate(i, false));
    shed.addEventListener('keydown', (e) => {
      const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
      if (!keys.includes(e.key)) return;
      e.preventDefault();
      let next = i;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % sheds.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + sheds.length) % sheds.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = sheds.length - 1;
      activate(next, true);
      sheds[next].focus();
    });
  });

  /* ---------------- loom explode ---------------- */
  const section = document.querySelector('.explode');
  const svg = document.getElementById('loom-svg');
  const partsList = Array.from(document.querySelectorAll('.part'));
  const stageEl = document.querySelector('[data-stage]');
  const stageNote = document.querySelector('[data-stage-note]');
  const rail = document.querySelector('[data-explode-fill]');

  const NOTES = {
    warp: ['A · Warp beam', 'Warp beam — 7,680 ends, inspected Thursday'],
    heald: ['B · Heald frames', 'Heald frames — shafts 1–4, drawn 1-2-3-4'],
    reed: ['C · Reed & sley', 'Reed & sley — 120 cm, 12 dents per cm'],
    shuttle: ['D · Shuttle', 'Shuttle — boxwood, rewound twice a shift'],
    card: ['E · Punch-card chain', 'Punch-card chain — 2,640 cards, laced and oiled'],
    cloth: ['F · Cloth beam', 'Cloth beam — 42 turns to the metre']
  };

  const VECTORS = {
    warp: { x: 178, y: -178, rot: 0, cx: 560, cy: 256, start: 0.02, end: 0.34 },
    heald: { x: 0, y: 0, rot: 0, start: 0.14, end: 0.5 },
    reed: { x: -142, y: -152, rot: -4, cx: 296, cy: 300, start: 0.2, end: 0.56 },
    shuttle: { x: 26, y: 196, rot: -6, cx: 370, cy: 288, start: 0.28, end: 0.66 },
    card: { x: 128, y: 128, rot: 4, cx: 674, cy: 276, start: 0.36, end: 0.76 },
    cloth: { x: -128, y: 148, rot: 0, cx: 214, cy: 392, start: 0.44, end: 0.86 }
  };
  const HEALD_OFFSETS = [
    { x: 28, y: -74 },
    { x: 60, y: -124 },
    { x: 92, y: -174 },
    { x: 124, y: -224 }
  ];

  const groups = {};
  if (svg) {
    svg.querySelectorAll('[data-g]').forEach((g) => { groups[g.dataset.g] = g; });
  }

  // markers travel with their assembly
  if (svg) {
    svg.querySelectorAll('[data-m]').forEach((m) => {
      const g = groups[m.dataset.m];
      if (g) g.appendChild(m);
    });
  }

  let lastStation = -1;
  let p = 0;

  function drawExplode(progress) {
    p = clamp(progress, 0, 1);
    if (rail) rail.style.setProperty('--p', p.toFixed(4));

    Object.entries(VECTORS).forEach(([key, v]) => {
      const g = groups[key];
      if (!g) return;
      const local = ease(clamp((p - v.start) / (v.end - v.start), 0, 1));
      if (key === 'heald') {
        Array.from(g.querySelectorAll('[data-heald]')).forEach((h, i) => {
          const o = HEALD_OFFSETS[i] || { x: 0, y: 0 };
          h.setAttribute('transform', `translate(${(o.x * local).toFixed(2)} ${(o.y * local).toFixed(2)})`);
        });
      } else {
        const tx = (v.x * local).toFixed(2);
        const ty = (v.y * local).toFixed(2);
        g.setAttribute('transform', v.rot ? `translate(${tx} ${ty}) rotate(${(v.rot * local).toFixed(2)} ${v.cx} ${v.cy})` : `translate(${tx} ${ty})`);
      }
    });

    const frame = document.getElementById('loom-frame');
    if (frame) frame.setAttribute('opacity', (0.5 - 0.26 * p).toFixed(3));

    const idx = clamp(Math.floor(p * 6.15), 0, 5);
    const key = partsList[idx] ? partsList[idx].dataset.part : 'warp';
    partsList.forEach((li, i) => li.classList.toggle('is-active', i === idx));
    svg.querySelectorAll('[data-m]').forEach((m) => m.classList.toggle('is-lit', m.dataset.m === key));
    if (stageEl) stageEl.textContent = NOTES[key][0] + ' · ' + Math.round(p * 100) + '%';
    if (stageNote) stageNote.textContent = NOTES[key][1];
    if (idx !== lastStation && lastStation !== -1 && window.SL) window.SL.audio.clack(0.3);
    lastStation = idx;
  }

  /* ---------------- tension gauge ---------------- */
  const tensionSection = document.getElementById('tension');
  const gauge = document.getElementById('gauge');
  const fill = gauge ? gauge.querySelector('.gauge__fill') : null;
  const numEl = document.querySelector('[data-tension]');
  const stateEl = document.querySelector('[data-state]');
  let shownTension = 240;

  function drawTension(progress) {
    if (!gauge) return;
    const pp = clamp(progress, 0, 1);
    const tension = Math.round(60 + pp * 400);
    shownTension = tension;
    if (fill) fill.style.setProperty('--level', ((tension / 460) * 100).toFixed(2) + '%');
    if (numEl) numEl.textContent = String(tension);
    const over = tension > 340;
    const slack = tension < 140;
    gauge.classList.toggle('is-over', over);
    gauge.classList.toggle('is-slack', slack);
    if (stateEl) stateEl.textContent = over ? 'Over-tension' : slack ? 'Slack' : 'Working';
  }

  /* ---------------- scroll loop ---------------- */
  let ticking = false;
  function measure() {
    ticking = false;
    const vh = window.innerHeight;

    if (section) {
      const rect = section.getBoundingClientRect();
      const total = Math.max(1, rect.height - vh);
      drawExplode(-rect.top / total);
    }
    if (tensionSection) {
      const rect = tensionSection.getBoundingClientRect();
      drawTension((vh - rect.top) / (rect.height + vh * 0.6));
    }
  }
  function request() {
    if (!ticking) { ticking = true; requestAnimationFrame(measure); }
  }

  if (reduced.matches) {
    drawExplode(0.62);
    drawTension(0.45);
  } else {
    drawExplode(0);
    drawTension(0);
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    measure();
  }
  reduced.addEventListener('change', (e) => {
    if (e.matches) {
      drawExplode(0.62);
      drawTension(0.45);
      window.removeEventListener('scroll', request);
    } else {
      window.addEventListener('scroll', request, { passive: true });
      measure();
    }
  });

  // expose for the verification harness
  window.__sable = { drawExplode, drawTension, get tension() { return shownTension; } };
})();
