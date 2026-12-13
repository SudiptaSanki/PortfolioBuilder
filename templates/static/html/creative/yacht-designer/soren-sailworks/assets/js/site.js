/* ==========================================================================
   Soren Sailworks — site.js
   Shared chrome: mobile drawer, sound (halyard clank + wind shear), toasts,
   scroll reveals, active nav state.
   ========================================================================== */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------ nav */
  var burger = document.querySelector(".burger");
  var drawer = document.querySelector(".drawer");
  var closeBtn = document.querySelector(".drawer__close");
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    if (burger) burger.setAttribute("aria-expanded", "true");
    document.body.classList.add("is-locked");
    var first = drawer.querySelector("a, button");
    if (first) first.focus({ preventScroll: true });
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    if (burger) burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  if (burger) burger.addEventListener("click", function () {
    if (drawer && drawer.classList.contains("is-open")) closeDrawer();
    else openDrawer();
  });
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrawer();
  });
  var wide = window.matchMedia("(min-width: 861px)");
  var onWide = function (m) { if (m.matches) closeDrawer(); };
  if (wide.addEventListener) wide.addEventListener("change", onWide);
  else if (wide.addListener) wide.addListener(onWide);

  /* ---------------------------------------------------------------- sound */
  var Sound = {
    enabled: false,
    ctx: null,
    master: null,
    windGain: null,
    windNodes: [],
    ready: false
  };

  function noiseBuffer(ctx, seconds) {
    var len = Math.floor(ctx.sampleRate * seconds);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      d[i] = last * 3.2;
    }
    return buf;
  }

  function buildWind() {
    var ctx = Sound.ctx;
    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx, 4);
    src.loop = true;
    var bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 620;
    bp.Q.value = 0.7;
    var lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 2400;
    var g = ctx.createGain();
    g.gain.value = 0;
    src.connect(bp).connect(lp).connect(g).connect(Sound.master);

    var lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    var lfoGain = ctx.createGain();
    lfoGain.gain.value = 260;
    lfo.connect(lfoGain).connect(bp.frequency);

    src.start();
    lfo.start();
    Sound.windGain = g;
    Sound.windNodes = [src, lfo];
  }

  function audioInit() {
    if (Sound.ctx) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    Sound.ctx = new AC();
    Sound.master = Sound.ctx.createGain();
    Sound.master.gain.value = 0.5;
    Sound.master.connect(Sound.ctx.destination);
    buildWind();
    Sound.ready = true;
  }

  function clank(strength) {
    if (!Sound.enabled || !Sound.ctx) return;
    var ctx = Sound.ctx;
    var t = ctx.currentTime;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5 * (strength || 1), t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    g.connect(Sound.master);

    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx, 0.12);
    var bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 2600;
    bp.Q.value = 1.4;
    src.connect(bp).connect(g);
    src.start(t);
    src.stop(t + 0.14);

    [523, 1187, 1971].forEach(function (f, i) {
      var o = ctx.createOscillator();
      o.type = i === 2 ? "triangle" : "sine";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.94, t + 0.22);
      var og = ctx.createGain();
      og.gain.setValueAtTime(0.12 / (i + 1), t);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(og).connect(Sound.master);
      o.start(t);
      o.stop(t + 0.32);
    });
  }

  function shear() {
    if (!Sound.enabled || !Sound.ctx) return;
    var ctx = Sound.ctx;
    var t = ctx.currentTime;
    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx, 1.1);
    var bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 2.2;
    bp.frequency.setValueAtTime(380, t);
    bp.frequency.exponentialRampToValueAtTime(2100, t + 0.85);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.16, t + 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
    src.connect(bp).connect(g).connect(Sound.master);
    src.start(t);
    src.stop(t + 1.05);
  }

  var sndBtns = document.querySelectorAll(".snd");
  Array.prototype.forEach.call(sndBtns, function (btn) {
    btn.addEventListener("click", function () {
      audioInit();
      Sound.enabled = !Sound.enabled;
      btn.setAttribute("aria-pressed", Sound.enabled ? "true" : "false");
      var label = btn.querySelector(".snd__t");
      if (label) label.textContent = Sound.enabled ? "Sound on" : "Sound off";
      Array.prototype.forEach.call(sndBtns, function (b) {
        if (b !== btn) {
          b.setAttribute("aria-pressed", Sound.enabled ? "true" : "false");
          var l = b.querySelector(".snd__t");
          if (l) l.textContent = Sound.enabled ? "Sound on" : "Sound off";
        }
        b.classList.toggle("is-live", Sound.enabled);
      });
      if (Sound.ctx && Sound.windGain) {
        var now = Sound.ctx.currentTime;
        Sound.windGain.gain.cancelScheduledValues(now);
        Sound.windGain.gain.setValueAtTime(Sound.windGain.gain.value, now);
        Sound.windGain.gain.linearRampToValueAtTime(Sound.enabled ? 0.055 : 0, now + 0.7);
        if (Sound.ctx.state === "suspended") Sound.ctx.resume();
      }
      if (Sound.enabled) {
        clank(0.9);
        setTimeout(shear, 160);
        toast("Sound on", "Halyard and wind shear are live. The toggle sits in the header on every page.", "ok");
      } else {
        toast("Sound off", "The rig is quiet again. No audio is loaded until you switch it back on.", "ok");
      }
    });
  });

  /* --------------------------------------------------------------- toasts */
  var toastWrap = document.querySelector(".toasts");
  if (!toastWrap) {
    toastWrap = document.createElement("div");
    toastWrap.className = "toasts";
    toastWrap.setAttribute("role", "status");
    toastWrap.setAttribute("aria-live", "polite");
    document.body.appendChild(toastWrap);
  }

  var toastCount = 0;
  function toast(title, msg, kind) {
    if (toastWrap.children.length >= 3) {
      var old = toastWrap.firstElementChild;
      old.parentNode.removeChild(old);
    }
    var el = document.createElement("div");
    el.className = "toast" + (kind === "warn" ? " toast--warn" : "");
    el.innerHTML =
      '<span class="toast__bar" aria-hidden="true"></span>' +
      '<div class="toast__body"><p class="toast__title"></p><p class="toast__msg"></p></div>' +
      '<button class="toast__x" type="button" aria-label="Dismiss notification">&times;</button>';
    el.querySelector(".toast__title").textContent = title;
    el.querySelector(".toast__msg").textContent = msg;
    toastWrap.appendChild(el);
    toastCount += 1;
    clank(0.5);

    var kill = function () {
      if (!el.parentNode) return;
      el.classList.add("is-out");
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 240);
    };
    el.querySelector(".toast__x").addEventListener("click", kill);
    setTimeout(kill, 5200);
  }

  /* --------------------------------------------------------------- reveal */
  var rvs = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && rvs.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    Array.prototype.forEach.call(rvs, function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + "ms";
      io.observe(el);
    });
  } else {
    Array.prototype.forEach.call(rvs, function (el) { el.classList.add("is-in"); });
  }

  /* ------------------------------------------------------------- helpers */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // 0..1 progress of an element scrolling through the viewport (sticky stage)
  function scrollProgress(section) {
    var r = section.getBoundingClientRect();
    var total = r.height - window.innerHeight;
    if (total <= 0) return r.top < 0 ? 1 : 0;
    return clamp(-r.top / total, 0, 1);
  }

  window.Soren = {
    toast: toast,
    clank: clank,
    shear: shear,
    clamp: clamp,
    scrollProgress: scrollProgress,
    reduceMotion: function () { return reduce.matches; }
  };

  /* year */
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
