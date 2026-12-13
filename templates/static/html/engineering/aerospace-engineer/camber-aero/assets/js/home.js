/* Camber Aero — works page: the scroll-explode, the vario scope, the tone. */
import { $, $$, clamp, audio, gauge, toast, renderCutouts } from './site.js';

/* ---------------------------- scroll explode ---------------------------- */
(() => {
  const section = $('[data-explode]');
  if (!section) return;
  const stage = $('.explode-stage', section);
  const layers = $$('[data-layer]', section).map((el) => ({
    el,
    dx: parseFloat(el.dataset.dx || '0'),
    dy: parseFloat(el.dataset.dy || '0'),
    rot: parseFloat(el.dataset.rot || '0'),
    delay: parseFloat(el.dataset.delay || '0'),
    p: 0,
  }));
  const legend = $$('[data-legend] li');
  const countEl = $('[data-ex-count]');
  const barEl = $('[data-ex-bar]');
  const hint = $('.scroll-hint');
  const order = ['skin', 'spar', 'flap', 'pitot', 'canopy'];
  const tags = {
    skin: [668, 148, -104, -30],
    spar: [612, 516, 30, 0],
    flap: [742, 620, 76, -26],
    pitot: [478, 442, -64, -22],
    canopy: [452, 286, -20, -56],
  };
  const leaderG = $('[data-layer="leaders"]', section);
  const ease = (t) => 1 - Math.pow(1 - t, 3);

  function frame() {
    const rect = section.getBoundingClientRect();
    const travel = section.offsetHeight - stage.offsetHeight;
    const p = clamp(-rect.top / Math.max(1, travel), 0, 1);
    const pe = ease(p);

    layers.forEach((l) => {
      const name = l.el.dataset.layer;
      let lp = clamp((pe - l.delay) / (1 - l.delay), 0, 1);
      if (name === 'dims') lp = clamp((p - 0.2) / 0.25, 0, 1);
      if (lp !== l.p) {
        l.p = lp;
        if (name === 'dims') {
          l.el.setAttribute('opacity', (lp * 0.9).toFixed(3));
        } else if (name === 'spartag') {
          l.el.setAttribute('transform', `translate(${(46 * lp).toFixed(2)} 0)`);
        } else if (lp > 0) {
          l.el.setAttribute('transform', `translate(${(l.dx * lp).toFixed(2)} ${(l.dy * lp).toFixed(2)}) rotate(${(l.rot * lp).toFixed(2)} 620 390)`);
        } else {
          l.el.removeAttribute('transform');
        }
      }
    });

    if (leaderG) {
      leaderG.setAttribute('opacity', clamp((p - 0.24) / 0.22, 0, 1).toFixed(2));
      Object.entries(tags).forEach(([name, [ax, ay, dx, dy]]) => {
        const l = layers.find((x) => x.el.dataset.layer === name);
        const lp = l ? l.p : 0;
        const cx = ax + dx * lp, cy = ay + dy * lp;
        const path = leaderG.querySelector(`[data-leader="${name}"]`);
        if (path) path.setAttribute('d', `M${ax} ${ay}L${cx.toFixed(1)} ${cy.toFixed(1)}`);
      });
    }

    order.forEach((name, i) => {
      const l = layers.find((x) => x.el.dataset.layer === name);
      const on = l ? l.p > 0.06 : false;
      if (legend[i]) legend[i].classList.toggle('on', on);
    });
    const lit = order.filter((name) => {
      const l = layers.find((x) => x.el.dataset.layer === name);
      return l && l.p > 0.06;
    }).length;
    if (countEl) {
      const pad = String(lit).padStart(2, '0');
      countEl.textContent = lit === 0 ? 'Assembled' : window.innerWidth < 720 ? `${pad}/05` : `${pad} / 05 separated`;
    }
    if (barEl) barEl.style.transform = `scaleX(${p.toFixed(3)})`;
    if (hint) hint.style.opacity = p > 0.08 ? '0' : '1';

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ------------------------------- vario scope ------------------------------- */
(() => {
  const wrap = $('[data-scope]');
  if (!wrap) return;
  const canvas = $('canvas', wrap);
  const ctx = canvas.getContext('2d');
  const climbEl = $('[data-scope-climb]');
  const toneEl = $('[data-scope-tone]');
  const altEl = $('[data-scope-alt]');
  const N = 190;
  const hist = new Array(N).fill(0);
  let live = 0;
  let alt = 0;
  let dpr = 1;

  function size() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    canvas.width = Math.max(120, Math.round(r.width * dpr));
    canvas.height = Math.max(80, Math.round(r.height * dpr));
    draw();
  }
  new ResizeObserver(size).observe(canvas);

  function draw() {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    // grid
    ctx.strokeStyle = 'rgba(242,246,250,.08)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 6; i++) {
      const y = (h / 6) * i;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    for (let i = 1; i < 12; i++) {
      const x = (w / 12) * i;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    // zero line
    const mid = h * 0.62;
    ctx.strokeStyle = 'rgba(6,182,212,.32)';
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(w, mid); ctx.stroke();
    ctx.setLineDash([]);
    // trace
    const step = w / (N - 1);
    ctx.beginPath();
    hist.forEach((v, i) => {
      const y = clamp(mid - v * (h * 0.115), 2, h - 2);
      i ? ctx.lineTo(i * step, y) : ctx.moveTo(0, y);
    });
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(34,211,238,.55)');
    grad.addColorStop(1, 'rgba(34,211,238,0)');
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
    ctx.fillStyle = grad; ctx.globalAlpha = 0.35; ctx.fill(); ctx.globalAlpha = 1;
    ctx.beginPath();
    hist.forEach((v, i) => {
      const y = clamp(mid - v * (h * 0.115), 2, h - 2);
      i ? ctx.lineTo(i * step, y) : ctx.moveTo(0, y);
    });
    ctx.strokeStyle = '#22D3EE'; ctx.lineWidth = 1.6 * dpr; ctx.stroke();
    // head
    const lastY = clamp(mid - hist[N - 1] * (h * 0.115), 2, h - 2);
    ctx.beginPath(); ctx.arc(w - 2, lastY, 3 * dpr, 0, Math.PI * 2);
    ctx.fillStyle = '#F2F6FA'; ctx.fill();
    ctx.beginPath(); ctx.arc(w - 2, lastY, 6 * dpr, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(242,246,250,.15)'; ctx.fill();
  }

  let acc = 0;
  function push(v, dt) {
    acc += dt;
    if (acc < 0.055) return;
    acc = 0;
    hist.push(clamp(v, -3, 6));
    hist.shift();
    draw();
  }

  document.addEventListener('visibilitychange', () => {});

  window.__camberClimb = (v, a) => {
    const dt = 0.06;
    live = live * 0.7 + v * 0.3;
    alt = a;
    audio.setClimb(live);
    if (climbEl) climbEl.textContent = `${live >= 0 ? '+' : '−'}${Math.abs(live).toFixed(1)} m/s`;
    if (toneEl) toneEl.textContent = `${Math.round(360 + Math.max(0, live) * 128)} Hz`;
    if (altEl) altEl.textContent = `${alt.toLocaleString('en-US')} m`;
    push(live, dt);
  };
  gauge.on((v, a) => window.__camberClimb(v, a));
  size();
})();

/* -------------------------------- actions -------------------------------- */
$$('[data-toast-copy]').forEach((b) =>
  b.addEventListener('click', async () => {
    const text =
      'Camber Aero CA-18 Hochwald — span 18.0 m, area 11.9 m², empty 268 kg, glide 51:1 at 110 km/h, min sink 0.52 m/s, ballast 180 kg.';
    try {
      await navigator.clipboard.writeText(text);
      toast('<b>Spec sheet copied.</b> Paste it into the enquiry mail.', 'Close');
    } catch {
      toast('<b>Copy blocked by the browser.</b> 18.0 m · 11.9 m² · 268 kg · 51:1', 'Close');
    }
  })
);

renderCutouts();
