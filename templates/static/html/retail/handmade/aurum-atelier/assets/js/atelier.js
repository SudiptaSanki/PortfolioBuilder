/* Aurum Atelier, atelier lab.
   Alloy sheet with a split-pill selector, a live WCAG contrast lab,
   and a palette audit computed from the rendered page. */
(function () {
  'use strict';

  /* ---------- colour maths ---------- */
  var probe = document.createElement('canvas');
  probe.width = 1;
  probe.height = 1;
  var pctx = probe.getContext('2d', { willReadFrequently: true });

  function toRGBA(css) {
    pctx.clearRect(0, 0, 1, 1);
    pctx.fillStyle = 'rgba(0,0,0,0)';
    pctx.fillStyle = css;
    pctx.fillRect(0, 0, 1, 1);
    var d = pctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  }

  function rgbToHex(rgb) {
    return '#' + rgb.slice(0, 3).map(function (v) {
      return ('0' + Math.round(v).toString(16)).slice(-2);
    }).join('');
  }

  function luminance(rgb) {
    var c = rgb.slice(0, 3).map(function (v) {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }

  function contrast(fg, bg) {
    var l1 = luminance(fg);
    var l2 = luminance(bg);
    var hi = Math.max(l1, l2);
    var lo = Math.min(l1, l2);
    return (hi + 0.05) / (lo + 0.05);
  }

  /* composite a possibly transparent colour over an opaque ground */
  function over(fg, bg) {
    var a = fg[3];
    return [
      fg[0] * a + bg[0] * (1 - a),
      fg[1] * a + bg[1] * (1 - a),
      fg[2] * a + bg[2] * (1 - a),
      1
    ];
  }

  function verdict(ratio) {
    if (ratio >= 7) return { label: 'AAA', pass: true };
    if (ratio >= 4.5) return { label: 'AA', pass: true };
    if (ratio >= 3) return { label: 'AA large only', pass: false };
    return { label: 'Fails', pass: false };
  }

  function fmt(ratio) {
    return ratio.toFixed(2) + ':1';
  }

  /* ---------- split pills ---------- */
  function setupPill(pill, onPick) {
    if (!pill) return;
    var buttons = Array.prototype.slice.call(pill.querySelectorAll('[role="radio"]'));
    function select(btn, focus) {
      buttons.forEach(function (b) {
        var on = b === btn;
        b.setAttribute('aria-checked', String(on));
        b.tabIndex = on ? 0 : -1;
      });
      if (window.AurumUI) window.AurumUI.placeThumb(pill);
      if (focus) btn.focus();
      onPick(btn);
    }
    buttons.forEach(function (btn, i) {
      btn.tabIndex = btn.getAttribute('aria-checked') === 'true' ? 0 : -1;
      btn.addEventListener('click', function () { select(btn, false); });
      btn.addEventListener('keydown', function (e) {
        var dir = 0;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') dir = 1;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') dir = -1;
        if (!dir) return;
        e.preventDefault();
        var next = buttons[(i + dir + buttons.length) % buttons.length];
        select(next, true);
      });
    });
    var initial = pill.querySelector('[aria-checked="true"]') || buttons[0];
    if (initial) select(initial, false);
    window.setTimeout(function () {
      if (window.AurumUI) window.AurumUI.placeThumb(pill);
    }, 40);
  }

  /* ---------- alloys ---------- */
  var ALLOYS = {
    '18y': {
      name: '18k yellow',
      karat: '750',
      au: 75, ag: 12.5, cu: 12.5, si: 0, mn: 0,
      melt: [890, 1000], cast: 980, anneal: 650, hv: 130, density: 15.5,
      colors: ['#f6e2b2', '#d9b265', '#a97f36'],
      note: 'The default for rings and settings. Takes a polish, holds a bezel, and is soft enough to size twice without complaint.'
    },
    '18r': {
      name: '18k rose',
      karat: '750',
      au: 75, ag: 2.75, cu: 22.25, si: 0, mn: 0,
      melt: [880, 950], cast: 940, anneal: 620, hv: 145, density: 15.2,
      colors: ['#f7d7bd', '#dda275', '#a4643c'],
      note: 'Copper does the colour. It work-hardens faster than yellow, so it is drawn in smaller passes and annealed more often.'
    },
    '22y': {
      name: '22k yellow',
      karat: '916',
      au: 91.6, ag: 4.2, cu: 4.2, si: 0, mn: 0,
      melt: [960, 1065], cast: 1040, anneal: 700, hv: 90, density: 17.3,
      colors: ['#ffeec2', '#e3bf6a', '#9c6f28'],
      note: 'Reserved for pieces that will not carry stones. Too soft for a claw, beautiful for a band that should wear away slowly.'
    },
    '925': {
      name: 'Sterling 925',
      karat: '925',
      au: 0, ag: 92.5, cu: 7.5, si: 0, mn: 0,
      melt: [893, 916], cast: 900, anneal: 650, hv: 70, density: 10.36,
      colors: ['#faf7f0', '#d8d2c5', '#8f8a7d'],
      note: 'For vessels. It tarnishes and we do not lacquer it. A bowl should be allowed to age.'
    },
    'bsi': {
      name: 'Silicon bronze',
      karat: 'Cu 960',
      au: 0, ag: 0, cu: 96, si: 3, mn: 1,
      melt: [950, 1020], cast: 1000, anneal: 600, hv: 120, density: 8.5,
      colors: ['#c9a578', '#8a6537', '#3b2c1d'],
      note: 'For hardware. Casts thin, finishes crisp, and patinas to brown black rather than green.'
    }
  };

  var alloyRoot = document.querySelector('[data-alloys]');
  if (alloyRoot) {
    var els = {
      swatch: alloyRoot.querySelector('[data-alloy-swatch]'),
      name: alloyRoot.querySelector('[data-alloy-name]'),
      karat: alloyRoot.querySelector('[data-alloy-karat]'),
      note: alloyRoot.querySelector('[data-alloy-note]'),
      au: alloyRoot.querySelector('[data-alloy-au]'),
      melt: alloyRoot.querySelector('[data-alloy-melt]'),
      cast: alloyRoot.querySelector('[data-alloy-cast]'),
      anneal: alloyRoot.querySelector('[data-alloy-anneal]'),
      hv: alloyRoot.querySelector('[data-alloy-hv]'),
      bar: alloyRoot.querySelector('[data-comp-bar]'),
      summary: alloyRoot.querySelector('[data-alloy-summary]'),
      marker: alloyRoot.querySelector('[data-thermal-marker]'),
      markerLabel: alloyRoot.querySelector('[data-thermal-label]'),
      compAu: alloyRoot.querySelector('[data-comp-au]'),
      compAg: alloyRoot.querySelector('[data-comp-ag]'),
      compCu: alloyRoot.querySelector('[data-comp-cu]'),
      compSi: alloyRoot.querySelector('[data-comp-si]'),
      compMn: alloyRoot.querySelector('[data-comp-mn]'),
      extras: alloyRoot.querySelectorAll('[data-comp-extra]')
    };

    var elementColors = {
      au: '#d8ad56',
      ag: '#cfc8ba',
      cu: '#b4623c',
      si: '#8f88a8',
      mn: '#5c4327'
    };

    function paint(key) {
      var a = ALLOYS[key];
      if (!a) return;
      els.name.textContent = a.name;
      els.karat.textContent = a.karat + ' · ' + a.density.toFixed(1) + ' g/cm³';
      els.note.textContent = a.note;
      els.au.textContent = a.au.toFixed(1) + '%';
      els.melt.innerHTML = a.melt[0].toLocaleString('en-GB') + ' to ' + a.melt[1].toLocaleString('en-GB') + ' °C<small>solidus to liquidus</small>';
      els.cast.textContent = a.cast + ' °C';
      els.anneal.textContent = a.anneal + ' °C';
      els.hv.innerHTML = 'HV ' + a.hv + '<small>annealed, 100 g load</small>';

      els.swatch.style.background = 'linear-gradient(in oklch 130deg, ' + a.colors[0] + ', ' + a.colors[1] + ' 45%, ' + a.colors[2] + ')';

      var parts = ['au', 'ag', 'cu', 'si', 'mn'];
      els.bar.innerHTML = parts.map(function (p) {
        if (!a[p]) return '';
        return '<span style="width:' + a[p] + '%; background:' + elementColors[p] + '"></span>';
      }).join('');

      els.compAu.textContent = a.au;
      els.compAg.textContent = a.ag;
      els.compCu.textContent = a.cu;
      els.compSi.textContent = a.si;
      els.compMn.textContent = a.mn;
      els.extras.forEach(function (el) {
        var key2 = el.textContent.trim().charAt(0) === 'S' ? 'si' : 'mn';
        el.hidden = !a[key2];
      });

      var pct = Math.min(100, Math.max(0, ((a.cast - 550) / (1180 - 550)) * 100));
      els.marker.style.left = pct.toFixed(1) + '%';
      els.markerLabel.textContent = a.cast.toLocaleString('en-GB') + ' °C';

      els.summary.textContent = a.name + ': ' + a.au.toFixed(1) + '% gold, melts at ' +
        a.melt[0].toLocaleString('en-GB') + ' to ' + a.melt[1].toLocaleString('en-GB') +
        ' °C, cast at ' + a.cast + ' °C, HV ' + a.hv + '.';
    }

    setupPill(alloyRoot.querySelector('[data-alloy-pill]'), function (btn) {
      paint(btn.getAttribute('data-alloy'));
    });
    paint('18y');
  }

  /* ---------- contrast lab ---------- */
  var lab = document.querySelector('[data-contrast-lab]');
  var stage = lab ? lab.querySelector('[data-stage]') : null;

  var SURFACES = {
    shell: { hex: '#f6ede3', label: 'Soft shell' },
    lilac: { hex: '#d3cae2', label: 'Lilac mist' },
    char: { hex: '#242426', label: 'Deep charcoal' }
  };

  function readColor(el, prop) {
    return toRGBA(window.getComputedStyle(el)[prop]);
  }

  function measure() {
    if (!stage) return;
    var surfaceKey = stage.getAttribute('data-surface');
    var surface = toRGBA(SURFACES[surfaceKey].hex);

    ['canary', 'lilac', 'outline'].forEach(function (key) {
      var btn = lab.querySelector('[data-sample="' + key + '"]');
      var reading = lab.querySelector('[data-reading="' + key + '"]');
      if (!btn || !reading) return;
      var fg = readColor(btn, 'color');
      var bgRaw = readColor(btn, 'backgroundColor');
      var bg = bgRaw[3] < 0.02 ? surface : over(bgRaw, surface);
      var text = over(fg, bg);
      var ratio = contrast(text, bg);
      var v = verdict(ratio);
      reading.querySelector('.reading__value').textContent = fmt(ratio);
      var vEl = reading.querySelector('.reading__verdict');
      vEl.textContent = v.label + (v.pass ? ' · passes' : ' · does not pass');
      reading.classList.toggle('is-pass', v.pass);
      reading.classList.toggle('is-fail', !v.pass);
    });
  }

  function setSurface(key) {
    if (!stage) return;
    var note = lab.querySelector('[data-stage-hex]');
    stage.style.transition = 'none';
    stage.setAttribute('data-surface', key);
    if (note) note.textContent = SURFACES[key].hex.toUpperCase() + ' · ' + SURFACES[key].label;
    /* flush the style change before reading it */
    void stage.offsetWidth;
    measure();
    window.setTimeout(measure, 320);
    window.requestAnimationFrame(function () { stage.style.transition = ''; });
  }

  if (lab && stage) {
    setupPill(lab.querySelector('[data-surface-pill]'), function (btn) {
      setSurface(btn.getAttribute('data-surface'));
    });
    setSurface('shell');

    Array.prototype.forEach.call(lab.querySelectorAll('[data-sample]'), function (btn) {
      btn.addEventListener('click', function () {
        var status = lab.querySelector('[data-sample-status]');
        var label = btn.textContent.trim().replace(/\s+/g, ' ');
        var reading = lab.querySelector('[data-reading="' + btn.getAttribute('data-sample') + '"]');
        if (status) {
          status.textContent = label + ' pressed. It is a real button, with a focus ring, a pressed state and a hit area of at least 44 px on touch.';
        }
        if (reading) {
          btn.animate
            ? btn.animate([{ transform: 'scale(.97)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' })
            : null;
        }
      });
    });
  }

  /* ---------- palette audit ---------- */
  var PALETTE = [
    { token: 'Canvas', hex: '#f6ede3', ink: '#242426', role: 'Soft shell, the default ground' },
    { token: 'Elevated card', hex: '#fdfaf6', ink: '#242426', role: 'Spec sheets, panels, drawers' },
    { token: 'Lilac mist', hex: '#d3cae2', ink: '#242426', role: 'Object figures, the lilac spread' },
    { token: 'Charcoal', hex: '#242426', ink: '#f6ede3', role: 'Header bar, dark bands, body ink' },
    { token: 'Deep bronze', hex: '#3b2c1d', ink: '#f6ede3', role: 'The second dark, hardware figures' },
    { token: 'Canary gold', hex: '#d8ad56', ink: '#1a1a1c', role: 'Primary buttons and the metal itself' },
    { token: 'Gold pale', hex: '#efdcb2', ink: '#242426', role: 'Sheen, tickets on dark, receipts' },
    { token: 'Muted ink', hex: '#5b5348', ink: '#f6ede3', role: 'Secondary prose on shell' },
    { token: 'Gold ink', hex: '#7a5c26', ink: '#f6ede3', role: 'Gold words in running text' },
    { token: 'Error clay', hex: '#8a3a22', ink: '#fdfaf6', role: 'Form errors, failing pairs' }
  ];

  var body = document.querySelector('[data-palette-body]');
  if (body) {
    var rows = PALETTE.map(function (row) {
      /* hex is the ground unless the row is an ink token */
      var ground = toRGBA(row.hex);
      var ink = toRGBA(row.ink);
      var isInkToken = row.token.indexOf('ink') !== -1;
      var ratio = isInkToken ? contrast(ground, ink) : contrast(ink, ground);
      var v = verdict(ratio);
      var pairName = isInkToken ? row.ink + ' on ' + row.hex : row.hex + ' ground, ' + row.ink + ' ink';
      return '<tr>' +
        '<td style="white-space:nowrap"><span class="swatch" style="background:' + row.hex + '"></span>' + row.token + '</td>' +
        '<td><span class="palette-hex">' + row.hex.toUpperCase() + '</span><small style="display:block;color:var(--ink-soft);font-size:.82rem">' + row.role + '</small></td>' +
        '<td><span class="palette-hex">' + pairName.replace(/#[0-9a-f]{6}/gi, function (m) { return m.toUpperCase(); }) + '</span></td>' +
        '<td><span class="ratio' + (v.pass ? '' : ' is-fail') + '"><b>' + fmt(ratio) + '</b>' +
        '<span class="badge-pass">' + v.label + '</span></span></td>' +
        '</tr>';
    }).join('');
    body.innerHTML = rows;
  }
})();
