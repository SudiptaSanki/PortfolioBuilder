/* Riven Press — ink room: density heat map, ASCII woodcut reveal, loupe, popover, carousel. */

const ART = `%###%*##%#
   #%###%###%+*#%###%###%#+#
   #%#*#%###%##+%###%##*%###
   #%###%###%##*%+##%###%###
   #%#+*%###%###%##+%###%###
   #%###%###%###%###%+##%###
   #%###%              +%*##
   #%###%              #%+##
   #%###%              #%#*+
   +%###%              #%###
   #%+##%              #%##*
   #%##+%              #%###
   #%###%+#*%###%###%#+#%###
   *%###%##+%###%###%###%###
   #%###%###%+##%###%###%#+#
   #%###%###%##+%###%*##%###
   #%###%         ##%###
   #%*+#%         #+%#*#%
   #%###%          #%+##%#
   #%#*#%           %##+%##
   #%###%            ###%+##
   #%##*%             ##%##+%
   +%###%              #%###%+
   #%+##%               %*##%##+
%###%##+%##             %###%###
%###%###%+#`;

const ZONES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const BASE = { A: 46, B: 57, C: 68, D: 62, E: 55, F: 41, G: 64, H: 37 };
const ZONE_NOTES = {
  A: 'Head margin — barely takes ink. Anything above 50 here means the rollers are set too low.',
  B: 'Cap line — the first band to show mottle when tack climbs past 10 units.',
  C: 'The x-height band carries the most ink. If this cell runs hot, the serifs below it starve first.',
  D: 'Baseline — where ink piles against the impression shoulder and the paper fibres crush.',
  E: 'Descender — thins out as the forme loses contact with the cylinder.',
  F: 'Gutter — furniture, not type. Ink in this zone is a lock-up error, not a density reading.',
  G: 'Tail and gripper — starves first as tack climbs. Watch the last four pulls of any run.',
  H: 'Foot margin — the drying edge. Keep it under 30 or the sheet sets off in the stack.'
};
const RAMP = [
  [0.00, [233, 239, 246]],
  [0.22, [217, 197, 204]],
  [0.42, [198, 118, 143]],
  [0.60, [225, 29, 72]],
  [0.82, [162, 28, 67]],
  [1.00, [108, 14, 42]]
];

function ramp(t) {
  t = Math.max(0, Math.min(1, t));
  for (let i = 1; i < RAMP.length; i++) {
    if (t <= RAMP[i][0]) {
      const a = RAMP[i - 1], b = RAMP[i];
      const u = (t - a[0]) / (b[0] - a[0] || 1);
      const c = a[1].map((v, k) => Math.round(v + (b[1][k] - v) * u));
      return `rgb(${c[0]},${c[1]},${c[2]})`;
    }
  }
  return 'rgb(108,14,42)';
}

function valueAt(zoneIdx, pull) {
  const z = ZONES[zoneIdx];
  let v = BASE[z];
  v += pull <= 8 ? (pull - 1) * 2.1 : 14.7 - (pull - 8) * 3.4;
  if (z === 'G' && pull >= 9) v += 17;
  if (z === 'C' && pull >= 4 && pull <= 6) v += 9;
  if (z === 'D' && pull >= 10) v -= 12;
  if (z === 'F') v -= 6;
  // plate-level variation: no two pulls are identical
  v += Math.sin(zoneIdx * 12.9898 + pull * 78.233) * 6.5;
  v += Math.cos(zoneIdx * 4.1 + pull * 2.7) * 3.2;
  return Math.round(Math.max(6, Math.min(98, v)));
}

