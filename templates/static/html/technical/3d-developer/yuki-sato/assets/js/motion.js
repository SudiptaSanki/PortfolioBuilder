/* Yuki Sato — motion page: scramble, weighted cube, blinds, variable weight. */

(function () {
  const doc = document;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 1. text scramble ---------- */
  const line = doc.querySelector('[data-scramble]');
  if (line) {
    const original = line.textContent.trim();
    const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=/<>_';
    const state = doc.querySelector('[data-scramble-state]');
    const readout = doc.querySelector('[data-scramble-readout]');
    let frame = 0;
    let running = false;
    let timer = 0;

    const build = () => {
      line.textContent = '';
      original.split(' ').forEach((word, wi, arr) => {
        const wrap = doc.createElement('span');
        wrap.className = 'word';
        word.split('').forEach((ch) => {
          const span = doc.createElement('span');
          span.className = 'ch';
          span.textContent = ch;
          wrap.appendChild(span);
        });
        line.appendChild(wrap);
        if (wi < arr.length - 1) {
          const space = doc.createElement('span');
          space.className = 'ch';
          space.textContent = '\u00a0';
          line.appendChild(space);
        }
      });
    };
    build();

    const run = () => {
      if (running) return;
      running = true;
      const chars = Array.from(line.querySelectorAll('.ch'));
      const total = reduced.matches ? 1 : Math.round(chars.length * 1.15) + 22;
      const start = performance.now();
      frame = 0;
      if (state) state.textContent = 'scrambling';
      if (readout) readout.textContent = `${chars.length} chars`;

      const tick = (now) => {
        const progress = Math.min(1, (now - start) / (total * 22));
        chars.forEach((el, i) => {
          const settleAt = (i / chars.length) * 0.72 + 0.24;
          const isSettled = progress > settleAt;
          const isSpace = original[i] === ' ';
          if (isSettled || isSpace) {
            el.textContent = original[i] === ' ' ? '\u00a0' : original[i];
            el.removeAttribute('data-noise');
            el.style.color = '';
          } else {
            el.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            el.setAttribute('data-noise', 'true');
          }
        });
        frame += 1;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          running = false;
          if (state) state.textContent = 'settled';
          if (readout) readout.textContent = `${chars.length} chars / ${frame} frames`;
        }
      };
      requestAnimationFrame(tick);
    };

    line.addEventListener('pointerenter', run);
    line.addEventListener('focus', run);
    line.addEventListener('click', run);
    const btn = doc.querySelector('[data-scramble-run]');
    if (btn) btn.addEventListener('click', run);
    window.setTimeout(run, 900);

    // the text must always be readable to assistive tech
    line.setAttribute('aria-label', original);
  }

  /* ---------- 2. weighted cube ---------- */
  const cube = doc.querySelector('[data-cube]');
  if (cube) {
    const stage = doc.querySelector('[data-cube-stage]');
    const deg = doc.querySelector('[data-cube-deg]');
    let rx = -18;
    let ry = 26;
    let vx = 0;
    let vy = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastTime = performance.now();
    let idle = 0;

    const apply = () => {
      cube.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      if (deg) deg.textContent = `rot ${Math.round(((ry % 360) + 360) % 360)} / ${Math.round(((rx % 360) + 360) % 360)}`;
    };
    apply();

    stage.addEventListener('pointerdown', (e) => {
      dragging = true;
      idle = 0;
      stage.classList.add('is-dragging');
      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = performance.now();
      stage.setPointerCapture(e.pointerId);
    });

    stage.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const now = performance.now();
      const dt = Math.max(8, now - lastTime);
      ry += dx * 0.42;
      rx -= dy * 0.34;
      vy = (dx * 0.42) / dt * 16;
      vx = (-dy * 0.34) / dt * 16;
      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = now;
      apply();
    });

    const end = () => {
      dragging = false;
      stage.classList.remove('is-dragging');
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);

    const loop = () => {
      if (!dragging) {
        ry += vy;
        rx += vx;
        vy *= 0.955;
        vx *= 0.955;
        idle += 1;
        if (idle > 90 && !reduced.matches) {
          ry += 0.12;
          rx += Math.sin(ry * 0.01) * 0.02;
        }
        if (Math.abs(vy) > 0.002 || Math.abs(vx) > 0.002 || idle > 90) apply();
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    const spin = doc.querySelector('[data-cube-spin]');
    if (spin) {
      spin.addEventListener('click', () => {
        vy += 7;
        vx += 1.6;
        idle = 0;
      });
    }
    const reset = doc.querySelector('[data-cube-reset]');
    if (reset) {
      reset.addEventListener('click', () => {
        rx = -18;
        ry = 26;
        vx = 0;
        vy = 0;
        apply();
      });
    }

    stage.addEventListener('keydown', (e) => {
      const step = 8;
      if (e.key === 'ArrowLeft') { ry -= step; vy = 0; }
      else if (e.key === 'ArrowRight') { ry += step; vy = 0; }
      else if (e.key === 'ArrowUp') { rx += step; vx = 0; }
      else if (e.key === 'ArrowDown') { rx -= step; vx = 0; }
      else return;
      e.preventDefault();
      idle = 0;
      apply();
    });
  }

  /* ---------- 3. blinds ---------- */
  const blinds = doc.querySelector('[data-blinds]');
  if (blinds) {
    const strips = Array.from(blinds.querySelectorAll('.blind'));
    strips.forEach((s, i) => {
      s.querySelector('.blind__inner').style.transitionDelay = `${i * 38}ms`;
    });

    const set = (open) => {
      blinds.setAttribute('data-open', String(open));
      strips.forEach((s, i) => {
        s.querySelector('.blind__inner').style.transitionDelay = `${(open ? i : strips.length - 1 - i) * 38}ms`;
      });
    };

    let hovering = false;
    blinds.addEventListener('pointerenter', () => { hovering = true; set(true); });
    blinds.addEventListener('pointerleave', () => { hovering = false; set(false); });
    blinds.addEventListener('click', () => set(blinds.getAttribute('data-open') !== 'true'));

    const run = doc.querySelector('[data-blinds-run]');
    if (run) {
      run.addEventListener('click', () => {
        set(false);
        window.setTimeout(() => set(true), 260);
      });
    }
    const reset = doc.querySelector('[data-blinds-reset]');
    if (reset) reset.addEventListener('click', () => { hovering = false; set(false); });

    blinds.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        set(blinds.getAttribute('data-open') !== 'true');
      }
    });
    blinds.setAttribute('tabindex', '0');
    blinds.setAttribute('role', 'button');
    blinds.setAttribute('aria-label', 'Run the strip reveal');
    if (hovering) set(true);
  }

  /* ---------- 4. variable weight ---------- */
  const range = doc.querySelector('[data-var-range]');
  if (range) {
    const text = doc.querySelector('[data-var-text]');
    const value = doc.querySelector('[data-var-value]');

    const set = (w) => {
      const weight = Math.max(200, Math.min(700, Number(w) || 400));
      range.value = String(weight);
      text.style.fontVariationSettings = `'wght' ${weight}`;
      value.textContent = String(weight);
    };
    range.addEventListener('input', () => set(range.value));
    doc.querySelectorAll('[data-var-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.getAttribute('data-var-preset'));
        const from = Number(range.value);
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / 420);
          const ease = 1 - Math.pow(1 - t, 3);
          set(Math.round(from + (target - from) * ease));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    });
    set(400);
  }
})();
