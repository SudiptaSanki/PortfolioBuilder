/* ==========================================================================
   Aomori Lens — bench: MTF field map, ASCII ray trace, TLR eyes,
   glass notes, coating carousel
   ========================================================================== */

import { drawHeat, drawCoatDisc } from './art.js';
import { boot, reduced } from './core.js';

boot();
const reducedMotion = reduced();

/* ---------------- MTF field map ---------------- */

const heatCv = document.getElementById('heatCanvas');
const heatMeta = document.querySelector('[data-heat-meta]');
const heatHover = document.querySelector('[data-heat-hover]');
const heatWrap = document.querySelector('[data-heat]');

const LENS_DATA = {
  '55': { name: 'Hakkōda 55/1.4', base: 0.95, fall: 0.55, astig: 0.055, label: 'f/1.4' },
  '21': { name: 'Hakkōda 21/3.5', base: 0.86, fall: 0.34, astig: 0.085, label: 'f/3.5' },
  '90': { name: 'Tsugaru 90/2.8', base: 0.90, fall: 0.40, astig: 0.035, label: 'f/2.8' },
  '135': { name: 'Shirakami 135/4', base: 0.93, fall: 0.30, astig: 0.025, label: 'f/4' }
};

const heatState = { lens: '55', stop: 0 };

function valueAt(u, v) {
  const d = LENS_DATA[heatState.lens];
  const dx = (u - 0.5) * 2;
  const dy = (v - 0.5) * 2;
  const r = Math.min(1, Math.hypot(dx, dy) / 1.32);
  const ang = Math.atan2(dy, dx);
  const ast = d.astig * Math.sin(2 * ang) * r * r;
  const gain = heatState.stop * 0.075 * r;
  const grain = 0.018 * Math.sin(u * 43) * Math.cos(v * 37);
  return Math.max(0.06, Math.min(1, d.base - d.fall * Math.pow(r, 2.1) + ast + gain + grain));
}

const COLS = 32;
const ROWS = 20;

function paintHeat() {
  if (!heatCv) return;
  const w = heatWrap.clientWidth;
  const h = heatWrap.clientHeight;
  heatCv.width = Math.round(w * Math.min(devicePixelRatio || 1, 2));
  heatCv.height = Math.round(h * Math.min(devicePixelRatio || 1, 2));
  drawHeat(heatCv, COLS, ROWS, (u, v) => valueAt(u, v));
  if (heatMeta) heatMeta.textContent = 'MTF50 · ' + LENS_DATA[heatState.lens].name + ' · ' + (heatState.stop === 0 ? LENS_DATA[heatState.lens].label : '−' + heatState.stop + ' stops');
}

