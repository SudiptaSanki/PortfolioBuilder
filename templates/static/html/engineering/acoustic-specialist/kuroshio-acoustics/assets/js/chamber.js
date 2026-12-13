/* Kuroshio Acoustics — chamber page
   anechoic heat matrix · ASCII polar reveal · twin capsules · session carousel */

import { $, $$, clamp, REDUCED, toast } from './site.js';
import { MATRIX_FREQS, MATRIX_ANGLES, SESSIONS } from './data.js';

/* ==========================================================================
   the response formula behind the matrix
   ========================================================================== */
const proximity = (freq, cos) => {
  if (freq <= 63) return 3 * Math.max(0, cos);
  if (freq <= 125) return 1.8 * Math.max(0, cos);
  if (freq <= 250) return 0.7 * Math.max(0, cos);
  return 0;
};

const response = (pattern, deg, freq) => {
  const rad = (deg * Math.PI) / 180;
  const cos = Math.cos(rad);
  let mag;
  if (pattern === 'omni') mag = 1;
  else if (pattern === 'cardioid') mag = Math.abs(0.5 + 0.5 * cos);
  else mag = Math.abs(cos);
  let db = 20 * Math.log10(Math.max(mag, 0.0316));
  if (pattern !== 'omni') db += proximity(freq, cos);
  if (freq >= 8000 && deg > 60 && pattern === 'figure8') db -= 1.4;
  if (pattern === 'omni' && freq >= 8000) db -= 0.8;
  return Math.round(clamp(db, -30, 3) * 10) / 10;
};

/* banded colour ramp: ink → deep teal → emerald → mint → coral.
   Bands rather than a blend keep the null and the proximity lift legible. */
const band = (db) => {
  if (db >= 1.2) return { bg: '#F43F5E', ink: true };
  if (db >= 0.15) return { bg: '#FB7185', ink: true };
  if (db >= -1) return { bg: '#D8F5EA', ink: true };
  if (db >= -4.5) return { bg: '#8FE6C4', ink: true };
  if (db >= -10) return { bg: '#10B981', ink: true };
  if (db >= -16) return { bg: '#0B7A5C', ink: false };
  if (db >= -24) return { bg: '#0A4A44', ink: false };
  return { bg: '#06161A', ink: false };
};

const fmtDb = (v) => (Math.abs(v) < 0.05 ? '0.0' : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(1));

const fmtFreq = (f) => (f >= 1000 ? `${f / 1000}k` : String(f));

/* ==========================================================================
   matrix
   ========================================================================== */
const matrix = $('[data-matrix]');
let pattern = 'figure8';
let pinned = null;
let currentCell = { freq: 1000, deg: 0 };

