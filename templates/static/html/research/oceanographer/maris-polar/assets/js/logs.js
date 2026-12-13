/* Maris Polar — dive log archive: filters, halftone plates, dialog, paging */
(() => {
  'use strict';
  const MP = window.MP;
  const PAGE_SIZE = 6;

  const RECORDS = [
    { id: 'MP-27-041', date: '2027-02-27', kind: 'ice', depth: 320, lat: 79.52, lon: 5.03, core: 4.8, temp: -1.8,
      title: 'Laminated first-year ice with a dirty layer at 1.6 m',
      text: 'Cut from a floe at the second ice camp. The section is clean white ice to 1.6 m, then a band of sediment and algae that matches the August melt season, then columnar ice to the bottom. Salinity in the upper half sits below 1.2, so the floe has been through at least one summer.',
      gear: ['9 cm Kovacs auger', 'Ice core scanner', 'Salinity bridge'] },
    { id: 'MP-27-038', date: '2027-02-21', kind: 'water', depth: 1290, lat: 78.9, lon: 3.66, core: null, temp: 0.4,
      title: 'Atlantic layer 40 m higher than the 2024 cast',
      text: 'CTD 206 to 1,290 m. The 0 °C isotherm sat at 88 m against 128 m in 2024. Below 500 m the profile returns to the usual Greenland Sea curve within a tenth of a degree.',
      gear: ['Seabird 911 CTD', '12-bottle rosette', 'Oxygen sensor'] },
    { id: 'MP-27-033', date: '2027-02-14', kind: 'mooring', depth: 1140, lat: 78.87, lon: 3.41, core: 14, temp: -0.9,
      title: 'Mooring F-11 recovered after fourteen months',
      text: 'Two of three acoustic releases answered on the first code. The third was cut by ROV and came up with the anchor line intact. All six instruments logged the full record; the shallowest current meter shows a 12-day gap in July.',
      gear: ['3 × RCM current meter', 'Sediment trap', 'Acoustic release 8242'] },
    { id: 'MP-27-029', date: '2027-02-09', kind: 'bathy', depth: 2680, lat: 79.11, lon: 4.72, core: null, temp: -0.9,
      title: 'Trench edge west of the F-11 site',
      text: 'Multibeam swath across a 260 m step in the sea floor. The scarp runs north-northeast for four kilometres and is buried under roughly 30 m of drift at its northern end.',
      gear: ['EM 2040 multibeam', 'Sound velocity probe'] },
    { id: 'MP-27-024', date: '2027-02-03', kind: 'ice', depth: 210, lat: 79.34, lon: 5.2, core: 3.1, temp: -1.7,
      title: 'Young ice over a lead, 3.1 m by the auger',
      text: 'The floe had closed over a lead within the previous fortnight. The lower metre is nilas, translucent and weak, and broke twice on the way up. Kept as a separate sample because it tells us how fast the lead refroze.',
      gear: ['9 cm Kovacs auger', 'Ice thickness gauge'] },
    { id: 'MP-26-118', date: '2026-05-04', kind: 'water', depth: 2940, lat: 78.86, lon: 4.12, core: null, temp: -0.9,
      title: 'Full-depth cast at the Fram Strait sill',
      text: 'CTD 214 ran to 2,940 m in eleven minutes. Bottom water came in at −0.92 °C with salinity 34.92, which is within the range of the eleven casts before it.',
      gear: ['Seabird 911 CTD', '12-bottle rosette', 'Lowered ADCP'] },
    { id: 'MP-26-112', date: '2026-04-28', kind: 'ice', depth: 180, lat: 79.02, lon: 6.4, core: 2.6, temp: -1.9,
      title: 'Second-year ice, 2.6 m, with a rotten base',
      text: 'The core came up in three pieces and the bottom 40 cm was slush. Brine volume in that section is high enough that the ice would not carry a person, which is why the camp moved the same afternoon.',
      gear: ['9 cm Kovacs auger', 'Ice core scanner'] },
    { id: 'MP-26-107', date: '2026-04-19', kind: 'mooring', depth: 880, lat: 78.62, lon: 2.97, core: 12, temp: -0.8,
      title: 'Shallow mooring S-4 redeployed with a new release',
      text: 'The 2024 release had a dead battery, so the whole string was rebuilt on deck. Redeployed 300 m from the old position to keep the same current-meter line without fouling the abandoned anchor.',
      gear: ['2 × RCM current meter', 'Acoustic release 8242', 'Glass buoy 17 in'] },
    { id: 'MP-26-098', date: '2026-03-30', kind: 'bathy', depth: 3120, lat: 79.44, lon: 1.85, core: null, temp: -0.9,
      title: 'Deep basin south of the ice edge',
      text: 'The deepest water we have surveyed in the strait. The basin floor is flat within 12 m over six kilometres, with one isolated mound of 40 m relief that we will revisit next season.',
      gear: ['EM 2040 multibeam'] },
    { id: 'MP-26-091', date: '2026-03-22', kind: 'water', depth: 760, lat: 78.71, lon: 7.24, core: null, temp: 1.1,
      title: 'Warm core at 180 m inside the shelf break',
      text: 'A 40 m band of 1.1 °C water sat just below the halocline. It is the warmest shelf-break cast in the archive and lines up with the sea-surface anomaly from the previous winter.',
      gear: ['Seabird 911 CTD', 'Oxygen sensor'] },
    { id: 'MP-26-083', date: '2026-03-11', kind: 'ice', depth: 240, lat: 79.18, lon: 3.9, core: 3.9, temp: -2.1,
      title: 'Third-year ice with a 60 cm snow cover',
      text: 'Snow depth varied from 22 to 61 cm over the floe, which made the transect slow. The ice below is hard and clear with very little brine; the profile looks like the 2024 core from the same area, within 8 cm.',
      gear: ['9 cm Kovacs auger', 'Snow probe', 'Ice core scanner'] },
    { id: 'MP-25-064', date: '2025-04-17', kind: 'water', depth: 2210, lat: 78.55, lon: 4.48, core: null, temp: -0.6,
      title: 'Intermediate water at 900 m, colder than the year before',
      text: 'A 0.3 °C drop at 900 m against the 2024 cast, with no matching change at the surface. We put it down to a shelf-water pulse that passed the mooring line in February.',
      gear: ['Seabird 911 CTD', '12-bottle rosette'] },
    { id: 'MP-25-059', date: '2025-04-08', kind: 'mooring', depth: 1320, lat: 79.06, lon: 2.6, core: 9, temp: -0.9,
      title: 'Mooring F-09 recovered early because of ice',
      text: 'The release answered, but a floe was already against the buoy line. We recovered in 40 minutes and left the anchor to be dragged out later; the position is logged for next season.',
      gear: ['2 × RCM current meter', 'Sediment trap'] },
    { id: 'MP-25-051', date: '2025-03-27', kind: 'ice', depth: 150, lat: 78.94, lon: 5.55, core: 2.2, temp: -1.6,
      title: 'Thin first-year ice over a polynya',
      text: 'Open water had held at this position until three weeks before the visit. The core is uniform and warm at the base, and the algae band sits right at the ice-water interface instead of inside the ice.',
      gear: ['9 cm Kovacs auger', 'Ice thickness gauge'] },
    { id: 'MP-25-044', date: '2025-03-15', kind: 'bathy', depth: 2870, lat: 79.62, lon: 3.34, core: null, temp: -0.9,
      title: 'Northern extension of the 2024 swath',
      text: 'Closed a 9 km gap in the 2024 survey. The slope continues at a steady 4 degrees to 2,870 m, with two small channels cut into it that are too wide to be iceberg keels.',
      gear: ['EM 2040 multibeam', 'Sound velocity probe'] },
    { id: 'MP-24-031', date: '2024-04-22', kind: 'water', depth: 1040, lat: 78.4, lon: 6.08, core: null, temp: 0.2,
      title: 'First full cast of the 2024 season',
      text: 'CTD 031 at the shelf break, 1,040 m. Oxygen fell to 6.9 ml/l at 600 m, which is normal for the site and useful as a baseline for the two later cruises.',
      gear: ['Seabird 911 CTD', 'Oxygen sensor'] },
    { id: 'MP-24-027', date: '2024-04-11', kind: 'ice', depth: 290, lat: 79.25, lon: 4.6, core: 3.4, temp: -2.0,
      title: 'Floe interior with a refrozen lead at 2.1 m',
      text: 'The auger broke through into a refrozen lead at 2.1 m; the lower ice is clear and bubble-free. Drilled three holes 20 m apart and found the same layer in all of them.',
      gear: ['9 cm Kovacs auger', 'Ice core scanner'] },
    { id: 'MP-23-012', date: '2023-03-19', kind: 'mooring', depth: 960, lat: 78.33, lon: 5.71, core: 8, temp: -0.7,
      title: 'Mooring S-1, the first of the series',
      text: 'Deployed from the old winch in a 20 kn wind and recovered the following spring. The current meter data from this string is what the later F-line was sited on.',
      gear: ['1 × RCM current meter', 'Acoustic release 8242'] },
  ];

  const KIND = {
    ice: 'Ice core',
    mooring: 'Mooring',
    bathy: 'Bathymetry',
    water: 'Water column',
  };

  const state = { kind: 'all', depth: 0, lat: 66, page: 1 };

  const grid = document.querySelector('[data-grid]');
  const skeleton = document.querySelector('[data-skeleton]');
  const empty = document.querySelector('[data-empty]');
  const pager = document.querySelector('[data-pager]');
  const pagesEl = document.querySelector('[data-pages]');
  const countEls = {
    result: document.querySelector('[data-result-count]'),
    page: document.querySelector('[data-page-count]'),
    total: document.querySelector('[data-page-total]'),
  };
  const chips = [...document.querySelectorAll('[data-chip]')];
  const depthSlider = document.querySelector('[data-depth-slider]');
  const latSlider = document.querySelector('[data-lat-slider]');
  const depthVal = document.querySelector('[data-depth-val]');
  const latVal = document.querySelector('[data-lat-val]');

  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const prettyDate = (iso) => {
    const [y, m, d] = iso.split('-');
    return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
  };

  const filtered = () => RECORDS.filter((r) =>
    (state.kind === 'all' || r.kind === state.kind) &&
    r.depth >= state.depth &&
    r.lat >= state.lat
  );

  /* ---- halftone plates ---- */
  function halftone(canvas, rec, dense) {
    const { ctx, w, h } = MP.fitCanvas(canvas);
    ctx.clearRect(0, 0, w, h);

    let seed = 0;
    for (const ch of rec.id) seed = (seed * 31 + ch.charCodeAt(0)) % 9973;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const bands = Array.from({ length: 18 }, () => 0.18 + rnd() * 0.82);
    const wob = rnd() * Math.PI * 2;

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#081B27');
    bg.addColorStop(1, '#040F17');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    /* faint chart grid */
    ctx.strokeStyle = 'rgba(148,190,214,0.07)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 22) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 22) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    const isCore = rec.kind === 'ice' || rec.kind === 'water' || rec.kind === 'mooring';
    const x0 = w * 0.315;
    const x1 = w * 0.685;

    if (rec.kind === 'ice') {
      const cap = ctx.createLinearGradient(0, 0, 0, h);
      cap.addColorStop(0, 'rgba(226,242,250,0.10)');
      cap.addColorStop(1, 'rgba(14,165,233,0.02)');
      ctx.fillStyle = cap;
      ctx.fillRect(x0, 0, x1 - x0, h);
      /* sediment bands behind the dots */
      bands.forEach((b, i) => {
        const y0 = (i / bands.length) * h;
        const bh = h / bands.length;
        ctx.fillStyle = `rgba(${Math.round(80 + b * 120)},${Math.round(140 + b * 90)},${Math.round(170 + b * 70)},${0.05 + b * 0.13})`;
        ctx.fillRect(x0, y0, x1 - x0, bh + 0.5);
      });
    }
    if (rec.kind === 'water') {
      const wg = ctx.createLinearGradient(0, 0, 0, h);
      wg.addColorStop(0, 'rgba(186,230,253,0.20)');
      wg.addColorStop(0.5, 'rgba(14,165,233,0.09)');
      wg.addColorStop(1, 'rgba(6,30,44,0.02)');
      ctx.fillStyle = wg;
      ctx.fillRect(x0, 0, x1 - x0, h);
    }

    const step = dense ? 4.6 : 6.4;
    for (let y = step / 2; y < h; y += step) {
      for (let x = step / 2; x < w; x += step) {
        const u = x / w;
        const v = y / h;
        let val = 0;
        let core = false;

        if (rec.kind === 'ice') {
          if (u > x0 / w && u < x1 / w) {
            core = true;
            const bi = Math.min(bands.length - 1, Math.floor(v * bands.length));
            val = 0.30 + bands[bi] * 0.55 + 0.10 * Math.sin(u * 34 + wob);
          } else {
            val = 0.03 + 0.05 * (0.5 + 0.5 * Math.sin(x * 0.05 + y * 0.02 + wob));
          }
        } else if (rec.kind === 'water') {
          if (u > x0 / w && u < x1 / w) {
            core = true;
            const curve = 0.5 + 0.16 * Math.sin(v * 9 + wob) + 0.08 * Math.sin(v * 23);
            val = 0.20 + (1 - v) * 0.5 + 0.25 * Math.exp(-Math.pow((u - curve) * 7, 2));
          } else {
            val = 0.03 + 0.05 * (0.5 + 0.5 * Math.cos(y * 0.04 + wob));
          }
        } else if (rec.kind === 'mooring') {
          const dist = Math.abs(u - 0.5);
          if (dist < 0.012) {
            core = true;
            val = 0.42;
          } else if (dist < 0.03) {
            val = 0.18 + 0.1 * Math.sin(v * 30);
          } else {
            val = 0.025 + 0.045 * (0.5 + 0.5 * Math.sin(v * 8 + wob));
          }
          /* instrument clusters along the line */
          const cluster = Math.abs(((v * 7 + 0.15) % 1) - 0.5);
          if (dist < 0.055 && cluster < 0.06) val = 0.95;
        } else {
          /* bathymetry: diagonal contour field across the plate */
          const band = Math.sin(u * 6.2 + v * 3.4 + wob) + 0.5 * Math.sin(u * 13 - v * 7.5);
          val = 0.18 + 0.5 * (0.5 + 0.5 * band);
          core = u > 0.16 && u < 0.84;
        }

        if (dense) val = Math.min(1, val * 1.16);
        val *= 1 - Math.pow(Math.abs(u - 0.5) / 0.5, 2) * 0.35;
        const r = step * 0.46 * val;
        if (r < 0.3) continue;
        ctx.fillStyle = core
          ? `rgba(226,242,250,${0.10 + val * 0.72})`
          : `rgba(120,178,208,${0.06 + val * 0.45})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* core edges, cap and scale */
    if (isCore) {
      ctx.strokeStyle = 'rgba(56,189,248,0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0, 0); ctx.lineTo(x0, h);
      ctx.moveTo(x1, 0); ctx.lineTo(x1, h);
      ctx.stroke();
      ctx.fillStyle = 'rgba(186,230,253,0.35)';
      ctx.beginPath();
      ctx.ellipse((x0 + x1) / 2, 0, (x1 - x0) / 2, 7, 0, 0, Math.PI, true);
      ctx.fill();
      ctx.strokeStyle = 'rgba(249,115,22,0.7)';
      for (let y = h * 0.06; y < h * 0.95; y += h * 0.1) {
        ctx.beginPath();
        ctx.moveTo(x0 - 7, y);
        ctx.lineTo(x0 - 1, y);
        ctx.stroke();
      }
    }

    /* bottom fade so the tag sits clean */
    const fade = ctx.createLinearGradient(0, h * 0.72, 0, h);
    fade.addColorStop(0, 'rgba(6,20,29,0)');
    fade.addColorStop(1, 'rgba(6,20,29,0.72)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, h * 0.72, w, h * 0.28);
  }

  function makeCard(rec) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'corecard';
    card.dataset.id = rec.id;
    card.setAttribute('aria-haspopup', 'dialog');

    const img = document.createElement('div');
    img.className = 'corecard__img';
    const base = document.createElement('canvas');
    base.setAttribute('aria-hidden', 'true');
    const alt = document.createElement('canvas');
    alt.className = 'is-alt';
    alt.setAttribute('aria-hidden', 'true');
    const tag = document.createElement('span');
    tag.className = 'corecard__tag';
    tag.textContent = KIND[rec.kind];
    img.append(base, alt, tag);

    const body = document.createElement('div');
    body.className = 'corecard__body';
    const id = document.createElement('span');
    id.className = 'corecard__id';
    id.textContent = `${rec.id} · ${prettyDate(rec.date)}`;
    const title = document.createElement('h3');
    title.textContent = rec.title;
    const meta = document.createElement('div');
    meta.className = 'corecard__meta';
    const left = document.createElement('span');
    left.textContent = `${fmt(rec.depth)} m · ${rec.lat.toFixed(1)}°N`;
    const right = document.createElement('span');
    right.textContent = rec.core ? `${rec.core} m ${rec.kind === 'ice' ? 'core' : 'line'}` : 'cast';
    meta.append(left, right);
    body.append(id, title, meta);

    card.append(img, body);
    card.addEventListener('click', () => openRecord(rec));

    const drawDense = () => {
      if (alt.dataset.drawn) return;
      alt.dataset.drawn = '1';
      halftone(alt, rec, true);
    };
    card.addEventListener('pointerenter', drawDense);
    card.addEventListener('focus', drawDense);

    requestAnimationFrame(() => halftone(base, rec, false));
    return card;
  }

  /* ---- paging ---- */
  function pageCount(list) {
    return Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  }

  function renderPager(total, pages) {
    if (!pager || !pagesEl) return;
    pager.hidden = total === 0;
    pagesEl.textContent = '';
    if (!total) return;

    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'pager__btn';
    prev.setAttribute('aria-label', 'Previous page');
    prev.innerHTML = MP.icon('left');
    prev.disabled = state.page === 1;
    prev.addEventListener('click', () => go(state.page - 1));
    pagesEl.appendChild(prev);

    for (let p = 1; p <= pages; p++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pager__btn';
      b.textContent = String(p);
      if (p === state.page) b.setAttribute('aria-current', 'page');
      b.setAttribute('aria-label', `Page ${p}`);
      b.addEventListener('click', () => go(p));
      pagesEl.appendChild(b);
    }

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'pager__btn';
    next.setAttribute('aria-label', 'Next page');
    next.innerHTML = MP.icon('right');
    next.disabled = state.page === pages;
    next.addEventListener('click', () => go(state.page + 1));
    pagesEl.appendChild(next);

    if (countEls.page && countEls.total) {
      const start = (state.page - 1) * PAGE_SIZE + 1;
      const end = Math.min(total, state.page * PAGE_SIZE);
      countEls.page.textContent = `${start}–${end}`;
      countEls.total.textContent = String(total);
    }
  }

  function go(page) {
    const list = filtered();
    const pages = pageCount(list);
    state.page = Math.min(Math.max(1, page), pages);
    draw(list, false);
    const section = document.querySelector('.filterbar');
    if (section) {
      const y = section.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: MP.reduced ? 'auto' : 'smooth' });
    }
  }

  /* ---- skeleton ---- */
  function showSkeleton() {
    if (!skeleton) return;
    skeleton.textContent = '';
    for (let i = 0; i < PAGE_SIZE; i++) {
      const card = document.createElement('div');
      card.className = 'skelcard';
      card.innerHTML = '<div class="skelcard__img skel"></div><div class="skelcard__body"><div class="skel skel--line w40"></div><div class="skel skel--line w85"></div><div class="skel skel--line w60"></div></div>';
      skeleton.appendChild(card);
    }
    skeleton.hidden = false;
    grid.hidden = true;
  }

  function hideSkeleton() {
    if (!skeleton) return;
    skeleton.hidden = true;
    grid.hidden = false;
  }

  let timer = 0;
  function draw(list, withSkeleton) {
    const pages = pageCount(list);
    if (state.page > pages) state.page = pages;

    if (countEls.result) countEls.result.textContent = String(list.length);
    if (!withSkeleton) {
      hideSkeleton();
      paint(list, pages);
      return;
    }
    showSkeleton();
    if (pager) pager.hidden = true;
    if (empty) empty.hidden = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      hideSkeleton();
      paint(list, pages);
    }, 520);
  }

  function paint(list, pages) {
    grid.textContent = '';
    const slice = list.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);
    slice.forEach((rec) => grid.appendChild(makeCard(rec)));

    if (empty) empty.hidden = list.length > 0;
    renderPager(list.length, pages);
    if (pager) pager.hidden = list.length === 0;
    if (!list.length && countEls.page) countEls.page.textContent = '0';
  }

  /* ---- filters ---- */
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.kind = chip.dataset.chip;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      state.page = 1;
      draw(filtered(), true);
    });
  });

  const setSliderFill = (input) => {
    const min = Number(input.min);
    const max = Number(input.max);
    const v = Number(input.value);
    input.style.setProperty('--fill', `${((v - min) / (max - min)) * 100}%`);
  };

  depthSlider?.addEventListener('input', () => {
    state.depth = Number(depthSlider.value);
    if (depthVal) depthVal.textContent = fmt(state.depth);
    depthSlider.setAttribute('aria-valuetext', `${state.depth} metres`);
    setSliderFill(depthSlider);
  });
  depthSlider?.addEventListener('change', () => {
    state.page = 1;
    draw(filtered(), true);
  });

  latSlider?.addEventListener('input', () => {
    state.lat = Number(latSlider.value);
    if (latVal) latVal.textContent = String(state.lat);
    latSlider.setAttribute('aria-valuetext', `${state.lat} degrees north`);
    setSliderFill(latSlider);
  });
  latSlider?.addEventListener('change', () => {
    state.page = 1;
    draw(filtered(), true);
  });

  document.querySelectorAll('[data-reset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.kind = 'all';
      state.depth = 0;
      state.lat = 66;
      state.page = 1;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.chip === 'all')));
      if (depthSlider) depthSlider.value = '0';
      if (latSlider) latSlider.value = '66';
      if (depthVal) depthVal.textContent = '0';
      if (latVal) latVal.textContent = '66';
      if (depthSlider) setSliderFill(depthSlider);
      if (latSlider) setSliderFill(latSlider);
      draw(filtered(), true);
    });
  });

  /* ---- dialog / bottom sheet ---- */
  const dialog = document.querySelector('[data-dialog]');
  const dTitle = document.querySelector('[data-dialog-title]');
  const dSub = document.querySelector('[data-dialog-sub]');
  const dId = document.querySelector('[data-dialog-id]');
  const dText = document.querySelector('[data-dialog-text]');
  const dStats = document.querySelector('[data-dialog-stats]');
  const dList = document.querySelector('[data-dialog-list]');
  let lastFocus = null;

  function openRecord(rec) {
    if (!dialog) return;
    lastFocus = document.activeElement;
    dId.textContent = rec.id;
    dTitle.textContent = rec.title;
    dSub.textContent = `${KIND[rec.kind]} · ${prettyDate(rec.date)} · ${rec.lat.toFixed(2)}°N ${rec.lon.toFixed(2)}°E`;
    dText.textContent = rec.text;

    const stats = [
      ['Water depth', `${fmt(rec.depth)} m`],
      ['Latitude', `${rec.lat.toFixed(2)}°N`],
      [rec.kind === 'mooring' ? 'Line length' : rec.kind === 'ice' ? 'Core length' : 'Cast depth', rec.core ? `${rec.core} m` : `${fmt(rec.depth)} m`],
      ['Water temp', `${rec.temp.toFixed(1).replace('-', '−')} °C`],
    ];
    dStats.textContent = '';
    stats.forEach(([k, v]) => {
      const el = document.createElement('div');
      el.className = 'dialog__stat';
      const s = document.createElement('span');
      s.textContent = k;
      const b = document.createElement('b');
      b.textContent = v;
      el.append(s, b);
      dStats.appendChild(el);
    });

    dList.textContent = '';
    rec.gear.forEach((g) => {
      const li = document.createElement('li');
      const s = document.createElement('span');
      s.textContent = 'Gear';
      const b = document.createElement('b');
      b.style.fontWeight = '400';
      b.textContent = g;
      li.append(s, b);
      dList.appendChild(li);
    });

    dialog.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => {
      dialog.classList.add('is-open');
      const close = dialog.querySelector('.dialog__close');
      close?.focus();
    });
  }

  function closeDialog() {
    if (!dialog || dialog.hidden) return;
    dialog.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(() => {
      dialog.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }, 300);
  }

  dialog?.querySelectorAll('[data-dialog-close]').forEach((el) => {
    el.addEventListener('click', closeDialog);
  });

  document.addEventListener('keydown', (e) => {
    if (!dialog || dialog.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeDialog(); }
    if (e.key === 'Tab') {
      const focusable = [...dialog.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---- boot ---- */
  if (depthSlider) setSliderFill(depthSlider);
  if (latSlider) setSliderFill(latSlider);
  draw(filtered(), true);
})();
