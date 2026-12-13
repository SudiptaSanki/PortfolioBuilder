/* Arden Maglev — pour scroll: 0 → 580 km/h through a levitation-gap gauge. */

import { toast } from './site.js';

const section = document.querySelector('[data-pour]');

if (section) {
  const speedOut = section.querySelector('[data-speed]');
  const fill = section.querySelector('[data-fill]');
  const head = section.querySelector('[data-head-mark]');
  const gapOut = section.querySelector('[data-gap]');
  const gapState = section.querySelector('[data-gapstate]');
  const stageEls = [...section.querySelectorAll('[data-stage]')];
  const bars = [...section.querySelectorAll('[data-gapbar] i')];
  const stageNames = ['Lift-off', 'Guidance', 'Cruise'];
  let fired = false;
  let queued = false;

  /* base profile for the gap meter: a stable field with tiny ripple */
  const baseBars = bars.map((_, i) => 0.5 + 0.5 * Math.sin((i / bars.length) * Math.PI));

  function update() {
    queued = false;
    const total = section.offsetHeight - window.innerHeight;
    const rect = section.getBoundingClientRect();
    const raw = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
    const p = raw * raw * (3 - 2 * raw); // smoothstep — the corridor accelerates

    const speed = Math.round(580 * p);
    speedOut.textContent = String(speed).padStart(3, '0');

    const pct = `${(p * 100).toFixed(2)}%`;
    fill.style.width = pct;
    head.style.left = pct;

    const gap = 15.0 - p * 1.15 + Math.sin(p * 44) * 0.06;
    gapOut.textContent = gap.toFixed(1);
    const state = speed > 520 ? 'stable · cruise' : speed > 120 ? 'damping active' : 'field building';
    gapState.textContent = state;
    gapState.classList.toggle('is-warn', speed > 120 && speed <= 520);

    bars.forEach((bar, i) => {
      const ripple = Math.sin(p * 30 + i * 0.9) * 0.14;
      const h = Math.max(0.16, Math.min(1, baseBars[i] * (0.72 + p * 0.28) + ripple));
      bar.style.setProperty('--h', `${(h * 100).toFixed(1)}%`);
    });

    const idx = speed < 120 ? 0 : speed < 410 ? 1 : 2;
    stageEls.forEach((el, i) => {
      el.classList.toggle('is-on', i === idx);
      el.querySelector('.pstage__k').textContent = i === idx ? `0${i + 1} · active` : `0${i + 1} · ${stageNames[i]}`;
    });

    if (p > 0.94 && !fired) {
      fired = true;
      toast('Cruise envelope held at <b>580 km/h</b>. Levitation gap steady at 15.0 mm across the last 4.2 km.', {
        label: 'Corridor 04 · run complete', kind: 'lime', icon: 'check',
      });
    }
  }

  function onScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}
