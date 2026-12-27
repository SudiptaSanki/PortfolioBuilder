/* Solara Optics — home page.
   Four-plane parallax with pointer tilt on the cut-out, the caustic isobar
   field on canvas, the grade-seam compare, and the bench ledger disclosures.
   All motion stops under prefers-reduced-motion. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------- four-plane motion */
const stage = document.querySelector('[data-stage]');
const frame = document.querySelector('[data-frame]');

if (stage && frame && !reduce.matches) {
  const planes = Array.from(frame.querySelectorAll('[data-depth]'));
  const cut = frame.querySelector('[data-cut]');
  const cutDepth = cut ? Number(cut.dataset.depth || 0) : 0;

  let ticking = false;
  let px = 0;
  let py = 0;
  let active = false;

  const paint = () => {
    const rect = frame.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.max(-1, Math.min(1, (vh / 2 - (rect.top + rect.height / 2)) / (rect.height / 2 + vh / 2)));

    planes.forEach((plane) => {
      if (plane === cut) return;
      const depth = Number(plane.dataset.depth || 0);
      plane.style.transform = `translate3d(0, ${(progress * depth * -170).toFixed(2)}px, 0)`;
    });

    if (cut) {
      const tx = active ? px * 10 : 0;
      const ty = active ? py * -7 : 0;
      const drift = progress * cutDepth * -170;
      cut.style.transform = `translate3d(${tx.toFixed(2)}px, ${(drift + ty).toFixed(2)}px, 0) rotate(${(px * 1.4).toFixed(2)}deg)`;
    }
    ticking = false;
  };

  const request = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(paint);
    }
  };

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);

  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const rect = stage.getBoundingClientRect();
    px = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    py = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    active = true;
    request();
  });

  stage.addEventListener('pointerleave', () => {
    active = false;
    px = 0;
    py = 0;
    request();
  });

  paint();
}

/* ------------------------------------------ L2 · caustic light & isobars
   Not a noise field: a set of wavefront rings that leave the pointer like a
   point source behind the lens, with one faint family anchored to the window
   in the photograph and an anamorphic streak across the source. */
const fieldCanvas = document.querySelector('[data-field]');

