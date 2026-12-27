/* ==========================================================================
   MAISON VERBENA — home.js
   Hero 4-plane 3D depth stage, sculpted title layers, directory index,
   harvest ledger filters & sorting, letter form.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sculpted 3D title layers (VERBENA · 04) ---------- */
  function buildTitle() {
    var h1 = document.getElementById('heroTitle');
    if (!h1 || h1.querySelector('.t-layer')) return;
    var base = h1.querySelector('.t-base');
    if (!base) return;
    var html = base.innerHTML;
    var depthColors = { 7: '#241a0b', 6: '#30220e', 5: '#3e2c11', 4: '#503815', 3: '#684919', 2: '#82601f', 1: '#a47a2c' };
    for (var i = 7; i >= 1; i--) {
      var layer = document.createElement('span');
      layer.className = 't-layer';
      layer.setAttribute('aria-hidden', 'true');
      layer.style.setProperty('--i', String(i));
      layer.style.color = depthColors[i];
      layer.innerHTML = html;
      h1.appendChild(layer);
    }
    var front = document.createElement('span');
    front.className = 't-layer';
    front.setAttribute('data-front', 'true');
    front.setAttribute('aria-hidden', 'true');
    front.innerHTML = html;
    h1.appendChild(front);
  }

  /* ---------- 4-plane parallax: pointer tilt + scroll ---------- */
  function initStage() {
    var hero = document.getElementById('hero');
    var stage = document.getElementById('stage');
    var wrap = document.getElementById('flaconWrap');
    if (!hero || !stage) return;

    if (reduceMotion) {
      stage.style.setProperty('--px', '0');
      stage.style.setProperty('--py', '0');
      stage.style.setProperty('--scrolly', '0');
      return;
    }

    var target = { x: 0, y: 0 };
    var current = { x: 0, y: 0 };
    var targetScroll = 0;
    var currentScroll = 0;
    var raf = null;
    var inView = true;

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
      }, { threshold: 0 }).observe(hero);
    }

    function setScroll() {
      var h = hero.offsetHeight || 1;
      var p = window.scrollY / h;
      targetScroll = Math.max(0, Math.min(1.2, p));
    }

    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    hero.addEventListener('pointerleave', function () {
      target.x = 0; target.y = 0;
    });

    function tick() {
      if (!inView) { raf = requestAnimationFrame(tick); return; }
      current.x += (target.x - current.x) * 0.075;
      current.y += (target.y - current.y) * 0.075;
      currentScroll += (targetScroll - currentScroll) * 0.14;
      stage.style.setProperty('--px', current.x.toFixed(4));
      stage.style.setProperty('--py', current.y.toFixed(4));
      stage.style.setProperty('--scrolly', currentScroll.toFixed(4));
      if (wrap) {
        wrap.style.transform =
          'rotateY(' + (current.x * 10).toFixed(2) + 'deg) rotateX(' + (-current.y * 7).toFixed(2) + 'deg)';
      }
      raf = requestAnimationFrame(tick);
    }

    window.addEventListener('scroll', setScroll, { passive: true });
    setScroll();
    if (raf === null) raf = requestAnimationFrame(tick);
  }

  /* ---------- Directory index: caption, stage focus, active state ---------- */
  function initIndex() {
    var nav = document.getElementById('heroIndex');
    var stage = document.getElementById('stage');
    var caption = document.getElementById('heroCaption');
    if (!nav) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[data-index]'));
    var defaultCaption = caption ? caption.innerHTML : '';

    function activate(link) {
      links.forEach(function (a) { a.classList.toggle('is-active', a === link); });
      if (stage && link) stage.setAttribute('data-focus', link.getAttribute('data-index'));
      if (caption && link) {
        caption.innerHTML = '<b>' + link.getAttribute('data-index') + '</b><span>' + link.getAttribute('data-caption') + '</span><i aria-hidden="true"></i>';
      }
    }
    function reset() {
      links.forEach(function (a) { a.classList.remove('is-active'); });
      if (stage) stage.removeAttribute('data-focus');
      if (caption) caption.innerHTML = defaultCaption;
    }
    links.forEach(function (link) {
      link.addEventListener('pointerenter', function () { activate(link); });
      link.addEventListener('focus', function () { activate(link); });
      link.addEventListener('pointerleave', function () { reset(); });
      link.addEventListener('blur', function () { reset(); });
    });
  }

  /* ---------- Harvest ledger: filters + yield sort ---------- */
  function initLedger() {
    var body = document.getElementById('ledgerBody');
    if (!body) return;
    var rows = Array.prototype.slice.call(body.querySelectorAll('tr'));
    var chips = Array.prototype.slice.call(document.querySelectorAll('.chips [data-filter]'));
    var countEl = document.getElementById('ledgerCount');
    var sortBtn = document.getElementById('sortYield');
    var thYield = document.getElementById('thYield');
    var state = { filter: 'all', sort: 'none' };

    function apply() {
      var visible = rows.filter(function (r) {
        return state.filter === 'all' || r.getAttribute('data-cat') === state.filter;
      });
      rows.forEach(function (r) { r.hidden = visible.indexOf(r) === -1; });
      if (countEl) countEl.innerHTML = '<b>' + visible.length + '</b> lots affichés sur ' + rows.length;

      if (state.sort !== 'none') {
        var sorted = visible.slice().sort(function (a, b) {
          var ya = parseFloat(a.getAttribute('data-yield'));
          var yb = parseFloat(b.getAttribute('data-yield'));
          return state.sort === 'asc' ? ya - yb : yb - ya;
        });
        var hidden = rows.filter(function (r) { return visible.indexOf(r) === -1; });
        sorted.concat(hidden).forEach(function (r) { body.appendChild(r); });
      }
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.filter = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        apply();
      });
    });

    if (sortBtn) {
      sortBtn.addEventListener('click', function () {
        state.sort = state.sort === 'asc' ? 'desc' : 'asc';
        if (thYield) thYield.setAttribute('aria-sort', state.sort === 'asc' ? 'ascending' : 'descending');
        sortBtn.setAttribute('aria-label', state.sort === 'asc' ? 'Trier par rendement croissant' : 'Trier par rendement décroissant');
        apply();
      });
    }
  }

  /* ---------- La Lettre ---------- */
  function initLettre() {
    var form = document.getElementById('lettreForm');
    if (!form) return;
    var input = document.getElementById('lettreEmail');
    var msg = document.getElementById('lettreMsg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = (input.value || '').trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      msg.classList.remove('is-error', 'is-ok');
      if (!valid) {
        input.setAttribute('aria-invalid', 'true');
        msg.classList.add('is-error');
        msg.textContent = value ? 'Cette adresse ne semble pas complète — vérifiez le courriel.' : 'Indiquez une adresse de courriel pour recevoir la lettre.';
        input.focus();
        return;
      }
      input.removeAttribute('aria-invalid');
      msg.classList.add('is-ok');
      msg.textContent = 'C\'est noté : la prochaine lettre partira pour ' + value + '.';
      form.reset();
      if (window.Verbena && window.Verbena.toast) window.Verbena.toast('Inscription à la lettre enregistrée');
    });
  }

  function boot() {
    buildTitle();
    initStage();
    initIndex();
    initLedger();
    initLettre();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
