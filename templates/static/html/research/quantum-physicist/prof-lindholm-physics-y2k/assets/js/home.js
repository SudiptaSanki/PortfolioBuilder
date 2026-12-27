/* Prof. Henrik Lindholm — QED · Hub page behaviour.
   1. Hero pointer tilt + scroll parallax across the 4-plane stage.
   2. L2 canvas: two-source interference fringes under an oscilloscope grid.
   3. Voronoi crack-seam compare — white light vs He–Ne laser.
   4. Semester ledger — expandable rows with chalk-tick when sound is on. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ══════════════════════════════════════════════════════════════ 1 · HERO PARALLAX */
const hero = document.querySelector('[data-hero]');
const stage = hero ? hero.querySelector('[data-stage]') : null;

if (hero && stage) {
  let px = 0, py = 0, tx = 0, ty = 0, raf = 0;

  const apply = () => {
    raf = 0;
    px += (tx - px) * 0.12;
    py += (ty - py) * 0.12;
    stage.style.setProperty('--px', px.toFixed(4));
    stage.style.setProperty('--py', py.toFixed(4));
    if (Math.abs(tx - px) > 0.001 || Math.abs(ty - py) > 0.001) {
      raf = requestAnimationFrame(apply);
    }
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(apply); };

  hero.addEventListener('pointermove', (e) => {
    if (reduce.matches || e.pointerType === 'touch') return;
    const r = hero.getBoundingClientRect();
    tx = clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5) * 1.6;
    ty = clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5) * 1.6;
    kick();
  });
  hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });

  const onScroll = () => {
    if (reduce.matches) return;
    const h = hero.offsetHeight || 1;
    stage.style.setProperty('--sp', clamp(window.scrollY / h, 0, 1).toFixed(4));
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ══════════════════════════════════════════════════════════════ 2 · L2 CANVAS */
const hc = document.querySelector('[data-hero-canvas]');
if (hc) {
  const ctx = hc.getContext('2d', { alpha: true });
  let W = 0, H = 0, img = null, phase = 0, visible = true, timer = 0;

  const draw = () => {
    if (!ctx || !W || !H) return;
    const data = img.data;
    const sx = W * 0.14;
    const sy1 = H * 0.415;
    const sy2 = H * 0.585;
    const lambda = Math.max(5, W / 46);
    const k = Math.PI / lambda;
    const cx = W * 0.5, cy = H * 0.5;
    const falloffR = W * 0.62;
    let p = 0;
    for (let y = 0; y < H; y += 1) {
      const dy1 = y - sy1, dy2 = y - sy2;
      for (let x = 0; x < W; x += 1) {
        const dx = x - sx;
        const r1 = Math.sqrt(dx * dx + dy1 * dy1);
        const r2 = Math.sqrt(dx * dx + dy2 * dy2);
        const c = Math.cos(k * (r1 - r2) - phase);
        const I = 0.5 + 0.5 * c;
        const a = Math.pow(I, 1.7);
        const dist = Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy));
        const env = Math.max(0, 1 - dist / (falloffR * 1.25)) * (0.55 + 0.45 * Math.min(1, dx / (W * 0.4)));
        const v = a * env;
        data[p] = 22 + v * 225;         // R — shifts to amber-white at peaks
        data[p + 1] = 170 + v * 74;     // G
        data[p + 2] = 232;              // B — cyan base
        data[p + 3] = Math.round(v * 205);
        p += 4;
      }
    }
    ctx.putImageData(img, 0, 0);
  };

  const size = () => {
    const r = hc.parentElement.getBoundingClientRect();
    W = Math.max(150, Math.round(r.width / 4));
    H = Math.max(120, Math.round(r.height / 4));
    hc.width = W;
    hc.height = H;
    img = ctx.createImageData(W, H);
    draw();
  };

  const tick = () => {
    if (!visible || reduce.matches) return;
    phase += 0.09;
    draw();
  };

  size();
  window.addEventListener('resize', () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(size, 160);
  });

  if (!reduce.matches && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((e) => { visible = e.isIntersecting; });
    }, { threshold: 0.02 }).observe(hc);
    window.setInterval(tick, 90);
  }
}

