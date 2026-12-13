/* Maris Polar — wet-lab tanks: pixel krill and polar cod with sonar ping */
(() => {
  'use strict';
  const MP = window.MP;
  MP.tanks = [];

  const sprites = {
    krill: {
      rows: [
        '...##.........',
        '....##........',
        '..###########.',
        '.############+',
        '..##########..',
        '...###..####..',
        '....#.....#...',
      ],
      body: '#F4803F',
      light: '#FFD2AE',
      dark: '#6A2409',
      eye: '#180902',
      scale: 4,
    },
    cod: {
      rows: [
        '..####...........',
        '.#####ddd####....',
        '#############+#..',
        '.#####ddd####....',
        '..####...........',
      ],
      body: '#E4F1F9',
      light: '#FFFFFF',
      dark: '#5C7C8E',
      eye: '#07131D',
      scale: 4,
    },
  };

  const cache = {};
  function prepare(name) {
    const s = sprites[name];
    const h = s.rows.length;
    const w = Math.max(...s.rows.map((r) => r.length));
    const off = document.createElement('canvas');
    off.width = w + 2;
    off.height = h + 2;
    const c = off.getContext('2d');
    const at = (x, y, color) => { c.fillStyle = color; c.fillRect(x + 1, y + 1, 1, 1); };
    s.rows.forEach((row, y) => {
      [...row].forEach((ch, x) => {
        if (ch === '.') return;
        for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) at(x + ox, y + oy, s.dark);
      });
    });
    s.rows.forEach((row, y) => {
      [...row].forEach((ch, x) => {
        if (ch === '.') return;
        at(x, y, ch === '+' ? s.light : ch === 'd' ? s.dark : s.body);
      });
    });
    c.fillStyle = s.eye;
    c.fillRect((name === 'cod' ? 2 : 1) + 1, 2, 1, 1);
    cache[name] = { canvas: off, w: w + 2, h: h + 2, scale: s.scale };
  }
  prepare('krill');
  prepare('cod');

  function initTank(root) {
    const canvas = root.querySelector('[data-tank-canvas]');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stage = canvas.parentElement;
    const counts = {
      krill: root.querySelector('[data-count-krill]'),
      cod: root.querySelector('[data-count-cod]'),
    };
    const chips = [...root.querySelectorAll('[data-species]')];
    const pingBtn = root.querySelector('[data-ping]');
    const lights = root.querySelector('[data-lights]');

    let W = 1, H = 1, visible = true, lightsOn = true, filter = 'both';
    let animals = [];
    let snow = [];
    let pings = [];

    const rand = (() => {
      let s = 987654321 + Math.round(root.getBoundingClientRect().width * 7);
      return () => {
        s = (s * 48271) % 2147483647;
        return s / 2147483647;
      };
    })();

    function updateCounts() {
      const shown = (a) => filter === 'both' || a.kind === filter;
      if (counts.krill) counts.krill.textContent = String(animals.filter((a) => a.kind === 'krill' && shown(a)).length);
      if (counts.cod) counts.cod.textContent = String(animals.filter((a) => a.kind === 'cod' && shown(a)).length);
    }

    function build() {
      animals = [];
      const area = W * H;
      const krillCount = Math.max(W < 420 ? 14 : 9, Math.min(26, Math.round(area / 16000)));
      const codCount = Math.max(3, Math.min(8, Math.round(area / 60000)));
      for (let i = 0; i < krillCount; i++) {
        animals.push({
          kind: 'krill',
          x: rand() * W,
          y: H * 0.16 + rand() * H * 0.7,
          vx: (rand() > 0.5 ? 1 : -1) * (5 + rand() * 9),
          vy: (rand() - 0.5) * 6,
          ph: rand() * Math.PI * 2,
          impulse: { x: 0, y: 0 },
        });
      }
      for (let i = 0; i < codCount; i++) {
        animals.push({
          kind: 'cod',
          x: rand() * W,
          y: H * 0.18 + rand() * H * 0.62,
          vx: (rand() > 0.5 ? 1 : -1) * (16 + rand() * 14),
          vy: (rand() - 0.5) * 5,
          ph: rand() * Math.PI * 2,
          impulse: { x: 0, y: 0 },
        });
      }
      snow = Array.from({ length: Math.max(30, Math.min(70, Math.round(area / 9000))) }, () => ({
        x: rand() * W,
        y: rand() * H,
        r: 0.5 + rand() * 1.6,
        v: 4 + rand() * 10,
        a: 0.06 + rand() * 0.3,
      }));
      updateCounts();
    }

    function resize() {
      const fit = MP.fitCanvas(canvas);
      const first = W === 1;
      W = fit.w; H = fit.h;
      if (first) build();
      else {
        animals.forEach((a) => { a.x = Math.min(a.x, W); a.y = Math.min(a.y, H); });
        snow.forEach((f) => { f.x = Math.min(f.x, W); f.y = Math.min(f.y, H); });
      }
    }

    const sendPing = (x = W * 0.5, y = H * 0.5) => {
      pings.push({ x, y, r: 0, a: 1 });
      if (pings.length > 4) pings.shift();
      animals.forEach((a) => {
        const dx = a.x - x;
        const dy = a.y - y;
        const d = Math.hypot(dx, dy) || 1;
        const force = MP.clamp(1 - d / (Math.max(W, H) * 0.6), 0.2, 1);
        a.impulse.x += (dx / d) * 90 * force;
        a.impulse.y += (dy / d) * 70 * force;
      });
      stage.dataset.pings = String(Number(stage.dataset.pings || 0) + 1);
    };

    pingBtn?.addEventListener('click', () => {
      sendPing(W * (0.32 + rand() * 0.36), H * (0.3 + rand() * 0.4));
    });

    canvas.addEventListener('pointerdown', (e) => {
      const r = canvas.getBoundingClientRect();
      sendPing(e.clientX - r.left, e.clientY - r.top);
    });

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        filter = chip.dataset.species;
        chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        updateCounts();
      });
    });

    lights?.addEventListener('change', () => {
      lightsOn = lights.checked;
      stage.dataset.lights = lightsOn ? 'on' : 'off';
    });

    let last = performance.now();
    let t = 0;

    function drawKrill(a, time, sf) {
      const c = cache.krill;
      const w = c.w * c.scale * sf;
      const h = c.h * c.scale * sf;
      ctx.save();
      ctx.translate(a.x, a.y);
      ctx.scale(a.vx < 0 ? -1 : 1, 1);
      ctx.scale(1, 1 + Math.sin(time * 0.006 + a.ph) * 0.1);
      ctx.globalAlpha = lightsOn ? 1 : 0.85;
      ctx.drawImage(c.canvas, -w / 2, -h / 2, w, h);
      if (!lightsOn) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(56,189,248,0.5)';
        ctx.beginPath();
        ctx.arc(2, 0, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
      }
      ctx.restore();
    }

    function drawCod(a, time, sf) {
      const c = cache.cod;
      const w = c.w * c.scale * sf;
      const h = c.h * c.scale * sf;
      ctx.save();
      ctx.translate(a.x, a.y);
      ctx.scale(a.vx < 0 ? -1 : 1, 1);
      ctx.scale(1, 1 + Math.sin(time * 0.004 + a.ph) * 0.06);
      ctx.globalAlpha = lightsOn ? 1 : 0.5;
      ctx.drawImage(c.canvas, -w / 2, -h / 2, w, h);
      ctx.restore();
    }

    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible) return;

      let dt = (now - last) / 1000;
      last = now;
      dt = Math.min(dt, 0.05);
      const speed = MP.reduced ? 0.25 : 1;
      t = now * speed;

      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, lightsOn ? '#16465E' : '#061B28');
      g.addColorStop(0.4, lightsOn ? '#0E3346' : '#041520');
      g.addColorStop(1, lightsOn ? '#071E2C' : '#020C14');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      if (lightsOn) {
        ctx.strokeStyle = 'rgba(125,211,252,0.16)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          for (let x = 0; x <= W; x += 12) {
            const y = 8 + i * 9 + Math.sin(x * 0.02 + t * 0.0009 + i * 1.7) * 3;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 3; i++) {
          const x = W * (0.18 + i * 0.3);
          const sway = Math.sin(t * 0.0002 + i) * W * 0.03;
          const lg = ctx.createLinearGradient(x, 0, x + W * 0.12 + sway, H);
          lg.addColorStop(0, 'rgba(56,189,248,0.13)');
          lg.addColorStop(1, 'rgba(56,189,248,0)');
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.moveTo(x + sway, 0);
          ctx.lineTo(x + W * 0.1 + sway, 0);
          ctx.lineTo(x + W * 0.2 + sway, H);
          ctx.lineTo(x + W * 0.02 + sway, H);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      for (const f of snow) {
        f.y += f.v * dt * speed;
        if (f.y > H) { f.y = -4; f.x = rand() * W; }
        ctx.fillStyle = `rgba(214,235,247,${f.a})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const sf = W < 420 ? 0.56 : 1;
      ctx.imageSmoothingEnabled = false;
      for (const a of animals) {
        if (filter !== 'both' && a.kind !== filter) continue;
        const wob = Math.sin(t * 0.002 + a.ph) * 6;
        a.x += (a.vx + a.impulse.x) * dt * speed;
        a.y += (a.vy + wob + a.impulse.y) * dt * speed;
        a.impulse.x *= 0.94;
        a.impulse.y *= 0.94;

        const margin = 30;
        if (a.x < -margin) a.x = W + margin;
        if (a.x > W + margin) a.x = -margin;
        if (a.y < H * 0.1) { a.y = H * 0.1; a.vy = Math.abs(a.vy); }
        if (a.y > H * 0.92) { a.y = H * 0.92; a.vy = -Math.abs(a.vy); }

        if (a.kind === 'krill') drawKrill(a, t, sf);
        else drawCod(a, t, sf);
      }
      ctx.imageSmoothingEnabled = true;

      pings.forEach((p) => {
        p.r += 260 * dt * speed;
        p.a -= 0.5 * dt * speed;
        if (p.a <= 0) return;
        ctx.strokeStyle = `rgba(56,189,248,${p.a * 0.7})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = `rgba(56,189,248,${p.a * 0.35})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0, p.r - 10), 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(56,189,248,${p.a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      });
      pings = pings.filter((p) => p.a > 0);

      const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.25, W / 2, H / 2, Math.max(W, H) * 0.75);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(2,8,13,0.5)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    }

    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
    else window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0.01 }).observe(stage);
    }

    resize();
    requestAnimationFrame(frame);
    MP.tanks.push({ root, ping: sendPing });
  }

  document.querySelectorAll('[data-tank]').forEach(initTank);
})();