if (heatCv) {
  paintHeat();
  new ResizeObserver(() => paintHeat()).observe(heatWrap);

  document.querySelectorAll('[data-heat-lens]').forEach((b) => {
    b.addEventListener('click', () => {
      heatState.lens = b.dataset.heatLens;
      document.querySelectorAll('[data-heat-lens]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      paintHeat();
    });
  });
  document.querySelectorAll('[data-heat-stop]').forEach((b) => {
    b.addEventListener('click', () => {
      heatState.stop = Number(b.dataset.heatStop);
      document.querySelectorAll('[data-heat-stop]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      paintHeat();
    });
  });

  heatWrap.addEventListener('pointermove', (e) => {
    const r = heatWrap.getBoundingClientRect();
    const u = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const v = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    const val = valueAt(u, v);
    const lp = Math.round(24 + val * 40);
    const dxPct = Math.round(Math.abs(u - 0.5) * 200);
    const dyPct = Math.round(Math.abs(v - 0.5) * 200);
    const field = Math.round(Math.min(100, Math.hypot(dxPct, dyPct)));
    heatHover.textContent = `${lp} lp/mm · ${field}% field`;
    heatHover.style.left = (u * 100) + '%';
    heatHover.style.top = (v * 100) + '%';
    heatHover.classList.add('is-on');
  });
  heatWrap.addEventListener('pointerleave', () => heatHover.classList.remove('is-on'));
}

/* ---------------- ASCII ray trace ---------------- */

const asciiHost = document.querySelector('[data-ascii]');
const traceSection = document.getElementById('trace');

const TRACE_W = 92;
const TRACE_H = 22;
const TRACE_CY = 11;

function buildTrace() {
  const rows = Array.from({ length: TRACE_H }, () => Array(TRACE_W).fill(' '));
  const kinds = Array.from({ length: TRACE_H }, () => Array(TRACE_W).fill(''));
  const put = (x, y, ch, kind = 'ray') => {
    if (x < 0 || x >= TRACE_W || y < 0 || y >= TRACE_H) return;
    rows[y][x] = ch;
    kinds[y][x] = kind;
  };

  const lensX = [20, 30, 42, 55, 68];
  const focusX = 85;
  const offsets = [-9, -4.5, 0, 4.5, 9];
  const k = 0.66;

  // rays: piecewise straight between the surfaces
  for (const off of offsets) {
    const pts = [{ x: 1, y: off }];
    let y = off;
    for (let j = 0; j < lensX.length; j++) {
      y = j === lensX.length - 1 ? 0 : y * k + (off === 0 ? 0 : off * 0.04);
      pts.push({ x: lensX[j] + 1, y });
    }
    pts.push({ x: focusX, y: 0 });

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const steps = Math.max(1, Math.round(b.x - a.x));
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const x = Math.round(a.x + (b.x - a.x) * t);
        const yy = a.y + (b.y - a.y) * t;
        const row = Math.round(TRACE_CY - yy);
        const dy = b.y - a.y;
        const ch = Math.abs(dy) < 0.4 ? '─' : dy > 0 ? '/' : '\\';
        if (x > 1 && x < focusX) put(x, row, ch);
      }
    }
    put(focusX, TRACE_CY, '●', 'focus');
  }

  // lens elements: ) ( pair, taller in the middle of the stack
  lensX.forEach((x, j) => {
    const half = 10 - j * 0.7;
    for (let yy = -Math.round(half); yy <= Math.round(half); yy++) {
      put(x, TRACE_CY - yy, ')', 'lens');
      put(x + 1, TRACE_CY - yy, '(', 'lens');
    }
  });

  // labels
  const putText = (x, y, text, kind) => {
    for (let i = 0; i < text.length; i++) put(x + i, y, text[i], kind);
  };
  putText(1, 0, 'APO 55 · f/1.4 · 587.6 nm · 5 rays · 12 surfaces', 'label');
  putText(1, TRACE_H - 1, 'object', 'label');
  putText(focusX - 5, TRACE_H - 1, 'image plane', 'label');

  const html = rows.map((row, y) => {
    let out = '';
    let i = 0;
    while (i < TRACE_W) {
      const kind = kinds[y][i];
      let j = i;
      while (j < TRACE_W && kinds[y][j] === kind) j++;
      let seg = row.slice(i, j).join('');
      seg = seg.replace(/&/g, '&amp;').replace(/</g, '&lt;');
      if (kind === 'lens') out += `<span class="el">${seg}</span>`;
      else if (kind === 'label') out += `<span class="lb">${seg}</span>`;
      else if (kind === 'focus') out += `<span class="fc">${seg}</span>`;
      else out += seg || ' ';
      i = j;
    }
    return out;
  });

  return { lines: html, total: TRACE_W * TRACE_H };
}

let traceLines = null;

function clipHtml(html, n) {
  let out = '';
  let count = 0;
  let i = 0;
  let open = 0;
  while (i < html.length && count < n) {
    if (html[i] === '<') {
      const e = html.indexOf('>', i);
      const tag = html.slice(i, e + 1);
      out += tag;
      if (tag.startsWith('<span')) open++;
      else if (tag === '</span>') open--;
      i = e + 1;
    } else {
      out += html[i];
      count++;
      i++;
    }
  }
  while (open-- > 0) out += '</span>';
  return out;
}

function paintTrace(count) {
  if (!asciiHost || !traceLines) return;
  const total = TRACE_W * TRACE_H;
  const c = Math.max(0, Math.min(total, count));
  const lines = Math.min(TRACE_H, Math.ceil(c / TRACE_W));
  const out = [];
  for (let i = 0; i < lines; i++) {
    if (i < lines - 1) out.push(traceLines[i]);
    else out.push(clipHtml(traceLines[i], c - i * TRACE_W));
  }
  asciiHost.innerHTML = out.join('\n');
}

