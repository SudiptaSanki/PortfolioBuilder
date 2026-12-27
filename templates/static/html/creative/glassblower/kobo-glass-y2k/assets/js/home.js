/* Kobo & Glass — home page.
   Four-plane parallax with pointer tilt on the two cut-outs, the caustic ring
   field behind the type, the Voronoi daylight/dusk seam and the ledger notes.
   All motion stops under prefers-reduced-motion. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------- four-plane motion */
const stage = document.querySelector('[data-stage]');
const frame = document.querySelector('[data-frame]');

if (stage && frame && !reduce.matches) {
  const planes = Array.from(frame.querySelectorAll('[data-depth]'));
  const cuts = Array.from(frame.querySelectorAll('[data-cut]'));

  let ticking = false;
  let px = 0;
  let py = 0;
  let active = false;
  let onScreen = true;

  const paint = () => {
    if (!onScreen) { ticking = false; return; }
    const rect = frame.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.max(-1, Math.min(1,
      (vh / 2 - (rect.top + rect.height / 2)) / (rect.height / 2 + vh / 2)));

    planes.forEach((plane) => {
      if (plane.hasAttribute('data-cut')) return;
      const depth = Number(plane.dataset.depth || 0);
      plane.style.transform = `translate3d(0, ${(progress * depth * -170).toFixed(2)}px, 0)`;
    });

    cuts.forEach((plane, index) => {
      const obj = plane.querySelector('.cut');
      if (!obj) return;
      const depth = Number(plane.dataset.depth || 0);
      const drift = progress * depth * -170;
      const gain = index === 0 ? 1 : 1.6;
      const tx = active ? px * 11 * gain : 0;
      const ty = active ? py * -8 * gain : 0;
      obj.style.transform =
        `translate3d(${tx.toFixed(2)}px, ${(drift + ty).toFixed(2)}px, 0) rotate(${(px * 1.6 * gain).toFixed(2)}deg)`;
    });
    ticking = false;
  };

  const request = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(paint);
    }
  };

  /* once the stage has scrolled away there is nothing to move, and running the
     transforms off screen keeps large photo layers re-rastering for nothing */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { onScreen = entry.isIntersecting; });
    }, { rootMargin: '120px', threshold: 0 });
    io.observe(frame);
  }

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

/* -------------------------------------- L2 · caustic rings and glass bubbles
   A point source sits behind the type: rings leave it, squash on the vertical
   and break into two families, with five slow bubbles drifting across the
   upper right where the photograph's glazing is. */
const fieldCanvas = document.querySelector('[data-field]');

if (fieldCanvas) {
  const ctx = fieldCanvas.getContext('2d');
  let w = 0;
  let h = 0;
  let targetX = 0.66;
  let targetY = 0.46;
  let curX = 0.66;
  let curY = 0.46;
  let phase = 0;
  let raf = 0;
  let frames = 0;
  let visible = true;
  let painted = 0;

  const bubbles = [
    { x: .72, y: .22, r: .052, sp: .00022, ph: 0 },
    { x: .82, y: .34, r: .028, sp: .00034, ph: 1.7 },
    { x: .63, y: .13, r: .020, sp: .00028, ph: 3.1 },
    { x: .90, y: .19, r: .014, sp: .00041, ph: 4.4 },
    { x: .55, y: .30, r: .011, sp: .00037, ph: 2.2 }
  ];

  const ring = (cx, cy, radius, count, alpha, rgb, squash) => {
    for (let k = 1; k <= count; k += 1) {
      const r = radius * k;
      const fade = Math.max(0, 1 - k / (count + 1.6));
      if (fade <= 0.02) continue;
      ctx.beginPath();
      for (let a = 0; a <= 44; a += 1) {
        const th = (a / 44) * Math.PI * 2;
        const wob = 1
          + 0.052 * Math.sin(3 * th + phase * 0.5 + k * 0.22)
          + 0.024 * Math.sin(5 * th - phase * 0.38 + k * 0.31);
        const x = cx + Math.cos(th) * r * wob;
        const y = cy + Math.sin(th) * r * wob * squash;
        if (a === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      const ice = k % 4 === 0;
      ctx.strokeStyle = ice
        ? 'rgba(242,247,251,' + (alpha * 0.42 * fade).toFixed(3) + ')'
        : 'rgba(' + rgb + ',' + (alpha * fade).toFixed(3) + ')';
      ctx.lineWidth = ice ? 1 : 0.8;
      ctx.stroke();
    }
  };

  const bubble = (cx, cy, r, t) => {
    const g = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.36, r * 0.1, cx, cy, r);
    g.addColorStop(0, 'rgba(242,247,251,.30)');
    g.addColorStop(0.42, 'rgba(125,211,252,.10)');
    g.addColorStop(0.82, 'rgba(56,189,248,.13)');
    g.addColorStop(1, 'rgba(251,113,133,.06)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(226,244,255,.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 1.04, Math.PI * 1.62);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(242,247,251,.7)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx - r * 0.18, cy - r * 0.2, r * 0.72, Math.PI * 1.12, Math.PI * 1.34);
    ctx.stroke();
  };

  const paint = () => {
    if (!w || !h) return;
    const k = fieldCanvas.width / w;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const gx = curX * w;
    const gy = curY * h;
    const unit = Math.min(w, h);

    /* faint family anchored to the glazing in the photograph */
    ring(w * 0.74, h * 0.3, unit * 0.09, 6, 0.09, '125,211,252', 0.88);

    /* the caustic leaving the source */
    ring(gx, gy, unit * 0.055, 10, 0.42, '56,189,248', 0.86);

    /* the core */
    const core = ctx.createRadialGradient(gx, gy, 0, gx, gy, unit * 0.18);
    core.addColorStop(0, 'rgba(125,211,252,.16)');
    core.addColorStop(0.4, 'rgba(56,189,248,.06)');
    core.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.fillStyle = core;
    ctx.fillRect(gx - unit * 0.22, gy - unit * 0.22, unit * 0.44, unit * 0.44);

    /* bubbles */
    bubbles.forEach((b) => {
      const drift = Math.sin(phase * b.sp * 220 + b.ph) * 0.02;
      bubble(b.x * w + drift * w, b.y * h + Math.cos(phase * b.sp * 180 + b.ph) * 0.014 * h, b.r * unit);
    });

    /* horizontal glass streak across the source */
    const span = w * 0.5;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const streak = ctx.createLinearGradient(gx - span, gy, gx + span, gy);
    streak.addColorStop(0, 'rgba(56,189,248,0)');
    streak.addColorStop(0.4, 'rgba(125,211,252,.08)');
    streak.addColorStop(0.5, 'rgba(226,244,255,.32)');
    streak.addColorStop(0.6, 'rgba(125,211,252,.08)');
    streak.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.fillStyle = streak;
    ctx.fillRect(gx - span, gy - 1.2, span * 2, 2.4);
    const halo = ctx.createLinearGradient(gx - span * 0.72, 0, gx + span * 0.72, 0);
    halo.addColorStop(0, 'rgba(56,189,248,0)');
    halo.addColorStop(0.5, 'rgba(191,233,252,.10)');
    halo.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(gx - span * 0.72, gy - 7, span * 1.44, 14);
    ctx.restore();
  };

  const size = () => {
    const rect = fieldCanvas.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    /* the field is a soft glow, so it renders at a capped backing resolution:
       full-width software blur over 1,440 px starves the main thread */
    const k = Math.min(1, 900 / w) * Math.min(1.5, window.devicePixelRatio || 1);
    fieldCanvas.width = Math.max(1, Math.round(w * k));
    fieldCanvas.height = Math.max(1, Math.round(h * k));
    paint();
  };

  /* No free-running animation: the field is redrawn when the pointer moves and
     once on resize. A continuous canvas loop over a full-bleed photograph keeps
     the compositor busy for no gain — the caustic is a response, not wallpaper. */
  let queued = false;
  const request = () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(() => {
      queued = false;
      paint();
    });
  };

  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const rect = fieldCanvas.getBoundingClientRect();
    targetX = Math.max(0.06, Math.min(0.94, (e.clientX - rect.left) / rect.width));
    targetY = Math.max(0.06, Math.min(0.94, (e.clientY - rect.top) / rect.height));
    curX = targetX;
    curY = targetY;
    phase += 0.04;
    request();
  });

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(size);
    ro.observe(fieldCanvas);
  } else {
    window.addEventListener('resize', size);
  }
  size();
  window.addEventListener('resize', request);
}

