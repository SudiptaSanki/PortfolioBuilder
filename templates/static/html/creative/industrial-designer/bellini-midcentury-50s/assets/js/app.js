/* ============================================================
   app.js — shared chrome: masthead state, index drawer,
   opt-in espresso audio, reveal, toast.
   ============================================================ */
(() => {
  'use strict';

  /* ---------- masthead ---------- */
  const head = document.getElementById('masthead');
  if (head) {
    const onScroll = () => head.classList.toggle('is-stuck', window.scrollY > 24);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- drawer ---------- */
  const drawer = document.getElementById('drawer');
  const menuBtn = document.getElementById('menu-btn');
  const drawerClose = document.getElementById('drawer-close');
  let lastFocus = null;

  const openDrawer = () => {
    if (!drawer || !menuBtn) return;
    lastFocus = document.activeElement;
    drawer.hidden = false;
    requestAnimationFrame(() => drawer.classList.add('is-open'));
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    const first = drawer.querySelector('.drawer__nav a');
    if (first) setTimeout(() => first.focus(), 60);
  };
  const closeDrawer = (restore = true) => {
    if (!drawer || !menuBtn || drawer.hidden) return;
    drawer.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    setTimeout(() => { drawer.hidden = true; }, 560);
    if (restore && lastFocus instanceof HTMLElement) lastFocus.focus();
  };
  if (menuBtn) menuBtn.addEventListener('click', () => {
    if (menuBtn.getAttribute('aria-expanded') === 'true') closeDrawer(); else openDrawer();
  });
  if (drawerClose) drawerClose.addEventListener('click', () => closeDrawer());
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      if (e.target instanceof Element && e.target.closest('a')) closeDrawer(false);
    });
  }
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && !drawer.hidden) closeDrawer();
  });
  addEventListener('resize', () => {
    if (innerWidth > 1200 && drawer && !drawer.hidden) closeDrawer(false);
  });

  /* ---------- toast ---------- */
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  let toastTimer = 0;
  const say = (message) => {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2600);
  };
  window.Bellini = { toast: say };

  /* ---------- reveal ---------- */
  const items = [...document.querySelectorAll('[data-reveal]')];
  if (items.length) {
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      items.forEach((el) => io.observe(el));
    } else {
      items.forEach((el) => el.classList.add('is-in'));
    }
  }

  /* ---------- opt-in espresso audio ----------
     Steam is filtered noise with a slow gain wander, the pump is a low
     saw through a tremolo, and a portafilter knocks now and then. Nothing
     starts until the button is pressed. */
  const soundBtn = document.getElementById('sound-btn');
  const soundLabel = document.getElementById('sound-label');
  let audio = null;

  const buildAudio = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    const ctx = new Ctx();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // noise buffer reused by steam bursts
    const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    // continuous steam: noise -> highpass -> bandpass -> gain
    const steamSrc = ctx.createBufferSource();
    steamSrc.buffer = noise; steamSrc.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 900;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 0.6;
    const steamGain = ctx.createGain(); steamGain.gain.value = 0.05;
    const steamLfo = ctx.createOscillator(); steamLfo.frequency.value = 0.13;
    const steamLfoGain = ctx.createGain(); steamLfoGain.gain.value = 0.035;
    steamLfo.connect(steamLfoGain).connect(steamGain.gain);
    steamSrc.connect(hp).connect(bp).connect(steamGain).connect(master);
    steamSrc.start(); steamLfo.start();

    // pump hum
    const pump = ctx.createOscillator(); pump.type = 'sawtooth'; pump.frequency.value = 47;
    const pumpLp = ctx.createBiquadFilter(); pumpLp.type = 'lowpass'; pumpLp.frequency.value = 220;
    const pumpGain = ctx.createGain(); pumpGain.gain.value = 0.035;
    const trem = ctx.createOscillator(); trem.frequency.value = 2.4;
    const tremGain = ctx.createGain(); tremGain.gain.value = 0.02;
    trem.connect(tremGain).connect(pumpGain.gain);
    pump.connect(pumpLp).connect(pumpGain).connect(master);
    pump.start(); trem.start();

    // portafilter knock + steam purge, scheduled loosely
    const knock = () => {
      const t = ctx.currentTime;
      const osc = ctx.createOscillator(); osc.type = 'triangle'; osc.frequency.setValueAtTime(210, t);
      osc.frequency.exponentialRampToValueAtTime(90, t + 0.09);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
      osc.connect(lp).connect(g).connect(master);
      osc.start(t); osc.stop(t + 0.2);

      const burst = ctx.createBufferSource(); burst.buffer = noise; burst.loop = true;
      const bg = ctx.createGain(); bg.gain.setValueAtTime(0.0001, t + 0.02);
      bg.gain.exponentialRampToValueAtTime(0.12, t + 0.09);
      bg.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
      const bh = ctx.createBiquadFilter(); bh.type = 'highpass'; bh.frequency.value = 1500;
      burst.connect(bh).connect(bg).connect(master);
      burst.start(t + 0.02); burst.stop(t + 1.5);
    };
    let knockTimer = 0;
    const knockLoop = () => { knock(); knockTimer = setTimeout(knockLoop, 7000 + Math.random() * 7000); };
    knockTimer = setTimeout(knockLoop, 2600);

    return {
      ctx, master,
      async on() {
        await ctx.resume();
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.8);
      },
      off() {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
        clearTimeout(knockTimer);
      }
    };
  };

  if (soundBtn) {
    soundBtn.addEventListener('click', async () => {
      const pressed = soundBtn.getAttribute('aria-pressed') === 'true';
      if (!audio) audio = buildAudio();
      if (!audio) { say('Questo browser non ha l\'audio'); return; }
      if (pressed) {
        audio.off();
        soundBtn.setAttribute('aria-pressed', 'false');
        if (soundLabel) soundLabel.textContent = 'Suono';
        soundBtn.title = 'Attiva il suono del banco';
      } else {
        await audio.on();
        soundBtn.setAttribute('aria-pressed', 'true');
        if (soundLabel) soundLabel.textContent = 'Suono on';
        soundBtn.title = 'Spegni il suono del banco';
      }
    });
  }

  /* a soft knock on the portafilter when a machine card is opened */
  window.Bellini.knock = () => {
    if (!audio || soundBtn.getAttribute('aria-pressed') !== 'true') return;
    const { ctx, master } = audio;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator(); osc.type = 'triangle'; osc.frequency.setValueAtTime(200, t);
    osc.frequency.exponentialRampToValueAtTime(80, t + 0.08);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.13, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    osc.connect(g).connect(master); osc.start(t); osc.stop(t + 0.2);
  };
})();
