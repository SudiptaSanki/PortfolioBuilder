/* Soraia Glass — refraction sheet: the dispersion field, the ASCII caustic,
   the badge that follows the pointer, the popover and the finish carousel. */

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- dispersion field ---------------- */
const COLS = 26;
const ROWS = 12;

function band(u, v) {
  const centre = 0.14 + 0.66 * Math.pow(u, 1.35);
  const d = v - centre;
  return Math.exp(-(d * d) / 0.012);
}

function sample(i, j) {
  const u = i / (COLS - 1);
  const v = j / (ROWS - 1);
  const b = band(u, v);
  const lambda = Math.round(380 + 340 * clamp(0.18 + 0.62 * u + 0.3 * (1 - v) + 0.06 * Math.sin(u * 7.2 + v * 4.1), 0, 1));
  const delta = +(4.2 + 9.4 * b + 0.6 * Math.sin(u * 9.1 - v * 5.4)).toFixed(1);
  const ior = +(1.47 + 0.17 * (lambda - 380) / 340 * 0.62 + 0.03 * b).toFixed(3);
  const intensity = +clamp(b * (0.72 + 0.28 * Math.sin(u * 11 + 1.2)), 0, 1).toFixed(2);
  return { i, j, lambda, delta, ior, intensity, x: i * 10, y: j * 10 };
}

/* wavelength to rgb, standard approximation */
function nmToRgb(nm) {
  let r = 0, g = 0, b = 0;
  if (nm >= 380 && nm < 440) { r = -(nm - 440) / 60; b = 1; }
  else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
  else if (nm <= 780) { r = 1; }
  let f = 1;
  if (nm > 700) f = 0.3 + 0.7 * (780 - nm) / 80;
  if (nm < 420) f = 0.3 + 0.7 * (nm - 380) / 40;
  const gm = (c) => Math.round(255 * Math.pow(clamp(c, 0, 1) * f, 0.85));
  return `rgb(${gm(r)}, ${gm(g)}, ${gm(b)})`;
}

/* brand ramps for the other two modes */
const RAMP_DELTA = ['#0B2A46', '#0891B2', '#7FE0EE', '#F8FAFC', '#FFC96B', '#E08B14'];
const RAMP_IOR = ['#061326', '#0B3B58', '#0E7490', '#22D3EE', '#C9F6FD'];
function ramp(stops, t) {
  const x = clamp(t, 0, 1) * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(x));
  const f = x - i;
  const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const a = hex(stops[i]);
  const b = hex(stops[i + 1]);
  const m = a.map((v, k) => Math.round(v + (b[k] - v) * f));
  return `rgb(${m[0]}, ${m[1]}, ${m[2]})`;
}

const fieldEl = document.querySelector('[data-field]');
const cells = [];
let mode = 'lambda';
let cursor = { i: 13, j: 4 };

function shade(rgb, k) {
  const m = rgb.match(/\d+/g);
  if (!m) return rgb;
  return `rgb(${Math.round(+m[0] * k)}, ${Math.round(+m[1] * k)}, ${Math.round(+m[2] * k)})`;
}

function cellColour(s) {
  const k = 0.72 + 0.5 * clamp(s.intensity, 0, 1);
  if (mode === 'lambda') return shade(nmToRgb(s.lambda), k);
  if (mode === 'delta') return shade(ramp(RAMP_DELTA, (s.delta - 4) / 10.5), 0.72 + 0.5 * k);
  return shade(ramp(RAMP_IOR, (s.ior - 1.47) / 0.17), k);
}

function paintCell(el, s) {
  el.style.background = cellColour(s);
  el.dataset.lit = el === cells[cursor.j * COLS + cursor.i] ? 'true' : 'false';
}

