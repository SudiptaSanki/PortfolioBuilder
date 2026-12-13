/* Nordkapp Solstice — Canvas 2D polar-night stage.
   Stars, aurora curtains, a cliff silhouette, the sea and depth-sorted snow.
   Used by the index hero, the lantern page and the atmosphere lab. */
(function () {
  'use strict';

  var NK = (window.NK = window.NK || {});
  var TAU = Math.PI * 2;

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

  function seeded(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function radialSprite(size, r, g, b) {
    var c = document.createElement('canvas');
    c.width = c.height = size;
    var x = c.getContext('2d');
    var grad = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',1)');
    grad.addColorStop(0.35, 'rgba(' + r + ',' + g + ',' + b + ',0.55)');
    grad.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
    x.fillStyle = grad;
    x.fillRect(0, 0, size, size);
    return c;
  }

  function raySprite(r, g, b) {
    var c = document.createElement('canvas');
    c.width = 48;
    c.height = 256;
    var x = c.getContext('2d');
    var grad = x.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0)');
    grad.addColorStop(0.28, 'rgba(' + r + ',' + g + ',' + b + ',0.75)');
    grad.addColorStop(0.62, 'rgba(' + r + ',' + g + ',' + b + ',0.4)');
    grad.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
    x.fillStyle = grad;
    x.fillRect(0, 0, 48, 256);
    var edge = x.createLinearGradient(0, 0, 48, 0);
    edge.addColorStop(0, 'rgba(0,0,0,1)');
    edge.addColorStop(0.4, 'rgba(0,0,0,0)');
    edge.addColorStop(0.6, 'rgba(0,0,0,0)');
    edge.addColorStop(1, 'rgba(0,0,0,1)');
    x.globalCompositeOperation = 'destination-out';
    x.fillStyle = edge;
    x.fillRect(0, 0, 48, 256);
    return c;
  }

  function Sky(canvas, options) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.o = Object.assign(
      {
        snow: 42,
        wind: 4,
        aurora: 62,
        sea: true,
        ridge: true,
        parallax: false,
        seed: 12
      },
      options || {}
    );
    this.w = 1;
    this.h = 1;
    this.time = 0;
    this.last = 0;
    this.running = false;
    this.visible = true;
    this.reduced = NK.reducedMotion ? NK.reducedMotion() : false;
    this.pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    this.stars = [];
    this.flakes = [];
    this.ridgePts = [];
    this.onDraw = null;
    this.rayMint = raySprite(46, 242, 178);
    this.rayIce = raySprite(126, 214, 255);
    this.glow = radialSprite(64, 46, 242, 178);
    this.bind();
    this.resize();
    if (this.reduced) this.render();
  }

  Sky.prototype.bind = function () {
    var self = this;
    this._onResize = function () { self.resize(); if (!self.running) self.render(); };
    this._onPointer = function (e) {
      if (!self.o.parallax) return;
      var rect = self.canvas.getBoundingClientRect();
      if (!rect.width) return;
      self.pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      self.pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    this._onVis = function () {
      self.visible = !document.hidden;
      if (self.visible && self.running) {
        self.last = 0;
        self.frameId = requestAnimationFrame(self.tick.bind(self));
      }
    };
    window.addEventListener('resize', this._onResize);
    if (this.o.parallax) window.addEventListener('pointermove', this._onPointer, { passive: true });
    document.addEventListener('visibilitychange', this._onVis);
  };

  Sky.prototype.resize = function () {
    var rect = this.canvas.getBoundingClientRect();
    var w = Math.max(1, Math.round(rect.width));
    var h = Math.max(1, Math.round(rect.height));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = w;
    this.h = h;
    this.dpr = dpr;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.horizon = h * 0.755;
    this.buildStars();
    this.buildRidge();
    this.buildSnow();
    if (!this.running) this.render();
  };

  Sky.prototype.buildStars = function () {
    var rand = seeded(this.o.seed + 3);
    var count = clamp(Math.round(this.w / 6.5), 50, 260);
    this.stars = [];
    for (var i = 0; i < count; i++) {
      this.stars.push({
        x: rand() * this.w,
        y: rand() * this.h * 0.74,
        r: 0.35 + rand() * 1.15,
        a: 0.25 + rand() * 0.7,
        sp: 0.12 + rand() * 0.5,
        ph: rand() * TAU
      });
    }
  };

  Sky.prototype.buildRidge = function () {
    var rand = seeded(this.o.seed + 9);
    var pts = [];
    var step = 7;
    for (var x = -step; x <= this.w + step; x += step) {
      var n = (x / this.w) * 6;
      var y =
        Math.sin(n * 1.1 + 1.6) * 13 +
        Math.sin(n * 2.7 + 0.4) * 7 +
        Math.sin(n * 5.3 + 2.2) * 3.5;
      // the cape: a broad plateau on the right, with a smaller headland west of it
      var nx = x / this.w;
      var plateau = Math.exp(-Math.pow((nx - 0.68) / 0.085, 4)) * 40;
      var head = Math.exp(-Math.pow((nx - 0.085) / 0.026, 2)) * 19;
      pts.push({ x: x, y: this.horizon - 10 - plateau - head + y + (rand() - 0.5) * 2.2 });
    }
    this.ridgePts = pts;
  };

  Sky.prototype.buildSnow = function () {
    var rand = seeded(this.o.seed + 21);
    var area = this.w * this.h;
    var target = clamp(Math.round((area / 5200) * (this.o.snow / 50)), 0, 620);
    this.flakes = [];
    for (var i = 0; i < target; i++) {
      this.flakes.push(this.makeFlake(rand, true));
    }
  };

  Sky.prototype.makeFlake = function (rand, initial) {
    var z = 0.22 + rand() * 0.78;
    return {
      x: rand() * this.w,
      y: initial ? rand() * this.h : -12 - rand() * 60,
      z: z,
      r: 0.55 + z * 2.1,
      vy: 11 + z * 34,
      sway: 6 + rand() * 18,
      ph: rand() * TAU,
      sp: 0.35 + rand() * 0.7,
      a: 0.18 + z * 0.62
    };
  };

  Sky.prototype.set = function (patch) {
    var resnow = false;
    if (typeof patch.snow === 'number' && patch.snow !== this.o.snow) resnow = true;
    Object.assign(this.o, patch);
    if (resnow) this.buildSnow();
    if (!this.running) this.render();
  };

  Sky.prototype.start = function () {
    if (this.running) return;
    if (this.reduced) { this.render(); return; }
    this.running = true;
    this.last = 0;
    this.frameId = requestAnimationFrame(this.tick.bind(this));
  };

  Sky.prototype.stop = function () {
    this.running = false;
    if (this.frameId) cancelAnimationFrame(this.frameId);
    this.frameId = 0;
  };

  Sky.prototype.tick = function (ts) {
    if (!this.running) return;
    if (!this.last) this.last = ts;
    var dt = Math.min(0.05, (ts - this.last) / 1000);
    this.last = ts;
    if (this.visible) {
      this.time += dt;
      this.update(dt);
      this.draw(dt);
    }
    this.frameId = requestAnimationFrame(this.tick.bind(this));
  };

  Sky.prototype.update = function (dt) {
    var wind = this.o.wind * 1.7;
    this.pointer.x += (this.pointer.tx - this.pointer.x) * Math.min(1, dt * 2.4);
    this.pointer.y += (this.pointer.ty - this.pointer.y) * Math.min(1, dt * 2.4);
    var flakes = this.flakes;
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.vy * dt;
      f.x += (wind * f.z + Math.sin(this.time * f.sp + f.ph) * f.sway * 0.4) * dt;
      if (f.y > this.h + 14) {
        f.y = -14 - Math.random() * 40;
        f.x = Math.random() * this.w;
      }
      if (f.x < -20) f.x = this.w + 10;
      else if (f.x > this.w + 20) f.x = -10;
    }
    if (this.onUpdate) this.onUpdate(dt, this.time);
  };

  Sky.prototype.parallax = function (amount) {
    return this.pointer.x * amount + this.pointer.y * amount * 0.3;
  };

  Sky.prototype.draw = function (dt) {
    var ctx = this.ctx;
    var w = this.w;
    var h = this.h;
    var t = this.time;

    // sky
    var sky = ctx.createLinearGradient(0, 0, 0, this.horizon);
    sky.addColorStop(0, '#050912');
    sky.addColorStop(0.55, '#081226');
    sky.addColorStop(0.86, '#0d1c34');
    sky.addColorStop(1, '#102038');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, this.horizon + 1);

    // stars
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < this.stars.length; i++) {
      var s = this.stars[i];
      var tw = 0.35 + 0.65 * Math.abs(Math.sin(t * s.sp + s.ph));
      ctx.fillStyle = 'rgba(214,235,248,' + (s.a * tw).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(s.x + this.parallax(2), s.y + this.parallax(1), s.r, 0, TAU);
      ctx.fill();
    }
    ctx.restore();

    if (this.o.aurora > 1) this.drawAurora(t);

    // ridge
    if (this.o.ridge) {
      var px = this.parallax(4);
      var ridge = ctx.createLinearGradient(0, this.horizon - 70, 0, this.horizon + 6);
      ridge.addColorStop(0, '#070d19');
      ridge.addColorStop(1, '#040810');
      ctx.beginPath();
      ctx.moveTo(-20, this.horizon + 4);
      for (var p = 0; p < this.ridgePts.length; p++) {
        ctx.lineTo(this.ridgePts[p].x + px, this.ridgePts[p].y);
      }
      ctx.lineTo(w + 20, this.horizon + 4);
      ctx.closePath();
      ctx.fillStyle = ridge;
      ctx.fill();

      ctx.beginPath();
      for (var q = 0; q < this.ridgePts.length; q++) {
        if (q === 0) ctx.moveTo(this.ridgePts[q].x + px, this.ridgePts[q].y);
        else ctx.lineTo(this.ridgePts[q].x + px, this.ridgePts[q].y);
      }
      ctx.strokeStyle = 'rgba(198,226,240,0.16)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // sea
    if (this.o.sea) {
      var sea = ctx.createLinearGradient(0, this.horizon, 0, h);
      sea.addColorStop(0, '#0b1830');
      sea.addColorStop(0.25, '#081226');
      sea.addColorStop(1, '#050b16');
      ctx.fillStyle = sea;
      ctx.fillRect(0, this.horizon, w, h - this.horizon);

      // aurora light on the water
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      var refl = ctx.createLinearGradient(0, this.horizon, 0, this.horizon + h * 0.16);
      refl.addColorStop(0, 'rgba(46,242,178,' + (0.1 * this.o.aurora / 100).toFixed(3) + ')');
      refl.addColorStop(1, 'rgba(46,242,178,0)');
      ctx.fillStyle = refl;
      ctx.fillRect(0, this.horizon, w, h * 0.16);
      ctx.restore();

      // a few cold wave lines
      ctx.strokeStyle = 'rgba(154,184,210,0.10)';
      ctx.lineWidth = 1;
      for (var r = 0; r < 9; r++) {
        var yy = this.horizon + 8 + r * 9 + Math.sin(t * 0.5 + r) * 1.6;
        ctx.beginPath();
        ctx.moveTo(0, yy);
        ctx.bezierCurveTo(w * 0.3, yy + 2, w * 0.62, yy - 2, w, yy + 1);
        ctx.stroke();
      }
    }

    // page-specific layers (fireworks, lanterns)
    if (this.onDraw) this.onDraw(ctx, dt, t);

    // snow
    if (this.flakes.length) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      var flakes = this.flakes;
      for (var k = 0; k < flakes.length; k++) {
        var f = flakes[k];
        var depthShift = this.parallax(10 * f.z);
        ctx.fillStyle = 'rgba(230,244,252,' + f.a.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(f.x + depthShift, f.y, f.r, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
  };

  Sky.prototype.drawAurora = function (t) {
    var ctx = this.ctx;
    var w = this.w;
    var h = this.h;
    var k = this.o.aurora / 100;
    var curtains = [
      { y: h * 0.235, amp: 24, f: 0.0042, sp: 0.16, hgt: h * 0.30, a: 0.19, ph: 0.4, ray: this.rayMint, mx: 7 },
      { y: h * 0.325, amp: 34, f: 0.0031, sp: -0.11, hgt: h * 0.34, a: 0.13, ph: 2.1, ray: this.rayIce, mx: 5 },
      { y: h * 0.175, amp: 17, f: 0.0055, sp: 0.22, hgt: h * 0.22, a: 0.10, ph: 4.2, ray: this.rayMint, mx: 3 }
    ];

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // soft base glow
    ctx.globalAlpha = 0.12 * k;
    var gw = w * 0.9;
    ctx.drawImage(this.glow, w * 0.12, h * 0.16, gw, h * 0.42);
    ctx.globalAlpha = 1;

    for (var c = 0; c < curtains.length; c++) {
      var cu = curtains[c];
      var shift = this.parallax(cu.mx);
      var top = cu.y + Math.sin(t * cu.sp + cu.ph) * 9 + shift * 0.5;

      var g = ctx.createLinearGradient(0, top - 30, 0, top + cu.hgt);
      g.addColorStop(0, 'rgba(140,255,220,0)');
      g.addColorStop(0.3, 'rgba(46,242,178,' + (cu.a * k).toFixed(3) + ')');
      g.addColorStop(0.62, 'rgba(126,240,226,' + (cu.a * 0.55 * k).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(46,242,178,0)');
      ctx.fillStyle = g;

      ctx.beginPath();
      var x;
      for (x = -30; x <= w + 30; x += 12) {
        var yy =
          top +
          Math.sin(x * cu.f + t * cu.sp * 2 + cu.ph) * cu.amp +
          Math.sin(x * cu.f * 2.3 - t * 0.4) * cu.amp * 0.35;
        if (x === -30) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      for (x = w + 30; x >= -30; x -= 16) {
        var yb =
          top +
          cu.hgt * 0.62 +
          Math.sin(x * cu.f * 1.2 + t * cu.sp * 1.4 + cu.ph + 1) * cu.amp * 0.8;
        ctx.lineTo(x, yb);
      }
      ctx.closePath();
      ctx.fill();

      // vertical curtain rays
      var rays = 14;
      for (var r = 0; r < rays; r++) {
        var nx = (r / rays + t * 0.0025 * (c % 2 ? -1 : 1) + c * 0.11) % 1;
        if (nx < 0) nx += 1;
        var rx = nx * w;
        var ry =
          top +
          Math.sin(rx * cu.f + t * cu.sp * 2 + cu.ph) * cu.amp +
          Math.sin(rx * cu.f * 2.3 - t * 0.4) * cu.amp * 0.35;
        var len = cu.hgt * (0.5 + 0.5 * Math.abs(Math.sin(r * 1.7 + t * 0.22 + c)));
        var alpha = 0.5 * k * (0.35 + 0.65 * Math.abs(Math.sin(r * 2.3 + t * 0.4)));
        ctx.globalAlpha = alpha;
        ctx.drawImage(cu.ray, rx - 12, ry, 24 + (r % 3) * 5, len);
      }
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  };

  Sky.prototype.render = function () {
    this.draw(0);
  };

  Sky.prototype.destroy = function () {
    this.stop();
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('pointermove', this._onPointer);
    document.removeEventListener('visibilitychange', this._onVis);
  };

  NK.Sky = Sky;
})();
