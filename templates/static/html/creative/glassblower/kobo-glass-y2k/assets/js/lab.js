/* Kobo & Glass — refraction lab.
   A real ray trace through a 32° cast wedge (Snell, per wavelength), landing
   on a 600 mm measurement screen, plus a specimen photograph treated with the
   same tint and colour temperature.

   Every number on screen is measured from the drawing: the deviation is the
   angle between the incident and exit rays, the caustic offset is the distance
   between the undeviated line and the mean landing, and the dispersion is the
   violet-to-red spread, all scaled by the screen's own millimetre rule. */

const TINTS = {
  clear:  { name: 'Water clear', rgb: [223, 243, 255], base: 0.94, k: 0.0016, css: '#DFF3FF', mix: 'screen', op: 0.10 },
  smoke:  { name: 'Smoke',       rgb: [110, 132, 150], base: 0.80, k: 0.0062, css: '#6E8496', mix: 'multiply', op: 0.34 },
  bronze: { name: 'Bronze',      rgb: [192, 138, 82],  base: 0.76, k: 0.0074, css: '#C08A52', mix: 'multiply', op: 0.30 },
  iris:   { name: 'Iris',        rgb: [143, 214, 242], base: 0.88, k: 0.0034, css: '#8FD6F2', mix: 'color', op: 0.34 }
};

const LIGHTS = {
  day:     { name: 'Daylight',  kelvin: 5600, css: '#FFF6E2', top: '#12304C', mid: '#0A1C30', low: '#061120', glow: '255,246,226', sat: 1.0 },
  gallery: { name: 'Gallery',   kelvin: 3500, css: '#FFD9A8', top: '#151E2A', mid: '#0C1420', low: '#060C14', glow: '255,217,168', sat: 1.04 },
  blue:    { name: 'Blue hour', kelvin: 8000, css: '#BFE3FF', top: '#0B2E52', mid: '#071B31', low: '#040F1C', glow: '191,227,255', sat: 1.08 },
  dusk:    { name: 'Dusk',      kelvin: 2400, css: '#FFB98A', top: '#281430', mid: '#140E22', low: '#080714', glow: '255,185,138', sat: 1.02 }
};

const PRESETS = {
  k02: { tint: 'clear', ior: 1.52, thick: 46, light: 'day', note: 'K-02 · solid optical prism, water clear, 46 mm, daylight.' },
  k05: { tint: 'iris', ior: 1.56, thick: 16, light: 'blue', note: 'K-05 · laminated dichroic panel, 16 mm, blue hour.' },
  k04: { tint: 'smoke', ior: 1.58, thick: 14, light: 'gallery', note: 'K-04 · cast vessel set, smoke 12 %, 14 mm, gallery.' }
};

const state = { tint: 'clear', ior: 1.52, thick: 22, light: 'day' };
const SCREEN_MM = 600;

const canvas = document.querySelector('[data-lab-canvas]');
const $ = (sel) => document.querySelector(sel);
const fmt = (n, d = 1) => (Number.isFinite(n) ? n.toFixed(d) : '—');

/* the canvas painter lives inside its block; the controls call it here */
let paintScene = () => {};
let last = { deviation: 0, caustic: 0, disp: 0 };