function initHeat() {
  const grid = document.getElementById('heatGrid');
  if (!grid) return;
  const zoneEl = document.querySelector('[data-heat-zone]');
  const valEl = document.querySelector('[data-heat-val]');
  const noteEl = document.querySelector('[data-heat-note]');
  let pinned = null;

  const cells = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 12; c++) {
      const v = valueAt(r, c + 1);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'heat-cell';
      b.style.background = ramp(v / 100);
      b.setAttribute('role', 'gridcell');
      b.setAttribute('aria-label', `Zone ${ZONES[r]}, pull ${c + 1}, ${v} percent ink coverage`);
      b.setAttribute('aria-pressed', 'false');
      b.dataset.zone = ZONES[r];
      b.dataset.pull = String(c + 1);
      b.dataset.val = String(v);
      b.dataset.row = String(r);
      grid.appendChild(b);
      cells.push(b);

      const show = () => {
        if (pinned && pinned !== b) return;
        update(ZONES[r], c + 1, v);
      };
      b.addEventListener('mouseenter', show);
      b.addEventListener('focus', show);
      b.addEventListener('click', () => {
        if (pinned === b) {
          pinned = null;
          b.setAttribute('aria-pressed', 'false');
          return;
        }
        if (pinned) pinned.setAttribute('aria-pressed', 'false');
        pinned = b;
        b.setAttribute('aria-pressed', 'true');
        update(ZONES[r], c + 1, v);
      });
    }
  }

  function update(zone, pull, val) {
    if (zoneEl) zoneEl.textContent = `Zone ${zone} · pull ${String(pull).padStart(2, '0')}`;
    if (valEl) valEl.textContent = val + ' %';
    if (noteEl) noteEl.textContent = ZONE_NOTES[zone];
  }
  update('C', 6, valueAt(2, 6));

  // keyboard: arrow keys move through the grid like a matrix
  grid.addEventListener('keydown', e => {
    const cur = document.activeElement;
    if (!cur || !cur.classList.contains('heat-cell')) return;
    const row = Number(cur.dataset.row);
    const idx = cells.indexOf(cur);
    const col = idx % 12;
    let next = null;
    if (e.key === 'ArrowRight') next = row * 12 + Math.min(11, col + 1);
    if (e.key === 'ArrowLeft') next = row * 12 + Math.max(0, col - 1);
    if (e.key === 'ArrowDown') next = Math.min(7, row + 1) * 12 + col;
    if (e.key === 'ArrowUp') next = Math.max(0, row - 1) * 12 + col;
    if (next !== null && cells[next]) {
      e.preventDefault();
      cells[next].focus();
    }
  });
}