if (fieldCanvas) {
  const ctx = fieldCanvas.getContext('2d');
  let w = 0;
  let h = 0;
  let targetX = 0.6;
  let targetY = 0.42;
  let curX = 0.6;
  let curY = 0.42;
  let phase = 0;
  let raf = 0;
  let frames = 0;

  const ring = (cx, cy, radius, count, alpha, hue, squash) => {
    for (let k = 1; k <= count; k += 1) {
      const r = radius * k;
      const fade = Math.max(0, 1 - k / (count + 1.5));
      if (fade <= 0.02) continue;
      ctx.beginPath();
      for (let a = 0; a <= 72; a += 1) {
        const th = (a / 72) * Math.PI * 2;
        const wob = 1
          + 0.055 * Math.sin(3 * th + phase * 0.55 + k * 0.2)
          + 0.026 * Math.sin(5 * th - phase * 0.4 + k * 0.33);
        const x = cx + Math.cos(th) * r * wob;
        const y = cy + Math.sin(th) * r * wob * squash;
        if (a === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      const index = k % 4 === 0;
      ctx.strokeStyle = index
        ? 'rgba(241,245,249,' + (alpha * 0.5 * fade).toFixed(3) + ')'
        : 'rgba(' + hue + ',' + (alpha * fade).toFixed(3) + ')';
      ctx.lineWidth = index ? 1 : 0.8;
      ctx.stroke();
    }
  };

  const paint = () => {
    if (!w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const gx = curX * w;
    const gy = curY * h;
    const unit = Math.min(w, h);

    /* a second, fainter family where the window sits in the photograph */
    ring(w * 0.79, h * 0.27, unit * 0.085, 7, 0.1, '245,158,11', 0.86);

    /* spokes: the diagram lines of a lens, not a grid */
    ctx.save();
    ctx.strokeStyle = 'rgba(241,245,249,.07)';
    ctx.lineWidth = 0.6;
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2 + 0.24;
      ctx.beginPath();
      ctx.moveTo(gx + Math.cos(a) * unit * 0.07, gy + Math.sin(a) * unit * 0.06);
      ctx.lineTo(gx + Math.cos(a) * unit * 0.62, gy + Math.sin(a) * unit * 0.5);
      ctx.stroke();
    }
    ctx.restore();

    /* the caustic rings leaving the source */
    ring(gx, gy, unit * 0.062, 15, 0.5, '6,182,212', 0.84);

    /* the core, where the light is coming from */
    const core = ctx.createRadialGradient(gx, gy, 0, gx, gy, unit * 0.16);
    core.addColorStop(0, 'rgba(6,182,212,.14)');
    core.addColorStop(0.45, 'rgba(245,158,11,.05)');
    core.addColorStop(1, 'rgba(6,182,212,0)');
    ctx.fillStyle = core;
    ctx.fillRect(gx - unit * 0.2, gy - unit * 0.2, unit * 0.4, unit * 0.4);

    /* anamorphic streak through the source */
    const span = w * 0.66;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const streak = ctx.createLinearGradient(gx - span, gy, gx + span, gy);
    streak.addColorStop(0, 'rgba(6,182,212,0)');
    streak.addColorStop(0.36, 'rgba(6,182,212,.1)');
    streak.addColorStop(0.5, 'rgba(150,240,255,.5)');
    streak.addColorStop(0.64, 'rgba(6,182,212,.1)');
    streak.addColorStop(1, 'rgba(6,182,212,0)');
    ctx.fillStyle = streak;
    ctx.fillRect(gx - span, gy - 1.2, span * 2, 2.4);
    ctx.filter = 'blur(1.6px)';
    ctx.fillRect(gx - span * 0.72, gy - 5, span * 1.44, 10);
    ctx.filter = 'none';
    ctx.restore();

    /* ghosts: the two internal reflections an anamorphic always gives you */
    const ghosts = [
      [-0.3, 0.05, unit * 0.05, 'rgba(245,158,11,.14)'],
      [0.24, -0.06, unit * 0.032, 'rgba(6,182,212,.16)']
    ];
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ghosts.forEach(([ox, oy, r, color]) => {
      const g = ctx.createRadialGradient(gx + ox * w, gy + oy * h, 0, gx + ox * w, gy + oy * h, r);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(gx + ox * w, gy + oy * h, r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    /* pointer crosshair */
    ctx.strokeStyle = 'rgba(34,211,238,.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gx - 7, gy);
    ctx.lineTo(gx + 7, gy);
    ctx.moveTo(gx, gy - 7);
    ctx.lineTo(gx, gy + 7);
    ctx.stroke();
  };

  const size = () => {
    const rect = fieldCanvas.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    fieldCanvas.width = Math.round(w * dpr);
    fieldCanvas.height = Math.round(h * dpr);
    paint();
  };

  const tick = () => {
    frames += 1;
    if (!reduce.matches) phase += 0.007;
    curX += (targetX - curX) * 0.12;
    curY += (targetY - curY) * 0.12;
    if (!reduce.matches && frames % 3 === 0) paint();
    raf = window.requestAnimationFrame(tick);
  };

  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const rect = fieldCanvas.getBoundingClientRect();
    targetX = Math.max(0.04, Math.min(0.96, (e.clientX - rect.left) / rect.width));
    targetY = Math.max(0.04, Math.min(0.96, (e.clientY - rect.top) / rect.height));
    if (reduce.matches) {
      curX = targetX;
      curY = targetY;
      paint();
    }
  });

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(size);
    ro.observe(fieldCanvas);
  } else {
    window.addEventListener('resize', size);
  }
  size();
  raf = window.requestAnimationFrame(tick);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) window.cancelAnimationFrame(raf);
    else raf = window.requestAnimationFrame(tick);
  });
}

/* ---------------------------------------------------------- grade compare */
const compare = document.querySelector('[data-compare]');

