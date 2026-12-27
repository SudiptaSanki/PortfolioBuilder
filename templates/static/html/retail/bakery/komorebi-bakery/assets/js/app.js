/* Komorebi Bakery & Mill — shared behaviours
   header state · drawer · village clock · garden ambience · reveal · depth parallax */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- header ---------- */
const header = document.querySelector('[data-header]');
if (header) {
  const solidAt = 18;
  const setSolid = () => {
    const y = window.scrollY;
    header.dataset.solid = y > solidAt ? 'true' : 'false';
  };
  setSolid();
  window.addEventListener('scroll', setSolid, { passive: true });
  if (document.body.dataset.headerScheme === 'dark') header.dataset.scheme = 'dark';
}

/* ---------- drawer ---------- */
(() => {
  const drawer = document.querySelector('[data-drawer]');
  if (!drawer) return;
  const openBtns = document.querySelectorAll('[data-menu-open]');
  const closeBtns = drawer.querySelectorAll('[data-drawer-close]');
  let lastFocus = null;

  const open = () => {
    lastFocus = document.activeElement;
    drawer.dataset.open = 'true';
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    openBtns.forEach(b => b.setAttribute('aria-expanded', 'true'));
    const first = drawer.querySelector('a, button');
    if (first) setTimeout(() => first.focus(), 120);
  };
  const close = () => {
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    openBtns.forEach(b => b.setAttribute('aria-expanded', 'false'));
    if (lastFocus) lastFocus.focus();
  };

  openBtns.forEach(b => b.addEventListener('click', open));
  closeBtns.forEach(b => b.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.dataset.open === 'true') close();
    if (e.key === 'Tab' && drawer.dataset.open === 'true') {
      const f = [...drawer.querySelectorAll('a[href], button:not([disabled])')].filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1080 && drawer.dataset.open === 'true') close();
  });
})();

/* ---------- village clock (the mill keeps Rindle time) ---------- */
(() => {
  const nodes = document.querySelectorAll('[data-clock]');
  if (!nodes.length) return;
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', hour12: false
  });
  const tick = () => {
    const t = fmt.format(new Date());
    nodes.forEach(n => { n.textContent = n.dataset.clock === 'short' ? t : `Rindle ${t}`; });
  };
  tick();
  setInterval(tick, 20000);
})();

/* ---------- garden ambience (Web Audio, off by default) ---------- */
const Ambience = (() => {
  let ctx = null, master = null, started = false, birdTimer = null, wheelTimer = null;
  const makeNoise = () => {
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.2;
    }
    return buf;
  };
  const bird = () => {
    if (!started) return;
    const t0 = ctx.currentTime + Math.random() * 0.4;
    const notes = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < notes; i++) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = t0 + i * (0.09 + Math.random() * 0.07);
      o.type = 'sine';
      const base = 2100 + Math.random() * 1500;
      o.frequency.setValueAtTime(base, t);
      o.frequency.exponentialRampToValueAtTime(base * (1.18 + Math.random() * 0.3), t + 0.05);
      o.frequency.exponentialRampToValueAtTime(base * 0.94, t + 0.11);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05 + Math.random() * 0.03, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g).connect(master);
      o.start(t); o.stop(t + 0.2);
    }
  };
  const wheel = () => {
    if (!started) return;
    const t0 = ctx.currentTime + 0.1;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 900;
    o.type = 'triangle';
    o.frequency.setValueAtTime(150, t0);
    o.frequency.linearRampToValueAtTime(96, t0 + 1.5);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.028, t0 + 0.2);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.9);
    o.connect(g).connect(f).connect(master);
    o.start(t0); o.stop(t0 + 2);
  };
  const scheduleBirds = () => {
    birdTimer = setTimeout(() => { bird(); scheduleBirds(); }, 1600 + Math.random() * 4200);
  };
  const scheduleWheel = () => {
    wheelTimer = setTimeout(() => { wheel(); scheduleWheel(); }, 9000 + Math.random() * 9000);
  };
  const start = () => {
    if (started) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = ctx || new AC();
    if (ctx.state === 'suspended') ctx.resume();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const src = ctx.createBufferSource();
    src.buffer = makeNoise(); src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 720; lp.Q.value = 0.4;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 90;
    const swell = ctx.createGain(); swell.gain.value = 0.5;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.22;
    lfo.connect(lfoGain).connect(swell.gain);
    src.connect(lp).connect(hp).connect(swell).connect(master);
    src.start(); lfo.start();

    master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 1.6);
    started = true;
    scheduleBirds(); scheduleWheel();
  };
  const stop = () => {
    if (!started) return;
    started = false;
    clearTimeout(birdTimer); clearTimeout(wheelTimer);
    if (master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
    }
  };
  return { start, stop, get on() { return started; } };
})();

