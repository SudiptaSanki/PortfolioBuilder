/* ==========================================================================
   Soren Motorsport — machines: disclosure docket + specification comparator
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------- data ---- */
  const CARS = {
    '07': {
      no: '07', name: 'Corsa',
      power: 285, torque: 450, mass: 1230, accel: 3.4, top: 198,
      drive: 'All four', box: '6-speed sequential', fuel: 78,
      wheels: '15 in gravel', year: 2022, rounds: 6
    },
    '12': {
      no: '12', name: 'Isolde',
      power: 275, torque: 460, mass: 1265, accel: 3.6, top: 192,
      drive: 'All four', box: '6-speed sequential', fuel: 78,
      wheels: '15 in studded', year: 2022, rounds: 4
    },
    '21': {
      no: '21', name: 'Héro',
      power: 210, torque: 235, mass: 980, accel: 5.1, top: 205,
      drive: 'Rear', box: '5-speed dog', fuel: 60,
      wheels: '13 in tarmac', year: 1994, rounds: 2
    }
  };

  const ROWS = [
    { key: 'power',  label: 'Power',          hint: 'crank, measured on our dyno', unit: 'hp',        better: 'high', dp: 0 },
    { key: 'torque', label: 'Torque',         hint: 'peak, at the wheels',         unit: 'Nm',        better: 'high', dp: 0 },
    { key: 'mass',   label: 'Mass',           hint: 'with driver and fuel',        unit: 'kg',        better: 'low',  dp: 0 },
    { key: 'pwr',    label: 'Power to weight',hint: 'from the two rows above',     unit: 'hp/t',      better: 'high', dp: 0, calc: (c) => c.power / (c.mass / 1000) },
    { key: 'accel',  label: '0–100 km/h',     hint: 'two runs, best kept, clocked by GPS', unit: 's', better: 'low', dp: 1 },
    { key: 'top',    label: 'Top speed',      hint: 'gearing limited, not drag',   unit: 'km/h',      better: 'high', dp: 0 },
    { key: 'fuel',   label: 'Fuel cell',      hint: 'FIA FT3, foam filled',        unit: 'L',         better: 'none', dp: 0 },
    { key: 'rounds', label: 'Rounds this year', hint: 'entries, not finishes',     unit: '',          better: 'none', dp: 0 },
    { key: 'drive',  label: 'Drive',          text: true },
    { key: 'box',    label: 'Gearbox',        text: true },
    { key: 'wheels', label: 'Wheels',         text: true },
    { key: 'year',   label: 'Shell',          text: true, fmt: (v) => String(v) }
  ];

  const UNITS = {
    metric:   { torque: 'Nm', mass: 'kg', top: 'km/h', fuel: 'L', accel: '0–100 km/h', pwr: 'hp/t', conv: { torque: 1, mass: 1, top: 1, fuel: 1 } },
    imperial: { torque: 'lb·ft', mass: 'lb', top: 'mph', fuel: 'gal', accel: '0–60 mph', pwr: 'hp/ton', conv: { torque: 0.7376, mass: 2.2046, top: 0.6214, fuel: 0.2642 } }
  };

  const docket = document.querySelector('[data-docket]');
  const root = document.querySelector('[data-cmp]');
  const table = document.querySelector('[data-cmp-table]');
  const noteEl = document.querySelector('[data-cmp-note]');
  const selA = document.querySelector('[data-cmp-a]');
  const selB = document.querySelector('[data-cmp-b]');
  const unitBtns = Array.from(document.querySelectorAll('[data-unit]'));

  /* ----------------------------------------------------- docket panels --- */
  if (docket) {
    const heads = Array.from(docket.querySelectorAll('[data-car-toggle]'));

    const setOpen = (head, open) => {
      const panel = document.getElementById(head.getAttribute('aria-controls'));
      head.setAttribute('aria-expanded', String(open));
      if (panel) panel.classList.toggle('is-open', open);
    };

    heads.forEach((head) => {
      head.addEventListener('click', () => {
        const open = head.getAttribute('aria-expanded') !== 'true';
        heads.forEach((h) => { if (h !== head) setOpen(h, false); });
        setOpen(head, open);
      });
    });

    // open the first car on arrival so the page never reads as an empty ledger
    if (heads[0]) setOpen(heads[0], true);

    document.querySelectorAll('[data-load]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-load');
        loadIntoCompare(id);
        document.getElementById('compare').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* -------------------------------------------------------- comparator --- */
  let unit = 'metric';

  const num = (v, dp) => {
    const rounded = dp ? Number(v).toFixed(dp) : Math.round(v).toLocaleString('en-US');
    return rounded;
  };

  const valueFor = (car, row) => row.calc ? row.calc(car) : car[row.key];

  const display = (car, row) => {
    if (row.text) {
      return row.fmt ? row.fmt(car[row.key]) : String(car[row.key]);
    }
    const raw = valueFor(car, row);
    const conv = UNITS[unit].conv[row.key] ?? 1;
    const v = raw * conv;
    let label = '';
    if (row.key === 'pwr' && unit === 'imperial') {
      label = num(car.power / (car.mass * 2.2046 / 2000), 0);
    } else {
      label = num(v, row.dp);
    }
    const unitLabel = row.key === 'accel' ? 's'
      : row.key === 'rounds' ? ''
      : UNITS[unit][row.key] || row.unit;
    return `${label}${unitLabel ? ' ' + unitLabel : ''}`;
  };

  const build = () => {
    if (!table) return;
    const A = CARS[selA.value];
    const B = CARS[selB.value];
    table.textContent = '';

    const head = document.createElement('div');
    head.className = 'cmp__head';
    head.setAttribute('role', 'row');
    head.innerHTML = `<span role="columnheader">Measure</span>
      <span role="columnheader">No. ${A.no} ${A.name}</span>
      <span role="columnheader">No. ${B.no} ${B.name}</span>
      <span role="columnheader">Δ</span>`;
    table.appendChild(head);

    let winsA = 0;
    let winsB = 0;
    let measured = 0;

    ROWS.forEach((row) => {
      const el = document.createElement('div');
      el.className = 'cmp__row';
      el.setAttribute('role', 'row');

      const vA = valueFor(A, row);
      const vB = valueFor(B, row);
      let best = null;
      let deltaText = '—';
      let barA = 50;
      let barB = 50;

      if (!row.text && row.better !== 'none') {
        measured++;
        if (vA === vB) best = 'tie';
        else if (row.better === 'high') best = vA > vB ? 'a' : 'b';
        else best = vA < vB ? 'a' : 'b';
        if (best === 'a') winsA++;
        if (best === 'b') winsB++;

        const diff = vA - vB;
        const sign = diff > 0 ? '+' : diff < 0 ? '−' : '±';
        const conv = UNITS[unit].conv[row.key] ?? 1;
        const mag = num(Math.abs(diff) * conv, row.dp);
        const unitLabel = row.key === 'accel' ? 's' : UNITS[unit][row.key] || row.unit;
        deltaText = `${sign}${mag}${unitLabel ? ' ' + unitLabel : ''}`;
      }

      if (!row.text && row.key !== 'rounds' && row.key !== 'fuel') {
        const max = Math.max(vA, vB) || 1;
        barA = Math.max(6, (vA / max) * 100);
        barB = Math.max(6, (vB / max) * 100);
      }

      const carLabel = (c) => `Car ${c.no} ${c.name}`;

      const rowLabel = row.label;

      el.innerHTML = `
        <div class="cmp__key" role="rowheader">${rowLabel}${row.hint ? `<small>${row.hint}</small>` : ''}</div>
        <div class="cmp__val ${best === 'a' ? 'is-best' : ''}" role="cell">
          <b data-car="${carLabel(A)}">${display(A, row)}</b>
          ${row.text || row.key === 'rounds' || row.key === 'fuel' ? '' : `<span class="cmp__track" aria-hidden="true"><i style="--w:${barA.toFixed(1)}%"></i></span>`}
        </div>
        <div class="cmp__val ${best === 'b' ? 'is-best' : ''}" role="cell">
          <b data-car="${carLabel(B)}">${display(B, row)}</b>
          ${row.text || row.key === 'rounds' || row.key === 'fuel' ? '' : `<span class="cmp__track" aria-hidden="true"><i style="--w:${barB.toFixed(1)}%"></i></span>`}
        </div>
        <div class="cmp__delta ${best === 'a' ? 'win-a' : best === 'b' ? 'win-b' : ''}" role="cell">${deltaText}</div>`;

      table.appendChild(el);
    });

    if (noteEl) {
      const who = winsA === winsB ? 'Nothing separates them on the measured rows.'
        : winsA > winsB
          ? `No. ${A.no} ${A.name} takes ${winsA} of ${measured} measured rows.`
          : `No. ${B.no} ${B.name} takes ${winsB} of ${measured} measured rows.`;
      noteEl.innerHTML = `<b>${who}</b> Mass, power and the arithmetic between them decide the rest.`;
    }
  };

  function loadIntoCompare(id) {
    if (!selA || !selB) return;
    if (selB.value === id) {
      selA.value = selB.value;
      selB.value = id === '07' ? '12' : '07';
    } else {
      selA.value = id;
    }
    if (selA.value === selB.value) {
      selB.value = Array.from(selA.options).map(o => o.value).find(v => v !== selA.value);
    }
    build();
  }

  if (root && table && selA && selB) {
    selA.addEventListener('change', build);
    selB.addEventListener('change', build);

    unitBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        unit = btn.getAttribute('data-unit');
        unitBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        build();
      });
    });

    build();
  }
})();
