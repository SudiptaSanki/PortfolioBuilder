/* VELA CONSERVATORY — conservatory: canopy hotspots, climate readout, roast curve scrubber */
(() => {
  'use strict';
  const { $, $$, reduce } = window.VELA;

  /* --------------------------------------------------- canopy hotspots */
  const canopy = $('[data-canopy]');
  if (canopy) {
    const block = canopy.closest('.canopy-block') || canopy.parentElement;
    const spots = $$('[data-spot]', canopy);
    const card = $('[data-spot-card]', block);
    const nameEl = $('[data-spot-name]', block);
    const latinEl = $('[data-spot-latin]', block);
    const noteEl = $('[data-spot-note]', block);
    const zoneEl = $('[data-spot-zone]', block);

    const closeAll = () => {
      spots.forEach((s) => s.setAttribute('aria-expanded', 'false'));
      card.classList.remove('is-on');
    };

    spots.forEach((spot) => {
      spot.addEventListener('click', () => {
        const open = spot.getAttribute('aria-expanded') === 'true';
        if (open) { closeAll(); return; }
        spots.forEach((s) => s.setAttribute('aria-expanded', 'false'));
        spot.setAttribute('aria-expanded', 'true');
        nameEl.textContent = spot.dataset.name;
        latinEl.textContent = spot.dataset.latin;
        noteEl.textContent = spot.dataset.note;
        zoneEl.textContent = spot.dataset.zone;
        card.classList.add('is-on');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && card.classList.contains('is-on')) {
        closeAll();
        const active = spots.find((s) => s === document.activeElement) || spots[0];
        if (active) active.focus();
      }
    });
  }

  /* --------------------------------------------------- climate readout */
  const climate = $$('[data-climate]');
  if (climate.length && !reduce.matches) {
    const base = { temp: 21.4, rh: 78, co2: 612, lux: 1180 };
    const drift = (v, spread, min, max, dp) => {
      const next = v + (Math.random() - 0.5) * spread;
      const clamped = Math.max(min, Math.min(max, next));
      return Number(clamped.toFixed(dp));
    };
    let state = { ...base };

    window.setInterval(() => {
      state = {
        temp: drift(state.temp, 0.5, 19.2, 23.8, 1),
        rh: drift(state.rh, 1.6, 71, 84, 0),
        co2: drift(state.co2, 14, 540, 720, 0),
        lux: drift(state.lux, 70, 820, 1600, 0),
      };
      climate.forEach((el) => {
        const key = el.dataset.climate;
        if (!(key in state)) return;
        const unit = el.querySelector('small');
        const suffix = unit ? unit.outerHTML : '';
        el.innerHTML = `${state[key]}${suffix}`;
      });
    }, 4200);
  }

  /* --------------------------------------------------- roast curve */
  const svg = $('[data-roast-curve]');
  if (svg) {
    const W = 660, H = 250;
    const pad = { l: 34, r: 12, t: 16, b: 26 };
    const tMax = 12;      // minutes
    const yMin = 80, yMax = 220;
    const pts = [
      [0, 186], [0.6, 128], [1.2, 101], [2, 96], [3.5, 118], [5, 143],
      [6.5, 164], [8, 182], [9.4, 196], [10.4, 203], [11.2, 206], [12, 209],
    ];

    const x = (t) => pad.l + (t / tMax) * (W - pad.l - pad.r);
    const y = (v) => pad.t + ((yMax - v) / (yMax - yMin)) * (H - pad.t - pad.b);

    // smooth path
    let d = `M${x(pts[0][0]).toFixed(1)},${y(pts[0][1]).toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i === 0 ? 0 : i - 1];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] || p2;
      const c1x = x(p1[0] + (p2[0] - p0[0]) / 6);
      const c1y = y(p1[1] + (p2[1] - p0[1]) / 6);
      const c2x = x(p2[0] - (p3[0] - p1[0]) / 6);
      const c2y = y(p2[1] - (p3[1] - p1[1]) / 6);
      d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${x(p2[0]).toFixed(1)},${y(p2[1]).toFixed(1)}`;
    }

    const curve = $('[data-curve-path]', svg);
    const glow = $('[data-curve-glow]', svg);
    const area = $('[data-curve-area]', svg);
    if (curve) curve.setAttribute('d', d);
    if (glow) glow.setAttribute('d', d);
    if (area) area.setAttribute('d', `${d} L${x(tMax).toFixed(1)},${y(yMin).toFixed(1)} L${x(0).toFixed(1)},${y(yMin).toFixed(1)} Z`);

    // grid labels
    const gridG = $('[data-grid]', svg);
    if (gridG) {
      let markup = '';
      [90, 120, 150, 180, 210].forEach((v) => {
        markup += `<line class="roast__grid" x1="${pad.l}" y1="${y(v).toFixed(1)}" x2="${W - pad.r}" y2="${y(v).toFixed(1)}"/>`;
        markup += `<text class="roast__axis" x="0" y="${(y(v) + 3).toFixed(1)}">${v}</text>`;
      });
      [0, 3, 6, 9, 12].forEach((t) => {
        markup += `<text class="roast__axis" x="${x(t).toFixed(1)}" y="${H - 6}" text-anchor="middle">${t}m</text>`;
      });
      gridG.innerHTML = markup;
    }

    const marker = $('[data-marker]', svg);
    const slider = $('[data-slider]');
    const timeEl = $('[data-time]');
    const tempEl = $('[data-temp]');
    const rorEl = $('[data-ror]');
    const phaseEl = $('[data-phase]');

    const tempAt = (t) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const [t0, v0] = pts[i];
        const [t1, v1] = pts[i + 1];
        if (t >= t0 && t <= t1) {
          const k = (t - t0) / (t1 - t0 || 1);
          return v0 + (v1 - v0) * k;
        }
      }
      return pts[pts.length - 1][1];
    };

    const phaseAt = (t) => {
      if (t < 1.4) return 'Charge';
      if (t < 4) return 'Drying';
      if (t < 9.2) return 'Maillard';
      if (t < 11.2) return 'Development';
      return 'Drop';
    };

    const update = () => {
      const t = Number(slider.value);
      const temp = tempAt(t);
      if (marker) {
        marker.setAttribute('cx', x(t).toFixed(1));
        marker.setAttribute('cy', y(temp).toFixed(1));
      }
      const mins = Math.floor(t);
      const secs = Math.round((t - mins) * 60);
      const mm = String(mins).padStart(2, '0');
      const ss = String(secs === 60 ? 0 : secs).padStart(2, '0');
      if (timeEl) timeEl.innerHTML = `${mm}:${ss}<small> elapsed</small>`;
      if (tempEl) tempEl.textContent = `${temp.toFixed(0)} °C`;
      if (rorEl) {
        const ror = Math.max(0, (tempAt(Math.min(tMax, t + 0.35)) - temp) / 0.35);
        rorEl.textContent = `${ror.toFixed(1)} °C/min`;
      }
      if (phaseEl) phaseEl.textContent = phaseAt(t);
    };

    if (slider) {
      slider.min = '0';
      slider.max = String(tMax);
      slider.step = '0.05';
      slider.value = '9.4';
      slider.addEventListener('input', update);
    }
    update();
  }
})();