if (fieldEl) {
  let html = '';
  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      html += `<span class="cell" data-i="${i}" data-j="${j}"></span>`;
    }
  }
  fieldEl.innerHTML = html;
  fieldEl.querySelectorAll('.cell').forEach((el, idx) => {
    const s = sample(Number(el.dataset.i), Number(el.dataset.j));
    cells[idx] = el;
    el._s = s;
    paintCell(el, s);
  });

  const roBig = document.querySelector('[data-ro-big]');
  const roUnit = document.querySelector('[data-ro-unit]');
  const roPos = document.querySelector('[data-ro-pos]');
  const roMode = document.querySelector('[data-ro-mode]');
  const roSwatch = document.querySelector('[data-ro-swatch]');
  const roLambda = document.querySelector('[data-ro-lambda]');
  const roDelta = document.querySelector('[data-ro-delta]');
  const roIor = document.querySelector('[data-ro-ior]');
  const roInt = document.querySelector('[data-ro-int]');
  const roXy = document.querySelector('[data-ro-xy]');
  const roNote = document.querySelector('[data-ro-note]');

  function noteFor(s) {
    if (s.lambda < 450) return 'Violet-blue. Rare, and only on the outer edge of a wide prism — it disappears the moment the angle changes.';
    if (s.lambda < 500) return 'Cyan. The colour most of our clients mean when they say "the glass should glow".';
    if (s.lambda < 560) return 'Green-cyan. Cool on the wall, almost neutral in the hand. This is where the amber film starts to take over.';
    if (s.lambda < 610) return 'Yellow-amber. The band that carries furthest across a floor, which is why lobbies use it.';
    if (s.lambda < 660) return 'Orange. Warm, low, and it only shows when the sun is under thirty degrees.';
    return 'Deep red at the fringe. On a facade you see it for twenty minutes a day in June, and never in December.';
  }

  function readout(s) {
    const el = cells[s.j * COLS + s.i];
    cells.forEach((c) => { c.dataset.lit = 'false'; });
    if (el) el.dataset.lit = 'true';
    if (roBig) {
      roBig.textContent = mode === 'lambda' ? String(s.lambda) : mode === 'delta' ? s.delta.toFixed(1) : s.ior.toFixed(2);
      roUnit.textContent = mode === 'lambda' ? 'nm' : mode === 'delta' ? '°' : 'IOR';
    }
    if (roPos) roPos.textContent = `Patch ${String(s.i + 1).padStart(2, '0')} / ${String(s.j + 1).padStart(2, '0')}`;
    if (roMode) roMode.textContent = mode === 'lambda' ? 'λ · wavelength' : mode === 'delta' ? 'Δ° · dispersion' : 'n · index';
    if (roSwatch) roSwatch.style.background = cellColour(s);
    if (roLambda) roLambda.textContent = `${s.lambda} nm`;
    if (roDelta) roDelta.textContent = `${s.delta.toFixed(1)}°`;
    if (roIor) roIor.textContent = s.ior.toFixed(3);
    if (roInt) roInt.textContent = s.intensity.toFixed(2);
    if (roXy) roXy.textContent = `${s.x} × ${s.y} mm`;
    if (roNote) roNote.textContent = noteFor(s);
  }

  fieldEl.addEventListener('pointermove', (e) => {
    const t = e.target.closest('.cell');
    if (!t) return;
    cursor = { i: Number(t.dataset.i), j: Number(t.dataset.j) };
    readout(sample(cursor.i, cursor.j));
  });

  fieldEl.addEventListener('pointerleave', () => {
    cells.forEach((c) => { c.dataset.lit = 'false'; });
  });

  fieldEl.addEventListener('keydown', (e) => {
    const k = e.key;
    let moved = true;
    if (k === 'ArrowRight') cursor.i = Math.min(COLS - 1, cursor.i + 1);
    else if (k === 'ArrowLeft') cursor.i = Math.max(0, cursor.i - 1);
    else if (k === 'ArrowDown') cursor.j = Math.min(ROWS - 1, cursor.j + 1);
    else if (k === 'ArrowUp') cursor.j = Math.max(0, cursor.j - 1);
    else if (k === 'Home') { cursor.i = 0; cursor.j = 0; }
    else if (k === 'End') { cursor.i = COLS - 1; cursor.j = ROWS - 1; }
    else moved = false;
    if (moved) {
      e.preventDefault();
      readout(sample(cursor.i, cursor.j));
      if (window.Soraia) window.Soraia.chime('row');
    }
  });

  document.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.mode;
      document.querySelectorAll('[data-mode]').forEach((b) => {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      cells.forEach((el) => paintCell(el, el._s));
      readout(sample(cursor.i, cursor.j));
      const lo = document.querySelector('[data-legend-lo]');
      const hi = document.querySelector('[data-legend-hi]');
      if (lo && hi) {
        if (mode === 'lambda') { lo.textContent = '380 nm'; hi.textContent = '720 nm'; }
        else if (mode === 'delta') { lo.textContent = '4.0°'; hi.textContent = '14.2°'; }
        else { lo.textContent = '1.470'; hi.textContent = '1.640'; }
      }
    });
  });

  readout(sample(cursor.i, cursor.j));
}

