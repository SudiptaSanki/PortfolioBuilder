/* Riven Press — shared shell: navigation drawer, toasts, platen audio, small helpers. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------- toasts ---------------- */
  var bank = null;
  function toastHost() {
    if (bank && document.body.contains(bank)) return bank;
    bank = document.createElement('div');
    bank.className = 'toasts';
    bank.setAttribute('role', 'status');
    bank.setAttribute('aria-live', 'polite');
    bank.setAttribute('aria-atomic', 'false');
    document.body.appendChild(bank);
    return bank;
  }
  function toast(title, body, ms) {
    var host = toastHost();
    var el = document.createElement('div');
    el.className = 'toast';
    var icon = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style="flex:0 0 auto;margin-top:1px"><rect x="1" y="3" width="14" height="10" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M1 7h14M4 11h4" stroke="currentColor" stroke-width="1.1"/></svg>';
    el.innerHTML = icon +
      '<div class="t-body"><p class="t-title"></p><p class="t-msg"></p></div>' +
      '<button class="t-close" type="button" aria-label="Dismiss notice"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" stroke-width="1.3"/></svg></button>';
    el.querySelector('.t-title').textContent = title;
    el.querySelector('.t-msg').textContent = body;
    var close = function () {
      if (el.classList.contains('is-out')) return;
      el.classList.add('is-out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
    };
    el.querySelector('.t-close').addEventListener('click', close);
    host.appendChild(el);
    while (host.children.length > 3) host.removeChild(host.firstElementChild);
    setTimeout(close, ms || 4600);
    return el;
  }

  /* ---------------- platen audio ---------------- */
  var audio = { ctx: null, on: false, noise: null, dead: false };
  function ensureAudio() {
    if (audio.ctx || audio.dead) return audio.ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { audio.dead = true; return null; }
    try {
      audio.ctx = new AC();
    } catch (err) {
      audio.dead = true;
      return null;
    }
    if (audio.ctx.addEventListener) {
      audio.ctx.addEventListener('statechange', function () {
        if (audio.ctx && audio.ctx.state === 'closed') audio.dead = true;
      });
    }
    var ctx = audio.ctx;
    var len = Math.floor(ctx.sampleRate * 0.22);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    audio.noise = buf;
    return ctx;
  }
  function clack(strength) {
    if (!audio.on || audio.dead) return;
    var ctx = ensureAudio();
    if (!ctx) return;
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume().catch(function () {});
    var t = ctx.currentTime;
    var s = typeof strength === 'number' ? strength : 1;

    // paper slap: filtered noise
    var src = ctx.createBufferSource();
    src.buffer = audio.noise;
    var bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1650 - 320 * s;
    bp.Q.value = 0.9;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16 * s, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start(t);
    src.stop(t + 0.12);

    // platen weight: low thump
    var osc = ctx.createOscillator();
    var og = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(126, t);
    osc.frequency.exponentialRampToValueAtTime(58, t + 0.11);
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(0.2 * s, t + 0.008);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
    osc.connect(og).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.2);

    // metal ring from the chase
    var ping = ctx.createOscillator();
    var pg = ctx.createGain();
    ping.type = 'triangle';
    ping.frequency.setValueAtTime(2480, t + 0.004);
    pg.gain.setValueAtTime(0.0001, t);
    pg.gain.exponentialRampToValueAtTime(0.035 * s, t + 0.012);
    pg.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    ping.connect(pg).connect(ctx.destination);
    ping.start(t + 0.004);
    ping.stop(t + 0.3);
  }

  var SOUND_KEY = 'riven.platenSound';
  function setSound(on, opts) {
    audio.on = !!on;
    var btns = document.querySelectorAll('[data-sound-toggle]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', audio.on ? 'true' : 'false');
      var lbl = btns[i].querySelector('[data-sound-label]');
      if (lbl) lbl.textContent = audio.on ? 'Platen sound on' : 'Platen sound off';
    }
    try { localStorage.setItem(SOUND_KEY, audio.on ? '1' : '0'); } catch (e) {}
    if (audio.on && (!opts || !opts.silent)) {
      ensureAudio();
      clack(0.7);
    }
  }
  try {
    if (localStorage.getItem(SOUND_KEY) === '1') setSound(true, { silent: true });
  } catch (e) {}
  function wireSound() {
    var btns = document.querySelectorAll('[data-sound-toggle]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () { setSound(!audio.on); });
    }
  }

  /* ---------------- drawer ---------------- */
  function wireDrawer() {
    var drawer = document.querySelector('[data-drawer]');
    if (!drawer) return;
    var openBtn = document.querySelector('[data-menu-open]');
    var closeBtn = drawer.querySelector('[data-drawer-close]');
    var scrim = document.querySelector('[data-drawer-scrim]');
    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      drawer.setAttribute('data-open', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      if (scrim) scrim.setAttribute('data-open', 'true');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-locked');
      var first = drawer.querySelector('a, button');
      if (first) setTimeout(function () { first.focus(); }, 60);
    }
    function close() {
      drawer.setAttribute('data-open', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      if (scrim) scrim.setAttribute('data-open', 'false');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
      if (lastFocus) lastFocus.focus();
    }
    if (openBtn) openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (scrim) scrim.addEventListener('click', close);
    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.getAttribute('data-open') === 'true') close();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && drawer.getAttribute('data-open') === 'true') close();
    });
  }

  /* ---------------- helpers ---------------- */
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function pad(n, w) { var s = String(n); while (s.length < w) s = '0' + s; return s; }
  function fmt(n, d) { return Number(n).toFixed(d === undefined ? 2 : d); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  document.addEventListener('DOMContentLoaded', function () {
    wireSound();
    wireDrawer();
    var y = document.querySelectorAll('[data-year]');
    for (var i = 0; i < y.length; i++) procYear(y[i]);
    function procYear(el) { el.textContent = new Date().getFullYear(); }

    // reveal-on-scroll, opt-in
    if (!reduce.matches && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.setAttribute('data-inview', 'true');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -12% 0px' });
      document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
    } else {
      document.querySelectorAll('[data-reveal]').forEach(function (el) { el.setAttribute('data-inview', 'true'); });
    }
  });

  window.Riven = {
    toast: toast,
    clack: clack,
    soundOn: function () { return audio.on; },
    clamp: clamp,
    pad: pad,
    fmt: fmt,
    lerp: lerp,
    reduce: reduce
  };
})();
