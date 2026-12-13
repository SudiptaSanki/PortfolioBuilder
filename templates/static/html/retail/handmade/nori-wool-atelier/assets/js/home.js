/* Nori & Co. — home interactions: the four-band accordion,
   the pour gauge and the dispatch countdown. */
export function initHome() {
  const bands = document.querySelector('.bands');
  if (bands) {
    const items = Array.from(bands.querySelectorAll('.band'));
    const hits = items.map((b) => b.querySelector('[data-band-hit]'));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 1;

    function activate(n, focus) {
      if (n === current) return;
      current = n;
      bands.dataset.active = String(n);
      items.forEach((band, i) => {
        const on = i + 1 === n;
        band.classList.toggle('is-active', on);
        const hit = hits[i];
        hit.setAttribute('aria-expanded', on ? 'true' : 'false');
      });
      if (focus) hits[n - 1].focus({ preventScroll: true });
    }

    hits.forEach((hit, i) => {
      hit.addEventListener('click', () => activate(i + 1, false));
      hit.addEventListener('keydown', (e) => {
        let n = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % items.length + 1;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i + items.length - 1) % items.length + 1;
        else if (e.key === 'Home') n = 1;
        else if (e.key === 'End') n = items.length;
        if (n !== null) { e.preventDefault(); activate(n, true); }
      });
      hit.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover:hover) and (min-width:1081px)').matches && !reduce) {
          clearTimeout(hit._t);
          hit._t = setTimeout(() => activate(i + 1, false), 110);
        }
      });
      hit.addEventListener('mouseleave', () => clearTimeout(hit._t));
      hit.addEventListener('focus', () => {
        if (!reduce && hit.matches(':focus-visible')) activate(i + 1, false);
      });
    });
  }

  /* ---------- the gauge pours as you scroll ---------- */
  const section = document.getElementById('dispatch');
  const fill = document.getElementById('gaugeFill');
  const num = document.getElementById('gaugeNum');
  const gauge = document.getElementById('gauge');
  if (section && fill && num) {
    const ARC = 707;           // 270° of a 150-radius circle
    const TARGET = 28;
    fill.setAttribute('stroke-dasharray', ARC + ' 300');
    fill.setAttribute('stroke-dashoffset', String(ARC));

    // ticks around the dial
    const ticks = document.getElementById('gaugeTicks');
    if (ticks) {
      let out = '';
      for (let i = 0; i <= 40; i++) {
        const a = (135 + (i / 40) * 270) * Math.PI / 180;
        const major = i % 5 === 0;
        const r1 = major ? 170 : 176;
        const r2 = 182;
        out += `<line x1="${200 + Math.cos(a) * r1}" y1="${200 + Math.sin(a) * r1}" x2="${200 + Math.cos(a) * r2}" y2="${200 + Math.sin(a) * r2}" class="${major ? 'major' : ''}"/>`;
      }
      ticks.innerHTML = out;
    }

    let shown = 0, raf = null, target = 0;
    function paint() {
      shown += (target - shown) * 0.18;
      if (Math.abs(target - shown) < 0.02) shown = target;
      num.textContent = Math.round(shown);
      fill.setAttribute('stroke-dashoffset', String(ARC * (1 - shown / 40)));
      if (shown !== target) raf = requestAnimationFrame(paint);
      else raf = null;
    }
    function onScroll() {
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = r.height + vh * 0.5;
      const p = Math.min(1, Math.max(0, (vh * 0.92 - r.top) / span));
      target = Math.round(p * TARGET);
      if (gauge) gauge.setAttribute('aria-label', `Edition gauge: ${target} of 40 places reserved`);
      if (!raf) raf = requestAnimationFrame(paint);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }

  /* ---------- countdown to the close of the list ---------- */
  const box = document.getElementById('countdown');
  if (box) {
    const target = new Date('2026-12-20T18:00:00+01:00').getTime();
    const dd = document.getElementById('cdD'), hh = document.getElementById('cdH');
    const mm = document.getElementById('cdM'), ss = document.getElementById('cdS');
    function tick() {
      const left = Math.max(0, target - Date.now());
      const s = Math.floor(left / 1000);
      const d = Math.floor(s / 86400);
      const h = Math.floor((s % 86400) / 3600);
      const m = Math.floor((s % 3600) / 60);
      const sec = s % 60;
      dd.textContent = String(d).padStart(2, '0');
      hh.textContent = String(h).padStart(2, '0');
      mm.textContent = String(m).padStart(2, '0');
      ss.textContent = String(sec).padStart(2, '0');
      box.setAttribute('aria-label', `List closes in ${d} days, ${h} hours and ${m} minutes`);
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- a small welcome when the shelf is first seen ---------- */
  const shelf = document.querySelector('.shelf');
  if (shelf && 'IntersectionObserver' in window) {
    const once = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          once.disconnect();
          if (!sessionStorage.getItem('nori-shelf-seen')) {
            sessionStorage.setItem('nori-shelf-seen', '1');
            if (window.noriToast) {
              window.noriToast('The shelf, still warm', 'Three pieces left from the November batch. New work is added on Thursdays.', 'info');
            }
          }
        }
      });
    }, { threshold: 0.28 });
    once.observe(shelf);
  }
}
