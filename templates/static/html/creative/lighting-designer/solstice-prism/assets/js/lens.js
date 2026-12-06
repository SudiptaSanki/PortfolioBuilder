/* Solstice Prism — optical liquid-glass hero.
   The wave field is drawn straight onto the canvas; the lens re-renders
   that same field at 1.5x inside a circular clip, so it refracts and
   magnifies the contours rather than sampling a bitmap. A screened,
   offset second pass gives the chromatic fringe. */
(function () {
  'use strict';

  var canvas = document.getElementById('lensCanvas');
  var stage = document.getElementById('stage');
  if (!canvas || !stage || !canvas.getContext) return;

  var ctx = canvas.getContext('2d');
  var TAU = Math.PI * 2;

  var PALETTES = {
    day: { surface: [230, 242, 244], band: [24, 60, 67], beam: [45, 79, 232], glow: [45, 79, 232], rim: [255, 255, 255], ink: [15, 41, 46] },
    dusk: { surface: [27, 47, 110], band: [166, 186, 240], beam: [143, 166, 232], glow: [45, 79, 232], rim: [255, 255, 255], ink: [238, 244, 255] },
    deep: { surface: [15, 41, 46], band: [92, 138, 146], beam: [143, 166, 232], glow: [45, 79, 232], rim: [230, 242, 244], ink: [230, 242, 244] }
  };

  var startPhase = (document.documentElement.getAttribute('data-phase') || 'day');
  var palette = clonePalette(PALETTES[startPhase] || PALETTES.day);
  var target = PALETTES[startPhase] || PALETTES.day;

  var w = 0;
  var h = 0;
  var dpr = 1;
  var lens = { x: 0, y: 0, tx: 0, ty: 0, r: 140 };
  var pointer = { x: 0, y: 0, active: false, down: false, hold: 0 };
  var t0 = performance.now();
  var raf = null;
  var visible = true;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lastFrame = 0;

  function clonePalette(source) {
    var out = {};
    Object.keys(source).forEach(function (key) { out[key] = source[key].slice(); });
    return out;
  }

  function rgba(color, alpha) {
    return 'rgba(' + Math.round(color[0]) + ',' + Math.round(color[1]) + ',' + Math.round(color[2]) + ',' + alpha + ')';
  }

  function rgb(color) {
    return 'rgb(' + Math.round(color[0]) + ',' + Math.round(color[1]) + ',' + Math.round(color[2]) + ')';
  }

  function lerpColor(from, to, amount) {
    return [
      from[0] + (to[0] - from[0]) * amount,
      from[1] + (to[1] - from[1]) * amount,
      from[2] + (to[2] - from[2]) * amount
    ];
  }

  function easeTowardPalette(step) {
    var next = clonePalette(palette);
    Object.keys(target).forEach(function (key) {
      next[key] = lerpColor(palette[key], target[key], step);
    });
    return next;
  }

  function resize() {
    var rect = stage.getBoundingClientRect();
    var prevW = w;
    var prevH = h;
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, w > 900 ? 1.5 : 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    lens.r = Math.max(78, Math.min(168, Math.min(w, h) * 0.185));
    if (!prevW) {
      lens.x = lens.tx = w * (w < 760 ? 0.58 : 0.7);
      lens.y = lens.ty = h * (w < 760 ? 0.26 : 0.4);
    } else {
      lens.x = lens.x / prevW * w;
      lens.y = lens.y / prevH * h;
      lens.tx = lens.x;
      lens.ty = lens.y;
    }
    if (reduced) draw(0.4);
  }

  function drawField(time, bandsOnly, boost) {
    if (!bandsOnly) {
      ctx.fillStyle = rgb(palette.surface);
      ctx.fillRect(0, 0, w, h);

      var gx = w * 0.76;
      var gy = h * 0.32;
      var gr = Math.max(w, h) * 0.62;
      var glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
      glow.addColorStop(0, rgba(palette.glow, 0.2));
      glow.addColorStop(0.34, rgba(palette.glow, 0.07));
      glow.addColorStop(0.7, rgba(palette.beam, 0.02));
      glow.addColorStop(1, rgba(palette.glow, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
    }

    var rows = 12;
    var step = w > 900 ? 46 : 26;
    ctx.lineCap = 'round';
    for (var i = 0; i < rows; i += 1) {
      var base = h * (0.02 + i * 0.081);
      ctx.beginPath();
      for (var x = -20; x <= w + 20; x += step) {
        var drift = Math.sin(x * 0.0052 + time * 0.3 + i * 0.46) * (13 + i * 1.2);
        var swell = Math.sin(x * 0.0019 - time * 0.18 + i * 0.82) * (28 + i * 2.4);
        var y = base + drift + swell;
        if (x === -20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      var heavy = i % 4 === 0;
      ctx.strokeStyle = rgba(palette.band, heavy ? 0.2 : 0.085);
      ctx.lineWidth = heavy ? 1.4 : 0.8;
      ctx.stroke();
    }

    for (var k = 0; k < 4; k += 1) {
      ctx.beginPath();
      ctx.arc(w * (0.74 + k * 0.05), h * (0.36 + k * 0.045),
        Math.min(w, h) * (0.18 + k * 0.075) + Math.sin(time * 0.22 + k) * 5, 0, TAU);
      ctx.strokeStyle = rgba(k === 1 ? palette.rim : palette.band, k === 0 ? 0.16 : 0.11);
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    if (!bandsOnly) {
      ctx.beginPath();
      ctx.moveTo(w - 2, 0);
      ctx.lineTo(w + 30, h);
      ctx.lineTo(w + 52, h);
      ctx.lineTo(w + 20, 0);
      ctx.closePath();
      ctx.fillStyle = rgba(palette.beam, 0.045);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(w * 0.8, h * 0.28, Math.min(w, h) * 0.3, -1.9, -1.55);
    ctx.strokeStyle = 'rgba(210,248,0,0.42)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  function drawLens(time) {
    var r = lens.r;
    var x = lens.x;
    var y = lens.y;

    /* contact shadow under the glass */
    ctx.save();
    ctx.translate(x, y + r * 0.94);
    ctx.scale(1, 0.3);
    var shadow = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.16);
    shadow.addColorStop(0, rgba(palette.ink, 0.2));
    shadow.addColorStop(1, rgba(palette.ink, 0));
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.16, 0, TAU);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.clip();

    /* refract: re-render the field magnified around the lens centre */
    var mag = 1.5;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(mag, mag);
    ctx.translate(-x, -y);
    drawField(time, false, 1.9);
    ctx.restore();

    /* chromatic fringe: the same contours, offset and screened */
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.22;
    ctx.translate(x + 2.4, y - 1.2);
    ctx.scale(mag * 1.004, mag * 1.004);
    ctx.translate(-x, -y);
    drawField(time, true);
    ctx.restore();

    /* faint curvature rings near the edge, as a real barrel would show */
    var curve = [0.8, 0.87, 0.93];
    for (var c = 0; c < curve.length; c += 1) {
      ctx.beginPath();
      ctx.arc(x, y, r * curve[c], -2.4 + c * 0.12, -0.9 + c * 0.18);
      ctx.strokeStyle = rgba(palette.rim, 0.1 + c * 0.05);
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    /* fresnel falloff at the rim */
    var rim = ctx.createRadialGradient(x, y, r * 0.6, x, y, r);
    rim.addColorStop(0, rgba(palette.rim, 0));
    rim.addColorStop(0.75, rgba(palette.rim, 0.02));
    rim.addColorStop(0.94, rgba(palette.rim, 0.3));
    rim.addColorStop(0.995, rgba(palette.rim, 0.72));
    ctx.fillStyle = rim;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);

    /* specular highlight, upper left */
    var spec = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, 0, x - r * 0.38, y - r * 0.42, r * 0.7);
    spec.addColorStop(0, rgba(palette.rim, 0.4));
    spec.addColorStop(0.4, rgba(palette.rim, 0.06));
    spec.addColorStop(1, rgba(palette.rim, 0));
    ctx.fillStyle = spec;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);

    /* cool dispersion arc and a chartreuse glint inside the edge */
    ctx.beginPath();
    ctx.arc(x, y, r * 0.984, -2.55, -1.2);
    ctx.strokeStyle = 'rgba(45,79,232,0.5)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, r * 0.974, 0.62, 1.86);
    ctx.strokeStyle = 'rgba(210,248,0,0.42)';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.restore();

    /* barrel edge */
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.strokeStyle = rgba(palette.ink, 0.28);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, y, r + 0.9, 0, TAU);
    ctx.strokeStyle = rgba(palette.rim, 0.5);
    ctx.lineWidth = 1;
    ctx.stroke();

    /* engraved barrel ticks */
    ctx.strokeStyle = rgba(palette.ink, 0.42);
    ctx.lineWidth = 1.2;
    [[-Math.PI / 2, -Math.PI / 2 + 0.15], [Math.PI / 2, Math.PI / 2 - 0.15], [0, 0.15], [Math.PI, Math.PI - 0.15]].forEach(function (pair) {
      ctx.beginPath();
      ctx.arc(x, y, r - 4, pair[0], pair[1]);
      ctx.stroke();
    });

    if (pointer.active) {
      ctx.beginPath();
      ctx.arc(x, y, r + 6, 0, TAU);
      ctx.strokeStyle = rgba(palette.rim, 0.1);
      ctx.lineWidth = 6;
      ctx.stroke();
    }
  }

  function draw(time) {
    drawField(time, false);
    drawLens(time);
  }

  function frame(now) {
    if (!visible) { raf = null; return; }
    var delta = Math.min(64, now - (lastFrame || now));
    lastFrame = now;
    var time = (now - t0) / 1000;

    palette = easeTowardPalette(reduced ? 1 : 1 - Math.exp(-delta / 130));

    if (!pointer.active && !pointer.down) {
      pointer.hold += delta;
      if (pointer.hold > 3200) {
        lens.tx = w * (w < 760 ? 0.56 : 0.72) + Math.sin(time * 0.3) * Math.min(58, w * 0.04);
        lens.ty = h * (w < 760 ? 0.27 : 0.42) + Math.cos(time * 0.24) * Math.min(32, h * 0.04);
      }
    }

    var r = lens.r;
    var minX = w < 760 ? w * 0.42 : w * 0.46;
    var maxX = w - r * 0.98;
    var minY = r * 0.94;
    var maxY = h - Math.max(r * 1.15, h * 0.18);
    lens.tx = Math.max(minX, Math.min(maxX, lens.tx));
    lens.ty = Math.max(minY, Math.min(maxY, lens.ty));

    if (reduced) {
      lens.x = lens.tx;
      lens.y = lens.ty;
    } else {
      lens.x += (lens.tx - lens.x) * 0.14;
      lens.y += (lens.ty - lens.y) * 0.14;
    }

    draw(reduced ? 0.6 : time);

    if (!reduced) raf = requestAnimationFrame(frame);
    else raf = null;
  }

  function start() {
    if (raf) return;
    if (reduced) { frame(performance.now()); return; }
    lastFrame = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
  }

  function setTarget(event) {
    var rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    lens.tx = pointer.x;
    lens.ty = pointer.y;
  }

  function overCopyZone(event) {
    if (event.pointerType === 'touch' || pointer.down) return false;
    var rect = canvas.getBoundingClientRect();
    return (event.clientX - rect.left) < rect.width * 0.4;
  }

  stage.addEventListener('pointermove', function (event) {
    if (event.pointerType === 'touch' && !pointer.down) return;
    if (overCopyZone(event)) return;
    setTarget(event);
    pointer.active = true;
    pointer.hold = 0;
    start();
  }, { passive: true });

  stage.addEventListener('pointerdown', function (event) {
    if (event.target.closest('a, button')) return;
    pointer.down = true;
    pointer.active = true;
    pointer.hold = 0;
    setTarget(event);
    start();
    if (event.pointerType === 'touch') {
      try { canvas.setPointerCapture(event.pointerId); } catch (err) { /* not fatal */ }
    }
  }, { passive: true });

  function release() {
    pointer.down = false;
    pointer.hold = 0;
  }
  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);

  stage.addEventListener('pointerleave', function (event) {
    if (event.pointerType === 'touch') return;
    pointer.active = false;
    pointer.hold = 0;
  });

  document.addEventListener('sp:phase', function (event) {
    target = PALETTES[event.detail.phase] || PALETTES.day;
    start();
  });

  if ('ResizeObserver' in window) {
    new ResizeObserver(function () { resize(); }).observe(stage);
  } else {
    window.addEventListener('resize', resize);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start();
      else stop();
    }, { threshold: 0 });
    io.observe(stage);
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else if (visible) start();
  });

  resize();
  start();
})();
