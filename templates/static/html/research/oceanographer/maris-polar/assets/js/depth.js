/* Maris Polar — pour-scroll depth gauge */
(() => {
  'use strict';

  const section = document.querySelector('[data-depth]');
  const track = document.querySelector('[data-depth-track]');
  if (!section || !track) return;
  const MP = window.MP;

  const fill = document.querySelector('[data-gauge-fill]');
  const cursor = document.querySelector('[data-gauge-cursor]');
  const depthOut = document.querySelector('[data-gauge-depth]');
  const tempOut = document.querySelector('[data-gauge-temp]');
  const saltOut = document.querySelector('[data-gauge-salt]');
  const presOut = document.querySelector('[data-gauge-pres]');
  const o2Out = document.querySelector('[data-gauge-o2]');
  const scale = document.querySelector('[data-gauge-scale]');
  const layers = [...document.querySelectorAll('[data-layer]')];
  const MAX = 3000;

  if (scale) {
    for (let m = 0; m <= MAX; m += 125) {
      const major = m % 500 === 0;
      const i = document.createElement('i');
      i.style.top = `${(m / MAX) * 100}%`;
      if (major) i.className = 'major';
      scale.appendChild(i);
      if (major) {
        const em = document.createElement('em');
        em.style.top = `${(m / MAX) * 100}%`;
        em.textContent = m === 0 ? '0' : `${m}`;
        scale.appendChild(em);
      }
    }
  }

  const lerp = (a, b, k) => a + (b - a) * k;
  function sample(d) {
    let temp, salt, o2;
    if (d <= 50) { temp = -1.8; salt = 30.4; o2 = 8.6; }
    else if (d <= 120) {
      const k = (d - 50) / 70;
      temp = lerp(-1.8, -1.2, k);
      salt = lerp(30.4, 32.8, k);
      o2 = lerp(8.6, 8.1, k);
    } else if (d <= 600) {
      const k = (d - 120) / 480;
      temp = lerp(-1.2, 0.6, Math.min(1, k * 1.4)) - (k > 0.7 ? (k - 0.7) * 2.2 : 0);
      salt = lerp(32.8, 34.9, k);
      o2 = lerp(8.1, 6.4, k);
    } else {
      const k = (d - 600) / (MAX - 600);
      temp = lerp(0.4, -0.9, Math.min(1, k * 3));
      salt = lerp(34.9, 34.92, k);
      o2 = lerp(6.4, 4.6, k);
    }
    return { temp, salt, o2 };
  }

  const fmtDepth = (d) => String(Math.round(d));

  let current = -1;
  let raf = 0;

  function update() {
    raf = 0;
    const rect = track.getBoundingClientRect();
    const vh = window.innerHeight;
    const travel = rect.height - vh;
    let p;
    if (travel > 220) {
      p = MP.clamp(-rect.top / travel, 0, 1);
    } else {
      p = MP.clamp((vh * 0.68 - rect.top) / Math.max(rect.height, 1), 0, 1);
    }
    const d = Math.round(p * MAX);
    if (d === current) return;
    current = d;

    if (fill) fill.style.height = `${p * 100}%`;
    if (cursor) {
      cursor.style.top = `${p * 100}%`;
      const label = cursor.querySelector('span');
      if (label) label.textContent = `${fmtDepth(d)} m`;
    }
    if (depthOut) depthOut.textContent = fmtDepth(d);
    const s = sample(d);
    if (tempOut) tempOut.textContent = `${s.temp.toFixed(1).replace('-', '−')} °C`;
    if (saltOut) saltOut.textContent = s.salt.toFixed(2);
    if (presOut) presOut.textContent = `${fmtDepth(d * 1.005)} dbar`;
    if (o2Out) o2Out.textContent = `${s.o2.toFixed(1)} ml/l`;

    section.dataset.progress = p.toFixed(2);
    section.dataset.depth = String(d);

    const active = d < 50 ? 'surface' : d < 120 ? 'halo' : d < 600 ? 'atlantic' : 'deep';
    layers.forEach((el) => el.classList.toggle('is-active', el.dataset.layer === active));
  }

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  if ('ResizeObserver' in window && track) new ResizeObserver(onScroll).observe(track);
  update();
})();
