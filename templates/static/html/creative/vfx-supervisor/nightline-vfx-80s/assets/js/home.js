/* NIGHTLINE VFX — home: render counter, ledger peek, waveform monitor */
(() => {
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------- now-rendering counter */
  const framesEl = $('[data-frames]');
  const renderBar = $('[data-renderbar]');
  if (framesEl) {
    let f = 1142;
    const total = 1440;
    const step = () => {
      f = f >= total ? 6 : f + 1;
      framesEl.textContent = `${String(f).padStart(4, '0')} / ${total}`;
      if (renderBar) renderBar.style.width = `${(f / total) * 100}%`;
    };
    step();
    if (!reduced) setInterval(step, 520);
  }

  /* -------------------------------------------- ledger frame peek */
  const ledger = $('[data-ledger]');
  const peek = $('[data-peek-el]');
  if (ledger && peek && window.matchMedia('(pointer:fine)').matches) {
    const img = peek.querySelector('img');
    let raf = null, px = 0, py = 0;
    const place = () => {
      const w = 250, h = 156;
      const x = Math.min(window.innerWidth - w / 2 - 12, Math.max(w / 2 + 12, px + 120));
      const y = Math.min(window.innerHeight - h / 2 - 12, Math.max(h / 2 + 12, py));
      peek.style.left = x + 'px';
      peek.style.top = y + 'px';
      raf = null;
    };
    ledger.addEventListener('pointermove', (e) => {
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(place);
    }, { passive: true });

    $$('.lrow', ledger).forEach((row) => {
      row.addEventListener('pointerenter', () => {
        const src = row.dataset.peek;
        if (src && img.getAttribute('src') !== src) {
          img.src = src;
          img.alt = row.querySelector('.ltitle b')?.textContent || '';
        }
        peek.classList.add('on');
      });
      row.addEventListener('pointerleave', () => peek.classList.remove('on'));
      row.addEventListener('focus', () => peek.classList.remove('on'));
    });
    ledger.addEventListener('pointerleave', () => peek.classList.remove('on'));
  }

  /* -------------------------------------------- counters */
  const counters = $$('[data-count]');
  if (counters.length) {
    const run = (el) => {
      const target = parseInt(el.dataset.count, 10);
      if (reduced) { el.textContent = target.toLocaleString('en-US'); return; }
      const dur = 1400;
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * e).toLocaleString('en-US');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
      }, { threshold: 0.6 });
      counters.forEach((c) => io.observe(c));
    } else counters.forEach(run);
  }

  /* -------------------------------------------- waveform monitor */
  const cv = $('#scope');
  if (cv && !window.__noscope) {
    const ctx = cv.getContext('2d');
    let W = 0, H = 0, dpr = 1;

    const size = () => {
      dpr = Math.min(1, window.devicePixelRatio || 1) * 0.75;
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, W, H);

      // graticule
      ctx.strokeStyle = 'rgba(241,245,249,.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 1; i < 6; i++) {
        const y = (H / 6) * i;
        ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5);
      }
      for (let x = 0; x < W; x += W / 8) {
        ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H);
      }
      ctx.stroke();

      // 100 / 0 IRE rails
      ctx.strokeStyle = 'rgba(236,72,153,.28)';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.12); ctx.lineTo(W, H * 0.12);
      ctx.moveTo(0, H * 0.88); ctx.lineTo(W, H * 0.88);
      ctx.stroke();

      const trace = (amp, phase, color, width) => {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 2) {
          const t = x / W;
          const wave =
            Math.sin(t * 9 + time * 0.9 + phase) * 0.52 +
            Math.sin(t * 23 + time * 1.7 + phase * 1.7) * 0.24 +
            Math.sin(t * 61 + time * 2.6) * 0.10;
          const y = H * 0.5 - wave * amp * H * 0.34;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.16;
        ctx.lineWidth = width * 4;
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.lineWidth = width;
        ctx.stroke();
      };

      trace(1.0, 0, '#8EF3FF', 1.6);
      trace(0.62, 2.1, '#EC4899', 1.1);

      // sync head + playhead
      const head = (time * 40) % W;
      ctx.fillStyle = 'rgba(241,245,249,.5)';
      ctx.fillRect(head, 0, 1, H);
      ctx.fillStyle = 'rgba(241,245,249,.9)';
      ctx.fillRect(0, 0, 2, H);
    };

    size();
    if (reduced) {
      draw(0);
    } else {
      let t0 = performance.now();
      let last = 0;
      const frame = (now) => {
        if (now - last < 45) { requestAnimationFrame(frame); return; }
        last = now;
        draw((now - t0) / 1000);
        if (cv.getBoundingClientRect().top < window.innerHeight && cv.getBoundingClientRect().bottom > 0) {
          requestAnimationFrame(frame);
        } else {
          setTimeout(() => { t0 = performance.now(); requestAnimationFrame(frame); }, 600);
        }
      };
      requestAnimationFrame(frame);
      window.addEventListener('resize', () => { size(); draw(0); });
    }
  }

  /* -------------------------------------------- horizon laser grid (L2) */
  const gc = $('#grid');
  if (gc && !window.__nogrid) {
    const gx = gc.getContext('2d');
    let GW = 0, GH = 0, gdpr = 1;

    const gsize = () => {
      gdpr = Math.min(1, window.devicePixelRatio || 1) * 0.6;
      GW = gc.clientWidth; GH = gc.clientHeight;
      gc.width = Math.max(1, Math.round(GW * gdpr));
      gc.height = Math.max(1, Math.round(GH * gdpr));
      gx.setTransform(gdpr, 0, 0, gdpr, 0, 0);
    };

    let rails = [];
    const grails = () => {
      const hz = GH * 0.62, vpx = GW * 0.5;
      rails = [];
      const K = 20;
      for (let k = -K; k <= K; k++) {
        const bx = vpx + k * (GW / 1.15);
        const mag = k % 5 === 0;
        const grad = gx.createLinearGradient(vpx, hz, bx, GH);
        grad.addColorStop(0, mag ? 'rgba(236,72,153,0)' : 'rgba(6,182,212,0)');
        grad.addColorStop(0.30, mag ? 'rgba(236,72,153,.05)' : 'rgba(6,182,212,.04)');
        grad.addColorStop(0.62, mag ? 'rgba(236,72,153,.46)' : 'rgba(6,182,212,.36)');
        grad.addColorStop(1, mag ? 'rgba(236,72,153,1)' : 'rgba(6,182,212,.82)');
        rails.push({ bx, mag, grad });
      }
    };

    const gdraw = (time) => {
      gx.clearRect(0, 0, GW, GH);
      const hz = GH * 0.62;
      const vpx = GW * 0.5;
      gx.globalCompositeOperation = 'lighter';

      for (const r of rails) {
        gx.strokeStyle = r.grad;
        gx.lineWidth = r.mag ? 1.5 : 1.2;
        gx.beginPath(); gx.moveTo(vpx, hz); gx.lineTo(r.bx, GH); gx.stroke();
      }

      // horizontal rungs running toward the camera
      const N = 26, speed = 0.075;
      for (let i = 0; i < N; i++) {
        const z = ((i / N) + (time * speed) % 1) % 1;
        const e = Math.pow(z, 2.5);
        const y = hz + (GH - hz) * e;
        const a = 0.03 + 0.95 * Math.pow(z, 1.45);
        gx.strokeStyle = i % 4 === 0 ? `rgba(236,72,153,${a.toFixed(3)})` : `rgba(6,182,212,${(a * 0.8).toFixed(3)})`;
        gx.lineWidth = i % 4 === 0 ? 1.3 : 1;
        gx.beginPath(); gx.moveTo(0, y); gx.lineTo(GW, y); gx.stroke();
      }
      gx.globalCompositeOperation = 'source-over';
    };

    gsize(); grails();
    if (reduced) {
      gdraw(0.35);
    } else {
      let gt0 = performance.now(), glast = 0;
      const gframe = (now) => {
        if (now - glast >= 70) { glast = now; gdraw((now - gt0) / 1000); }
        requestAnimationFrame(gframe);
      };
      requestAnimationFrame(gframe);
      window.addEventListener('resize', () => { gsize(); grails(); gdraw(0.2); });
    }
  }
})();
