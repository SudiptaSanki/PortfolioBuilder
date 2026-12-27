/* ==========================================================================
   home.js — 4-band accordion, 4-plane depth stage, contact-sheet rail
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = d.querySelector('[data-stage]');

  /* ---------------- accordion ---------------- */
  if (hero) {
    var bands = Array.prototype.slice.call(hero.querySelectorAll('.band'));
    var plates = Array.prototype.slice.call(hero.querySelectorAll('.plate'));
    var label = hero.querySelector('[data-plate-label]');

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
      if (!btn) return;
      btn.addEventListener('click', function () {
        setActive(band);
        if (window.SMsfx) window.SMsfx();
      });
      btn.addEventListener('focus', function () { setActive(band); });
      btn.addEventListener('keydown', function (e) {
        var k = e.key;
        var next = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') next = bands[(i + 1) % bands.length];
        else if (k === 'ArrowLeft' || k === 'ArrowUp') next = bands[(i - 1 + bands.length) % bands.length];
        else if (k === 'Home') next = bands[0];
        else if (k === 'End') next = bands[bands.length - 1];
        if (next) { e.preventDefault(); setActive(next, true); }
      });

      if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
        var t = null;
        band.addEventListener('pointerenter', function () {
          t = window.setTimeout(function () { setActive(band); }, 120);
        });
        band.addEventListener('pointerleave', function () {
          if (t) { window.clearTimeout(t); t = null; }
        });
      }
    });

    var start = hero.querySelector('.band.is-on') || bands[0];
    if (start) setActive(start);

    /* ---------------- pointer + scroll depth ---------------- */
    if (!reduce) {
      var raf = null;
      hero.addEventListener('pointermove', function (e) {
        if (raf) return;
        raf = window.requestAnimationFrame(function () {
          raf = null;
          var r = hero.getBoundingClientRect();
          var mx = ((e.clientX - r.left) / r.width) * 2 - 1;
          var my = ((e.clientY - r.top) / r.height) * 2 - 1;
          hero.style.setProperty('--mx', Math.max(-1, Math.min(1, mx)).toFixed(3));
          hero.style.setProperty('--my', Math.max(-1, Math.min(1, my)).toFixed(3));
        });
      });
      hero.addEventListener('pointerleave', function () {
        hero.style.setProperty('--mx', '0');
        hero.style.setProperty('--my', '0');
      });
      window.SMonScroll = function () {
        var r = hero.getBoundingClientRect();
        var p = Math.max(-0.5, Math.min(1.2, -r.top / (r.height || 1)));
        hero.style.setProperty('--sy', p.toFixed(3));
      };
    }
  }

  /* ---------------- contact sheet rail ---------------- */
  var rail = d.querySelector('[data-rail]');
  if (rail) {
    var prev = d.querySelector('[data-rail-prev]');
    var next = d.querySelector('[data-rail-next]');

    function step() { return Math.max(220, rail.clientWidth * 0.72); }
    function paint() {
      var max = rail.scrollWidth - rail.clientWidth - 2;
      if (prev) prev.disabled = rail.scrollLeft <= 2;
      if (next) next.disabled = rail.scrollLeft >= max;
    }
    if (prev) prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }); });
    if (next) next.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }); });
    rail.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', paint);
    paint();

    var down = false, startX = 0, startLeft = 0, moved = false;
    rail.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      down = true; moved = false;
      startX = e.clientX; startLeft = rail.scrollLeft;
      rail.classList.add('is-drag');
    });
    rail.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      rail.scrollLeft = startLeft - dx;
    });
    function endDrag() { down = false; rail.classList.remove('is-drag'); paint(); }
    rail.addEventListener('pointerup', endDrag);
    rail.addEventListener('pointercancel', endDrag);
    rail.addEventListener('pointerleave', function () { if (down) endDrag(); });
    rail.addEventListener('click', function (e) { if (moved) { e.preventDefault(); } }, true);
  }
})();
