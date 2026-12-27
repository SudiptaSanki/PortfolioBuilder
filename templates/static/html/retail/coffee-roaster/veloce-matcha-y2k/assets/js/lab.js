/* Veloce — brew lab. One model drives the readouts and the glass.
   Every number on screen comes from state + model(); nothing is faked for the
   screenshot. The canvas is drawn from the same state. */

const $ = (sel, root = document) => root.querySelector(sel);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const state = {
  temp: 78,
  grind: 3,
  dose: 2.0,
  water: 70,
  ice: 0,
  light: 'neon'
};

/* --------------------------------------------------------------- model */
const model = (s) => {
  const k = 0.9 * (0.10 + 0.028 * Math.max(0, s.temp - 40)) * (1.55 - 0.075 * s.grind);
  let t;
  if (s.temp >= 55) t = 45 + 10 * (s.grind - 1) + 0.9 * (95 - s.temp);
  else if (s.temp >= 20) t = 240 + 40 * (s.grind - 1);
  else t = s.ice >= 30 ? 64800 : 240 + 40 * (s.grind - 1);

  const extract = 1 - Math.exp(-(k * t) / 60);
  const ey = 52 + 36 * extract;
  const tds = (ey * s.dose) / (s.water + s.dose);
  const bitter = clamp(28 + (ey - 78) * 1.6 + (s.temp - 78) * 0.8 - s.ice * 0.3, 0, 100);
  const sweet = clamp(94 - (ey - 76) * 1.1 - Math.max(0, s.temp - 72) * 1.4 + s.dose * 4 - s.ice * 0.15, 0, 100);
  const body = clamp(tds * 26 + (13 - s.grind) * 1.6, 0, 100);
  const score = Math.round(clamp(100 - Math.abs(ey - 80) * 0.9 - Math.abs(bitter - 30) * 0.6 - Math.abs(sweet - 70) * 0.25, 0, 100));

  return { k, t, extract, ey, tds, bitter, sweet, body, score };
};

/* ---------------------------------------------------------- verdict copy */
const verdict = (s, m) => {
  const cold = s.temp < 20;
  const grade = m.score >= 82 ? 'Excellent' : m.score >= 68 ? 'Good' : m.score >= 52 ? 'Watch it' : 'Off the mark';
  const bits = [];

  if (m.ey > 86 && m.bitter > 55) bits.push('That is a lot of leaf in a small cup — coarsen the dial or pour more water before it turns bitter.');
  else if (m.ey < 68) bits.push('Under-extracted: more heat, a finer dial, or ten more seconds of contact.');
  else if (m.bitter > 62) bits.push('Heat is doing the talking here. Drop below 80 °C and the sweetness comes back.');
  else if (m.body < 26 && !cold) bits.push('Thin for a hot cup — add a gram of leaf or cut the water back.');
  else bits.push('Balanced for this bench: ' + s.dose.toFixed(1) + ' g in ' + s.water + ' ml at ' + s.temp + ' °C, milled on dial ' + s.grind + '.');

  if (cold) bits.push(s.ice >= 30 ? 'On the cold line the clock, not the heat, does the work — eighteen hours still.' : 'Iced, so the ice keeps diluting after it is poured; drink it inside four minutes.');
  else if (s.ice > 0) bits.push('Ice in a hot cup drops the aroma first and the temperature second.');
  else if (s.temp < 60) bits.push('Below 60 °C the powder clumps before it wets — sift it first.');

  if (s.grind <= 2) bits.push('Dial 1–2 is koicha territory: thick, and it will show a badly dressed stone.');
  else if (s.grind >= 8) bits.push('Coarse on this mill leaves grit at the bottom of the glass. It is a valid iced style, not a hot one.');

  return { grade, say: bits.slice(0, 2).join(' ') };
};

/* ------------------------------------------------------------- elements */
const os = $('[data-os]');
const out = (k) => $(`[data-out="${k}"]`);
const read = (k) => $(`[data-r="${k}"]`);
const bar = (k) => $(`[data-bar="${k}"]`);

