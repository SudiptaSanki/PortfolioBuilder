/* Sola Citrus — shared behaviour: sticky header, menu drawer, fruit artwork. */
(function () {
  'use strict';

  var head = document.querySelector('[data-head]');
  var onScroll = function () {
    if (!head) return;
    head.classList.toggle('is-stuck', window.scrollY > 6);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- menu drawer ---------- */
  var drawer = document.querySelector('[data-drawer]');
  var openBtn = document.querySelector('[data-drawer-open]');
  var closeBtns = drawer ? drawer.querySelectorAll('[data-drawer-close]') : [];
  var lastFocus = null;

  function setDrawer(open) {
    if (!drawer || !openBtn) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) {
      lastFocus = document.activeElement;
      var first = drawer.querySelector('.drawer__close');
      if (first) first.focus();
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus();
    }
  }

  if (openBtn) {
    openBtn.addEventListener('click', function () {
      setDrawer(!drawer.classList.contains('is-open'));
    });
  }
  Array.prototype.forEach.call(closeBtns, function (btn) {
    btn.addEventListener('click', function () { setDrawer(false); });
  });
  if (drawer) {
    drawer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { setDrawer(false); return; }
      if (e.key !== 'Tab') return;
      var focusable = drawer.querySelectorAll('a[href], button:not([disabled])');
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && drawer && drawer.classList.contains('is-open')) setDrawer(false);
  });

  /* ---------- citrus artwork ---------- */
  function pt(cx, cy, r, deg) {
    var a = (deg - 90) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }
  function wedge(cx, cy, r, a0, a1) {
    var p0 = pt(cx, cy, r, a0);
    var p1 = pt(cx, cy, r, a1);
    var large = a1 - a0 > 180 ? 1 : 0;
    return 'M' + cx + ' ' + cy + ' L' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) +
      ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' Z';
  }

  var FRUIT = {
    orange:   { rind: '#E04E00', pith: '#FFF0CC', flesh: '#FF7A1C', seg: 10, seed: '#B03A00' },
    lime:     { rind: '#8CB524', pith: '#F2FFC9', flesh: '#C4F042', seg: 9, seed: '#5B7A12' },
    mandarin: { rind: '#F08A1D', pith: '#FFE7BE', flesh: '#FFAE4D', seg: 11, seed: '#C76A12' },
    bergamot: { rind: '#B9CE3C', pith: '#FFF3CC', flesh: '#F4E05A', seg: 10, seed: '#8A9A22' }
  };

  function fruitSVG(kind) {
    var f = FRUIT[kind] || FRUIT.orange;
    var c = 100, r = 82;
    var out = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
    out += '<circle cx="100" cy="100" r="96" fill="currentColor" opacity="0.12"/>';
    out += '<circle cx="100" cy="100" r="' + r + '" fill="' + f.rind + '"/>';
    out += '<circle cx="100" cy="100" r="' + (r - 5) + '" fill="' + f.pith + '"/>';
    out += '<circle cx="100" cy="100" r="' + (r - 10) + '" fill="' + f.flesh + '"/>';
    for (var i = 0; i < f.seg; i += 1) {
      var a0 = (360 / f.seg) * i + 2.4;
      var a1 = (360 / f.seg) * (i + 1) - 2.4;
      out += '<path d="' + wedge(c, c, r - 11, a0, a1) + '" fill="' + f.flesh + '" stroke="' + f.pith + '" stroke-width="2.4"/>';
      var m = pt(c, c, (r - 11) * 0.55, (a0 + a1) / 2);
      out += '<ellipse cx="' + m[0].toFixed(1) + '" cy="' + m[1].toFixed(1) + '" rx="1.5" ry="2.6" fill="' + f.seed + '" opacity="0.55"/>';
    }
    out += '<circle cx="100" cy="100" r="9" fill="' + f.pith + '"/>';
    out += '<circle cx="100" cy="100" r="5" fill="' + f.flesh + '" opacity="0.8"/>';
    out += '<path d="M22 96a78 78 0 0 1 40-52" fill="none" stroke="#FFF7E2" stroke-width="6" opacity="0.35" stroke-linecap="round"/>';
    out += '</svg>';
    return out;
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-fruit]'), function (el) {
    el.innerHTML = fruitSVG(el.getAttribute('data-fruit'));
  });

  window.Sola = { fruitSVG: fruitSVG };
})();