/* ------------------------------------------------ Voronoi daylight/dusk seam */
const compareEl = document.querySelector('[data-compare]');

if (compareEl) {
  const frameEl = compareEl.querySelector('.compare__frame');
  const dusk = compareEl.querySelector('[data-dusk]');
  const handle = compareEl.querySelector('[data-compare-handle]');
  let seam = 48;
  let dragging = false;

  /* a Voronoi cell boundary rather than a straight line: seeded offsets along
     the height, straight escapes at the ends, all in percentages of the frame */
  const SITES = [0, 0.09, 0.2, 0.32, 0.44, 0.55, 0.66, 0.78, 0.89, 1];
  const SPUR = [0, 1.1, -0.8, 1.7, -1.2, 0.7, -1.6, 0.9, -0.4, 0];

  const polygon = () => {
    const pts = SITES.map((site, i) => `${(seam + SPUR[i]).toFixed(2)}% ${(site * 100).toFixed(1)}%`);
    return `polygon(${pts.join(', ')}, 100% 100%, 100% 0%)`;
  };

  const crack = compareEl.querySelector('[data-crack]');
  const crackGlow = compareEl.querySelector('[data-crack-glow]');

  const paint = () => {
    if (dusk) dusk.style.clipPath = polygon();
    if (crack) {
      const d = 'M ' + SITES.map((site, i) => `${(seam + SPUR[i]).toFixed(2)} ${(site * 100).toFixed(1)}`).join(' L ');
      crack.setAttribute('d', d);
      if (crackGlow) crackGlow.setAttribute('d', d);
    }
    if (handle) {
      handle.style.left = `${Math.max(2, Math.min(98, seam))}%`;
      handle.setAttribute('aria-valuenow', String(Math.round(seam)));
      handle.setAttribute('aria-valuetext', `${Math.round(seam)} percent dusk`);
    }
  };

  const setSeam = (clientX) => {
    const rect = frameEl.getBoundingClientRect();
    seam = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100));
    paint();
  };

  frameEl.addEventListener('pointerdown', (e) => {
    dragging = true;
    setSeam(e.clientX);
    try { frameEl.setPointerCapture(e.pointerId); } catch (err) { /* nicety */ }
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
      else if (e.key === 'Enter' || e.key === ' ') seam = 48;
      else used = false;
      if (!used) return;
      e.preventDefault();
      paint();
    });
  }

  paint();
}

/* ------------------------------------------------------------ ledger notes */
const rows = Array.from(document.querySelectorAll('[data-row]'));
rows.forEach((row) => {
  const btn = row.querySelector('.ledger-row__btn');
  const log = row.querySelector('.ledger-row__log');
  if (!btn || !log) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    log.hidden = open;
    if (!open && window.KoboGlass) window.KoboGlass.chime.ring(1318.5, 0.4);
  });
});
