/* ==============================================================
   Miro & Vault — home.js
   LCD clock, ticker loop, stage tilt + parallax, counter,
   seam compare, ledger filter.
   ============================================================== */
(() => {
  'use strict';
  const MV = window.MV || {};
  const $ = MV.$ || ((s, r = document) => r.querySelector(s));
  const $$ = MV.$$ || ((s, r = document) => Array.from(r.querySelectorAll(s)));
  const reduced = MV.reduced ? MV.reduced() : false;

  /* --------------------------------------------------------- LCD clock */
  const clock = $('#lcdClock');
  if (clock && MV.drawLcd) {
    MV.drawLcd(clock, MV.clock24(), { cell: 24, gap: 5 });
    let last = '';
    const paint = () => {
      const t = MV.clock24();
      if (t === last) return;
      last = t;
      MV.drawLcd(clock, t, { cell: 24, gap: 5 });
    };
    setInterval(paint, 1000);
  }

  /* ------------------------------------------------------------ ticker */
  const track = $('#tickerTrack');
  if (track && !track.dataset.cloned) {
    track.innerHTML += track.innerHTML;
    track.dataset.cloned = '1';
  }

  /* --------------------------------------------- stage tilt + parallax */
  const hero = document.querySelector('.hero');
  const world = document.getElementById('stageWorld');
  const cutout = document.getElementById('cutout');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

  if (hero && world && !reduced) {
    let raf = 0;
    let tx = 0, ty = 0;
    const apply = () => {
      raf = 0;
      world.style.setProperty('--rx', `${(-ty * 3.2).toFixed(2)}deg`);
      world.style.setProperty('--ry', `${(tx * 3.6).toFixed(2)}deg`);
      if (cutout) {
        cutout.style.setProperty('--tilt-x', `${(-tx * 16).toFixed(1)}px`);
        cutout.style.setProperty('--tilt-y', `${(-ty * 12).toFixed(1)}px`);
      }
    };
    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const reset = () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(apply); };

    if (fine.matches) {
      hero.addEventListener('pointermove', onMove, { passive: true });
      hero.addEventListener('pointerleave', reset, { passive: true });
    }

    let sraf = 0;
    const parallax = () => {
      sraf = 0;
      const y = window.scrollY || 0;
      const h = hero.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, y / h));
      world.style.setProperty('--par', `${(-p * 46).toFixed(1)}px`);
      world.style.setProperty('--par4', `${(-p * 118).toFixed(1)}`);
    };
    window.addEventListener('scroll', () => { if (!sraf) sraf = requestAnimationFrame(parallax); }, { passive: true });
    parallax();
  }

  /* ---------------------------------------------------------- count-up */
  const counters = $$('[data-count]');
  if (counters.length) {
    const run = (el) => {
      const to = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || '0', 10);
      if (MV.countUp) MV.countUp(el, to, { decimals: dec, duration: 1500 });
      else el.textContent = to.toFixed(dec);
    };
    if (reduced || !('IntersectionObserver' in window)) counters.forEach(run);
    else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach((el) => io.observe(el));
    }
  }

  /* ------------------------------------------------------ seam compare */
  const compare = document.getElementById('compare');
  if (compare) {
    const frame = $('.compare__frame', compare);
    const b = document.getElementById('compareB');
    const range = document.getElementById('seamRange');
    const cracks = $('.compare__cracks', compare);

    // Deterministic jagged seam: a vertical voronoi-ish fracture line
    const SEAM = [
      [0, 0], [6.5, 0], [4.2, 7.5], [9.4, 14], [5.6, 21], [10.2, 27.5], [6.1, 35],
      [2.4, 41], [7.8, 48], [11.6, 55], [7.2, 62], [3.4, 69], [8.6, 76], [12.2, 83],
      [8.1, 91], [5.2, 100], [0, 100]
    ];
    // A couple of chipped shards hanging off the seam
    const SHARDS = [
      [[6.5, 0], [9.2, 5.2], [4.2, 7.5]],
      [[10.2, 27.5], [13.8, 30.4], [7.8, 33.6]],
      [[11.6, 55], [15.2, 58.2], [8.6, 61]],
      [[12.2, 83], [15.8, 86], [8.1, 91]]
    ];

    const paint = (v) => {
      const s = Math.min(94, Math.max(6, v));
      compare.style.setProperty('--seam', s);
      compare.dataset.seam = String(Math.round(s));
      b.style.clipPath = `polygon(${SEAM.map(([x, y]) => `${(s + (x - 6.5) * 0.62).toFixed(2)}% ${y}%`).join(', ')})`;
      if (range && Number(range.value) !== Math.round(s)) range.value = String(Math.round(s));
      if (cracks) {
        cracks.style.transform = 'translateX(0)';
      }
    };
    paint(Number(compare.dataset.seam) || 46);
    if (range) range.addEventListener('input', () => paint(Number(range.value)));

    let dragging = false;
    const fromEvent = (e) => {
      const r = frame.getBoundingClientRect();
      return ((e.clientX - r.left) / r.width) * 100;
    };
    frame.addEventListener('pointerdown', (e) => {
      dragging = true;
      frame.setPointerCapture && frame.setPointerCapture(e.pointerId);
      paint(fromEvent(e));
    });
    frame.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      paint(fromEvent(e));
    });
    const stop = () => { dragging = false; };
    frame.addEventListener('pointerup', stop);
    frame.addEventListener('pointercancel', stop);
    frame.addEventListener('pointerleave', stop);
    frame.addEventListener('keydown', (e) => {
      const cur = Number(compare.dataset.seam) || 46;
      if (e.key === 'ArrowLeft') { paint(cur - 4); e.preventDefault(); }
      if (e.key === 'ArrowRight') { paint(cur + 4); e.preventDefault(); }
    });
    frame.setAttribute('tabindex', '0');
    frame.setAttribute('role', 'slider');
    frame.setAttribute('aria-label', 'Seam between dial side and bridge side');
    frame.setAttribute('aria-valuemin', '6');
    frame.setAttribute('aria-valuemax', '94');
    const syncAria = () => frame.setAttribute('aria-valuenow', String(Math.round(Number(compare.dataset.seam) || 46)));
    syncAria();
    new MutationObserver(syncAria).observe(compare, { attributes: true, attributeFilter: ['data-seam'] });

    // small shard overlay, drawn once in the seam svg
    if (cracks) {
      const ns = 'http://www.w3.org/2000/svg';
      SHARDS.forEach((pts) => {
        const poly = document.createElementNS(ns, 'polygon');
        poly.setAttribute('points', pts.map(([x, y]) => `${50 + (x - 6.5) * 0.62} ${y}`).join(' '));
        poly.setAttribute('fill', 'rgba(245,158,11,.07)');
        poly.setAttribute('stroke', 'rgba(245,158,11,.55)');
        poly.setAttribute('stroke-width', '0.18');
        cracks.appendChild(poly);
      });
    }
  }

  /* ---------------------------------------------------- ledger filter */
  const ledger = document.getElementById('ledgerTable');
  const count = document.getElementById('ledgerCount');
  const chips = $$('.ledger-filters .chip');
  if (ledger && chips.length) {
    const rows = $$('.ledger__row:not(.ledger__head)', ledger);
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const f = chip.dataset.filter;
        chips.forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
        let shown = 0;
        rows.forEach((r) => {
          const hit = f === 'all' || r.dataset.status === f;
          r.classList.toggle('is-hidden', !hit);
          if (hit) shown += 1;
        });
        if (count) count.textContent = `${shown} of ${rows.length} lines`;
      });
    });
  }
})();
