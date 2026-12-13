/* KOMA KINETIC LAB — systems archive.
   Chips + dual range filtering, halftone plates, skeleton preview,
   pagination, empty state, and the modal / sheet spec reader. */

(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const ITEMS = [
    { id: 'kx-04', code: 'KX-04', name: 'Bench arm', family: 'arms', payload: 45, reach: 1400, year: 2024, repeat: '± 0.02 mm', duty: '80% ED', axes: 6, status: 'In service', blurb: 'The arm most jobs start on. A 1.4 m reach and a wrist that takes a welder, a gripper or a camera head without changing the gearbox.', note: 'Axes 2 and 5 re-zeroed after the wrist swap. Torque values sit in the handover log, page 3.' },
    { id: 'kx-11', code: 'KX-11', name: 'Gantry arm', family: 'arms', payload: 90, reach: 2900, year: 2025, repeat: '± 0.05 mm', duty: '60% ED', axes: 7, status: 'In service', blurb: 'Built for ceilings and rail lines. The seventh axis rides a hardened track, so the arm works a 9 m bay without a turret.', note: 'Track joints shimmed on site at 0.04 mm. Re-check after the first 200 hours, then yearly.' },
    { id: 'kx-02', code: 'KX-02', name: 'Compact cell', family: 'arms', payload: 12, reach: 700, year: 2022, repeat: '± 0.01 mm', duty: '100% ED', axes: 4, status: 'In service', blurb: 'A lab cell that ships on a pallet, runs from a 16 A socket and fits through a standard door with the guard folded.', note: 'Guard interlock replaced in March. The old switch is in the spares bin, labelled and tested.' },
    { id: 'kx-07', code: 'KX-07', name: 'Foundry arm', family: 'arms', payload: 120, reach: 2100, year: 2023, repeat: '± 0.08 mm', duty: '90% ED', axes: 6, status: 'In service', blurb: 'Sealed to IP67 with a wrist that takes heat. Two of these have run three shifts a day since 2023 without a gearbox change.', note: 'Grease sampled at 500 hours. Iron content within tolerance, next sample at 900.' },
    { id: 'rv-05', code: 'RV-05', name: 'Rail rover', family: 'rovers', payload: 60, reach: 900, year: 2024, repeat: '± 0.5 mm', duty: '70% ED', axes: 3, status: 'In service', blurb: 'A carriage that rides a floor rail between stations, carrying a small arm or a camera mast. Batteries swap in under a minute.', note: 'Rail cleaned after the foundry dust week. Wheel preload reset to 14 N.' },
    { id: 'rv-12', code: 'RV-12', name: 'Yard rover', family: 'rovers', payload: 180, reach: 1200, year: 2025, repeat: '± 1.2 mm', duty: '50% ED', axes: 4, status: 'In service', blurb: 'The heavy one. Runs outdoors on a gravel apron, with a lidar ring and bumpers that admit when they have hit something.', note: 'Bumper calibration verified after the yard test. Lidar ring cleaned twice in the week.' },
    { id: 'rv-03', code: 'RV-03', name: 'Crawl inspector', family: 'rovers', payload: 8, reach: 400, year: 2021, repeat: '± 0.3 mm', duty: '40% ED', axes: 2, status: 'In service', blurb: 'A crawler for ducts and tanks. Small enough for a 300 mm hatch, with a tether reel that also carries the data.', note: 'Tether reel replaced after abrasion at 40 m. The new guide block is in the kit.' },
    { id: 'hg-09', code: 'HG-09', name: 'Teleop console', family: 'haptics', payload: 22, reach: 620, year: 2024, repeat: '± 0.1 mm', duty: '100% ED', axes: 6, status: 'In service', blurb: 'Two hands, six channels, force feedback to 22 N per axis. The local loop runs at 3.8 ms, which is the difference between working and guessing.', note: 'Force offset trimmed at 12 N after the operator change. Left handle drifts 0.2 N, within spec.' },
    { id: 'hg-03', code: 'HG-03', name: 'Wearable glove', family: 'haptics', payload: 1, reach: 300, year: 2023, repeat: '± 2 mm', duty: '60% ED', axes: 18, status: 'In service', blurb: 'Records a hand and replays it. Eighteen sensors across the fingers and palm, a washable liner and USB-C on the cuff.', note: 'Palm sensors re-glued after week 12. Replay tested against the bench capture, error under 3 mm.' },
    { id: 'hk-07', code: 'HK-07', name: 'Force plate set', family: 'haptics', payload: 320, reach: 600, year: 2022, repeat: '± 0.5 N', duty: '100% ED', axes: 4, status: 'In service', blurb: 'Four plates under a work surface, reading where the operator leans and how hard. Useful when the rig needs to know what the floor already knows.', note: 'Plates re-shimmed on the new bench. Corner 3 reads 4 N high at rest, corrected in software.' },
    { id: 'ex-06', code: 'EX-06', name: 'Hip assist', family: 'exos', payload: 30, reach: 500, year: 2023, repeat: '± 0.02 deg', duty: '70% ED', axes: 2, status: 'In service', blurb: 'A soft exoskeleton for lifting on a line. Assist ramps with the knee angle, so it helps at the bottom of the lift and then gets out of the way.', note: 'Assist profile retuned for the night shift. Peak torque down 8%, complaints down more.' },
    { id: 'ex-02', code: 'EX-02', name: 'Wrist assist', family: 'exos', payload: 9, reach: 350, year: 2021, repeat: '± 0.02 deg', duty: '55% ED', axes: 1, status: 'In service', blurb: 'A one-axis brace for assembly work overhead. Light enough to forget, stiff enough to take the shake out of a long reach.', note: 'Spring cartridge swapped at 700 hours. The old one tested at 91% of rated force.' }
  ];

  const FAMILIES = { arms: 'Arms', rovers: 'Rovers', haptics: 'Haptics', exos: 'Exos' };
  const PER_PAGE = 4;

  const state = { series: 'all', low: 0, high: 320, page: 1, loading: false };
  let engines = [];

  function boot() {
    const grid = $('#grid');
    const skelGrid = $('#skeletonGrid');
    const empty = $('#empty');
    const chips = $$('#chips .chip');
    const pager = $('#pagerPages');
    const pagerCount = $('#pagerCount');
    const showCount = $('#showCount');
    const chipTotal = $('#chipTotal');
    const crumbSeries = $('#crumbSeries');
    const rangeEl = $('#payloadRange');
    const skelToggle = $('#skelToggle');
    const refreshBtn = $('#refreshBtn');

    function filtered() {
      return ITEMS.filter((it) => {
        if (state.series !== 'all' && it.family !== state.series) return false;
        return it.payload >= state.low && it.payload <= state.high;
      });
    }

    function destroyEngines() {
      engines.forEach((e) => { if (e && e.destroy) e.destroy(); });
      engines = [];
    }

    function card(it) {
      const el = document.createElement('article');
      el.className = 'plate';
      el.dataset.id = it.id;
      el.innerHTML =
        '<div class="plate__media"><canvas width="640" height="376" aria-label="Halftone plate for ' + it.name + '"></canvas>' +
        '<div class="plate__overlay"><span class="badge badge--dark">' + it.code + '</span><span class="badge ' + (it.status === 'In service' ? 'badge--live' : '') + '"><span class="dot-pulse" aria-hidden="true"></span>' + it.status + '</span></div></div>' +
        '<div class="plate__body">' +
        '<h3>' + it.name + '</h3>' +
        '<div class="plate__meta"><span>Payload <b>' + it.payload + ' kg</b></span><span>Reach <b>' + it.reach + ' mm</b></span><span>Axes <b>' + it.axes + '</b></span></div>' +
        '<p class="small" style="color:var(--ink-mute);font-size:12.5px;line-height:1.5">' + it.blurb.split('. ')[0] + '.</p>' +
        '<div class="plate__open"><button class="plate__cta" type="button" style="display:flex;align-items:center;gap:8px;min-height:32px;color:inherit">Open spec sheet <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.4" fill="none"/></svg></button><span class="mono" style="color:var(--ink-mute)">' + it.year + '</span></div>' +
        '</div>';

      const canvas = el.querySelector('canvas');
      const variant = ITEMS.indexOf(it);
      engines.push(window.KKS ? KKS.halftone(canvas, variant, { label: it.code + ' / ' + it.reach }) : null);

      const open = () => openSpec(it);
      el.addEventListener('click', open);
      const btn = el.querySelector('.plate__cta');
      btn.addEventListener('click', (e) => { e.stopPropagation(); open(); });
      return el;
    }

    function renderPager(total) {
      const pages = Math.max(1, Math.ceil(total / PER_PAGE));
      if (state.page > pages) state.page = pages;
      const current = state.page;
      pager.innerHTML = '';

      const make = (label, page, opts) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pager__btn';
        b.textContent = label;
        if (opts && opts.aria) b.setAttribute('aria-label', opts.aria);
        if (page === current) b.setAttribute('aria-current', 'page');
        if (opts && opts.disabled) b.disabled = true;
        if (page !== null) b.addEventListener('click', () => {
          state.page = page;
          render();
          const top = $('.filters');
          if (top) window.scrollTo({ top: top.getBoundingClientRect().top + window.scrollY - 90, behavior: KKS.calm() ? 'auto' : 'smooth' });
        });
        pager.appendChild(b);
      };

      make('←', current - 1, { aria: 'Previous page', disabled: current === 1 });

      const nums = [];
      for (let i = 1; i <= pages; i++) {
        if (i === 1 || i === pages || Math.abs(i - current) <= 1) nums.push(i);
      }
      let prev = 0;
      nums.forEach((n) => {
        if (prev && n - prev > 1) {
          const gap = document.createElement('span');
          gap.className = 'pager__gap';
          gap.textContent = '···';
          pager.appendChild(gap);
        }
        make(String(n), n);
        prev = n;
      });

      make('→', current + 1, { aria: 'Next page', disabled: current === pages });
    }

    function render() {
      const list = filtered();
      const total = list.length;
      const pages = Math.max(1, Math.ceil(total / PER_PAGE));
      state.page = clamp(state.page, 1, pages);
      const start = (state.page - 1) * PER_PAGE;
      const pageItems = list.slice(start, start + PER_PAGE);

      destroyEngines();
      grid.innerHTML = '';
      pageItems.forEach((it) => grid.appendChild(card(it)));

      empty.classList.toggle('is-on', total === 0);
      grid.hidden = total === 0;
      showCount.textContent = String(total);
      chipTotal.textContent = total === 1 ? '1 system' : total + ' systems';
      crumbSeries.textContent = state.series === 'all' ? 'All series' : FAMILIES[state.series];
      pagerCount.textContent = total === 0 ? 'No results' : (start + 1) + ' to ' + Math.min(total, start + PER_PAGE) + ' of ' + total;
      renderPager(total);

      if (state.page > 1) {
        const first = grid.querySelector('.plate');
        if (first && window.KK) first.setAttribute('tabindex', '-1');
      }
    }

    function setLoading(on) {
      state.loading = on;
      if (skelGrid) skelGrid.hidden = !on;
      grid.hidden = on;
      grid.setAttribute('aria-busy', on ? 'true' : 'false');
    }

    /* filters */
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        state.series = chip.dataset.series;
        state.page = 1;
        render();
        if (window.KK) KK.announce('Filtered to ' + FAMILIES[state.series] + ', ' + filtered().length + ' systems');
      });
    });

    let rangeApi = null;
    let rangeTimer = 0;
    if (rangeEl && window.KK) {
      rangeApi = KK.initRange(rangeEl, ({ low, high }) => {
        state.low = low;
        state.high = high;
        state.page = 1;
        window.clearTimeout(rangeTimer);
        rangeTimer = window.setTimeout(render, 160);
      });
    }

    if (skelToggle) {
      skelToggle.addEventListener('change', () => {
        setLoading(skelToggle.checked);
        if (!skelToggle.checked) render();
      });
    }

    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        if (state.loading) return;
        setLoading(true);
        refreshBtn.disabled = true;
        window.setTimeout(() => {
          state.loading = false;
          setLoading(false);
          if (skelToggle) skelToggle.checked = false;
          render();
          refreshBtn.disabled = false;
          if (window.KK) KK.toast({ title: 'Archive refreshed', body: 'Twelve sheets re-read from the bench log. Nothing changed since 04:05.', tone: 'accent' });
        }, 1100);
      });
    }

    const emptyReset = $('#emptyReset');
    if (emptyReset) emptyReset.addEventListener('click', () => {
      state.series = 'all';
      state.low = 0;
      state.high = 320;
      state.page = 1;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.series === 'all')));
      if (rangeApi) rangeApi.set(0, 320);
      render();
    });

    /* spec reader — dialog on wide screens, sheet on phones */
    function openSpec(it) {
      const desk = window.matchMedia('(min-width: 960px)').matches;
      const id = desk ? 'specDialog' : 'specSheet';
      const prefix = desk ? 'spec' : 'sheet';

      $('#' + prefix + 'Code').textContent = it.code + ' / ' + FAMILIES[it.family].toUpperCase();
      $('#' + prefix + 'Title').textContent = it.name;
      $('#' + (prefix === 'spec' ? 'specFamily' : 'sheetFamily')).textContent = FAMILIES[it.family];
      $('#' + (prefix === 'spec' ? 'specStatus' : 'sheetStatus')).innerHTML = '<span class="dot-pulse" aria-hidden="true"></span>' + it.status;

      const blurb = $('#' + prefix + 'Blurb');
      blurb.textContent = it.blurb;

      const facts = $('#' + prefix + 'Facts');
      facts.innerHTML =
        '<div><span>Payload at extension</span><b>' + it.payload + ' kg</b></div>' +
        '<div><span>Reach</span><b>' + it.reach + ' mm</b></div>' +
        '<div><span>Repeatability</span><b>' + it.repeat + '</b></div>' +
        '<div><span>Duty</span><b>' + it.duty + '</b></div>' +
        '<div><span>Axes</span><b>' + it.axes + '</b></div>' +
        '<div><span>Commissioned</span><b>' + it.year + '</b></div>';

      const noteText = $('#noteText');
      if (noteText) noteText.textContent = it.note;

      const yearEl = $('#specYear');
      if (yearEl) yearEl.textContent = String(it.year);

      const canvas = $('#' + prefix + 'Canvas');
      if (canvas && window.KKS) {
        if (canvas.__engine) canvas.__engine.destroy();
        const engine = KKS.schematic(canvas, {
          code: it.code, series: FAMILIES[it.family], reach: it.reach, payload: it.payload
        });
        canvas.__engine = engine;
      }

      if (window.KK) KK.openDialog(document.getElementById(id));
      history.replaceState(null, '', '#' + it.id);
    }

    /* deep link from the mega menu or ledger */
    function fromHash() {
      const hash = location.hash.replace('#', '');
      if (!hash) return false;
      const it = ITEMS.find((i) => i.id === hash);
      if (!it) return false;
      state.series = 'all';
      state.page = Math.floor(ITEMS.indexOf(it) / PER_PAGE) + 1;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.series === 'all')));
      render();
      window.setTimeout(() => openSpec(it), 260);
      return true;
    }

    render();
    fromHash();
    window.addEventListener('hashchange', fromHash);

    /* lab clock */
    const clock = $('#labClock');
    if (clock) {
      const update = () => {
        const now = new Date();
        const ist = new Date(now.getTime() + (330 + now.getTimezoneOffset()) * 60000);
        clock.textContent = String(ist.getHours()).padStart(2, '0') + ':' + String(ist.getMinutes()).padStart(2, '0');
      };
      update();
      window.setInterval(update, 30000);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
