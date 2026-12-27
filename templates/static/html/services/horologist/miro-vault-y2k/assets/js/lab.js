/* ==============================================================
   Miro & Vault — lab.js
   Escapement simulation: balance amplitude, pallet fork, escape
   wheel; beat-rate and wind controls; lighting presets; LCD.
   Everything is a deterministic model — no randomness.
   ============================================================== */
(() => {
  'use strict';
  const MV = window.MV || {};
  const $ = MV.$ || ((s, r = document) => r.querySelector(s));
  const $$ = MV.$$ || ((s, r = document) => Array.from(r.querySelectorAll(s)));
  const reduced = MV.reduced ? MV.reduced() : false;

  const state = {
    vph: 28800,
    amp: 270,
    wind: 88,        // percent
    running: !reduced,
    light: 'bench',
    reserveH: 42,    // full-wind hours
    t: 0             // seconds of sim time
  };

  const bench = $('#bench');
  const balance = $('#balance');
  const fork = $('#fork');
  const ewheel = $('#ewheel');
  const ewheelTeeth = $('#ewheelTeeth');
  const hairspring = $('#hairspring');
  const roRate = $('#roRate');
  const roAmp = $('#roAmp');
  const roRes = $('#roRes');
  const roBeat = $('#roBeat');
  const benchNote = $('#benchNote');
  const lightName = $('#lightName');
  const labLcd = $('#labLcd');

  /* teeth around the escape wheel */
  if (ewheelTeeth) {
    const n = 20;
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const x1 = 200 + Math.cos(a) * 58, y1 = 118 + Math.sin(a) * 58;
      const x2 = 200 + Math.cos(a + 0.06) * 66, y2 = 118 + Math.sin(a + 0.06) * 66;
      d += `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }
    ewheelTeeth.innerHTML = `<path d="${d}" fill="none"/>`;
  }

  /* hairspring spiral */
  if (hairspring) {
    let d = 'M200 318';
    for (let i = 1; i <= 64; i++) {
      const a = i * 0.42;
      const r = 12 + i * 0.78;
      d += `L${(200 + Math.cos(a) * r).toFixed(1)} ${(318 + Math.sin(a) * r * 0.98).toFixed(1)}`;
    }
    hairspring.setAttribute('d', d);
  }

  /* ------------------------------------------------ physics-ish model */
  const LIGHT_NAMES = { bench: 'Bench lamp', vault: 'Vault dark', uv: 'Lume check', day: 'Daylight' };

  // Nominal rate error grows as amplitude leaves the sweet band; the last
  // third of the reserve adds drift. All smooth, all explainable.
  function model() {
    const ampOff = state.amp >= 270 && state.amp <= 295
      ? 0
      : state.amp < 270 ? (270 - state.amp) * -0.052 : (state.amp - 295) * 0.045;
    const windFactor = state.wind > 33 ? 1 : 1 + (33 - state.wind) * 0.028; // low wind = slower
    const base = { 18000: 1.8, 21600: 1.2, 28800: 0.4, 36000: 0.9 }[state.vph];
    const rate = base * windFactor + ampOff * windFactor;
    const reserve = (state.wind / 100) * state.reserveH * (28800 / state.vph) ** 0.42;
    const beatErr = Math.abs(state.amp - 262) * 0.004 + (state.vph >= 36000 ? 0.18 : 0.1);
    return { rate, reserve, beatErr };
  }

  function paintReadouts() {
    const m = model();
    roRate.textContent = (m.rate >= 0 ? '+' : '') + m.rate.toFixed(1);
    roRate.classList.toggle('is-warn', Math.abs(m.rate) > 6);
    roAmp.textContent = state.amp.toFixed(0);
    roRes.textContent = m.reserve.toFixed(1);
    roRes.classList.toggle('is-warn', m.reserve < 6);
    roBeat.textContent = m.beatErr.toFixed(2);
    roBeat.classList.toggle('is-warn', m.beatErr > 1);
    const notes = [];
    if (state.wind < 33) notes.push('Barrel nearly spent — the rate is drifting long.');
    if (state.amp < 235) notes.push('Amplitude low: the impulse pin barely clears the fork.');
    if (state.amp > 300) notes.push('Amplitude high: the pin is knocking the fork horns.');
    if (state.vph === 36000) notes.push('At 36,000 the oil film thins faster; expect shorter service intervals.');
    if (!notes.length) notes.push(`Running at ${state.vph.toLocaleString('en')} vph. The readouts follow the model of a free-sprung balance — nothing here is randomised.`);
    benchNote.textContent = notes.join(' ');
  }

  /* ------------------------------------------------------ animation */
  let raf = 0;
  let lastT = 0;
  const period = () => 7200000 / state.vph; // ms per full balance swing (two beats)

  function frame(now) {
    raf = 0;
    if (state.running) {
      if (!lastT) lastT = now;
      const dt = Math.min(48, now - lastT);
      state.t += dt / period() * Math.PI; // phase in radians, half period per beat
      lastT = now;
    } else {
      lastT = 0;
    }

    const phase = state.t;
    const swing = (state.amp / 2) * Math.PI / 180;

    // balance rotation
    const rot = Math.sin(phase) * swing;
    balance.setAttribute('transform', `rotate(${(rot * 180 / Math.PI).toFixed(2)} 200 318)`);

    // fork flips at each zero crossing of the balance
    const forkFlip = Math.sign(Math.cos(phase)) >= 0 ? 1 : -1;
    const forkEase = Math.tanh(Math.cos(phase) * 3);
    fork.setAttribute('transform', `rotate(${(forkEase * 7).toFixed(2)} 200 262) translate(0 ${(forkFlip < 0 ? 0 : 0).toFixed(1)})`);
    fork.style.opacity = forkFlip > 0 ? '0.96' : '0.86';

    // escape wheel steps: one notch per beat
    const beats = state.t / Math.PI;
    const step = Math.floor(beats) * (360 / 40);
    ewheel.setAttribute('transform', `rotate(${step.toFixed(1)} 200 118)`);

    // lume check: the balance rim glows under UV (stroke color via CSS class)
    if (!raf) raf = requestAnimationFrame(frame);
  }

  function startAnim() {
    if (!raf && !reduced) raf = requestAnimationFrame(frame);
  }

  if (reduced) {
    // Static pose: render a single frame's transforms without a loop.
    const paintStatic = () => {
      const rot = (state.amp / 2) * Math.PI / 180 * 0.6;
      balance.setAttribute('transform', `rotate(${(rot * 180 / Math.PI).toFixed(1)} 200 318)`);
      fork.setAttribute('transform', 'rotate(4 200 262)');
      ewheel.setAttribute('transform', 'rotate(9 200 118)');
      paintReadouts();
    };
    paintStatic();
    window.addEventListener('mv:controls', paintStatic);
  } else {
    startAnim();
  }

  /* -------------------------------------------------------- controls */
  const segVph = $$('.seg .seg__btn[data-vph]');
  segVph.forEach((b) => b.addEventListener('click', () => {
    segVph.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    state.vph = Number(b.dataset.vph);
    if (MV.sound) MV.sound.setRate(state.vph / 3600); // 28800 vph = 8 ticks/s at 1x? scaled to audible range
    if (reduced) window.dispatchEvent(new Event('mv:controls'));
    paintReadouts();
  }));

  const amp = $('#ampRange');
  if (amp) amp.addEventListener('input', () => {
    state.amp = Number(amp.value);
    if (reduced) window.dispatchEvent(new Event('mv:controls'));
    paintReadouts();
  });

  const wind = $('#windRange');
  if (wind) {
    let drift = 0;
    wind.addEventListener('input', () => {
      state.wind = Number(wind.value);
      if (reduced) window.dispatchEvent(new Event('mv:controls'));
      paintReadouts();
    });
    // reserve drains while the balance runs
    if (!reduced) {
      setInterval(() => {
        if (!state.running) return;
        drift += 1;
        if (drift >= 12) { // every ~12s of wall time = 1% barrel
          drift = 0;
          if (state.wind > 0) {
            state.wind = Math.max(0, state.wind - 1);
            wind.value = String(state.wind);
            paintReadouts();
          }
        }
      }, 1000);
    }
  }

  /* lighting presets */
  const segLight = $$('.seg .seg__btn[data-light]');
  segLight.forEach((b) => b.addEventListener('click', () => {
    segLight.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    state.light = b.dataset.light;
    bench.setAttribute('data-light', state.light);
    lightName.textContent = LIGHT_NAMES[state.light] || state.light;
  }));

  /* run / pause / reset */
  const runBtn = $('#runPause');
  if (runBtn) {
    runBtn.addEventListener('click', () => {
      state.running = !state.running;
      runBtn.setAttribute('aria-pressed', state.running ? 'false' : 'true');
      runBtn.textContent = state.running ? 'Pause balance' : 'Release the balance';
      lastT = 0;
    });
  }
  const resetBtn = $('#resetBench');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.vph = 28800; state.amp = 270; state.wind = 88; state.t = 0;
      amp.value = '270'; wind.value = '88';
      segVph.forEach((x) => x.setAttribute('aria-pressed', x.dataset.vph === '28800' ? 'true' : 'false'));
      if (reduced) window.dispatchEvent(new Event('mv:controls'));
      paintReadouts();
    });
  }

  /* LCD: sim minutes:seconds */
  if (labLcd && MV.drawLcd) {
    let simSec = 0;
    const p2 = (n) => String(n % 60).padStart(2, '0');
    const paint = () => {
      if (state.running && !reduced) simSec += 1;
      MV.drawLcd(labLcd, `${p2(Math.floor(simSec / 60))}:${p2(simSec)}`, { cell: 18, gap: 4 });
    };
    paint();
    setInterval(paint, 1000);
  }

  paintReadouts();
})();
