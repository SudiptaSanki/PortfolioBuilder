/* Cairn Editions. Wave refraction bench.
   A Canvas 2D reading of the Codrops "Wavy Shader": a per-pixel sine
   displacement with chromatic channel separation and gaussian click ripples.
   A 620 px working buffer is upscaled to the frame, which keeps the loop
   cheap enough for phones while the distortion stays continuous.
   No dependencies. Exposes window.CairnWave. */
(function () {
  'use strict';

  var TAU = Math.PI * 2;

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function CairnWave(options) {
    var opts = options || {};
    this.canvas = opts.canvas;
    if (!this.canvas) return;
    this.variant = opts.variant || 'proof';
    this.frame = opts.frame || this.canvas.closest('.wave-frame');

    this.params = { cell: 16, amp: 4, chrom: 1, speed: 0.8 };
    this.ripples = [];
    this.pointer = null;
    this.running = false;
    this.time = 0;
    this.lastTs = 0;
    this.frames = 0;
    this.fpsClock = 0;
    this.fpsEl = opts.fpsEl || null;
    this.scale = 1;
    this.pxRatio = 1;

    this.ctx = this.canvas.getContext('2d');
    this.source = document.createElement('canvas');
    this.sctx = this.source.getContext('2d', { willReadFrequently: true });
    this.buf = document.createElement('canvas');
    this.bctx = this.buf.getContext('2d', { willReadFrequently: true });
    this.out = null;
    this.srcData = null;

    this.resize = this.resize.bind(this);
    this.tick = this.tick.bind(this);

    if ('ResizeObserver' in window) {
      this.observer = new ResizeObserver(this.resize);
      this.observer.observe(this.canvas);
    } else {
      window.addEventListener('resize', this.resize);
    }

    var self = this;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { self.buildSource(); });
    }

    this.bind();
    this.resize();
    this.start();
  }

  CairnWave.prototype.bind = function () {
    var self = this;
    var c = this.canvas;

    var addRipple = function (clientX, clientY) {
      var r = c.getBoundingClientRect();
      var nx = (clientX - r.left) / r.width;
      var ny = (clientY - r.top) / r.height;
      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;
      self.ripples.push({
        x: nx * self.buf.width,
        y: ny * self.buf.height,
        t0: self.time,
        amp: 16 * self.pxRatio
      });
      if (self.ripples.length > 5) self.ripples.shift();
      if (self.frame) self.frame.classList.add('is-touched');
    };

    c.addEventListener('pointerdown', function (e) {
      addRipple(e.clientX, e.clientY);
    });
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      self.pointer = {
        x: ((e.clientX - r.left) / r.width) * self.buf.width,
        y: ((e.clientY - r.top) / r.height) * self.buf.height
      };
      if (self.frame) self.frame.classList.add('is-touched');
    });
    c.addEventListener('pointerleave', function () { self.pointer = null; });
    c.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        var r = c.getBoundingClientRect();
        addRipple(r.left + r.width / 2, r.top + r.height / 2);
      }
    });
  };

  CairnWave.prototype.resize = function () {
    var rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var dpr = clamp(window.devicePixelRatio || 1, 1, 2);
    this.scale = dpr;
    var w = Math.round(rect.width * dpr);
    var h = Math.round(rect.height * dpr);
    if (this.canvas.width === w && this.canvas.height === h && this.srcData) return;
    this.canvas.width = w;
    this.canvas.height = h;
    this.buildSource();
  };

  CairnWave.prototype.buildSource = function () {
    var rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    var sw = clamp(Math.round(rect.width), 300, 640);
    var sh = Math.round(sw * (rect.height / rect.width));
    this.source.width = sw;
    this.source.height = sh;
    this.buf.width = sw;
    this.buf.height = sh;
    this.pxRatio = sw / rect.width;

    var x = this.sctx;
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, sw, sh);

    if (this.variant === 'jacket') this.paintJacket(x, sw, sh);
    else this.paintProof(x, sw, sh);

    this.srcData = x.getImageData(0, 0, sw, sh).data;
    this.out = this.bctx.createImageData(sw, sh);
    var alpha = this.out.data;
    for (var i = 3; i < alpha.length; i += 4) alpha[i] = 255;

    if (!this.running) this.draw();
  };

  CairnWave.prototype.paintProof = function (x, w, h) {
    var g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#0c463e');
    g.addColorStop(0.46, '#115e54');
    g.addColorStop(1, '#380b1d');
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);

    var rw = x.createRadialGradient(w * 0.72, h * 0.18, 0, w * 0.72, h * 0.18, w * 0.62);
    rw.addColorStop(0, 'rgba(243,201,105,0.30)');
    rw.addColorStop(0.55, 'rgba(243,201,105,0.06)');
    rw.addColorStop(1, 'rgba(243,201,105,0)');
    x.fillStyle = rw;
    x.fillRect(0, 0, w, h);

    x.strokeStyle = 'rgba(250,237,241,0.20)';
    x.lineWidth = 1;
    x.strokeRect(w * 0.035, h * 0.05, w * 0.93, h * 0.9);

    x.save();
    x.translate(w * 0.74, h * 0.6);
    for (var i = 0; i < 9; i += 1) {
      x.beginPath();
      x.arc(0, 0, w * (0.06 + i * 0.045), Math.PI * 1.03, Math.PI * 1.97);
      x.strokeStyle = i % 3 === 0 ? 'rgba(243,201,105,0.6)' : 'rgba(250,237,241,0.22)';
      x.lineWidth = i % 3 === 0 ? 1.4 : 0.8;
      x.stroke();
    }
    x.restore();

    var seed = 7;
    var rnd = function () {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (var gy = 0; gy < h; gy += 8) {
      for (var gx = 0; gx < w; gx += 8) {
        var tt = (gx / w) * 0.7 + (gy / h) * 0.3;
        if (tt < 0.34) continue;
        x.beginPath();
        x.arc(gx + 2, gy + 2, 0.4 + rnd() * 1.1, 0, TAU);
        x.fillStyle = 'rgba(250,237,241,' + (0.05 + rnd() * 0.13) + ')';
        x.fill();
      }
    }

    var fs = Math.round(w * 0.168);
    x.fillStyle = 'rgba(250,237,241,0.96)';
    x.font = '300 ' + fs + 'px Fraunces, Georgia, serif';
    x.textBaseline = 'alphabetic';
    x.fillText('CAIRN', w * 0.07, h * 0.56);

    x.font = '400 ' + Math.round(w * 0.03) + 'px "DM Mono", monospace';
    x.fillStyle = 'rgba(243,201,105,0.95)';
    x.fillText('E D I T I O N S', w * 0.075, h * 0.63);

    x.strokeStyle = 'rgba(243,201,105,0.75)';
    x.beginPath();
    x.moveTo(w * 0.07, h * 0.68);
    x.lineTo(w * 0.42, h * 0.68);
    x.stroke();

    x.font = '400 ' + Math.round(w * 0.022) + 'px "DM Mono", monospace';
    x.fillStyle = 'rgba(250,237,241,0.78)';
    x.fillText('PROOF 04   240 × 320   120 GSM', w * 0.075, h * 0.75);
    x.fillText('PRESS SHEET, 14 NOV 2026', w * 0.075, h * 0.805);

    var tabW = w * 0.155;
    var tabH = h * 0.19;
    x.fillStyle = '#f3c969';
    x.fillRect(w * 0.8, h * 0.72, tabW, tabH);
    x.fillStyle = '#260713';
    x.font = '400 ' + Math.round(w * 0.048) + 'px Fraunces, Georgia, serif';
    x.fillText('900', w * 0.825, h * 0.845);
    x.font = '400 ' + Math.round(w * 0.018) + 'px "DM Mono", monospace';
    x.fillText('COPIES', w * 0.827, h * 0.885);

    x.strokeStyle = 'rgba(250,237,241,0.55)';
    var m = w * 0.018;
    [[0, 0], [w, 0], [0, h], [w, h]].forEach(function (p) {
      x.beginPath();
      x.moveTo(p[0] - (p[0] ? m : -m), p[1]);
      x.lineTo(p[0] + (p[0] ? m : -m) * 0.2, p[1]);
      x.moveTo(p[0], p[1] - (p[1] ? m : -m));
      x.lineTo(p[0], p[1] + (p[1] ? m : -m) * 0.2);
      x.stroke();
    });
  };

  CairnWave.prototype.paintJacket = function (x, w, h) {
    var g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#4a1128');
    g.addColorStop(0.5, '#380b1d');
    g.addColorStop(1, '#260713');
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);

    for (var y = 0; y < h; y += 3) {
      x.fillStyle = 'rgba(250,237,241,' + (y % 6 === 0 ? 0.028 : 0.014) + ')';
      x.fillRect(0, y, w, 1);
    }

    var bandW = w * 0.085;
    x.fillStyle = 'rgba(38,7,19,0.55)';
    x.fillRect(0, 0, bandW, h);
    x.strokeStyle = 'rgba(243,201,105,0.55)';
    x.beginPath();
    x.moveTo(bandW, 0);
    x.lineTo(bandW, h);
    x.stroke();

    x.save();
    x.translate(bandW * 0.52, h * 0.5);
    x.rotate(-Math.PI / 2);
    x.fillStyle = 'rgba(243,201,105,0.9)';
    x.font = '400 ' + Math.round(w * 0.018) + 'px "DM Mono", monospace';
    x.textAlign = 'center';
    x.fillText('C A I R N   E D I T I O N S', 0, 0);
    x.restore();

    var pad = w * 0.045;
    x.strokeStyle = 'rgba(243,201,105,0.72)';
    x.lineWidth = 1.6;
    x.strokeRect(bandW + pad, pad, w - bandW - pad * 2, h - pad * 2);
    x.strokeStyle = 'rgba(243,201,105,0.28)';
    x.lineWidth = 0.8;
    x.strokeRect(bandW + pad * 1.6, pad * 1.6, w - bandW - pad * 3.2, h - pad * 3.2);

    x.save();
    x.translate(w * 0.68, h * 0.4);
    for (var i = 0; i < 16; i += 1) {
      x.beginPath();
      x.arc(0, 0, w * (0.055 + i * 0.014), 0, TAU);
      x.strokeStyle = i % 4 === 0 ? 'rgba(243,201,105,0.5)' : 'rgba(243,201,105,0.16)';
      x.lineWidth = 0.8;
      x.stroke();
    }
    x.restore();

    var left = bandW + pad * 2;
    x.fillStyle = 'rgba(250,237,241,0.96)';
    x.font = '300 ' + Math.round(w * 0.058) + 'px Fraunces, Georgia, serif';
    x.fillText('The Salt', left, h * 0.66);
    x.font = 'italic 300 ' + Math.round(w * 0.058) + 'px Fraunces, Georgia, serif';
    x.fillStyle = 'rgba(243,201,105,0.95)';
    x.fillText('Ledger', left, h * 0.745);

    x.font = '400 ' + Math.round(w * 0.021) + 'px "DM Mono", monospace';
    x.fillStyle = 'rgba(250,237,241,0.72)';
    x.fillText('IMOGEN REITH', left, h * 0.815);
    x.fillText('CE 01  2026', left, h * 0.855);

    var fb = x.createLinearGradient(left, 0, left + w * 0.36, 0);
    fb.addColorStop(0, 'rgba(243,201,105,0)');
    fb.addColorStop(0.4, 'rgba(243,201,105,0.9)');
    fb.addColorStop(0.6, 'rgba(249,228,174,0.95)');
    fb.addColorStop(1, 'rgba(243,201,105,0)');
    x.fillStyle = fb;
    x.fillRect(left, h * 0.885, w * 0.36, h * 0.012);
  };

  CairnWave.prototype.draw = function () {
    if (!this.srcData || !this.out) return;
    var W = this.buf.width;
    var H = this.buf.height;
    var src = this.srcData;
    var out = this.out.data;
    var p = this.params;
    var t = this.time;
    var k = this.pxRatio;

    var cell = Math.max(2, p.cell * k);
    var amp = p.amp * k;
    var chrom = p.chrom * k;
    var waveLen = cell * 7;
    var speed = p.speed;

    var active = [];
    for (var i = 0; i < this.ripples.length; i += 1) {
      var age = t - this.ripples[i].t0;
      if (age >= 0 && age < 3.2) {
        active.push({
          x: this.ripples[i].x,
          y: this.ripples[i].y,
          age: age,
          amp: this.ripples[i].amp,
          sigma: 150 * k + age * 110 * k,
          decay: Math.exp(-age * 1.25)
        });
      }
    }
    this.ripples = this.ripples.filter(function (r) { return t - r.t0 < 3.2; });

    var ptr = this.pointer;

    for (var y = 0; y < H; y += 1) {
      var wave = Math.sin((y / waveLen) * TAU + t * 1.6 * speed) * amp
        + Math.sin((y / (waveLen * 0.43)) * TAU - t * 1.1 * speed) * amp * 0.32;

      var rowRip = [];
      for (var r = 0; r < active.length; r += 1) {
        var dy = y - active[r].y;
        var three = active[r].sigma * 2.6;
        if (dy < -three || dy > three) continue;
        rowRip.push({
          ri: active[r],
          dy2: dy * dy,
          decay: active[r].decay * Math.exp(-(dy * dy) / (2 * active[r].sigma * active[r].sigma))
        });
      }

      var ptrRow = 0;
      if (ptr) {
        var pdy = y - ptr.y;
        ptrRow = Math.exp(-(pdy * pdy) / (2 * Math.pow(60 * k, 2))) * 4 * k;
      }

      var rowBase = y * W * 4;

      for (var x = 0; x < W; x += 1) {
        var disp = wave;

        for (var q = 0; q < rowRip.length; q += 1) {
          var rr = rowRip[q];
          var ddx = x - rr.ri.x;
          var lim = rr.ri.sigma * 2.6;
          if (ddx < -lim || ddx > lim) continue;
          var dist = Math.sqrt(ddx * ddx + rr.dy2);
          disp += rr.ri.amp * Math.sin(dist * 0.045 / k - rr.ri.age * 6.4)
            * Math.exp(-(dist * dist) / (2 * rr.ri.sigma * rr.ri.sigma) - rr.ri.age * 1.25);
        }

        if (ptrRow && ptr) {
          var pxd = x - ptr.x;
          if (pxd > -220 * k && pxd < 220 * k) {
            disp += ptrRow * Math.sin(pxd * 0.02 / k + t * 1.6) * Math.exp(-(pxd * pxd) / (2 * Math.pow(180 * k, 2)));
          }
        }

        var sx = x + disp;
        var xiR = sx + chrom;
        var xiB = sx - chrom;
        xiR = xiR < 0 ? 0 : xiR > W - 1 ? W - 1 : xiR | 0;
        xiB = xiB < 0 ? 0 : xiB > W - 1 ? W - 1 : xiB | 0;
        var xg = sx < 0 ? 0 : sx > W - 1 ? W - 1 : sx | 0;

        var o = rowBase + x * 4;
        out[o] = src[rowBase + xiR * 4];
        out[o + 1] = src[rowBase + xg * 4 + 1];
        out[o + 2] = src[rowBase + xiB * 4 + 2];
      }
    }

    this.bctx.putImageData(this.out, 0, 0);
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.drawImage(this.buf, 0, 0, this.canvas.width, this.canvas.height);
  };

  CairnWave.prototype.tick = function (ts) {
    if (!this.running) return;
    if (!this.lastTs) this.lastTs = ts;
    var dt = Math.min(64, ts - this.lastTs);
    this.lastTs = ts;
    this.time += dt / 1000;

    this.draw();

    this.frames += 1;
    this.fpsClock += dt;
    if (this.fpsClock > 500 && this.fpsEl) {
      this.fpsEl.textContent = Math.round((this.frames * 1000) / this.fpsClock) + ' fps';
      this.frames = 0;
      this.fpsClock = 0;
    }
    this.raf = requestAnimationFrame(this.tick);
  };

  CairnWave.prototype.start = function () {
    if (this.running) return;
    this.running = true;
    this.lastTs = 0;
    this.raf = requestAnimationFrame(this.tick);
  };

  CairnWave.prototype.pause = function () {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
  };

  CairnWave.prototype.toggle = function () {
    if (this.running) this.pause();
    else this.start();
    return this.running;
  };

  CairnWave.prototype.setParam = function (name, value) {
    if (!(name in this.params)) return;
    this.params[name] = value;
  };

  CairnWave.prototype.reset = function () {
    this.params = { cell: 16, amp: 4, chrom: 1, speed: 0.8 };
    this.ripples = [];
  };

  CairnWave.prototype.pulse = function () {
    this.ripples.push({
      x: this.buf.width * 0.5,
      y: this.buf.height * 0.5,
      t0: this.time,
      amp: 18 * this.pxRatio
    });
    if (this.frame) this.frame.classList.add('is-touched');
  };

  window.CairnWave = CairnWave;
})();