/* ---------------- ASCII caustic ---------------- */
const dimPre = document.querySelector('[data-ascii-dim]');
const brightPre = document.querySelector('[data-ascii-bright]');
const W = 64;
const H = 20;
const RAMP = ' .:-=+*#%@';

function buildAscii() {
  const rows = [];
  for (let y = 0; y < H; y++) {
    let line = '';
    for (let x = 0; x < W; x++) {
      const u = x / (W - 1);
      const v = y / (H - 1);
      const centre = 0.58 - 0.3 * Math.sin(u * 2.6);
      const core = Math.exp(-Math.pow((v - centre) * 5.4, 2));
      const ripple = 0.5 + 0.5 * Math.sin(u * 15 - v * 4.2);
      const far = Math.exp(-Math.pow((v - 0.16) * 4.2, 2)) * 0.28;
      const val = clamp(core * (0.46 + 0.54 * ripple) + far * ripple, 0, 1);
      line += RAMP[Math.min(RAMP.length - 1, Math.round(val * (RAMP.length - 1)))];
    }
    rows.push(line);
  }
  return rows;
}

function paintAscii(progress) {
  const rows = buildAscii();
  const cut = Math.round(progress * W);
  const bright = rows.map((line) => {
    let out = '';
    for (let x = 0; x < W; x++) {
      const ch = line[x];
      const hot = ch === '@' || ch === '%' || ch === '#';
      out += `<span${hot ? ' class="hot"' : ''}>${ch === ' ' ? '&nbsp;' : ch.replace('&', '&amp;').replace('<', '&lt;')}</span>`;
    }
    return out;
  }).join('\n');
  if (dimPre) dimPre.textContent = rows.join('\n');
  if (brightPre) brightPre.innerHTML = bright;
  const panel = brightPre && brightPre.parentElement;
  if (panel) panel.style.setProperty('--rev', `${cut}%`);
}

let asciiRun = 0;
function revealAscii() {
  if (!brightPre) return;
  const panel = brightPre.parentElement;
  if (reduce) {
    panel.style.setProperty('--rev', '120%');
    return;
  }
  const start = performance.now();
  const dur = 1500;
  cancelAnimationFrame(asciiRun);
  const step = (t) => {
    const p = clamp((t - start) / dur, 0, 1);
    panel.style.setProperty('--rev', `${(p * 112).toFixed(1)}%`);
    if (p < 1) asciiRun = requestAnimationFrame(step);
  };
  panel.style.setProperty('--rev', '0%');
  asciiRun = requestAnimationFrame(step);
}

paintAscii(1);
if (dimPre && brightPre) {
  const stage = brightPre.closest('.ascii-stage');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          revealAscii();
          io.disconnect();
        }
      });
    }, { threshold: 0.25 });
    if (stage) io.observe(stage);
  } else {
    revealAscii();
  }
  const replay = document.querySelector('[data-replay]');
  if (replay) replay.addEventListener('click', () => {
    revealAscii();
    if (window.Soraia) window.Soraia.chime('row');
  });
}