if (matrix) {
  const valEl = $('[data-heat-val]');
  const cellEl = $('[data-heat-cell]');
  const noteEl = $('[data-heat-note2]');
  const metaEl = $('[data-heat-note]');

  const paintReadout = (freq, deg, db) => {
    currentCell = { freq, deg };
    valEl.innerHTML = `${fmtDb(db)} <span>dB</span>`;
    cellEl.textContent = `${fmtFreq(freq)} Hz · ${deg}° ${deg === 0 ? 'on axis' : deg === 180 ? 'rear' : deg === 90 || deg === 270 ? 'null side' : 'off axis'}`;
    if (Math.abs(db) < 25 && db < -20) noteEl.textContent = 'The null. The room is still there; the ribbon is not listening.';
    else if (db > 1.5) noteEl.textContent = 'Proximity lift at the bottom of the band. This is why close ribbon work sounds full.';
    else if (deg === 180 && pattern === 'figure8') noteEl.textContent = 'The rear lobe is the same shape, 0.4 dB down. It is not a mistake; it is the design.';
    else if (pattern === 'cardioid' && deg === 180) noteEl.textContent = 'Cardioid has no rear lobe at all. The matrix is recomputed, not redrawn.';
    else noteEl.textContent = 'Click a cell to hold it while you compare patterns.';
  };

  const build = () => {
    const frag = [];
    frag.push('<div class="mx-corner">Hz \\ °</div>');
    MATRIX_ANGLES.forEach((deg) => frag.push(`<div class="mx-angle">${deg}°</div>`));

    MATRIX_FREQS.forEach((freq) => {
      frag.push(`<div class="mx-freq">${fmtFreq(freq)}<i>${freq >= 1000 ? '' : 'Hz'}</i></div>`);
      MATRIX_ANGLES.forEach((deg) => {
        const db = response(pattern, deg, freq);
        const { bg, ink } = band(db);
        frag.push(
          `<button class="mx-cell" type="button" role="gridcell" data-f="${freq}" data-a="${deg}" ` +
            `style="background:${bg};color:${ink ? '#06161A' : '#E9F1F4'}" ` +
            `aria-label="${fmtFreq(freq)} hertz at ${deg} degrees, ${fmtDb(db)} decibels" aria-pressed="false">` +
            `<span>${fmtDb(db)}</span></button>`
        );
      });
    });

    matrix.innerHTML = frag.join('');

    $$('[data-f]', matrix).forEach((btn) => {
      const freq = Number(btn.dataset.f);
      const deg = Number(btn.dataset.a);
      const db = response(pattern, deg, freq);
      btn.addEventListener('pointerenter', () => paintReadout(freq, deg, db));
      btn.addEventListener('focus', () => paintReadout(freq, deg, db));
      btn.addEventListener('click', () => {
        const was = btn.getAttribute('aria-pressed') === 'true';
        $$('[data-f]', matrix).forEach((b) => b.setAttribute('aria-pressed', 'false'));
        if (!was) {
          btn.setAttribute('aria-pressed', 'true');
          pinned = { freq, deg, db };
          paintReadout(freq, deg, db);
          toast('Held', `${fmtFreq(freq)} Hz at ${deg}° · ${fmtDb(db)} dB`, 'mute');
        } else {
          pinned = null;
        }
      });
    });

    if (pinned) {
      const again = matrix.querySelector(`[data-f="${pinned.freq}"][data-a="${pinned.deg}"]`);
      again?.setAttribute('aria-pressed', 'true');
    }

    const p = pattern === 'figure8' ? 'Figure-8' : pattern === 'cardioid' ? 'Cardioid' : 'Omni';
    metaEl.textContent = `${p} · measured at 1 m · 0.42 s RT60 · 24 °C`;
    paintReadout(currentCell.freq, currentCell.deg, response(pattern, currentCell.deg, currentCell.freq));
  };

  build();

  $$('[data-pattern]').forEach((btn) =>
    btn.addEventListener('click', () => {
      pattern = btn.dataset.pattern;
      $$('[data-pattern]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      build();
      toast(
        pattern === 'figure8' ? 'Figure-8' : pattern === 'cardioid' ? 'Cardioid' : 'Omni',
        'Matrix recomputed from the pattern formula'
      );
    })
  );
}

/* ==========================================================================
   ASCII polar plot
   ========================================================================== */
const pre = $('[data-ascii]');
if (pre) {
  const W = 73;
  const H = 21;
  const cx = (W - 1) / 2;
  const cy = (H - 1) / 2;
  const ramp = ['%', '*', '+', '.'];

  const rows = [];
  for (let y = 0; y < H; y += 1) {
    let line = '';
    for (let x = 0; x < W; x += 1) {
      const nx = (x - cx) / (W / 2 - 2);
      const ny = (y - cy) / (H / 2 - 1);
      const r = Math.hypot(nx, ny);
      const theta = Math.atan2(nx, -ny);
      const value = Math.abs(Math.cos(theta));
      const edge = value - r;

      let ch = ' ';
      if (r <= value) {
        if (edge < 0.07) ch = '#';
        else {
          const q = r / Math.max(value, 0.001);
          if (q < 0.28) ch = ramp[0];
          else if (q < 0.58) ch = ramp[1];
          else if (q < 0.82) ch = ramp[2];
          else ch = ramp[3];
        }
      }
      if (ch === ' ' && Math.abs(y - cy) < 0.5 && Math.abs(nx) < 1.02) ch = '-';
      if (ch === ' ' && Math.abs(x - cx) < 0.5 && Math.abs(ny) < 1.02) ch = ':';
      if (Math.abs(x - cx) < 0.5 && Math.abs(y - cy) < 0.5) ch = '+';
      line += ch;
    }
    rows.push(line.replace(/\s+$/, ''));
  }

  const stateEl = $('[data-ascii-state]');
  let raf = null;
  let manual = false;
  let reveal = 0;

  const paint = () => {
    const cols = Math.round(reveal * W);
    pre.textContent = rows.map((r) => r.slice(0, cols)).join('\n');
    if (stateEl) {
      const pct = Math.round(reveal * 100);
      stateEl.textContent = reveal >= 0.999 ? 'complete · 1 kHz' : `revealing ${pct}%`;
    }
  };

  const animate = (from, to, ms, done) => {
    cancelAnimationFrame(raf);
    const t0 = performance.now();
    const step = (t) => {
      const k = clamp((t - t0) / ms);
      reveal = from + (to - from) * (1 - Math.pow(1 - k, 3));
      paint();
      if (k < 1) raf = requestAnimationFrame(step);
      else done?.();
    };
    raf = requestAnimationFrame(step);
  };

  paint();

  if (REDUCED) {
    reveal = 1;
    paint();
  } else if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !manual) {
            animate(0, 1, 1700, () => {
              manual = false;
            });
            io.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );
    io.observe(pre);
  } else {
    animate(0, 1, 1700);
  }

  $('[data-ascii-replay]')?.addEventListener('click', () => {
    manual = true;
    animate(0, 1, 1500, () => {
      manual = false;
    });
  });
}

