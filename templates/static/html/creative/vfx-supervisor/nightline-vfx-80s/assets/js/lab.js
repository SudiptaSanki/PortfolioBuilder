/* NIGHTLINE VFX — CRT lab: presets, sliders, power, recipe, hyperspace tunnel */
(() => {
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const crt = $('[data-crt]');
  if (!crt) return;

  const presetButtons = $$('[data-preset]');
  const sliders = {
    scan: $('[data-ctrl="scan"]'),
    chroma: $('[data-ctrl="chroma"]'),
    noise: $('[data-ctrl="noise"]')
  };
  const outs = {
    scan: $('[data-out="scan"]'),
    chroma: $('[data-out="chroma"]'),
    noise: $('[data-out="noise"]')
  };
  const powerBtn = $('[data-power]');
  const cookEl = $('[data-recipe]');
  const copyBtn = $('[data-copy]');
  const copyStatus = $('[data-copy-status]');
  const readoutPreset = $('[data-readout-preset]');
  const readoutSignal = $('[data-readout-signal]');

  const PRESETS = {
    phosphor: { name: 'P1 phosphor', scan: 46, chroma: 14, noise: 14, signal: 'Composite · mono' },
    neon:     { name: 'Neon split',  scan: 30, chroma: 68, noise: 20, signal: 'Split gel · 4:3' },
    tunnel:   { name: 'Hyperspace',  scan: 24, chroma: 46, noise: 18, signal: 'Attract loop' },
    tape:     { name: 'Tape dropout',scan: 58, chroma: 34, noise: 62, signal: 'Third dub' }
  };

  let current = 'neon';
  let tunnelActive = () => {};

  const values = () => ({
    scan: +sliders.scan.value,
    chroma: +sliders.chroma.value,
    noise: +sliders.noise.value
  });

  const paint = () => {
    const v = values();
    crt.style.setProperty('--scan', (v.scan / 100).toFixed(2));
    crt.style.setProperty('--gap', (3 + (v.scan / 100) * 2.5).toFixed(2) + 'px');
    crt.style.setProperty('--chroma', ((v.chroma / 100) * 5).toFixed(2) + 'px');
    crt.style.setProperty('--noise', ((v.noise / 100) * 0.55).toFixed(3));

    outs.scan.textContent = Math.round(v.scan) + ' %';
    outs.chroma.textContent = ((v.chroma / 100) * 5).toFixed(1) + ' px';
    outs.noise.textContent = Math.round((v.noise / 100) * 55) + ' %';

    const recipe =
      `--preset: ${current};
--scan: ${(v.scan / 100).toFixed(2)};
--chroma: ${((v.chroma / 100) * 5).toFixed(2)}px;
--noise: ${((v.noise / 100) * 0.55).toFixed(3)};`;
    if (cookEl) cookEl.textContent = recipe;
    return recipe;
  };

  const setPreset = (id, syncSliders = true) => {
    const p = PRESETS[id];
    if (!p) return;
    current = id;
    crt.dataset.preset = id;
    presetButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.preset === id)));
    if (syncSliders) {
      sliders.scan.value = p.scan;
      sliders.chroma.value = p.chroma;
      sliders.noise.value = p.noise;
    }
    if (readoutPreset) readoutPreset.textContent = p.name;
    if (readoutSignal) readoutSignal.textContent = p.signal;
    paint();
    tunnelActive();
  };

  presetButtons.forEach((b) => b.addEventListener('click', () => setPreset(b.dataset.preset)));

  Object.values(sliders).forEach((s) => {
    s.addEventListener('input', () => { paint(); });
  });

  /* ------------------------------------------------ power */
  const setPower = (on) => {
    crt.dataset.crtPower = on ? 'on' : 'off';
    if (powerBtn) {
      powerBtn.setAttribute('aria-pressed', String(on));
      powerBtn.querySelector('span').textContent = on ? 'Tube power' : 'Tube off';
    }
    tunnelActive();
  };
  if (powerBtn) powerBtn.addEventListener('click', () => setPower(crt.dataset.crtPower !== 'on'));

  /* ------------------------------------------------ copy recipe */
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = paint();
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch (e) {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          ok = document.execCommand('copy');
          document.body.removeChild(ta);
        } catch (err) { ok = false; }
      }
      if (copyStatus) {
        copyStatus.textContent = ok ? 'Copied' : 'Select the recipe to copy';
        copyStatus.classList.add('on');
        setTimeout(() => copyStatus.classList.remove('on'), 2200);
      }
    });
  }

  /* ------------------------------------------------ hyperspace tunnel */
  const cv = $('#tunnel');
  let raf = null, running = false;
  if (cv) {
    const ctx = cv.getContext('2d');
    let W = 0, H = 0, dpr = 1, stars = [];

    const stars_init = () => {
      stars = [];
      for (let i = 0; i < 130; i++) {
        stars.push({
          x: (Math.random() * 2 - 1) * 1.25,
          y: (Math.random() * 2 - 1) * 1.25,
          z: Math.random() * 1.1 + 0.12,
          mag: Math.random() > 0.55
        });
      }
    };

    const size = () => {
      dpr = Math.min(1.5, (window.devicePixelRatio || 1) * 0.7);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.max(1, Math.round(W * dpr));
      cv.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (dt) => {
      ctx.fillStyle = 'rgba(6,3,14,.34)';
      ctx.fillRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2, fov = Math.min(W, H) * 0.9;
      ctx.globalCompositeOperation = 'lighter';
      for (const s of stars) {
        s.z -= dt * 0.55;
        if (s.z < 0.06) {
          s.x = (Math.random() * 2 - 1) * 1.25;
          s.y = (Math.random() * 2 - 1) * 1.25;
          s.z = 1.25;
        }
        const x1 = cx + (s.x / s.z) * fov;
        const y1 = cy + (s.y / s.z) * fov;
        const z2 = s.z + 0.16;
        const x2 = cx + (s.x / z2) * fov;
        const y2 = cy + (s.y / z2) * fov;
        if (x1 < -80 || x1 > W + 80 || y1 < -80 || y1 > H + 80) continue;
        const a = Math.max(0, Math.min(1, 1.15 - s.z));
        ctx.strokeStyle = s.mag
          ? `rgba(236,72,153,${(a * 0.9).toFixed(3)})`
          : `rgba(140,240,255,${(a * 0.85).toFixed(3)})`;
        ctx.lineWidth = 0.6 + a * 2.2;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
      // horizon bloom
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.42);
      g.addColorStop(0, 'rgba(236,72,153,.30)');
      g.addColorStop(0.4, 'rgba(6,182,212,.10)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
    };

    let last = 0;
    const loop = (now) => {
      if (!running) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      frame(dt);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running) return;
      if (reduced) { size(); frame(0.3); return; }
      running = true; last = 0; raf = requestAnimationFrame(loop);
    };
    const stop = () => { running = false; if (raf) cancelAnimationFrame(raf); raf = null; };

    tunnelActive = () => {
      const on = crt.dataset.preset === 'tunnel' && crt.dataset.crtPower === 'on';
      if (on) {
        if (!stars.length) stars_init();
        size();
        start();
      } else {
        stop();
      }
    };
    window.addEventListener('resize', () => { if (running) { size(); } });

    // pause when the tube is out of view
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => {
          if (e.isIntersecting) { if (crt.dataset.preset === 'tunnel' && crt.dataset.crtPower === 'on') { size(); start(); } }
          else stop();
        });
      }, { threshold: 0.05 });
      io.observe(cv);
    }
    stars_init();
  }

  /* ------------------------------------------------ boot */
  setPreset('neon');
  if (powerBtn && powerBtn.querySelector('span')) powerBtn.querySelector('span').textContent = 'Tube power';
})();
