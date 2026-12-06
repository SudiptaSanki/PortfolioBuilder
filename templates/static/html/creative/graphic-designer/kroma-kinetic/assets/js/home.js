/* Kroma Kinetic — home page: kinetic canvas, variable-weight headline and the
   selected-case cards. */
(function () {
  const KK = window.KK;
  if (!KK) return;
  const q = KK.q;

  /* Selected cards */
  const cardsBox = q('#selected-cards');
  if (cardsBox && KK.CASES) {
    cardsBox.innerHTML = KK.CASES.slice(0, 3).map((c) => KK.card(c, { home: true })).join('');
  }

  /* Variable-weight headline animator */
  const line = q('[data-weightline]');
  if (line) {
    const words = Array.from(line.querySelectorAll('.word'));
    const pause = q('[data-weight-pause]');
    const outW = q('[data-axis-wght]');
    const outD = q('[data-axis-wdth]');
    const barW = q('[data-bar-wght]');
    const barD = q('[data-bar-wdth]');
    let paused = false;
    let frame = 0;
    const start = performance.now();

    const paint = (wght, wdth) => {
      outW.textContent = String(Math.round(wght));
      outD.textContent = Math.round(wdth) + '%';
      barW.style.width = Math.max(0, Math.min(100, ((wght - 100) / 800) * 100)) + '%';
      barD.style.width = Math.max(0, Math.min(100, ((wdth - 62) / 63) * 100)) + '%';
    };

    const tick = (now) => {
      if (!paused && !KK.reduced) {
        const t = (now - start) / 1000;
        words.forEach((word, i) => {
          if (word.dataset.hold) {
            word.style.fontVariationSettings = '"wght" 900, "wdth" 78';
            return;
          }
          const phase = t * 0.62 + i * 0.95;
          const wght = 250 + 650 * (0.5 + 0.5 * Math.sin(phase));
          const wdth = 76 + 44 * (0.5 + 0.5 * Math.cos(phase * 0.78));
          word.style.fontVariationSettings = '"wght" ' + wght.toFixed(0) + ', "wdth" ' + wdth.toFixed(0);
          if (i === 0) paint(wght, wdth);
        });
      }
      frame += 1;
      requestAnimationFrame(tick);
    };

    words.forEach((word) => {
      const hold = () => {
        word.dataset.hold = '1';
      };
      const release = () => {
        delete word.dataset.hold;
      };
      word.addEventListener('pointerenter', hold);
      word.addEventListener('pointerdown', hold);
      word.addEventListener('pointerleave', release);
      word.addEventListener('pointerup', release);
      word.addEventListener('pointercancel', release);
    });

    if (KK.reduced) {
      words.forEach((w) => {
        w.style.fontVariationSettings = '"wght" 640, "wdth" 96';
      });
      paint(640, 96);
      if (pause) pause.hidden = true;
    } else {
      requestAnimationFrame(tick);
    }

    if (pause) {
      pause.addEventListener('click', () => {
        paused = !paused;
        pause.setAttribute('aria-pressed', paused ? 'true' : 'false');
        pause.textContent = paused ? 'Resume animation' : 'Pause animation';
      });
    }
  }

  /* Kinetic type field */
  const figure = q('[data-kinetic]');
  if (!figure) return;
  const canvas = q('[data-kinetic-canvas]', figure);
  const readout = q('[data-kinetic-readout]', figure);
  const pulseBtn = q('[data-kinetic-pulse]', figure);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const phrase = 'KROMA KINETIC ';
  let glyphs = [];
  let W = 0;
  let H = 0;
  let dpr = 1;
  let raf = 0;
  let visible = true;
  let pointer = { x: -9999, y: -9999, active: false, vx: 0, vy: 0, lastX: 0, lastY: 0 };
  let tilt = 0;
  let speed = 0;
  let inputs = 0;

  function build() {
    glyphs = [];
    const rows = Math.max(4, Math.min(7, Math.round(H / 92)));
    const rowH = H / rows;
    const size = rowH * 1.12;
    ctx.font = '900 ' + size.toFixed(1) + 'px "Archivo KK", Arial, sans-serif';
    let index = 0;
    for (let r = 0; r < rows; r += 1) {
      let x = -size * 0.9;
      const y = (r + 0.82) * rowH;
      let count = 0;
      while (x < W + size) {
        const ch = phrase[(count + r * 5) % phrase.length];
        const w = ctx.measureText(ch).width * 0.7;
        if (ch !== ' ') {
          const accent = (index * 7 + r * 3) % 29;
          const color = accent === 0 ? '#dc3e26' : accent === 1 ? '#f4fafb' : accent === 2 ? '#edcd44' : '#15222e';
          glyphs.push({
            ch: ch,
            x: x,
            y: y,
            ox: (Math.random() - 0.5) * W * 0.08,
            oy: (Math.random() - 0.5) * H * 0.16,
            vx: 0,
            vy: 0,
            rot: 0,
            color: color,
            seed: index * 1.7 + r * 2.3
          });
        }
        x += w - size * 0.055;
        count += 1;
        index += 1;
      }
    }
  }

  function layout() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    W = rect.width;
    H = rect.height;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    ctx.clearRect(0, 0, W, H);
    if (KK.reduced) {
      glyphs.forEach((g) => {
        g.ox = 0;
        g.oy = 0;
      });
      draw(0);
    }
  }

  function update(now) {
    const t = now / 1000;
    let sumVx = 0;
    glyphs.forEach((g) => {
      if (pointer.active) {
        const dx = g.x + g.ox - pointer.x;
        const dy = g.y + g.oy - pointer.y;
        const dist = Math.hypot(dx, dy);
        const reach = Math.min(W, H) * 0.24;
        if (dist < reach && dist > 0.01) {
          const force = (1 - dist / reach) * 0.55;
          g.vx += (dx / dist) * force * 9;
          g.vy += (dy / dist) * force * 9;
        }
      }
      g.vx += (0 - g.ox) * 0.045;
      g.vy += (0 - g.oy) * 0.045;
      g.vx *= 0.915;
      g.vy *= 0.915;
      g.ox += g.vx;
      g.oy += g.vy;
      g.rot = Math.max(-0.22, Math.min(0.22, g.vx * 0.012));
      sumVx += g.vx;
    });
    tilt += (Math.max(-8, Math.min(8, (sumVx / glyphs.length) * 2.2)) - tilt) * 0.1;
    if (!pointer.active) {
      pointer.vx *= 0.86;
      pointer.vy *= 0.86;
    }
    speed += (Math.hypot(pointer.vx, pointer.vy) - speed) * 0.1;
    if (readout && Math.round(now / 90) % 2 === 0) {
      readout.textContent = 'wght 900 · wdth 72 · in ' + String(inputs).padStart(3, '0');
    }
    if (!KK.reduced) draw(t);
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    glyphs.forEach((g) => {
      const wave = KK.reduced ? 0 : Math.sin(t * 1.05 + g.seed * 0.7 + g.x * 0.008) * 2.4;
      ctx.save();
      ctx.translate(g.x + g.ox, g.y + g.oy + wave);
      ctx.rotate(g.rot);
      ctx.scale(0.7, 1);
      ctx.fillStyle = g.color;
      ctx.fillText(g.ch, 0, 0);
      ctx.restore();
    });
    if (pointer.active && !KK.reduced) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#edcd44';
      ctx.fill();
      ctx.restore();
    }
  }

  function pulse() {
    const cx = W / 2;
    const cy = H / 2;
    glyphs.forEach((g) => {
      const dx = g.x - cx;
      const dy = g.y - cy;
      const d = Math.hypot(dx, dy) || 1;
      const force = 26 / (1 + d / 180);
      g.vx += (dx / d) * force;
      g.vy += (dy / d) * force;
      if (KK.reduced) {
        g.ox += (dx / d) * 9;
        g.oy += (dy / d) * 9;
      }
    });
    pointer.vx = 9;
    pointer.vy = 3;
    if (KK.reduced) draw(0);
  }

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    inputs += 1;
    if (pointer.active) {
      pointer.vx = x - pointer.lastX;
      pointer.vy = y - pointer.lastY;
    }
    pointer.x = x;
    pointer.y = y;
    pointer.lastX = x;
    pointer.lastY = y;
    pointer.active = true;
    if (KK.reduced) draw(0);
  });
  canvas.addEventListener('pointerleave', () => {
    pointer.active = false;
    if (KK.reduced) draw(0);
  });
  canvas.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.lastX = pointer.x;
    pointer.lastY = pointer.y;
    pointer.active = true;
    pulse();
  });
  pulseBtn && pulseBtn.addEventListener('click', pulse);

  let lastW = 0;
  let lastH = 0;
  const onResize = () => {
    const rect = canvas.getBoundingClientRect();
    if (Math.abs(rect.width - lastW) < 2 && Math.abs(rect.height - lastH) < 2) return;
    lastW = rect.width;
    lastH = rect.height;
    layout();
  };
  window.addEventListener('resize', onResize);

  const startLoop = () => {
    if (raf) return;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      update(now);
      if (!visible) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    raf = requestAnimationFrame(loop);
  };
  const stopLoop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 }
    ).observe(figure);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else if (visible) startLoop();
  });

  const boot = () => {
    layout();
    if (!KK.reduced) startLoop();
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(boot);
  else boot();
  window.addEventListener('load', onResize);
})();