function startTrace() {
  traceLines = buildTrace().lines;
  const total = TRACE_W * TRACE_H;
  if (reducedMotion) { paintTrace(total); return; }
  paintTrace(0);
  const onScroll = () => {
    if (!traceSection) return;
    const r = traceSection.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (window.innerHeight * 0.9 - r.top) / (r.height * 0.9)));
    if (p > 0) paintTrace(Math.round(total * Math.min(1, p * 1.25)));
  };
  window.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
  onScroll();
}

if (asciiHost) {
  startTrace();
  const replay = document.querySelector('[data-trace-replay]');
  if (replay) {
    replay.addEventListener('click', () => {
      if (!traceLines) return;
      const total = TRACE_W * TRACE_H;
      if (reducedMotion) { paintTrace(total); return; }
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1500);
        paintTrace(Math.round(total * p));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
}

/* ---------------- twin lens badge: eyes follow ---------------- */

const tlr = document.querySelector('[data-tlr]');
if (tlr) {
  const pupils = Array.from(tlr.querySelectorAll('[data-pupil]'));
  const move = (dx, dy) => {
    pupils.forEach((p) => {
      p.style.transform = `translate(${dx}px, ${dy}px)`;
    });
  };
  const onMove = (e) => {
    const r = tlr.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = Math.max(-7, Math.min(7, ((e.clientX - cx) / r.width) * 26));
    const dy = Math.max(-7, Math.min(7, ((e.clientY - cy) / r.height) * 26));
    move(dx.toFixed(1), dy.toFixed(1));
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  tlr.addEventListener('pointerleave', () => move(0, 0));
}

/* ---------------- glass notes ---------------- */

const GLASSES = [
  { name: 'FPL-53', nd: '1.438', vd: '95.0', note: 'Fluorite-like crown with almost no dispersion. Two of these in a pair are what let the 55 hold red and blue in the same plane.' },
  { name: 'LaK9', nd: '1.691', vd: '54.7', note: 'Lanthanum crown, the workhorse of the second element. Hard enough to polish without sleeking.' },
  { name: 'SK16', nd: '1.620', vd: '60.3', note: 'A dense crown used in the doublet. It pairs with a flint to flatten the field without adding length.' },
  { name: 'BK7', nd: '1.517', vd: '64.2', note: 'Borosilicate. Cheap, stable, and the reason the rear group does not drift with temperature.' },
  { name: 'S-LAH64', nd: '1.792', vd: '47.4', note: 'Heavy lanthanum flint. We keep one in the rear group for the field curvature it corrects at f/1.4.' },
  { name: 'FPL51', nd: '1.497', vd: '81.6', note: 'The second fluorophosphate. Lower index than FPL-53, easier to cement, and it lets the doublet sit closer to the iris.' }
];

const glassHost = document.querySelector('[data-glasses]');
const glassPop = document.querySelector('[data-glass-pop]');
const glassName = document.querySelector('[data-glass-name]');
const glassNote = document.querySelector('[data-glass-note]');
const glassSpec = document.querySelector('[data-glass-spec]');
let openChip = null;

if (glassHost && glassPop) {
  GLASSES.forEach((g) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'glass-chip tip';
    b.dataset.tip = `n${'d'} ${g.nd} · V${'d'} ${g.vd}`;
    b.textContent = g.name;
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (openChip === b) { closeGlass(); return; }
      openChip = b;
      document.querySelectorAll('.glass-chip').forEach((c) => c.setAttribute('aria-expanded', String(c === b)));
      glassName.textContent = g.name;
      glassNote.textContent = g.note;
      glassSpec.innerHTML = `<dt>Refractive index</dt><dd>${g.nd}</dd><dt>Abbe number</dt><dd>${g.vd}</dd><dt>Melt</dt><dd>batch ${Math.floor(1200 + g.nd * 900)}</dd>`;
      glassPop.hidden = false;
      glassPop.classList.add('is-open');
      const host = glassHost.closest('section') || document.body;
      const sr = host.getBoundingClientRect();
      const r = b.getBoundingClientRect();
      const pw = glassPop.offsetWidth;
      const left = Math.max(8, Math.min(sr.width - pw - 8, r.left - sr.left - 30));
      glassPop.style.left = left + 'px';
      glassPop.style.top = (r.bottom - sr.top + 10) + 'px';
    });
    glassHost.appendChild(b);
  });

  const closeGlass = () => {
    glassPop.classList.remove('is-open');
    glassPop.hidden = true;
    openChip = null;
    document.querySelectorAll('.glass-chip').forEach((c) => c.setAttribute('aria-expanded', 'false'));
  };
  document.querySelector('[data-glass-close]').addEventListener('click', closeGlass);
  document.addEventListener('click', (e) => {
    if (openChip && !glassPop.contains(e.target) && e.target !== openChip) closeGlass();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeGlass(); });
}

