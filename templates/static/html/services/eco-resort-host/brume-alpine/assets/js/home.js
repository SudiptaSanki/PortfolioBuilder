/* Brume Alpine: home scene, season swap, pour meter, lift board */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* ---------------- colour helpers ---------------- */
  function hexRgb(hex) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function mixRgb(a, b, t) {
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ',' +
      Math.round(a[1] + (b[1] - a[1]) * t) + ',' +
      Math.round(a[2] + (b[2] - a[2]) * t) + ')';
  }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function css(c) { return 'rgb(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ')'; }
  function normPal(p) {
    var out = {};
    for (var k in p) {
      var v = p[k];
      if (typeof v === 'string' && v.charAt(0) === '#') out[k] = hexRgb(v);
      else if (Array.isArray(v)) out[k] = v.slice();
      else out[k] = v;
    }
    return out;
  }

  /* ---------------- seasons ---------------- */
  var SEASONS = {
    powder: {
      label: 'Powder Day', temp: '-9', snow: '34', depth: 168, tag: 'Snowing, 14:20',
      wind: '18 km/h NW', windBar: 26, vis: '400 m', visBar: 14,
      groom: '6 runs by 09:20', groomBar: 55, snowBar: 78,
      headline: 'Snow is stacking on the north side.',
      advice: 'The summit cable is on wind hold; Brume I is running every 5 minutes. Stay below the treeline until the squall passes.',
      pal: {
        skyTop: '#1B2B44', skyBottom: '#8FA9BF', sun: '#DCE8F5', sunA: 0.3,
        far: '#5E7B99', mid: '#35516F', near: '#1B3049', cap: '#E8F1F8',
        tower: '#0B1524', cabin: '#F97316', cable: [226, 238, 249], mist: 0.16, stars: 0
      },
      particles: 'snow'
    },
    bluebird: {
      label: 'Bluebird', temp: '-14', snow: '0', depth: 182, tag: 'Clear, 08:15',
      wind: '6 km/h N', windBar: 8, vis: '60 km', visBar: 98,
      groom: '9 runs by 06:10', groomBar: 88, snowBar: 84,
      headline: 'Not a cloud on the ridge.',
      advice: 'Summit cable running with a 4 minute wait. The north couloirs are wind-scoured; the Crête du Corbeau traverse is the better line today.',
      pal: {
        skyTop: '#1D4F9E', skyBottom: '#B7D6EE', sun: '#FFF7E0', sunA: 0.9,
        far: '#7FA2C2', mid: '#46719A', near: '#22456A', cap: '#FAFDFF',
        tower: '#122036', cabin: '#F97316', cable: [236, 245, 253], mist: 0.05, stars: 0
      },
      particles: 'sparkle'
    },
    night: {
      label: 'Night Ski', temp: '-11', snow: '6', depth: 176, tag: 'Lights on, 19:05',
      wind: '9 km/h SW', windBar: 13, vis: '1.2 km under lights', visBar: 30,
      groom: '4 lower runs, 18:40', groomBar: 40, snowBar: 81,
      headline: 'The lower slope is lit until 21:30.',
      advice: 'Brume I runs for night skiing; the summit cable closed at 16:20. Rental lights are free at the lodge desk after 17:00.',
      pal: {
        skyTop: '#070D1B', skyBottom: '#1B2A46', sun: '#E9F2FF', sunA: 0.7,
        far: '#2A4162', mid: '#182C49', near: '#091426', cap: '#B9CCE2',
        tower: '#060C17', cabin: '#F97316', cable: [168, 195, 226], mist: 0.08, stars: 1
      },
      particles: 'snow'
    },
    spring: {
      label: 'Spring Corn', temp: '+4', snow: '0', depth: 96, tag: 'Soft snow, 11:40',
      wind: '22 km/h S', windBar: 31, vis: '12 km, haze', visBar: 62,
      groom: '4 runs by 05:30', groomBar: 36, snowBar: 44,
      headline: 'Firm at eight, corn by eleven.',
      advice: 'Summit cable closes at 15:00 for cable inspection. South-facing runs turn slushy after midday; the north side holds until about 14:30.',
      pal: {
        skyTop: '#4C7EA8', skyBottom: '#D3E6F2', sun: '#F6FBFF', sunA: 0.55,
        far: '#8FAABF', mid: '#6A8BA6', near: '#446682', cap: '#F0F6FA',
        tower: '#233A50', cabin: '#F97316', cable: [222, 235, 246], mist: 0.12, stars: 0
      },
      particles: 'sparkle'
    }
  };

  var current = 'powder';

  /* ---------------- ridge geometry ---------------- */
  function seeded(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function makeRidge(seed, base, amp, count) {
    var rand = seeded(seed);
    var pts = [];
    for (var i = 0; i < count; i++) {
      var x = -0.15 + (i / (count - 1)) * 1.3;
      var wave = Math.sin(i * 0.9 + seed) * 0.5 + Math.sin(i * 0.37 + seed * 0.3) * 0.5;
      var spike = Math.pow(Math.abs(Math.sin(i * 1.71 + seed * 0.9)), 5);
      var y = base - amp * (0.35 + 0.32 * wave + 0.85 * spike) - rand() * amp * 0.15;
      pts.push({ x: x, y: y });
    }
    return pts;
  }

  var RIDGES = [
    { pts: makeRidge(7, 0.56, 0.16, 15), depth: 0.22, parallax: 0.012 },
    { pts: makeRidge(23, 0.67, 0.13, 13), depth: 0.16, parallax: 0.026 },
    { pts: makeRidge(41, 0.79, 0.1, 11), depth: 0.1, parallax: 0.045 }
  ];

  var STARS = (function () {
    var r = seeded(91), a = [];
    for (var i = 0; i < 90; i++) a.push({ x: r(), y: r() * 0.62, s: 0.5 + r() * 1.2, p: r() * 6.28 });
    return a;
  })();

  var TREES = (function () {
    var r = seeded(53), a = [];
    for (var i = 0; i < 26; i++) a.push({ x: r(), h: 0.06 + r() * 0.1, w: 0.012 + r() * 0.014, y: 0.88 + r() * 0.1 });
    return a;
  })();

  /* ---------------- scene ---------------- */
  function Scene(canvas, opts) {
    opts = opts || {};
    var ctx = canvas.getContext('2d');
    var dpr = 1, w = 0, h = 0;
    var t = 0, last = 0, active = true, visible = true;
    var from = null, to = normPal(SEASONS[current].pal), mixT = 1;
    var particles = [], sprites = [];
    var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    var raf = 0;
    var self = this;

    function palette() {
      if (!from || mixT >= 1) return to;
      var out = {};
      for (var k in to) {
        if (typeof to[k] === 'number') {
          out[k] = from[k] + (to[k] - from[k]) * mixT;
        } else {
          out[k] = [
            from[k][0] + (to[k][0] - from[k][0]) * mixT,
            from[k][1] + (to[k][1] - from[k][1]) * mixT,
            from[k][2] + (to[k][2] - from[k][2]) * mixT
          ];
        }
      }
      return out;
    }

    function resize() {
      var r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
      draw(0);
    }

    function buildParticles() {
      var r = seeded(17);
      particles = [];
      sprites = [];
      var n = opts.dense ? 90 : 64;
      for (var i = 0; i < n; i++) {
        particles.push({
          x: r() * w, y: r() * h,
          r: 0.7 + r() * 1.8,
          vy: 14 + r() * 42,
          vx: -6 - r() * 18,
          a: 0.25 + r() * 0.6,
          p: r() * 6.28
        });
      }
      for (var j = 0; j < 26; j++) {
        sprites.push({ x: r() * w, y: h * (0.45 + r() * 0.45), s: 1 + r() * 2.4, p: r() * 6.28 });
      }
    }

    function cableY(u) {
      return h * (0.30 + u * 0.014) + Math.sin(u * Math.PI) * h * 0.075;
    }

    function ridgeY(layer, u) {
      var pts = layer.pts;
      for (var i = 0; i < pts.length - 1; i++) {
        if (u >= pts[i].x && u <= pts[i + 1].x) {
          var f = (u - pts[i].x) / (pts[i + 1].x - pts[i].x);
          return (pts[i].y + (pts[i + 1].y - pts[i].y) * f) * h;
        }
      }
      return pts[pts.length - 1].y * h;
    }

    function drawMountains(p, dt) {
      for (var l = 0; l < RIDGES.length; l++) {
        var layer = RIDGES[l];
        var col = l === 0 ? p.far : (l === 1 ? p.mid : p.near);
        var shift = (pointer.x * 6 + (opts.scroll ? window.scrollY * layer.parallax : 0)) * (l + 1) * 0.4;
        ctx.beginPath();
        ctx.moveTo(-w * 0.2 - shift, h + 2);
        for (var i = 0; i < layer.pts.length; i++) {
          var pt = layer.pts[i];
          ctx.lineTo(pt.x * w - shift, pt.y * h);
        }
        ctx.lineTo(w * 1.2 - shift, h + 2);
        ctx.closePath();
        ctx.fillStyle = css(col);
        ctx.fill();

        // snow on the upper faces
        var topY = h;
        for (var m = 0; m < layer.pts.length; m++) topY = Math.min(topY, layer.pts[m].y * h);
        var snow = ctx.createLinearGradient(0, topY, 0, h * 0.86);
        snow.addColorStop(0, 'rgba(235,246,253,' + (0.26 - l * 0.05) + ')');
        snow.addColorStop(0.55, 'rgba(235,246,253,0)');
        ctx.fillStyle = snow;
        ctx.fill();

        // snow cap line
        ctx.beginPath();
        for (var k = 0; k < layer.pts.length; k++) {
          var q = layer.pts[k];
          var x = q.x * w - shift, y = q.y * h;
          if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(232,241,248,' + (0.5 - l * 0.08) + ')';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // lower shading
        var grad = ctx.createLinearGradient(0, h * 0.5, 0, h);
        grad.addColorStop(0, 'rgba(8,16,30,0)');
        grad.addColorStop(1, 'rgba(8,16,30,' + (0.24 + l * 0.06) + ')');
        ctx.fillStyle = grad;
        ctx.fill();
      }
    }

    function drawPines(p) {
      ctx.fillStyle = css(p.near);
      for (var i = 0; i < TREES.length; i++) {
        var tr = TREES[i];
        var x = tr.x * w, base = h * 0.995, hh = tr.h * h, ww = tr.w * w;
        ctx.beginPath();
        ctx.moveTo(x, base - hh);
        ctx.lineTo(x - ww, base);
        ctx.lineTo(x + ww, base);
        ctx.closePath();
        ctx.fill();
      }
      var g = ctx.createLinearGradient(0, h * 0.86, 0, h);
      g.addColorStop(0, 'rgba(8,14,25,0)');
      g.addColorStop(1, 'rgba(6,11,20,0.85)');
      ctx.fillStyle = g;
      ctx.fillRect(0, h * 0.86, w, h * 0.14);
    }

    function drawTreeline(p) {
      ctx.fillStyle = css(p.tower);
      ctx.globalAlpha = 0.7;
      for (var i = 0; i < 24; i++) {
        var u = 0.02 + i * 0.042;
        var y = ridgeY(RIDGES[2], u);
        var hh = w * (0.008 + ((i * 7) % 9) * 0.0018);
        var ww = hh * 0.42;
        ctx.beginPath();
        ctx.moveTo(u * w, y - hh);
        ctx.lineTo(u * w - ww, y + 3);
        ctx.lineTo(u * w + ww, y + 3);
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function drawCable(p, dt) {
      var u, x, y;
      var cableA = p.cable;

      // pylons
      [0.16, 0.52, 0.86].forEach(function (pu, idx) {
        var px = pu * w;
        var top = cableY(pu);
        var base = h * (0.79 + idx * 0.005);
        ctx.strokeStyle = css(p.tower);
        ctx.lineCap = 'round';
        ctx.lineWidth = Math.max(1.6, w * 0.0035);
        ctx.beginPath();
        ctx.moveTo(px - w * 0.006, base);
        ctx.lineTo(px - w * 0.0015, top);
        ctx.moveTo(px + w * 0.006, base);
        ctx.lineTo(px + w * 0.0015, top);
        ctx.stroke();
        ctx.lineWidth = Math.max(1, w * 0.0016);
        for (var b = 1; b <= 3; b++) {
          var by = top + (base - top) * (b / 4);
          var bw = w * 0.006 * (b / 4 + 0.35);
          ctx.beginPath();
          ctx.moveTo(px - bw, by);
          ctx.lineTo(px + bw, by);
          ctx.stroke();
        }
      });

      // haul rope, two lines
      [0, 2.2].forEach(function (off) {
        ctx.beginPath();
        for (var i = 0; i <= 60; i++) {
          u = 0.03 + (i / 60) * 0.95;
          x = u * w; y = cableY(u) + off;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = rgba(p.cable, off ? 0.3 : 0.55);
        ctx.lineWidth = off ? 1 : 1.4;
        ctx.stroke();
      });

      // cabins
      var us = [(0.1 + t * 0.014) % 1, (0.52 + t * 0.014) % 1, (0.8 + t * 0.009) % 1];
      us.forEach(function (cu, i) {
        var cx = cu * w;
        var cy = cableY(cu) + (i % 2 ? 2.2 : 0);
        var sway = Math.sin(t * 1.4 + i) * 0.8;
        var cw = Math.max(9, Math.min(18, w * 0.019));
        var chh = cw * 0.78;
        ctx.strokeStyle = rgba(p.cable, 0.6);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + sway, cy + 7);
        ctx.stroke();
        ctx.fillStyle = css(p.cabin);
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(cx - cw / 2 + sway, cy + 6, cw, chh, 2.5) : ctx.rect(cx - cw / 2 + sway, cy + 6, cw, chh);
        ctx.fill();
        ctx.fillStyle = 'rgba(15,23,42,0.55)';
        ctx.fillRect(cx - cw * 0.32 + sway, cy + 8, cw * 0.22, chh * 0.38);
        ctx.fillRect(cx + cw * 0.1 + sway, cy + 8, cw * 0.22, chh * 0.38);
      });
    }

    function drawLodge(p) {
      var u = 0.29;
      var x = u * w;
      var y = ridgeY(RIDGES[2], u) + 1;
      var bw = Math.max(16, w * 0.03), bh = bw * 0.5;
      ctx.fillStyle = 'rgba(9,16,29,0.92)';
      ctx.fillRect(x, y - bh, bw, bh);
      ctx.beginPath();
      ctx.moveTo(x - 3, y - bh);
      ctx.lineTo(x + bw / 2, y - bh - bw * 0.28);
      ctx.lineTo(x + bw + 3, y - bh);
      ctx.closePath();
      ctx.fillStyle = 'rgba(232,241,248,0.85)';
      ctx.fill();
      ctx.fillStyle = '#F97316';
      ctx.fillRect(x + bw * 0.22, y - bh * 0.62, bw * 0.16, bh * 0.3);
      ctx.fillRect(x + bw * 0.6, y - bh * 0.62, bw * 0.16, bh * 0.3);
    }

    function drawSky(p, dt) {
      var g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, css(p.skyTop));
      g.addColorStop(1, css(p.skyBottom));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      if (p.stars > 0.02) {
        STARS.forEach(function (s) {
          var a = p.stars * (0.35 + 0.65 * Math.abs(Math.sin(t * 0.7 + s.p)));
          ctx.fillStyle = 'rgba(226,238,252,' + (a * 0.8) + ')';
          ctx.fillRect(s.x * w, s.y * h, s.s, s.s);
        });
      }

      // sun or moon glow
      var sx = w * (0.74 + pointer.x * 0.012);
      var sy = h * (0.17 + pointer.y * 0.01);
      var glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, w * 0.42);
      glow.addColorStop(0, rgba(p.sun, p.sunA));
      glow.addColorStop(0.35, rgba(p.sun, p.sunA * 0.22));
      glow.addColorStop(1, rgba(p.sun, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      var discA = current === 'night' ? 0.85 : Math.min(1, p.sunA);
      var discR = current === 'night' ? h * 0.032 : h * 0.042;
      var dg = ctx.createRadialGradient(sx, sy, discR * 0.2, sx, sy, discR * 2.4);
      dg.addColorStop(0, rgba(p.sun, discA * 0.9));
      dg.addColorStop(0.42, rgba(p.sun, discA * 0.55));
      dg.addColorStop(1, rgba(p.sun, 0));
      ctx.beginPath();
      ctx.arc(sx, sy, discR * 2.4, 0, Math.PI * 2);
      ctx.fillStyle = dg;
      ctx.fill();

      // drifting mist
      for (var i = 0; i < 3; i++) {
        var mx = ((t * (6 + i * 4) + i * w * 0.4) % (w * 1.5)) - w * 0.25;
        var my = h * (0.46 + i * 0.09);
        var mg = ctx.createRadialGradient(mx, my, 0, mx, my, w * 0.34);
        mg.addColorStop(0, 'rgba(236,245,252,' + (p.mist * (0.9 - i * 0.15)) + ')');
        mg.addColorStop(1, 'rgba(236,245,252,0)');
        ctx.fillStyle = mg;
        ctx.fillRect(0, my - h * 0.12, w, h * 0.24);
      }
    }

    function drawParticles(p, dt) {
      var mode = SEASONS[current].particles;
      if (mode === 'snow') {
        ctx.fillStyle = 'rgba(248,252,255,0.85)';
        particles.forEach(function (s) {
          if (!reduce) {
            s.y += s.vy * dt;
            s.x += s.vx * dt + Math.sin(t * 0.9 + s.p) * 0.18;
            if (s.y > h + 4) { s.y = -6; s.x = Math.random() * w; }
            if (s.x < -6) s.x = w + 6;
          }
          ctx.globalAlpha = s.a;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      } else {
        sprites.forEach(function (s) {
          var a = 0.2 + 0.75 * Math.abs(Math.sin(t * 1.3 + s.p));
          ctx.strokeStyle = 'rgba(248,252,255,' + a + ')';
          ctx.lineWidth = 0.9;
          var r = s.s * 2.4;
          ctx.beginPath();
          ctx.moveTo(s.x - r, s.y); ctx.lineTo(s.x + r, s.y);
          ctx.moveTo(s.x, s.y - r); ctx.lineTo(s.x, s.y + r);
          ctx.stroke();
        });
      }
    }

    function draw(dt) {
      if (!w || !h) return;
      var p = palette();
      pointer.x += (pointer.tx - pointer.x) * 0.6;
      pointer.y += (pointer.ty - pointer.y) * 0.6;
      if (from) { mixT += dt * 2.4; if (mixT >= 1) { mixT = 1; from = null; } }

      drawSky(p, dt);
      drawMountains(p, dt);
      drawTreeline(p);
      drawLodge(p);
      drawCable(p, dt);
      drawParticles(p, dt);
      drawPines(p);

      // frame shading
      var v = ctx.createLinearGradient(0, 0, 0, h);
      v.addColorStop(0, 'rgba(8,14,25,0.18)');
      v.addColorStop(0.35, 'rgba(8,14,25,0)');
      v.addColorStop(1, 'rgba(8,14,25,0.3)');
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, w, h);
    }

    function frame(ts) {
      if (!last) last = ts;
      var dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      t += dt;
      draw(dt);
      if (!reduce) raf = window.requestAnimationFrame(frame);
    }

    function start() {
      if (reduce || raf) return;
      last = 0;
      raf = window.requestAnimationFrame(frame);
    }
    function stop() {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }

    this.setSeason = function (key) {
      if (!SEASONS[key]) return;
      current = key;
      var target = normPal(SEASONS[key].pal);
      from = palette();
      to = target;
      mixT = reduce ? 1 : 0;
      buildParticles();
      if (reduce) { from = null; draw(0); }
      if (opts.onSeason) opts.onSeason(key);
    };
    this.refresh = function () { resize(); };
    this.setPointer = function (nx, ny) { pointer.tx = nx; pointer.ty = ny; };

    resize();
    if (reduce) draw(0);

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible && !document.hidden) start(); else stop();
      }, { threshold: 0.02 });
      io.observe(canvas);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else if (visible) start();
    });
    window.addEventListener('resize', function () { resize(); });
    if (window.ResizeObserver) {
      new ResizeObserver(function () { resize(); }).observe(canvas);
    }

    canvas.addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect();
      self.setPointer(clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1), clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1));
    });
    canvas.addEventListener('pointerleave', function () { self.setPointer(0, 0); });

    this.start = start;
    this.palette = palette;
  }

  /* ---------------- season UI ---------------- */
  var heroCanvas = document.getElementById('hero-canvas');
  var seasonCanvas = document.getElementById('season-canvas');
  var heroScene = heroCanvas ? new Scene(heroCanvas, { scroll: true }) : null;
  var seasonScene = seasonCanvas ? new Scene(seasonCanvas, { dense: true }) : null;

  function setText(sel, value) {
    document.querySelectorAll(sel).forEach(function (el) { el.textContent = value; });
  }
  function setBar(name, pct) {
    var bar = document.querySelector('[data-bar="' + name + '"]');
    if (bar) bar.style.width = pct + '%';
  }

  function applySeason(key) {
    var s = SEASONS[key];
    if (!s) return;
    current = key;
    document.querySelectorAll('[data-season]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-season') === key ? 'true' : 'false');
    });
    if (heroScene) heroScene.setSeason(key);
    if (seasonScene) seasonScene.setSeason(key);

    setText('[data-season-snow]', s.snow);
    setText('[data-season-depth]', s.depth + ' cm');
    setText('[data-season-temp]', s.temp);
    setText('[data-season-tag]', s.tag);
    setText('[data-season-value="snowDepth"]', s.depth + ' cm');
    setText('[data-season-value="wind"]', s.wind);
    setText('[data-season-value="visibility"]', s.vis);
    setText('[data-season-value="groom"]', s.groom);
    setText('[data-season-headline]', s.headline);
    setText('[data-season-advice]', s.advice);
    setText('[data-rail-report]', s.temp + ' °C · ' + s.snow + ' cm new');
    setText('[data-rail-temp]', s.temp + ' °C');
    setText('[data-rail-wind]', s.wind);
    setText('[data-rail-snow]', s.snow + ' cm');
    setBar('snow', s.snowBar);
    setBar('wind', s.windBar);
    setBar('vis', s.visBar);
    setBar('groom', s.groomBar);

    var heroC = document.getElementById('hero-canvas');
    var seasonC = document.getElementById('season-canvas');
    if (heroC) heroC.setAttribute('aria-label', 'Drawn view of the Brume ridge in ' + s.label + ' conditions, with the gondola cable crossing three towers and two cabins on the line.');
    if (seasonC) seasonC.setAttribute('aria-label', 'The Brume ridge drawn for ' + s.label + ': ' + s.tag + '. The summit cable and two cabins are on the line.');
  }

  document.querySelectorAll('[data-season]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-season');
      applySeason(key);
      if (window.Brume) {
        window.Brume.toast({
          title: SEASONS[key].label + ' · ' + SEASONS[key].tag,
          text: SEASONS[key].advice,
          tone: key === 'powder' ? 'signal' : 'info',
          duration: 7000
        });
      }
    });
  });

  /* ---------------- pour meter ---------------- */
  function initPour() {
    var section = document.getElementById('pour');
    var canvas = document.getElementById('pour-canvas');
    if (!section || !canvas) return;
    var ctx = canvas.getContext('2d');
    var altEl = document.querySelector('[data-pour-alt]');
    var stageEl = document.querySelector('[data-pour-stage]');
    var pctEl = document.querySelector('[data-pour-pct]');
    var w = 0, h = 0, dpr = 1, fill = 0, target = 0, time = 0, raf = 0, inView = false, lastAlt = -1;
    var bubbles = [];
    var stages = [
      { at: 0, name: 'Village square' },
      { at: 0.34, name: 'Belvédère mid-station' },
      { at: 0.9, name: 'Summit ridge' }
    ];

    function resize() {
      var r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bubbles = [];
      var rr = seeded(5);
      for (var i = 0; i < 16; i++) bubbles.push({ x: rr() * w, y: rr(), s: 0.8 + rr() * 2, sp: 0.1 + rr() * 0.22 });
      draw(true);
    }

    function computeTarget() {
      var rect = section.getBoundingClientRect();
      var vh = window.innerHeight;
      var start = section.offsetTop - vh * 0.62;
      var end = section.offsetTop + section.offsetHeight - vh * 0.48;
      target = clamp((window.scrollY - start) / Math.max(1, end - start), 0, 1);
    }

    function draw(force) {
      if (!w) return;
      if (!force) fill += (target - fill) * (reduce ? 1 : 0.12);
      var p = fill;
      ctx.clearRect(0, 0, w, h);

      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, 'rgba(220,232,255,0.28)');
      bg.addColorStop(1, 'rgba(220,232,255,0.05)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      var level = h * (0.03 + 0.94 * p);
      var surf = h - level;
      var amp = Math.max(1.6, w * 0.035);
      var grad = ctx.createLinearGradient(0, surf, 0, h);
      grad.addColorStop(0, '#60A5FA');
      grad.addColorStop(0.35, '#3B82F6');
      grad.addColorStop(1, '#1D4ED8');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, surf + Math.sin(time * 1.1) * amp);
      var steps = 24;
      for (var i = 0; i <= steps; i++) {
        var x = (i / steps) * w;
        var y = surf + Math.sin(time * 1.2 + (i / steps) * 5.5) * amp * 0.55 + Math.sin(time * 0.7 + (i / steps) * 9) * amp * 0.28;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(248,252,255,0.75)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (var j = 0; j <= steps; j++) {
        var xx = (j / steps) * w;
        var yy = surf + Math.sin(time * 1.2 + (j / steps) * 5.5) * amp * 0.55 + Math.sin(time * 0.7 + (j / steps) * 9) * amp * 0.28;
        if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.stroke();

      // bubbles
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, surf + 2, w, h - surf);
      ctx.clip();
      bubbles.forEach(function (b) {
        var by = h - (((time * b.sp + b.y) % 1) * Math.max(1, level));
        ctx.beginPath();
        ctx.arc(b.x, by, b.s, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(240,248,255,0.34)';
        ctx.fill();
      });
      ctx.restore();

      // tube inner shading
      var sh = ctx.createLinearGradient(0, 0, w, 0);
      sh.addColorStop(0, 'rgba(255,255,255,0.24)');
      sh.addColorStop(0.35, 'rgba(255,255,255,0)');
      sh.addColorStop(1, 'rgba(15,23,42,0.12)');
      ctx.fillStyle = sh;
      ctx.fillRect(0, 0, w, h);

      var alt = Math.round((1640 + p * 1218) / 2) * 2;
      if (alt !== lastAlt) {
        lastAlt = alt;
        altEl.textContent = alt.toLocaleString('en-US');
      }
      var stage = stages[0].name;
      stages.forEach(function (s) { if (p >= s.at) stage = s.name; });
      if (p > 0.985) stage = 'Pointe de la Brume, 2,858 m';
      stageEl.textContent = stage;
      pctEl.textContent = Math.round(p * 100) + '%';
    }

    function frame(ts) {
      if (!last) last = ts;
      var dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      time += dt;
      computeTarget();
      draw(false);
      if (inView && !document.hidden && !reduce) raf = window.requestAnimationFrame(frame);
    }
    var last = 0;

    function start() {
      if (reduce || raf) return;
      last = 0;
      raf = window.requestAnimationFrame(frame);
    }
    function stop() {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) { computeTarget(); start(); } else stop();
      }, { threshold: 0.01 });
      io.observe(section);
    } else {
      inView = true;
      start();
    }
    window.addEventListener('scroll', function () {
      computeTarget();
      if (reduce) draw(true);
    }, { passive: true });
    window.addEventListener('resize', resize);
    if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else if (inView) start();
    });
    resize();
    computeTarget();
    fill = target;
    draw(true);
    if (reduce) draw(true);
  }

  /* ---------------- lift board ---------------- */
  var BOARD = [
    {
      headline: 'Summit cable on hold.',
      text: 'Ridge wind is 64 km/h and rising. Brume I is running; the summit car waits at the Belvédère until the gust front clears.',
      lifts: [
        { name: 'Télécabine Brume I', type: 'Gondola · 22 cabins', status: 'Running', state: 'ok', wait: '4 min' },
        { name: 'Téléphérique du Sommet', type: 'Cable car · 2 cars', status: 'Wind hold', state: 'hold', wait: 'Hold' },
        { name: 'Fil Neige', type: 'Surface lift · 280 m', status: 'Running', state: 'ok', wait: 'No queue' },
        { name: 'Tapis des Mésanges', type: 'Carpet · 90 m', status: 'Open', state: 'ok', wait: 'No queue' }
      ]
    },
    {
      headline: 'All cables running.',
      text: 'Ridge wind dropped to 38 km/h at 09:02. The summit car is turning again; the first car up leaves at 09:15.',
      lifts: [
        { name: 'Télécabine Brume I', type: 'Gondola · 22 cabins', status: 'Running', state: 'ok', wait: '3 min' },
        { name: 'Téléphérique du Sommet', type: 'Cable car · 2 cars', status: 'Running', state: 'ok', wait: '14 min' },
        { name: 'Fil Neige', type: 'Surface lift · 280 m', status: 'Running', state: 'ok', wait: 'No queue' },
        { name: 'Tapis des Mésanges', type: 'Carpet · 90 m', status: 'Open', state: 'ok', wait: 'No queue' }
      ]
    },
    {
      headline: 'Brume I running a cabin short.',
      text: 'Cabin 14 is out for its annual inspection. Spacing is 9 minutes at the village deck until the mechanics clear it.',
      lifts: [
        { name: 'Télécabine Brume I', type: 'Gondola · 21 cabins', status: 'Delayed', state: 'delay', wait: '9 min' },
        { name: 'Téléphérique du Sommet', type: 'Cable car · 2 cars', status: 'Running', state: 'ok', wait: '18 min' },
        { name: 'Fil Neige', type: 'Surface lift · 280 m', status: 'Running', state: 'ok', wait: 'No queue' },
        { name: 'Tapis des Mésanges', type: 'Carpet · 90 m', status: 'Open', state: 'ok', wait: 'No queue' }
      ]
    }
  ];
  var boardIndex = 0;
  var watched = {};

  function clock() {
    var d = new Date();
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    return pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }

  function renderBoard() {
    var host = document.querySelector('[data-board-rows]');
    if (!host) return;
    var set = BOARD[boardIndex];
    host.innerHTML = '';
    set.lifts.forEach(function (lift, i) {
      var row = document.createElement('div');
      row.className = 'lift-row';

      var name = document.createElement('div');
      name.className = 'lift-name';
      var b = document.createElement('b'); b.textContent = lift.name;
      var span = document.createElement('span'); span.textContent = lift.type;
      name.appendChild(b); name.appendChild(span);

      var pill = document.createElement('span');
      pill.className = 'status-pill';
      pill.setAttribute('data-state', lift.state);
      pill.textContent = lift.status;

      var wait = document.createElement('span');
      wait.className = 'lift-wait';
      wait.textContent = lift.wait;

      var upd = document.createElement('span');
      upd.className = 'lift-upd';
      upd.textContent = clock();

      var watch = document.createElement('button');
      watch.type = 'button';
      watch.className = 'watch-btn';
      watch.setAttribute('aria-pressed', watched[lift.name] ? 'true' : 'false');
      watch.textContent = watched[lift.name] ? 'Watching' : 'Watch';
      watch.addEventListener('click', function () {
        watched[lift.name] = !watched[lift.name];
        watch.setAttribute('aria-pressed', watched[lift.name] ? 'true' : 'false');
        watch.textContent = watched[lift.name] ? 'Watching' : 'Watch';
        if (window.Brume) {
          window.Brume.toast({
            title: watched[lift.name] ? 'Watching ' + lift.name : 'Stopped watching',
            text: watched[lift.name] ? 'We will flag a hold or closure on this line.' : 'No more alerts for ' + lift.name + '.',
            tone: 'info',
            duration: 4500
          });
        }
      });

      row.appendChild(name);
      row.appendChild(pill);
      row.appendChild(wait);
      row.appendChild(upd);
      row.appendChild(watch);
      host.appendChild(row);
    });

    var headline = document.querySelector('[data-board-headline]');
    var text = document.querySelector('[data-board-text]');
    var time = document.querySelector('[data-board-time]');
    if (headline) headline.textContent = set.headline;
    if (text) text.textContent = set.text;
    if (time) time.textContent = 'Board read ' + clock();
  }

  var refreshing = false;
  function refreshBoard() {
    if (refreshing) return;
    refreshing = true;
    var btns = document.querySelectorAll('[data-board-refresh]');
    var label = document.querySelector('[data-refresh-label]');
    var icon = document.querySelector('[data-refresh-icon]');
    btns.forEach(function (b) { b.disabled = true; b.setAttribute('aria-busy', 'true'); });
    if (label) label.textContent = 'Reading board…';
    if (icon) { icon.style.transition = 'transform 700ms linear'; icon.style.transform = 'rotate(360deg)'; }

    window.setTimeout(function () {
      var prev = boardIndex;
      boardIndex = (boardIndex + 1) % BOARD.length;
      renderBoard();
      refreshing = false;
      btns.forEach(function (b) { b.disabled = false; b.removeAttribute('aria-busy'); });
      if (label) label.textContent = 'Refresh board';
      if (icon) { icon.style.transition = 'none'; icon.style.transform = 'none'; }

      var msgs = {
        '0-1': { title: 'Summit cable reopened', text: 'Ridge wind at 38 km/h. First car up at 09:15, wait about 14 minutes.', tone: 'check' },
        '1-2': { title: 'Brume I running a cabin short', text: 'Spacing is 9 minutes at the village deck while cabin 14 is inspected.', tone: 'signal' },
        '2-0': { title: 'Summit cable on wind hold', text: 'Ridge wind 64 km/h and rising. Brume I keeps running to the Belvédère.', tone: 'signal' }
      };
      var m = msgs[prev + '-' + boardIndex];
      if (m && window.Brume) window.Brume.toast({ title: m.title, text: m.text, tone: m.tone, duration: 7000 });
    }, 720);
  }

  var refreshBtns = document.querySelectorAll('[data-board-refresh]');
  refreshBtns.forEach(function (b) { b.addEventListener('click', refreshBoard); });
  if (document.querySelector('[data-board-rows]')) renderBoard();

  /* ---------------- descent strip ---------------- */
  var strip = document.querySelector('[data-strip]');
  var prevBtn = document.querySelector('[data-strip-prev]');
  var nextBtn = document.querySelector('[data-strip-next]');
  if (strip && prevBtn && nextBtn) {
    var step = function () {
      var card = strip.querySelector('.strip-card');
      return card ? card.getBoundingClientRect().width + 14 : 260;
    };
    var sync = function () {
      var max = strip.scrollWidth - strip.clientWidth;
      prevBtn.disabled = strip.scrollLeft <= 2;
      nextBtn.disabled = strip.scrollLeft >= max - 2;
    };
    prevBtn.addEventListener('click', function () { strip.scrollBy({ left: -step() * 2, behavior: reduce ? 'auto' : 'smooth' }); });
    nextBtn.addEventListener('click', function () { strip.scrollBy({ left: step() * 2, behavior: reduce ? 'auto' : 'smooth' }); });
    strip.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  }

  /* ---------------- boot ---------------- */
  applySeason('powder');
  initPour();

  window.setTimeout(function () {
    if (!document.hidden && window.Brume) {
      window.Brume.toast({
        title: 'Summit cable · wind hold',
        text: 'Ridge wind 64 km/h. Brume I is running to the Belvédère every 5 minutes.',
        tone: 'signal',
        duration: 6500
      });
    }
  }, 9000);
})();
