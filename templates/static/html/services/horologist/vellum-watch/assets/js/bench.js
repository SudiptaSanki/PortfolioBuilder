/* Vellum Watch — bench page: timing ribbon, lume map, loupe, notes, dial carousel. */

(function () {
  'use strict';
  const V = window.VELLUM || {};
  const list = V.CALIBERS || [];
  const esc = V.esc || (s => String(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* =========================================================
     Timing ribbon
     ========================================================= */
  const ribbon = document.querySelector('[data-ribbon]');
  const wrap = document.querySelector('[data-ribbon-wrap]');
  const toggle = document.querySelector('[data-ribbon-toggle]');

  const READINGS = [
    { at: '24 h', pos: 'dial up', amp: '288°', be: '0.2 ms', rate: '+0.4 s/d', trace: 0 },
    { at: '24 h', pos: 'crown down', amp: '281°', be: '0.3 ms', rate: '+1.1 s/d', trace: 1 },
    { at: '72 h', pos: 'dial up', amp: '286°', be: '0.2 ms', rate: '+0.6 s/d', trace: 0 },
    { at: '72 h', pos: 'crown left', amp: '272°', be: '0.4 ms', rate: '+1.6 s/d', trace: 1 },
    { at: '120 h', pos: 'dial down', amp: '264°', be: '0.5 ms', rate: '+2.2 s/d', trace: 0 },
    { at: '120 h', pos: 'crown up', amp: '258°', be: '0.6 ms', rate: '+2.8 s/d', trace: 1 }
  ];

  function traceSVG(r, i) {
    const dotsTop = [], dotsBottom = [];
    const phase = r.trace === 0 ? 0 : 2;
    for (let x = -20; x <= 360; x += 14) {
      dotsTop.push(`<circle cx="${x + phase}" cy="74" r="1.5" fill="#38BDF8" opacity="0.85"/>`);
      dotsBottom.push(`<circle cx="${x + phase}" cy="126" r="1.5" fill="#E11D48" opacity="0.8"/>`);
    }
    const amp = 40 + i * 1.5;
    const curve = Array.from({ length: 18 }, (_, k) => {
      const x = k * 20;
      const y = 100 - Math.sin(k * 0.7 + i) * 10 - (k > 12 ? 6 : 0);
      return (k ? 'L' : 'M') + x + ' ' + y.toFixed(1);
    }).join(' ');
    return `<svg viewBox="0 0 320 200" aria-hidden="true">
      <defs>
        <linearGradient id="tg${i}" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#0B132B" stop-opacity="0"/>
          <stop offset="1" stop-color="#0B132B" stop-opacity="0.85"/>
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="#070D1E"/>
      <g stroke="#16223D" stroke-width="1">
        <path d="M0 50h320M0 100h320M0 150h320"/>
        <path d="M40 0v200M120 0v200M200 0v200M280 0v200"/>
      </g>
      <g class="trace-dots">${dotsTop.join('')}${dotsBottom.join('')}</g>
      <path d="${curve}" fill="none" stroke="#2C4270" stroke-width="1" opacity="0.7"/>
      <g fill="none" stroke="#1C2A4A" stroke-width="1">
        <path d="M0 60h320M0 140h320"/>
      </g>
      <rect x="0" y="150" width="320" height="50" fill="url(#tg${i})"/>
      <g font-family="Commit Mono, monospace" font-size="8" fill="#6E84AA" letter-spacing="1.2">
        <text x="12" y="22">RATE ${r.rate.replace(' s/d', '')}</text>
        <text x="12" y="36" fill="#38BDF8">AMP ${r.amp}</text>
        <text x="238" y="22">${r.at.toUpperCase()}</text>
        <text x="238" y="36">${r.pos.toUpperCase()}</text>
        <text x="12" y="192" fill="#4A5F86">V.01 · N° 014 · 21,600 A/H</text>
      </g>
      <path d="M306 0v200" stroke="#E11D48" stroke-width="1" opacity="0.55"/>
      <path d="M306 0l8 8v-8z" fill="#E11D48"/>
    </svg>`;
  }

  if (ribbon) {
    const tiles = READINGS.map((r, i) =>
      '<article class="ribbon-tile" aria-label="Timing trace at ' + r.at + ', ' + r.pos + '">' +
        '<div class="trace">' + traceSVG(r, i) + '</div>' +
        '<div class="tile-cap"><span class="t">' + r.at + ' · ' + r.pos + '</span><span class="n">' + r.amp + ' · ' + r.be + '</span></div>' +
      '</article>'
    ).join('');
    // second copy makes the marquee loop seamlessly
    ribbon.innerHTML = tiles + tiles.replace(/<article class="ribbon-tile"/g, '<article aria-hidden="true" class="ribbon-tile"');
  }

  if (toggle && ribbon) {
    const label = toggle.querySelector('[data-label]');
    toggle.addEventListener('click', () => {
      const paused = ribbon.getAttribute('data-paused') === 'true';
      ribbon.setAttribute('data-paused', paused ? 'false' : 'true');
      if (wrap) wrap.setAttribute('data-paused', paused ? 'false' : 'true');
      toggle.setAttribute('aria-pressed', paused ? 'false' : 'true');
      label.textContent = paused ? 'Pause strip' : 'Resume strip';
      toggle.querySelectorAll('svg')[0].style.display = paused ? '' : 'none';
    });
  }

  /* =========================================================
     Lume heat map
     ========================================================= */
  const heatGrid = document.querySelector('[data-heat-grid]');
  const heatPos = document.querySelector('[data-heat-pos]');
  const heatVal = document.querySelector('[data-heat-val]');
  const modeBtns = Array.from(document.querySelectorAll('[data-heat-mode]'));
  let heatMode = 'charge';
  const COLS = 16, ROWS = 16;

  const scale = [
    [0.00, [11, 19, 43]],
    [0.22, [16, 40, 74]],
    [0.46, [14, 94, 140]],
    [0.72, [56, 189, 248]],
    [1.00, [215, 243, 255]]
  ];
  function colorFor(v) {
    v = Math.max(0, Math.min(1, v));
    for (let i = 1; i < scale.length; i++) {
      if (v <= scale[i][0]) {
        const a = scale[i - 1], b = scale[i];
        const t = (v - a[0]) / (b[0] - a[0]);
        const c = a[1].map((ch, k) => Math.round(ch + (b[1][k] - ch) * t));
        return 'rgb(' + c.join(',') + ')';
      }
    }
    return 'rgb(215,243,255)';
  }

  const MARKERS = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return { x: Math.sin(a) * 0.365, y: -Math.cos(a) * 0.365, i };
  });

  function distSeg(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = dx * dx + dy * dy;
    let t = len ? ((px - x1) * dx + (py - y1) * dy) / len : 0;
    t = Math.max(0, Math.min(1, t));
    const qx = x1 + dx * t, qy = y1 + dy * t;
    return Math.hypot(px - qx, py - qy);
  }

  function lumeValue(x, y, mode) {
    let v = 0;
    MARKERS.forEach(m => {
      const d2 = (x - m.x) ** 2 + (y - m.y) ** 2;
      v = Math.max(v, Math.exp(-d2 / (2 * 0.0011)));
    });
    // hands sit at 10:10 on the plate: hour up-left, minute up-right
    const dh = distSeg(x, y, 0, 0, -0.19, -0.34);
    const dm = distSeg(x, y, 0, 0, 0.22, -0.37);
    v = Math.max(v, Math.exp(-(dh * dh) / (2 * 0.00075)) * 0.95);
    v = Math.max(v, Math.exp(-(dm * dm) / (2 * 0.0006)) * 0.98);
    // centre cap
    v = Math.max(v, Math.exp(-(x * x + y * y) / (2 * 0.0009)));
    const decay = mode === 'decay' ? 0.32 : 1;
    const baseline = mode === 'decay' ? 0.02 : 0.07;
    return Math.max(baseline, Math.min(1, v * decay * 0.96));
  }

  function clockName(x, y) {
    const a = Math.atan2(x, -y);
    let h = Math.round((a / (Math.PI * 2)) * 12);
    if (h <= 0) h += 12;
    if (h > 12) h -= 12;
    const r = Math.hypot(x, y);
    const ring = r < 0.2 ? 'inner dial' : r < 0.33 ? 'mid dial' : 'outer ring';
    return 'plot at ' + h + " o'clock, " + ring;
  }

  function buildHeat() {
    if (!heatGrid) return;
    heatGrid.innerHTML = '';
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = (c + 0.5) / COLS - 0.5;
        const y = (r + 0.5) / ROWS - 0.5;
        const v = lumeValue(x, y, heatMode);
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'heat-cell';
        b.style.background = colorFor(v);
        b.dataset.v = v.toFixed(3);
        b.dataset.pos = clockName(x, y);
        b.setAttribute('aria-label', clockName(x, y) + ', ' + Math.round(v * 100) + ' lux minutes');
        b.addEventListener('mouseenter', () => read(b));
        b.addEventListener('focus', () => read(b));
        heatGrid.appendChild(b);
      }
    }
    let best = null, bestV = -1;
    heatGrid.querySelectorAll('.heat-cell').forEach(cell => {
      const v = Number(cell.dataset.v);
      if (v > bestV) { bestV = v; best = cell; }
    });
    if (best) read(best);
  }

  function read(cell) {
    if (!cell) return;
    if (heatPos) heatPos.textContent = cell.dataset.pos;
    if (heatVal) heatVal.textContent = String(Math.round(Number(cell.dataset.v) * 100));
  }

  if (heatGrid) {
    buildHeat();
    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.heatMode === heatMode) return;
        heatMode = btn.dataset.heatMode;
        modeBtns.forEach(b => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        buildHeat();
      });
    });
  }

  /* =========================================================
     Loupe
     ========================================================= */
  const stage = document.querySelector('[data-loupe-stage]');
  if (stage) {
    const dialHost = stage.querySelector('[data-loupe-dial]');
    const innerHost = stage.querySelector('[data-loupe-inner]');
    const ring = stage.querySelector('[data-loupe-ring]');
    const c = list.find(x => x.id === 'v01') || list[0];

    if (c && V.dialSVG) {
      dialHost.innerHTML = V.dialSVG(c, { uid: 'loupe' });
      innerHost.innerHTML = V.dialSVG(c, { uid: 'lens' });
    }

    // badge with two eyes that follow the pointer
    const badge = document.createElement('div');
    badge.className = 'loupe-badge';
    badge.setAttribute('aria-hidden', 'true');
    badge.innerHTML =
      '<svg viewBox="0 0 120 120">' +
        '<circle cx="60" cy="60" r="56" fill="#13203D" stroke="#C7A46A" stroke-width="3"/>' +
        '<circle cx="60" cy="60" r="46" fill="none" stroke="#8C6F3F" stroke-width="1"/>' +
        '<g transform="translate(42 52)"><ellipse rx="11" ry="9" fill="#F8FAFC"/><circle class="pupil" r="4.6" fill="#0B132B"/></g>' +
        '<g transform="translate(78 52)"><ellipse rx="11" ry="9" fill="#F8FAFC"/><circle class="pupil" r="4.6" fill="#0B132B"/></g>' +
        '<text x="60" y="86" text-anchor="middle" fill="#C7A46A" font-family="Commit Mono, monospace" font-size="8" letter-spacing="2">10× · VELLUM</text>' +
      '</svg>';
    stage.appendChild(badge);

    const pupils = Array.from(badge.querySelectorAll('.pupil'));
    const eyeLabel = document.querySelector('[data-eye-label]');

    let lensX = 0, lensY = 0, tx = 0, ty = 0, px = 0.5, py = 0.5;
    let moving = false;

    function layout() {
      const r = stage.getBoundingClientRect();
      const size = r.width * 2.4;
      const innerSvg = innerHost.querySelector('svg');
      if (innerSvg) { innerSvg.style.width = size + 'px'; innerSvg.style.height = size + 'px'; }
      place(px, py, true);
    }

    function place(nx, ny, instant) {
      const r = stage.getBoundingClientRect();
      const w = r.width;
      const d = w * 0.42;
      const maxOff = w * 0.34;
      const dx = Math.max(-maxOff, Math.min(maxOff, (nx - 0.5) * w * 0.92));
      const dy = Math.max(-maxOff, Math.min(maxOff, (ny - 0.5) * w * 0.92));
      tx = dx; ty = dy;

      const offset = (d / 2) - 2.4 * nx * w;
      const offsetY = (d / 2) - 2.4 * ny * w;
      const innerSvg = innerHost.querySelector('svg');
      if (innerSvg) innerSvg.style.transform = 'translate(' + offset.toFixed(1) + 'px,' + offsetY.toFixed(1) + 'px)';

      pupils.forEach(p => {
        p.setAttribute('cx', ((nx - 0.5) * 5).toFixed(2));
        p.setAttribute('cy', ((ny - 0.5) * 4).toFixed(2));
      });

      if (eyeLabel) {
        const a = Math.atan2(nx - 0.5, -(ny - 0.5));
        let h = Math.round((a / (Math.PI * 2)) * 12);
        if (h <= 0) h += 12;
        if (h > 12) h -= 12;
        eyeLabel.textContent = h === 12 ? "following the dial at 12 o'clock" : "following the dial at " + h + " o'clock";
      }

      if (instant) {
        lensX = dx; lensY = dy;
        ring.style.setProperty('--lx', lensX.toFixed(1) + 'px');
        ring.style.setProperty('--ly', lensY.toFixed(1) + 'px');
      }
    }

    function animate() {
      if (!moving) return;
      lensX += (tx - lensX) * 0.18;
      lensY += (ty - lensY) * 0.18;
      ring.style.setProperty('--lx', lensX.toFixed(1) + 'px');
      ring.style.setProperty('--ly', lensY.toFixed(1) + 'px');
      if (Math.abs(tx - lensX) > 0.3 || Math.abs(ty - lensY) > 0.3) {
        requestAnimationFrame(animate);
      } else {
        moving = false;
      }
    }

    if (fine.matches) {
      stage.addEventListener('pointermove', (e) => {
        const r = stage.getBoundingClientRect();
        px = Math.max(0.04, Math.min(0.96, (e.clientX - r.left) / r.width));
        py = Math.max(0.04, Math.min(0.96, (e.clientY - r.top) / r.height));
        place(px, py, false);
        if (!moving) { moving = true; requestAnimationFrame(animate); }
      }, { passive: true });
      stage.addEventListener('pointerleave', () => {
        px = 0.5; py = 0.5;
        place(px, py, false);
        if (!moving) { moving = true; requestAnimationFrame(animate); }
      });
    }

    layout();
    window.addEventListener('resize', layout);
    window.addEventListener('load', layout);
  }

  /* =========================================================
     Escapement notes: popover + warm tooltips
     ========================================================= */
  const notesRow = document.querySelector('[data-notes-row]');
  const popBtn = document.querySelector('[data-pop-open]');
  const pop = document.querySelector('[data-pop]');

  if (notesRow) {
    let warmed = false;
    notesRow.addEventListener('mouseover', (e) => {
      if (e.target.closest('.term') && !warmed) {
        warmed = true;
        notesRow.setAttribute('data-warm', 'true');
      }
    });
    notesRow.addEventListener('focusin', (e) => {
      if (e.target.closest('.term') && !warmed) {
        warmed = true;
        notesRow.setAttribute('data-warm', 'true');
      }
    });
  }

  if (popBtn && pop) {
    const closeBtn = pop.querySelector('[data-pop-close]');
    let lastFocus = null;
    const open = () => {
      lastFocus = document.activeElement;
      pop.dataset.open = 'true';
      popBtn.setAttribute('aria-expanded', 'true');
      if (closeBtn) closeBtn.focus();
    };
    const close = (restore) => {
      pop.dataset.open = 'false';
      popBtn.setAttribute('aria-expanded', 'false');
      if (restore && lastFocus) lastFocus.focus();
    };
    popBtn.addEventListener('click', () => {
      if (pop.dataset.open === 'true') close(true);
      else open();
    });
    if (closeBtn) closeBtn.addEventListener('click', () => close(true));
    document.addEventListener('keydown', (e) => {
      if (pop.dataset.open !== 'true') return;
      if (e.key === 'Escape') { e.preventDefault(); close(true); }
    });
    document.addEventListener('mousedown', (e) => {
      if (pop.dataset.open !== 'true') return;
      if (!pop.contains(e.target) && !popBtn.contains(e.target)) close(false);
    });
  }

  /* =========================================================
     Dial carousel
     ========================================================= */
  const track = document.querySelector('[data-car-track]');
  const prevBtn = document.querySelector('[data-car-prev]');
  const nextBtn = document.querySelector('[data-car-next]');
  const carCount = document.querySelector('[data-car-count]');

  if (track) {
    const picks = ['v02', 'v04', 'v06', 'v07', 'v09', 'v10'];
    track.innerHTML = picks.map((id, i) => {
      const c = list.find(x => x.id === id);
      if (!c) return '';
      return '<article class="car-slide">' +
        '<span class="dial" data-car-dial="' + id + '" aria-hidden="true"></span>' +
        '<div><h3>' + esc(c.name) + '</h3>' +
        '<div class="meta"><span>' + esc(c.ref) + ' · ' + esc(c.type) + '</span><span>' + c.caseMm + ' mm</span></div></div>' +
      '</article>';
    }).join('') +
      '<article class="car-slide car-slide--note">' +
        '<p>Six of the ten plates in the drawer. The other four are spoken for before the dial is printed.</p>' +
        '<span class="mono">ASK THE BENCH →</span>' +
      '</article>';

    track.querySelectorAll('[data-car-dial]').forEach(host => {
      const c = list.find(x => x.id === host.dataset.carDial);
      if (c && V.dialSVG) host.innerHTML = V.dialSVG(c, { uid: 'car' + c.id });
    });

    const slides = Array.from(track.querySelectorAll('.car-slide'));
    const count = slides.length;

    function step() {
      const s = slides[0];
      if (!s) return 0;
      const gap = parseFloat(getComputedStyle(track).columnGap || '20') || 20;
      return s.getBoundingClientRect().width + gap;
    }

    function index() {
      const st = step();
      return st ? Math.round(track.scrollLeft / st) : 0;
    }

    function sync() {
      const i = Math.max(0, Math.min(count - 1, index()));
      if (carCount) carCount.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(count).padStart(2, '0');
      const max = track.scrollWidth - track.clientWidth - 2;
      if (prevBtn) prevBtn.disabled = track.scrollLeft <= 2;
      if (nextBtn) nextBtn.disabled = track.scrollLeft >= max;
    }

    function goTo(i) {
      const st = step();
      const max = track.scrollWidth - track.clientWidth;
      const left = Math.max(0, Math.min(max, i * st));
      track.scrollTo({ left, behavior: reduce.matches ? 'auto' : 'smooth' });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(index() - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(index() + 1));
    track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index() - 1); }
    });
    window.addEventListener('resize', sync);
    sync();
  }
})();