(() => {
  const btns = document.querySelectorAll('[data-sound]');
  if (!btns.length) return;
  const sync = () => btns.forEach(b => {
    b.setAttribute('aria-pressed', String(Ambience.on));
    const l = b.querySelector('.sound-label');
    if (l && l.dataset.alt) {
      l.textContent = Ambience.on ? l.dataset.alt : l.dataset.base;
    }
  });
  btns.forEach(b => b.addEventListener('click', () => {
    if (Ambience.on) Ambience.stop(); else Ambience.start();
    sync();
    const prompt = document.querySelector('[data-sound-prompt]');
    if (prompt) prompt.dataset.show = 'false';
  }));

  const prompt = document.querySelector('[data-sound-prompt]');
  if (prompt) {
    let dismissed = false;
    try { dismissed = localStorage.getItem('komorebi-sound') === 'dismissed'; } catch (e) {}
    let autoHide = null;
    if (!dismissed && !reduced) {
      setTimeout(() => {
        prompt.dataset.show = 'true';
        autoHide = setTimeout(() => { prompt.dataset.show = 'false'; }, 15000);
      }, 6000);
    }
    prompt.addEventListener('pointerenter', () => clearTimeout(autoHide));
    const hide = () => { prompt.dataset.show = 'false'; try { localStorage.setItem('komorebi-sound', 'dismissed'); } catch (e) {} };
    prompt.querySelectorAll('[data-prompt-close]').forEach(b => b.addEventListener('click', hide));
    const yes = prompt.querySelector('[data-prompt-play]');
    if (yes) yes.addEventListener('click', () => { Ambience.start(); sync(); hide(); });
  }
})();

/* ---------- reveal ---------- */
(() => {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;
  if (reduced || !('IntersectionObserver' in window)) {
    els.forEach(e => e.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  els.forEach(e => io.observe(e));
})();

/* ---------- pointer + scroll depth parallax ---------- */
(() => {
  const scopes = document.querySelectorAll('[data-depth-scope]');
  if (!scopes.length || reduced) return;
  const plane = (el, dx, dy, amt) => {
    el.style.transform = `translate3d(${(dx * amt).toFixed(2)}px,${(dy * amt).toFixed(2)}px,0)`;
  };
  scopes.forEach(scope => {
    const layers = [...scope.querySelectorAll('[data-depth]')].map(el => ({
      el, amt: parseFloat(el.dataset.depth || '0')
    }));
    if (!layers.length) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null, scrollY = 0, scrollT = 0;
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      scrollT += (scrollY - scrollT) * 0.09;
      layers.forEach(({ el, amt }) => {
        const sx = cx * amt * 26;
        const sy = cy * amt * 26 + scrollT * amt * -0.32;
        el.style.transform = `translate3d(${sx.toFixed(2)}px,${sy.toFixed(2)}px,0)`;
      });
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001 || Math.abs(scrollY - scrollT) > 0.05) {
        raf = requestAnimationFrame(loop);
      } else { raf = null; }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    scope.addEventListener('pointermove', (e) => {
      const r = scope.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      kick();
    });
    scope.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });
    window.addEventListener('scroll', () => {
      scrollY = Math.min(window.scrollY, 900);
      kick();
    }, { passive: true });
  });
})();

/* ---------- panorama drift ---------- */
(() => {
  const bands = document.querySelectorAll('[data-pan-drift]');
  if (!bands.length || reduced) return;
  let raf = null;
  const update = () => {
    raf = null;
    bands.forEach(b => {
      const r = b.parentElement.getBoundingClientRect();
      const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      b.style.transform = `translate3d(0,${(p * -46).toFixed(1)}px,0)`;
    });
  };
  window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  update();
})();

/* ---------- footer year ---------- */
document.querySelectorAll('[data-year]').forEach(n => { n.textContent = new Date().getFullYear(); });

/* ---------- generic modal helpers (used by the pre-order flow) ---------- */
window.KomoModal = (() => {
  let active = null, lastFocus = null;
  const open = (el) => {
    if (active) close();
    active = el; lastFocus = document.activeElement;
    el.dataset.open = 'true';
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const f = el.querySelector('[data-autofocus], input, select, button');
    if (f) setTimeout(() => f.focus(), 140);
  };
  const close = () => {
    if (!active) return;
    active.dataset.open = 'false';
    active.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
    active = null;
  };
  document.addEventListener('keydown', (e) => {
    if (!active) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const f = [...active.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select, textarea')]
        .filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  return { open, close, get el() { return active; } };
})();
