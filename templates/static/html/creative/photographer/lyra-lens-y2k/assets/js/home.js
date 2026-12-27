/* ==========================================================================
   LYRA & LENS — home.js
   4-plane hero parallax + pointer tilt, viewfinder clock, and the
   Voronoi crack-seam flash/ambient compare.
   ========================================================================== */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = document.querySelector('[data-hero]');
  var ticking = false;
  var pointerX = 0, pointerY = 0;
  var targetX = 0, targetY = 0;

  /* -------------------------------------------------- hero depth fields --- */
  function applyScroll() {
    if (!hero) return;
    var y = window.scrollY || window.pageYOffset || 0;
    hero.style.setProperty('--sy', String(Math.min(y, 1400)));
    ticking = false;
  }

  function onScroll() {
    if (ticking || reduced) return;
    ticking = true;
    window.requestAnimationFrame(applyScroll);
  }

  function tiltLoop() {
    if (!hero) return;
    pointerX += (targetX - pointerX) * 0.08;
    pointerY += (targetY - pointerY) * 0.08;
    hero.style.setProperty('--px', pointerX.toFixed(4));
    hero.style.setProperty('--py', pointerY.toFixed(4));
    if (Math.abs(targetX - pointerX) > 0.001 || Math.abs(targetY - pointerY) > 0.001) {
      window.requestAnimationFrame(tiltLoop);
    } else {
      hero.style.setProperty('--px', targetX.toFixed(4));
      hero.style.setProperty('--py', targetY.toFixed(4));
    }
  }
  window.__tiltLoop = tiltLoop;

  if (hero && !reduced) {
    applyScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    hero.addEventListener('pointermove', function (e) {
      var rect = hero.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, targetX));
      targetY = Math.max(-1, Math.min(1, targetY));
      window.requestAnimationFrame(tiltLoop);
    }, { passive: true });
    hero.addEventListener('pointerleave', function () {
      targetX = 0; targetY = 0;
      window.requestAnimationFrame(tiltLoop);
    }, { passive: true });
  }

  /* ------------------------------------------------------ viewfinder clock */
  var clockEls = document.querySelectorAll('[data-clock]');
  var framesEl = document.querySelector('[data-frames]');
  var frameCount = 412;

  function pad(n, w) {
    var s = String(n);
    while (s.length < w) s = '0' + s;
    return s;
  }

  function tickClock() {
    if (!clockEls.length) return;
    var d = new Date();
    var stamp = pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2) + ':' + pad(d.getSeconds(), 2);
    Array.prototype.forEach.call(clockEls, function (el) { el.textContent = stamp; });
  }
  if (clockEls.length) {
    tickClock();
    window.setInterval(tickClock, 1000);
  }

  if (framesEl) {
    framesEl.textContent = pad(frameCount, 4);
    if (!reduced) {
      window.addEventListener('scroll', function () {
        var add = Math.floor((window.scrollY || 0) / 60);
        framesEl.textContent = pad(frameCount + add, 4);
      }, { passive: true });
    }
  }

  /* ----------------------------------------------- Voronoi crack compare --- */
  var frame = document.querySelector('[data-compare]');
  if (!frame) return;

  var ambient = frame.querySelector('.compare__layer--ambient');
  var crack = frame.querySelector('.compare__crack');
  var handle = frame.querySelector('.compare__handle');
  var readout = document.querySelector('[data-cmp-readout]');
  var flashCount = document.querySelector('[data-cmp-flash]');
  var ambientCount = document.querySelector('[data-cmp-ambient]');

  // Deterministic shard boundary: angular segments, not a smooth wave.
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var rand = mulberry32(19982000);
  var SEGMENTS = 9;
  var base = [];
  for (var i = 0; i <= SEGMENTS; i++) {
    var y = (i / SEGMENTS) * 100;
    var jitter = (rand() - 0.5) * 7.5;
    if (i === 3 || i === 6) jitter += (rand() > 0.5 ? 5.2 : -4.4);
    base.push({ y: y, dx: jitter });
  }

  var value = 46; // percent

  function build(v) {
    var centre = (v / 100) * 100;
    var pts = base.map(function (p) {
      var x = centre + p.dx;
      x = Math.max(2.5, Math.min(97, x));
      return { x: x, y: p.y };
    });
    var down = pts.map(function (p) { return p.x.toFixed(2) + '% ' + p.y.toFixed(2) + '%'; }).join(',');
    var up = pts.slice().reverse().map(function (p) {
      return (p.x + 0.22).toFixed(2) + '% ' + p.y.toFixed(2) + '%';
    }).join(',');
    return {
      ambient: 'polygon(0% 0%,' + down + ',0% 100%)',
      crack: 'polygon(' + down + ',' + up + ')'
    };
  }

  function render(v) {
    value = Math.max(4, Math.min(96, v));
    var paths = build(value);
    ambient.style.clipPath = paths.ambient;
    ambient.style.webkitClipPath = paths.ambient;
    if (crack) crack.style.clipPath = paths.crack;
    if (handle) handle.style.left = value.toFixed(2) + '%';
    var rounded = Math.round(value);
    var ambientPct = 100 - rounded;
    if (readout) readout.textContent = rounded + '% flash / ' + ambientPct + '% ambient';
    if (frame.setAttribute) {
      frame.setAttribute('aria-valuenow', String(rounded));
      frame.setAttribute('aria-valuetext', rounded + ' percent flash, ' + ambientPct + ' percent ambient');
    }
    if (flashCount) flashCount.textContent = rounded + '%';
    if (ambientCount) ambientCount.textContent = ambientPct + '%';
  }

  var dragging = false;

  function fromClientX(clientX) {
    var rect = frame.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }

  frame.addEventListener('pointerdown', function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true;
    frame.classList.add('is-dragging');
    if (frame.setPointerCapture) {
      try { frame.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
    render(fromClientX(e.clientX));
    e.preventDefault();
  });

  frame.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    render(fromClientX(e.clientX));
  });

  function endDrag() {
    dragging = false;
    frame.classList.remove('is-dragging');
  }
  frame.addEventListener('pointerup', endDrag);
  frame.addEventListener('pointercancel', endDrag);
  frame.addEventListener('lostpointercapture', endDrag);

  frame.addEventListener('click', function (e) {
    if (e.detail === 0) return; // keyboard-generated clicks handled below
    render(fromClientX(e.clientX));
  });

  frame.addEventListener('keydown', function (e) {
    var step = e.shiftKey ? 10 : 2;
    var next = value;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = value - step;
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = value + step;
    else if (e.key === 'Home') next = 4;
    else if (e.key === 'End') next = 96;
    else if (e.key === 'PageDown') next = value - 10;
    else if (e.key === 'PageUp') next = value + 10;
    else return;
    e.preventDefault();
    render(next);
  });

  render(value);

  /* drag the whole frame is the only control here; expose for tests */
  window.__compare = { render: render, value: function () { return value; } };
})();
