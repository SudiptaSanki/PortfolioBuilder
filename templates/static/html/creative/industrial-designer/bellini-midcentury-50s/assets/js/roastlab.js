/* ============================================================
   roastlab.js — the nine-bar instrument: preset recipes, brew
   maths, roast curve, gauge needle, recipe to clipboard.
   ============================================================ */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const num = (v, d = 1) => v.toFixed(d).replace('.', ',');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const PRESETS = {
    milano: { name: 'Milano 1958', p: 9, d: 18, t: 93, s: 27, roast: { charge: 200, turn: 96, fc: 0.74, drop: 212, total: 11 } },
    turbo: { name: 'Leva turbo', p: 7.2, d: 17, t: 94, s: 22, roast: { charge: 205, turn: 94, fc: 0.72, drop: 214, total: 12 } },
    nordico: { name: 'Chiaro nordico', p: 10.4, d: 20, t: 96, s: 31, roast: { charge: 198, turn: 92, fc: 0.78, drop: 204, total: 9 } },
    scuro: { name: 'Roma scuro', p: 8.4, d: 16, t: 90, s: 34, roast: { charge: 208, turn: 98, fc: 0.68, drop: 222, total: 13.5 } },
    decaf: { name: 'Decaffeinato lento', p: 6, d: 15, t: 88, s: 38, roast: { charge: 190, turn: 90, fc: 0.73, drop: 210, total: 14 } }
  };

  const sliders = {
    p: $('s-pressure'), d: $('s-dose'), t: $('s-temp'), s: $('s-time')
  };
  let active = 'milano';
  let roast = { ...PRESETS.milano.roast };

  /* ---------- maths ---------- */
  const calc = () => {
    const p = Number(sliders.p.value);
    const dose = Number(sliders.d.value);
    const temp = Number(sliders.t.value);
    const time = Number(sliders.s.value);
    const flow = 1.33 * Math.sqrt(p / 9) * Math.sqrt(dose / 18);
    const shot = flow * time;
    const ratio = shot / dose;
    const tds = clamp(9.2 + (p - 9) * 0.20 + (temp - 93) * 0.30 - (ratio - 2.0) * 1.2, 6.2, 12.6);
    const ey = tds * ratio;
    const body = clamp(30 + (ratio - 1.8) * 32 + (p - 9) * 2.4 + (temp - 93) * 1.6, 10, 96);
    const acid = clamp(78 - (temp - 93) * 8.4 - (ratio - 2) * 16 + (9 - p) * 3.6, 8, 96);
    const sweet = clamp(86 - Math.abs(ratio - 2.05) * 44 - Math.abs(temp - 93) * 5.6, 10, 96);
    const finish = clamp(28 + (time - 27) * 3.1 + (ratio - 2) * 20 + (p - 9) * 1.4, 10, 96);
    return { p, dose, temp, time, flow, shot, ratio, tds, ey, body, acid, sweet, finish };
  };

  const render = () => {
    const m = calc();
    Object.entries(sliders).forEach(([, el]) => {
      const pct = ((el.value - el.min) / (el.max - el.min)) * 100;
      el.style.setProperty('--fill', `${pct}%`);
    });
    $('v-pressure').textContent = num(m.p, 1);
    $('v-dose').textContent = num(m.dose, 1);
    $('v-temp').textContent = num(m.temp, 1);
    $('v-time').textContent = String(m.time);

    $('gauge-v').textContent = `${num(m.p, 1)} bar`;
    $('gauge-shot').textContent = `${num(m.shot, 1)} g`;
    $('needle').style.transform = `rotate(${-90 + (m.p / 12) * 180}deg)`;

    $('r-shot').innerHTML = `${num(m.shot, 1)}<small>g</small>`;
    $('r-ratio').textContent = `1:${num(m.ratio, 1)}`;
    $('r-flow').innerHTML = `${num(m.flow, 2)}<small>g/s</small>`;
    $('r-tds').innerHTML = `${num(m.tds, 1)}<small>%</small>`;
    $('r-ey').innerHTML = `${num(m.ey, 1)}<small>%</small>`;
    $('r-temp').innerHTML = `${num(m.temp, 0)}<small>°C</small>`;

    const bars = { body: m.body, acid: m.acid, sweet: m.sweet, finish: m.finish };
    Object.entries(bars).forEach(([k, v]) => {
      const el = $('b-' + k);
      if (el) el.style.setProperty('--v', `${v}%`);
      const n = $('n-' + k);
      if (n) n.textContent = String(Math.round(v));
    });

    const verdict = $('verdict');
    const text = $('verdict-text');
    let state = 'ok';
    let label = 'Estrazione regolare';
    if (m.ey < 18) { state = 'under'; label = 'Sotto-estratta · macina più fine'; }
    else if (m.ey > 22) { state = 'over'; label = 'Sovra-estratta · macina più grossa'; }
    verdict.dataset.state = state;
    text.innerHTML = `<b>${label}</b> · resa ${num(m.ey, 1)} %`;

    drawCurve(m);
    return m;
  };

  /* ---------- roast curve ---------- */
  const X0 = 44, X1 = 700, Y0 = 20, Y1 = 250, MAXMIN = 18;
  const xOf = (min) => X0 + (min / MAXMIN) * (X1 - X0);
  const yOf = (t) => Y1 - ((t - 50) / 200) * (Y1 - Y0);
  const clock = (min) => {
    const whole = Math.floor(min);
    const sec = Math.round((min - whole) * 60);
    return `${whole}:${String(sec === 60 ? 0 : sec).padStart(2, '0')}`;
  };

  const drawCurve = (m) => {
    const { charge, turn, drop, total, fc } = roast;
    const tempAt = (t) => {
      if (t <= 1.2) return turn + (charge - turn) * Math.exp(-t / 0.45);
      const p = (t - 1.2) / Math.max(0.1, total - 1.2);
      return turn + (drop - turn) * Math.pow(clamp(p, 0, 1), 0.78);
    };
    const pts = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * total;
      pts.push([xOf(t), yOf(tempAt(t))]);
    }
    // bends read cleaner as a smoothed path
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [x, y] = pts[i];
      const [nx, ny] = pts[i + 1];
      d += ` Q${x.toFixed(1)} ${y.toFixed(1)} ${((x + nx) / 2).toFixed(1)} ${((y + ny) / 2).toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    d += ` L${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
    $('curve').setAttribute('d', d);
    $('curve-area').setAttribute('d', `${d} L${last[0].toFixed(1)} ${Y1} L${X0} ${Y1} Z`);

    const fcMin = total * fc;
    const fx = xOf(fcMin);
    const fy = yOf(tempAt(fcMin));
    $('fc-line').setAttribute('x1', fx.toFixed(1));
    $('fc-line').setAttribute('x2', fx.toFixed(1));
    $('fc-dot').setAttribute('cx', fx.toFixed(1));
    $('fc-dot').setAttribute('cy', fy.toFixed(1));
    $('fc-text').setAttribute('x', (fx + 8).toFixed(1));
    $('fc-text').textContent = 'primo crack';
    $('cur-dot').setAttribute('cx', last[0].toFixed(1));
    $('cur-dot').setAttribute('cy', last[1].toFixed(1));

    $('drop-temp').textContent = String(drop);
    $('curve-sub').textContent = `Carica ${charge} °C · primo crack ${clock(fcMin)} · scarico ${drop} °C in ${total.toFixed(total % 1 ? 1 : 0).replace('.', ',')}:00`;
    $('curve-title').textContent = `Curva di tostatura · ${PRESETS[active].name}`;
  };

  /* ---------- presets ---------- */
  const apply = (key) => {
    const preset = PRESETS[key];
    if (!preset) return;
    active = key;
    roast = { ...preset.roast };
    sliders.p.value = preset.p;
    sliders.d.value = preset.d;
    sliders.t.value = preset.t;
    sliders.s.value = preset.s;
    document.querySelectorAll('[data-preset]').forEach((el) => {
      el.setAttribute('aria-pressed', el.dataset.preset === key ? 'true' : 'false');
    });
    render();
  };

  document.querySelectorAll('[data-preset]').forEach((el) => {
    el.addEventListener('click', () => apply(el.dataset.preset));
  });
  Object.values(sliders).forEach((el) => el.addEventListener('input', render));
  $('reset-recipe').addEventListener('click', () => apply('milano'));

  /* ---------- copy ---------- */
  const recipeText = (m) => {
    const lines = [
      'BELLINI & CO. — RICETTA «' + PRESETS[active].name.toUpperCase() + '»',
      'Pressione ' + num(m.p, 1) + ' bar · Dose ' + num(m.dose, 1) + ' g · Temperatura ' + num(m.temp, 1) + ' °C · Tempo ' + m.time + ' s',
      'Tazza ' + num(m.shot, 1) + ' g · Rapporto 1:' + num(m.ratio, 1) + ' · Flusso ' + num(m.flow, 2) + ' g/s',
      'TDS ' + num(m.tds, 1) + ' % · Resa ' + num(m.ey, 1) + ' %',
      'Profilo: corpo ' + Math.round(m.body) + ' · acidità ' + Math.round(m.acid) + ' · dolcezza ' + Math.round(m.sweet) + ' · finale ' + Math.round(m.finish),
      'Tostatura: carica ' + roast.charge + ' °C · primo crack ' + clock(roast.total * roast.fc) + ' · scarico ' + roast.drop + ' °C in ' + num(roast.total, 0) + ' min'
    ];
    return lines.join('\n');
  };

  $('copy-recipe').addEventListener('click', async () => {
    const m = calc();
    const text = recipeText(m);
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (err) {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(area);
    }
    if (window.Bellini && window.Bellini.toast) {
      window.Bellini.toast(ok ? 'Ricetta copiata' : 'Copia non riuscita');
    }
  });

  apply('milano');
})();
