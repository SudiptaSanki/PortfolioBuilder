/* Prof. Julian Vance — shared site behaviour
   header state · mobile/landscape drawer · scroll reveal · opt-in Web Audio desk
   (synthesised drafting-scale ticks and archive page-turn — no audio files). */

(() => {
  'use strict';

  const doc = document;
  const html = doc.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------ header state */
  const head = doc.querySelector('[data-head]');
  if (head) {
    const onScroll = () => head.classList.toggle('is-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------ drawer */
  const drawer = doc.querySelector('[data-drawer]');
  const burger = doc.querySelector('[data-burger]');
  if (drawer && burger) {
    const panel = drawer.querySelector('.drawer__panel');
    const closeBtn = drawer.querySelector('[data-drawer-close]');
    const veil = drawer.querySelector('.drawer__veil');
    let lastFocus = null;
    let open = false;

    const focusables = () => Array.from(panel.querySelectorAll('a[href], button:not([disabled])'));

    function openDrawer() {
      if (open) return;
      open = true;
      lastFocus = doc.activeElement;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', 'Close menu');
      doc.body.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (closeBtn) closeBtn.focus({ preventScroll: true });
        });
      });
    }

    function closeDrawer({ restore = true } = {}) {
      if (!open) return;
      open = false;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Open menu');
      doc.body.style.overflow = '';
      if (restore && lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
    }

    burger.addEventListener('click', () => (open ? closeDrawer() : openDrawer()));
    if (veil) veil.addEventListener('click', () => closeDrawer());
    if (closeBtn) closeBtn.addEventListener('click', () => closeDrawer());

    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && doc.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && doc.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && open) closeDrawer();
    });

    // Close if the viewport grows past the breakpoint while open
    const mq = window.matchMedia('(min-width: 1041px)');
    const onMq = () => { if (mq.matches && open) closeDrawer({ restore: false }); };
    if (mq.addEventListener) mq.addEventListener('change', onMq);
  }

  /* ----------------------------------------------------------- scroll reveal */
  const rv = doc.querySelectorAll('.rv');
  if (rv.length) {
    if (!('IntersectionObserver' in window) || reduceMotion.matches) {
      rv.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      rv.forEach((el) => io.observe(el));
    }
  }

  /* ------------------------------------------------------------------- sound */
  /* Drafting-desk ambience, built entirely with the Web Audio API:
     - a soft filtered noise bed like a studio at work;
     - a "scale tick": short band-passed click, the tap of a ruler on a drawing;
     - a "page turn": a 0.32 s band-passed noise sweep across the archive. */
  const sound = (() => {
    let ctx = null;
    let master = null;
    let noiseBuf = null;
    let tickTimer = null;
    let running = false;
    let ticks = 0;
    let turns = 0;

    function ensure() {
      if (ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
      // 2-second noise buffer reused by every sound
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      // quiet room bed
      const bed = ctx.createBufferSource();
      bed.buffer = noiseBuf;
      bed.loop = true;
      const bedF = ctx.createBiquadFilter();
      bedF.type = 'lowpass';
      bedF.frequency.value = 420;
      const bedG = ctx.createGain();
      bedG.gain.value = 0.06;
      bed.connect(bedF).connect(bedG).connect(master);
      bed.start();
    }

    function tick() {
      if (!ctx || !running) return;
      const t = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 1800 + Math.random() * 900;
      f.Q.value = 11;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.5, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      src.connect(f).connect(g).connect(master);
      src.start(t, Math.random());
      src.stop(t + 0.07);
      ticks += 1;
    }

    function pageTurn() {
      if (!ctx || !running) return;
      const t = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.Q.value = 0.8;
      f.frequency.setValueAtTime(520, t);
      f.frequency.exponentialRampToValueAtTime(2400, t + 0.24);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.6, t + 0.09);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
      src.connect(f).connect(g).connect(master);
      src.start(t, Math.random());
      src.stop(t + 0.36);
      turns += 1;
    }

    function start() {
      ensure();
      if (ctx.state === 'suspended') ctx.resume();
      running = true;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 0.16);
      tick();
      pageTurn();
      if (tickTimer) clearInterval(tickTimer);
      tickTimer = setInterval(tick, 1150);
      updateButtons();
    }

    function stop() {
      running = false;
      if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
      if (ctx && master) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
      }
      updateButtons();
    }

    function toggle() {
      if (running) stop(); else start();
      return running;
    }

    function updateButtons() {
      doc.querySelectorAll('[data-audio]').forEach((btn) => {
        btn.setAttribute('aria-pressed', running ? 'true' : 'false');
        btn.setAttribute('aria-label', running ? 'Drafting desk sound: on' : 'Drafting desk sound: off');
        const txt = btn.querySelector('.sound__txt');
        if (txt) txt.textContent = running ? 'Scale on' : 'Scale off';
      });
    }

    return {
      toggle, start, stop, pageTurn,
      stats: () => ({
        context: !!ctx,
        running,
        gain: running ? 0.55 : 0,
        state: ctx ? ctx.state : 'none',
        ticks,
        turns
      })
    };
  })();

  doc.querySelectorAll('[data-audio]').forEach((btn) => {
    btn.addEventListener('click', () => sound.toggle());
  });

  // page-turn sweep when leaving through an internal link while sound is on
  doc.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach((a) => {
    a.addEventListener('click', () => { if (sound.stats().running) sound.pageTurn(); });
  });

  window.VanceSite = { sound };
})();
