/* Kintsugi Audio — shell: header drawer, reveal, toasts, and the filament audio engine. */
(function () {
  'use strict';

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- year ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  /* ---------- drawer ---------- */
  const menu = $('.menu');
  const drawer = $('.drawer');
  let lastFocus = null;

  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    if (menu) menu.setAttribute('aria-expanded', String(open));
    if (drawer) drawer.setAttribute('aria-hidden', String(!open));
    if (open) {
      lastFocus = document.activeElement;
      const first = drawer && drawer.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus({ preventScroll: true });
    }
  }
  if (menu) menu.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
  if (drawer) {
    drawer.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
    drawer.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const items = $$('a, button', drawer).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) setNav(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && document.body.classList.contains('nav-open')) setNav(false);
  });
  if (drawer) drawer.setAttribute('aria-hidden', 'true');

  /* ---------- reveal ---------- */
  const revealTargets = $$('[data-reveal]');
  if (revealTargets.length) {
    if (reduced() || !('IntersectionObserver' in window)) {
      revealTargets.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealTargets.forEach((el) => io.observe(el));
      setTimeout(() => revealTargets.forEach((el) => el.classList.add('is-in')), 2800);
    }
  }

  /* ---------- toasts ---------- */
  let toastBox = $('.toasts');
  if (!toastBox) {
    toastBox = document.createElement('div');
    toastBox.className = 'toasts';
    toastBox.setAttribute('role', 'status');
    toastBox.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastBox);
  }
  function toast(title, note) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = '<span class="toast__body"><b></b><span></span></span><button class="toast__x" type="button" aria-label="Dismiss">✕</button>';
    el.querySelector('b').textContent = title;
    el.querySelector('.toast__body span').textContent = note || '';
    toastBox.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-in'));
    const close = () => {
      el.classList.remove('is-in');
      el.classList.add('is-out');
      setTimeout(() => el.remove(), 300);
    };
    el.querySelector('.toast__x').addEventListener('click', close);
    setTimeout(close, 4200);
    while (toastBox.children.length > 3) toastBox.firstElementChild.remove();
  }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => legacyCopy(text));
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (err) { return false; }
  }

  /* ---------- filament audio: a warm, slightly overdriven tube chord ---------- */
  const TONES = [
    { f: 110.00, g: 0.50, d: -4 },   // A2
    { f: 164.81, g: 0.34, d: 3 },    // E3
    { f: 220.00, g: 0.26, d: -2 },   // A3
    { f: 277.18, g: 0.19, d: 4 },    // C#4
    { f: 415.30, g: 0.12, d: -3 },   // G#4
    { f: 493.88, g: 0.08, d: 5 }     // B4
  ];
  const AudioEngine = {
    ctx: null, master: null, analyser: null, oscs: [], lfo: null, raf: 0,
    playing: false,
    curve(k) {
      const n = 1024, curve = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / (n - 1) - 1;
        curve[i] = Math.tanh(x * k) / Math.tanh(k);
      }
      return curve;
    },
    start() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      if (!this.ctx) {
        this.ctx = new Ctx();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0;
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 256;
        this.analyser.smoothingTimeConstant = 0.75;
        this.master.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);
      }
      const ctx = this.ctx;
      if (ctx.state === 'suspended') ctx.resume();

      const mix = ctx.createGain();
      mix.gain.value = 0.22;
      const shaper = ctx.createWaveShaper();
      shaper.curve = this.curve(2.8);
      shaper.oversample = '2x';
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 1500; lp.Q.value = 0.5;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass'; hp.frequency.value = 40;
      mix.connect(shaper); shaper.connect(lp); lp.connect(hp); hp.connect(this.master);

      const now = ctx.currentTime;
      this.oscs = TONES.map((t) => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.value = t.f;
        osc.detune.value = t.d;
        const g = ctx.createGain();
        g.gain.value = 0;
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(t.g, now + 1.6);
        osc.connect(g); g.connect(mix);
        osc.start(now);
        return { osc, g };
      });

      // slow filament tremolo
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 0.006;
      lfo.connect(lfoGain); lfoGain.connect(this.master.gain);
      lfo.start(now);
      this.lfo = lfo;

      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(this.master.gain.value, now);
      this.master.gain.linearRampToValueAtTime(0.085, now + 1.2);
      this.playing = true;
      this.bars(true);
      return true;
    },
    stop() {
      if (!this.ctx) return;
      const ctx = this.ctx, now = ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(this.master.gain.value, now);
      this.master.gain.linearRampToValueAtTime(0, now + 0.6);
      const oscs = this.oscs;
      setTimeout(() => {
        oscs.forEach(({ osc }) => { try { osc.stop(); osc.disconnect(); } catch (e) {} });
      }, 700);
      if (this.lfo) { try { this.lfo.stop(); this.lfo.disconnect(); } catch (e) {} this.lfo = null; }
      this.oscs = [];
      this.playing = false;
      this.bars(false);
    },
    toggle() {
      if (this.playing) { this.stop(); return false; }
      return this.start();
    },
    bars(on) {
      cancelAnimationFrame(this.raf);
      const bars = $$('.audio-toggle__bars span');
      bars.forEach((b) => { b.style.height = ''; });
      if (!on) return;
      const data = new Uint8Array(this.analyser.frequencyBinCount);
      const tick = () => {
        if (!this.playing) return;
        this.analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) { const v = (data[i] - 128) / 128; sum += v * v; }
        const rms = Math.sqrt(sum / data.length);
        bars.forEach((b, i) => {
          const boost = 1 - i * 0.14;
          b.style.height = clamp(3 + rms * 190 * boost, 3, 12).toFixed(1) + 'px';
        });
        this.raf = requestAnimationFrame(tick);
      };
      tick();
    }
  };

  function setAudioUI(on) {
    document.body.classList.toggle('is-audio', on);
    $$('[data-audio]').forEach((b) => {
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', on ? 'Filament on — click to silence' : 'Filament off — play a warm tube chord');
    });
  }
  $$('[data-audio]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const on = AudioEngine.toggle();
      setAudioUI(!!on);
      if (on) toast('Filament lit', 'A2 · E3 · A3 · C#4 · G#4 · B4 through a soft valve stage.');
    });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && AudioEngine.playing) { AudioEngine.stop(); setAudioUI(false); }
  });

  /* ---------- generic focus trap (sheets) ---------- */
  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    const items = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', container)
      .filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  window.KAUI = { $, $$, clamp, reduced, fine, toast, copy, setNav, trapFocus, AudioEngine, setAudioUI };
})();
