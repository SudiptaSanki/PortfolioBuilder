/* ==========================================================================
   Soren Motorsport — shared site behaviour
   header · drawer (Escape + focus return) · opt-in audio · clock · reveal
   ========================================================================== */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------- header ---- */
  const header = $('[data-header]');
  const progress = $('[data-progress]');

  const onScroll = () => {
    const y = window.scrollY || 0;
    if (header) header.classList.toggle('is-stuck', y > 24);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    }
  };

  let rafScroll = false;
  window.addEventListener('scroll', () => {
    if (rafScroll) return;
    rafScroll = true;
    requestAnimationFrame(() => { onScroll(); rafScroll = false; });
  }, { passive: true });
  onScroll();

  /* ---------------------------------------------------------- drawer ---- */
  const drawer = $('[data-drawer]');
  const openBtn = $('[data-menu-open]');
  let lastFocus = null;

  const focusables = () => drawer ? $$('a[href], button:not([disabled])', drawer).filter(el => el.offsetParent !== null) : [];

  const openDrawer = () => {
    if (!drawer) return;
    lastFocus = (document.activeElement && document.activeElement !== document.body)
      ? document.activeElement
      : openBtn;
    drawer.dataset.open = 'true';
    drawer.setAttribute('aria-hidden', 'false');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    const first = focusables()[0];
    if (first) requestAnimationFrame(() => first.focus());
  };

  const closeDrawer = (restore = true) => {
    if (!drawer || drawer.dataset.open !== 'true') return;
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    if (restore && lastFocus && document.contains(lastFocus)) lastFocus.focus();
  };

  if (openBtn && drawer) {
    openBtn.addEventListener('click', () => {
      drawer.dataset.open === 'true' ? closeDrawer() : openDrawer();
    });

    $$('[data-drawer-close]', drawer).forEach(el => {
      el.addEventListener('click', () => closeDrawer(false));
    });

    document.addEventListener('click', (e) => {
      if (drawer.dataset.open !== 'true') return;
      if (drawer.contains(e.target) || (openBtn && openBtn.contains(e.target))) return;
      closeDrawer();
    });

    document.addEventListener('keydown', (e) => {
      if (drawer.dataset.open !== 'true') return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer();
        return;
      }
      if (e.key === 'Tab') {
        const items = focusables();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && drawer.dataset.open === 'true') closeDrawer(false);
    });
  }

  /* ------------------------------------------------------- band rail ---- */
  const bands = $$('[data-band]');
  bands.forEach((band) => {
    const toggle = $('[data-band-toggle]', band);
    if (!toggle) return;
    toggle.addEventListener('click', () => {
      const willOpen = !band.classList.contains('is-open');
      bands.forEach((b) => {
        b.classList.remove('is-open');
        const t = $('[data-band-toggle]', b);
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        band.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------------------------------------------------- clock ---- */
  const clocks = $$('[data-clock]');
  const tick = () => {
    const now = new Date();
    let time = '';
    try {
      time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Zurich', hour: '2-digit', minute: '2-digit', hour12: false
      }).format(now);
    } catch (err) {
      time = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    }
    clocks.forEach(el => { el.textContent = `Sion ${time}`; });
  };
  tick();
  setInterval(tick, 20000);

  /* ---------------------------------------------------------- audio ---- */
  /* Opt-in only: nothing is created until the visitor presses the button. */
  let audio = null;

  const buildAudio = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    const ctx = new Ctx();

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // wind: filtered noise
    const len = ctx.sampleRate * 3;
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
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = 760;
    noiseFilter.Q.value = 0.6;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.5;
    noise.connect(noiseFilter).connect(noiseGain).connect(master);

    // engine: two detuned saws through a low-pass
    const engineGain = ctx.createGain();
    engineGain.gain.value = 0.22;
    const engineFilter = ctx.createBiquadFilter();
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 340;
    engineFilter.Q.value = 3;
    engineFilter.connect(engineGain).connect(master);

    const oscA = ctx.createOscillator();
    oscA.type = 'sawtooth';
    oscA.frequency.value = 58;
    const oscB = ctx.createOscillator();
    oscB.type = 'sawtooth';
    oscB.frequency.value = 87;
    const oscGain = ctx.createGain();
    oscGain.gain.value = 0.5;
    oscA.connect(oscGain);
    oscB.connect(oscGain);
    oscGain.connect(engineFilter);

    // slow throttle sweep so the engine breathes
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.11;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 9;
    lfo.connect(lfoGain).connect(oscA.frequency);
    const lfo2 = ctx.createGain();
    lfo2.gain.value = 13;
    lfo.connect(lfo2).connect(oscB.frequency);

    noise.start();
    oscA.start();
    oscB.start();
    lfo.start();

    return { ctx, master };
  };

  const setSound = (on) => {
    if (on) {
      if (!audio) audio = buildAudio();
      if (!audio) return false;
      const { ctx, master } = audio;
      if (ctx.state === 'suspended') ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.5, ctx.currentTime, 0.55);
    } else if (audio) {
      const { ctx, master } = audio;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.28);
      setTimeout(() => {
        if (master.gain.value < 0.01 && ctx.state === 'running') ctx.suspend();
      }, 1400);
    }
    return true;
  };

  const soundBtns = $$('[data-sound]');
  let soundOn = false;

  soundBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = !soundOn;
      if (!setSound(next)) return;
      soundOn = next;
      soundBtns.forEach((b) => b.setAttribute('aria-pressed', String(soundOn)));
    });
  });

  /* -------------------------------------------------------- reveal ---- */
  const revealEls = $$('[data-rv]');
  if (revealEls.length) {
    if ('IntersectionObserver' in window && !reduce()) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealEls.forEach(el => io.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('is-in'));
    }
  }

  /* ------------------------------------------------------ anchor nav --- */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      const target = document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header'), 10) || 64) - 12;
      window.scrollTo({ top, behavior: reduce() ? 'auto' : 'smooth' });
      history.replaceState(null, '', id);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
})();
