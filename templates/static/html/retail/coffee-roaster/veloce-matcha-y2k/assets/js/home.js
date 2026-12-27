/* Veloce — home. Depth stage, aero field canvas, pour ledger, band parallax. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ====================================================== depth stage
   Each plane carries data-depth. Scroll pushes it by depth × scrollY, and the
   pointer adds a small counter-move so the stage reads as a volume, not a stack
   of pictures. The planes keep their translateZ from CSS; we only write Y. */
const stage = document.querySelector('[data-stage]');
if (stage) {
  const planes = Array.from(stage.querySelectorAll('[data-depth]'));
  let sy = 0;
  let px = 0;
  let raf = 0;

  const paint = () => {
    raf = 0;
    planes.forEach((el) => {
      const d = parseFloat(el.dataset.depth) || 0;
      const y = sy * d * 1.9 + px * d * 40;
      el.style.setProperty('--py', y.toFixed(2) + 'px');
    });
  };

  const onScroll = () => {
    if (!stage) return;
    sy = window.scrollY;
    if (!raf) raf = window.requestAnimationFrame(paint);
  };

  if (!reduce.matches) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', (e) => {
      px = (e.clientX / window.innerWidth - 0.5) * 2;
      if (!raf) raf = window.requestAnimationFrame(paint);
    }, { passive: true });
    onScroll();
  }
}

/* ====================================================== aero field canvas
   Gel bubbles rising through a cyan caustic ring field. The ring source drifts
   toward the pointer, and a faint refraction grid sits under everything. */