/* ══════════════════════════════════════════════════════════════ 3 · VORONOI CRACK-SEAM COMPARE */
const cmp = document.querySelector('[data-cmp]');
if (cmp) {
  const frame = cmp.querySelector('[data-cmp-frame]');
  const laser = cmp.querySelector('[data-cmp-laser]');
  const crack = cmp.querySelector('[data-cmp-crack]');
  const handle = cmp.querySelector('[data-cmp-handle]');
  const range = cmp.querySelector('[data-cmp-range]');
  const outWhite = cmp.querySelector('[data-cmp-read-white]');
  const outLaser = cmp.querySelector('[data-cmp-read-laser]');
  const outSeam = cmp.querySelector('[data-cmp-read-seam]');

  /* deterministic pseudo-random — same shard pattern on every load */
  let seed = 20270111;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const N = 13;
  const ys = [];
  const seamJit = [];
  const leftJit = [];
  const rightJit = [];
  for (let i = 0; i < N; i += 1) {
    ys.push(i * (100 / (N - 1)));
    seamJit.push((i === 0 || i === N - 1 ? 0 : (rnd() - 0.5) * 4.4));
    leftJit.push(3.4 + rnd() * 5.2);
    rightJit.push(3.4 + rnd() * 5.2);
  }
  /* a few horizontal cracks reaching out of the seam */
  const offshoots = [];
  for (let i = 2; i < N - 2; i += 3) {
    offshoots.push({ i, dir: i % 2 ? 1 : -1, len: 7 + rnd() * 9, dy: (rnd() - 0.5) * 5 });
  }

  const SVGNS = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs) => {
    const el = document.createElementNS(SVGNS, tag);
    Object.keys(attrs).forEach((k) => el.setAttribute(k, attrs[k]));
    return el;
  };

  let seam = 52;

  const paint = () => {
    const s = seam;
    const P = ys.map((y, i) => [s + seamJit[i], y]);
    const L = ys.map((y, i) => [s - leftJit[i], y + (i % 2 ? 1.2 : -1.2)]);
    const R = ys.map((y, i) => [s + rightJit[i], y + (i % 2 ? -1.2 : 1.2)]);

    /* laser layer clip: right of the seam */
    let poly = P.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`);
    poly.push('100% 100%', '100% 0%');
    laser.style.clipPath = `polygon(${poly.join(', ')})`;

    /* SVG crack mesh */
    while (crack.firstChild) crack.removeChild(crack.firstChild);

    /* faint shard edges on both sides */
    let dLeft = '';
    let dRight = '';
    for (let i = 0; i < N - 1; i += 1) {
      dLeft += `M${L[i][0].toFixed(2)} ${L[i][1].toFixed(2)}L${P[i][0].toFixed(2)} ${P[i][1].toFixed(2)}L${L[i + 1][0].toFixed(2)} ${L[i + 1][1].toFixed(2)}L${P[i + 1][0].toFixed(2)} ${P[i + 1][1].toFixed(2)}`;
      dRight += `M${R[i][0].toFixed(2)} ${R[i][1].toFixed(2)}L${P[i][0].toFixed(2)} ${P[i][1].toFixed(2)}L${R[i + 1][0].toFixed(2)} ${R[i + 1][1].toFixed(2)}L${P[i + 1][0].toFixed(2)} ${P[i + 1][1].toFixed(2)}`;
    }
    crack.appendChild(mk('path', { d: dLeft + dRight, fill: 'none', stroke: 'rgba(241,245,249,0.36)', 'stroke-width': '.55', 'vector-effect': 'non-scaling-stroke' }));

    /* offshoot cracks */
    let dOff = '';
    offshoots.forEach((o) => {
      const [x, y] = P[o.i];
      dOff += `M${x.toFixed(2)} ${y.toFixed(2)}L${(x + o.dir * o.len).toFixed(2)} ${(y + o.dy).toFixed(2)}L${(x + o.dir * (o.len + 4)).toFixed(2)} ${(y + o.dy * 1.9).toFixed(2)}`;
    });
    crack.appendChild(mk('path', { d: dOff, fill: 'none', stroke: 'rgba(103,232,249,0.55)', 'stroke-width': '.7', 'vector-effect': 'non-scaling-stroke' }));

    /* glowing seam — wide halo then bright core */
    const seamPts = P.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
    crack.appendChild(mk('polyline', { points: seamPts, fill: 'none', stroke: 'rgba(34,211,238,0.45)', 'stroke-width': '6', 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke' }));
    crack.appendChild(mk('polyline', { points: seamPts, fill: 'none', stroke: '#E6FDFF', 'stroke-width': '1.6', 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke' }));

    /* little shard glints right on the seam */
    for (let i = 1; i < N - 1; i += 2) {
      crack.appendChild(mk('circle', { cx: P[i][0].toFixed(2), cy: P[i][1].toFixed(2), r: '.55', fill: '#FBBF24' }));
    }

    cmp.style.setProperty('--seam', s);
    if (handle) handle.style.left = `${s}%`;
    if (outSeam) outSeam.textContent = `${Math.round(s)}%`;
    if (outWhite) outWhite.textContent = `white ${Math.round(100 - s)}%`;
    if (outLaser) outLaser.textContent = `laser ${Math.round(s)}%`;
    if (range) {
      range.value = String(Math.round(s));
      range.style.setProperty('--pct', `${s}%`);
    }
  };

  const setSeam = (pct) => {
    seam = clamp(pct, 8, 92);
    paint();
  };

  if (range) {
    range.addEventListener('input', () => setSeam(parseFloat(range.value)));
  }

  let dragging = false;
  const fromEvent = (e) => {
    const r = frame.getBoundingClientRect();
    setSeam(((e.clientX - r.left) / r.width) * 100);
  };
  frame.addEventListener('pointerdown', (e) => {
    dragging = true;
    if (frame.setPointerCapture) { try { frame.setPointerCapture(e.pointerId); } catch (_) {} }
    fromEvent(e);
  });
  frame.addEventListener('pointermove', (e) => { if (dragging) fromEvent(e); });
  const endDrag = () => { dragging = false; };
  frame.addEventListener('pointerup', endDrag);
  frame.addEventListener('pointercancel', endDrag);
  frame.addEventListener('pointerleave', endDrag);

  paint();
}

/* ══════════════════════════════════════════════════════════════ 4 · SEMESTER LEDGER */
document.querySelectorAll('.ledger__toggle').forEach((btn) => {
  const note = document.getElementById(btn.getAttribute('aria-controls'));
  const row = btn.closest('.ledger__row');
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    if (row) row.classList.toggle('is-open', !open);
    if (note) note.hidden = open;
    if (!open && window.LindholmSound && window.LindholmSound.running) window.LindholmSound.tick(0.4);
  });
});
