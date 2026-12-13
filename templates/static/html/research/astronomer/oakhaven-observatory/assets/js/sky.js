/* Oakhaven Observatory — the sky page.
   Clarity matrix, the ASCII solstice transit, the twin guide scopes, a
   popover and a four-slide carousel. All values are generated on a fixed
   seed so the page reads the same on every load. */

(() => {
  const { clamp, toast } = window.Oakhaven;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------ shared seed */
  const rnd = (i) => {
    const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };

  const NIGHTS = [
    { d: '18', m: 'Dec', wd: 'Fri' },
    { d: '19', m: 'Dec', wd: 'Sat' },
    { d: '20', m: 'Dec', wd: 'Sun' },
    { d: '21', m: 'Dec', wd: 'Mon' },
    { d: '22', m: 'Dec', wd: 'Tue' },
    { d: '23', m: 'Dec', wd: 'Wed' },
    { d: '24', m: 'Dec', wd: 'Thu' },
    { d: '25', m: 'Dec', wd: 'Fri' },
    { d: '26', m: 'Dec', wd: 'Sat' },
    { d: '27', m: 'Dec', wd: 'Sun' },
    { d: '28', m: 'Dec', wd: 'Mon' },
    { d: '29', m: 'Dec', wd: 'Tue' },
    { d: '30', m: 'Dec', wd: 'Wed' },
    { d: '31', m: 'Dec', wd: 'Thu' },
    { d: '01', m: 'Jan', wd: 'Fri' }
  ];
  const HOURS = ['18:00', '20:00', '22:00', '00:00', '02:00', '04:00', '06:00', '08:00'];

  /* a weather model that behaves like weather: fronts pass, nights clear */
  const cells = [];
  const nightBase = [0.58, 0.66, 0.74, 0.62, 0.14, 0.2, 0.36, 0.68, 0.8, 0.52, 0.24, 0.7, 0.6, 0.84, 0.46];
  NIGHTS.forEach((n, ni) => {
    const base = nightBase[ni];
    HOURS.forEach((h, hi) => {
      const wobble = (rnd(ni * 31 + hi * 7.7) - 0.5) * 0.4;
      const q = clamp(base + wobble - Math.abs(hi - 3) * 0.014, 0.02, 0.99);
      const seeing = 3.4 - q * 2.5 + (rnd(ni * 13 + hi) - 0.5) * 0.35;
      const transparency = Math.round(clamp(q * 100 + (rnd(ni * 7 + hi * 2) - 0.5) * 16, 3, 99));
      const bortle = 18.3 + q * 3.5 + (rnd(ni * 17 + hi * 3) - 0.5) * 0.25;
      cells.push({
        ni, hi, night: n, hour: h,
        seeing: Math.max(0.7, Number(seeing.toFixed(1))),
        transparency,
        bortle: Number(bortle.toFixed(1)),
        q
      });
    });
  });

  /* -------------------------------------------------------------- heat map */
  const heat = document.querySelector('[data-heat]');
  const yaxis = document.querySelector('[data-yaxis]');
  const xaxis = document.querySelector('[data-xaxis]');
  const readTitle = document.querySelector('[data-read-title]');
  const readText = document.querySelector('[data-read-text]');
  const mSeeing = document.querySelector('[data-m-seeing]');
  const mTrans = document.querySelector('[data-m-trans]');
  const mBortle = document.querySelector('[data-m-bortle]');
  const legendLo = document.querySelector('[data-legend-lo]');
  const legendHi = document.querySelector('[data-legend-hi]');
  const legendUnit = document.querySelector('[data-legend-unit]');
  const modeBtns = Array.from(document.querySelectorAll('[data-mode]'));

  let mode = 'seeing';
  let cursor = 0;

  const MODES = {
    seeing: {
      label: 'seeing',
      unit: 'arcsec · lower is better',
      lo: '1″', hi: '3.5″',
      value: (c) => c.seeing,
      q: (c) => clamp(1 - (c.seeing - 0.8) / 2.6, 0, 1),
      text: (v) => v.toFixed(1) + '″'
    },
    transparency: {
      label: 'transparency',
      unit: '0–100 · higher is better',
      lo: '0', hi: '100',
      value: (c) => c.transparency,
      q: (c) => clamp(c.transparency / 100, 0, 1),
      text: (v) => Math.round(v) + ' / 100'
    },
    bortle: {
      label: 'sky brightness',
      unit: 'mag/arcsec² · higher is darker',
      lo: '18.2', hi: '21.8',
      value: (c) => c.bortle,
      q: (c) => clamp((c.bortle - 18.2) / 3.6, 0, 1),
      text: (v) => v.toFixed(1) + ' mag'
    }
  };

  const STOPS = [
    [0.0, [190, 18, 60]],
    [0.16, [244, 63, 94]],
    [0.34, [16, 185, 129]],
    [0.56, [52, 211, 153]],
    [0.78, [167, 243, 208]],
    [1.0, [240, 246, 250]]
  ];

  function colour(q) {
    for (let i = 1; i < STOPS.length; i++) {
      if (q <= STOPS[i][0]) {
        const [q0, c0] = STOPS[i - 1];
        const [q1, c1] = STOPS[i];
        const t = (q - q0) / (q1 - q0 || 1);
        const c = c0.map((v, k) => Math.round(v + (c1[k] - v) * t));
        return `rgb(${c[0]},${c[1]},${c[2]})`;
      }
    }
    return 'rgb(240,246,250)';
  }

  function describe(c) {
    const hour = Number(c.hour.slice(0, 2));
    const late = hour >= 23 || hour === 0 || hour === 1 || hour === 2;
    if (c.transparency < 25) {
      return 'Cloud is sitting on the ridge. The dome stays shut and the session moves to the clock room; this block is not worth a drive.';
    }
    if (c.seeing > 2.4) {
      return 'The air is unsteady and the stars boil. Good for the moon at low power, poor for doubles and useless for planets.';
    }
    if (c.seeing < 1.2 && c.transparency > 70) {
      return late
        ? 'The best kind of block: steady air, a deep sky and no moon. The 12-inch is on the west pier and the list runs long.'
        : 'Steady and transparent together, which is rare this early. Set up now; the first hour is usually the best one.';
    }
    if (c.transparency > 78) {
      return 'Deep and dark but slightly soft. Take the nebulae and the galaxies; leave the planets for another night.';
    }
    if (c.transparency < 45) {
      return 'Thin cloud is washing the sky. Bright objects only: the moon, Jupiter, the double star in Lyra.';
    }
    return 'An ordinary night at Oakhaven: workable, not memorable. The guide scopes will earn their keep.';
  }

  function labelFor(c) {
    return `${c.night.wd} ${c.night.d} ${c.night.m}, ${c.hour} · seeing ${c.seeing.toFixed(1)} arcsec, transparency ${c.transparency} of 100, Bortle ${c.bortle.toFixed(1)}`;
  }

  function paintReadout(c) {
    if (!c) return;
    readTitle.textContent = `${c.night.wd} ${c.night.d} ${c.night.m} · ${c.hour}`;
    mSeeing.textContent = c.seeing.toFixed(1) + '″';
    mTrans.textContent = c.transparency + ' / 100';
    mBortle.textContent = c.bortle.toFixed(1) + ' mag';
    readText.textContent = describe(c);
  }

  function buildHeat() {
    yaxis.innerHTML = NIGHTS.map((n) => `<span>${n.d} ${n.m}</span>`).join('');
    xaxis.innerHTML = HOURS.map((h) => `<span>${h}</span>`).join('');
    heat.innerHTML = cells.map((c, i) => {
      const m = MODES[mode];
      return `<button class="heat-cell" type="button" role="gridcell" data-cell="${i}" tabindex="${i === cursor ? 0 : -1}"
        style="background:${colour(m.q(c))}" aria-label="${labelFor(c)}"></button>`;
    }).join('');
    paintReadout(cells[cursor]);
    updateLegend();
  }

  function updateLegend() {
    const m = MODES[mode];
    legendLo.textContent = 'Poor';
    legendHi.textContent = 'Good';
    if (legendUnit) legendUnit.textContent = m.unit;
    const bar = document.querySelector('[data-legend-bar]');
    if (bar) bar.style.background = 'linear-gradient(90deg,#BE123C,#F43F5E,#10B981,#34D399,#A7F3D0,#F0F6FA)';
  }

  function setCursor(i, focus) {
    cursor = clamp(i, 0, cells.length - 1);
    const nodes = heat.querySelectorAll('[data-cell]');
    nodes.forEach((n) => n.setAttribute('tabindex', '-1'));
    const node = nodes[cursor];
    if (node) {
      node.setAttribute('tabindex', '0');
      if (focus) node.focus();
    }
    paintReadout(cells[cursor]);
  }

  heat.addEventListener('focusin', (e) => {
    const cell = e.target.closest('[data-cell]');
    if (cell) setCursor(Number(cell.dataset.cell), false);
  });
  heat.addEventListener('mouseover', (e) => {
    const cell = e.target.closest('[data-cell]');
    if (cell) paintReadout(cells[Number(cell.dataset.cell)]);
  });
  heat.addEventListener('click', (e) => {
    const cell = e.target.closest('[data-cell]');
    if (cell) setCursor(Number(cell.dataset.cell), true);
  });
  heat.addEventListener('keydown', (e) => {
    const map = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 8, ArrowUp: -8 };
    if (e.key in map) {
      e.preventDefault();
      setCursor(cursor + map[e.key], true);
    } else if (e.key === 'Home') {
      e.preventDefault(); setCursor(cursor - (cursor % 8), true);
    } else if (e.key === 'End') {
      e.preventDefault(); setCursor(cursor - (cursor % 8) + 7, true);
    }
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.mode;
      modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      buildHeat();
      setCursor(cursor, false);
    });
  });

  buildHeat();

  /* ------------------------------------------------------------ ASCII plot */
  const ascii = document.querySelector('[data-ascii]');
  const timeIn = document.querySelector('[data-time]');
  const timeOut = document.querySelector('[data-time-out]');
  const asciiRead = document.querySelector('[data-ascii-read]');
  const replay = document.querySelector('[data-replay]');
  const SUMMARY = document.querySelector('[data-ascii-summary]');

  const LAT = 61.1847 * (Math.PI / 180);
  const SUN_DEC = -23.44 * (Math.PI / 180);
  const MOON_DEC = 18.4 * (Math.PI / 180);

  const altitude = (hour, dec) => {
    const H = (hour - 12) * 15 * (Math.PI / 180);
    const sin = Math.sin(LAT) * Math.sin(dec) + Math.cos(LAT) * Math.cos(dec) * Math.cos(H);
    return Math.asin(clamp(sin, -1, 1)) * (180 / Math.PI);
  };

  let COLS = 106;
  let ROWS = 24;
  function dims() {
    const w = window.innerWidth;
    if (w < 620) { COLS = 58; ROWS = 16; }
    else if (w < 1000) { COLS = 82; ROWS = 20; }
    else { COLS = 106; ROWS = 24; }
  }
  dims();

  function rowFor(alt) {
    return clamp(Math.round(((60 - alt) / 120) * (ROWS - 1)), 0, ROWS - 1);
  }

  function plot(hourCursor, revealed) {
    const sunAlt = altitude(hourCursor, SUN_DEC);
    const moonAlt = altitude(hourCursor, MOON_DEC);
    if (asciiRead) asciiRead.textContent = `Sun ${sunAlt.toFixed(1)}° · Moon ${moonAlt.toFixed(1)}°`;
    if (timeOut) {
      const hh = Math.floor(hourCursor);
      const mm = Math.round((hourCursor - hh) * 60);
      timeOut.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    }

    const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(' '));
    const types = Array.from({ length: ROWS }, () => Array(COLS).fill(''));

    /* faint lattice */
    for (let r = 0; r < ROWS; r += 3) {
      for (let c = 0; c < COLS; c += 4) {
        if (grid[r][c] === ' ') { grid[r][c] = '·'; types[r][c] = 'grid'; }
      }
    }

    /* horizon and ticks */
    const hz = rowFor(0);
    for (let c = 0; c < COLS; c++) {
      grid[hz][c] = '─';
      types[hz][c] = 'ax';
    }
    for (let h = 0; h <= 24; h += 3) {
      const c = Math.round((h / 24) * (COLS - 1));
      grid[hz][c] = '+';
      if (hz + 1 < ROWS) { grid[hz + 1][c] = '|'; types[hz + 1][c] = 'ax'; }
    }

    /* the two curves, with a vertical connector so a step never breaks */
    const drawCurve = (dec, ch, cls) => {
      let prev = null;
      for (let c = 0; c < COLS; c++) {
        const h = (c / (COLS - 1)) * 24;
        const r = rowFor(altitude(h, dec));
        if (prev === null) {
          grid[r][c] = ch; types[r][c] = cls;
        } else {
          const from = Math.min(prev, r);
          const to = Math.max(prev, r);
          for (let rr = from; rr <= to; rr++) {
            grid[rr][c] = ch; types[rr][c] = cls;
          }
          /* join the step back to the previous column so the line reads whole */
          if (r !== prev) { grid[prev][c - 1] = ch; types[prev][c - 1] = cls; }
        }
        prev = r;
      }
    };
    drawCurve(SUN_DEC, '#', 'sun');
    drawCurve(MOON_DEC, '+', 'moon');

    /* cursor */
    const cc = Math.round((hourCursor / 24) * (COLS - 1));
    for (let r = 0; r < ROWS; r++) {
      const ch = grid[r][cc];
      if (ch !== '+') {
        grid[r][cc] = '│';
        types[r][cc] = 'now';
      }
    }

    const rows = grid.map((row, r) => {
      let out = '';
      let buffer = '';
      let kind = types[r][0];
      for (let c = 0; c < COLS; c++) {
        const t = types[r][c] || '';
        if (c === 0) { kind = t; buffer = row[c]; continue; }
        if (t === kind) buffer += row[c];
        else {
          out += kind ? `<span class="${kind}">${escapeHtml(buffer)}</span>` : escapeHtml(buffer);
          kind = t;
          buffer = row[c];
        }
      }
      out += kind ? `<span class="${kind}">${escapeHtml(buffer)}</span>` : escapeHtml(buffer);
      return `<span class="arow${revealed ? '' : ' is-hidden'}" data-row="${r}">${out}</span>`;
    });
    ascii.innerHTML = rows.join('');
    return sunAlt;
  }

  const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  let revealTimer = null;
  function reveal() {
    const rows = Array.from(ascii.querySelectorAll('.arow'));
    if (reduce.matches) {
      rows.forEach((r) => r.classList.remove('is-hidden'));
      return;
    }
    rows.forEach((r) => r.classList.add('is-hidden'));
    clearInterval(revealTimer);
    let i = 0;
    revealTimer = setInterval(() => {
      if (i >= rows.length) { clearInterval(revealTimer); return; }
      rows[i].classList.remove('is-hidden');
      i += 1;
    }, 55);
  }

  let started = false;
  function startPlot() {
    plot(Number(timeIn.value), true);
    started = true;
    reveal();
  }

  timeIn.addEventListener('input', () => {
    plot(Number(timeIn.value), true);
    ascii.querySelectorAll('.arow').forEach((r) => r.classList.remove('is-hidden'));
  });
  replay?.addEventListener('click', () => {
    plot(Number(timeIn.value), true);
    reveal();
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const before = COLS;
      dims();
      if (before !== COLS) {
        plot(Number(timeIn.value), true);
        ascii.querySelectorAll('.arow').forEach((r) => r.classList.remove('is-hidden'));
      }
    }, 220);
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && !started) startPlot();
      });
    }, { threshold: 0.2 });
    io.observe(ascii);
  } else startPlot();
  plot(Number(timeIn.value), false);

  /* ---------------------------------------------------------- guide scopes */
  const eyes = document.querySelector('[data-eyes]');
  if (eyes) {
    const pupils = {
      a: eyes.querySelector('[data-pupil="a"]'),
      b: eyes.querySelector('[data-pupil="b"]')
    };
    const lens = { a: { x: 168, y: 150, r: 72 }, b: { x: 392, y: 148, r: 58 } };
    const aim = { a: { x: 0, y: 0 }, b: { x: 0, y: 0 } };
    const now = { a: { x: 0, y: 0 }, b: { x: 0, y: 0 } };
    const outA = document.querySelector('[data-eye-a]');
    const outB = document.querySelector('[data-eye-b]');
    const outC = document.querySelector('[data-eye-c]');
    const outD = document.querySelector('[data-eye-d]');
    let raf = null;

    function move(e) {
      const box = eyes.getBoundingClientRect();
      const nx = clamp(((e.clientX - box.left) / box.width) * 2 - 1, -1, 1);
      const ny = clamp(((e.clientY - box.top) / box.height) * 2 - 1, -1, 1);
      aim.a.x = nx * (lens.a.r - 20);
      aim.a.y = ny * (lens.a.r - 20);
      aim.b.x = nx * (lens.b.r - 16);
      aim.b.y = ny * (lens.b.r - 16);
      if (reduce.matches) {
        now.a = { ...aim.a }; now.b = { ...aim.b };
        apply();
      } else if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    }

    function apply() {
      pupils.a.setAttribute('transform', `translate(${lens.a.x + now.a.x} ${lens.a.y + now.a.y})`);
      pupils.b.setAttribute('transform', `translate(${lens.b.x + now.b.x} ${lens.b.y + now.b.y})`);
      if (outA) outA.textContent = (now.a.x / 9).toFixed(1) + '′';
      if (outB) outB.textContent = (now.a.y / 9).toFixed(1) + '′';
      if (outC) outC.textContent = (now.b.x / 9).toFixed(1) + '′';
      if (outD) outD.textContent = (now.b.y / 9).toFixed(1) + '′';
    }

    function tick() {
      now.a.x += (aim.a.x - now.a.x) * 0.14;
      now.a.y += (aim.a.y - now.a.y) * 0.14;
      now.b.x += (aim.b.x - now.b.x) * 0.11;
      now.b.y += (aim.b.y - now.b.y) * 0.11;
      apply();
      if (Math.abs(aim.a.x - now.a.x) > 0.2 || Math.abs(aim.b.x - now.b.x) > 0.2) {
        raf = requestAnimationFrame(tick);
      } else { raf = null; }
    }

    eyes.addEventListener('pointermove', move);
    eyes.addEventListener('pointerleave', () => {
      aim.a = { x: 0, y: 0 };
      aim.b = { x: 0, y: 0 };
      if (!raf) raf = requestAnimationFrame(tick);
    });
    window.addEventListener('pointermove', (e) => {
      if (e.target === eyes) return;
      const box = eyes.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      move(e);
    }, { passive: true });
    apply();
  }

  /* --------------------------------------------------------------- popover */
  const popBtn = document.querySelector('[data-pop]');
  const popPanel = document.querySelector('[data-pop-panel]');
  const popClose = document.querySelector('[data-pop-close]');

  function openPop(on) {
    if (!popPanel || !popBtn) return;
    popPanel.hidden = false;
    requestAnimationFrame(() => popPanel.classList.toggle('is-open', on));
    popBtn.setAttribute('aria-expanded', String(on));
    if (!on) setTimeout(() => { if (popBtn.getAttribute('aria-expanded') === 'false') popPanel.hidden = true; }, 220);
  }
  popBtn?.addEventListener('click', () => {
    openPop(popBtn.getAttribute('aria-expanded') !== 'true');
  });
  popClose?.addEventListener('click', () => { openPop(false); popBtn.focus(); });
  document.addEventListener('click', (e) => {
    if (!popPanel || popPanel.hidden) return;
    if (e.target.closest('[data-pop]') || e.target.closest('[data-pop-panel]')) return;
    openPop(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popPanel && !popPanel.hidden) { openPop(false); popBtn?.focus(); }
  });

  /* -------------------------------------------------------------- carousel */
  const car = document.querySelector('[data-carousel]');
  if (car) {
    const track = car.querySelector('[data-track]');
    const slides = Array.from(track.children);
    const dots = car.querySelector('[data-dots]');
    const count = car.querySelector('[data-car-count]');
    let index = 0;

    dots.innerHTML = slides.map((s, i) => `<button class="car-dot${i === 0 ? ' is-on' : ''}" type="button" role="tab" data-dot="${i}" aria-selected="${i === 0}" aria-label="Slide ${i + 1}"></button>`).join('');

    function go(next) {
      index = (next + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      Array.from(dots.children).forEach((d, i) => {
        d.classList.toggle('is-on', i === index);
        d.setAttribute('aria-selected', String(i === index));
      });
      slides.forEach((s, i) => s.setAttribute('aria-hidden', String(i !== index)));
    }

    car.querySelector('[data-car-prev]')?.addEventListener('click', () => go(index - 1));
    car.querySelector('[data-car-next]')?.addEventListener('click', () => go(index + 1));
    dots.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-dot]');
      if (dot) go(Number(dot.dataset.dot));
    });
    car.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });
    let startX = null;
    track.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    track.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 44) go(index + (dx < 0 ? 1 : -1));
    });
    go(0);
  }
})();