const LIGHT = {
  neon: { bg1: '#04170F', bg2: '#0A2E24', beam: [103, 232, 249], glow: 'rgba(6,182,212,.34)', floor: 'rgba(6,182,212,.22)' },
  sun: { bg1: '#0A1F18', bg2: '#1B3A22', beam: [253, 230, 138], glow: 'rgba(253,224,71,.30)', floor: 'rgba(250,204,21,.22)' },
  midnight: { bg1: '#050B15', bg2: '#0B1A2E', beam: [167, 139, 250], glow: 'rgba(124,58,237,.32)', floor: 'rgba(139,92,246,.22)' },
  aero: { bg1: '#062019', bg2: '#0F3B2C', beam: [124, 243, 193], glow: 'rgba(34,197,94,.30)', floor: 'rgba(34,197,94,.24)' }
};

/* ----------------------------------------------------------------- paint */
const canvas = $('[data-scene]');
let ctx = null;
let W = 0;
let H = 0;
let dpr = 1;
let bubbles = [];
let lastM = null;

const sizeCanvas = () => {
  if (!canvas) return;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  const box = canvas.getBoundingClientRect();
  W = Math.max(box.width, 280);
  H = Math.max(box.height, 240);
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  seedBubbles();
};

const seedBubbles = () => {
  bubbles = Array.from({ length: 16 }, () => ({
    x: 0.2 + Math.random() * 0.6,
    y: Math.random(),
    r: 1 + Math.random() * 2.6,
    v: 0.12 + Math.random() * 0.3
  }));
};

const glassPath = () => {
  const cx = W / 2;
  const top = H * 0.15;
  const bowlBottom = H * 0.66;
  const halfTop = Math.min(W * 0.205, 104);
  const halfBottom = halfTop * 0.52;
  ctx.beginPath();
  ctx.moveTo(cx - halfTop, top);
  ctx.bezierCurveTo(cx - halfTop * 1.06, top + (bowlBottom - top) * 0.52, cx - halfBottom * 1.5, bowlBottom - 14, cx - halfBottom, bowlBottom);
  ctx.quadraticCurveTo(cx, bowlBottom + 12, cx + halfBottom, bowlBottom);
  ctx.bezierCurveTo(cx + halfBottom * 1.5, bowlBottom - 14, cx + halfTop * 1.06, top + (bowlBottom - top) * 0.52, cx + halfTop, top);
  ctx.quadraticCurveTo(cx, top - 11, cx - halfTop, top);
  return { cx, top, bowlBottom, halfTop, halfBottom };
};

