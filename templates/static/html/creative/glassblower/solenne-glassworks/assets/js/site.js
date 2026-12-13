/* Solenne Glassworks — shared behaviour: drawer, toasts, glass-harmonica audio. */
(function () {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------------- drawer ---------------- */
  const burger = $('[data-burger]');
  const drawer = $('[data-drawer]');
  let lastFocus = null;

  function drawerOpen() {
    return drawer && drawer.classList.contains('is-on');
  }

  function setDrawer(open) {
    if (!drawer || !burger) return;
    drawer.classList.toggle('is-on', open);
    drawer.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('is-locked', open);
    if (open) {
      lastFocus = document.activeElement;
      const first = drawer.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    } else if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus({ preventScroll: true });
    }
  }

  if (burger && drawer) {
    burger.addEventListener('click', () => setDrawer(!drawerOpen()));
    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) setDrawer(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawerOpen()) setDrawer(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980 && drawerOpen()) setDrawer(false);
    });
  }

  /* ---------------- toasts ---------------- */
  function toast(label, text, opts) {
    const host = $('[data-toasts]');
    if (!host) return null;
    const options = opts || {};
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');

    const lab = document.createElement('p');
    lab.className = 'toast__label';
    lab.textContent = label;
    const msg = document.createElement('p');
    msg.className = 'toast__text';
    msg.textContent = text;
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'toast__close';
    close.setAttribute('aria-label', 'Dismiss notification');
    close.textContent = '×';

    el.appendChild(lab);
    el.appendChild(msg);
    el.appendChild(close);
    host.appendChild(el);

    let timer = 0;
    const remove = () => {
      if (el.classList.contains('is-out')) return;
      el.classList.add('is-out');
      setTimeout(() => el.remove(), 320);
    };
    close.addEventListener('click', remove);
    timer = setTimeout(remove, options.timeout || 4800);
    el.addEventListener('mouseenter', () => clearTimeout(timer));
    el.addEventListener('mouseleave', () => { timer = setTimeout(remove, 1600); });
    return el;
  }

  /* ---------------- glass harmonica + burner ---------------- */
  const audioBtn = $('[data-audio]');
  let ctx = null;
  let master = null;
  let built = false;
  let soundOn = false;
  let voices = [];
  let burner = null;

  function buildGraph() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const notes = [523.25, 587.33, 659.25, 783.99, 880];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const gain = ctx.createGain();
      gain.gain.value = 0.016;
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.1 + i * 0.037;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.007;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      osc.connect(gain);
      gain.connect(master);
      osc.start();
      lfo.start();
      voices.push(osc, lfo);
    });

    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.32;
    burner = ctx.createBufferSource();
    burner.buffer = buf;
    burner.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 880;
    band.Q.value = 0.7;
    const low = ctx.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.value = 2400;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.045;
    burner.connect(band);
    band.connect(low);
    low.connect(noiseGain);
    noiseGain.connect(master);
    burner.start();
    built = true;
    return true;
  }

  function setSound(on) {
    if (!built && !buildGraph()) {
      toast('Audio', 'This browser has no Web Audio output.');
      return false;
    }
    soundOn = on;
    audioBtn.setAttribute('aria-pressed', String(on));
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(on ? 0.9 : 0, now, 0.18);
    if (on && ctx.state === 'suspended') ctx.resume();
    return true;
  }

  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      const next = audioBtn.getAttribute('aria-pressed') !== 'true';
      if (!setSound(next)) return;
      if (next) toast('Glass harmonica', 'Five tuned rods and a burner at quarter flow. Press Sound again to silence the bench.');
      else toast('Bench quiet', 'Glass harmonica and burner stopped.');
    });
  }

  window.addEventListener('pagehide', () => {
    if (ctx && ctx.state === 'running') ctx.suspend();
  });

  window.SG = {
    toast,
    sound: {
      isOn: () => soundOn,
      state: () => (ctx ? ctx.state : 'none'),
      set: setSound
    },
    drawer: { open: () => setDrawer(true), close: () => setDrawer(false), isOpen: drawerOpen }
  };
})();
