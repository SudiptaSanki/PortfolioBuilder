/* Torino Velodrome — home: scroll explode, pour-scroll gauge */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 2.2); };

  /* ------------------------------------------------------------- explode */
  var section = document.querySelector('.explode');
  var groups = {
    front: document.getElementById('bike-front'),
    rear: document.getElementById('bike-rear'),
    cockpit: document.getElementById('bike-cockpit'),
    crank: document.getElementById('bike-crank'),
    frame: document.getElementById('bike-frame'),
    chain: document.getElementById('bike-chain')
  };
  var labels = [].slice.call(document.querySelectorAll('.part-label'));
  var pctA = document.querySelector('[data-explode-pct]');
  var pctB = document.querySelector('[data-explode-pct2]');
  var rail = document.querySelector('.explode .rail');

  function explode() {
    if (!section) return;
    var r = section.getBoundingClientRect();
    var total = section.offsetHeight - window.innerHeight;
    var p = clamp(-r.top / Math.max(total, 1), 0, 1);
    var e = easeOut(p);
    var k = Math.min(1, Math.max(.55, window.innerHeight / 780));

    if (groups.front) groups.front.style.transform = 'translate(' + (128 * e * k) + 'px,' + (-14 * e * k) + 'px) rotate(' + (12 * e) + 'deg)';
    if (groups.rear) groups.rear.style.transform = 'translate(' + (-118 * e * k) + 'px,' + (8 * e * k) + 'px) rotate(' + (-9 * e) + 'deg)';
    if (groups.cockpit) groups.cockpit.style.transform = 'translate(' + (-6 * e * k) + 'px,' + (-92 * e * k) + 'px) rotate(' + (-6 * e) + 'deg)';
    if (groups.crank) groups.crank.style.transform = 'translate(' + (-30 * e * k) + 'px,' + (56 * e * k) + 'px) rotate(' + (34 * e) + 'deg)';
    if (groups.chain) {
      groups.chain.style.transform = 'translate(' + (-18 * e * k) + 'px,' + (64 * e * k) + 'px)';
      groups.chain.style.opacity = String(1 - e * 0.75);
    }
    if (groups.frame) groups.frame.style.transform = 'translate(' + (0) + 'px,' + (6 * e) + 'px)';

    labels.forEach(function (l) {
      var at = parseFloat(l.getAttribute('data-at')) || 0.4;
      l.classList.toggle('is-on', p >= at);
    });
    var pc = Math.round(p * 100);
    if (pctA) pctA.textContent = pc;
    if (pctB) pctB.textContent = pc;
    if (rail) rail.style.setProperty('--p', pc + '%');
  }

  /* ------------------------------------------------------------- gauge */
  var pour = document.querySelector('.pour');
  var wattsEl = document.querySelector('[data-watts]');
  var cadEl = document.querySelector('[data-cad]');
  var cadBar = document.querySelector('[data-cadbar]');
  var needle = document.querySelector('.dial-needle');
  var zoneEl = document.querySelector('[data-zone]');
  var zoneSub = document.querySelector('[data-zone-sub]');
  var shown = -1;

  var zones = [
    { at: 0, name: 'Standing start', sub: '0 rev · gate held' },
    { at: .22, name: 'Endurance', sub: '96 rpm · 310 W' },
    { at: .46, name: 'Threshold', sub: '112 rpm · 780 W' },
    { at: .68, name: 'Kilo effort', sub: '124 rpm · 1 160 W' },
    { at: .86, name: 'Flying 200', sub: '128 rpm · peak' }
  ];

  function ticks() {
    var g = document.getElementById('ticks');
    if (!g) return;
    var frag = document.createDocumentFragment();
    var ns = 'http://www.w3.org/2000/svg';
    for (var i = 0; i <= 28; i++) {
      var a = (180 + (180 / 28) * i) * Math.PI / 180;
      var major = i % 4 === 0;
      var r1 = major ? 128 : 134, r2 = 140;
      var l = document.createElementNS(ns, 'line');
      l.setAttribute('x1', 200 + r1 * Math.cos(a));
      l.setAttribute('y1', 220 + r1 * Math.sin(a));
      l.setAttribute('x2', 200 + r2 * Math.cos(a));
      l.setAttribute('y2', 220 + r2 * Math.sin(a));
      l.setAttribute('class', major ? 'dial-tick dial-tick--maj' : 'dial-tick');
      l.setAttribute('stroke-width', major ? 1.6 : 1);
      frag.appendChild(l);
      if (major) {
        var t = document.createElementNS(ns, 'text');
        var rr = 104;
        t.setAttribute('x', 200 + rr * Math.cos(a));
        t.setAttribute('y', 220 + rr * Math.sin(a) + 3);
        t.setAttribute('text-anchor', 'middle');
        t.setAttribute('class', 'dial-value');
        t.textContent = String(i * 50).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        frag.appendChild(t);
      }
    }
    g.appendChild(frag);
  }
  ticks();

  function pourUp() {
    if (!pour) return;
    var r = pour.getBoundingClientRect();
    var total = pour.offsetHeight - window.innerHeight;
    var p = clamp(-r.top / Math.max(total, 1), 0, 1);
    var e = easeOut(p);
    var w = Math.round(e * 1400 / 5) * 5;
    var cad = Math.round(64 + e * 66);

    if (w !== shown) {
      shown = w;
      if (wattsEl) wattsEl.textContent = String(w).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    }
    if (cadEl) cadEl.textContent = cad;
    if (cadBar) cadBar.style.setProperty('--c', (p * 100).toFixed(1) + '%');
    if (needle) needle.style.setProperty('--ang', (-92 + 184 * p).toFixed(1) + 'deg');
    if (zoneEl) {
      var z = zones[0];
      zones.forEach(function (zz) { if (p >= zz.at) z = zz; });
      if (zoneEl.textContent !== z.name) {
        zoneEl.textContent = z.name;
        zoneSub.textContent = z.sub;
      }
    }
  }

  /* ------------------------------------------------------------- loop */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      explode();
      pourUp();
      ticking = false;
    });
  }

  if (reduce) {
    // a calm, legible resting state: bike assembled, dial at threshold
    if (groups.front) groups.front.style.transform = 'translate(34px,-8px)';
    if (groups.rear) groups.rear.style.transform = 'translate(-32px,6px)';
    labels.forEach(function (l) { l.classList.add('is-on'); });
    if (needle) needle.style.setProperty('--ang', '10deg');
    if (wattsEl) wattsEl.textContent = '1 020';
    if (cadEl) cadEl.textContent = '118';
    if (cadBar) cadBar.style.setProperty('--c', '56%');
  } else {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    explode(); pourUp();
  }
})();
