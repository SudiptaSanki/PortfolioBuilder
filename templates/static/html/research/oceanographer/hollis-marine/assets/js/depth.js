/* Hollis Marine — pour-scroll continental shelf depth meter (0 → 400 m) */
(function () {
  'use strict';

  var section = document.getElementById('depth');
  if (!section) return;

  var depthEl = section.querySelector('[data-depth]');
  var zoneEl = section.querySelector('[data-zone]');
  var fill = section.querySelector('.pour-fill');
  var water = section.querySelector('.pour-water');
  var probe = section.querySelector('.pour-probe');
  var chapters = Array.prototype.slice.call(section.querySelectorAll('.depth-chapter'));
  var tickNow = section.querySelector('[data-tick-now]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var zones = [
    { end: 50, name: 'Surface layer' },
    { end: 120, name: 'Shelf floor' },
    { end: 200, name: 'Shelf break' },
    { end: 400, name: 'The slope' }
  ];

  var current = -1;
  var raf = null;

  function update() {
    raf = null;
    var rect = section.getBoundingClientRect();
    var span = section.offsetHeight - window.innerHeight;
    var p = span > 0 ? (-rect.top) / span : 0;
    p = Math.max(0, Math.min(1, p));

    var depth = Math.round(p * 400);
    if (depthEl) depthEl.textContent = String(depth).padStart(3, '0');
    if (fill) fill.style.height = (p * 100) + '%';
    if (water) water.style.height = (p * 100) + '%';
    if (probe) probe.style.top = (p * 100) + '%';
    if (tickNow) {
      tickNow.style.top = (p * 100) + '%';
      tickNow.textContent = String(depth).padStart(3, '0') + ' m';
    }

    var zi = zones.length - 1;
    for (var i2 = 0; i2 < zones.length; i2++) {
      if (depth < zones[i2].end) { zi = i2; break; }
    }
    if (zoneEl) zoneEl.textContent = zones[zi].name;

    if (zi !== current) {
      current = zi;
      chapters.forEach(function (ch, idx) {
        var active = idx === zi;
        ch.classList.toggle('is-active', active);
        ch.setAttribute('aria-hidden', String(!active));
        if (active) ch.removeAttribute('inert'); else ch.setAttribute('inert', '');
      });
    }
  }

  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(update);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();

  /* keyboard fallback: arrow keys nudge the page while the section is pinned */
  section.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      var rect = section.getBoundingClientRect();
      if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
        e.preventDefault();
        window.scrollBy({ top: e.key === 'ArrowDown' ? 120 : -120, behavior: reduce ? 'auto' : 'smooth' });
      }
    }
  });

  /* keep the chapters reachable for screen readers */
  chapters.forEach(function (ch, idx) {
    ch.setAttribute('aria-hidden', String(idx !== 0));
    if (idx !== 0) ch.setAttribute('inert', '');
  });
})();