/* ------------------------------------------------------------- vector maths */
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, s) => [a[0] * s, a[1] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const norm = (a) => {
  const l = Math.hypot(a[0], a[1]) || 1;
  return [a[0] / l, a[1] / l];
};
const rot = (a, r) => [
  a[0] * Math.cos(r) - a[1] * Math.sin(r),
  a[0] * Math.sin(r) + a[1] * Math.cos(r)
];

/* ray (o + t·u) against segment a→b */
const hit = (o, u, a, b) => {
  const e = sub(b, a);
  const den = u[0] * e[1] - u[1] * e[0];
  if (Math.abs(den) < 1e-9) return null;
  const d = sub(a, o);
  const t = (d[0] * e[1] - d[1] * e[0]) / den;
  const s = (d[0] * u[1] - d[1] * u[0]) / den;
  if (t <= 0 || s < 0 || s > 1) return null;
  return { t, s, p: add(o, mul(u, t)) };
};

/* GLSL-style refract; N must face the incoming ray */
const refract = (I, N, eta) => {
  const cosi = -dot(N, I);
  const k = 1 - eta * eta * (1 - cosi * cosi);
  if (k < 0) return null;
  return norm(add(mul(I, eta), mul(N, eta * cosi - Math.sqrt(k))));
};

/* outward normal of a face, resolved against the centroid */
const outward = (a, b, centroid) => {
  const e = norm(sub(b, a));
  let n = [e[1], -e[0]];
  const mid = mul(add(a, b), 0.5);
  if (dot(n, sub(mid, centroid)) < 0) n = mul(n, -1);
  return n;
};

/* ---------------------------------------------------------------- geometry */
/* A 32° wedge drawn apex-down in section, and the screen it throws onto. */
const geo = (w, h) => {
  const apex = [w * 0.5, h * 0.8];
  const height = h * 0.54;
  const half = (16 * Math.PI) / 180;
  return {
    apex,
    leftTop: [apex[0] - Math.tan(half) * height, apex[1] - height],
    rightTop: [apex[0] + Math.tan(half) * height, apex[1] - height],
    centroid: null,
    screen: { x: w * 0.87, y0: h * 0.22, y1: h * 0.97 }
  };
};

const trace = (topology, n2) => {
  const { apex, leftTop, rightTop, screen } = topology;
  const centroid = mul(add(add(apex, leftTop), rightTop), 1 / 3);

  const nLeft = outward(apex, leftTop, centroid);      /* faces down-left */
  const nIn = mul(nLeft, -1);                          /* into the glass */
  const u = rot(nIn, (38 * Math.PI) / 180);            /* travels down-right */

  const reach = Math.hypot(leftTop[0] - apex[0], leftTop[1] - apex[1]);
  const aim = add(apex, mul(sub(leftTop, apex), 0.44));
  const start = add(aim, mul(u, -reach * 1.5));

  const h1 = hit(start, u, apex, leftTop);
  if (!h1) return null;

  const uInside = refract(u, nLeft, 1.0003 / n2);
  if (!uInside) return null;

  const nRight = outward(apex, rightTop, centroid);
  const h2 = hit(h1.p, uInside, apex, rightTop);
  if (!h2) return null;

  const uOut = refract(uInside, mul(nRight, -1), n2 / 1.0003);
  if (!uOut || uOut[0] <= 0.02) return null;

  /* where the exit crosses the screen, and where the light would have landed
     with no glass in the way */
  const tOut = (screen.x - h2.p[0]) / uOut[0];
  const land = add(h2.p, mul(uOut, tOut));
  const tRef = (screen.x - h1.p[0]) / u[0];
  const ref = add(h1.p, mul(u, tRef));

  const deviation = (Math.acos(Math.max(-1, Math.min(1, dot(u, uOut)))) * 180) / Math.PI;
  return { start, h1: h1.p, h2: h2.p, uOut, land, ref, deviation };
};

/* ------------------------------------------------------------- the drawing */
if (canvas) {
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let hover = null;

  const paint = () => {
    if (!w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const L = LIGHTS[state.light];
    const T = TINTS[state.tint];
    const topo = geo(w, h);
    const screen = topo.screen;
    const mmPerPx = SCREEN_MM / (screen.y1 - screen.y0);

    /* backdrop */
    const sky = ctx.createLinearGradient(0, 0, w * 0.35, h);
    sky.addColorStop(0, L.top);
    sky.addColorStop(0.55, L.mid);
    sky.addColorStop(1, L.low);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    /* bench grid */
    ctx.save();
    ctx.strokeStyle = 'rgba(125,211,252,.1)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 10; i += 1) {
      const x = (i / 10) * w;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let i = 1; i < 7; i += 1) {
      const y = (i / 7) * h;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();

    /* the measurement screen */
    ctx.fillStyle = 'rgba(7,19,36,.62)';
    ctx.fillRect(screen.x, screen.y0, w - screen.x, screen.y1 - screen.y0);
    ctx.strokeStyle = 'rgba(242,247,251,.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(screen.x, screen.y0);
    ctx.lineTo(screen.x, screen.y1);
    ctx.stroke();
    ctx.font = '8px "Azeret Mono", monospace';
    ctx.fillStyle = 'rgba(147,169,188,.72)';
    for (let mm = 0; mm <= SCREEN_MM; mm += 100) {
      const y = screen.y0 + (mm / SCREEN_MM) * (screen.y1 - screen.y0);
      ctx.beginPath();
      ctx.moveTo(screen.x, y);
      ctx.lineTo(screen.x + 10, y);
      ctx.stroke();
      ctx.fillText(String(mm), screen.x + 14, y + 3);
    }
    ctx.fillText('MM', screen.x + 14, screen.y1 + 12);

    /* the wedge */
    ctx.beginPath();
    ctx.moveTo(topo.apex[0], topo.apex[1]);
    ctx.lineTo(topo.rightTop[0], topo.rightTop[1]);
    ctx.lineTo(topo.leftTop[0], topo.leftTop[1]);
    ctx.closePath();
    const glassFill = ctx.createLinearGradient(topo.leftTop[0], topo.leftTop[1], topo.rightTop[0], topo.apex[1]);
    glassFill.addColorStop(0, `rgba(${T.rgb.join(',')},.34)`);
    glassFill.addColorStop(0.5, `rgba(${T.rgb.join(',')},.14)`);
    glassFill.addColorStop(1, `rgba(${T.rgb.join(',')},.30)`);
    ctx.fillStyle = glassFill;
    ctx.fill();
    ctx.strokeStyle = 'rgba(226,244,255,.62)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    /* a specular line down the left face */
    ctx.beginPath();
    ctx.moveTo(topo.leftTop[0] + 2, topo.leftTop[1] + 6);
    ctx.lineTo(topo.apex[0] + 2, topo.apex[1] - 6);
    ctx.strokeStyle = 'rgba(255,255,255,.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    /* the bench under the wedge */
    const baseY = topo.apex[1] + 10;
    const shadow = ctx.createRadialGradient(topo.apex[0], baseY, 0, topo.apex[0], baseY, w * 0.16);
    shadow.addColorStop(0, 'rgba(2,8,16,.62)');
    shadow.addColorStop(1, 'rgba(2,8,16,0)');
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(topo.apex[0], baseY, w * 0.15, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(242,247,251,.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w * 0.06, baseY);
    ctx.lineTo(w * 0.78, baseY);
    ctx.stroke();

    /* section labels */
    ctx.font = '8px "Azeret Mono", monospace';
    ctx.fillStyle = 'rgba(147,169,188,.8)';
    ctx.fillText('32° WEDGE · ' + state.thick + ' MM', w * 0.055, baseY - 12);
    ctx.fillStyle = 'rgba(125,211,252,.85)';
    ctx.fillText('θᵢ 38°', w * 0.12, topo.apex[1] - h * 0.26);

    /* three wavelengths */
    const bands = [
      { n: state.ior - 0.008, rgb: '251,113,133' },
      { n: state.ior, rgb: '236,250,255' },
      { n: state.ior + 0.008, rgb: '125,211,252' }
    ];
    const traced = [];
    bands.forEach((band) => {
      const tr = trace(topo, band.n);
      if (!tr) return;
      traced.push({ ...tr, rgb: band.rgb });

      ctx.save();
      ctx.strokeStyle = `rgba(${band.rgb},.9)`;
      ctx.lineWidth = 1.35;
      ctx.shadowColor = `rgba(${band.rgb},.85)`;
      ctx.shadowBlur = 9;
      ctx.beginPath();
      ctx.moveTo(tr.start[0], tr.start[1]);
      ctx.lineTo(tr.h1[0], tr.h1[1]);
      ctx.lineTo(tr.h2[0], tr.h2[1]);
      ctx.lineTo(tr.land[0], tr.land[1]);
      ctx.stroke();
      ctx.restore();
    });

    if (traced.length === 3) {
      const mid = traced[1];
      const red = traced[0];
      const violet = traced[2];

      /* the undeviated reference, dashed, and its landing on the screen */
      ctx.save();
      ctx.setLineDash([4, 7]);
      ctx.strokeStyle = 'rgba(242,247,251,.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(mid.h1[0], mid.h1[1]);
      ctx.lineTo(mid.ref[0], mid.ref[1]);
      ctx.stroke();
      ctx.restore();

      /* the spectrum band on the screen */
      const yTop = Math.min(red.land[1], violet.land[1], mid.land[1]);
      const yBot = Math.max(red.land[1], violet.land[1], mid.land[1]);
      const bandGrad = ctx.createLinearGradient(0, yTop - 8, 0, yBot + 8);
      bandGrad.addColorStop(0, 'rgba(125,211,252,.9)');
      bandGrad.addColorStop(0.5, `rgba(${L.glow},.95)`);
      bandGrad.addColorStop(1, 'rgba(251,113,133,.9)');
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = bandGrad;
      ctx.fillRect(screen.x + 1, yTop - 7, 7, Math.max(10, yBot - yTop + 14));
      const bloom = ctx.createRadialGradient(screen.x, mid.land[1], 0, screen.x, mid.land[1], 74);
      bloom.addColorStop(0, `rgba(${L.glow},.6)`);
      bloom.addColorStop(1, `rgba(${L.glow},0)`);
      ctx.fillStyle = bloom;
      ctx.fillRect(screen.x - 74, mid.land[1] - 74, 148, 148);
      ctx.restore();

      /* the caustic offset bracket: undeviated landing → mean landing */
      const bx = screen.x - 22;
      const y1p = mid.ref[1];
      const y2p = mid.land[1];
      ctx.strokeStyle = 'rgba(125,211,252,.65)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bx, y1p);
      ctx.lineTo(bx, y2p);
      ctx.moveTo(bx - 4, y1p);
      ctx.lineTo(bx + 4, y1p);
      ctx.moveTo(bx - 4, y2p);
      ctx.lineTo(bx + 4, y2p);
      ctx.stroke();
      ctx.font = '8px "Azeret Mono", monospace';
      ctx.fillStyle = 'rgba(125,211,252,.9)';
      ctx.save();
      ctx.translate(bx - 7, (y1p + y2p) / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(Math.abs(y2p - y1p) * mmPerPx)} MM`, 0, 0);
      ctx.restore();
    }

    if (hover) {
      ctx.strokeStyle = 'rgba(226,244,255,.5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hover[0] - 5, hover[1]);
      ctx.lineTo(hover[0] + 5, hover[1]);
      ctx.moveTo(hover[0], hover[1] - 5);
      ctx.lineTo(hover[0], hover[1] + 5);
      ctx.stroke();
    }

    /* measured readouts */
    if (traced.length === 3) {
      const mid = traced[1];
      const red = traced[0];
      const violet = traced[2];
      const caustic = Math.abs(mid.land[1] - mid.ref[1]) * mmPerPx;
      const dispersion = Math.abs(violet.land[1] - red.land[1]) * mmPerPx;
      setReadouts(mid.deviation, caustic, dispersion);
    }
  };

  const size = () => {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    paint();
  };

  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    hover = [e.clientX - rect.left, e.clientY - rect.top];
    paint();
  });
  canvas.addEventListener('pointerleave', () => {
    hover = null;
    paint();
  });

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
  } else {
    window.addEventListener('resize', size);
  }
  size();
  paintScene = paint;
}

/* ---------------------------------------------------------------- outputs */
/* hoisted so the first paint inside the canvas block can already write it */
function setReadouts(deviation, caustic, disp) {
  last = { deviation, caustic, disp };
  const T = TINTS[state.tint];
  const transmit = Math.max(12, T.base * 100 * Math.exp(-T.k * state.thick));
  const d = $('[data-read-deviation]');
  const t = $('[data-read-transmit]');
  const c = $('[data-read-caustic]');
  const s = $('[data-read-dispersion]');
  if (d) d.innerHTML = fmt(deviation) + '<span>°</span>';
  if (t) t.innerHTML = Math.round(transmit) + '<span>%</span>';
  if (c) c.innerHTML = Math.round(caustic) + '<span>mm</span>';
  if (s) s.innerHTML = fmt(disp) + '<span>mm</span>';
}

const syncUi = () => {
  const T = TINTS[state.tint];
  const L = LIGHTS[state.light];

  document.querySelectorAll('[data-tint]').forEach((b) => {
    const on = b.dataset.tint === state.tint;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  document.querySelectorAll('[data-light]').forEach((b) => {
    const on = b.dataset.light === state.light;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
  });

  const ior = $('[data-ior]');
  const thick = $('[data-thick]');
  if (ior) ior.value = state.ior.toFixed(2);
  if (thick) thick.value = String(state.thick);

  const setText = (sel, text) => {
    const el = $(sel);
    if (el) el.textContent = text;
  };
  setText('[data-ior-val]', state.ior.toFixed(2));
  setText('[data-thick-val]', String(state.thick));
  setText('[data-tint-val]', T.name);
  setText('[data-light-val]', L.name);
  setText('[data-hud-tint]', `${T.name.toUpperCase()} · n ${state.ior.toFixed(2)}`);
  setText('[data-hud-light]', `${L.name.toUpperCase()} · ${L.kelvin.toLocaleString('en-US')} K`);
  setText('[data-formula]', `n₁ sin θ₁ = n₂ sin θ₂ · air 1.0003 → glass ${state.ior.toFixed(2)} · 32° wedge · θᵢ 38° · screen 600 mm`);
  setText('[data-spec-tint]', T.name);
  setText('[data-spec-ior]', state.ior.toFixed(2));
  setText('[data-spec-thick]', state.thick + ' mm');
  setText('[data-spec-light]', `${L.name} · ${L.kelvin.toLocaleString('en-US')} K`);

  /* the specimen: transmission as brightness, the tint as a blend, the colour
     temperature as a warm/cool rotation */
  const fig = document.querySelector('.specimen__fig');
  if (fig) {
    const transmit = Math.max(0.42, T.base * Math.exp(-T.k * state.thick));
    const warm = L.kelvin < 4000 ? 1 : 0;
    const cool = L.kelvin > 6500 ? 1 : 0;
    fig.style.setProperty('--spec-filter',
      `brightness(${(0.55 + transmit * 0.42).toFixed(2)}) saturate(${(L.sat * (state.tint === 'clear' ? 1 : 0.86)).toFixed(2)}) contrast(1.05) hue-rotate(${warm ? '-6deg' : cool ? '8deg' : '0deg'})`);
    fig.style.setProperty('--spec-tint', T.css);
    fig.style.setProperty('--spec-blend', T.mix);
    fig.style.setProperty('--spec-opacity', String(T.op));
  }

  paintScene();
};

/* ---------------------------------------------------------------- controls */
document.querySelectorAll('[data-tint]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.tint = btn.dataset.tint;
    syncUi();
    if (window.KoboGlass) window.KoboGlass.chime.ring(1046.5, 0.35);
  });
});

document.querySelectorAll('[data-light]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.light = btn.dataset.light;
    syncUi();
    if (window.KoboGlass) window.KoboGlass.chime.ring(1174.7, 0.35);
  });
});

const iorInput = $('[data-ior]');
if (iorInput) {
  iorInput.addEventListener('input', () => {
    state.ior = Number(iorInput.value);
    syncUi();
  });
}

const thickInput = $('[data-thick]');
if (thickInput) {
  thickInput.addEventListener('input', () => {
    state.thick = Number(thickInput.value);
    syncUi();
  });
}

document.querySelectorAll('[data-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const p = PRESETS[btn.dataset.preset];
    if (!p) return;
    state.tint = p.tint;
    state.ior = p.ior;
    state.thick = p.thick;
    state.light = p.light;
    const note = $('[data-preset-note]');
    if (note) note.textContent = p.note;
    syncUi();
    if (window.KoboGlass) window.KoboGlass.chime.ring(1318.5, 0.4);
  });
});

/* ------------------------------------------------------------------- copy */
const toast = document.createElement('p');
toast.className = 'rig__toast';
toast.setAttribute('role', 'status');
toast.textContent = 'Spec copied to the clipboard';
document.body.appendChild(toast);

const copyBtn = $('[data-copy]');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const T = TINTS[state.tint];
    const L = LIGHTS[state.light];
    const transmit = Math.max(12, T.base * 100 * Math.exp(-T.k * state.thick));
    const text = [
      'Kobo & Glass — refraction spec',
      `Tint: ${T.name}`,
      `Index: ${state.ior.toFixed(2)}`,
      `Thickness: ${state.thick} mm`,
      `Light: ${L.name} · ${L.kelvin.toLocaleString('en-US')} K`,
      `Deviation: ${fmt(last.deviation)}°`,
      `Transmission: ${Math.round(transmit)}%`,
      `Caustic offset: ${Math.round(last.caustic)} mm`,
      `Dispersion: ${fmt(last.disp)} mm`,
      'Bench 03 · Minatojima, Kobe'
    ].join('\n');
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (err) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
    }
    toast.textContent = ok ? 'Spec copied to the clipboard' : 'Clipboard blocked — the spec is in the readouts';
    toast.classList.add('is-on');
    window.setTimeout(() => toast.classList.remove('is-on'), 2400);
    if (window.KoboGlass) window.KoboGlass.chime.ring(1568, 0.4);
  });
}

/* initial paint + a public surface for the harness */
syncUi();

window.KoboLab = {
  state,
  tints: TINTS,
  lights: LIGHTS,
  presets: PRESETS,
  last: () => last,
  set(next) {
    Object.assign(state, next);
    syncUi();
  }
};
