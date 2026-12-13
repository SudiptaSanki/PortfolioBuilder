/* Solenne Glassworks — home: column scroll-explode, vacuum gauge, leak check. */
(function () {
  'use strict';

  const hero = document.querySelector('[data-hero]');
  const column = document.querySelector('[data-column]');
  const gaugeValue = document.querySelector('[data-gauge-value]');
  const gaugeCap = document.querySelector('[data-gauge-cap]');
  const needleTicks = document.querySelector('[data-gauge-ticks]');

  /* gauge tick marks, 1013 mbar on the left to 8 mbar on the right */
  if (needleTicks) {
    const ns = 'http://www.w3.org/2000/svg';
    for (let i = 0; i <= 20; i++) {
      const angle = -90 + (i * 180) / 20;
      const rad = (angle * Math.PI) / 180;
      const major = i % 5 === 0;
      const r1 = major ? 78 : 83;
      const r2 = 88;
      const line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', String(110 + r1 * Math.sin(rad)));
      line.setAttribute('y1', String(108 - r1 * Math.cos(rad)));
      line.setAttribute('x2', String(110 + r2 * Math.sin(rad)));
      line.setAttribute('y2', String(108 - r2 * Math.cos(rad)));
      line.setAttribute('stroke', major ? '#F1F5F9' : '#5F7A8A');
      line.setAttribute('stroke-opacity', major ? '.55' : '.45');
      line.setAttribute('stroke-width', major ? '1.4' : '1');
      needleTicks.appendChild(line);
    }
  }

  let raf = 0;

  function paint() {
    raf = 0;
    if (!hero) return;
    const height = Math.max(hero.offsetHeight, 1);
    const raw = window.scrollY / (height * 0.58);
    const p = Math.min(1, Math.max(0, raw));
    hero.style.setProperty('--p', p.toFixed(4));

    if (gaugeValue) {
      const eased = p * p * (3 - 2 * p);
      const mbar = Math.round(1013 + (8 - 1013) * eased);
      gaugeValue.textContent = String(mbar);
    }
    if (gaugeCap) {
      let state = 'Column intact';
      if (p > 0.06) state = 'Drawing down · joints opening';
      if (p > 0.62) state = 'Five parts, separated';
      const head = p > 0.06 ? 'Chamber pressure' : 'Chamber pressure · scroll';
      gaugeCap.innerHTML = head + '<br>' + state;
    }
    if (column) column.setAttribute('data-p', p.toFixed(3));
  }

  function onScroll() {
    if (!raf) raf = requestAnimationFrame(paint);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  paint();

  /* ---------------- leak check simulation ---------------- */
  const leakBtn = document.querySelector('[data-leakcheck]');
  const testValue = document.querySelector('[data-test-value]');
  const testBar = document.querySelector('[data-test-bar]');

  if (leakBtn && testValue) {
    let running = false;
    leakBtn.addEventListener('click', () => {
      if (running) return;
      running = true;
      const start = performance.now();
      const duration = 2400;
      const label = leakBtn.textContent;
      leakBtn.textContent = 'Pumping down…';
      leakBtn.setAttribute('disabled', '');

      function step(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 2.4);
        const mbar = 8.2 + (1013 - 8.2) * (1 - eased) * (1 - t * 0.35);
        testValue.textContent = (t >= 1 ? 8.2 : mbar).toFixed(1);
        if (testBar) testBar.style.width = (2 + 98 * eased).toFixed(1) + '%';
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          running = false;
          leakBtn.textContent = label;
          leakBtn.removeAttribute('disabled');
          testValue.textContent = '8.2';
          if (window.SG && window.SG.toast) {
            window.SG.toast('Vacuum hold', 'Leak check passed at 8.2 mbar. Thirty minutes, no rise.');
          }
        }
      }
      if (testBar) testBar.style.width = '2%';
      requestAnimationFrame(step);
    });
  }
})();