const draw = () => {
  if (!ctx) return;
  const m = lastM || model(state);
  const tray = LIGHT[state.light] || LIGHT.neon;
  ctx.clearRect(0, 0, W, H);

  /* room */
  const bg = ctx.createLinearGradient(0, 0, W * 0.4, H);
  bg.addColorStop(0, tray.bg2);
  bg.addColorStop(1, tray.bg1);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  /* light shaft from the top-left */
  ctx.save();
  const beam = ctx.createLinearGradient(0, 0, W * 0.62, H);
  beam.addColorStop(0, `rgba(${tray.beam.join(',')},.30)`);
  beam.addColorStop(0.55, `rgba(${tray.beam.join(',')},.05)`);
  beam.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(-W * 0.1, 0);
  ctx.lineTo(W * 0.42, 0);
  ctx.lineTo(W * 0.82, H);
  ctx.lineTo(W * 0.2, H);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  /* backdrop grid */
  ctx.save();
  ctx.strokeStyle = 'rgba(240,253,249,.055)';
  ctx.lineWidth = 1;
  const step = Math.max(W / 26, 22);
  for (let x = 0; x < W; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, H * 0.1);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = H * 0.14; y < H; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.restore();

  const g = glassPath();

  /* pool of light on the table */
  const glow = ctx.createRadialGradient(g.cx, H * 0.87, 8, g.cx, H * 0.87, W * 0.4);
  glow.addColorStop(0, tray.floor);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, H * 0.6, W, H * 0.4);

  /* contact shadow under the foot */
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(g.cx, H * 0.885, g.halfTop * 0.98, g.halfTop * 0.2, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,.5)';
  ctx.filter = 'blur(6px)';
  ctx.fill();
  ctx.filter = 'none';
  ctx.restore();

  /* stem + foot */
  const stemW = Math.max(6, g.halfTop * 0.15);
  const footY = H * 0.848;
  ctx.beginPath();
  ctx.moveTo(g.cx - stemW, g.bowlBottom - 4);
  ctx.lineTo(g.cx - stemW * 0.62, footY);
  ctx.lineTo(g.cx + stemW * 0.62, footY);
  ctx.lineTo(g.cx + stemW, g.bowlBottom - 4);
  ctx.closePath();
  const stemGrad = ctx.createLinearGradient(g.cx - stemW, 0, g.cx + stemW, 0);
  stemGrad.addColorStop(0, 'rgba(214,243,232,.30)');
  stemGrad.addColorStop(0.4, 'rgba(240,253,249,.10)');
  stemGrad.addColorStop(1, 'rgba(214,243,232,.34)');
  ctx.fillStyle = stemGrad;
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(g.cx, H * 0.85, g.halfTop * 0.92, g.halfTop * 0.17, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(214,243,232,.45)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(214,243,232,.08)';
  ctx.fill();

  /* glass body — clipped so the liquid stays inside */
  ctx.save();
  glassPath();
  ctx.clip();

  const body = ctx.createLinearGradient(g.cx - g.halfTop, 0, g.cx + g.halfTop, 0);
  body.addColorStop(0, 'rgba(240,253,249,.10)');
  body.addColorStop(0.42, 'rgba(240,253,249,.045)');
  body.addColorStop(1, 'rgba(240,253,249,.13)');
  ctx.fillStyle = body;
  ctx.fillRect(0, g.top - 20, W, H);

  /* liquid level from water volume, body colour from solids */
  const fill = clamp(state.water / 225, 0.22, 0.95);
  const drinkTop = g.top + 8 + (g.bowlBottom - g.top - 8) * (1 - fill) * 0.82;
  const deep = Math.min(1, m.tds / 3.0);
  const hue = 104 + deep * 16;
  const sat = 34 + deep * 30;
  const light = 40 - deep * 12;
  const liquid = ctx.createLinearGradient(0, drinkTop, 0, g.bowlBottom);
  liquid.addColorStop(0, `hsl(${hue}, ${sat}%, ${light + 8}%)`);
  liquid.addColorStop(0.5, `hsl(${hue}, ${sat}%, ${light}%)`);
  liquid.addColorStop(1, `hsl(${hue - 4}, ${sat + 6}%, ${light - 8}%)`);
  ctx.fillStyle = liquid;
  ctx.fillRect(0, drinkTop, W, g.bowlBottom - drinkTop + 20);

  /* foam line */
  ctx.beginPath();
  ctx.moveTo(g.cx - g.halfTop, drinkTop);
  ctx.quadraticCurveTo(g.cx, drinkTop - 7, g.cx + g.halfTop, drinkTop);
  ctx.lineTo(g.cx + g.halfTop, drinkTop + 3);
  ctx.quadraticCurveTo(g.cx, drinkTop - 3, g.cx - g.halfTop, drinkTop + 3);
  ctx.closePath();
  ctx.fillStyle = 'rgba(240,253,249,.42)';
  ctx.fill();

  /* ice */
  const cubes = Math.round(state.ice / 10);
  for (let i = 0; i < cubes; i += 1) {
    const side = Math.min(W * 0.085, 34);
    const x = g.cx - g.halfTop * 0.55 + ((i * 37) % Math.round(g.halfTop * 1.1));
    const y = drinkTop + 6 + (i % 3) * (side + 5);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((((i * 13) % 24) - 12) * 0.012);
    const cube = ctx.createLinearGradient(0, 0, side, side);
    cube.addColorStop(0, 'rgba(240,253,249,.55)');
    cube.addColorStop(1, 'rgba(103,232,249,.30)');
    ctx.fillStyle = cube;
    ctx.strokeStyle = 'rgba(240,253,249,.6)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(0, 0, side, side, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  /* bubbles */
  ctx.fillStyle = 'rgba(240,253,249,.4)';
  for (const b of bubbles) {
    const x = g.cx - g.halfTop * 0.8 + b.x * g.halfTop * 1.6;
    const y = drinkTop + b.y * (g.bowlBottom - drinkTop);
    ctx.beginPath();
    ctx.arc(x, y, b.r, 0, Math.PI * 2);
    ctx.fill();
  }

  /* inner wall shading */
  const wall = ctx.createLinearGradient(g.cx - g.halfTop, 0, g.cx + g.halfTop, 0);
  wall.addColorStop(0, 'rgba(6,32,25,.42)');
  wall.addColorStop(0.22, 'rgba(6,32,25,0)');
  wall.addColorStop(0.78, 'rgba(6,32,25,0)');
  wall.addColorStop(1, 'rgba(6,32,25,.5)');
  ctx.fillStyle = wall;
  ctx.fillRect(0, g.top - 20, W, H);
  ctx.restore();

  /* glass outline: sides and base only, so the rim stays a single ellipse */
  ctx.beginPath();
  ctx.moveTo(g.cx - g.halfTop, g.top);
  ctx.bezierCurveTo(g.cx - g.halfTop * 1.06, g.top + (g.bowlBottom - g.top) * 0.52, g.cx - g.halfBottom * 1.5, g.bowlBottom - 14, g.cx - g.halfBottom, g.bowlBottom);
  ctx.quadraticCurveTo(g.cx, g.bowlBottom + 12, g.cx + g.halfBottom, g.bowlBottom);
  ctx.bezierCurveTo(g.cx + g.halfBottom * 1.5, g.bowlBottom - 14, g.cx + g.halfTop * 1.06, g.top + (g.bowlBottom - g.top) * 0.52, g.cx + g.halfTop, g.top);
  ctx.strokeStyle = 'rgba(240,253,249,.5)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(g.cx, g.top, g.halfTop, g.halfTop * 0.175, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(240,253,249,.78)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  /* specular streaks */
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = 'rgba(255,255,255,.85)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(g.cx - g.halfTop * 0.62, g.top + 12);
  ctx.bezierCurveTo(g.cx - g.halfTop * 0.82, g.top + 84, g.cx - g.halfBottom * 1.1, g.bowlBottom - 60, g.cx - g.halfBottom * 0.8, g.bowlBottom - 20);
  ctx.stroke();
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(g.cx + g.halfTop * 0.72, g.top + 26);
  ctx.bezierCurveTo(g.cx + g.halfTop * 0.9, g.top + 96, g.cx + g.halfBottom * 1.1, g.bowlBottom - 70, g.cx + g.halfBottom * 0.8, g.bowlBottom - 26);
  ctx.stroke();
  ctx.restore();

  /* light bloom */
  const bloom = ctx.createRadialGradient(g.cx - g.halfTop * 0.5, g.top + 40, 4, g.cx - g.halfTop * 0.5, g.top + 40, W * 0.34);
  bloom.addColorStop(0, tray.glow);
  bloom.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, W, H);
};

