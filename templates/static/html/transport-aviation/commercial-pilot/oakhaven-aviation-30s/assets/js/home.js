/* Oakhaven & Co. — home: pointer tilt, scroll parallax, fleet register tabs,
   route ledger disclosures. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const fine = window.matchMedia('(pointer: fine)');

/* ------------------------------------------------------- 4-plane parallax */
const frame = document.querySelector('[data-frame]');
const planes = Array.from(document.querySelectorAll('[data-depth]'));
const cuts = Array.from(document.querySelectorAll('[data-tilt]'));
const rotations = new Map(cuts.map((c) => [c, c.classList.contains('cut--prop') ? -7 : 5]));

if (frame && !reduce.matches) {
  const state = { tx: 0, ty: 0, scroll: 0 };
  const current = planes.map(() => ({ x: 0, y: 0 }));
  let raf = 0;
  let lastScroll = -1;

  const paint = () => {
    raf = 0;
    const vh = window.innerHeight;
    const scrollProgress = Math.min(1, Math.max(0, window.scrollY / vh));
    planes.forEach((el, i) => {
      const depth = parseFloat(el.dataset.depth || '0');
      const cy = current[i];
      const targetY = -(scrollProgress * 120) * depth * 4 + state.ty * 26 * depth * 4;
      const targetX = state.tx * 26 * depth * 4;
      cy.x += (targetX - cy.x) * 0.09;
      cy.y += (targetY - cy.y) * 0.09;
      el.style.transform = `translate3d(${cy.x.toFixed(2)}px, ${cy.y.toFixed(2)}px, 0)`;
    });
    cuts.forEach((c) => {
      const depth = 0.145;
      const r = rotations.get(c) + state.tx * 5;
      const x = state.tx * 44 * depth * 4;
      const y = state.ty * 34 * depth * 4;
      c.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${r.toFixed(2)}deg)`;
    });
  };

  const request = () => { if (!raf) raf = window.requestAnimationFrame(paint); };

  if (fine.matches) {
    window.addEventListener('pointermove', (e) => {
      state.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      state.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      request();
    }, { passive: true });
    window.addEventListener('pointerleave', () => { state.tx = 0; state.ty = 0; request(); });
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY === lastScroll) return;
    lastScroll = window.scrollY;
    request();
  }, { passive: true });

  window.addEventListener('resize', request);
  paint();
}

/* -------------------------------------------------------- fleet register */
const fleetData = {
  aubade: {
    code: 'HX-1',
    name: 'Aubade',
    role: 'Open cockpit · instruction',
    desc: 'A two-seat open cockpit biplane kept for instruction and for the dawn reconnaissance flights the house still sells to nobody. Warm clothing provided; nerve assumed.',
    cruise: '96 mph',
    ceiling: '11,000 ft',
    range: '310 mi',
    seats: '2',
    power: '1 × 145 hp',
    reg: 'G-OKAU',
    img: 'https://images.pexels.com/photos/33337437/pexels-photo-33337437.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
    alt: 'A yellow open-cockpit aircraft in flight against a pale blue sky.'
  },
  perdita: {
    code: 'HX-2',
    name: 'Perdita',
    role: 'Twin engine · ten seats',
    desc: 'Twin 320 hp radial engines, a heated cabin and ten wicker seats in two rows. Flies the continental card and the Shannon mail when the wind allows.',
    cruise: '148 mph',
    ceiling: '14,200 ft',
    range: '620 mi',
    seats: '10',
    power: '2 × 320 hp',
    reg: 'G-OKHX',
    img: 'https://images.pexels.com/photos/33337426/pexels-photo-33337426.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
    alt: 'A yellow single-engine aircraft in flight against a clear sky.'
  },
  marrow: {
    code: 'HX-4',
    name: 'Marrow',
    role: 'High wing · mail & four seats',
    desc: 'The post aeroplane. High wing, fixed gear, a mail hold behind the rear bench, and the only airframe in the house cleared to land on the Samedan strip in a crosswind.',
    cruise: '118 mph',
    ceiling: '16,400 ft',
    range: '480 mi',
    seats: '4',
    power: '1 × 240 hp',
    reg: 'G-OKMA',
    img: 'https://images.pexels.com/photos/2421198/pexels-photo-2421198.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
    alt: 'Aircraft wing above cloud and alps at evening light.'
  },
  vesper: {
    code: 'HX-6',
    name: 'Vesper',
    role: 'Three engine · sixteen seats',
    desc: 'The long one. Three engines, sixteen seats, a galley the size of a wardrobe and a radio operator who still flies every western passage.',
    cruise: '172 mph',
    ceiling: '18,500 ft',
    range: '1,180 mi',
    seats: '16',
    power: '3 × 420 hp',
    reg: 'G-OKVE',
    img: 'https://images.pexels.com/photos/20260262/pexels-photo-20260262.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
    alt: 'The radial engine and propeller of a 1930s three-engine airliner, close up.'
  }
};

const tabs = Array.from(document.querySelectorAll('[data-aircraft]'));
const panel = document.querySelector('.fleet__panel');

if (tabs.length && panel) {
  const fields = {
    code: panel.querySelector('[data-fleet-code]'),
    name: panel.querySelector('[data-fleet-name]'),
    role: panel.querySelector('[data-fleet-role]'),
    desc: panel.querySelector('[data-fleet-desc]'),
    cruise: panel.querySelector('[data-fleet-cruise]'),
    ceiling: panel.querySelector('[data-fleet-ceiling]'),
    range: panel.querySelector('[data-fleet-range]'),
    seats: panel.querySelector('[data-fleet-seats]'),
    power: panel.querySelector('[data-fleet-power]'),
    reg: panel.querySelector('[data-fleet-reg]')
  };
  const img = document.querySelector('[data-fleet-img]');
  const hint = document.querySelector('[data-fleet-hint]');

  const select = (key) => {
    const data = fleetData[key];
    if (!data) return;
    tabs.forEach((t) => {
      const on = t.dataset.aircraft === key;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panel.setAttribute('aria-labelledby', t.id);
    });
    Object.entries(fields).forEach(([k, el]) => { if (el && data[k]) el.textContent = data[k]; });
    if (hint) hint.textContent = `${data.code} · ${data.name}`;
    if (img && data.img) {
      img.classList.add('is-swapping');
      const loader = new Image();
      loader.onload = () => {
        img.src = data.img;
        img.alt = data.alt;
        window.setTimeout(() => img.classList.remove('is-swapping'), 40);
      };
      loader.onerror = () => img.classList.remove('is-swapping');
      loader.src = data.img;
    }
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab.dataset.aircraft));
    tab.addEventListener('keydown', (e) => {
      const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
      if (!keys.includes(e.key)) return;
      e.preventDefault();
      let next = i;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % tabs.length;
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      tabs[next].focus();
      select(tabs[next].dataset.aircraft);
    });
  });
}

/* ------------------------------------------------------------ route ledger */
document.querySelectorAll('[data-row]').forEach((row) => {
  const btn = row.querySelector('.ledger-row__btn');
  const log = row.querySelector('.ledger-row__log');
  if (!btn || !log) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    log.hidden = open;
    if (!open) {
      log.animate?.(
        [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }],
        { duration: 320, easing: 'cubic-bezier(.16,1,.3,1)' }
      );
    }
  });
});