/* ---------------- coatings carousel ---------------- */

const COATINGS = [
  { name: 'MC-4', layers: 4, t: '92.4', tone: ['#38BDF8', '#1E40AF'], note: 'Four quarter-wave layers. The base coat on every lens we make, and enough on its own for the 40.' },
  { name: 'AC-7', layers: 7, t: '96.1', tone: ['#38BDF8', '#A855F7'], note: 'Seven layers with a hard top coat. Adds two years to the front surface on a lens that lives in a bag.' },
  { name: 'BBAR', layers: 9, t: '97.3', tone: ['#A855F7', '#F97316'], note: 'Broadband, tuned for the 21 and 28 where the angle of the incoming light runs wide at the corner.' },
  { name: 'HD-11', layers: 11, t: '98.0', tone: ['#F97316', '#E11D48'], note: 'Eleven layers on the 55. The last two are there for the 400 to 450 nm band, which is where a coated lens goes magenta.' },
  { name: 'NC-2', layers: 2, t: '88.6', tone: ['#22D3EE', '#0E7490'], note: 'A two-layer nano coat on the rear element only. It keeps reflections off the sensor without adding a filter.' }
];

const carousel = document.querySelector('[data-carousel]');
const dotsHost = document.querySelector('[data-dots]');
const coatCount = document.querySelector('[data-coat-count]');

if (carousel) {
  COATINGS.forEach((c, i) => {
    const slide = document.createElement('article');
    slide.className = 'coat-slide';
    slide.innerHTML = `
      <div class="coat-disc" aria-hidden="true"><canvas></canvas></div>
      <h4>${c.name}</h4>
      <span class="mono">${c.layers} layers · ${c.t}% transmission</span>
      <p>${c.note}</p>`;
    carousel.appendChild(slide);
    requestAnimationFrame(() => {
      const cv = slide.querySelector('canvas');
      const r = cv.parentElement.getBoundingClientRect();
      drawCoatDisc(cv, c.tone, r.width, r.height);
    });

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Go to ' + c.name);
    dot.setAttribute('aria-current', i === 0 ? 'true' : 'false');
    dot.addEventListener('click', () => {
      const el = carousel.children[i];
      const left = el.getBoundingClientRect().left - carousel.getBoundingClientRect().left + carousel.scrollLeft;
      carousel.scrollTo({ left, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
    dotsHost.appendChild(dot);
  });

  const indexOfNearest = () => {
    const base = carousel.getBoundingClientRect().left;
    let best = 0;
    let bestD = Infinity;
    Array.from(carousel.children).forEach((el, i) => {
      const d = Math.abs(el.getBoundingClientRect().left - base);
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  };

  const sync = () => {
    const idx = indexOfNearest();
    if (coatCount) coatCount.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(COATINGS.length).padStart(2, '0');
    Array.from(dotsHost.children).forEach((d, i) => d.setAttribute('aria-current', String(i === idx)));
    const prev = document.querySelector('[data-carousel-prev]');
    const next = document.querySelector('[data-carousel-next]');
    if (prev) prev.disabled = idx <= 0;
    if (next) next.disabled = idx >= COATINGS.length - 1;
  };
  carousel.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });

  const page = (dir) => {
    const w = carousel.querySelector('.coat-slide')?.getBoundingClientRect().width || carousel.clientWidth;
    carousel.scrollBy({ left: dir * (w + 18), behavior: reducedMotion ? 'auto' : 'smooth' });
  };
  document.querySelector('[data-carousel-prev]')?.addEventListener('click', () => page(-1));
  document.querySelector('[data-carousel-next]')?.addEventListener('click', () => page(1));
  sync();
}