/* --------------------------------------------------------------- update */
const fmtCup = (s, m) => `${s.temp} °C · dial ${s.grind} · 1:${Math.round(s.water / s.dose)} · ${m.t >= 3600 ? (m.t / 3600).toFixed(0) + ' h' : Math.round(m.t) + ' s'}`;

const update = () => {
  const s = state;
  const m = model(s);
  lastM = m;

  if (out('temp')) out('temp').textContent = s.temp + ' °C';
  if (out('grind')) out('grind').textContent = 'Dial ' + s.grind;
  if (out('dose')) out('dose').textContent = s.dose.toFixed(1) + ' g';
  if (out('water')) out('water').textContent = s.water + ' ml';
  if (out('ice')) out('ice').textContent = s.ice + ' %';

  document.querySelectorAll('[data-slider]').forEach((el) => {
    const min = +el.min;
    const max = +el.max;
    el.style.setProperty('--p', ((+el.value - min) / (max - min)) * 100 + '%');
  });

  const set = (key, val, unit) => {
    const el = read(key);
    if (el) el.innerHTML = val + (unit ? `<small>${unit}</small>` : '');
  };
  set('ey', m.ey.toFixed(1), '%');
  set('tds', m.tds.toFixed(2), '%');
  set('bitter', Math.round(m.bitter), '/100');
  set('sweet', Math.round(m.sweet), '/100');
  set('body', Math.round(m.body), '/100');
  set('time', Math.round(m.t) >= 3600 ? (m.t / 3600).toFixed(0) : Math.round(m.t), Math.round(m.t) >= 3600 ? 'h' : 's');

  if (bar('ey')) bar('ey').style.width = clamp((m.ey / 100) * 100, 2, 100) + '%';
  if (bar('tds')) bar('tds').style.width = clamp((m.tds / 4) * 100, 2, 100) + '%';
  if (bar('bitter')) bar('bitter').style.width = clamp(m.bitter, 2, 100) + '%';
  if (bar('sweet')) bar('sweet').style.width = clamp(m.sweet, 2, 100) + '%';
  if (bar('body')) bar('body').style.width = clamp(m.body, 2, 100) + '%';
  if (bar('time')) bar('time').style.width = clamp(((m.t >= 3600 ? 100 : (m.t / 400) * 100)), 2, 100) + '%';

  const score = $('[data-score]');
  if (score) score.textContent = m.score;
  const v = verdict(s, m);
  if ($('[data-grade]')) $('[data-grade]').textContent = v.grade;
  if ($('[data-say]')) $('[data-say]').textContent = v.say;
  if ($('[data-cup]')) $('[data-cup]').textContent = fmtCup(s, m);
  if ($('[data-float-cup]')) $('[data-float-cup]').textContent = `${s.temp} °C · ${s.water} ml · ${s.dose.toFixed(1)} g`;
  if (os) os.dataset.light = s.light;

  draw();
};

