/* Vespera Atelier — The bench */
(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = window.VA.reduce;
  const toast = window.VA.toast;

  /* ============================================================ heat map */
  const HEAT = $('[data-heat-rows]');
  const lenses = {
    'optik-21': { name: 'Optik 21 · f/4', mtf: 0.83, vig: 1.5, field: 46 },
    'optik-28': { name: 'Optik 28 · f/2.8', mtf: 0.86, vig: 1.2, field: 37 },
    'optik-35': { name: 'Optik 35 · f/2', mtf: 0.89, vig: 1.05, field: 32 },
    'optik-50': { name: 'Optik 50 · f/1.4', mtf: 0.94, vig: 0.85, field: 23 },
    'optik-75': { name: 'Optik 75 · f/2', mtf: 0.91, vig: 0.6, field: 16 },
    'optik-90': { name: 'Optik 90 · f/2.8', mtf: 0.9, vig: 0.5, field: 13.5 }
  };
  const COLS = 18;
  const ROWS = 12;
  let mode = 'mtf';
  let currentLens = 'optik-50';
  let pin = null;
  const cells = [];

  const BANDS = [
    [0.14, '#0e141c'],
    [0.28, '#1a1730'],
    [0.42, '#2a2058'],
    [0.56, '#3f2a8f'],
    [0.7, '#5c36c9'],
    [0.84, '#8b5cf6'],
    [1, '#a3e635']
  ];

  function ramp(t) {
    const v = clamp(t, 0, 1);
    for (let i = 0; i < BANDS.length; i++) {
      if (v <= BANDS[i][0]) return BANDS[i][1];
    }
    return BANDS[BANDS.length - 1][1];
  }

  function sample(col, row, lens) {
    const u = (col / (COLS - 1)) * 2 - 1;
    const v = (row / (ROWS - 1)) * 2 - 1;
    const r = Math.sqrt(u * u + (v * 0.66) * (v * 0.66));
    const sag = clamp(lens.mtf - 0.44 * Math.pow(r, 1.7) - 0.03 * Math.abs(u), 0.14, 0.99);
    const mer = clamp(sag - 0.08 * Math.abs(u) * (0.4 + r), 0.12, 0.99);
    const vig = lens.vig * (0.08 + 2.2 * Math.pow(r, 2.05));
    return { u, v, r, sag, mer, vig, field: r * lens.field };
  }

  function buildHeat() {
    if (!HEAT) return;
    HEAT.innerHTML =
      '<div class="heat-map">' +
      '<div class="heat-y"><span>13°</span><span>6°</span><span>0°</span><span>6°</span><span>13°</span></div>' +
      '<div class="heat-grid" data-heat-grid tabindex="0" role="application" aria-label="MTF matrix. Use arrow keys to sample a patch."></div>' +
      '<div class="heat-x"><span>23°</span><span>12°</span><span>0°</span><span>12°</span><span>23°</span></div>' +
      '</div>';
    const grid = $('[data-heat-grid]', HEAT);
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const cell = document.createElement('div');
        cell.className = 'heat-cell';
        cell.dataset.c = String(col);
        cell.dataset.r = String(row);
        grid.appendChild(cell);
        cells.push(cell);
      }
    }
    grid.addEventListener('pointermove', (e) => {
      const cell = e.target.closest('.heat-cell');
      if (!cell) return;
      readSample(Number(cell.dataset.c), Number(cell.dataset.r), false);
    });
    grid.addEventListener('click', (e) => {
      const cell = e.target.closest('.heat-cell');
      if (!cell) return;
      pin = { c: Number(cell.dataset.c), r: Number(cell.dataset.r) };
      readSample(pin.c, pin.r, true);
      highlight(pin.c, pin.r);
    });
    grid.addEventListener('keydown', (e) => {
      if (!pin) pin = { c: Math.floor(COLS / 2), r: Math.floor(ROWS / 2) };
      let { c, r } = pin;
      if (e.key === 'ArrowLeft') c--;
      else if (e.key === 'ArrowRight') c++;
      else if (e.key === 'ArrowUp') r--;
      else if (e.key === 'ArrowDown') r++;
      else if (e.key === 'Home') {
        c = Math.floor(COLS / 2);
        r = Math.floor(ROWS / 2);
      } else return;
      e.preventDefault();
      pin = { c: clamp(c, 0, COLS - 1), r: clamp(r, 0, ROWS - 1) };
      readSample(pin.c, pin.r, true);
      highlight(pin.c, pin.r);
    });
    grid.addEventListener('pointerleave', () => {
      if (pin) readSample(pin.c, pin.r, true);
      else readSample(Math.floor(COLS / 2), Math.floor(ROWS / 2), false);
    });
  }

  function highlight(c, r) {
    cells.forEach((cell) => {
      const on = Number(cell.dataset.c) === c && Number(cell.dataset.r) === r;
      if (on) cell.setAttribute('data-pin', 'true');
      else cell.removeAttribute('data-pin');
    });
  }

  function readSample(c, r, pinned) {
    const lens = lenses[currentLens];
    const s = sample(c, r, lens);
    const valueEl = $('[data-heat-value]');
    const posEl = $('[data-heat-pos]');
    if (!valueEl) return;
    if (mode === 'mtf') {
      valueEl.textContent = s.sag.toFixed(2);
      $('[data-heat-sag]').textContent = s.sag.toFixed(2);
      $('[data-heat-mer]').textContent = s.mer.toFixed(2);
    } else {
      valueEl.textContent = '−' + Math.abs(s.vig).toFixed(1);
      $('[data-heat-sag]').textContent = '−' + Math.abs(s.vig).toFixed(2) + ' EV';
      $('[data-heat-mer]').textContent = '−' + Math.abs(s.vig * 0.96).toFixed(2) + ' EV';
    }
    $('[data-heat-vig]').textContent = '−' + Math.abs(s.vig).toFixed(1) + ' EV';
    const where = s.r < 0.18 ? 'centre' : s.r < 0.6 ? 'mid-field' : 'corner';
    posEl.textContent = 'Field ' + s.field.toFixed(1) + '° · ' + where + (pinned ? ' · pinned' : '');
  }

  function paintHeat() {
    const lens = lenses[currentLens];
    cells.forEach((cell) => {
      const s = sample(Number(cell.dataset.c), Number(cell.dataset.r), lens);
      const t = mode === 'mtf' ? (s.sag - 0.44) / 0.5 : 1 - Math.abs(s.vig) / 2.3;
      cell.style.background = ramp(clamp(t, 0, 1));
      cell.removeAttribute('data-hi');
    });
    const label = $('[data-heat-mode]');
    if (label) label.textContent = mode === 'mtf' ? 'MTF 50 lp/mm · ' + lens.name.split('· ')[1] : 'Vignetting · ' + lens.name.split('· ')[1];
    if (pin) {
      highlight(pin.c, pin.r);
      readSample(pin.c, pin.r, true);
    } else {
      readSample(Math.floor(COLS / 2), Math.floor(ROWS / 2), false);
    }
  }

  buildHeat();
  paintHeat();

  $$('[data-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      mode = b.getAttribute('data-mode');
      $$('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      paintHeat();
    });
  });

  const lensSelect = $('[data-lens]');
  if (lensSelect) {
    lensSelect.addEventListener('change', () => {
      currentLens = lensSelect.value;
      paintHeat();
    });
  }

  /* ============================================================ ASCII plot */
  const pre = $('[data-ascii]');
  const apSlider = $('[data-ap-slider]');
  const stops = [
    { f: 'f/1.4', n: 1.4 },
    { f: 'f/2', n: 2 },
    { f: 'f/2.8', n: 2.8 },
    { f: 'f/4', n: 4 },
    { f: 'f/5.6', n: 5.6 },
    { f: 'f/8', n: 8 },
    { f: 'f/16', n: 16 }
  ];
  const COLS_A = 58;
  const ROWS_A = 16;
  const CHARS = ['·', '·', '░', '░', '▒', '▒', '▓', '█'];
  let apIndex = 0;
  let revealed = 0;
  let forced = false;
  let replayStart = 0;
  let section = null;

  function depthOf(n) {
    const f = 50;
    const s = 3000;
    const coc = 0.03;
    const H = (f * f) / (n * coc) + f;
    const near = (H * s) / (H + s);
    const far = s >= H ? Infinity : (H * s) / (H - s);
    return { H, near, far };
  }

  function buildPlot() {
    if (!pre) return;
    const n = stops[apIndex].n;
    const { near, far, H } = depthOf(n);
    const rows = [];
    for (let y = 0; y < ROWS_A; y++) rows.push(new Array(COLS_A).fill(' '));
    for (let x = 0; x < COLS_A; x++) {
      const t = x / (COLS_A - 1);
      const d = 600 * Math.pow(24, t); // 0.6 m to 14.4 m
      const blur = (2500 / n) * (Math.abs(d - 3000) / (d * (3000 - 50)));
      const h = clamp((blur / 1.4) * ROWS_A, 0, ROWS_A);
      const height = Math.ceil(h);
      for (let y = 0; y < height; y++) {
        const frac = (y + 1) / ROWS_A;
        const idx = clamp(Math.round(frac * (CHARS.length - 1)), 0, CHARS.length - 1);
        rows[ROWS_A - 1 - y][x] = CHARS[idx];
      }
    }
    // subject plane marker
    const sx = Math.round((Math.log(3000 / 600) / Math.log(24)) * (COLS_A - 1));
    const lines = rows.map((r) => r.join(''));
    let out = lines.join('\n');
    out += '\n' + '└' + '─'.repeat(COLS_A - 1);
    out += '\n' + '0.6 m' + ' '.repeat(11) + '1.5' + ' '.repeat(12) + '3.0' + ' '.repeat(12) + '7' + ' '.repeat(12) + '14 m';
    out += '\n' + ' '.repeat(sx) + '┤ subject 3.0 m · ' + stops[apIndex].f + ' · DoF ' + (far === Infinity ? '∞' : ((far - near) / 1000).toFixed(2) + ' m');
    pre.textContent = out;
    const nearEl = $('[data-near]');
    const farEl = $('[data-far]');
    const hyperEl = $('[data-hyper]');
    if (nearEl) nearEl.textContent = (near / 1000).toFixed(2) + ' m';
    if (farEl) farEl.textContent = far === Infinity ? '∞' : (far / 1000).toFixed(2) + ' m';
    if (hyperEl) hyperEl.textContent = (H / 1000).toFixed(1) + ' m';
    return out;
  }

  function paintReveal(p) {
    if (!pre) return;
    const full = buildPlot();
    const lines = full.split('\n');
    const k = Math.round(clamp(p, 0, 1) * COLS_A);
    const visible = lines.map((line, i) => {
      if (i < ROWS_A) return line.slice(0, k).padEnd(COLS_A, ' ');
      if (i === ROWS_A) return line.slice(0, Math.max(1, k + 1));
      return k >= COLS_A ? line : line.slice(0, k + 20).trimEnd();
    }).join('\n');
    pre.textContent = p >= 1 ? full : visible;
    const bar = $('[data-reveal-bar]');
    if (bar) bar.style.width = (clamp(p, 0, 1) * 100).toFixed(0) + '%';
    const status = $('[data-term-status]');
    if (status) status.textContent = p >= 1 ? 'complete' : p > 0 ? 'revealing ' + Math.round(p * 100) + '%' : 'idle';
  }

  function onScrollReveal() {
    if (!section || forced) return;
    const r = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp((vh * 0.86 - r.top) / (vh * 0.52), 0, 1);
    if (p !== revealed) {
      revealed = p;
      paintReveal(p);
    }
  }

  if (pre) {
    section = $('#depth');
    if (apSlider) apSlider.style.setProperty('--fill', '0%');
    buildPlot();
    paintReveal(0);
    window.addEventListener('scroll', onScrollReveal, { passive: true });
    onScrollReveal();

    if (apSlider) {
      apSlider.addEventListener('input', () => {
        apIndex = Number(apSlider.value);
        const out = $('[data-aperture-out]');
        if (out) out.textContent = stops[apIndex].f;
        apSlider.style.setProperty('--fill', (apIndex / 6) * 100 + '%');
        paintReveal(forced ? 1 : revealed);
      });
    }
    const replay = $('[data-replay]');
    if (replay) {
      replay.addEventListener('click', () => {
        forced = false;
        replayStart = performance.now();
        const tick = (now) => {
          const t = clamp((now - replayStart) / 1400, 0, 1);
          paintReveal(t);
          if (t < 1) requestAnimationFrame(tick);
          else {
            revealed = 1;
            forced = true;
          }
        };
        paintReveal(0);
        requestAnimationFrame(tick);
      });
    }
    const fullBtn = $('[data-reveal-full]');
    if (fullBtn) {
      fullBtn.addEventListener('click', () => {
        forced = true;
        paintReveal(1);
        toast('Plot revealed', 'Whole depth plot at ' + stops[apIndex].f + '.', 'lime');
      });
    }
  }

  /* ============================================================ eyes */
  const eyes = $('[data-eyes]');
  if (eyes) {
    const vfs = $$('[data-vf]', eyes);
    const status = $('[data-eyes-status]');
    const angle = $('[data-angle]');
    let raf = 0;
    let target = { x: 0, y: 0 };
    let value = { x: 0, y: 0 };

    function setState(px, py, silent) {
      vfs.forEach((vf) => {
        vf.style.setProperty('--px', px.toFixed(3));
        vf.style.setProperty('--py', py.toFixed(3));
        vf.style.setProperty('--offset', (px * 7).toFixed(2));
      });
      if (status && !silent) {
        const aligned = Math.abs(px) < 0.07 && Math.abs(py) < 0.28;
        status.setAttribute('data-state', aligned ? 'aligned' : 'split');
        $('[data-eyes-status] span').textContent = aligned
          ? 'Coincident · focus agrees at 3.02 m'
          : px < 0
            ? 'Patch split left · turn the lens closer'
            : 'Patch split right · turn the lens farther';
      }
      if (angle) angle.textContent = (px * 1.8).toFixed(1) + '°';
    }

    function loop() {
      value.x += (target.x - value.x) * 0.18;
      value.y += (target.y - value.y) * 0.18;
      setState(value.x, value.y);
      if (Math.abs(target.x - value.x) > 0.001 || Math.abs(target.y - value.y) > 0.001) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    }

    function kick() {
      if (!raf) raf = requestAnimationFrame(loop);
    }

    eyes.addEventListener('pointermove', (e) => {
      const r = eyes.getBoundingClientRect();
      target.x = clamp(((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 1.1, -1, 1);
      target.y = clamp(((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 1.1, -1, 1);
      kick();
    });

    eyes.addEventListener('pointerleave', () => {
      target.x = 0;
      target.y = 0;
      kick();
    });

    setState(0, 0);
    if (reduce.matches) {
      setState(0, 0);
    } else {
      // a slow idle drift so the windows are alive before the pointer arrives
      let t = 0;
      setInterval(() => {
        if (document.hidden || raf) return;
        t += 0.02;
        const x = Math.sin(t) * 0.18;
        const y = Math.cos(t * 0.8) * 0.12;
        setState(x, y, true);
      }, 60);
    }
  }

  /* ============================================================ carousel */
  const trackEl = $('[data-car-track]');
  if (trackEl) {
    const films = window.VData.films;
    const exposures = ['1/250 · f/5.6', '1/125 · f/4', '1/500 · f/8', '1/60 · f/2.8', '1/15 · f/1.4'];
    trackEl.innerHTML = films.map((f, i) => (
      '<article class="report" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + films.length + '">' +
      '<div class="report__plate"><span class="report__code">' + f.code + '</span><span class="report__grain"></span><span class="report__speed">' + f.speed + '<i>ISO</i></span></div>' +
      '<div class="report__body">' +
      '<h3>' + f.name + '</h3>' +
      '<div class="report__meta"><span class="tag">' + f.grain + ' grain</span><span class="tag">' + f.tone + '</span></div>' +
      '<p>' + f.note + '</p>' +
      '<div class="report__exposure"><span>On the 04</span><b>' + exposures[i] + '</b><span>metered at box speed</span></div>' +
      '</div></article>'
    )).join('');

    const dots = $('[data-car-dots]');
    dots.innerHTML = films.map((f, i) => '<button type="button" data-dot="' + i + '" aria-label="Go to ' + f.name + '" aria-current="' + (i === 0) + '"></button>').join('');
    let index = 0;

    function move(next) {
      index = clamp(next, 0, films.length - 1);
      trackEl.style.transform = 'translateX(-' + index * 100 + '%)';
      $('[data-car-index]').textContent = String(index + 1).padStart(2, '0');
      $('[data-car-prev]').disabled = index === 0;
      $('[data-car-next]').disabled = index === films.length - 1;
      $$('[data-dot]', dots).forEach((d, i) => d.setAttribute('aria-current', String(i === index)));
    }

    $('[data-car-prev]').addEventListener('click', () => move(index - 1));
    $('[data-car-next]').addEventListener('click', () => move(index + 1));
    dots.addEventListener('click', (e) => {
      const b = e.target.closest('[data-dot]');
      if (b) move(Number(b.getAttribute('data-dot')));
    });
    window.addEventListener('keydown', (e) => {
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowLeft' && e.target.closest('[data-carousel]')) move(index - 1);
      if (e.key === 'ArrowRight' && e.target.closest('[data-carousel]')) move(index + 1);
    });
    move(0);
  }

  /* ============================================================ popover */
  const pop = $('[data-pop]');
  const popBtn = $('[data-pop-open]');
  if (pop && popBtn) {
    function closePop() {
      pop.setAttribute('data-open', 'false');
      popBtn.setAttribute('aria-expanded', 'false');
    }
    popBtn.addEventListener('click', () => {
      const open = pop.getAttribute('data-open') !== 'true';
      pop.setAttribute('data-open', String(open));
      popBtn.setAttribute('aria-expanded', String(open));
      if (open) $('[data-pop-close]').focus({ preventScroll: true });
    });
    $('[data-pop-close]').addEventListener('click', () => {
      closePop();
      popBtn.focus({ preventScroll: true });
    });
    document.addEventListener('click', (e) => {
      if (pop.getAttribute('data-open') === 'true' && !e.target.closest('.method')) closePop();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && pop.getAttribute('data-open') === 'true') {
        closePop();
        popBtn.focus({ preventScroll: true });
      }
    });
  }

  /* ============================================================ tooltips */
  const tip = $('[data-tip-el]');
  if (tip) {
    function showTip(el) {
      const text = el.getAttribute('data-tip');
      if (!text) return;
      tip.textContent = text;
      tip.setAttribute('data-on', 'true');
      const r = el.getBoundingClientRect();
      const tw = tip.offsetWidth;
      const th = tip.offsetHeight;
      let left = r.left + r.width / 2 - tw / 2;
      left = clamp(left, 10, window.innerWidth - tw - 10);
      let top = r.bottom + 10;
      if (top + th > window.innerHeight - 8) top = r.top - th - 10;
      tip.style.left = left + 'px';
      tip.style.top = top + 'px';
    }
    function hideTip() {
      tip.removeAttribute('data-on');
    }
    $$('[data-tip]').forEach((el) => {
      el.addEventListener('pointerenter', () => showTip(el));
      el.addEventListener('pointerleave', hideTip);
      el.addEventListener('focus', () => showTip(el));
      el.addEventListener('blur', hideTip);
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hideTip();
    });
  }

})();
