/* Meridian Hydrofoil — wake lab: stress matrix, ASCII vortex reveal,
   the bow LiDAR pod, popover and tooltips, and the test-run carousel. */

(function () {
  const { $, $$, reduceMotion } = window.Meridian;

  /* ------------------------------------------------------------ tooltip -- */
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.hidden = true;
  document.body.appendChild(tip);
  let tipTimer = null;
  function showTip(target, text) {
    tip.textContent = text;
    tip.hidden = false;
    const r = target.getBoundingClientRect();
    const w = tip.offsetWidth;
    const left = Math.min(window.innerWidth - w - 10, Math.max(10, r.left + r.width / 2 - w / 2));
    tip.style.left = left + 'px';
    tip.style.top = Math.max(8, r.top - tip.offsetHeight - 8) + 'px';
    tip.classList.add('is-on');
  }
  function hideTip() { tip.classList.remove('is-on'); tipTimer = setTimeout(() => { tip.hidden = true; }, 180); }

  function bindTips(root) {
    $$('[data-tip]', root).forEach((el) => {
      const text = el.getAttribute('data-tip');
      el.addEventListener('pointerenter', () => { clearTimeout(tipTimer); showTip(el, text); });
      el.addEventListener('pointerleave', hideTip);
      el.addEventListener('focus', () => showTip(el, text));
      el.addEventListener('blur', hideTip);
    });
  }

  /* --------------------------------------------------------- stress map -- */
  const matrix = $('[data-matrix]');
  if (matrix) {
    const stations = ['Front foil tip', 'Front foil root', 'Front strut', 'Rudder stock', 'Rear foil', 'Rear strut', 'Pod A', 'Pod B', 'Bow frame', 'Transom'];
    const cases = [
      { name: 'Dock · 0 kt', base: 6 },
      { name: 'Hump · 14 kt', base: 24 },
      { name: 'Take-off · 16 kt', base: 30 },
      { name: 'Cruise · 28 kt', base: 22 },
      { name: 'Top speed · 42 kt', base: 38 },
      { name: 'Turn · 30 kt', base: 44 },
      { name: 'Beam sea · 2.4 m', base: 50 },
      { name: 'Broach · 24 kt', base: 58 },
    ];
    // hand-tuned hotspots, then a little seeded noise so it reads as measured
    const hot = [
      [1, 0, 22], [1, 2, 14], [2, 0, 18], [2, 4, 12],
      [3, 1, 10], [3, 5, 8], [4, 0, 30], [4, 2, 26], [4, 3, 12],
      [5, 0, 18], [5, 3, 26], [5, 4, 10],
      [6, 8, 24], [6, 1, 12], [6, 6, 10], [6, 7, 10],
      [7, 3, 30], [7, 0, 26], [7, 8, 16], [7, 5, 12],
    ];
    const stationWeight = [1.0, 0.78, 0.84, 0.9, 0.82, 0.7, 0.62, 0.62, 0.72, 0.55];
    let seed = 41;
    const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    const val = (c, s) => {
      let v = cases[c].base * stationWeight[s];
      hot.forEach(([hc, hs, add]) => { if (hc === c && hs === s) v += add; });
      v += (rnd() - 0.5) * 7;
      return Math.max(3, Math.min(98, Math.round(v)));
    };

    const cols = $('[data-mx-cols]');
    const rows = $('[data-mx-rows]');
    const cells = $('[data-mx-cells]');

    cols.innerHTML = ['FF tip', 'FF root', 'F strut', 'R stock', 'R foil', 'R strut', 'Pod A', 'Pod B', 'Bow', 'Transom']
      .map((s, i) => `<span class="mx-col" title="${stations[i]}">${s}</span>`).join('');
    rows.innerHTML = cases.map((c) => `<span class="mx-row">${c.name}</span>`).join('');

    function cellColor(v) {
      const stops = [
        [0, [20, 184, 166, 0.22]],
        [35, [45, 212, 191, 0.4]],
        [55, [148, 197, 194, 0.5]],
        [72, [244, 63, 94, 0.5]],
        [88, [244, 63, 94, 0.74]],
        [100, [190, 18, 60, 0.95]],
      ];
      let a = stops[0], b = stops[stops.length - 1];
      for (let i = 0; i < stops.length - 1; i++) {
        if (v >= stops[i][0] && v <= stops[i + 1][0]) { a = stops[i]; b = stops[i + 1]; break; }
      }
      const t = (v - a[0]) / Math.max(1, b[0] - a[0]);
      const c = a[1].map((n, i) => Math.round(n + (b[1][i] - n) * t));
      return `rgba(${c[0]},${c[1]},${c[2]},${c[3].toFixed(2)})`;
    }

    const cellsHTML = [];
    for (let c = 0; c < cases.length; c++) {
      for (let s = 0; s < stations.length; s++) {
        const v = val(c, s);
        cellsHTML.push(`<button class="mx-cell" type="button" data-c="${c}" data-s="${s}" data-v="${v}"
          style="--mx:${cellColor(v)}" aria-label="${cases[c].name}, ${stations[s]}: ${v} percent of design limit">
          <span>${v}</span></button>`);
      }
    }
    cells.innerHTML = cellsHTML.join('');

    const readTitle = $('[data-mx-title]');
    const readPct = $('[data-mx-pct]');
    const readNote = $('[data-mx-note]');
    const notes = {
      0: 'tip flap loaded, servo 4°',
      1: 'root bending, within margin',
      2: 'strut compression, 0.8 mm',
      3: 'helm load 2.4 Nm',
      4: 'elevator flutter margin 1.4×',
      5: 'cassette shear, 96 Nm bolts',
      6: 'pod rail, 4 bolts',
      7: 'pod rail, 4 bolts',
      8: 'frame hoop, spray load',
      9: 'transom panel, wake slap',
    };

    function select(cell) {
      $$('.mx-cell.is-on', cells).forEach((c) => c.classList.remove('is-on'));
      cell.classList.add('is-on');
      const c = Number(cell.dataset.c);
      const s = Number(cell.dataset.s);
      readTitle.textContent = `${cases[c].name} × ${stations[s]}`;
      readPct.textContent = cell.dataset.v;
      readNote.textContent = notes[s];
    }

    $$('.mx-cell', cells).forEach((cell) => {
      cell.addEventListener('click', () => select(cell));
      cell.addEventListener('focus', () => select(cell));
      cell.addEventListener('pointerenter', (e) => {
        showTip(cell, `${cases[+cell.dataset.c].name} · ${stations[+cell.dataset.s]} · ${cell.dataset.v}%`);
      });
      cell.addEventListener('pointerleave', hideTip);
    });
  }

  /* ---------------------------------------------------------- popover ---- */
  const popBtn = $('[data-popover-btn]');
  const pop = $('[data-popover]');
  if (popBtn && pop) {
    const setOpen = (on) => {
      pop.hidden = !on;
      pop.classList.toggle('is-open', on);
      popBtn.setAttribute('aria-expanded', String(on));
      if (on) pop.querySelector('.pop-x')?.focus();
    };
    popBtn.addEventListener('click', () => setOpen(pop.hidden));
    $$('[data-popover-close]', pop).forEach((b) => b.addEventListener('click', () => { setOpen(false); popBtn.focus(); }));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !pop.hidden) { setOpen(false); popBtn.focus(); }
    });
    document.addEventListener('pointerdown', (e) => {
      if (!pop.hidden && !pop.contains(e.target) && e.target !== popBtn) setOpen(false);
    });
  }

  /* ------------------------------------------------------- ASCII reveal -- */
  const ascii = $('[data-ascii]');
  if (ascii) {
    const COLS = 96, ROWS = 30;
    const RAMP = ' .·:-=+*#%@';
    const cores = [{ x: 0.34, y: 0.5, g: 1 }, { x: 0.66, y: 0.5, g: -1 }];
    const cellChars = [];
    const spans = [];
    let maxV = 0;
    const field = [];
    for (let r = 0; r < ROWS; r++) {
      field.push([]);
      for (let c = 0; c < COLS; c++) {
        const x = c / (COLS - 1);
        const y = 0.5 + ((r / (ROWS - 1)) - 0.5) * 0.74;
        let ux = 0, uy = 0;
        cores.forEach((k) => {
          const dx = x - k.x, dy = y - k.y;
          const rr = dx * dx + dy * dy + 0.004;
          ux += (k.g * -dy) / rr;
          uy += (k.g * dx) / rr;
        });
        // gentle outward drift so the pair sits in a wake, not a vacuum
        ux += (x - 0.5) * 0.12;
        const v = Math.sqrt(ux * ux + uy * uy);
        field[r].push(v);
        if (v > maxV) maxV = v;
      }
    }
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const v = field[r][c] / maxV;
        const ch = RAMP[Math.min(RAMP.length - 1, Math.floor(Math.pow(v, 0.55) * RAMP.length))];
        cellChars.push(ch === ' ' ? '\u00a0' : ch);
      }
    }
    ascii.innerHTML = (() => {
      const rows = [];
      for (let r = 0; r < ROWS; r++) {
        const start = r * COLS;
        rows.push(cellChars.slice(start, start + COLS).map((ch, i) => {
          const cls = ch === '@' || ch === '%' || ch === '#' ? ' class="hi"' : '';
          return `<span${cls}>${ch}</span>`;
        }).join(''));
      }
      return rows.join('\n');
    })();
    const all = $$('span', ascii);
    const status = $('[data-ascii-status]');
    const replay = $('[data-ascii-replay]');

    function reset() {
      all.forEach((s) => { s.style.opacity = '0.06'; });
      if (status) status.textContent = 'revealing 0%';
    }
    function run() {
      reset();
      if (reduceMotion.matches) {
        all.forEach((s) => { s.style.opacity = '1'; });
        if (status) status.textContent = '100% revealed';
        return;
      }
      const total = all.length;
      const start = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - start) / 1900);
        const upto = Math.floor(k * total);
        for (let i = 0; i < upto; i++) all[i].style.opacity = '1';
        if (status) status.textContent = `revealing ${Math.round(k * 100)}%`;
        if (k < 1) requestAnimationFrame(step);
        else if (status) status.textContent = '100% revealed · run 214';
      };
      requestAnimationFrame(step);
    }
    reset();
    if ('IntersectionObserver' in window) {
      let done = false;
      const io = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !done) { done = true; run(); io.disconnect(); }
      }, { threshold: 0.25 });
      io.observe(ascii);
      setTimeout(() => { if (!done) { done = true; run(); } }, 4000);
    } else run();
    replay?.addEventListener('click', run);
  }

  /* ------------------------------------------------------ eyes & LiDAR -- */
  const lidar = $('[data-lidar]');
  if (lidar) {
    const eyes = $('[data-eyes]');
    const irisEls = $$('.iris', eyes);
    const pupils = $$('.pupil', eyes);
    const stateEl = $('[data-lidar-state]');
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;

    function frame() {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      irisEls.forEach((el) => { el.style.transform = `translate(${cx.toFixed(2)}px, ${cy.toFixed(2)}px)`; });
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) raf = requestAnimationFrame(frame);
      else raf = 0;
    }

    if (!reduceMotion.matches) {
      window.addEventListener('pointermove', (e) => {
        const r = eyes.getBoundingClientRect();
        const mx = e.clientX - (r.left + r.width / 2);
        const my = e.clientY - (r.top + r.height / 2);
        const dist = Math.hypot(mx, my) || 1;
        const max = 7.5;
        const k = Math.min(1, dist / 160);
        tx = (mx / dist) * max * k;
        ty = (my / dist) * max * k * 0.8;
        if (!raf) raf = requestAnimationFrame(frame);
      }, { passive: true });

      // blink on a slow irregular beat
      const blink = () => {
        pupils.forEach(() => {});
        eyes.classList.add('is-blink');
        setTimeout(() => eyes.classList.remove('is-blink'), 140);
        setTimeout(blink, 3200 + Math.random() * 3800);
      };
      setTimeout(blink, 2400);
    }

    lidar.addEventListener('click', () => {
      lidar.classList.remove('is-scanning');
      void lidar.offsetWidth;
      lidar.classList.add('is-scanning');
      if (stateEl) stateEl.textContent = 'scan 142 · 0.4–38 m · clear';
      setTimeout(() => {
        lidar.classList.remove('is-scanning');
        if (stateEl) stateEl.textContent = 'tracking your pointer';
      }, 2200);
    });
  }

  /* ---------------------------------------------------------- carousel --- */
  const track = $('[data-car-track]');
  if (track) {
    const runs = [
      { day: '12 Dec', title: 'First lift', metrics: [['Sea state', '1'], ['Speed', '14.2 kt'], ['Lifts', '8'], ['Pack', '94%']],
        note: 'The first afternoon the hull came clear. Six passes, all inside 90 seconds of hump, no cavitation logged.', wake: [0.9, 0.5] },
      { day: '18 Dec', title: 'Full load take-off', metrics: [['Sea state', '2'], ['Speed', '22.6 kt'], ['On board', '12 + 2'], ['Pack', '71%']],
        note: 'Twelve passengers and their luggage. Lift-off moved to 16.1 kt and the front servo sat at 5.2° for the whole run.', wake: [0.75, 0.62] },
      { day: '21 Dec', title: 'Top speed run', metrics: [['Sea state', '1'], ['Speed', '42.1 kt'], ['Lift', '26.0 kN'], ['Pack', '38%']],
        note: 'Flat water, one person aboard, 42.1 kt on the GPS for eleven seconds. Cavitation margin held at 1.42.', wake: [1.1, 0.38] },
      { day: '4 Jan', title: 'Beam sea, 2.4 m', metrics: [['Sea state', '3'], ['Speed', '26.4 kt'], ['Heave', '0.09 g'], ['Margin', '1.18']],
        note: 'The foil-load matrix came from this run. The servo trimmed out twice; the boat gave up 3 kt and kept height.', wake: [0.66, 0.74] },
      { day: '9 Jan', title: 'Night crossing', metrics: [['Sea state', '2'], ['Speed', '30.0 kt'], ['LiDAR', '90 m'], ['Pack', '52%']],
        note: 'Ran the Sotra line after dark with AM-3 live. It picked up a floating mooring line at 41 m and the boat stepped around it.', wake: [0.82, 0.55] },
    ];

    function wakeSketch([amp, spread]) {
      const pts = [];
      for (let i = 0; i < 26; i++) {
        const t = i / 25;
        const x1 = 44 + Math.sin(t * Math.PI * 2.2) * spread * 26 * t;
        const y1 = 22 + t * 118;
        const x2 = 176 - Math.sin(t * Math.PI * 2.0) * spread * 22 * t;
        const y2 = 24 + t * 112;
        pts.push(`<circle cx="${x1.toFixed(1)}" cy="${(y1 + Math.cos(t * 9) * amp * 1.6).toFixed(1)}" r="${(2.4 - t * 1.2).toFixed(2)}"/>`);
        pts.push(`<circle cx="${x2.toFixed(1)}" cy="${(y2 + Math.sin(t * 8) * amp * 1.4).toFixed(1)}" r="${(2.1 - t).toFixed(2)}"/>`);
      }
      return `<svg viewBox="0 0 220 170" class="car-sketch" aria-hidden="true">
        <path d="M6 18h208" stroke="#6F889C" stroke-width=".7" stroke-dasharray="4 5" opacity=".5"/>
        <path d="M110 20v140" stroke="#6F889C" stroke-width=".5" stroke-dasharray="2 5" opacity=".35"/>
        <g fill="#0F766E" opacity=".85">${pts.join('')}</g>
        <path d="M96 26h28l-6 10H102z" fill="none" stroke="#061121" stroke-width="1.2"/>
      </svg>`;
    }

    track.innerHTML = runs.map((r, i) => `
      <article class="car-slide" role="tabpanel" aria-roledescription="slide" aria-label="${i + 1} of ${runs.length}: ${r.title}" ${i ? 'aria-hidden="true"' : ''}>
        <div class="car-art">${wakeSketch(r.wake)}</div>
        <div class="car-body">
          <span class="car-day">${r.day} · run ${212 + i}</span>
          <h3 class="h3">${r.title}</h3>
          <dl class="car-metrics">
            ${r.metrics.map(([k, v]) => `<div><dt data-tip="${k === 'Margin' ? 'Cavitation margin at the front foil tip.' : k === 'Heave' ? 'RMS vertical acceleration at the cabin floor.' : k === 'Lifts' ? 'Hull-clear transitions logged in the run.' : k}">${k}</dt><dd>${v}</dd></div>`).join('')}
          </dl>
          <p class="small">${r.note}</p>
        </div>
      </article>`).join('');

    const dots = $('[data-car-dots]');
    dots.innerHTML = runs.map((r, i) => `<button type="button" class="car-dot${i ? '' : ' is-on'}" role="tab" aria-selected="${i === 0}" aria-label="Run ${i + 1}: ${r.title}"></button>`).join('');
    const slides = $$('.car-slide', track);
    const dotEls = $$('.car-dot', dots);
    const count = $('[data-car-count]');
    let idx = 0;

    function go(n) {
      idx = (n + runs.length) % runs.length;
      track.style.transform = `translateX(${-idx * 100}%)`;
      slides.forEach((s, i) => s.setAttribute('aria-hidden', String(i !== idx)));
      dotEls.forEach((d, i) => { d.classList.toggle('is-on', i === idx); d.setAttribute('aria-selected', String(i === idx)); });
      if (count) count.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(runs.length).padStart(2, '0')}`;
    }

    $('[data-car-prev]')?.addEventListener('click', () => go(idx - 1));
    $('[data-car-next]')?.addEventListener('click', () => go(idx + 1));
    dotEls.forEach((d, i) => d.addEventListener('click', () => go(i)));
    const carousel = $('[data-carousel]');
    carousel?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
    });
    let sx = null;
    carousel?.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    carousel?.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 44) go(idx + (dx < 0 ? 1 : -1));
      sx = null;
    });
    bindTips(track);
    go(0);
  }
})();