/* ---------------- ASCII woodcut ---------------- */
function initAscii() {
  const pre = document.getElementById('asciiArt');
  if (!pre) return;
  const range = document.getElementById('asciiRange');
  const out = document.getElementById('asciiOut');
  const replay = document.getElementById('asciiReplay');

  const lines = ART.split('\n');
  const maxLen = Math.max(...lines.map(l => l.length));
  pre.textContent = '';
  const spans = [];

  lines.forEach((line, r) => {
    const rowEl = document.createElement('span');
    rowEl.style.display = 'block';
    for (let c = 0; c < maxLen; c++) {
      const ch = line[c] || ' ';
      if (ch === ' ') {
        rowEl.appendChild(document.createTextNode(' '));
        continue;
      }
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = ch;
      const jitter = (Math.sin(r * 3.1 + c * 1.7) + 1) * 4;
      s.dataset.pos = String((c / maxLen) * 100 + jitter + (r < 2 ? 4 : 0));
      rowEl.appendChild(s);
      spans.push(s);
    }
    pre.appendChild(rowEl);
  });

  function paint(pct) {
    for (let i = 0; i < spans.length; i++) {
      const s = spans[i];
      const pos = Number(s.dataset.pos);
      if (pos <= pct || pct >= 100) {
        s.classList.add('on');
        s.classList.toggle('hot', pct < 99.5 && pos > pct - 7);
      } else {
        s.classList.remove('on');
        s.classList.remove('hot');
      }
    }
    if (out) out.textContent = Math.round(pct) + ' %';
  }

  if (range) {
    range.addEventListener('input', () => paint(Number(range.value)));
    paint(Number(range.value));
  } else {
    paint(40);
  }

  if (replay) {
    replay.addEventListener('click', () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        if (range) range.value = '100';
        paint(100);
        return;
      }
      const start = performance.now();
      const from = Number(range ? range.value : 34);
      const step = now => {
        const t = Math.min(1, (now - start) / 1500);
        const v = from + (100 - from) * (1 - Math.pow(1 - t, 3));
        if (range) range.value = String(v);
        paint(v);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
}

/* ---------------- loupe & pupils ---------------- */
function initLoupe() {
  const stage = document.getElementById('loupeStage');
  const lens = document.getElementById('loupe');
  if (!stage || !lens) return;
  const pupils = Array.from(stage.querySelectorAll('[data-pupil]'));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setPupils(px, py, cx, cy) {
    const dx = Math.max(-1, Math.min(1, (px - cx) / (stage.clientWidth * 0.34)));
    const dy = Math.max(-1, Math.min(1, (py - cy) / (stage.clientHeight * 0.34)));
    pupils.forEach(p => {
      const scale = p.closest('.loupe') ? 1.5 : 1;
      p.setAttribute('transform', `translate(${(dx * 7 * scale).toFixed(2)},${(dy * 5 * scale).toFixed(2)})`);
    });
  }

  function onMove(e) {
    const r = stage.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    const lw = lens.offsetWidth;
    const lh = lens.offsetHeight;
    const lx = Math.max(lw / 2 + 4, Math.min(r.width - lw / 2 - 4, px));
    const ly = Math.max(lh / 2 + 4, Math.min(r.height - lh / 2 - 4, py));
    lens.style.transform = `translate(${(lx - r.width / 2).toFixed(1)}px, ${(ly - r.height / 2).toFixed(1)}px)`;

    const eyeBase = stage.querySelector('.eye-wrap');
    let bx = r.width / 2, by = r.height / 2;
    if (eyeBase) {
      const er = eyeBase.getBoundingClientRect();
      bx = er.left - r.left + er.width / 2;
      by = er.top - r.top + er.height / 2;
    }
    setPupils(px, py, bx, by);
  }

  stage.addEventListener('pointermove', onMove, { passive: true });
  stage.addEventListener('pointerdown', onMove, { passive: true });
  stage.addEventListener('pointerleave', () => {
    lens.style.transform = 'translate(0px, 0px)';
    pupils.forEach(p => p.removeAttribute('transform'));
  });

  // idle: the lens breathes around the centre until the hand arrives
  if (!reduce.matches) {
    let touched = false;
    stage.addEventListener('pointerenter', () => { touched = true; });
    const idle = () => {
      if (!touched) {
        const t = performance.now() * 0.0011;
        const dx = Math.sin(t) * Math.min(26, stage.clientWidth * 0.03);
        const dy = Math.cos(t * 0.8) * Math.min(14, stage.clientHeight * 0.04);
        lens.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        pupils.forEach(p => p.setAttribute('transform', `translate(${(Math.sin(t) * 3).toFixed(2)},${(Math.cos(t * 0.9) * 2).toFixed(2)})`));
      }
      requestAnimationFrame(idle);
    };
    requestAnimationFrame(idle);
    lens.style.transform = 'translate(0px, 0px)';
  }
}

/* ---------------- popover ---------------- */
function initPopover() {
  const btn = document.getElementById('popBtn');
  const pop = document.getElementById('popPanel');
  if (!btn || !pop) return;

  function set(open) {
    pop.setAttribute('data-open', open ? 'true' : 'false');
    pop.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) pop.removeAttribute('inert'); else pop.setAttribute('inert', '');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', e => {
    e.stopPropagation();
    set(pop.getAttribute('data-open') !== 'true');
  });
  document.addEventListener('click', e => {
    if (pop.getAttribute('data-open') !== 'true') return;
    if (!pop.contains(e.target) && e.target !== btn && !btn.contains(e.target)) set(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && pop.getAttribute('data-open') === 'true') {
      set(false);
      btn.focus();
    }
  });
}

/* ---------------- carousel ---------------- */
function initCarousel() {
  const track = document.getElementById('swatchTrack');
  if (!track) return;
  const prev = document.querySelector('[data-c-prev]');
  const next = document.querySelector('[data-c-next]');
  const dots = document.querySelector('[data-c-dots]');
  const cards = Array.from(track.children);

  function step() {
    const first = cards[0];
    if (!first) return 300;
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '12') || 12;
    return first.getBoundingClientRect().width + gap;
  }
  function maxScroll() { return Math.max(0, track.scrollWidth - track.clientWidth - 2); }

  function sync() {
    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = track.scrollLeft >= maxScroll();
    if (dots) {
      const s = step();
      const active = Math.round(track.scrollLeft / s);
      Array.from(dots.children).forEach((d, i) => d.setAttribute('aria-current', i === active ? 'true' : 'false'));
    }
  }

  if (dots) {
    dots.innerHTML = cards.map((_, i) => `<button type="button" aria-label="Go to swatch ${i + 1}"></button>`).join('');
    Array.from(dots.children).forEach((d, i) => d.addEventListener('click', () => {
      track.scrollTo({ left: i * step(), behavior: 'auto' });
    }));
  }
  if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'auto' }));
  if (next) next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'auto' }));
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({ left: step(), behavior: 'auto' }); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: -step(), behavior: 'auto' }); }
  });
  window.addEventListener('resize', () => requestAnimationFrame(sync), { passive: true });
  setTimeout(sync, 60);
}

export function initInk() {
  initHeat();
  initAscii();
  initLoupe();
  initPopover();
  initCarousel();
}
