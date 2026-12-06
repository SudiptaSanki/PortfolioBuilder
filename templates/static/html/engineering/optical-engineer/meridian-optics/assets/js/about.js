/* Meridian Optics — studio page
   Cool-to-twilight atmosphere driven by scroll, plus the enquiry form. */
(function () {
  'use strict';

  var main = document.getElementById('main');
  var head = document.getElementById('siteHead');
  var disc = document.getElementById('skyDisc');
  var horizon = document.getElementById('skyHorizon');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hex2rgb(h) {
    h = h.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgb2hex(c) {
    return '#' + c.map(function (v) {
      var s = Math.max(0, Math.min(255, Math.round(v))).toString(16);
      return s.length === 1 ? '0' + s : s;
    }).join('');
  }
  function mix(a, b, t) {
    var A = hex2rgb(a), B = hex2rgb(b);
    return rgb2hex([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]);
  }

  /* stop, background, foreground, horizon glow */
  var stops = [
    [0.00, '#E8F3FA', '#091738', 'rgba(56,189,248,.16)'],
    [0.32, '#D2EAF8', '#091738', 'rgba(56,189,248,.20)'],
    [0.52, '#8FC0E2', '#091738', 'rgba(56,189,248,.28)'],
    [0.62, '#2E5E96', '#F8FBFF', 'rgba(200,255,41,.16)'],
    [0.78, '#232C63', '#F8FBFF', 'rgba(163,120,246,.20)'],
    [1.00, '#3B2B60', '#F8FBFF', 'rgba(163,120,246,.26)']
  ];

  function palette(p) {
    for (var i = 0; i < stops.length - 1; i++) {
      if (p >= stops[i][0] && p <= stops[i + 1][0]) {
        var t = (p - stops[i][0]) / (stops[i + 1][0] - stops[i][0] || 1);
        return { bg: mix(stops[i][1], stops[i + 1][1], t), fg: mix(stops[i][2], stops[i + 1][2], t) };
      }
    }
    return { bg: stops[stops.length - 1][1], fg: stops[stops.length - 1][2] };
  }

  var root = document.documentElement;
  var current = -1;

  function update() {
    if (!main) return;
    var rect = main.getBoundingClientRect();
    var span = Math.max(1, rect.height - window.innerHeight);
    var p = Math.max(0, Math.min(1, -rect.top / span));
    if (Math.abs(p - current) < 0.0015) return;
    current = p;
    var pal = palette(p);
    root.style.setProperty('--bg', pal.bg);
    root.style.setProperty('--fg', pal.fg);
    root.style.setProperty('--soft', mix(pal.fg, pal.bg, 0.28));
    var rgb = hex2rgb(pal.fg);
    root.style.setProperty('--rule', 'rgba(' + rgb.join(',') + ',.20)');
    root.style.setProperty('--rule-strong', 'rgba(' + rgb.join(',') + ',.42)');
    if (head) head.setAttribute('data-tone', p > 0.56 ? 'dark' : 'light');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', pal.bg);
    if (disc && !reduced) {
      disc.style.transform = 'translateY(' + (p * 30) + 'vh) scale(' + (1 - p * 0.12).toFixed(3) + ')';
      disc.style.borderColor = 'rgba(' + rgb.join(',') + ',' + (0.42 - p * 0.16).toFixed(2) + ')';
    }
    if (horizon && !reduced) horizon.style.transform = 'translateY(' + (-p * 16) + 'vh)';
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  /* enquiry form */
  var form = document.getElementById('inquiryForm');
  var status = document.getElementById('formStatus');
  if (form) {
    var fields = {
      name: document.getElementById('f-name'),
      email: document.getElementById('f-email'),
      message: document.getElementById('f-msg')
    };

    function bad(el, on) {
      var f = el.closest('.field');
      if (f) f.classList.toggle('is-bad', on);
    }
    Object.keys(fields).forEach(function (k) {
      fields[k].addEventListener('input', function () { bad(fields[k], false); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      if (!fields.name.value.trim()) { bad(fields.name, true); ok = false; }
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(fields.email.value.trim())) { bad(fields.email, true); ok = false; }
      if (fields.message.value.trim().length < 10) { bad(fields.message, true); ok = false; }

      if (!ok) {
        status.classList.remove('is-ok');
        status.textContent = 'Two fields still need an answer. Email, and a line about the room.';
        var first = form.querySelector('.field.is-bad input, .field.is-bad textarea');
        if (first) first.focus();
        return;
      }
      var name = fields.name.value.trim().split(' ')[0];
      status.classList.add('is-ok');
      status.textContent = 'Thank you, ' + name + '. This template has no inbox wired, so send the same note to hello@meridianoptics.studio and the studio will answer.';
    });
  }
})();
