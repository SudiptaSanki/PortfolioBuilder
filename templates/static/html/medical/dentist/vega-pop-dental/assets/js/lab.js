/* ==========================================================================
   lab.js — the Smile Lab
   an eight-stage alignment timeline (range + ticks + play) driving a 3D arch,
   and a four-light duotone press that re-inks the page
   ========================================================================== */
(() => {
  'use strict';
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------- stages */
  const STAGES = [
    { n: '00', month: 'Month 0 · scan day', title: 'The scan',
      copy: 'Both arches captured in 3D. The plan is drawn tooth by tooth before a single tray is printed.',
      set: '—', visit: 'Scan · 40 min' },
    { n: '01', month: 'Month 1 · aligners 1–4', title: 'Room opens',
      copy: 'Premolars rotate first, so it looks worse before it looks better. Most of the pressure you feel lives in these trays.',
      set: '1–4', visit: 'Fitting · 30 min' },
    { n: '02', month: 'Month 2 · aligners 5–9', title: 'Crowding breaks',
      copy: 'The overlapping front tooth finds its gap. Speech settles and the trays stop feeling like a mouthguard.',
      set: '5–9', visit: 'Check · 20 min' },
    { n: '03', month: 'Month 3 · aligners 10–14', title: 'Midline corrects',
      copy: 'The upper midline slides across to meet the lower. This is the move that changes the whole face, quietly.',
      set: '10–14', visit: 'Check · 20 min' },
    { n: '04', month: 'Month 4 · aligners 15–19', title: 'The arch takes shape',
      copy: 'Width is set. The smile you will keep is visible now, even with the trays out.',
      set: '15–19', visit: 'Check · 20 min' },
    { n: '05', month: 'Month 5 · aligners 20–24', title: 'The bite settles',
      copy: 'Posterior contacts close, first on one side then the other. Chewing starts to feel even again.',
      set: '20–24', visit: 'Check · 20 min' },
    { n: '06', month: 'Month 6 · aligners 25–29', title: 'Refinement check',
      copy: 'Nine cases in ten find a tooth that did not track. A short refinement — usually three sets — closes it.',
      set: '25–29', visit: 'Rescan · 30 min' },
    { n: '07', month: 'Month 7 · refinement', title: 'The last three',
      copy: 'Small rotations finished. Nothing new is started here; this is the tidy-up, and it is inside the fee.',
      set: '30–32', visit: 'Check · 20 min' },
    { n: '08', month: 'Month 8 · retention', title: 'Retainer fitted',
      copy: 'A fixed lingual wire behind the lower teeth and a clear night guard on top. This is the part that decides whether any of it holds.',
      set: 'Retainer', visit: 'Fit · 30 min' }
  ];

  const lab = $('[data-lab]');
  if (!lab) return;

  const range = $('[data-range]', lab);
  const playBtn = $('[data-play]', lab);
  const ticks = $$('[data-jump]', lab);
  const stageN = $('[data-stage-n]', lab);
  const stageMonth = $('[data-stage-month]', lab);
  const stageTitle = $('[data-stage-title]', lab);
  const stageCopy = $('[data-stage-copy]', lab);
  const stageSet = $('[data-stage-set]', lab);
  const stageVisit = $('[data-stage-visit]', lab);
  const stageBadge = $('[data-stage-badge]', lab);
  const archPlane = $('[data-arch-plane]', lab);
  const teeth = Array.from(archPlane ? archPlane.querySelectorAll('.tooth') : []);

  /* arch geometry: an ellipse seen from the front, tilted in 3D */
  const N = teeth.length || 10;
  const RAD_X = 142;
  const RAD_Y = 68;
  const DEFECT = [
    [4, 3, -11], [-3, 1, 9], [6, -3, 15], [-2, 4, -13], [3, 0, 7],
    [-4, 2, -8], [3, 4, 13], [-6, -3, -15], [4, 1, -9], [-3, 3, 11]
  ];
  const base = teeth.map((_, i) => {
    const t = i / (N - 1);
    const theta = Math.PI * (1 - t);
    return {
      x: Math.cos(theta) * RAD_X,
      y: Math.sin(theta) * RAD_Y * 0.62,
      z: Math.sin(theta) * 16,
      r: (theta - Math.PI / 2) * (180 / Math.PI) * 0.42
    };
  });

  let current = -1;
  const paintTeeth = (stage) => {
    const k = stage / (STAGES.length - 1);
    teeth.forEach((tooth, i) => {
      const b = base[i];
      const d = DEFECT[i % DEFECT.length];
      const off = 1 - k;
      tooth.style.setProperty('--x', (b.x + d[0] * off).toFixed(1));
      tooth.style.setProperty('--y', (b.y + d[1] * off).toFixed(1));
      tooth.style.setProperty('--z', (b.z + (d[1] > 0 ? 4 : 0) * off).toFixed(1));
      tooth.style.setProperty('--r', (b.r + d[2] * off).toFixed(1));
      tooth.classList.toggle('is-defect', off > 0.45 && Math.abs(d[2]) > 9);
    });
  };

  const render = (index, { announce = true } = {}) => {
    const i = Math.max(0, Math.min(STAGES.length - 1, index));
    if (i === current) return;
    current = i;
    const s = STAGES[i];
    stageN.textContent = s.n;
    stageMonth.textContent = s.month;
    stageTitle.textContent = s.title;
    stageCopy.textContent = s.copy;
    stageSet.textContent = s.set;
    stageVisit.textContent = s.visit;
    stageBadge.textContent = `Stage ${i} / ${STAGES.length - 1}`;
    if (range) {
      range.value = String(i);
      range.style.setProperty('--fill', `${(i / (STAGES.length - 1)) * 100}%`);
      if (announce) range.setAttribute('aria-valuetext', `Stage ${i} of ${STAGES.length - 1}: ${s.title.toLowerCase()}`);
    }
    ticks.forEach(t => t.setAttribute('aria-current', String(Number(t.dataset.jump) === i)));
    paintTeeth(i);
  };

  range.addEventListener('input', () => { stop(); render(Number(range.value)); });
  ticks.forEach(t => t.addEventListener('click', () => { stop(); render(Number(t.dataset.jump), { announce: true }); }));

  /* play / pause */
  let timer = null;
  const start = () => {
    if (timer) return;
    if (current >= STAGES.length - 1) render(0);
    playBtn.textContent = '❚❚';
    playBtn.setAttribute('aria-pressed', 'true');
    playBtn.setAttribute('aria-label', 'Pause the timeline');
    timer = setInterval(() => {
      if (current >= STAGES.length - 1) { stop(); return; }
      render(current + 1);
    }, reduced.matches ? 1600 : 1150);
  };
  const stop = () => {
    if (!timer) return;
    clearInterval(timer);
    timer = null;
    if (playBtn) {
      playBtn.textContent = '▶';
      playBtn.setAttribute('aria-pressed', 'false');
      playBtn.setAttribute('aria-label', 'Play the timeline');
    }
  };
  playBtn.addEventListener('click', () => { timer ? stop() : start(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' || (e.target.closest && e.target.closest('[data-lab]') && e.key === ' ')) stop();
  });

  render(0);
  // a stage can be linked: smile-lab.html?stage=4
  const wanted = Number(new URLSearchParams(window.location.search).get('stage'));
  if (Number.isFinite(wanted) && wanted > 0) render(wanted);

  /* ------------------------------------------------------------ presets */
  const PRESETS = {
    paper: {
      title: 'Paper daylight',
      copy: 'The reference light. Shade tabs are read against this white with the chair lamp off — the same light your teeth will be seen in at a lunch table.',
      ground: '#F8FAFC', flood: '#EC4899', ink: '#0F172A', name: 'Magenta flood'
    },
    cobalt: {
      title: 'Cobalt proof',
      copy: 'The proof light. Cool and slightly flat, which makes a yellow or grey cast show up before it leaves the studio. Used for every shade match over four units.',
      ground: '#EEF3FC', flood: '#1D4ED8', ink: '#0F172A', name: 'Cobalt flood'
    },
    magenta: {
      title: 'Magenta flood',
      copy: 'One plate of magenta at full strength, the way a comic printer would flood a panel. Bold on a screen, useless for shade work — and the reason the studio proofs in pairs.',
      ground: '#FDF1F7', flood: '#BE185D', ink: '#0F172A', name: 'Magenta deep flood'
    },
    sunburst: {
      title: 'Sunburst reverse',
      copy: 'Ink and yellow, printed the wrong way round. A reverse proof shows silhouette and contrast better than any colour pass, so the shapes of the teeth are judged here.',
      ground: '#14121F', flood: '#FACC15', ink: '#F8FAFC', name: 'Sunburst flood'
    }
  };

  const presetHost = $('[data-presets]');
  const presetTitle = $('[data-preset-title]');
  const presetCopy = $('[data-preset-copy]');
  const legendPaper = $('[data-legend-paper]');
  const legendFlood = $('[data-legend-flood]');
  const legendInk = $('[data-legend-ink]');

  const setPreset = (key) => {
    const p = PRESETS[key] || PRESETS.paper;
    document.documentElement.dataset.preset = key;
    if (presetHost) {
      $$('.preset', presetHost).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.preset === key)));
    }
    if (presetTitle) presetTitle.textContent = p.title;
    if (presetCopy) presetCopy.textContent = p.copy;
    if (legendPaper) legendPaper.textContent = p.ground;
    if (legendFlood) legendFlood.textContent = p.flood;
    if (legendInk) legendInk.textContent = p.ink;
    const theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.setAttribute('content', p.ground);
    if (history.replaceState) {
      const url = new URL(window.location.href);
      if (key === 'paper') url.searchParams.delete('preset');
      else url.searchParams.set('preset', key);
      history.replaceState(null, '', url.pathname + (url.searchParams.toString() ? '?' + url.searchParams : '') + url.hash);
    }
  };

  if (presetHost) {
    $$('.preset', presetHost).forEach(btn => btn.addEventListener('click', () => setPreset(btn.dataset.preset)));
    const fromUrl = new URLSearchParams(window.location.search).get('preset');
    setPreset(PRESETS[fromUrl] ? fromUrl : 'paper');
  }
})();
