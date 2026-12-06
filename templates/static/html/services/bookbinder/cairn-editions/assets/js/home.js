/* Cairn Editions. Home page: the spine stack, the quick-look panel,
   the autumn strip, and the wave proofing bench. */
(function () {
  'use strict';

  var data = window.CAIRN_EDITIONS || [];
  var byId = {};
  data.forEach(function (e) { byId[e.id] = e; });

  var cairnMark =
    '<svg class="spine__mark" viewBox="0 0 24 24" aria-hidden="true">' +
    '<g fill="none" stroke="currentColor" stroke-width="1.2">' +
    '<path d="M4 19h16"/><path d="M6.5 16.4h11"/><path d="M8.8 13.8h6.4"/>' +
    '<path d="M10.4 11.4h3.2"/></g></svg>';

  /* ---------- spine stack ---------- */
  var stack = document.querySelector('[data-stack]');
  var peek = document.querySelector('#book-peek');
  var peekBody = peek ? peek.querySelector('[data-peek-body]') : null;
  var peekNo = peek ? peek.querySelector('[data-peek-no]') : null;
  var lastSpine = null;

  if (stack) {
    var list = ['ce-01', 'ce-02', 'ce-04', 'ce-06', 'ce-03', 'ce-07', 'ce-05'];
    list.forEach(function (id, i) {
      var e = byId[id];
      if (!e) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'spine';
      b.setAttribute('data-book', id);
      b.setAttribute('aria-haspopup', 'dialog');
      b.setAttribute('aria-expanded', 'false');
      b.setAttribute('aria-label', 'Quick look: ' + e.title + ' by ' + e.author);
      b.style.setProperty('--jacket', e.jacket);
      b.style.setProperty('--jacket-ink', e.jacketInk);
      b.style.setProperty('--i', i);
      b.innerHTML = '<span class="spine__head">' + cairnMark + '</span>' +
        '<span class="spine__title">' + e.title + '</span>' +
        '<span class="spine__author">' + e.author + '</span>';
      stack.appendChild(b);
    });
  }

  function fillPeek(e) {
    if (!peekBody) return;
    peekBody.innerHTML =
      '<div class="peek__jacket">' +
        '<div class="peek__cover" style="--jacket:' + e.jacket + ';--jacket-ink:' + e.jacketInk + '">' +
          '<span class="peek__motif" aria-hidden="true">' + (window.CAIRN_MOTIF ? window.CAIRN_MOTIF(e.category) : '') + '</span>' +
          '<small>' + e.no + '</small>' +
          '<b>' + e.title + '</b>' +
          '<small>' + e.category + '</small>' +
        '</div>' +
        '<div class="peek__copy">' +
          '<span class="kicker">' + e.category + '</span>' +
          '<h2 id="peek-title">' + e.title + '</h2>' +
          '<span class="byline">' + e.author + '</span>' +
          '<p>' + e.note + '</p>' +
        '</div>' +
      '</div>' +
      '<dl class="peek__specs">' +
        '<div><span>Format</span><b>' + e.format + '</b></div>' +
        '<div><span>Extent</span><b>' + e.extent + '</b></div>' +
        '<div><span>Binding</span><b>' + e.binding + '</b></div>' +
        '<div><span>Print run</span><b>' + e.run + '</b></div>' +
        '<div><span>ISBN</span><b>' + e.isbn + '</b></div>' +
        '<div><span>Status</span><b>' + e.status + '</b></div>' +
      '</dl>' +
      '<div class="peek__foot">' +
        '<span class="peek__price">£' + e.price + '</span>' +
        '<a class="btn btn--gold" href="editions.html#' + e.id + '">Full spec' +
          '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13.2M11 4.8 16.2 10 11 15.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</a>' +
      '</div>';
    if (peekNo) peekNo.textContent = e.no + ' / ' + e.year;
  }

  if (stack && peek && typeof peek.showModal === 'function') {
    stack.addEventListener('click', function (ev) {
      var spine = ev.target.closest('.spine');
      if (!spine) return;
      var e = byId[spine.getAttribute('data-book')];
      if (!e) return;
      fillPeek(e);
      if (lastSpine) lastSpine.setAttribute('aria-expanded', 'false');
      lastSpine = spine;
      spine.setAttribute('aria-expanded', 'true');
      spine.classList.add('is-open');
      peek.showModal();
    });

    var restore = function () {
      if (lastSpine) {
        lastSpine.setAttribute('aria-expanded', 'false');
        lastSpine.classList.remove('is-open');
      }
    };
    var closePeek = function () {
      restore();
      if (peek.open) peek.close();
    };
    peek.addEventListener('close', restore);
    peek.addEventListener('cancel', function (ev) {
      ev.preventDefault();
      closePeek();
    });
    var closeBtn = peek.querySelector('[data-peek-close]');
    if (closeBtn) closeBtn.addEventListener('click', closePeek);
    peek.addEventListener('click', function (ev) {
      if (ev.target === peek) {
        var r = peek.getBoundingClientRect();
        var inX = ev.clientX >= r.left && ev.clientX <= r.right;
        var inY = ev.clientY >= r.top && ev.clientY <= r.bottom;
        if (!inX || !inY) closePeek();
      }
    });
  }

  /* ---------- autumn strip ---------- */
  var strip = document.querySelector('[data-strip]');
  if (strip) {
    ['ce-03', 'ce-04', 'ce-08'].forEach(function (id) {
      var e = byId[id];
      if (!e) return;
      var a = document.createElement('a');
      a.className = 'mini';
      a.href = 'editions.html#' + e.id;
      a.innerHTML =
        '<span class="mini__book" style="--jacket:' + e.jacket + ';--jacket-ink:' + e.jacketInk + '">' +
          '<span class="mini__motif" aria-hidden="true">' + (window.CAIRN_MOTIF ? window.CAIRN_MOTIF(e.category) : '') + '</span>' +
          '<small>' + e.no + '</small>' +
          '<b>' + e.title + '</b>' +
        '</span>' +
        '<span class="mini__copy">' +
          '<span class="mini__cat">' + e.category + ' · ' + e.status + '</span>' +
          '<span class="mini__title">' + e.title + '</span>' +
          '<span class="mini__author">' + e.author + '</span>' +
          '<span class="mini__foot"><b>£' + e.price + '</b><span>' + e.year + '</span></span>' +
        '</span>';
      strip.appendChild(a);
    });
  }

  /* ---------- wave bench ---------- */
  var canvas = document.querySelector('[data-wave-canvas]');
  if (canvas && window.CairnWave) {
    var wave = new window.CairnWave({
      canvas: canvas,
      variant: 'proof',
      frame: canvas.closest('.wave-frame'),
      fpsEl: document.querySelector('[data-wave-fps]')
    });
    window.cairnWave = wave;

    var sliders = document.querySelectorAll('[data-wave-param]');
    var syncFill = function (input) {
      var min = parseFloat(input.min || '0');
      var max = parseFloat(input.max || '100');
      var val = parseFloat(input.value);
      var pct = ((val - min) / (max - min)) * 100;
      input.style.setProperty('--fill', pct.toFixed(1) + '%');
    };

    Array.prototype.forEach.call(sliders, function (input) {
      var name = input.getAttribute('data-wave-param');
      var out = document.querySelector('[data-wave-value="' + name + '"]');
      var hud = document.querySelector('[data-wave-hud="' + name + '"]');
      var unit = input.getAttribute('data-unit') || '';
      wave.setParam(name, parseFloat(input.value));
      var sync = function () {
        var v = parseFloat(input.value);
        wave.setParam(name, v);
        if (out) out.textContent = (unit === '%' ? Math.round(v) : v.toFixed(name === 'speed' ? 2 : 0)) + unit;
        if (hud) hud.textContent = name === 'speed' ? v.toFixed(2) : Math.round(v);
        syncFill(input);
      };
      input.addEventListener('input', sync);
      sync();
    });

    var fmt = function (name, v) {
      if (name === 'speed') return v.toFixed(2) + '×';
      if (name === 'chrom') return v.toFixed(1) + ' px';
      if (name === 'amp') return Math.round(v) + ' px';
      return Math.round(v) + ' px';
    };

    var setAll = function () {
      Array.prototype.forEach.call(sliders, function (input) {
        var name = input.getAttribute('data-wave-param');
        var v = wave.params[name];
        input.value = String(v);
        var out = document.querySelector('[data-wave-value="' + name + '"]');
        if (out) out.textContent = fmt(name, v);
        syncFill(input);
      });
    };

    var pause = document.querySelector('[data-wave-toggle]');
    if (pause) {
      pause.addEventListener('click', function () {
        var running = wave.toggle();
        pause.setAttribute('aria-pressed', running ? 'false' : 'true');
        pause.querySelector('[data-label]').textContent = running ? 'Pause' : 'Play';
        var icon = pause.querySelector('use');
        if (icon) icon.setAttribute('href', running ? '#ico-pause' : '#ico-play');
      });
    }

    var reset = document.querySelector('[data-wave-reset]');
    if (reset) {
      reset.addEventListener('click', function () {
        wave.reset();
        setAll();
      });
    }

    var rippleBtn = document.querySelector('[data-wave-ripple]');
    if (rippleBtn) rippleBtn.addEventListener('click', function () { wave.pulse(); });
  }
})();
