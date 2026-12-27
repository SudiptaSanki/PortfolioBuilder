/* Dr. Clara Takahashi — kinetics lab.
   Arrhenius model: k = A(1 + c) · exp[−(Ea0 − 4.2c) / RT] · f(pH)
   Live canvas plots (Arrhenius + pH bell), six read-outs, procedure presets,
   four lamp presets and the copyable run sheet. */

const R = 8.314462618;

const PRESETS = {
  acetal: {
    name: 'Acetal hydrolysis',
    ea0: 84, A0: 2.4e10, phOpt: 4.5, phW: 1.4,
    pH: 4.5, T: 298, cat: 2.0,
    note: 'MODEL · Ea 84 kJ/mol · pH optimum 4.5 ± 1.4'
  },
  diels: {
    name: 'Diels–Alder dimerisation',
    ea0: 102, A0: 6.0e11, phOpt: 7.0, phW: 3.0,
    pH: 7.0, T: 338, cat: 0.0,
    note: 'MODEL · Ea 102 kJ/mol · pH-independent (optimum 7.0 ± 3.0)'
  },
  photo: {
    name: 'Photoredox amination',
    ea0: 62, A0: 3.0e5, phOpt: 8.5, phW: 2.2,
    pH: 8.5, T: 313, cat: 4.0,
    note: 'MODEL · Ea 62 kJ/mol · pH optimum 8.5 ± 2.2'
  }
};

const LIGHTS = {
  day: 'Daylight · 5600 K',
  uv: 'UV lamp · 365 nm',
  tungsten: 'Tungsten · 3200 K',
  sodium: 'Sodium vapour · 589 nm'
};

/* --------------------------------------------------------------- formatting */
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const sup = (n) => String(n).split('').map((c) => SUP[c] || c).join('');
const SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };

function fmtK(k) {
  if (!isFinite(k) || k <= 0) return '0';
  const e = Math.floor(Math.log10(k));
  if (e >= -1 && e <= 2) {
    const s = k.toFixed(e >= 1 ? 2 : 3);
    return s.replace(/\.?0+$/, '');
  }
  const m = k / Math.pow(10, e);
  return m.toFixed(2) + ' × 10' + sup(e);
}

function fmtHalf(t) {
  if (!isFinite(t) || t <= 0) return { v: '∞', u: 's' };
  if (t < 0.1) return { v: (t * 1000).toFixed(1), u: 'ms' };
  if (t < 90) return { v: t.toFixed(1), u: 's' };
  if (t < 5400) return { v: (t / 60).toFixed(1), u: 'min' };
  if (t < 172800) return { v: (t / 3600).toFixed(1), u: 'h' };
  if (t < 63072000) return { v: (t / 86400).toFixed(1), u: 'd' };
  return { v: (t / 31557600).toFixed(1), u: 'yr' };
}

function fmtRel(x) {
  if (!isFinite(x)) return '∞';
  if (x >= 100) return Math.round(x).toLocaleString('en-US');
  if (x >= 10) return x.toFixed(1);
  return x.toFixed(2);
}

/* -------------------------------------------------------------------- model */
function compute(model, pH, T, cat) {
  const ea = Math.max(38, model.ea0 - 4.2 * cat);
  const A = model.A0 * (1 + cat);
  const kArr = A * Math.exp(-ea * 1000 / (R * T));
  const fph = Math.exp(-Math.pow(pH - model.phOpt, 2) / (2 * model.phW * model.phW));
  const k = kArr * fph;
  const k0 = model.A0 * Math.exp(-model.ea0 * 1000 / (R * T)) * fph;
  const t12 = Math.LN2 / k;
  const conv = 1 - Math.exp(-k * 180);
  return { ea, A, kArr, fph, k, k0, t12, conv, rel: k0 > 0 ? k / k0 : Infinity };
}

/* ------------------------------------------------------------------- wiring */
const arrCanvas = document.getElementById('arrCanvas');
const phCanvas = document.getElementById('phCanvas');

