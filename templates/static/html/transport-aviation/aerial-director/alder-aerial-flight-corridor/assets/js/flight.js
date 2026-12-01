/* Alder Flight — pinned flight corridor.
   Scroll progress drives every layer at its own rate: sky 0.10x, ridge 0.25x,
   cloud deck 0.50x, the aircraft on its own climb path, foreground wisps 1.15x.
   Everything is transformed with rAF-smoothed values, and the whole effect
   yields to a composed still frame under prefers-reduced-motion. */
(function () {
  'use strict';

  var section = document.querySelector('[data-flight]');
  if (!section) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;

  var stage = section.querySelector('[data-stage]');
  var plane = section.querySelector('[data-plane]');
  var layers = {
    sky: section.querySelector('[data-layer="sky"]'),
    ridge: section.querySelector('[data-layer="ridge"]'),
    deck: section.querySelector('[data-layer="deck"]'),
    fore: section.querySelector('[data-layer="fore"]')
  };
  var chapters = [].slice.call(section.querySelectorAll('[data-chapter]'));
  var telemetry = {
    alt: section.querySelector('[data-alt]'),
    phase: section.querySelector('[data-phase]'),
    hdg: section.querySelector('[data-hdg]'),
    gs: section.querySelector('[data-gs]'),
    oat: section.querySelector('[data-oat]'),
    wind: section.querySelector('[data-wind]'),
    marker: section.querySelector('[data-marker]'),
    rail: section.querySelector('[data-rail]'),
    railLabel: section.querySelector('[data-rail-label]'),
    cue: section.querySelector('[data-cue]')
  };

  var target = 0;
  var current = -1;
  var running = false;
  var visible = true;
  var stageH = 0;
  var stageW = 0;
  var planeW = 0;
  var planeH = 0;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function measure() {
    stageH = stage.clientHeight;
    stageW = stage.clientWidth;
    planeW = plane.offsetWidth;
    planeH = plane.offsetHeight;
    read();
  }

  function read() {
    var rect = section.getBoundingClientRect();
    var travel = section.offsetHeight - window.innerHeight;
    if (travel <= 0) { target = 0; return; }
    target = clamp(-rect.top / travel, 0, 1);
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }

  /* a soft window so a chapter is fully visible in the middle of its segment */
  function windowOpacity(p, from, to, fadeIn, fadeOut) {
    if (p < from - fadeIn || p > to + fadeOut) return 0;
    if (p < from) return clamp((p - (from - fadeIn)) / fadeIn, 0, 1);
    if (p > to) return clamp(1 - (p - to) / fadeOut, 0, 1);
    return 1;
  }

  function fmt(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function apply(p, now) {
    var travel = p * stageH;

    layers.sky.style.transform = 'translate3d(0,' + (-travel * 0.10) + 'px,0) scale(' + (1.06 + p * 0.05) + ')';
    layers.ridge.style.transform = 'translate3d(0,' + (-travel * 0.25 + 18) + 'px,0)';
    layers.ridge.style.opacity = (0.8 * clamp(1 - p / 0.5, 0, 1)).toFixed(3);
    layers.deck.style.transform = 'translate3d(0,' + (travel * 0.5) + 'px,0) scale(' + (1 + p * 0.06) + ')';
    layers.deck.style.opacity = (1 - clamp(p / 0.92, 0, 1) * 0.55).toFixed(3);
    layers.fore.style.transform = 'translate3d(0,' + (-travel * 1.15) + 'px,0)';
    layers.fore.style.opacity = (0.12 + 0.4 * Math.sin(clamp(p, 0, 1) * Math.PI)).toFixed(3);

    /* the aircraft climbs from low left to high right, banking as it goes */
    var narrow = stageW < 760;
    var x0 = -planeW * (narrow ? 0.08 : 0.04);
    var x1 = stageW - planeW * 1.02;
    var x = x0 + (x1 - x0) * (0.18 * p + 0.82 * p * p);
    var y = stageH * (narrow ? 0.37 : 0.60) - stepH(p) + Math.sin(now / 1500) * 2.2;
    var rot = -8 + 13 * p + Math.sin(now / 2600) * 0.6;
    var scale = 0.9 + p * 0.22;
    plane.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + scale.toFixed(3) + ')';

    /* chapters */
    var windows = [[0, 0.24], [0.36, 0.58], [0.7, 0.94]];
    chapters.forEach(function (ch, i) {
      var o = windowOpacity(p, windows[i][0], windows[i][1], 0.05, 0.07);
      ch.style.opacity = o.toFixed(3);
      ch.style.transform = 'translate3d(0,' + ((1 - o) * 26).toFixed(1) + 'px,0)';
      ch.style.visibility = o < 0.01 ? 'hidden' : 'visible';
    });

    /* flight deck readouts */
    var alt = p < 0.45 ? 2400 + (18000 - 2400) * (p / 0.45) : 18000 + (36000 - 18000) * ((p - 0.45) / 0.55);
    telemetry.alt.textContent = fmt(alt);
    telemetry.phase.textContent = (p < 0.33 ? 'Climb' : p < 0.66 ? 'Cruise' : 'High cruise') + ' · VS +' + fmt(420 + 1180 * Math.sin(Math.PI * clamp(p, 0, 1))) + ' fpm';
    telemetry.hdg.textContent = String(Math.round(47 + 74 * p)).padStart(3, '0') + '°';
    telemetry.gs.textContent = Math.round(168 + 318 * p) + ' kt';
    telemetry.oat.textContent = '-' + String(Math.round(4 + 42 * p)).padStart(2, '0') + ' °C';
    telemetry.wind.textContent = Math.round(240 + 35 * p) + '/' + Math.round(18 + 44 * p);
    telemetry.marker.style.top = ((1 - clamp(alt, 0, 40000) / 40000) * 100).toFixed(2) + '%';
    telemetry.rail.style.width = (p * 100).toFixed(2) + '%';
    telemetry.railLabel.textContent = fmt(alt) + ' ft';
    telemetry.cue.style.opacity = clamp(1 - p * 9, 0, 1).toFixed(2);
  }

  /* vertical gain, eased so the climb reads as a curve rather than a ramp */
  function stepH(p) {
    var narrow = stageW < 760;
    return stageH * (narrow ? 0.13 : 0.55) * (0.62 * p + 0.38 * p * p);
  }

  function tick(now) {
    if (!visible) { running = false; return; }
    if (current < 0) current = target;
    current += (target - current) * 0.16;
    apply(current, now || 0);
    requestAnimationFrame(tick);
  }

  window.addEventListener('scroll', read, { passive: true });
  window.addEventListener('resize', measure);
  reduce.addEventListener('change', function () { if (reduce.matches) location.reload(); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible && !running) { running = true; requestAnimationFrame(tick); }
    }, { rootMargin: '100px' }).observe(section);
  }

  measure();
  apply(0, 0);
})();