/* ------------------------------------------------------------- controls */
document.querySelectorAll('[data-slider]').forEach((el) => {
  el.addEventListener('input', () => {
    const key = el.dataset.slider;
    const raw = +el.value;
    if (key === 'dose') state.dose = raw / 10;
    else state[key] = raw;
    document.querySelectorAll('[data-preset]').forEach((b) => {
      b.classList.remove('is-on');
      b.setAttribute('aria-pressed', 'false');
    });
    update();
  });
});

const PRESETS = {
  usucha: { temp: 78, grind: 3, dose: 2.0, water: 70, ice: 0, light: 'neon' },
  koicha: { temp: 70, grind: 1, dose: 4.0, water: 40, ice: 0, light: 'midnight' },
  latte: { temp: 4, grind: 2, dose: 3.5, water: 180, ice: 30, light: 'aero' },
  cold: { temp: 4, grind: 6, dose: 3.0, water: 180, ice: 45, light: 'sun' }
};

const applyState = (p) => {
  Object.assign(state, p);
  const map = { temp: 'temp', grind: 'grind', dose: 'dose', water: 'water', ice: 'ice' };
  Object.entries(map).forEach(([k, id]) => {
    const el = document.querySelector(`[data-slider="${id}"]`);
    if (!el) return;
    el.value = String(k === 'dose' ? Math.round(state.dose * 10) : state[k]);
  });
  document.querySelectorAll('[data-light-pick]').forEach((b) => {
    const on = b.dataset.lightPick === state.light;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  update();
};

document.querySelectorAll('[data-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-preset]').forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    applyState(PRESETS[btn.dataset.preset]);
    if (window.VeloceSite) window.VeloceSite.sound.clink();
  });
});

document.querySelectorAll('[data-light-pick]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.light = btn.dataset.lightPick;
    document.querySelectorAll('[data-light-pick]').forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    update();
  });
});

const resetBtn = document.querySelector('[data-reset-lab]');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    document.querySelectorAll('[data-preset]').forEach((b, i) => {
      b.classList.toggle('is-on', i === 0);
      b.setAttribute('aria-pressed', String(i === 0));
    });
    applyState(PRESETS.usucha);
  });
}

/* ---------------------------------------------------------- canvas loop */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
let raf = 0;
let running = false;

const tick = () => {
  for (const b of bubbles) {
    b.y -= b.v * 0.004;
    if (b.y < 0) { b.y = 1; b.x = 0.2 + Math.random() * 0.6; }
  }
  draw();
  raf = window.requestAnimationFrame(tick);
};

const start = () => {
  if (running || reduce.matches) return;
  running = true;
  raf = window.requestAnimationFrame(tick);
};
const stop = () => {
  running = false;
  window.cancelAnimationFrame(raf);
};

if (canvas) {
  sizeCanvas();
  window.addEventListener('resize', () => {
    sizeCanvas();
    update();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? start() : stop()));
  }, { threshold: 0.05 });
  io.observe(canvas);
}

/* small public surface for the harness */
window.VeloceLab = { state, model, update, applyState };

update();