if (arrCanvas && phCanvas) {
  const els = {
    ph: document.getElementById('ph'),
    temp: document.getElementById('temp'),
    cat: document.getElementById('cat'),
    phOut: document.getElementById('phOut'),
    tempOut: document.getElementById('tempOut'),
    catOut: document.getElementById('catOut'),
    procName: document.getElementById('procName'),
    modelNote: document.getElementById('modelNote'),
    phOptOut: document.getElementById('phOptOut'),
    phFormula: document.querySelector('.ph-card__note'),
    chartNote: document.getElementById('chartNote'),
    kOut: document.getElementById('kOut'),
    t12Out: document.getElementById('t12Out'),
    t12Unit: document.getElementById('t12Unit'),
    convOut: document.getElementById('convOut'),
    eaOut: document.getElementById('eaOut'),
    phfOut: document.getElementById('phfOut'),
    relOut: document.getElementById('relOut'),
    specimen: document.getElementById('specimen'),
    lampOut: document.getElementById('lampOut'),
    runStatus: document.getElementById('runStatus'),
    copyRun: document.getElementById('copyRun')
  };

  const state = {
    preset: 'acetal',
    model: PRESETS.acetal,
    pH: 4.5,
    T: 298,
    cat: 2.0,
    light: 'day',
    res: null
  };

  const FONT_MONO = '"DM Mono", ui-monospace, monospace';

  /* ---------------------------------------------------------- Arrhenius plot */
  const drawArrhenius = () => {
    const wrap = arrCanvas.parentElement;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.max(240, wrap.clientWidth);
    const H = Math.max(200, wrap.clientHeight);
    if (arrCanvas.width !== Math.round(W * dpr) || arrCanvas.height !== Math.round(H * dpr)) {
      arrCanvas.width = Math.round(W * dpr);
      arrCanvas.height = Math.round(H * dpr);
    }
    const ctx = arrCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const m = state.model;
    const fphNow = Math.exp(-Math.pow(state.pH - m.phOpt, 2) / (2 * m.phW * m.phW));
    const logF = Math.log10(Math.max(1e-300, fphNow));
    const logk = (T, cat) => {
      const ea = Math.max(38, m.ea0 - 4.2 * cat);
      const A = m.A0 * (1 + cat);
      return Math.log10(A) - (ea * 1000) / (R * T) / Math.LN10 + logF;
    };

    const pad = { l: W < 420 ? 38 : 48, r: 14, t: 16, b: 30 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;

    let lo = Infinity;
    let hi = -Infinity;
    for (let i = 0; i <= 44; i += 1) {
      const T = 250 + (110 * i) / 44;
      const a = logk(T, state.cat);
      const b = logk(T, 0);
      lo = Math.min(lo, a, b);
      hi = Math.max(hi, a, b);
    }
    if (!isFinite(lo) || !isFinite(hi)) { lo = -6; hi = 0; }
    const rawRange = hi - lo;
    const step = rawRange > 9 ? 2 : 1;
    lo = Math.floor(lo / step) * step - step * 0.15;
    hi = Math.ceil(hi / step) * step + step * 0.15;
    if (hi - lo < step * 2) hi = lo + step * 2;

    const X = (T) => pad.l + ((T - 250) / 110) * pw;
    const Y = (v) => pad.t + (1 - (v - lo) / (hi - lo)) * ph;

    /* grid — horizontal decades */
    ctx.font = '10px ' + FONT_MONO;
    ctx.textBaseline = 'middle';
    for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) {
      const y = Y(v);
      ctx.strokeStyle = 'rgba(236, 253, 245, .075)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.l, y + 0.5);
      ctx.lineTo(W - pad.r, y + 0.5);
      ctx.stroke();
      ctx.fillStyle = 'rgba(141, 185, 172, .8)';
      ctx.textAlign = 'right';
      const lab = v === 0 ? '0' : String(v).replace('-', '−');
      ctx.fillText(lab, pad.l - 8, y);
    }

    /* grid — vertical temperature ticks */
    const ticks = [250, 275, 300, 325, 350, 360];
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ticks.forEach((T) => {
      const x = X(T);
      ctx.strokeStyle = 'rgba(236, 253, 245, .06)';
      ctx.beginPath();
      ctx.moveTo(x + 0.5, pad.t);
      ctx.lineTo(x + 0.5, pad.t + ph);
      ctx.stroke();
      ctx.fillStyle = 'rgba(141, 185, 172, .8)';
      ctx.fillText(T === 360 ? '360 K' : String(T), x, pad.t + ph + 9);
    });

    /* axes */
    ctx.strokeStyle = 'rgba(236, 253, 245, .22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.l + 0.5, pad.t);
    ctx.lineTo(pad.l + 0.5, pad.t + ph + 0.5);
    ctx.lineTo(W - pad.r, pad.t + ph + 0.5);
    ctx.stroke();

    /* y-axis title */
    ctx.save();
    ctx.translate(11, pad.t + ph / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(141, 185, 172, .7)';
    ctx.font = '9px ' + FONT_MONO;
    ctx.fillText('log' + SUB[1] + SUB[0] + ' k  (s⁻¹)', 0, 0);
    ctx.restore();

    /* curve helper */
    const trace = (cat, fromT, toT) => {
      ctx.beginPath();
      for (let i = 0; i <= 64; i += 1) {
        const T = fromT + ((toT - fromT) * i) / 64;
        const x = X(T);
        const y = Y(logk(T, cat));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    };

    /* area under current-loading curve */
    const area = ctx.createLinearGradient(0, pad.t, 0, pad.t + ph);
    area.addColorStop(0, 'rgba(20, 184, 166, .34)');
    area.addColorStop(0.6, 'rgba(20, 184, 166, .1)');
    area.addColorStop(1, 'rgba(20, 184, 166, 0)');
    trace(state.cat, 250, 360);
    ctx.lineTo(X(360), pad.t + ph);
    ctx.lineTo(X(250), pad.t + ph);
    ctx.closePath();
    ctx.fillStyle = area;
    ctx.fill();

    /* no-catalyst curve */
    trace(0, 250, 360);
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1.7;
    ctx.strokeStyle = 'rgba(253, 164, 175, .78)';
    ctx.stroke();
    ctx.setLineDash([]);

    /* current-loading curve */
    const lineGrad = ctx.createLinearGradient(pad.l, 0, W - pad.r, 0);
    lineGrad.addColorStop(0, '#99F6E4');
    lineGrad.addColorStop(0.55, '#2DD4BF');
    lineGrad.addColorStop(1, '#5EEAD4');
    trace(state.cat, 250, 360);
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = lineGrad;
    ctx.shadowColor = 'rgba(20, 184, 166, .75)';
    ctx.shadowBlur = 14;
    ctx.stroke();
    ctx.shadowBlur = 0;

    /* current point */
    const cx = X(Math.min(360, Math.max(250, state.T)));
    const cy = Y(logk(state.T, state.cat));
    ctx.strokeStyle = 'rgba(94, 234, 212, .4)';
    ctx.setLineDash([3, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, pad.t + ph);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(20, 184, 166, .2)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = '#041E1A';
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#99F6E4';
    ctx.shadowColor = 'rgba(94, 234, 212, .9)';
    ctx.shadowBlur = 12;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(cx, cy, 2.4, 0, Math.PI * 2);
    ctx.fillStyle = '#ECFDF5';
    ctx.fill();

    /* point label */
    const kNow = compute(m, state.pH, state.T, state.cat).k;
    const label = fmtK(kNow) + ' s⁻¹';
    ctx.font = '10px ' + FONT_MONO;
    const tw = ctx.measureText(label).width;
    let bx = cx + 12;
    let align = 'left';
    if (bx + tw + 12 > W - pad.r) { bx = cx - 12; align = 'right'; }
    let by = cy - 14;
    if (by < pad.t + 12) by = cy + 18;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(4, 30, 26, .75)';
    if (align === 'left') ctx.fillRect(bx - 5, by - 8, tw + 10, 16);
    else ctx.fillRect(bx - tw - 5, by - 8, tw + 10, 16);
    ctx.fillStyle = '#C7EFE2';
    ctx.fillText(label, bx, by);
  };

  /* ---------------------------------------------------------------- pH bell */
  const drawPH = () => {
    const wrap = phCanvas.parentElement;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.max(160, wrap.clientWidth);
    const H = Math.max(80, wrap.clientHeight);
    if (phCanvas.width !== Math.round(W * dpr) || phCanvas.height !== Math.round(H * dpr)) {
      phCanvas.width = Math.round(W * dpr);
      phCanvas.height = Math.round(H * dpr);
    }
    const ctx = phCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const m = state.model;
    const pad = { l: 10, r: 10, t: 10, b: 20 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const X = (pH) => pad.l + (pH / 14) * pw;
    const Y = (f) => pad.t + (1 - f) * ph;
    const fph = (pH) => Math.exp(-Math.pow(pH - m.phOpt, 2) / (2 * m.phW * m.phW));

    /* baseline */
    ctx.strokeStyle = 'rgba(236, 253, 245, .16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t + ph + 0.5);
    ctx.lineTo(W - pad.r, pad.t + ph + 0.5);
    ctx.stroke();

    /* optimum guide */
    const ox = X(m.phOpt);
    ctx.strokeStyle = 'rgba(251, 113, 133, .55)';
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(ox, pad.t);
    ctx.lineTo(ox, pad.t + ph);
    ctx.stroke();
    ctx.setLineDash([]);

    /* filled bell */
    const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + ph);
    grad.addColorStop(0, 'rgba(20, 184, 166, .42)');
    grad.addColorStop(1, 'rgba(20, 184, 166, 0)');
    ctx.beginPath();
    for (let i = 0; i <= 84; i += 1) {
      const pH = (14 * i) / 84;
      const x = X(pH);
      const y = Y(fph(pH));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.lineTo(X(14), pad.t + ph);
    ctx.lineTo(X(0), pad.t + ph);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i <= 84; i += 1) {
      const pH = (14 * i) / 84;
      const x = X(pH);
      const y = Y(fph(pH));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#5EEAD4';
    ctx.shadowColor = 'rgba(20, 184, 166, .7)';
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.shadowBlur = 0;

    /* current pH marker */
    const px = X(state.pH);
    const py = Y(fph(state.pH));
    ctx.strokeStyle = 'rgba(236, 253, 245, .28)';
    ctx.beginPath();
    ctx.moveTo(px, pad.t);
    ctx.lineTo(px, pad.t + ph);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px, py, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = '#ECFDF5';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#FB7185';
    ctx.stroke();

    /* axis labels */
    ctx.font = '9px ' + FONT_MONO;
    ctx.fillStyle = 'rgba(141, 185, 172, .8)';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillText('0', pad.l, pad.t + ph + 6);
    ctx.textAlign = 'center';
    ctx.fillText('7', X(7), pad.t + ph + 6);
    ctx.textAlign = 'right';
    ctx.fillText('14', W - pad.r, pad.t + ph + 6);
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(236, 253, 245, .8)';
    ctx.fillText('pH ' + state.pH.toFixed(1), Math.min(W - pad.r - 20, Math.max(pad.l + 20, px)), pad.t + 1);
  };

  /* ----------------------------------------------------------------- render */
  const buildSheet = () => {
    const r = state.res;
    const half = fmtHalf(r.t12);
    return [
      'Dr. Clara Takahashi — Kinetics bench run sheet',
      'Procedure: ' + state.model.name,
      'pH ' + state.pH.toFixed(1) + ' · T ' + state.T + ' K (' + Math.round(state.T - 273.15) + ' °C) · catalyst ' + state.cat.toFixed(1) + ' mM',
      'k = ' + fmtK(r.k) + ' s⁻¹ · t½ = ' + half.v + ' ' + half.u + ' · conversion @ 3 min = ' + (r.conv * 100 >= 99.95 ? '> 99.9' : (r.conv * 100).toFixed(1)) + '%',
      'Ea(eff) = ' + r.ea.toFixed(1) + ' kJ/mol · pH factor = ' + r.fph.toFixed(2) + ' · rate vs no catalyst = ' + fmtRel(r.rel) + '×',
      'Lamp: ' + LIGHTS[state.light]
    ].join('\n');
  };

  const render = () => {
    const r = compute(state.model, state.pH, state.T, state.cat);
    state.res = r;
    const half = fmtHalf(r.t12);

    els.phOut.textContent = state.pH.toFixed(1);
    els.tempOut.textContent = state.T + ' K · ' + Math.round(state.T - 273.15) + ' °C';
    els.catOut.textContent = state.cat.toFixed(1) + ' mM';

    els.kOut.textContent = fmtK(r.k);
    els.t12Out.textContent = half.v;
    els.t12Unit.textContent = half.u;
    els.convOut.textContent = r.conv * 100 >= 99.95 ? '> 99.9' : (r.conv * 100 < 0.05 ? '< 0.1' : (r.conv * 100).toFixed(1));
    els.eaOut.textContent = r.ea.toFixed(1);
    els.phfOut.textContent = r.fph.toFixed(2);
    els.relOut.textContent = fmtRel(r.rel);

    els.chartNote.textContent = 'SOLID · ' + state.cat.toFixed(1) + ' mM CATALYST · DASHED · 0 mM · RING · ' + state.T + ' K';
    drawArrhenius();
    drawPH();
  };

  /* ---------------------------------------------------------- control events */
  const deactivatePresets = () => {
    document.querySelectorAll('.proc').forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-pressed', 'false');
    });
  };

  els.ph.addEventListener('input', () => {
    state.pH = Number(els.ph.value);
    deactivatePresets();
    render();
  });
  els.temp.addEventListener('input', () => {
    state.T = Number(els.temp.value);
    deactivatePresets();
    render();
  });
  els.cat.addEventListener('input', () => {
    state.cat = Number(els.cat.value);
    deactivatePresets();
    render();
  });

  const applyPreset = (key) => {
    const p = PRESETS[key];
    if (!p) return;
    state.preset = key;
    state.model = p;
    state.pH = p.pH;
    state.T = p.T;
    state.cat = p.cat;
    els.ph.value = String(p.pH);
    els.temp.value = String(p.T);
    els.cat.value = String(p.cat);
    els.procName.textContent = p.name;
    els.modelNote.textContent = p.note;
    els.phOptOut.textContent = 'optimum ' + p.phOpt.toFixed(1);
    if (els.phFormula) els.phFormula.textContent = 'f(pH) = exp[ −(pH − ' + p.phOpt.toFixed(1) + ')² / (2 × ' + p.phW.toFixed(1) + '²) ]';
    document.querySelectorAll('.proc').forEach((b) => {
      const on = b.dataset.preset === key;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    render();
  };

  document.querySelectorAll('.proc').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyPreset(btn.dataset.preset);
      if (window.TakahashiChem) window.TakahashiChem.sound.ring(1174.7, 0.35);
    });
  });

  /* -------------------------------------------------------------- lamp presets */
  const applyLight = (key) => {
    if (!LIGHTS[key]) return;
    state.light = key;
    els.specimen.dataset.light = key;
    els.lampOut.textContent = LIGHTS[key];
    document.querySelectorAll('.light-btn').forEach((b) => {
      const on = b.dataset.light === key;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  };
  document.querySelectorAll('.light-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLight(btn.dataset.light);
      if (window.TakahashiChem) window.TakahashiChem.sound.ring(1318.5, 0.35);
    });
  });

  /* --------------------------------------------------------------- copy run sheet */
  const copyText = async (text) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) { /* fall through to legacy path */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  };

  if (els.copyRun) {
    let labelTimer = 0;
    els.copyRun.addEventListener('click', async () => {
      const text = buildSheet();
      const ok = await copyText(text);
      if (els.runStatus) {
        els.runStatus.textContent = ok ? 'Run sheet copied to clipboard' : 'Copy blocked — run sheet printed in the console';
        els.runStatus.classList.toggle('is-ok', ok);
      }
      if (!ok) console.info(text);
      const span = els.copyRun.lastChild;
      window.clearTimeout(labelTimer);
      els.copyRun.classList.add('is-copied');
      labelTimer = window.setTimeout(() => els.copyRun.classList.remove('is-copied'), 1800);
    });
  }

  /* ---------------------------------------------------------------- resize/draw */
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => { drawArrhenius(); drawPH(); });
    ro.observe(arrCanvas.parentElement);
    ro.observe(phCanvas.parentElement);
  }
  window.addEventListener('resize', () => { drawArrhenius(); drawPH(); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { drawArrhenius(); drawPH(); }).catch(() => {});
  }

  applyLight('day');
  applyPreset('acetal');

  window.KineticsBench = {
    state,
    compute,
    applyPreset,
    applyLight,
    buildSheet,
    render
  };
}
