/* Sorin Conservatory — shared behaviour
   header state · orbit dock · snowfall · scroll reveal · toasts · house ambience */
(function () {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const Sorin = (window.Sorin = window.Sorin || {});

  /* ---------------- header ---------------- */
  const head = document.querySelector('.site-head');
  if (head) {
    if (document.body.dataset.head === 'light') head.classList.add('is-light');
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        head.classList.toggle('is-stuck', window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------- orbit dock ---------------- */
  const dock = document.querySelector('.dock');
  if (dock) {
    const core = dock.querySelector('.dock-core');
    const scrim = document.querySelector('.dock-scrim');
    const links = [...dock.querySelectorAll('.dock-link')];
    let open = false;
    let lastFocus = null;

    const setOpen = (next) => {
      if (next === open) return;
      open = next;
      dock.classList.toggle('is-open', open);
      core.setAttribute('aria-expanded', String(open));
      core.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (scrim) scrim.classList.toggle('is-on', open);
      if (open) {
        lastFocus = document.activeElement;
      } else if (lastFocus && document.contains(lastFocus)) {
        lastFocus.focus({ preventScroll: true });
      }
    };

    core.addEventListener('click', () => setOpen(!open));
    if (scrim) scrim.addEventListener('click', () => setOpen(false));

    document.addEventListener('keydown', (e) => {
      if (!open) return;
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key === 'Tab') {
        const first = links[0];
        const last = links[links.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); core.focus(); }
      }
    });

    dock.addEventListener('keydown', (e) => {
      if (!open || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
      const i = links.indexOf(document.activeElement);
      if (i === -1) return;
      e.preventDefault();
      const next = e.key === 'ArrowDown' ? (i + 1) % links.length : (i - 1 + links.length) % links.length;
      links[next].focus();
    });

    links.forEach((l) => l.addEventListener('click', () => setOpen(false)));
    // opening with the keyboard lands on the first destination
    if (document.body.dataset.dockFocus === 'first') {
      core.addEventListener('click', () => { if (open) requestAnimationFrame(() => links[0].focus()); }, { once: true });
    }
  }

  /* ---------------- snowfall ---------------- */
  const snowCanvas = document.getElementById('snow');
  const snowToggle = document.querySelector('.snow-toggle');
  let snowOn = !reduced.matches;
  let snowFlakes = [];

  const initSnow = () => {
    if (!snowCanvas) return;
    const ctx = snowCanvas.getContext('2d');
    let w = 0, h = 0, dpr = 1;
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = snowCanvas.clientWidth || window.innerWidth;
      h = snowCanvas.clientHeight || window.innerHeight;
      snowCanvas.width = Math.round(w * dpr);
      snowCanvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(150, Math.round((w * h) / 12000));
      snowFlakes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.7 + Math.random() * 1.9,
        sp: 0.18 + Math.random() * 0.6,
        drift: (Math.random() - 0.5) * 0.35,
        ph: Math.random() * Math.PI * 2,
        a: 0.18 + Math.random() * 0.5
      }));
    };
    size();
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(size, 180);
    });

    let t = 0;
    const draw = () => {
      if (!snowOn) return;
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      for (const f of snowFlakes) {
        f.y += f.sp;
        f.x += f.drift + Math.sin(t * 0.7 + f.ph) * 0.22;
        if (f.y - f.r > h) { f.y = -6; f.x = Math.random() * w; }
        if (f.x < -6) f.x = w + 4;
        if (f.x > w + 6) f.x = -4;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,253,249,${f.a})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    if (snowOn) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, w, h);

    Sorin.setSnow = (on) => {
      snowOn = on;
      if (snowToggle) snowToggle.setAttribute('aria-pressed', String(on));
      if (on) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, w, h);
    };
  };
  initSnow();

  if (snowToggle) {
    snowToggle.setAttribute('aria-pressed', String(snowOn));
    snowToggle.addEventListener('click', () => {
      snowOn = !snowOn;
      if (Sorin.setSnow) Sorin.setSnow(snowOn);
      else snowToggle.setAttribute('aria-pressed', String(snowOn));
    });
  }

  /* ---------------- scroll reveal ---------------- */
  const revealEls = [...document.querySelectorAll('.reveal')];
  if (revealEls.length) {
    if (!('IntersectionObserver' in window) || reduced.matches) {
      revealEls.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* ---------------- toasts ---------------- */
  const stack = document.querySelector('.toast-stack');
  const ICONS = {
    leaf: '<path d="M17 3C8 4 5 10 6 18c8 1 14-3 15-11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M6 18C9 13 13 9 18 6" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>',
    drop: '<path d="M11 2.5c3.4 4 5.5 6.6 5.5 9.2a5.5 5.5 0 1 1-11 0c0-2.6 2.1-5.2 5.5-9.2Z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
    alert: '<path d="M11 2.6 20 19.4H2L11 2.6Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M11 8.4v4.4M11 16.2v.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'
  };

  Sorin.toast = function ({ title, body, type = 'leaf', timeout = 7000 }) {
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'alert' ? ' is-alert' : '');
    el.setAttribute('role', 'status');
    el.innerHTML = `
      <svg class="toast-icon" viewBox="0 0 22 22" aria-hidden="true">${ICONS[type] || ICONS.leaf}</svg>
      <div><p class="toast-title"></p><p class="toast-body"></p></div>
      <button class="toast-close" aria-label="Dismiss">
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1 1 11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
      </button>
      <div class="toast-bar"><i></i></div>`;
    el.querySelector('.toast-title').textContent = title;
    const bodyEl = el.querySelector('.toast-body');
    if (body) bodyEl.textContent = body; else bodyEl.remove();
    stack.appendChild(el);

    const bar = el.querySelector('.toast-bar i');
    let remaining = timeout, started = performance.now(), raf, paused = false;
    const tick = () => {
      if (paused) return;
      const p = 1 - remaining / timeout;
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
      if (performance.now() - started >= remaining) { close(); return; }
      raf = requestAnimationFrame(tick);
    };
    const pause = () => { paused = true; remaining -= performance.now() - started; if (raf) cancelAnimationFrame(raf); };
    const resume = () => { if (!paused) return; paused = false; started = performance.now(); raf = requestAnimationFrame(tick); };
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', resume);
    document.addEventListener('visibilitychange', () => (document.hidden ? pause() : resume()));
    if (timeout > 0) raf = requestAnimationFrame(tick);

    function close() {
      if (el.classList.contains('is-out')) return;
      el.classList.add('is-out');
      setTimeout(() => el.remove(), 240);
    }
    el.querySelector('.toast-close').addEventListener('click', close);
  };

  /* ---------------- house ambience (Web Audio, off by default) ---------------- */
  const audioBtn = document.querySelector('.audio-toggle');
  if (audioBtn) {
    let ctx = null, master = null, started = false, chimeTimer = null;
    const build = () => {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);

      // filtered air through the vents
      const len = ctx.sampleRate * 4;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.35;
      const noise = ctx.createBufferSource();
      noise.buffer = buf; noise.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 0.6;
      const ng = ctx.createGain(); ng.gain.value = 0.16;
      noise.connect(lp).connect(ng).connect(master);
      noise.start();
      return true;
    };
    const chime = () => {
      if (!ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
      const f = notes[Math.floor(Math.random() * notes.length)];
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.05, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
      o.connect(g).connect(master);
      o.start(t); o.stop(t + 3.3);
      chimeTimer = setTimeout(chime, 6000 + Math.random() * 9000);
    };
    audioBtn.addEventListener('click', async () => {
      const on = audioBtn.getAttribute('aria-pressed') !== 'true';
      if (on && !started) { if (!build()) return; started = true; }
      if (!ctx) return;
      if (ctx.state === 'suspended') await ctx.resume();
      audioBtn.setAttribute('aria-pressed', String(on));
      audioBtn.querySelector('.audio-label').textContent = on ? 'House ambience on' : 'House ambience off';
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(on ? 0.5 : 0, ctx.currentTime + (on ? 1.4 : 0.5));
      if (on) { chime(); } else if (chimeTimer) { clearTimeout(chimeTimer); chimeTimer = null; }
    });
  }

  /* ---------------- tiny helpers ---------------- */
  Sorin.reduced = reduced;
  Sorin.clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  Sorin.on = (el, ev, fn, opts) => el && el.addEventListener(ev, fn, opts);
})();
