/* Sora Takagi — shared behaviour: header, drawer, clock, reveals, ledger, archive, exploded view, inquiry form. */

(() => {
  const root = document.documentElement;
  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem('sora:' + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem('sora:' + key, JSON.stringify(value)); } catch { /* private mode */ }
    }
  };

  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const storedMotion = store.get('motion', null);
  const motionOn = storedMotion === null ? !media.matches : storedMotion;
  root.dataset.motion = motionOn ? 'on' : 'off';
  root.dataset.boil = store.get('boil', true) ? 'on' : 'off';

  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const short = (fn, ms = 0) => setTimeout(fn, motionOn ? ms : 0);

  /* header state */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* drawer */
  const burger = document.querySelector('.burger');
  const drawer = document.getElementById('drawer');
  if (burger && drawer) {
    drawer.hidden = false;
    const setOpen = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      drawer.classList.toggle('is-open', open);
      drawer.style.visibility = open ? 'visible' : 'hidden';
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) drawer.querySelector('a')?.focus({ preventScroll: true });
    };
    setOpen(false);
    burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
    drawer.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        burger.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && burger.getAttribute('aria-expanded') === 'true') setOpen(false);
    });
  }

  /* Kyoto clock */
  const clockFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit', hour12: false });
  const tickClock = () => {
    const t = clockFmt.format(new Date());
    document.querySelectorAll('[data-clock]').forEach((el) => { el.textContent = t; });
  };
  if (document.querySelector('[data-clock]')) {
    tickClock();
    setInterval(tickClock, 20000);
  }

  /* scroll reveals */
  const revealEls = document.querySelectorAll('.reveal:not(.is-in)');
  if (revealEls.length) {
    if (!motionOn || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* ---------- artwork ---------- */
  const art = (kind) => {
    const P = '#151026', M = '#2EE59D', C = '#FF5A36', K = '#F2F4F0';
    const wrap = (bg, inner) => `<svg viewBox="0 0 400 300" role="presentation" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="${bg}"/>${inner}</svg>`;
    const iris = Array.from({ length: 7 }, (_, i) => {
      const a = (i / 7) * Math.PI * 2;
      const x = 200 + Math.cos(a) * 58, y = 150 + Math.sin(a) * 58;
      return `<polygon points="${x},${y} ${x + Math.cos(a + 0.9) * 66},${y + Math.sin(a + 0.9) * 66} ${x + Math.cos(a + 1.8) * 66},${y + Math.sin(a + 1.8) * 66}" fill="${M}" opacity="${0.22 + i * 0.09}"/>`;
    }).join('');
    switch (kind) {
      case 'kaiso':
        return wrap('#191231', `${iris}<circle cx="200" cy="150" r="92" fill="none" stroke="${K}" stroke-width="1.4" opacity="0.5"/><circle cx="200" cy="150" r="34" fill="${P}" stroke="${M}" stroke-width="1.4"/><circle cx="200" cy="150" r="9" fill="${C}"/><path d="M36 258h74" stroke="${K}" stroke-width="1.2" opacity="0.45"/><path d="M290 42h74" stroke="${K}" stroke-width="1.2" opacity="0.45"/>`);
      case 'yugure':
        return wrap('#221a3a', `<g transform="rotate(-6 200 150)"><rect x="92" y="52" width="216" height="196" rx="3" fill="${K}" opacity="0.12"/><rect x="80" y="64" width="216" height="196" rx="3" fill="${K}" opacity="0.18"/><rect x="68" y="76" width="216" height="196" rx="3" fill="#F2F4F0"/></g><g fill="${P}"><rect x="96" y="104" width="86" height="5" rx="2"/><rect x="96" y="120" width="140" height="3" rx="1.5" opacity="0.35"/><rect x="96" y="146" width="160" height="3" rx="1.5" opacity="0.22"/><rect x="96" y="160" width="120" height="3" rx="1.5" opacity="0.22"/><rect x="96" y="174" width="150" height="3" rx="1.5" opacity="0.22"/></g><circle cx="246" cy="228" r="26" fill="none" stroke="${C}" stroke-width="2"/><path d="M236 228h20M246 218v20" stroke="${C}" stroke-width="2"/>`);
      case 'loopline': {
        let bars = '';
        const h = [22, 48, 70, 36, 88, 54, 30, 66, 96, 44, 28, 74, 58, 34, 80, 52, 26, 62, 90, 40, 30, 68, 46, 24];
        h.forEach((v, i) => { bars += `<rect x="${44 + i * 13}" y="${150 - v / 2}" width="6" height="${v}" rx="2" fill="${M}" opacity="${0.45 + (i % 5) * 0.11}"/>`; });
        return wrap('#191231', `${bars}<line x1="222" y1="58" x2="222" y2="242" stroke="${C}" stroke-width="1.6"/><circle cx="222" cy="58" r="4" fill="${C}"/><path d="M44 250h312" stroke="${K}" stroke-width="1" opacity="0.25"/>`);
      }
      case 'mori':
        return wrap('#F2F4F0', `<path d="M-10 236C60 236 74 150 142 132s92 54 156 22 76-84 122-96" fill="none" stroke="${P}" stroke-width="1.6"/><path d="M-10 262C64 262 84 186 150 172s86 44 150 14 72-66 120-74" fill="none" stroke="${P}" stroke-width="1.2" opacity="0.35"/><circle cx="142" cy="132" r="7" fill="${C}"/><circle cx="298" cy="154" r="5" fill="${P}"/><rect x="36" y="44" width="132" height="10" fill="${P}"/><rect x="36" y="62" width="72" height="6" fill="${P}" opacity="0.35"/>`);
      case 'hana':
        return wrap('#2EE59D', `<rect x="48" y="36" width="176" height="228" rx="4" fill="#F2F4F0"/><g fill="${P}"><rect x="70" y="66" width="96" height="6" rx="2"/><rect x="70" y="92" width="132" height="3" rx="1.5" opacity="0.4"/><rect x="70" y="106" width="118" height="3" rx="1.5" opacity="0.4"/><rect x="70" y="120" width="128" height="3" rx="1.5" opacity="0.4"/><rect x="70" y="150" width="64" height="3" rx="1.5" opacity="0.4"/><rect x="70" y="164" width="100" height="3" rx="1.5" opacity="0.4"/></g><circle cx="288" cy="196" r="52" fill="none" stroke="${C}" stroke-width="2.4"/><circle cx="288" cy="196" r="40" fill="none" stroke="${C}" stroke-width="1" opacity="0.6"/><path d="M268 196l14 14 26-30" fill="none" stroke="${C}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`);
      case 'aperture': {
        const blades = Array.from({ length: 7 }, (_, i) => {
          const a = (i / 7) * Math.PI * 2;
          const x = 200 + Math.cos(a) * 26, y = 150 + Math.sin(a) * 26;
          return `<polygon points="${x},${y} ${x + Math.cos(a + 1.15) * 86},${y + Math.sin(a + 1.15) * 86} ${x + Math.cos(a + 1.9) * 92},${y + Math.sin(a + 1.9) * 92}" fill="#2EE59D" opacity="${0.16 + i * 0.1}"/>`;
        }).join('');
        return wrap('#171129', `${blades}<circle cx="200" cy="150" r="96" fill="none" stroke="${K}" stroke-width="1.4" opacity="0.55"/><circle cx="200" cy="150" r="26" fill="#171129" stroke="${C}" stroke-width="1.6"/><path d="M24 268h96" stroke="${K}" stroke-width="1.2" opacity="0.4"/>`);
      }
      case 'ferry':
        return wrap('#F2F4F0', `<rect x="0" y="196" width="400" height="104" fill="#151026"/><circle cx="200" cy="150" r="58" fill="#151026"/><circle cx="200" cy="150" r="58" fill="none" stroke="${C}" stroke-width="2"/><path d="M100 196h200M60 222h280M20 248h360" stroke="#F2F4F0" stroke-width="1.4" opacity="0.5"/><rect x="36" y="40" width="104" height="8" fill="#151026"/><rect x="36" y="56" width="62" height="6" fill="#151026" opacity="0.4"/>`);
      case 'type':
        return wrap('#151026', `<text x="200" y="214" font-family="Switzer, sans-serif" font-size="230" font-weight="500" fill="#F2F4F0" text-anchor="middle">Aa</text><text x="330" y="96" font-family="Switzer, sans-serif" font-size="64" font-weight="700" fill="${M}">Aa</text><text x="60" y="96" font-family="Switzer, sans-serif" font-size="64" font-weight="400" fill="${C}">Aa</text><path d="M40 250h320" stroke="#F2F4F0" stroke-width="1" opacity="0.2"/>`);
      case 'radio':
        return wrap('#191231', `<g fill="none" stroke="#2EE59D"><circle cx="200" cy="150" r="30" stroke-width="2"/><circle cx="200" cy="150" r="58" stroke-width="1.6" opacity="0.7"/><circle cx="200" cy="150" r="86" stroke-width="1.4" opacity="0.45"/><circle cx="200" cy="150" r="114" stroke-width="1.2" opacity="0.25"/></g><circle cx="200" cy="150" r="8" fill="${C}"/><path d="M44 268h80" stroke="#F2F4F0" stroke-width="1.2" opacity="0.4"/>`);
      case 'kite':
        return wrap('#F2F4F0', `<polygon points="170,60 268,140 176,232 116,140" fill="#151026"/><polygon points="170,60 268,140 176,232" fill="${M}"/><path d="M176 232C150 258 120 262 92 250" fill="none" stroke="${C}" stroke-width="2"/><circle cx="176" cy="150" r="7" fill="#FF5A36"/>`);
      case 'video':
        return wrap('#221a3a', `<g fill="none" stroke="#F2F4F0" stroke-width="1" opacity="0.35"><rect x="40" y="106" width="320" height="88"/><path d="M40 120h320M40 180h320"/></g><g fill="#F2F4F0" opacity="0.5"><rect x="52" y="112" width="10" height="8"/><rect x="86" y="112" width="10" height="8"/><rect x="120" y="112" width="10" height="8"/><rect x="154" y="112" width="10" height="8"/><rect x="52" y="182" width="10" height="8"/><rect x="86" y="182" width="10" height="8"/><rect x="120" y="182" width="10" height="8"/><rect x="154" y="182" width="10" height="8"/></g><path d="M186 128l44 22-44 22z" fill="${M}"/><rect x="254" y="128" width="76" height="6" fill="${C}"/><rect x="254" y="144" width="52" height="4" fill="#F2F4F0" opacity="0.45"/>`);
      case 'tide':
        return wrap('#151026', `<path d="M0 190c48-42 92-42 140 0s92 42 140 0 88-42 120 0" fill="none" stroke="${M}" stroke-width="2"/><path d="M0 216c48-42 92-42 140 0s92 42 140 0 88-42 120 0" fill="none" stroke="${M}" stroke-width="1.2" opacity="0.45"/><path d="M0 164c48-42 92-42 140 0s92 42 140 0 88-42 120 0" fill="none" stroke="${M}" stroke-width="1.2" opacity="0.25"/><circle cx="300" cy="76" r="26" fill="none" stroke="${C}" stroke-width="2"/><path d="M288 76h24M300 64v24" stroke="${C}" stroke-width="1.6"/>`);
      default:
        return wrap('#1d1636', `<circle cx="200" cy="150" r="70" fill="none" stroke="${M}" stroke-width="2"/>`);
    }
  };
  window.__soraArt = art;

  /* ledger preview + expand */
  const ledger = document.querySelector('[data-ledger]');
  if (ledger) {
    let preview = null;
    let raf = 0;
    if (window.innerWidth > 900) {
      preview = document.createElement('div');
      preview.className = 'ledger-preview';
      preview.innerHTML = '<div class="ledger-preview__frame"></div><div class="ledger-preview__cap"><span></span><span></span></div>';
      document.body.appendChild(preview);
    }
    const frame = preview?.querySelector('.ledger-preview__frame');
    const capA = preview?.querySelectorAll('.ledger-preview__cap span');

    let tx = 0, ty = 0, cx = 0, cy = 0;
    const loop = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      if (preview) preview.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${preview.classList.contains('is-live') ? 1 : 0.96})`;
      raf = requestAnimationFrame(loop);
    };

    const rows = ledger.querySelectorAll('.ledger__row');
    rows.forEach((row) => {
      if (preview) {
        row.addEventListener('pointerenter', (e) => {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          frame.innerHTML = art(row.dataset.art);
          capA[0].textContent = row.dataset.caption || '';
          capA[1].textContent = row.querySelector('.ledger__year')?.textContent || '';
          tx = cx = e.clientX;
          ty = cy = e.clientY;
          preview.classList.add('is-live');
          if (!raf) loop();
        });
        row.addEventListener('pointermove', (e) => {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          tx = e.clientX + 210;
          ty = e.clientY;
        });
        row.addEventListener('pointerleave', (e) => {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          preview.classList.remove('is-live');
          cancelAnimationFrame(raf);
          raf = 0;
        });
      }
      const toggle = () => {
        const open = row.getAttribute('aria-expanded') === 'true';
        rows.forEach((other) => {
          other.setAttribute('aria-expanded', 'false');
          other.classList.remove('is-open');
        });
        row.setAttribute('aria-expanded', String(!open));
        row.classList.toggle('is-open', !open);
      };
      row.addEventListener('click', toggle);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
    });
  }

  /* archive filters + expansion */
  const archive = document.querySelector('[data-archive]');
  if (archive) {
    const rows = [...archive.querySelectorAll('.archive__row')];
    const filters = [...document.querySelectorAll('.filter')];
    const empty = archive.querySelector('.archive__empty');

    const apply = (key) => {
      let shown = 0;
      rows.forEach((row, i) => {
        const match = key === 'all' || (row.dataset.cats || '').split(' ').includes(key);
        row.classList.toggle('is-out', !match);
        if (!match) { row.classList.remove('is-open'); row.setAttribute('aria-expanded', 'false'); }
        if (match) {
          shown += 1;
          if (motionOn) {
            row.style.opacity = '0';
            row.style.transform = 'translateY(8px)';
            setTimeout(() => { row.style.opacity = '1'; row.style.transform = 'none'; }, 30 + i * 26);
          }
        }
      });
      if (empty) empty.style.display = shown ? 'none' : 'block';
      filters.forEach((f) => f.setAttribute('aria-pressed', String(f.dataset.filter === key)));
    };

    filters.forEach((f) => f.addEventListener('click', () => apply(f.dataset.filter)));

    rows.forEach((row) => {
      const toggle = () => {
        const open = row.getAttribute('aria-expanded') === 'true';
        rows.forEach((other) => { other.setAttribute('aria-expanded', 'false'); other.classList.remove('is-open'); });
        row.setAttribute('aria-expanded', String(!open));
        row.classList.toggle('is-open', !open);
        const holder = row.querySelector('.art-frame');
        if (!open && holder && !holder.dataset.filled) {
          holder.innerHTML = art(row.dataset.art);
          holder.dataset.filled = '1';
        }
      };
      row.addEventListener('click', toggle);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
    });
  }

  /* exploded view */
  document.querySelectorAll('[data-explode]').forEach((block) => {
    const input = block.querySelector('input[type="range"]');
    const out = block.querySelector('output');
    const stage = block.querySelector('.explode__stage');
    const inner = block.querySelector('.explode__inner');
    if (!input) return;
    const paint = () => {
      const v = Number(input.value);
      block.style.setProperty('--sep', (v * 1.25).toFixed(1) + 'px');
      block.style.setProperty('--ratio', (v / 100).toFixed(3));
      block.classList.toggle('is-separated', v > 14);
      if (out) out.textContent = v + '%';
    };
    input.addEventListener('input', paint);
    paint();
    stage?.addEventListener('pointermove', (e) => {
      if (!fine.matches || !motionOn) return;
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      inner.style.setProperty('--turn', (px * 9).toFixed(2));
      inner.style.setProperty('--tilt', (-py * 7).toFixed(2));
    });
    stage?.addEventListener('pointerleave', () => {
      if (!inner) return;
      inner.style.setProperty('--turn', '0');
      inner.style.setProperty('--tilt', '0');
    });
  });

  /* inquiry form */
  const form = document.querySelector('form.inquiry');
  if (form) {
    const success = document.querySelector('.form-success');
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const checks = {
      name: (v) => v.trim().length > 1 || 'A name, so the reply is not addressed to nobody.',
      email: (v) => email.test(v.trim()) || 'That address is missing something. Check the part after the @.',
      kind: (v) => v !== '' || 'Pick the closest kind of work.',
      message: (v) => v.trim().length > 12 || 'A sentence or two about the project is enough to start.'
    };
    const fieldOf = (input) => input.closest('.field');
    const validate = (input) => {
      const test = checks[input.name];
      if (!test) return true;
      const result = test(input.value);
      const ok = result === true;
      fieldOf(input).classList.toggle('is-invalid', !ok);
      fieldOf(input).querySelector('.field__error').textContent = ok ? '' : result;
      input.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    form.querySelectorAll('input, select, textarea').forEach((input) => {
      input.addEventListener('blur', () => validate(input));
      input.addEventListener('input', () => {
        if (fieldOf(input).classList.contains('is-invalid')) validate(input);
      });
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = [...form.querySelectorAll('input, select, textarea')];
      const ok = inputs.map(validate).every(Boolean);
      if (!ok) {
        const firstBad = form.querySelector('.is-invalid input, .is-invalid select, .is-invalid textarea');
        firstBad?.focus();
        return;
      }
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending';
      setTimeout(() => {
        form.hidden = true;
        success.hidden = false;
        success.classList.add('is-shown');
        success.querySelector('h3')?.setAttribute('tabindex', '-1');
        success.querySelector('h3')?.focus({ preventScroll: true });
      }, 900);
    });
    document.querySelector('[data-copy-email]')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      try {
        await navigator.clipboard.writeText('studio@soratakagi.jp');
        btn.textContent = 'Copied';
      } catch {
        btn.textContent = 'studio@soratakagi.jp';
      }
      setTimeout(() => { btn.textContent = 'Copy the address'; }, 2000);
    });
  }

  /* line boil: redraw the sketch turbulence at 8fps, like a hand-drawn sequence */
  const boilFilter = document.querySelector('feTurbulence[data-seed]');
  if (boilFilter) {
    let frame = 0;
    setInterval(() => {
      if (root.dataset.boil !== 'on' || root.dataset.motion !== 'on') return;
      frame = (frame + 1) % 8;
      boilFilter.setAttribute('seed', String(frame * 13 + 3));
    }, 125);
  }

  const buildBlades = (el, cx, cy, outer, inner, count = 7, stroke = '#2EE59D') => {
    if (!el) return;
    let markup = '';
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * Math.PI * 2;
      const p1 = [cx + Math.cos(a) * inner, cy + Math.sin(a) * inner];
      const p2 = [cx + Math.cos(a + 1.12) * outer, cy + Math.sin(a + 1.12) * outer];
      const p3 = [cx + Math.cos(a + 1.9) * outer, cy + Math.sin(a + 1.9) * outer];
      markup += `<polygon points="${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${p3[0].toFixed(1)},${p3[1].toFixed(1)}" fill="rgba(46,229,157,0.10)" stroke="${stroke}" stroke-width="0.8" stroke-opacity="0.55"/>`;
    }
    el.innerHTML = markup;
  };
  buildBlades(document.getElementById('blades'), 200, 200, 118, 40, 7);
  buildBlades(document.getElementById('aperture-blades'), 0, 0, 52, 16, 6, '#2EE59D');

  window.__soraStore = store;
})();
