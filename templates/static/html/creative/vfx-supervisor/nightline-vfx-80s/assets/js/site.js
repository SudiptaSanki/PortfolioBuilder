/* NIGHTLINE VFX — shared behaviour: header, drawer, sound, clocks, reveal, stage depth */
(() => {
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------ scroll progress */
  const bar = $('[data-progress]');
  const header = $('[data-header]');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (header) header.dataset.stuck = window.scrollY > 8 ? 'true' : 'false';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------ drawer */
  const drawer   = $('[data-drawer]');
  const backdrop = $('[data-backdrop]');
  const openBtn  = $('[data-menu-open]');
  let lastFocus = null;

  const openDrawer = () => {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.dataset.open = 'true';
    drawer.setAttribute('aria-hidden', 'false');
    if (backdrop) { backdrop.hidden = false; requestAnimationFrame(() => { backdrop.dataset.open = 'true'; }); }
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const first = drawer.querySelector('a, button');
    if (first) setTimeout(() => first.focus(), 60);
  };
  const closeDrawer = () => {
    if (!drawer) return;
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    if (backdrop) { backdrop.dataset.open = 'false'; setTimeout(() => { backdrop.hidden = true; }, 380); }
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  $$('[data-menu-close]').forEach((b) => b.addEventListener('click', closeDrawer));
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  $$('[data-drawer-close]').forEach((a) => a.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', (e) => {
    if (!drawer || drawer.dataset.open !== 'true') return;
    if (e.key === 'Escape') { closeDrawer(); return; }
    if (e.key === 'Tab') {
      const f = $$('a[href], button:not([disabled]), input, select, textarea', drawer).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ------------------------------------------------ sound: analog pad + tape hiss */
  const sound = (() => {
    let ac = null, master = null, live = false, stops = [];
    const build = () => {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ac = new AC();
      master = ac.createGain();
      master.gain.value = 0;
      master.connect(ac.destination);

      const filt = ac.createBiquadFilter();
      filt.type = 'lowpass'; filt.frequency.value = 780; filt.Q.value = 1.1;
      const pad = ac.createGain(); pad.gain.value = 0.17;
      filt.connect(pad); pad.connect(master);

      // A minor 7 held at low volume — the bed under a 1984 ident
      const freqs = [110, 130.81, 164.81, 220];
      freqs.forEach((f, i) => {
        const o = ac.createOscillator();
        o.type = i % 2 ? 'triangle' : 'sawtooth';
        o.frequency.value = f;
        const g = ac.createGain();
        g.gain.value = i === 0 ? 0.55 : 0.26 / (i * 0.9);
        const wob = ac.createOscillator(); wob.frequency.value = 0.16 + i * 0.05;
        const wg = ac.createGain(); wg.gain.value = 3 + i * 1.6;
        wob.connect(wg); wg.connect(o.detune); wob.start();
        o.connect(g); g.connect(filt); o.start();
        stops.push(() => { try { o.stop(); wob.stop(); } catch (err) {} });
      });

      const sweep = ac.createOscillator(); sweep.frequency.value = 0.043;
      const sg = ac.createGain(); sg.gain.value = 260;
      sweep.connect(sg); sg.connect(filt.frequency); sweep.start();
      stops.push(() => { try { sweep.stop(); } catch (err) {} });

      // tape hiss
      const len = Math.floor(ac.sampleRate * 2);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.45;
      const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
      const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 4800;
      const hg = ac.createGain(); hg.gain.value = 0.05;
      src.connect(hp); hp.connect(hg); hg.connect(master); src.start();
      stops.push(() => { try { src.stop(); } catch (err) {} });
      return ac;
    };

    const paint = () => {
      $$('[data-sound]').forEach((b) => {
        b.setAttribute('aria-pressed', String(live));
        const lbl = b.querySelector('.sound-label');
        if (lbl) lbl.textContent = live ? 'Sound on' : (lbl.dataset.off || lbl.textContent);
      });
    };

    const start = () => {
      if (!ac) build();
      if (!ac) return;
      ac.resume().catch(() => {});
      master.gain.cancelScheduledValues(ac.currentTime);
      master.gain.setTargetAtTime(0.15, ac.currentTime, 0.7);
      live = true; paint();
    };
    const stop = () => {
      if (!ac) return;
      master.gain.cancelScheduledValues(ac.currentTime);
      master.gain.setTargetAtTime(0, ac.currentTime, 0.3);
      live = false; paint();
    };
    const toggle = () => (live ? stop() : start());

    $$('[data-sound]').forEach((b) => b.addEventListener('click', toggle));

    // remember the choice across pages; browsers need a gesture before audio
    let saved = false;
    try { saved = localStorage.getItem('nl-sound') === 'on'; } catch (e) {}
    if (saved) {
      live = true; paint();
      const resume = () => {
        window.removeEventListener('pointerdown', resume);
        window.removeEventListener('keydown', resume);
        if (live) start();
      };
      window.addEventListener('pointerdown', resume, { once: true });
      window.addEventListener('keydown', resume, { once: true });
    }
    $$('[data-sound]').forEach((b) => b.addEventListener('click', () => {
      try { localStorage.setItem('nl-sound', live ? 'on' : 'off'); } catch (e) {}
    }));

    return { toggle };
  })();

  /* ------------------------------------------------ clocks */
  const tcFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
  });
  const tick = () => {
    const now = new Date();
    const hhmmss = tcFmt.format(now);
    const frames = String(Math.floor((now.getTime() % 1000) / 41.667)).padStart(2, '0');
    const full = `${hhmmss}:${frames}`;
    $$('[data-tc]').forEach((el) => { el.textContent = full; });
    $$('[data-clock]').forEach((el) => { el.textContent = `VAN NUYS ${full}`; });
  };
  tick();
  setInterval(tick, 125);

  /* ------------------------------------------------ reveal on scroll */
  const reveal = $$('[data-rv]');
  if ('IntersectionObserver' in window && !reduced()) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveal.forEach((el) => io.observe(el));
  } else {
    reveal.forEach((el) => el.classList.add('in'));
  }

  /* ------------------------------------------------ fit display type to width */
  const fits = $$('[data-fit]');
  const fitAll = () => {
    fits.forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;
      const avail = parent.clientWidth;
      if (!avail) return;
      el.style.fontSize = '100px';
      const w = el.getBoundingClientRect().width;
      if (!w) return;
      const size = Math.min(198, Math.max(24, (100 * avail) / w * 0.97));
      el.style.fontSize = size.toFixed(2) + 'px';
    });
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  fitAll();
  setTimeout(fitAll, 350);
  setTimeout(fitAll, 1200);
  window.addEventListener('resize', fitAll, { passive: true });
  window.addEventListener('orientationchange', () => setTimeout(fitAll, 220));

  /* ------------------------------------------------ stage depth: pointer + scroll */
  const stage = $('[data-stage]');
  const tiltEl = $('[data-tilt]');
  const planes = $$('.plane[data-depth], .hud[data-depth]');
  if (stage && !reduced()) {
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null, scrollY = window.scrollY;
    const fine = window.matchMedia('(pointer:fine)').matches;

    const paint = () => {
      planes.forEach((p) => {
        const d = parseFloat(p.dataset.depth) || 0;
        p.style.setProperty('--px', (cx * d * 34).toFixed(2) + 'px');
        p.style.setProperty('--py', (cy * d * 26).toFixed(2) + 'px');
      });
      if (tiltEl) {
        tiltEl.style.transform =
          `rotateX(${(-cy * 5).toFixed(2)}deg) rotateY(${(cx * 9).toFixed(2)}deg) rotate(-7deg)`;
      }
      raf = null;
    };
    const loop = () => {
      cx += (tx - cx) * 0.075;
      cy += (ty - cy) * 0.075;
      if (Math.abs(tx - cx) < 0.001 && Math.abs(ty - cy) < 0.001) { cx = tx; cy = ty; }
      if (!raf) raf = requestAnimationFrame(paint);
      if (cx !== tx || cy !== ty) requestAnimationFrame(loop);
    };

    if (fine) {
      stage.addEventListener('pointermove', (e) => {
        const r = stage.getBoundingClientRect();
        tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
        ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
        loop();
      }, { passive: true });
      stage.addEventListener('pointerleave', () => { tx = 0; ty = 0; loop(); });
    }

    let lastY = window.scrollY, stuck = false;
    window.addEventListener('scroll', () => {
      if (stuck) return;
      stuck = true;
      requestAnimationFrame(() => {
        stuck = false;
        const y = window.scrollY;
        if (Math.abs(y - lastY) < 0.5) return;
        lastY = y;
        const max = stage.offsetHeight;
        if (y > max * 1.25) return;
        planes.forEach((p) => {
          const d = parseFloat(p.dataset.depth) || 0;
          p.style.setProperty('--sy', (-y * d * 0.32).toFixed(2) + 'px');
        });
      });
    }, { passive: true });
  }
})();