const aero = document.querySelector('[data-aero]');
if (aero) {
  const ctx = aero.getContext('2d');
  let w = 0;
  let h = 0;
  let dpr = 1;
  const bubbles = [];
  const rings = [];
  let srcX = 0.62;
  let srcY = 0.58;
  let pxX = 0.62;
  let pxY = 0.58;
  let t = 0;

  const mkBubble = (spread) => ({
    x: Math.random(),
    y: spread ? Math.random() : 1.08,
    r: 1.6 + Math.random() * 7.4,
    v: 0.018 + Math.random() * 0.05,
    wob: Math.random() * Math.PI * 2,
    wobSpeed: 0.4 + Math.random() * 0.9,
    a: 0.16 + Math.random() * 0.34
  });

  /* one bubble sprite, drawn once — 46 radial gradients a frame is what makes
     a software renderer fall over */
  const sprite = document.createElement('canvas');
  sprite.width = 128;
  sprite.height = 128;
  {
    const sctx = sprite.getContext('2d');
    const grd = sctx.createRadialGradient(52, 48, 4, 64, 64, 62);
    grd.addColorStop(0, 'rgba(255,255,255,.95)');
    grd.addColorStop(0.5, 'rgba(150,240,235,.45)');
    grd.addColorStop(1, 'rgba(34,197,94,0)');
    sctx.beginPath();
    sctx.arc(64, 64, 62, 0, Math.PI * 2);
    sctx.fillStyle = grd;
    sctx.fill();
    sctx.beginPath();
    sctx.arc(64, 64, 58, 0, Math.PI * 2);
    sctx.strokeStyle = 'rgba(240,253,249,.55)';
    sctx.lineWidth = 2;
    sctx.stroke();
  }

  const size = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const box = aero.getBoundingClientRect();
    w = Math.max(box.width, 320);
    h = Math.max(box.height, 320);
    aero.width = Math.round(w * dpr);
    aero.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  size();
  for (let i = 0; i < 46; i += 1) bubbles.push(mkBubble(true));
  for (let i = 0; i < 6; i += 1) rings.push({ at: i * 0.9, size: 0.16 + i * 0.1 });

  window.addEventListener('resize', size);
  window.addEventListener('pointermove', (e) => {
    const box = aero.getBoundingClientRect();
    pxX = (e.clientX - box.left) / box.width;
    pxY = (e.clientY - box.top) / box.height;
  }, { passive: true });

  const drawRing = (cx, cy, rx, ry, alpha) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, -0.24, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(103, 232, 249, ${alpha})`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.62, ry * 0.62, -0.24, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(34, 197, 94, ${alpha * 0.7})`;
    ctx.stroke();
  };

  let last = 0;
  const frame = (now) => {
    raf2 = window.requestAnimationFrame(frame);
    if (now - last < 30) return;      /* ~32 fps is plenty for a backdrop */
    last = now;
    t += 0.006;
    srcX += (pxX - srcX) * 0.02;
    srcY += (pxY - srcY) * 0.02;
    ctx.clearRect(0, 0, w, h);

    /* caustic rings leave the source like a point light in water */
    const baseX = srcX * w;
    const baseY = srcY * h;
    const unit = Math.min(w, h);
    for (let i = 0; i < 5; i += 1) {
      const phase = (t * 0.55 + i * 0.2) % 1;
      const grow = unit * (0.08 + phase * 0.72);
      drawRing(baseX, baseY, grow * 1.5, grow * 0.5, (1 - phase) * 0.26);
    }

    /* refracted grid, very faint, sheared by the same drift */
    ctx.save();
    ctx.globalAlpha = 0.05;
    ctx.strokeStyle = '#F0FDF9';
    ctx.lineWidth = 1;
    const g = 74;
    const ox = (srcX - 0.5) * 26;
    const oy = (srcY - 0.5) * 18;
    for (let x = -g; x < w + g; x += g) {
      ctx.beginPath();
      ctx.moveTo(x + ox, 0);
      ctx.lineTo(x + ox + (srcX - 0.5) * 60, h);
      ctx.stroke();
    }
    for (let y = -g; y < h + g; y += g) {
      ctx.beginPath();
      ctx.moveTo(0, y + oy);
      ctx.lineTo(w, y + oy + (srcY - 0.5) * 30);
      ctx.stroke();
    }
    ctx.restore();

    /* gel bubbles */
    for (let i = 0; i < bubbles.length; i += 1) {
      const b = bubbles[i];
      b.y -= b.v * 0.01;
      b.wob += b.wobSpeed * 0.02;
      if (b.y < -0.12) {
        bubbles[i] = mkBubble(false);
        continue;
      }
      const x = b.x * w + Math.sin(b.wob) * 12;
      const y = b.y * h;
      const r = b.r * (1 + Math.sin(b.wob * 1.3) * 0.05);
      ctx.globalAlpha = Math.min(1, b.a * 3.2);
      ctx.drawImage(sprite, x - r, y - r, r * 2, r * 2);
      ctx.globalAlpha = 1;
    }

  };

  let raf2 = 0;
  const visible = (on) => {
    if (reduce.matches) return;
    if (on && !raf2) raf2 = window.requestAnimationFrame(frame);
    else if (!on && raf2) { window.cancelAnimationFrame(raf2); raf2 = 0; }
  };
  raf2 = window.requestAnimationFrame(frame);
  const stageEl = document.querySelector('[data-stage]');
  if (stageEl && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((e) => visible(e.isIntersecting));
    }, { threshold: 0.02 }).observe(stageEl);
  }
  if (reduce.matches) {
    /* one static pass so the field is not empty without motion */
    ctx.clearRect(0, 0, w, h);
    drawRing(w * 0.62, h * 0.58, w * 0.4, h * 0.16, 0.14);
    drawRing(w * 0.62, h * 0.58, w * 0.26, h * 0.1, 0.1);
    for (const b of bubbles.slice(0, 18)) {
      ctx.beginPath();
      ctx.arc(b.x * w, b.y * h, b.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(240, 253, 249, ${b.a * 0.6})`;
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) window.cancelAnimationFrame(raf2);
    else if (!reduce.matches) raf2 = window.requestAnimationFrame(frame);
  });
}

/* ============================================================ pour ledger */
document.querySelectorAll('[data-row]').forEach((row) => {
  const btn = row.querySelector('[data-row-btn]');
  const note = row.querySelector('.row__note');
  if (!btn || !note) return;

  const open = () => {
    note.hidden = false;
    const h = note.scrollHeight;
    note.style.height = '0px';
    note.style.opacity = '0';
    requestAnimationFrame(() => {
      note.style.transition = 'height .42s cubic-bezier(.16,1,.3,1), opacity .3s';
      note.style.height = h + 'px';
      note.style.opacity = '1';
    });
    btn.setAttribute('aria-expanded', 'true');
    if (window.VeloceSite) window.VeloceSite.sound.clink();
  };

  const close = () => {
    note.style.transition = 'height .32s cubic-bezier(.16,1,.3,1), opacity .22s';
    note.style.height = '0px';
    note.style.opacity = '0';
    btn.setAttribute('aria-expanded', 'false');
    window.setTimeout(() => {
      note.hidden = true;
      note.style.height = '';
      note.style.opacity = '';
      note.style.transition = '';
    }, 330);
  };

  row.style.overflow = 'hidden';
  note.style.overflow = 'hidden';

  btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-expanded') === 'true') close();
    else open();
  });
});

/* ==================================================== estate band parallax */
const band = document.querySelector('.estate-band img[data-parallax], .estate-band[data-parallax] img, .estate-band img');
if (band) {
  const fig = band.closest('.estate-band');
  if (!reduce.matches) {
    const move = () => {
      const box = fig.getBoundingClientRect();
      const vh = window.innerHeight;
      if (box.bottom < -200 || box.top > vh + 200) return;
      const p = (box.top + box.height / 2 - vh / 2) / vh;   // −1 … 1
      band.style.setProperty('--band-y', (-p * 34).toFixed(1) + 'px');
    };
    window.addEventListener('scroll', move, { passive: true });
    window.addEventListener('resize', move);
    move();
  }
}
