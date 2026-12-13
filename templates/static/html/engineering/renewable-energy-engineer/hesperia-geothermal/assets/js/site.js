/* Hesperia Geothermal — shared behaviour
   clock · header · drawer · reveal · toasts · steam/turbine audio */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- clock ---------- */
  function tick() {
    var now = new Date();
    var hh = String(now.getUTCHours()).padStart(2, '0');
    var mm = String(now.getUTCMinutes()).padStart(2, '0');
    var ss = String(now.getUTCSeconds()).padStart(2, '0');
    $$('[data-utc]').forEach(function (el) { el.textContent = hh + ':' + mm + ':' + ss; });
  }
  tick();
  setInterval(tick, 1000);
  $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- header ---------- */
  var head = $('[data-head]');
  if (head) {
    var onScroll = function () { head.classList.toggle('is-scrolled', window.scrollY > 12); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- drawer ---------- */
  var drawer = $('[data-drawer]');
  var burger = $('[data-burger]');
  var backdrop = $('[data-backdrop]');
  var lastFocus = null;

  function openDrawer() {
    if (!drawer || !burger) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    if (backdrop) backdrop.classList.add('is-on');
    var close = $('[data-drawer-close]', drawer);
    if (close) close.focus({ preventScroll: true });
  }
  function closeDrawer() {
    if (!drawer || !burger) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    if (backdrop) backdrop.classList.remove('is-on');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  if (burger) {
    burger.addEventListener('click', function () {
      if (drawer && drawer.classList.contains('is-open')) closeDrawer(); else openDrawer();
    });
  }
  $$('[data-drawer-close]').forEach(function (b) { b.addEventListener('click', closeDrawer); });
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  if (drawer) $$('a', drawer).forEach(function (a) { a.addEventListener('click', closeDrawer); });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1080 && drawer && drawer.classList.contains('is-open')) closeDrawer();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) closeDrawer();
  });

  /* ---------- reveal ---------- */
  var reveals = $$('[data-reveal]');
  if (reveals.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
      reveals.forEach(function (el, i) {
        el.style.setProperty('--d', ((i % 4) * 70) + 'ms');
        io.observe(el);
      });
    }
  }

  /* ---------- toasts ---------- */
  var host = document.createElement('div');
  host.className = 'toasts';
  host.setAttribute('data-toasts', '');
  host.setAttribute('aria-live', 'polite');
  document.body.appendChild(host);

  var MESSAGES = {
    sample: { title: 'Enthalpy sample logged', body: 'Well HE-09 at 2,094 m: 1,286 kJ/kg, 337.4 °C. Added to the 06:00 assay.', tone: 'cyan' },
    sync: { title: 'Grid sync requested', body: 'National control has your ramp to 18.4 MWe. Answer expected inside four minutes.', tone: 'magenta' },
    page: { title: 'Night operator paged', body: 'Sigrún in the control room will reply on channel 3, usually under six minutes.', tone: 'cyan' },
    audioOn: { title: 'Steam valve open', body: 'Turbine drone and valve hiss are synthesised in the browser. Nothing streams.', tone: 'cyan' },
    audioOff: { title: 'Valve closed', body: 'The audio graph is suspended until you open it again.', tone: 'cyan' },
    hold: { title: 'Window held', body: 'Dispatch slot held for 20 minutes while you finish the request.', tone: 'magenta' },
    add: { title: 'Added to requisition', body: 'The part is queued for the next field spares run. You can remove it in Dispatch.', tone: 'magenta' },
    copy: { title: 'Coordinates copied', body: '64.4033 N, 21.1456 W. Paste them into any rig scheduler.', tone: 'cyan' },
    saved: { title: 'Watch set', body: 'You will get one email the next time this string drops below 118 bar.', tone: 'cyan' },
    replay: { title: 'Log rewound', body: 'Replaying the seismic column from 0 m at 40 characters per second.', tone: 'cyan' },
    reset: { title: 'Filters cleared', body: 'All sixteen parts are back in the rack.', tone: 'cyan' },
    error: { title: 'A few fields still open', body: 'Check the marked fields. Nothing has been sent.', tone: 'warn' },
    sent: { title: 'Dispatch request lodged', body: 'Reference HG-2411-084. The field office answers within one working day.', tone: 'magenta' }
  };

  var ICONS = {
    cyan: '<svg class="toast__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M10 2.5c3.2 4.1 5.4 6.6 5.4 9.4A5.4 5.4 0 0 1 10 17.4a5.4 5.4 0 0 1-5.4-5.5c0-2.8 2.2-5.3 5.4-9.4Z"/></svg>',
    magenta: '<svg class="toast__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m3.5 10.5 4.2 4.2 8.8-9"/></svg>',
    warn: '<svg class="toast__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M10 3.2 18 17H2Z"/><path d="M10 8v4M10 14.2v.2"/></svg>'
  };

  function timeStamp() {
    var d = new Date();
    return String(d.getUTCHours()).padStart(2, '0') + ':' + String(d.getUTCMinutes()).padStart(2, '0') + ' UTC · logged';
  }

  function toast(opts) {
    var o = typeof opts === 'string' ? (MESSAGES[opts] || { title: opts }) : (opts || {});
    var tone = o.tone || 'cyan';
    var el = document.createElement('div');
    el.className = 'toast toast--' + tone;
    el.setAttribute('role', 'status');
    el.innerHTML = (ICONS[tone] || ICONS.cyan) +
      '<div><p class="toast__title"></p><p class="toast__body"></p><p class="toast__time">' + timeStamp() + '</p></div>' +
      '<button class="toast__x" type="button" aria-label="Dismiss notification"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13"/></svg></button>';
    $('.toast__title', el).textContent = o.title || 'Notice';
    $('.toast__body', el).textContent = o.body || '';
    host.appendChild(el);
    while (host.children.length > 3) host.removeChild(host.firstElementChild);

    var timer = null;
    var ttl = o.ttl || 5400;
    var dismiss = function () {
      if (!el.parentNode) return;
      clearTimeout(timer);
      el.classList.remove('is-in');
      el.classList.add('is-out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 420);
    };
    $('.toast__x', el).addEventListener('click', dismiss);
    el.addEventListener('mouseenter', function () { clearTimeout(timer); });
    el.addEventListener('mouseleave', function () { timer = setTimeout(dismiss, 2400); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('is-in'); }); });
    timer = setTimeout(dismiss, ttl);
    return el;
  }

  $$('[data-toast-trigger]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-toast') || 'page';
      var base = MESSAGES[key] || {};
      toast({
        title: btn.getAttribute('data-toast-title') || base.title,
        body: btn.getAttribute('data-toast-body') || base.body,
        tone: btn.getAttribute('data-toast-tone') || base.tone || 'cyan'
      });
    });
  });

  /* ---------- audio: steam valve + turbine drone ---------- */
  var audioOn = false;
  var ctx = null;
  var master = null;
  var hissGain = null;
  var droneGain = null;
  var noiseSrc = null;
  var lfo = null;
  var audioBtns = $$('[data-audio]');

  function noiseBuffer(c) {
    var len = Math.floor(c.sampleRate * 3);
    var buf = c.createBuffer(1, len, c.sampleRate);
    var data = buf.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    return buf;
  }

  function buildAudio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);

    /* valve hiss: looped brown noise through a band pass, slowly breathing */
    noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuffer(ctx);
    noiseSrc.loop = true;
    var bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1400;
    bp.Q.value = 0.65;
    var hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 380;
    hissGain = ctx.createGain();
    hissGain.gain.value = 0.085;
    noiseSrc.connect(bp);
    bp.connect(hp);
    hp.connect(hissGain);
    hissGain.connect(master);
    noiseSrc.start(0);

    lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    var lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.032;
    lfo.connect(lfoGain);
    lfoGain.connect(hissGain.gain);
    lfo.start(0);

    /* turbine drone: detuned saw pair + sub, low-passed */
    droneGain = ctx.createGain();
    droneGain.gain.value = 0.055;
    var lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 420;
    lp.Q.value = 0.9;
    droneGain.connect(lp);
    lp.connect(master);

    [48, 48.7, 96.4].forEach(function (f, i) {
      var osc = ctx.createOscillator();
      osc.type = i === 2 ? 'sine' : 'sawtooth';
      osc.frequency.value = f;
      var g = ctx.createGain();
      g.gain.value = i === 2 ? 0.5 : 0.28;
      osc.connect(g);
      g.connect(droneGain);
      osc.start(0);
    });

    /* blade-pass whine */
    var whine = ctx.createOscillator();
    whine.type = 'triangle';
    whine.frequency.value = 1180;
    var wg = ctx.createGain();
    wg.gain.value = 0.006;
    whine.connect(wg);
    wg.connect(master);
    whine.start(0);
    return true;
  }

  function setAudio(on, quiet) {
    audioOn = on;
    audioBtns.forEach(function (b) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    try {
      if (on) {
        if (!ctx && !buildAudio()) { audioOn = false; return; }
        if (ctx.state === 'suspended') ctx.resume();
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.5);
        if (!quiet) toast('audioOn');
      } else {
        if (ctx && master) {
          master.gain.cancelScheduledValues(ctx.currentTime);
          master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
        }
        if (!quiet) toast('audioOff');
      }
    } catch (err) {
      audioOn = false;
      audioBtns.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    }
  }

  audioBtns.forEach(function (btn) {
    btn.addEventListener('click', function () { setAudio(!audioOn); });
  });

  /* ---------- small utilities ---------- */
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function pad(n, len) { return String(n).padStart(len || 2, '0'); }

  window.Hesperia = {
    toast: toast,
    reduced: reduced,
    clamp: clamp,
    lerp: lerp,
    pad: pad,
    audio: {
      toggle: function (on) { setAudio(typeof on === 'boolean' ? on : !audioOn); },
      get state() { return audioOn ? 'on' : 'off'; }
    },
    drawer: { open: openDrawer, close: closeDrawer }
  };
})();
