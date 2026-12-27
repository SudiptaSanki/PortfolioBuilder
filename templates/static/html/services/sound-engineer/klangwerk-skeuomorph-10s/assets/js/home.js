/* ==========================================================================
   home.js — 4-band horizontal accordion + 4-plane depth stage
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = d.querySelector('[data-stage]');
  if (!hero) return;

  var bands = Array.prototype.slice.call(hero.querySelectorAll('.band'));
  var plates = Array.prototype.slice.call(hero.querySelectorAll('.plate'));
  var label = hero.querySelector('[data-plate-label]');
  var keyboardMode = false;
  var hoverTimer = null;

  function setActive(band, moveFocus) {
    if (!band) return;
    var id = band.getAttribute('data-band');
    hero.setAttribute('data-active', id);
    bands.forEach(function (b) {
      var on = b === band;
      b.classList.toggle('is-on', on);
      var btn = b.querySelector('.band-btn');
      var body = b.querySelector('.band-body');
      if (btn) btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (body) {
        body.setAttribute('aria-hidden', on ? 'false' : 'true');
        if ('inert' in body) body.inert = !on;
        Array.prototype.forEach.call(body.querySelectorAll('a,button'), function (el) {
          if (on) el.removeAttribute('tabindex'); else el.setAttribute('tabindex', '-1');
        });
      }
    });
    plates.forEach(function (p) {
      p.setAttribute('data-on', p.getAttribute('data-plate') === id ? 'true' : 'false');
    });
    if (label) label.textContent = band.getAttribute('data-label') || '';
    if (moveFocus) {
      var btn = band.querySelector('.band-btn');
      if (btn) btn.focus();
    }
  }

  bands.forEach(function (band, i) {
    var btn = band.querySelector('.band-btn');
    var body = band.querySelector('.band-body');
    if (body) {
      body.setAttribute('aria-hidden', band.classList.contains('is-on') ? 'false' : 'true');
      if ('inert' in body) body.inert = !band.classList.contains('is-on');
    }
    if (!btn) return;
    btn.addEventListener('click', function () { setActive(band); });
    btn.addEventListener('focus', function () {
      if (!band.classList.contains('is-on')) setActive(band);
    });
    btn.addEventListener('keydown', function (e) {
      keyboardMode = true;
      if (hoverTimer) { window.clearTimeout(hoverTimer); hoverTimer = null; }
      var k = e.key;
      var next = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') next = bands[(i + 1) % bands.length];
      else if (k === 'ArrowLeft' || k === 'ArrowUp') next = bands[(i - 1 + bands.length) % bands.length];
      else if (k === 'Home') next = bands[0];
      else if (k === 'End') next = bands[bands.length - 1];
      if (next) { e.preventDefault(); setActive(next, true); }
    });

    if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      band.addEventListener('pointerenter', function () {
        if (window.innerWidth <= 760 || keyboardMode) return;
        if (hoverTimer) window.clearTimeout(hoverTimer);
        hoverTimer = window.setTimeout(function () {
          hoverTimer = null;
          if (!keyboardMode && !band.classList.contains('is-on')) setActive(band);
        }, 110);
      });
      band.addEventListener('pointerleave', function () {
        if (hoverTimer) { window.clearTimeout(hoverTimer); hoverTimer = null; }
      });
    }
  });

  var start = hero.querySelector('.band.is-on') || bands[0];
  if (start) setActive(start);

  /* ---------------- pointer + scroll depth ---------------- */
  function setScroll() {
    var r = hero.getBoundingClientRect();
    var p = Math.max(-0.5, Math.min(1.2, -r.top / (r.height || 1)));
    hero.style.setProperty('--sy', p.toFixed(3));
  }
  if (!reduce) {
    var raf = null;
    hero.addEventListener('pointermove', function (e) {
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        raf = null;
        keyboardMode = false;
        var r = hero.getBoundingClientRect();
        var mx = ((e.clientX - r.left) / r.width) * 2 - 1;
        var my = ((e.clientY - r.top) / r.height) * 2 - 1;
        hero.style.setProperty('--px', Math.max(-1, Math.min(1, mx)).toFixed(3));
        hero.style.setProperty('--py', Math.max(-1, Math.min(1, my)).toFixed(3));
      });
    });
    hero.addEventListener('pointerleave', function () {
      hero.style.setProperty('--px', '0');
      hero.style.setProperty('--py', '0');
    });
    window.KWonScroll = setScroll;
    setScroll();
  } else {
    hero.style.setProperty('--sy', '0');
  }
})();