/* ---------------- eyes that follow you ---------------- */
const goggles = document.querySelector('[data-goggles]');
if (goggles) {
  const eyes = [
    { g: goggles.querySelector('[data-eye="0"]'), cx: 76, cy: 68 },
    { g: goggles.querySelector('[data-eye="1"]'), cx: 184, cy: 68 }
  ];
  let px = 0.5, py = 0.5, cx = 0.5, cy = 0.5;
  const set = () => {
    const rect = goggles.getBoundingClientRect();
    const r = clamp(Math.min(rect.width, rect.height) / 9, 6, 15);
    eyes.forEach((e) => {
      if (!e.g) return;
      const dx = (cx - 0.5) * 2 * r;
      const dy = (cy - 0.5) * 2 * r;
      e.g.setAttribute('transform', `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
    });
  };
  window.addEventListener('pointermove', (e) => {
    px = e.clientX / window.innerWidth;
    py = e.clientY / window.innerHeight;
  }, { passive: true });
  const loop = () => {
    cx += (px - cx) * 0.18;
    cy += (py - cy) * 0.18;
    set();
    requestAnimationFrame(loop);
  };
  if (reduce) set();
  else loop();

  if (!reduce) {
    const blink = () => {
      const pupils = goggles.querySelectorAll('.pupil');
      pupils.forEach((p) => p.setAttribute('r', '1.4'));
      window.setTimeout(() => pupils.forEach((p) => p.setAttribute('r', '11')), 110);
      window.setTimeout(blink, 3200 + Math.random() * 4200);
    };
    window.setTimeout(blink, 2600);
  }
}

/* ---------------- popover ---------------- */
const popBtn = document.querySelector('[data-pop-btn]');
const pop = document.querySelector('[data-pop]');
if (popBtn && pop) {
  const open = () => {
    pop.hidden = false;
    popBtn.setAttribute('aria-expanded', 'true');
    const r = pop.getBoundingClientRect();
    if (r.right > window.innerWidth - 12) {
      pop.style.left = 'auto';
      pop.style.right = '0';
    }
    const closeBtn = pop.querySelector('[data-pop-close]');
    if (closeBtn) closeBtn.focus();
  };
  const close = () => {
    pop.hidden = true;
    popBtn.setAttribute('aria-expanded', 'false');
    popBtn.focus();
  };
  popBtn.addEventListener('click', () => {
    if (pop.hidden) open(); else close();
    if (window.Soraia) window.Soraia.chime('row');
  });
  pop.querySelectorAll('[data-pop-close]').forEach((b) => b.addEventListener('click', close));
  document.addEventListener('click', (e) => {
    if (pop.hidden) return;
    if (pop.contains(e.target) || popBtn.contains(e.target)) return;
    close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !pop.hidden) close();
  });
}

/* ---------------- finish carousel ---------------- */
const car = document.querySelector('[data-carousel]');
if (car) {
  const prev = document.querySelector('[data-car-prev]');
  const next = document.querySelector('[data-car-next]');
  const bar = document.querySelector('[data-car-bar]');
  const slides = Array.from(car.children);

  const step = () => {
    const s = slides[0];
    if (!s) return 320;
    const gap = 14;
    return s.getBoundingClientRect().width + gap;
  };
  const sync = () => {
    const max = car.scrollWidth - car.clientWidth;
    if (prev) prev.disabled = car.scrollLeft <= 4;
    if (next) next.disabled = car.scrollLeft >= max - 4;
    if (bar) {
      const p = max > 0 ? car.scrollLeft / max : 0;
      const w = Math.max(0.18, car.clientWidth / car.scrollWidth);
      bar.style.width = `${w * 100}%`;
      bar.style.transform = `translateX(${(p * (1 - w) * 100) / w}%)`;
    }
  };
  if (prev) prev.addEventListener('click', () => car.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
  if (next) next.addEventListener('click', () => car.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
  car.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  window.addEventListener('resize', sync);
  car.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); car.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); car.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }); }
  });
  sync();
}
