/* KAIRO & CHROME — site.js (shared by all 4 pages)
   Header stuck state · mobile drawer with focus trap · opt-in Web Audio
   (industrial hum + tactile click) · London lab clock · scroll reveals. */

(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------------- header ---------------- */
  const head = $('[data-head]');
  if (head) {
    const onScroll = () => head.classList.toggle('is-stuck', window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------- drawer ---------------- */
  const drawer = $('[data-drawer]');
  const burger = $('[data-burger]');
  if (drawer && burger) {
    let lastFocus = null;
    const focusables = () => $$('a[href], button:not([disabled])', drawer).filter((el) => el.offsetParent !== null);
    const open = () => {
      lastFocus = document.activeElement;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', 'Close menu');
      document.body.style.overflow = 'hidden';
      const first = focusables()[0];
      if (first) first.focus();
    };
    const close = () => {
      if (!drawer.classList.contains('is-open')) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Open menu');
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    };
    burger.addEventListener('click', () => (drawer.classList.contains('is-open') ? close() : open()));
    $$('[data-drawer-close]', drawer).forEach((el) => el.addEventListener('click', close));
    document.addEventListener('keydown', (e) => {
      if (!drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') {
        const list = focusables();
        if (!list.length) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 980) close(); });
  }

  /* ---------------- opt-in Web Audio ---------------- */
  const sound = (() => {
    let ctx = null, master = null, humGain = null, clickCount = 0, on = false;
    let nodes = [];

    const build = () => {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);

      /* industrial hum: two slightly detuned saws through a lowpass, slow LFO */
      humGain = ctx.createGain();
      humGain.gain.value = 0.5;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 150;
      lp.Q.value = 2.2;
      humGain.connect(lp);
      lp.connect(master);
      [54, 54.6, 81].forEach((f, i) => {
        const o = ctx.createOscillator();
        o.type = i === 2 ? 'triangle' : 'sawtooth';
        o.frequency.value = f;
        const g = ctx.createGain();
        g.gain.value = i === 2 ? 0.16 : 0.34;
        o.connect(g);
        g.connect(humGain);
        o.start();
        nodes.push(o);
      });
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.09;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.14;
      lfo.connect(lfoGain);
      lfoGain.connect(humGain.gain);
      lfo.start();
      nodes.push(lfo);

      /* filtered noise bed (air in the foundry) */
      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 380;
      bp.Q.value = 0.7;
      const ng = ctx.createGain();
      ng.gain.value = 0.045;
      noise.connect(bp);
      bp.connect(ng);
      ng.connect(master);
      noise.start();
      nodes.push(noise);
      return true;
    };

    const blip = () => {
      if (!on || !ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'square';
      o.frequency.setValueAtTime(1180, t);
      o.frequency.exponentialRampToValueAtTime(420, t + 0.05);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.055, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + 0.075);
      clickCount += 1;
    };

    const setUI = () => {
      $$('[data-audio]').forEach((b) => {
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.setAttribute('aria-label', on ? 'Lab sound: on' : 'Lab sound: off');
        const txt = $('.sound__txt', b);
        if (txt) txt.textContent = on ? 'Sound on' : 'Sound off';
      });
    };

    const toggle = async () => {
      if (!ctx) {
        if (!build()) return;
      }
      try { await ctx.resume(); } catch (e) { /* ignore */ }
      if (ctx.state !== 'running') { try { await ctx.resume(); } catch (e) { /* ignore */ } }
      on = !on;
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(on ? 0.16 : 0, t + (on ? 0.45 : 0.25));
      setUI();
      if (on) setTimeout(blip, 120);
    };

    const bind = () => {
      $$('[data-audio]').forEach((b) => b.addEventListener('click', toggle));
      /* tactile click on controls while sound is on */
      document.addEventListener('pointerdown', (e) => {
        if (!on) return;
        const t = e.target instanceof Element ? e.target.closest('button, a[href], [role="slider"], input, select, summary') : null;
        if (t) blip();
      }, true);
    };

    return {
      bind,
      toggle,
      stats: () => ({
        running: !!(ctx && ctx.state === 'running'),
        context: ctx ? ctx.state : 'none',
        on,
        level: master ? Number(master.gain.value.toFixed(3)) : 0,
        clicks: clickCount
      })
    };
  })();
  sound.bind();

  /* ---------------- London lab clock ---------------- */
  const clocks = $$('[data-clock]');
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => { const s = fmt.format(new Date()); clocks.forEach((c) => { c.textContent = s; }); };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------------- scroll reveals ---------------- */
  const rvs = $$('.rv');
  if (rvs.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      rvs.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      rvs.forEach((el) => io.observe(el));
    }
  }

  /* ---------------- footer year ---------------- */
  $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  window.KairoSite = { sound, reduced };
})();
