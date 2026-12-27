/* ==========================================================================
   Soren Motorsport — telemetry desk
   Lap archive · surface/driver filters · speed-trace chart · sector splits
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------- laps ---- */
  const LAPS = [
    { no: '01', code: 'SS01', stage: 'Gravel', name: 'Col de Søren · lower',   driver: 'A. Soren',    car: '07', secs: 522.1, delta: 4.2,  sectors: [128.4, 141.2, 127.9, 124.6] },
    { no: '02', code: 'SS01', stage: 'Gravel', name: 'Col de Søren · lower',   driver: 'A. Soren',    car: '07', secs: 518.6, delta: 0.7,  sectors: [127.9, 140.6, 126.4, 123.7] },
    { no: '03', code: 'SS02', stage: 'Gravel', name: 'Col de Søren · upper',   driver: 'A. Soren',    car: '07', secs: 604.9, delta: 0,    sectors: [151.2, 158.4, 149.1, 146.2] },
    { no: '04', code: 'SS02', stage: 'Gravel', name: 'Col de Søren · upper',   driver: 'A. Soren',    car: '07', secs: 611.4, delta: 6.5,  sectors: [152.8, 159.7, 150.6, 148.3] },
    { no: '05', code: 'SS03', stage: 'Gravel', name: 'Combe · forest',         driver: 'M. Berthod',  car: '07', secs: 447.2, delta: 3.1,  sectors: [110.4, 118.6, 108.2, 110.0] },
    { no: '06', code: 'SS07', stage: 'Snow',   name: 'Val Ferret · lake',      driver: 'M. Berthod',  car: '12', secs: 388.8, delta: 1.9,  sectors: [96.2, 101.4, 94.8, 96.4] },
    { no: '07', code: 'SS07', stage: 'Snow',   name: 'Val Ferret · lake',      driver: 'M. Berthod',  car: '12', secs: 386.9, delta: 0,    sectors: [95.7, 100.8, 94.2, 96.2] },
    { no: '08', code: 'SS09', stage: 'Snow',   name: 'Val Ferret · col',       driver: 'L. Favre',    car: '12', secs: 502.3, delta: 5.6,  sectors: [122.6, 130.1, 124.4, 125.2] },
    { no: '09', code: 'SS12', stage: 'Tarmac', name: 'Rhône · switchbacks',    driver: 'A. Soren',    car: '21', secs: 431.7, delta: 0,    sectors: [104.8, 110.2, 106.4, 110.3] },
    { no: '10', code: 'SS12', stage: 'Tarmac', name: 'Rhône · switchbacks',    driver: 'A. Soren',    car: '21', secs: 435.2, delta: 3.5,  sectors: [105.9, 111.1, 107.2, 111.0] },
    { no: '11', code: 'SS14', stage: 'Tarmac', name: 'Rhône · vineyard',       driver: 'L. Favre',    car: '21', secs: 372.5, delta: 2.2,  sectors: [90.4, 94.6, 92.1, 95.4] },
    { no: '12', code: 'SS14', stage: 'Tarmac', name: 'Rhône · vineyard',       driver: 'L. Favre',    car: '21', secs: 370.3, delta: 0,    sectors: [89.8, 94.1, 91.6, 94.8] }
  ];

  const state = { stage: 'all', driver: 'all', selected: '03', channels: { speed: true, throttle: true, brake: true, rpm: false } };

  /* ------------------------------------------------------------ helpers -- */
  const fmt = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs - m * 60;
    return `${m}:${s.toFixed(1).padStart(4, '0')}`;
  };

  const rng = (seed) => {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  };

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const buildTrace = (lap) => {
    const seed = lap.no.charCodeAt(1) * 977 + lap.code.charCodeAt(3) * 131 + lap.driver.length * 17;
    const rand = rng(seed);
    const n = 121;
    const ceiling = lap.stage === 'Snow' ? 132 : lap.stage === 'Tarmac' ? 176 : 168;
    const waves = [
      { a: 0.40, f: 0.085 + rand() * 0.03, ph: rand() * 6.28 },
      { a: 0.26, f: 0.19 + rand() * 0.05, ph: rand() * 6.28 },
      { a: 0.16, f: 0.37 + rand() * 0.12, ph: rand() * 6.28 }
    ];
    const speed = [];
    for (let i = 0; i < n; i++) {
      let v = 0.5;
      waves.forEach(w => { v += w.a * Math.sin(i * w.f + w.ph); });
      v = clamp(v, 0.12, 1);
      speed.push(clamp(ceiling * v * 0.94 + 26, 22, ceiling));
    }
    // smooth, then rough it up so the trace never sits on a flat plateau
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 1; i < n - 1; i++) speed[i] = (speed[i - 1] + speed[i] * 2 + speed[i + 1]) / 4;
    }
    for (let i = 0; i < n; i++) {
      const jitter = (rand() - 0.5) * 6;
      const lift = Math.sin(i * 0.9 + seed % 7) * 1.6;
      speed[i] = clamp(speed[i] + jitter + lift, 18, ceiling);
    }
    const throttle = [];
    const brake = [];
    const rpm = [];
    for (let i = 0; i < n; i++) {
      const next = speed[Math.min(i + 1, n - 1)];
      const accel = next - speed[Math.max(i - 1, 0)];
      throttle.push(clamp(32 + accel * 15 + Math.sin(i * 0.31) * 6, 0, 100));
      brake.push(clamp(-accel * 17, 0, 100));
      rpm.push(clamp(0.34 + (speed[i] / ceiling) * 0.6 + Math.sin(i * 0.21) * 0.05, 0, 1));
    }
    return { speed, throttle, brake, rpm, ceiling };
  };

  /* ---------------------------------------------------------- elements --- */
  const listEl = document.querySelector('[data-lap-list]');
  const emptyEl = document.querySelector('[data-lap-empty]');
  const countEl = document.querySelector('[data-lap-count]');
  const chipBtns = Array.from(document.querySelectorAll('[data-stage-filter] .chip-btn'));
  const chanBtns = Array.from(document.querySelectorAll('[data-channel]'));
  const driverSel = document.querySelector('[data-driver]');
  const svg = document.querySelector('[data-trace-svg]');
  const lineEl = document.querySelector('[data-line]');
  const areaEl = document.querySelector('[data-area]');
  const refEl = document.querySelector('[data-ref-line]');
  const gridEl = document.querySelector('[data-grid]');
  const pedalsEl = document.querySelector('[data-pedals]');
  const kickerEl = document.querySelector('[data-trace-kicker]');
  const titleEl = document.querySelector('[data-trace-title]');
  const timeEl = document.querySelector('[data-trace-time]');
  const deltaEl = document.querySelector('[data-trace-delta]');
  const sectorsEl = document.querySelector('[data-sectors]');
  const metaEl = document.querySelector('[data-trace-meta]');
  const legendEls = {
    speed: document.querySelector('.lg--speed'),
    throttle: document.querySelector('.lg--throttle'),
    brake: document.querySelector('.lg--brake'),
    rpm: document.querySelector('.lg--rpm')
  };

  /* ------------------------------------------------------------- chart --- */
  const W = 720;
  const H = 300;
  const PAD_L = 34;
  const PAD_R = 8;
  const TOP = 18;
  const SPEED_BOTTOM = 212;
  const PEDAL_TOP = 232;
  const PEDAL_BOTTOM = 288;

  const xAt = (i, n) => PAD_L + (i / (n - 1)) * (W - PAD_L - PAD_R);

  const pathFor = (values, max, top, bottom) => {
    const n = values.length;
    return values.map((v, i) => {
      const y = bottom - (v / max) * (bottom - top);
      return `${i === 0 ? 'M' : 'L'}${xAt(i, n).toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
  };

  const drawGrid = (ceiling) => {
    if (!gridEl) return;
    const marks = [0, 0.25, 0.5, 0.75, 1];
    let out = '';
    marks.forEach((m) => {
      const y = SPEED_BOTTOM - m * (SPEED_BOTTOM - TOP);
      const v = Math.round((ceiling * m) / 10) * 10;
      out += `<line x1="${PAD_L}" y1="${y.toFixed(1)}" x2="${W - PAD_R}" y2="${y.toFixed(1)}"/>`;
      out += `<text x="${PAD_L - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end">${v}</text>`;
    });
    for (let i = 0; i <= 8; i++) {
      const x = PAD_L + (i / 8) * (W - PAD_L - PAD_R);
      out += `<line x1="${x.toFixed(1)}" y1="${TOP}" x2="${x.toFixed(1)}" y2="${SPEED_BOTTOM}"/>`;
    }
    out += `<line x1="${PAD_L}" y1="${PEDAL_TOP - 6}" x2="${W - PAD_R}" y2="${PEDAL_TOP - 6}" stroke="rgba(226,232,240,.16)"/>`;
    gridEl.innerHTML = out;
  };

  const drawPedals = (trace) => {
    if (!pedalsEl) return;
    const n = trace.speed.length;
    const step = (W - PAD_L - PAD_R) / (n - 1);
    const h = PEDAL_BOTTOM - PEDAL_TOP;
    let out = '';
    if (state.channels.throttle) {
      trace.throttle.forEach((v, i) => {
        const bh = (v / 100) * h;
        out += `<rect class="thr" x="${(xAt(i, n) - step * 0.38).toFixed(1)}" y="${(PEDAL_BOTTOM - bh).toFixed(1)}" width="${(step * 0.62).toFixed(1)}" height="${bh.toFixed(1)}"/>`;
      });
    }
    if (state.channels.brake) {
      trace.brake.forEach((v, i) => {
        const bh = (v / 100) * h;
        if (bh < 0.8) return;
        out += `<rect class="brk" x="${(xAt(i, n) - step * 0.38).toFixed(1)}" y="${(PEDAL_BOTTOM - bh).toFixed(1)}" width="${(step * 0.62).toFixed(1)}" height="${bh.toFixed(1)}"/>`;
      });
    }
    pedalsEl.innerHTML = out;
  };

  const drawTrace = (lap) => {
    if (!lap || !svg) return;
    const trace = buildTrace(lap);
    const ref = LAPS
      .filter(l => l.stage === lap.stage && l.code === lap.code && l.no !== lap.no)
      .sort((a, b) => a.delta - b.delta)[0];

    const line = pathFor(trace.speed, trace.ceiling, TOP, SPEED_BOTTOM);
    if (lineEl) lineEl.setAttribute('d', line);
    if (areaEl) areaEl.setAttribute('d', `${line} L${xAt(trace.speed.length - 1, trace.speed.length).toFixed(1)} ${SPEED_BOTTOM} L${PAD_L} ${SPEED_BOTTOM} Z`);

    if (refEl) {
      if (ref) {
        const refTrace = buildTrace(ref);
        refEl.setAttribute('d', pathFor(refTrace.speed, refTrace.ceiling, TOP, SPEED_BOTTOM));
        refEl.style.display = '';
      } else {
        refEl.style.display = 'none';
      }
    }

    drawGrid(trace.ceiling);
    drawPedals(trace);
    applyChannels();
  };

  const applyChannels = () => {
    if (lineEl) lineEl.style.opacity = state.channels.speed ? '1' : '0';
    if (areaEl) areaEl.style.opacity = state.channels.speed ? '1' : '0';
    if (refEl && refEl.getAttribute('d')) refEl.style.opacity = state.channels.speed ? '1' : '0';
    if (pedalsEl) drawPedals(buildTrace(currentLap()));
    Object.entries(legendEls).forEach(([key, el]) => {
      if (el) el.classList.toggle('is-off', !state.channels[key]);
    });
  };

  const currentLap = () => LAPS.find(l => l.no === state.selected);

  /* ---------------------------------------------------------- details --- */
  const renderDetails = (lap) => {
    if (!lap) return;
    if (kickerEl) kickerEl.textContent = `${lap.code} · ${lap.name}`;
    if (titleEl) titleEl.textContent = `Car ${lap.car} · ${lap.driver}`;
    if (timeEl) timeEl.textContent = fmt(lap.secs);
    if (deltaEl) deltaEl.textContent = lap.delta === 0 ? 'Reference run' : `+${lap.delta.toFixed(1)} s to reference`;

    const best = Math.min(...lap.sectors);
    if (sectorsEl) {
      sectorsEl.innerHTML = lap.sectors.map((s, i) => {
        const cls = s === best ? 'fast' : s > best + 3 ? 'slow' : '';
        return `<div class="sector ${cls}"><span>Sector ${i + 1}</span><b>${s.toFixed(1)}</b></div>`;
      }).join('');
    }

    if (metaEl) {
      metaEl.innerHTML = `
        <span>Surface <b>${lap.stage}</b></span>
        <span>Average <b>${Math.round((lap.stage === 'Snow' ? 74 : lap.stage === 'Tarmac' ? 118 : 108))} km/h</b></span>
        <span>Channels logged <b>14 at 50 Hz</b></span>
        <span>Logged by <b>${lap.driver === 'L. Favre' ? 'co-driver' : 'engineer'}</b></span>`;
    }
  };

  /* ------------------------------------------------------------ render -- */
  const filtered = () => LAPS.filter(l =>
    (state.stage === 'all' || l.stage === state.stage) &&
    (state.driver === 'all' || l.driver === state.driver)
  );

  const renderList = () => {
    if (!listEl) return;
    const rows = filtered();

    if (!rows.length) {
      listEl.innerHTML = '';
      if (emptyEl) emptyEl.hidden = false;
    } else {
      if (emptyEl) emptyEl.hidden = true;
      listEl.innerHTML = rows.map((lap) => `
        <button type="button" class="lap-row ${lap.no === state.selected ? 'is-active' : ''}"
                data-lap="${lap.no}" aria-pressed="${lap.no === state.selected}">
          <span class="lr-no">${lap.no}</span>
          <span class="lr-stage"><b>${lap.code} · ${lap.name}</b><span>${lap.stage}</span></span>
          <span class="lr-driver">${lap.driver.replace('. ', '.&nbsp;')}</span>
          <span class="lr-time">${fmt(lap.secs)}<em>${lap.delta === 0 ? 'ref' : '+' + lap.delta.toFixed(1)}</em></span>
        </button>`).join('');
    }

    if (countEl) {
      const parts = ['Gravel', 'Tarmac', 'Snow']
        .map(s => `${rows.filter(l => l.stage === s).length} ${s.toLowerCase()}`)
        .join(' · ');
      countEl.textContent = `${rows.length} of ${LAPS.length} laps${rows.length ? ' · ' + parts : ''}`;
    }

    // if the active lap fell out of the filter, select the first visible one
    if (rows.length && !rows.some(l => l.no === state.selected)) {
      state.selected = rows[0].no;
      renderList();
      renderDetails(rows[0]);
      drawTrace(rows[0]);
    }
  };

  if (listEl) {
    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lap]');
      if (!btn) return;
      state.selected = btn.getAttribute('data-lap');
      renderList();
      const lap = currentLap();
      renderDetails(lap);
      drawTrace(lap);
    });
  }

  chipBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.stage = btn.getAttribute('data-stage');
      chipBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      renderList();
    });
  });

  if (driverSel) {
    driverSel.addEventListener('change', () => {
      state.driver = driverSel.value;
      renderList();
    });
  }

  chanBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-channel');
      state.channels[key] = !state.channels[key];
      btn.classList.toggle('is-on', state.channels[key]);
      btn.setAttribute('aria-pressed', String(state.channels[key]));
      applyChannels();
    });
  });

  // counts on the chips
  const counts = { all: LAPS.length, Gravel: 0, Tarmac: 0, Snow: 0 };
  LAPS.forEach(l => { counts[l.stage] = (counts[l.stage] || 0) + 1; });
  chipBtns.forEach((btn) => {
    const badge = btn.querySelector('[data-count]');
    if (badge) badge.textContent = counts[btn.getAttribute('data-stage')] ?? '';
  });

  // first paint
  if (listEl) {
    renderList();
    const lap = currentLap() || LAPS[2];
    renderDetails(lap);
    drawTrace(lap);
  }
})();
