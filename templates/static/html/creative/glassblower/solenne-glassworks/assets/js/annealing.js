/* Solenne Glassworks — annealing: heat map, ASCII cooling curve, polariscope eyes,
   popovers, tooltips and the programme carousel. */
(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= heat map ================= */
  const heat = $('[data-heat]');
  const ZONES = ['Crown', 'Top', 'Upper', 'Middle', 'Lower', 'Base', 'Door', 'Floor'];
  const OFFSET = [18, 10, 4, 0, -6, -12, -38, -24];
  const HOURS = 12;

  function tempAt(z, h) {
    const base = 560 - (560 - 120) * Math.pow(h / (HOURS - 1), 1.18);
    const doorTaper = z === 6 ? -Math.max(0, 18 - h * 4) : 0;
    const wobble = 5 * Math.sin(h * 1.15 + z * 0.9);
    return Math.round(base + OFFSET[z] + doorTaper + wobble);
  }

  const STOPS = [
    [90, [11, 59, 74]],
    [180, [14, 116, 144]],
    [300, [103, 232, 249]],
    [420, [241, 245, 249]],
    [500, [253, 164, 175]],
    [580, [244, 63, 94]]
  ];

  function rampColor(t) {
    let a = STOPS[0];
    let b = STOPS[STOPS.length - 1];
    for (let i = 0; i < STOPS.length - 1; i++) {
      if (t >= STOPS[i][0] && t <= STOPS[i + 1][0]) { a = STOPS[i]; b = STOPS[i + 1]; break; }
    }
    const k = (t - a[0]) / Math.max(1, b[0] - a[0]);
    const c = a[1].map((v, i) => Math.round(v + (b[1][i] - v) * Math.min(1, Math.max(0, k))));
    return 'rgb(' + c.join(',') + ')';
  }

  function textOn(rgb) {
    const m = rgb.match(/\d+/g).map(Number);
    const lum = (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255;
    return lum > 0.56 ? '#071622' : '#EFF7FA';
  }

  function stressAt(z, h) {
    const grad = Math.abs(tempAt(z, h) - tempAt(z, Math.min(HOURS - 1, h + 1)));
    return Math.round(Math.abs(OFFSET[z]) * 0.4 + grad * 0.9);
  }

  if (heat) {
    let html = '<div class="heat__corner">Zone / h</div>';
    for (let h = 0; h < HOURS; h++) html += '<div class="heat__hour">' + String(h).padStart(2, '0') + '</div>';
    ZONES.forEach((zone, z) => {
      html += '<div class="heat__zone">' + zone + '</div>';
      for (let h = 0; h < HOURS; h++) {
        const t = tempAt(z, h);
        const s = stressAt(z, h);
        const bg = rampColor(t);
        html += '<button class="heat__cell" type="button" data-cell data-zone="' + zone + '" data-hour="' + h + '" data-temp="' + t + '" data-stress="' + s + '"' +
          ' style="background:' + bg + ';color:' + textOn(bg) + '"' +
          ' aria-label="' + zone + ' zone, hour ' + h + ', ' + t + ' degrees, ' + s + ' megapascals">' + t + '</button>';
      }
    });
    heat.innerHTML = html;
  }

  /* ================= tooltip ================= */
  const tip = $('[data-tipbox]');

  function showTip(text, rect) {
    if (!tip) return;
    tip.textContent = text;
    tip.classList.add('is-on');
    tip.setAttribute('aria-hidden', 'false');
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    let x = rect.left + rect.width / 2;
    x = Math.max(w / 2 + 8, Math.min(window.innerWidth - w / 2 - 8, x));
    let y = rect.top - h - 9;
    if (y < 8) y = rect.bottom + 9;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  }

  function hideTip() {
    if (!tip) return;
    tip.classList.remove('is-on');
    tip.setAttribute('aria-hidden', 'true');
  }

  if (heat) {
    heat.addEventListener('pointerover', (e) => {
      const cell = e.target.closest('[data-cell]');
      if (!cell) return;
      const r = cell.getBoundingClientRect();
      const s = +cell.getAttribute('data-stress');
      const verdict = s > 12 ? 're-anneal' : s > 5 ? 'watch' : 'safe';
      showTip(cell.getAttribute('data-zone') + ' · ' + String(cell.getAttribute('data-hour')).padStart(2, '0') + ':00 · ' +
        cell.getAttribute('data-temp') + ' °C · ' + s + ' MPa · ' + verdict, r);
    });
    heat.addEventListener('pointerout', hideTip);
    heat.addEventListener('focusin', (e) => {
      const cell = e.target.closest('[data-cell]');
      if (!cell) return;
      showTip(cell.getAttribute('data-zone') + ' · hour ' + cell.getAttribute('data-hour') + ' · ' + cell.getAttribute('data-temp') + ' °C', cell.getBoundingClientRect());
    });
    heat.addEventListener('focusout', hideTip);
  }

  $$('[data-tip]').forEach((el) => {
    el.addEventListener('pointerenter', () => showTip(el.getAttribute('data-tip'), el.getBoundingClientRect()));
    el.addEventListener('pointerleave', hideTip);
    el.addEventListener('focus', () => showTip(el.getAttribute('data-tip'), el.getBoundingClientRect()));
    el.addEventListener('blur', hideTip);
  });

  /* ================= ASCII cooling curve ================= */
  const ascii = $('[data-ascii]');
  const asciiText = $('[data-ascii-text]');
  const replay = $('[data-ascii-replay]');
  const W = 84;
  const H = 20;
  const AX = 6;

  function tempCurve(t) {
    if (t <= 1) return 20 + 540 * t;                       /* ramp in */
    if (t <= 2) return 560;                                 /* hold */
    return 560 - 500 * (1 - Math.exp(-(t - 2) / 2.6));      /* controlled cool */
  }

  function buildAscii() {
    const rows = Array.from({ length: H }, () => Array(W).fill(' '));
    for (let r = 0; r < H; r++) rows[r][AX] = '|';
    rows[H - 1][AX] = '+';
    for (let c = AX + 1; c < W - 1; c++) rows[H - 1][c] = '-';
    const labels = [['600', 0], ['400', 6], ['200', 13], ['0', 19]];
    labels.forEach(([lab, r]) => {
      const txt = lab.padStart(3, ' ');
      for (let i = 0; i < 3; i++) rows[r][i] = txt[i];
    });

    const x0 = AX + 2;
    const x1 = W - 6;
    let prevRow = null;
    for (let c = x0; c <= x1; c++) {
      const t = ((c - x0) / (x1 - x0)) * 12;
      const temp = tempCurve(t);
      const row = Math.round(((600 - temp) / 600) * (H - 1));
      const ch = t > 1 && t <= 2 ? '=' : '.';
      if (prevRow !== null && Math.abs(row - prevRow) > 1) {
        const step = row > prevRow ? 1 : -1;
        for (let r = prevRow + step; r !== row; r += step) {
          if (rows[r][c] === ' ') rows[r][c] = '|';
        }
      }
      if (rows[row][c] === ' ') rows[row][c] = ch;
      prevRow = row;
    }

    const axisRow = H - 1;
    const hourMarks = [[0, '0'], [4, '4'], [8, '8'], [12, '12 h']];
    hourMarks.forEach(([h, lab]) => {
      const c = x0 + Math.round((h / 12) * (x1 - x0));
      for (let i = 0; i < lab.length; i++) {
        if (c + i < W) rows[axisRow][c + i] = lab[i];
      }
    });
    return rows.map((r) => r.join('').replace(/\s+$/, '')).join('\n');
  }

  const trace = buildAscii();
  let revealed = 0;
  let animating = false;

  function setReveal(n) {
    revealed = Math.max(0, Math.min(trace.length, Math.round(n)));
    if (asciiText) asciiText.textContent = trace.slice(0, revealed);
    if (ascii) ascii.setAttribute('data-revealed', String(revealed === trace.length));
  }

  function scrollReveal() {
    if (!ascii || animating) return;
    const r = ascii.getBoundingClientRect();
    const vh = window.innerHeight;
    const span = Math.max(1, r.height);
    const p = Math.min(1, Math.max(0, (vh * 0.95 - r.top) / span));
    setReveal(trace.length * p);
  }

  if (ascii) {
    if (reduce) setReveal(trace.length);
    else {
      setReveal(0);
      window.addEventListener('scroll', scrollReveal, { passive: true });
      window.addEventListener('resize', scrollReveal);
      setTimeout(scrollReveal, 60);
    }
  }

  if (replay && asciiText) {
    replay.addEventListener('click', () => {
      if (animating) return;
      animating = true;
      const start = performance.now();
      const dur = reduce ? 0 : 2100;
      function step(now) {
        const k = dur ? Math.min(1, (now - start) / dur) : 1;
        setReveal(trace.length * k);
        if (k < 1) requestAnimationFrame(step);
        else { animating = false; scrollReveal(); }
      }
      requestAnimationFrame(step);
    });
  }

  /* ================= polariscope eyes ================= */
  const eyes = $$('[data-eye]');
  const strain = $('[data-strain]');
  const strainOut = $('[data-strain-out]');
  const verdict = $('[data-strain-verdict]');
  const lambdas = $$('[data-lambda]');
  let pupils = eyes.map((eye) => eye.querySelector('[data-pupil]'));

  function hexToRgb(h) {
    const n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mix(a, b, k) {
    const A = hexToRgb(a); const B = hexToRgb(b);
    return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',') + ')';
  }

  function applyStrain(v) {
    const k = v / 10;
    const color = mix('#06B6D4', '#F43F5E', k);
    eyes.forEach((eye) => {
      eye.style.setProperty('--fringe', color);
      const colors = [mix('#06B6D4', '#F43F5E', k * 0.25), '#F1F5F9', mix('#06B6D4', '#F43F5E', 0.55 + k * 0.45)];
      eye.querySelectorAll('.eye__fringe circle').forEach((c, i) => {
        c.setAttribute('stroke', colors[i % 3]);
        c.setAttribute('stroke-opacity', (0.22 + k * 0.5).toFixed(2));
      });
      const iris = eye.querySelector('.eye__iris circle');
      if (iris) iris.setAttribute('stroke', color);
    });
    lambdas.forEach((el, i) => {
      el.textContent = (0.08 + k * 1.05 + i * 0.02).toFixed(2);
    });
    if (strainOut) strainOut.textContent = String(v);
    if (verdict) {
      verdict.textContent = v <= 2 ? 'Clean' : v <= 6 ? 'Acceptable' : v <= 8 ? 'Watch' : 'Re-anneal';
      verdict.style.color = v > 8 ? 'var(--coral-text)' : 'var(--accent)';
    }
  }

  if (strain) {
    applyStrain(parseInt(strain.value, 10));
    strain.addEventListener('input', () => applyStrain(parseInt(strain.value, 10)));
  }

  function steer(clientX, clientY) {
    eyes.forEach((eye, i) => {
      const pupil = pupils[i];
      if (!pupil) return;
      const r = eye.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const len = Math.hypot(dx, dy) || 1;
      const max = r.width * 0.055;
      const scale = Math.min(max, len) / len;
      dx *= scale; dy *= scale;
      pupil.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
    });
  }

  if (eyes.length && !reduce) {
    window.addEventListener('pointermove', (e) => steer(e.clientX, e.clientY), { passive: true });
    document.addEventListener('pointerleave', () => steer(-9999, -9999));
    eyes.forEach((eye, i) => {
      eye.addEventListener('keydown', (e) => {
        const pupil = pupils[i];
        if (!pupil) return;
        const map = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] };
        const d = map[e.key];
        if (!d) return;
        e.preventDefault();
        const r = eye.getBoundingClientRect();
        steer(r.left + r.width / 2 + d[0] * 6, r.top + r.height / 2 + d[1] * 6);
      });
    });
    if (eyes[0]) eyes[0].classList.add('is-tracking');
    setInterval(() => {
      if (document.hidden) return;
      const eye = eyes[Math.floor(Math.random() * eyes.length)];
      eye.classList.add('is-blink');
      setTimeout(() => eye.classList.remove('is-blink'), 170);
    }, 5200);
  }

  /* ================= popovers ================= */
  const defs = $$('[data-pop]');

  function closePops(except) {
    defs.forEach((d) => {
      if (d === except) return;
      d.classList.remove('is-open');
      const b = d.querySelector('[data-pop-btn]');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }

  defs.forEach((d) => {
    const btn = d.querySelector('[data-pop-btn]');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !d.classList.contains('is-open');
      closePops(d);
      d.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (open) {
        const pop = d.querySelector('.pop');
        if (pop) {
          const close = () => { d.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); };
          const onDoc = (ev) => { if (!d.contains(ev.target)) { close(); document.removeEventListener('click', onDoc); } };
          setTimeout(() => document.addEventListener('click', onDoc), 0);
        }
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closePops(null); hideTip(); }
  });

  /* ================= carousel ================= */
  const car = $('[data-car]');
  if (car) {
    const track = $('[data-car-track]', car);
    const view = $('[data-car-view]', car);
    const dots = $('[data-car-dots]', car);
    const slides = $$('.car__slide', car);
    let index = 0;

    if (dots) {
      dots.innerHTML = slides.map((s, i) =>
        '<button type="button" data-dot="' + i + '" aria-label="Go to programme ' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : '') + '></button>'
      ).join('');
    }

    function go(i) {
      index = (i + slides.length) % slides.length;
      if (track) track.style.transform = 'translateX(' + (-index * 100) + '%)';
      $$('[data-dot]', car).forEach((d, k) => d.setAttribute('aria-current', String(k === index)));
      slides.forEach((s, k) => s.setAttribute('aria-hidden', String(k !== index)));
    }

    car.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-dot]');
      if (dot) { go(parseInt(dot.getAttribute('data-dot'), 10)); return; }
      if (e.target.closest('[data-car-prev]')) { go(index - 1); return; }
      if (e.target.closest('[data-car-next]')) { go(index + 1); }
    });

    if (view) {
      view.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
      });
      let sx = null;
      view.addEventListener('pointerdown', (e) => { sx = e.clientX; });
      view.addEventListener('pointerup', (e) => {
        if (sx === null) return;
        const d = e.clientX - sx;
        sx = null;
        if (Math.abs(d) > 36) go(index + (d < 0 ? 1 : -1));
      });
      view.addEventListener('pointercancel', () => { sx = null; });
    }
    go(0);
    window.__anneal = { go, index: () => index };
  }
})();
