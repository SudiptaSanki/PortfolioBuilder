/* Kestrel & Loom — home stage: pointer tilt on the cut-out, scroll lift. */
(function () {
  'use strict';
  var stage = document.querySelector('[data-stage]');
  if (!stage) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)');

  var set = function (mx, my) {
    stage.style.setProperty('--mx', mx.toFixed(3));
    stage.style.setProperty('--my', my.toFixed(3));
    stage.style.setProperty('--rx', (-my * 5).toFixed(2) + 'deg');
    stage.style.setProperty('--ry', (mx * 7).toFixed(2) + 'deg');
  };

  if (fine.matches && !reduced.matches) {
    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    }, { passive: true });
    stage.addEventListener('pointerleave', function () { set(0, 0); });
    stage.addEventListener('blur', function () { set(0, 0); });
  }

  if (!reduced.matches) {
    var tick = false;
    var lift = function () {
      tick = false;
      var y = Math.min(window.scrollY * 0.13, 150);
      stage.style.setProperty('--sy', y.toFixed(1));
    };
    window.addEventListener('scroll', function () {
      if (!tick) { tick = true; window.requestAnimationFrame(lift); }
    }, { passive: true });
    lift();
  }

  /* keeps the tilt honest when the pointer leaves during a resize */
  window.addEventListener('resize', function () { set(0, 0); });
})();
