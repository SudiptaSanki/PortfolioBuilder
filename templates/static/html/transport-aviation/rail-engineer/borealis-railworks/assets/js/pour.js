/* Borealis Railworks — pour scroll: 0 → 420 kN of tractive effort, poured. */

import { toast } from './site.js';

const section = document.querySelector('[data-pour]');

if (section) {
  const out = section.querySelector('[data-kn]');
  const fill = section.querySelector('[data-fill]');
  const head = section.querySelector('[data-head-mark]');
  const adhOut = section.querySelector('[data-adh]');
  const adhState = section.querySelector('[data-adhstate]');
  const stageEls = [...section.querySelectorAll('[data-stage]')];
  const bars = [...section.querySelectorAll('[data-adhbar] i')];
  const stageNames = ['Breakaway', 'Rheostatic', 'Continuous'];
  const MAX_KN = 420;
  let fired = false;
  let queued = false;

  const baseBars = bars.map((_, i) => 0.42 + 0.5 * Math.sin((i / bars.length) * Math.PI));

  function update() {
    queued = false;
    const total = section.offsetHeight - window.innerHeight;
    const rect = section.getBoundingClientRect();
    const raw = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
    const p = raw * raw * (3 - 2 * raw);

    const kn = Math.round(MAX_KN * p);
    out.textContent = String(kn).padStart(3, '0');

    const pct = `${(p * 100).toFixed(2)}%`;
    fill.style.width = pct;
    head.style.left = pct;

    /* adhesion demand: 0.16 at breakaway, 0.34 held at the rail */
    const mu = 0.16 + p * 0.18 + Math.sin(p * 38) * 0.004;
    adhOut.textContent = mu.toFixed(2);
    const state = kn > 380 ? 'sanding · full rail' : kn > 90 ? 'creep control' : 'wheel clean';
    adhState.textContent = state;
    adhState.classList.toggle('is-warn', kn > 90 && kn <= 380);

    bars.forEach((bar, i) => {
      const ripple = Math.sin(p * 26 + i * 0.8) * 0.1;
      const h = Math.max(0.14, Math.min(1, baseBars[i] * (0.7 + p * 0.3) + ripple));
      bar.style.setProperty('--h', `${(h * 100).toFixed(1)}%`);
    });

    const idx = kn < 90 ? 0 : kn < 300 ? 1 : 2;
    stageEls.forEach((el, i) => {
      el.classList.toggle('is-on', i === idx);
      el.querySelector('.pstage__k').textContent = i === idx ? `0${i + 1} · active` : `0${i + 1} · ${stageNames[i]}`;
    });

    if (p > 0.94 && !fired) {
      fired = true;
      toast('Full effort held at <b>420 kN</b> with adhesion at 0.34 — a steady 1 200 t on the 1:37 without a wheel slipping.', {
        label: 'BR-14 · Skarvdal bank', kind: 'red', icon: 'check',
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
