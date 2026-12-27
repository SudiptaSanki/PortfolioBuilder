/* Oakhaven & Co. — cockpit lab: dials, air data, light presets, bench log. */

const bench = document.querySelector('[data-bench]');

if (bench) {
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const state = { alt: 0, hdg: 36, light: 'dawn', power: 'cruise' };

  const out = (key) => Array.from(document.querySelectorAll(`[data-readout="${key}"]`));
  const setOut = (key, text) => out(key).forEach((el) => { el.textContent = text; });

  const POWER = {
    climb: { ias: 132, label: 'Climb · 1,300 rpm', pitch: 58 },
    cruise: { ias: 118, label: 'Cruise · 1,850 rpm', pitch: 48 },
    descent: { ias: 146, label: 'Descent · 1,050 rpm', pitch: 41 },
    loiter: { ias: 96, label: 'Loiter · 900 rpm', pitch: 36 }
  };

  const DEV = { dawn: -3, noon: 4, dusk: 1, night: -6 };
  const LIGHT_LABEL = {
    dawn: 'Dawn gold · 06:40',
    noon: 'High noon · 13:10',
    dusk: 'Dusk vermilion · 20:05',
    night: 'Night strait · 02:30'
  };

  /* ---------------------------------------------------------- tick marks */
  const dial = document.querySelector('[data-alt-dial]');
  if (dial) {
    const NS = 'http://www.w3.org/2000/svg';
    const ticks = dial.querySelector('[data-ticks]');
    const minor = dial.querySelector('[data-minor]');
    const numerals = dial.querySelector('[data-numeral]');
    for (let i = 0; i < 36; i++) {
      const major = i % 3 === 0;
      const angle = (i * 10 * Math.PI) / 180;
      const r1 = major ? 78 : 84;
      const r2 = 89;
      const line = document.createElementNS(NS, 'line');
      line.setAttribute('x1', 120 + Math.sin(angle) * r1);
      line.setAttribute('y1', 120 - Math.cos(angle) * r1);
      line.setAttribute('x2', 120 + Math.sin(angle) * r2);
      line.setAttribute('y2', 120 - Math.cos(angle) * r2);
      (major ? ticks : minor).appendChild(line);
    }
    for (let v = 0; v <= 12000; v += 2000) {
      const angle = ((v / 14000) * 360 * Math.PI) / 180;
      const label = document.createElementNS(NS, 'text');
      label.setAttribute('x', 120 + Math.sin(angle) * 64);
      label.setAttribute('y', 125 - Math.cos(angle) * 64);
      label.textContent = String(v / 1000);
      numerals.appendChild(label);
    }
  }

  const rose = document.querySelector('[data-rose]');
  if (rose) {
    const NS = 'http://www.w3.org/2000/svg';
    const marks = rose.querySelector('[data-rose-marks]');
    for (let i = 0; i < 72; i++) {
      const major = i % 9 === 0;
      const angle = (i * 5 * Math.PI) / 180;
      const r1 = major ? 78 : 88;
      const line = document.createElementNS(NS, 'line');
      line.setAttribute('x1', 120 + Math.sin(angle) * r1);
      line.setAttribute('y1', 120 - Math.cos(angle) * r1);
      line.setAttribute('x2', 120 + Math.sin(angle) * 92);
      line.setAttribute('y2', 120 - Math.cos(angle) * 92);
      marks.appendChild(line);
    }
  }

  /* ------------------------------------------------------------- render */
  const needle = document.querySelector('[data-alt-needle]');
  const hand = document.querySelector('[data-alt-hand]');
  const altText = document.querySelector('[data-alt-text]');
  const hdgText = document.querySelector('[data-hdg-text]');
  const altSlider = document.querySelector('[data-alt-slider]');
  const lightLabel = document.querySelector('[data-light-label]');
  const powerLabel = document.querySelector('[data-power-label]');

  const render = () => {
    const p = POWER[state.power];
    const ias = Math.max(60, p.ias - state.alt * 0.0018);
    const tas = ias * (1 + (state.alt / 1000) * 0.02);
    const isa = 15 - (state.alt / 1000) * 1.98;
    const oat = isa + DEV[state.light];
    const da = 214 + state.alt + 118 * DEV[state.light];
    const hzn = 7 + (state.alt / 14000) * 9;

    if (needle) needle.setAttribute('transform', `rotate(${(state.alt / 14000) * 360} 120 120)`);
    if (hand) hand.setAttribute('transform', `rotate(${((state.alt % 1000) / 1000) * 360} 120 120)`);
    if (altText) altText.textContent = String(Math.round(state.alt)).padStart(5, '0');    if (hdgText) hdgText.textContent = String(state.hdg).padStart(3, '0');
    if (rose) rose.setAttribute('transform', `rotate(${-state.hdg} 120 120)`);

    setOut('alt', String(Math.round(state.alt)));
    setOut('hdg', String(state.hdg).padStart(3, '0'));
    setOut('ias', String(Math.round(ias)));
    setOut('tas', String(Math.round(tas)));
    setOut('oat', (oat >= 0 ? '+' : '−') + Math.abs(oat).toFixed(0));
    setOut('da', (da < 0 ? '−' : '') + Math.abs(Math.round(da)).toLocaleString('en-GB'));
    setOut('hzn', String(Math.round(hzn)));

    if (altSlider && Number(altSlider.value) !== state.alt) altSlider.value = String(state.alt);
    if (lightLabel) lightLabel.textContent = LIGHT_LABEL[state.light];
    if (powerLabel) powerLabel.textContent = p.label;

    if (window.OakhavenSite && window.OakhavenSite.sound.stats().running) {
      window.OakhavenSite.sound.setPitch(p.pitch);
    }
  };

  const apply = (patch, opts = {}) => {
    Object.assign(state, patch);
    bench.dataset.light = state.light;
    document.querySelectorAll('[data-preset]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.preset === state.light));
    });
    document.querySelectorAll('[data-power]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.power === state.power));
    });
    render();
    if (opts.announce) {
      const live = document.querySelector('[data-live]');
      if (live) live.textContent = `Altitude ${Math.round(state.alt)} feet, heading ${state.hdg}`;
    }
  };

  if (altSlider) {
    altSlider.addEventListener('input', () => apply({ alt: clamp(Number(altSlider.value), 0, 14000) }));
  }

  document.querySelectorAll('[data-hdg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.hdg;
      const next = v === 'reset' ? 0 : (state.hdg + Number(v) + 360) % 360;
      apply({ hdg: next });
    });
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => apply({ light: btn.dataset.preset }));
  });

  document.querySelectorAll('[data-power]').forEach((btn) => {
    btn.addEventListener('click', () => apply({ power: btn.dataset.power }));
  });

  document.querySelector('[data-reset]')?.addEventListener('click', () => {
    apply({ alt: 0, hdg: 36, light: 'dawn', power: 'cruise' });
  });

  /* ------------------------------------------------------------- the log */
  const rows = document.querySelector('[data-log-rows]');
  const empty = document.querySelector('[data-log-empty]');
  const clearBtn = document.querySelector('[data-clear-log]');
  let count = 0;

  const stamp = () => {
    const d = new Date();
    return d.toLocaleTimeString('en-GB', { timeZone: 'UTC', hour: '2-digit', minute: '2-digit' });
  };

  const syncLogChrome = () => {
    if (empty) empty.hidden = count > 0;
    if (clearBtn) clearBtn.hidden = count === 0;
  };

  document.querySelector('[data-log]')?.addEventListener('click', () => {
    if (!rows) return;
    count += 1;
    const p = POWER[state.power];
    const isa = 15 - (state.alt / 1000) * 1.98;
    const oat = isa + DEV[state.light];
    const li = document.createElement('li');
    li.innerHTML = `<span>${String(count).padStart(2, '0')}</span>
      <span>${stamp()} GMT</span>
      <span><em>${Math.round(state.alt).toLocaleString('en-GB')}</em> ft</span>
      <span>${String(state.hdg).padStart(3, '0')}°</span>
      <span>${(oat >= 0 ? '+' : '−') + Math.abs(oat).toFixed(0)} °C</span>
      <span>${LIGHT_LABEL[state.light].split(' · ')[0]}</span>
      <span>${p.label.split(' · ')[0]}</span>`;
    rows.prepend(li);
    while (rows.children.length > 8) rows.lastElementChild.remove();
    syncLogChrome();
  });

  clearBtn?.addEventListener('click', () => {
    if (!rows) return;
    rows.innerHTML = '';
    count = 0;
    syncLogChrome();
  });

  apply({});
  syncLogChrome();

  window.OakhavenLab = {
    state,
    apply,
    residues: () => ({ rows: rows ? rows.children.length : 0, count })
  };
}
