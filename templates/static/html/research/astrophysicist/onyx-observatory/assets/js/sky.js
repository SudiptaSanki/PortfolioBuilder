/* Onyx Observatory — sky page: hydrogen heat map, ASCII dispersion,
   guide-scope eyes, popover/tooltip, capture carousel */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.Onyx && window.Onyx.reduced;

  /* ============================================================
     1. 21-cm heat map
     ============================================================ */
  var stage = $('[data-heat]');
  var canvas = $('[data-heat-canvas]');
  var GW = 360;
  var GH = 180;
  var field = new Float32Array(GW * GH);
  var velocity = new Float32Array(GW * GH);
  var mode = 'column';
  var ramps = {
    column: [[0, '#070C1A'], [0.16, '#0A1E38'], [0.36, '#0B3B5C'], [0.56, '#0E7490'], [0.74, '#06B6D4'], [0.88, '#84CC16'], [1, '#F4FFD6']],
    velocity: [[0, '#070C1A'], [0.2, '#101F3F'], [0.44, '#0E7490'], [0.68, '#22D3EE'], [0.86, '#EEF2F7'], [1, '#FFFFFF']]
  };

  function hash(x, y) {
    var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function noise2(x, y) {
    var xi = Math.floor(x);
    var yi = Math.floor(y);
    var xf = smooth(x - xi);
    var yf = smooth(y - yi);
    var a = hash(xi, yi);
    var b = hash(xi + 1, yi);
    var c = hash(xi, yi + 1);
    var d = hash(xi + 1, yi + 1);
    return (a + (b - a) * xf) * (1 - yf) + (c + (d - c) * xf) * yf;
  }
  function fbm(x, y) {
    var v = 0;
    var amp = 0.5;
    for (var i = 0; i < 4; i += 1) {
      v += noise2(x, y) * amp;
      x *= 2.03;
      y *= 2.01;
      amp *= 0.5;
    }
    return v;
  }

  var RAD = Math.PI / 180;
  var GAL_POLE_RA = 192.85948 * RAD;
  var GAL_POLE_DEC = 27.12825 * RAD;
  var GAL_LON0 = 122.93192 * RAD;

  function galactic(raH, decDeg) {
    var ra = raH * 15 * RAD;
    var dec = decDeg * RAD;
    var sinB = Math.sin(dec) * Math.sin(GAL_POLE_DEC) + Math.cos(dec) * Math.cos(GAL_POLE_DEC) * Math.cos(ra - GAL_POLE_RA);
    var b = Math.asin(Math.max(-1, Math.min(1, sinB))) / RAD;
    var y = Math.cos(dec) * Math.sin(ra - GAL_POLE_RA);
    var x = Math.sin(dec) * Math.cos(GAL_POLE_DEC) - Math.cos(dec) * Math.sin(GAL_POLE_DEC) * Math.cos(ra - GAL_POLE_RA);
    var l = ((Math.atan2(y, x) / RAD) + 360) % 360;
    return { b: b, l: l };
  }

  var BLOBS = [
    [5.6, -5.4, 5.2, 1.0], [5.4, -70, 4.0, 1.1], [0.9, -72, 2.4, 0.8],
    [20.6, 40.2, 4.4, 0.95], [17.8, -29.2, 5.0, 1.0], [6.6, 0.4, 6.0, 0.6],
    [3.4, 31.0, 3.4, 0.4], [10.6, -59.0, 3.0, 0.5], [16.2, -24.4, 2.6, 0.45],
    [22.4, -6.0, 3.2, 0.35], [12.1, 9.4, 3.6, 0.28]
  ];

  function buildField() {
    for (var y = 0; y < GH; y += 1) {
      var dec = 90 - (y + 0.5) * (180 / GH);
      for (var x = 0; x < GW; x += 1) {
        var rah = (x + 0.5) * (24 / GW);
        var g = galactic(rah, dec);
        var plane = Math.exp(-Math.pow(g.b / 7.6, 2)) * 0.62;
        var halo = Math.exp(-Math.pow(g.b / 26, 2)) * 0.16;
        var cloud = 0;
        for (var i = 0; i < BLOBS.length; i += 1) {
          var b0 = BLOBS[i];
          var dRa = Math.abs(((rah - b0[0] + 36) % 24) - 12) * 15;
          var dDec = dec - b0[1];
          var d2 = (dRa * dRa + dDec * dDec) / (b0[2] * b0[2]);
          cloud += b0[3] * Math.exp(-d2);
        }
        var grain = fbm(x * 0.055, y * 0.11) * 0.3 + fbm(x * 0.22 + 8, y * 0.4) * 0.12;
        var v = plane + halo + cloud + grain - 0.06;
        field[y * GW + x] = Math.max(0, Math.min(1, v));

        var vv = 0.5 + 0.34 * Math.sin(g.l * RAD * 1.0 + 0.4) + (fbm(x * 0.06 + 3, y * 0.12) - 0.5) * 0.42 + plane * 0.2;
        velocity[y * GW + x] = Math.max(0, Math.min(1, vv));
      }
    }
  }

  function rampColor(stops, t) {
    for (var i = 1; i < stops.length; i += 1) {
      if (t <= stops[i][0]) {
        var p = (t - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0] || 1);
        var a = hex(stops[i - 1][1]);
        var b = hex(stops[i][1]);
        return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, a[2] + (b[2] - a[2]) * p];
      }
    }
    var last = hex(stops[stops.length - 1][1]);
    return last;
  }
  function hex(h) {
    return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  }

  var off = document.createElement('canvas');
  off.width = GW;
  off.height = GH;
  var offCtx = off.getContext('2d');

  function paintMap() {
    if (!offCtx) return;
    var src = mode === 'column' ? field : velocity;
    var stops = ramps[mode];
    var img = offCtx.createImageData(GW, GH);
    for (var i = 0; i < src.length; i += 1) {
      var c = rampColor(stops, src[i]);
      img.data[i * 4] = c[0];
      img.data[i * 4 + 1] = c[1];
      img.data[i * 4 + 2] = c[2];
      img.data[i * 4 + 3] = 255;
    }
    offCtx.putImageData(img, 0, 0);
    draw();
  }

  var ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;

  function draw() {
    if (!ctx || !stage) return;
    var rect = stage.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(1, Math.round(rect.width * dpr));
    var h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var cssW = rect.width;
    var cssH = rect.height;
    ctx.clearRect(0, 0, cssW, cssH);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(off, 0, 0, cssW, cssH);

    // graticule
    ctx.save();
    ctx.strokeStyle = 'rgba(238,242,247,0.13)';
    ctx.lineWidth = 1;
    ctx.font = '9px "Commit Mono", monospace';
    ctx.fillStyle = 'rgba(154,170,196,0.75)';
    for (var hh = 0; hh <= 24; hh += 2) {
      var gx = (hh / 24) * cssW;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, cssH);
      ctx.globalAlpha = hh % 6 === 0 ? 0.55 : 0.22;
      ctx.stroke();
    }
    for (var dd = -60; dd <= 60; dd += 30) {
      var gy = ((90 - dd) / 180) * cssH;
      ctx.globalAlpha = dd === 0 ? 0.5 : 0.25;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(cssW, gy);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(154,170,196,0.65)';
    ['0h', '6h', '12h', '18h', '24h'].forEach(function (lab, i) {
      ctx.fillText(lab, Math.min(cssW - 18, Math.max(4, (i / 4) * cssW + (i === 0 ? 4 : i === 4 ? -18 : -8))), cssH - 6);
    });
    ['+60°', '+30°', '0°', '−30°', '−60°'].forEach(function (lab, i) {
      ctx.fillText(lab, 6, Math.max(12, (i / 4) * cssH + (i === 0 ? 14 : i === 4 ? -4 : 4)));
    });
    ctx.restore();
  }

  if (canvas && stage) {
    buildField();
    paintMap();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    var pending = false;
    window.addEventListener('resize', function () {
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () { pending = false; draw(); });
    });

    var cross = $('[data-heat-cross]');
    var crossV = $('[data-heat-v]');
    var crossH = $('[data-heat-h]');
    var read = $('[data-heat-read]');
    var raOut = $('[data-ra]');
    var decOut = $('[data-dec]');
    var valOut = $('[data-value]');
    var measureLabel = $('[data-measure-label]');

    function raText(u) {
      var hours = u * 24;
      var h = Math.floor(hours);
      var m = Math.round((hours - h) * 60);
      if (m === 60) { h = (h + 1) % 24; m = 0; }
      return (h < 10 ? '0' : '') + h + 'h ' + (m < 10 ? '0' : '') + m + 'm';
    }
    function decText(v) {
      var dec = 90 - v * 180;
      var sign = dec < 0 ? '−' : '+';
      var abs = Math.abs(dec);
      var d = Math.floor(abs);
      var m = Math.round((abs - d) * 60);
      if (m === 60) { d += 1; m = 0; }
      return sign + d + '° ' + (m < 10 ? '0' : '') + m + '′';
    }

    var lastU = null;
    var lastV = null;

    function paintReadout(u, v) {
      var gx = Math.min(GW - 1, Math.floor(u * GW));
      var gy = Math.min(GH - 1, Math.floor(v * GH));
      var val = (mode === 'column' ? field : velocity)[gy * GW + gx];
      if (cross) cross.classList.add('is-on');
      if (crossV) crossV.style.left = (u * 100).toFixed(2) + '%';
      if (crossH) crossH.style.top = (v * 100).toFixed(2) + '%';
      if (read) read.style.opacity = '1';
      if (raOut) raOut.textContent = raText(u);
      if (decOut) decOut.textContent = decText(v);
      if (measureLabel) measureLabel.textContent = mode === 'column' ? 'N(H I)' : 'V LSR';
      if (valOut) valOut.textContent = mode === 'column'
        ? (val * 0.42).toFixed(2) + ' Jy/beam'
        : Math.round(val * 640 - 320) + ' km/s';
    }

    function move(e) {
      var rect = stage.getBoundingClientRect();
      lastU = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      lastV = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      paintReadout(lastU, lastV);
    }

    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerenter', move);
    stage.addEventListener('pointerleave', function () {
      if (cross) cross.classList.remove('is-on');
      if (read) read.style.opacity = '0.55';
    });

    var modeBtns = $$('[data-map-mode]');
    var ramp = $('[data-ramp]');
    modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = btn.getAttribute('data-map-mode');
        modeBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        if (ramp) ramp.style.background = 'linear-gradient(90deg,' + ramps[mode].map(function (s) { return s[1] + ' ' + (s[0] * 100) + '%'; }).join(',') + ')';
        var lo = $('.heat-legend .mono');
        var hi = $$('.heat-legend .mono')[1];
        if (lo) lo.textContent = mode === 'column' ? '0.00' : '−320';
        if (hi) hi.textContent = mode === 'column' ? '0.42 Jy/beam' : '+320 km/s';
        if (measureLabel) measureLabel.textContent = mode === 'column' ? 'N(H I)' : 'V LSR';
        if (lastU !== null) paintReadout(lastU, lastV);
        paintMap();
      });
    });
  }

  /* ============================================================
     2. ASCII dispersion reveal
     ============================================================ */
  var pre = $('[data-ascii]');
  var asciiBody = $('[data-ascii-body]');
  var replay = $('[data-ascii-replay]');
  var charOut = $('[data-ascii-chars]');
  var COLS = 68;
  var ROWS = 46;
  var GLYPHS = ' .:-=+*#%@';

  function buildAscii() {
    var rows = [];
    for (var r = 0; r < ROWS; r += 1) {
      var pulse = 27 + (1 - r / (ROWS - 1)) * 18;
      var row = '';
      for (var c = 0; c < COLS; c += 1) {
        var d = c - pulse;
        var peak = Math.exp(-(d * d) / 3.4);
        var shoulder = Math.exp(-Math.pow(d - 4.5, 2) / 26) * 0.22;
        var noise = hash(c * 3.1 + 7, r * 5.7 + 2) * 0.17;
        var v = Math.min(1, peak + shoulder + noise * (1 - peak));
        row += GLYPHS[Math.min(GLYPHS.length - 1, Math.round(v * (GLYPHS.length - 1)))];
      }
      rows.push(row);
    }
    return rows;
  }
  var ASCII = buildAscii();

  function rowHtml(row) {
    var out = '';
    var run = row[0];
    var cls = grade(row[0]);
    for (var i = 1; i < row.length; i += 1) {
      var next = grade(row[i]);
      if (next === cls) { run += row[i]; }
      else { out += '<span class="' + cls + '">' + run + '</span>'; run = row[i]; cls = next; }
    }
    out += '<span class="' + cls + '">' + run + '</span>';
    return out;
  }
  function grade(ch) {
    var idx = GLYPHS.indexOf(ch);
    if (idx >= 8) return 'g4';
    if (idx >= 6) return 'g3';
    if (idx >= 3) return 'g2';
    return 'g1';
  }

  var asciiPlayed = false;
  var asciiTimer = null;

  function playAscii() {
    if (!pre) return;
    clearInterval(asciiTimer);
    if (asciiBody) {
      asciiBody.classList.remove('is-scanning');
      void asciiBody.offsetWidth;
      asciiBody.classList.add('is-scanning');
      setTimeout(function () { asciiBody.classList.remove('is-scanning'); }, 1700);
    }
    if (reduced) {
      pre.innerHTML = ASCII.map(rowHtml).join('\n');
      setChars(COLS * ROWS);
      return;
    }
    var shown = 0;
    pre.innerHTML = ASCII.slice(0, 2).map(rowHtml).join('\n') + '\n';
    setChars(COLS * 2);
    var r = 2;
    asciiTimer = setInterval(function () {
      r += 1;
      if (r >= ROWS) {
        pre.innerHTML = ASCII.map(rowHtml).join('\n');
        setChars(COLS * ROWS);
        clearInterval(asciiTimer);
        return;
      }
      pre.innerHTML = ASCII.slice(0, r).map(rowHtml).join('\n');
      setChars(COLS * r);
    }, 26);
  }
  function setChars(n) {
    if (charOut) charOut.textContent = n.toLocaleString('en-US') + ' glyphs';
    if (pre) pre.setAttribute('data-chars', String(n));
  }

  if (pre && !asciiPlayed) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !asciiPlayed) {
          asciiPlayed = true;
          playAscii();
          io.disconnect();
        }
      }, { threshold: 0.25 });
      io.observe(pre);
    } else {
      playAscii();
      asciiPlayed = true;
    }
  }
  if (replay) replay.addEventListener('click', playAscii);

  /* ============================================================
     3. guide-scope eyes
     ============================================================ */
  var eyes = $('[data-eyes]');
  if (eyes) {
    var scopes = $$('[data-scope]', eyes);
    var dxOut = $('[data-dx]');
    var dyOut = $('[data-dy]');
    var blip = $('[data-blip]');

    function track(e) {
      var rect = eyes.getBoundingClientRect();
      var nx = 0;
      var ny = 0;
      scopes.forEach(function (scope) {
        var sr = scope.getBoundingClientRect();
        var cx = sr.left + sr.width / 2;
        var cy = sr.top + sr.height / 2;
        var dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width * 0.5)));
        var dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height * 0.8)));
        if (scope === scopes[0]) { nx = dx; ny = dy; }
        var pupil = $('[data-pupil]', scope);
        if (pupil) pupil.setAttribute('transform', 'translate(' + (dx * 9).toFixed(2) + ' ' + (dy * 9).toFixed(2) + ')');
      });
      eyes.setAttribute('data-dx', nx.toFixed(2));
      eyes.setAttribute('data-dy', ny.toFixed(2));
      if (dxOut) dxOut.textContent = (nx >= 0 ? '+' : '') + nx.toFixed(2);
      if (dyOut) dyOut.textContent = (ny >= 0 ? '+' : '') + ny.toFixed(2);
      if (blip) {
        blip.style.left = (e.clientX - rect.left) + 'px';
        blip.style.top = (e.clientY - rect.top) + 'px';
        blip.classList.add('is-on');
      }
    }

    eyes.addEventListener('pointermove', track);
    eyes.addEventListener('pointerleave', function () {
      scopes.forEach(function (scope) {
        var pupil = $('[data-pupil]', scope);
        if (pupil) pupil.setAttribute('transform', 'translate(0 0)');
      });
      eyes.setAttribute('data-dx', '0.00');
      eyes.setAttribute('data-dy', '0.00');
      if (dxOut) dxOut.textContent = '+0.00';
      if (dyOut) dyOut.textContent = '+0.00';
      if (blip) blip.classList.remove('is-on');
    });

    function blink() {
      scopes.forEach(function (s) { s.classList.add('is-blinking'); });
      setTimeout(function () { scopes.forEach(function (s) { s.classList.remove('is-blinking'); }); }, 150);
      setTimeout(blink, 2800 + Math.random() * 4200);
    }
    if (!reduced) setTimeout(blink, 2600);
  }

  /* ============================================================
     4. popover + tooltip
     ============================================================ */
  var popBtn = $('[data-pop]');
  var popPanel = $('[data-pop-panel]');
  if (popBtn && popPanel) {
    var popOpenedAt = 0;
    function placePop() {
      var r = popBtn.getBoundingClientRect();
      var w = Math.min(320, window.innerWidth - 28);
      popPanel.style.width = w + 'px';
      var left = Math.max(14, Math.min(window.innerWidth - w - 14, r.left));
      var top = r.bottom + 10;
      popPanel.style.left = left + 'px';
      popPanel.style.top = '0px';
      var h = popPanel.offsetHeight;
      if (top + h > window.innerHeight - 14) top = Math.max(14, r.top - h - 10);
      popPanel.style.top = top + 'px';
    }
    function closePop() {
      popPanel.classList.remove('is-open');
      popBtn.setAttribute('aria-expanded', 'false');
    }
    popBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = popPanel.classList.toggle('is-open');
      popBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { popOpenedAt = Date.now(); placePop(); }
    });
    document.addEventListener('click', function (e) {
      if (!popPanel.classList.contains('is-open')) return;
      if (popPanel.contains(e.target) || popBtn.contains(e.target)) return;
      closePop();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePop(); });
    window.addEventListener('scroll', function () {
      if (!popPanel.classList.contains('is-open')) return;
      if (Date.now() - popOpenedAt < 600) return;
      closePop();
    }, { passive: true });
    window.addEventListener('resize', function () {
      if (popPanel.classList.contains('is-open')) placePop();
    });
  }

  var tipEl = $('[data-tooltip]');
  $$('[data-tip]').forEach(function (trigger) {
    function show() {
      if (!tipEl) return;
      tipEl.textContent = trigger.getAttribute('data-tip');
      tipEl.classList.add('is-on');
      var r = trigger.getBoundingClientRect();
      var w = tipEl.offsetWidth;
      var left = Math.max(12 + w / 2, Math.min(window.innerWidth - 12 - w / 2, r.left + r.width / 2));
      tipEl.style.left = left + 'px';
      tipEl.style.top = r.top + 'px';
    }
    function hide() { if (tipEl) tipEl.classList.remove('is-on'); }
    trigger.addEventListener('mouseenter', show);
    trigger.addEventListener('focus', show);
    trigger.addEventListener('mouseleave', hide);
    trigger.addEventListener('blur', hide);
  });

  /* ============================================================
     5. capture carousel
     ============================================================ */
  var carousel = $('[data-carousel]');
  if (carousel) {
    var track = $('[data-track]', carousel);
    var num = $('[data-slide-num]', carousel);
    var dots = $$('[data-dot]', carousel);
    var prev = $('[data-prev]', carousel);
    var next = $('[data-next]', carousel);
    var slideCount = $$('.slide', carousel).length;
    var index = 0;

    function paint() {
      if (num) num.textContent = String(index + 1);
      dots.forEach(function (d, i) { d.setAttribute('aria-current', i === index ? 'true' : 'false'); });
    }
    function go(i) {
      index = Math.max(0, Math.min(slideCount - 1, i));
      track.scrollTo({ left: track.clientWidth * index, behavior: reduced ? 'auto' : 'smooth' });
      paint();
    }
    var raf = null;
    track.addEventListener('scroll', function () {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = null;
        var i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
        if (i !== index) { index = Math.max(0, Math.min(slideCount - 1, i)); paint(); }
      });
    }, { passive: true });
    if (prev) prev.addEventListener('click', function () { go(index - 1); });
    if (next) next.addEventListener('click', function () { go(index + 1); });
    dots.forEach(function (d) {
      d.addEventListener('click', function () { go(Number(d.getAttribute('data-dot'))); });
    });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });

    // mouse drag
    var down = false;
    var startX = 0;
    var startScroll = 0;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true;
      startX = e.clientX;
      startScroll = track.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      track.scrollLeft = startScroll - (e.clientX - startX);
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false;
      go(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)));
    });

    paint();
  }
})();