/* ==========================================================================
   twin capsules that follow the pointer
   ========================================================================== */
const pair = $('[data-eyes]');
if (pair) {
  const pupils = $$('[data-pupil]', pair);
  const lockBtn = $('[data-eyes-lock]');
  const stateEl = $('[data-eyes-state]');
  let locked = false;
  let offset = { x: 0, y: 0 };

  const paint = (dx, dy) => {
    pupils.forEach((p) => {
      p.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`;
    });
  };

  const follow = (e) => {
    if (locked || REDUCED) return;
    const rect = pair.getBoundingClientRect();
    const targetX = e.clientX - (rect.left + rect.width / 2);
    const targetY = e.clientY - (rect.top + rect.height * 0.33);
    const dist = Math.hypot(targetX, targetY) || 1;
    const reach = Math.min(dist / 5, 9);
    offset = { x: (targetX / dist) * reach, y: (targetY / dist) * reach * 0.8 };
    paint(offset.x, offset.y);
  };

  window.addEventListener('pointermove', follow, { passive: true });

  const setLocked = (next) => {
    locked = next;
    lockBtn?.setAttribute('aria-pressed', String(locked));
    if (lockBtn) lockBtn.textContent = locked ? 'Release the gaze' : 'Hold the gaze';
    if (stateEl) stateEl.textContent = locked ? 'Gaze held · 0.3 dB match' : REDUCED ? 'Tracking off (reduced motion)' : 'Tracking your pointer';
    if (locked) toast('Gaze held', 'The pair locked at the centre axis', 'mute');
  };

  lockBtn?.addEventListener('click', () => setLocked(!locked));
  if (REDUCED && stateEl) stateEl.textContent = 'Tracking off (reduced motion)';

  pair.addEventListener('click', () => setLocked(!locked));
}

/* ==========================================================================
   session carousel
   ========================================================================== */
const track = $('[data-sess-track]');
if (track) {
  track.innerHTML = SESSIONS.map(
    (s) => `
    <article class="sess-card">
      <div class="sess-top"><span class="sess-id">${s.id}</span><span class="sess-date">${s.date}</span></div>
      <h3 class="sess-room">${s.room}</h3>
      <p class="sess-pair">${s.pair}</p>
      <p class="sess-note">${s.note}</p>
      <p class="sess-rt">RT60 <b>${s.rt60}</b></p>
    </article>`
  ).join('');

  const prev = $('[data-sess-prev]');
  const next = $('[data-sess-next]');
  const dots = $('[data-sess-dots]');
  if (dots) dots.innerHTML = SESSIONS.map(() => '<i></i>').join('');

  const step = () => {
    const card = track.querySelector('.sess-card');
    const gap = parseFloat(getComputedStyle(track).gap) || 12;
    return card ? card.getBoundingClientRect().width + gap : 320;
  };

  const paintNav = () => {
    const max = track.scrollWidth - track.clientWidth - 1;
    if (prev) prev.disabled = track.scrollLeft <= 1;
    if (next) next.disabled = track.scrollLeft >= max;
    const index = Math.round(track.scrollLeft / step());
    $$('i', dots).forEach((d, i) => d.classList.toggle('on', i === index));
  };

  const go = (dir) => track.scrollBy({ left: dir * step(), behavior: REDUCED ? 'auto' : 'smooth' });

  prev?.addEventListener('click', () => go(-1));
  next?.addEventListener('click', () => go(1));
  track.addEventListener('scroll', paintNav, { passive: true });
  window.addEventListener('resize', paintNav);
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    }
  });

  paintNav();
  setTimeout(paintNav, 300);
}
