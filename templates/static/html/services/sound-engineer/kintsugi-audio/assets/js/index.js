/* Kintsugi Audio — index page: cutout hover preview, scroll-explode, pour-scroll gauge. */
(function () {
  'use strict';
  const { $, $$, clamp, reduced, fine, toast, copy } = window.KAUI;
  const models = window.KA.MODELS;
  const byId = (id) => models.find((m) => m.id === id);
  const pv = $('#pv');
  const pvFig = $('#pv-fig');
  const pvModel = $('#pv-model');
  const pvName = $('#pv-name');
  const pvSpec = $('#pv-spec');
  const cache = {};

  function figFor(m) {
    if (!cache[m.id]) cache[m.id] = window.AmpArt.amp(m, { aria: m.code + ' ' + m.name + ' cutout' });
    return cache[m.id];
  }
  function showModel(id) {
    const m = byId(id);
    if (!m || !pv) return;
    pvFig.innerHTML = figFor(m);
    pvModel.textContent = m.code;
    pvName.textContent = m.name;
    pvSpec.textContent = m.outputLabel + ' · ' + m.specs[0][1].replace('Valves', '').trim();
    pv.dataset.model = m.id;
  }
  showModel(models.find((m) => m.id === 'k505') ? 'k505' : models[0].id);

  const desktop = () => window.matchMedia('(min-width: 900px)').matches;
  let pvX = 0, pvY = 0, rafPv = 0;

  function place(x, y) {
    pvX = clamp(x + 30, 16, window.innerWidth - 360);
    pvY = clamp(y + 18, 84, window.innerHeight - 300);
    pv.style.left = pvX + 'px';
    pv.style.top = pvY + 'px';
  }
  const rows = $$('.index__row');
  rows.forEach((row) => {
    row.addEventListener('pointerenter', (e) => {
      if (!desktop()) return;
      rows.forEach((r) => r.classList.remove('is-active'));
      row.classList.add('is-active');
      showModel(row.dataset.model);
      place(e.clientX, e.clientY + 20);
      pv.classList.add('is-visible');
    });
    row.addEventListener('pointermove', (e) => {
      if (!desktop() || !pv.classList.contains('is-visible')) return;
      cancelAnimationFrame(rafPv);
      rafPv = requestAnimationFrame(() => place(e.clientX, e.clientY + 20));
    });
    row.addEventListener('pointerleave', () => {
      if (!desktop()) return;
      row.classList.remove('is-active');
      pv.classList.remove('is-visible');
    });
    row.addEventListener('focus', () => {
      if (!desktop()) return;
      showModel(row.dataset.model);
      const r = row.getBoundingClientRect();
      place(window.innerWidth - 210, r.top + r.height / 2 - 120);
      pv.classList.add('is-visible');
      rows.forEach((x) => x.classList.toggle('is-active', x === row));
    });
    row.addEventListener('blur', () => { if (desktop()) pv.classList.remove('is-visible'); });
  });
  window.addEventListener('scroll', () => {
    if (pv.classList.contains('is-visible')) {
      const a = document.activeElement;
      if (!a || !a.classList.contains('index__row')) pv.classList.remove('is-visible');
    }
  }, { passive: true });

  /* ---------- scroll explode ---------- */
  const runway = $('#runway');
  const stage = $('#stage');
  const groups = $$('[data-explode]', stage);
  const labels = $$('.ex-label', stage);
  const legend = $$('.explode__parts li');
  const exFill = $('#exfill');
  const exPct = $('#expct');
  const phaseOut = $('#phase');
  let target = 0, current = 0, ticking = false;

  function readExplode() {
    if (!runway) return;
    const r = runway.getBoundingClientRect();
    const span = r.height - window.innerHeight;
    target = clamp(span > 0 ? -r.top / span : 0, 0, 1);
    if (!ticking) { ticking = true; requestAnimationFrame(loop); }
  }
  function ease(p) { return p * p * (3 - 2 * p); }

  function paint(p) {
    const e = ease(p);
    groups.forEach((g) => {
      const [dx, dy, rot] = g.dataset.explode.split(',').map(Number);
      const [ox, oy] = (g.dataset.origin || '0,0').split(',').map(Number);
      g.setAttribute('transform', `translate(${(dx * e).toFixed(2)} ${(dy * e).toFixed(2)})` +
        (rot ? ` rotate(${(rot * e).toFixed(2)} ${ox} ${oy})` : ''));
    });
    labels.forEach((l) => l.classList.toggle('is-on', p >= Number(l.dataset.at || 0)));
    legend.forEach((l) => l.classList.toggle('is-on', p >= Number(l.dataset.at || 0)));
    if (exFill) exFill.style.width = (p * 100).toFixed(1) + '%';
    if (exPct) exPct.textContent = Math.round(p * 100) + '%';
    if (phaseOut) {
      phaseOut.textContent = p < 0.04 ? '01 / ASSEMBLED'
        : p < 0.45 ? '02 / LIFTING'
        : p < 0.9 ? '03 / SEPARATED' : '04 / FULL EXPLODE';
    }
  }
  function loop() {
    const diff = target - current;
    if (Math.abs(diff) < 0.0015) { current = target; paint(current); ticking = false; return; }
    current += diff * (reduced() ? 1 : 0.16);
    paint(current);
    requestAnimationFrame(loop);
  }

  /* ---------- pour-scroll gauge ---------- */
  const gauge = $('#gauge');
  const arc = $('#gauge-arc');
  const needleBias = $('#needle-bias');
  const needleGain = $('#needle-gain');
  const roBias = $('#ro-bias');
  const roGain = $('#ro-gain');
  const roThd = $('#ro-thd');
  const gFill = $('#gauge-fill');
  const gPct = $('#gauge-pct');
  const gHint = $('#gauge-hint');
  const gState = $('#gauge-state');

  (function ticks() {
    const g = $('#gauge-ticks');
    const gl = $('#gauge-labels');
    if (!g || !gl) return;
    let marks = '';
    for (let i = 0; i <= 24; i++) {
      const a = Math.PI + (Math.PI * i) / 24;
      const major = i % 3 === 0;
      const r1 = major ? 130 : 137;
      const x1 = 210 + r1 * Math.cos(a), y1 = 210 + r1 * Math.sin(a);
      const x2 = 210 + 148 * Math.cos(a), y2 = 210 + 148 * Math.sin(a);
      marks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${major ? '#8B829E' : '#4A3F60'}" stroke-width="${major ? 1.4 : 0.8}"/>`;
    }
    g.innerHTML = marks;
    const values = ['30', '45', '60', '75', '90'];
    gl.innerHTML = values.map((v, i) => {
      const a = Math.PI + (Math.PI * i) / 4;
      return `<text x="${(210 + 112 * Math.cos(a)).toFixed(1)}" y="${(210 + 112 * Math.sin(a) + 3).toFixed(1)}">${v}</text>`;
    }).join('');
  })();

  let gTarget = 0, gCurrent = 0, gTick = false;
  function readGauge() {
    if (!gauge) return;
    const r = gauge.getBoundingClientRect();
    const start = window.innerHeight * 0.95;
    gTarget = clamp((start - r.top) / (window.innerHeight * 0.95 + r.height * 0.35), 0, 1);
    if (!gTick) { gTick = true; requestAnimationFrame(gLoop); }
  }
  function gLoop() {
    const diff = gTarget - gCurrent;
    if (Math.abs(diff) < 0.0015) { gCurrent = gTarget; gPaint(gCurrent); gTick = false; return; }
    gCurrent += diff * (reduced() ? 1 : 0.18);
    gPaint(gCurrent);
    requestAnimationFrame(gLoop);
  }
  function gPaint(p) {
    const bias = 30 + 60 * p;
    const gp = p * 0.88;
    const gain = -6 + 18 * gp;
    const thd = 0.03 + 0.42 * p * p;
    if (roBias) roBias.textContent = bias.toFixed(1);
    if (roGain) roGain.textContent = (gain >= 0 ? '+' : '−') + Math.abs(gain).toFixed(1);
    if (roThd) roThd.textContent = thd.toFixed(2);
    if (needleBias) needleBias.setAttribute('transform', `rotate(${(180 * p).toFixed(2)} 210 210)`);
    if (needleGain) needleGain.setAttribute('transform', `rotate(${(180 * gp).toFixed(2)} 210 210)`);
    if (arc) arc.setAttribute('stroke-dashoffset', (471.24 * (1 - p)).toFixed(1));
    if (gFill) gFill.style.width = (p * 100).toFixed(1) + '%';
    if (gPct) gPct.textContent = Math.round(p * 100) + '%';
    if (gHint) gHint.textContent = p > 0.985 ? 'Bias set' : 'Scroll to pour';
    if (gState) gState.textContent = p < 0.03 ? 'COLD' : p < 0.88 ? 'BIASING' : 'SET';
  }

  /* ---------- scroll loop ---------- */
  let frame = false;
  function onScroll() {
    if (frame) return;
    frame = true;
    requestAnimationFrame(() => {
      readExplode();
      readGauge();
      frame = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  readExplode(); readGauge(); paint(0); gPaint(0);

  /* ---------- spec copy + shortlist ---------- */
  const copyBtn = $('#copy-spec');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const m = byId('k505');
      const text = [
        'KINTSUGI AUDIO — K-505 Kintsugi, reference integrated',
        m.topology, 'Output: ' + m.outputLabel, '',
        ...m.specs.map(([k, v]) => k + ': ' + v), '',
        'Kyoto bench, hand-wired. ' + m.desc
      ].join('\n');
      const ok = await copy(text);
      toast(ok ? 'K-505 sheet copied' : 'Sheet ready', ok
        ? 'Six spec lines and the build note are on your clipboard.'
        : 'Clipboard is blocked in this browser; the sheet is on the amplifiers page.');
    });
  }
  const shortlistBtn = $('#shortlist');
  if (shortlistBtn) {
    shortlistBtn.addEventListener('click', () => {
      let list = [];
      try { list = JSON.parse(localStorage.getItem('ka:shortlist') || '[]'); } catch (e) { list = []; }
      if (!Array.isArray(list)) list = [];
      const had = list.includes('k505');
      if (!had) list.push('k505');
      try { localStorage.setItem('ka:shortlist', JSON.stringify(list)); } catch (e) {}
      shortlistBtn.textContent = had ? 'On the shortlist ✓' : 'Added to shortlist ✓';
      toast(had ? 'Already on the shortlist' : 'Added to the audition shortlist',
        had ? 'K-505 is already waiting for you in audition.' : 'K-505 will be preselected when you book a listening.');
    });
  }
})();