if (compare) {
  const canvas = compare.querySelector('[data-compare-canvas]');
  const handle = compare.querySelector('[data-compare-handle]');
  const frameEl = compare.querySelector('.compare__frame');
  const ctx = canvas.getContext('2d');
  const src = canvas.dataset.src;
  const img = new Image();
  let loaded = false;
  let seam = 52;            /* percent */
  let dragging = false;
  let w = 0;
  let h = 0;
  let raw = null;
  let graded = null;

  const supportsFilter = (() => {
    const c = document.createElement('canvas').getContext('2d');
    c.filter = 'blur(1px)';
    return c.filter === 'blur(1px)';
  })();

  const coverRect = (iw, ih, cw, ch) => {
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    return { x: (cw - dw) / 2, y: (ch - dh) / 2, w: dw, h: dh };
  };

  const build = () => {
    if (!loaded || !w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cw = Math.round(w * dpr);
    const ch = Math.round(h * dpr);

    raw = document.createElement('canvas');
    raw.width = cw;
    raw.height = ch;
    const r = raw.getContext('2d');
    const fit = coverRect(img.naturalWidth, img.naturalHeight, cw, ch);
    if (supportsFilter) r.filter = 'saturate(.5) contrast(.82) brightness(1.04)';
    r.drawImage(img, fit.x, fit.y, fit.w, fit.h);
    r.filter = 'none';
    r.globalCompositeOperation = 'soft-light';
    r.fillStyle = 'rgba(126,150,138,.34)';
    r.fillRect(0, 0, cw, ch);
    r.globalCompositeOperation = 'source-over';
    r.fillStyle = 'rgba(12,20,28,.16)';
    r.fillRect(0, 0, cw, ch);

    graded = document.createElement('canvas');
    graded.width = cw;
    graded.height = ch;
    const g = graded.getContext('2d');
    if (supportsFilter) g.filter = 'contrast(1.14) saturate(1.2) brightness(.94)';
    g.drawImage(img, fit.x, fit.y, fit.w, fit.h);
    g.filter = 'none';
    g.globalCompositeOperation = 'soft-light';
    const shade = g.createLinearGradient(0, ch, 0, 0);
    shade.addColorStop(0, 'rgba(6,182,212,.5)');
    shade.addColorStop(0.45, 'rgba(10,20,30,0)');
    shade.addColorStop(1, 'rgba(245,158,11,.42)');
    g.fillStyle = shade;
    g.fillRect(0, 0, cw, ch);
    const vig = g.createRadialGradient(cw * 0.58, ch * 0.46, Math.min(cw, ch) * 0.2, cw * 0.5, ch * 0.5, Math.max(cw, ch) * 0.78);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(3,7,12,.42)');
    g.fillStyle = vig;
    g.fillRect(0, 0, cw, ch);
    g.globalCompositeOperation = 'source-over';
  };

  const seamPoints = (sx, cw, ch) => {
    const pts = [];
    const steps = 26;
    for (let i = 0; i <= steps; i += 1) {
      const y = (i / steps) * ch;
      const jitter = Math.sin(i * 2.7 + 1.3) * 5 + Math.sin(i * 0.9) * 9 + Math.sin(i * 5.1) * 2.4;
      pts.push([sx + jitter, y]);
    }
    return pts;
  };

  const paint = () => {
    if (!w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (!loaded) {
      ctx.fillStyle = '#08101A';
      ctx.fillRect(0, 0, w, h);
      return;
    }

    const cw = raw.width;
    const ch = raw.height;
    const sx = (seam / 100) * cw;
    const pts = seamPoints(sx, cw, ch);

    ctx.drawImage(raw, 0, 0, w, h);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0][0] / dpr, 0);
    pts.forEach(([x, y]) => ctx.lineTo(x / dpr, y / dpr));
    ctx.lineTo(w, h);
    ctx.lineTo(w, 0);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(graded, 0, 0, w, h);
    ctx.restore();

    /* the crack itself: a dark edge and a thin cyan filament */
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(([x, y], i) => {
      const px = x / dpr;
      const py = y / dpr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = 'rgba(4,8,14,.55)';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(34,211,238,.85)';
    ctx.lineWidth = 1.3;
    ctx.shadowColor = 'rgba(34,211,238,.6)';
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.restore();

    if (handle) {
      handle.style.left = ((pts[13][0] / dpr / w) * 100).toFixed(3) + '%';
      handle.setAttribute('aria-valuenow', String(Math.round(seam)));
      handle.setAttribute('aria-valuetext', Math.round(seam) + ' percent graded');
    }
  };

  const setSeam = (clientX) => {
    const rect = frameEl.getBoundingClientRect();
    seam = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100));
    paint();
  };

  img.addEventListener('load', () => {
    loaded = true;
    build();
    paint();
  });
  img.addEventListener('error', () => {
    loaded = false;
    paint();
  });
  img.src = src;

  const size = () => {
    const rect = frameEl.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    if (loaded) build();
    paint();
  };

  frameEl.addEventListener('pointerdown', (e) => {
    dragging = true;
    setSeam(e.clientX);
    try { frameEl.setPointerCapture(e.pointerId); } catch (err) { /* capture is a nicety */ }
  });
  frameEl.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    setSeam(e.clientX);
  });
  const stop = () => { dragging = false; };
  frameEl.addEventListener('pointerup', stop);
  frameEl.addEventListener('pointercancel', stop);
  frameEl.addEventListener('lostpointercapture', stop);

  if (handle) {
    handle.addEventListener('keydown', (e) => {
      let used = true;
      if (e.key === 'ArrowLeft') seam = Math.max(2, seam - (e.shiftKey ? 10 : 2));
      else if (e.key === 'ArrowRight') seam = Math.min(98, seam + (e.shiftKey ? 10 : 2));
      else if (e.key === 'Home') seam = 2;
      else if (e.key === 'End') seam = 98;
      else if (e.key === 'Enter' || e.key === ' ') seam = 50;
      else used = false;
      if (!used) return;
      e.preventDefault();
      paint();
    });
  }

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(size);
    ro.observe(frameEl);
  } else {
    window.addEventListener('resize', size);
  }
  size();
}

/* ------------------------------------------------------------ bench ledger */
const rows = Array.from(document.querySelectorAll('[data-row]'));
rows.forEach((row) => {
  const btn = row.querySelector('.ledger-row__btn');
  const log = row.querySelector('.ledger-row__log');
  if (!btn || !log) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    log.hidden = open;
  });
});
