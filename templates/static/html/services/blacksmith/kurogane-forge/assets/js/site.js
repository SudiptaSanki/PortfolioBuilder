/* Kurogane Forge — shared shell: header, drawer, reveals, toasts, tips, audio */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* header stuck state */
const bar = $('.bar');
if (bar) {
  const onScroll = () => bar.classList.toggle('is-stuck', window.scrollY > 24);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
}

/* full-screen drawer */
const drawer = $('[data-drawer]');
const openBtn = $('[data-menu-open]');

function focusables(root) {
  return $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', root)
    .filter((el) => el.offsetParent !== null || el === document.activeElement);
}

function setDrawer(open) {
  if (!drawer) return;
  drawer.dataset.open = open ? 'true' : 'false';
  drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  document.body.classList.toggle('is-locked', open);
  if (open) {
    const f = focusables(drawer);
    (f[0] || drawer).focus();
  } else if (openBtn) {
    openBtn.focus();
  }
}

if (drawer) {
  drawer.setAttribute('aria-hidden', drawer.dataset.open === 'true' ? 'false' : 'true');
  if (openBtn) {
    openBtn.addEventListener('click', () => setDrawer(true));
  }
  $$('[data-menu-close]', drawer).forEach((b) => b.addEventListener('click', () => setDrawer(false)));
  $$('a', drawer).forEach((a) => a.addEventListener('click', () => setDrawer(false)));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.dataset.open === 'true') setDrawer(false);
    if (e.key === 'Tab' && drawer.dataset.open === 'true') {
      const f = focusables(drawer);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  addEventListener('resize', () => {
    if (innerWidth >= 900 && drawer.dataset.open === 'true') setDrawer(false);
  });
}

/* reveal on intersection, fails open */
const reveals = $$('[data-reveal]');
if (reveals.length) {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveals.forEach((el) => { el.dataset.shown = 'true'; });
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.dataset.shown = 'true';
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
    setTimeout(() => reveals.forEach((el) => { el.dataset.shown = 'true'; }), 3200);
  }
}

/* toasts */
export function makeToast(host, { k = 'Forge log', title, detail, life = 6500 }) {
  if (!host) return null;
  const el = document.createElement('div');
  el.className = 'toast';
  el.dataset.in = 'false';
  el.innerHTML = `
    <span class="toast__k"></span>
    <strong class="toast__t"></strong>
    <span class="toast__d"></span>
    <button class="toast__x" type="button" aria-label="Dismiss alert">
      <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.4" fill="none"/></svg>
    </button>
    <span class="toast__bar" aria-hidden="true"></span>`;
  el.querySelector('.toast__k').textContent = k;
  el.querySelector('.toast__t').textContent = title;
  el.querySelector('.toast__d').textContent = detail || '';
  const live = Array.from(host.children).filter((t) => t.dataset.in !== 'gone');
  while (live.length >= 2) {
    const oldest = live.shift();
    oldest.dataset.in = 'false';
    setTimeout(() => oldest.remove(), 340);
  }
  host.appendChild(el);
  requestAnimationFrame(() => { el.dataset.in = 'true'; });

  const barEl = el.querySelector('.toast__bar');
  let remaining = life;
  let started = performance.now();
  let timer = null;
  let paused = false;

  const tick = () => {
    if (paused) return;
    const now = performance.now();
    remaining -= now - started;
    started = now;
    barEl.style.transform = `scaleX(${Math.max(0, remaining / life)})`;
    if (remaining <= 0) close();
    else timer = setTimeout(tick, 90);
  };
  const pause = () => { paused = true; clearTimeout(timer); };
  const resume = () => { if (paused && remaining > 0) { paused = false; started = performance.now(); timer = setTimeout(tick, 60); } };

  function close() {
    clearTimeout(timer);
    el.dataset.in = 'false';
    setTimeout(() => el.remove(), 320);
  }

  el.addEventListener('mouseenter', pause);
  el.addEventListener('mouseleave', resume);
  el.addEventListener('focusin', pause);
  el.addEventListener('focusout', resume);
  el.querySelector('.toast__x').addEventListener('click', close);
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : resume()));

  barEl.style.transform = 'scaleX(1)';
  timer = setTimeout(tick, 60);
  return { el, close };
}

/* tooltip on hover/focus, one at a time, instant after the first */
let tipEl = null;
let tipOwner = null;
let tipSeen = false;

function ensureTip() {
  if (!tipEl) {
    tipEl = document.createElement('div');
    tipEl.className = 'tip';
    tipEl.setAttribute('role', 'tooltip');
    document.body.appendChild(tipEl);
  }
  return tipEl;
}

function placeTip(anchor) {
  const t = ensureTip();
  const r = anchor.getBoundingClientRect();
  t.style.visibility = 'hidden';
  t.style.left = '0px';
  t.style.top = '0px';
  const w = t.offsetWidth;
  const h = t.offsetHeight;
  let left = r.left + r.width / 2 - w / 2;
  left = Math.max(8, Math.min(left, innerWidth - w - 8));
  let top = r.top - h - 9;
  if (top < 8) top = r.bottom + 9;
  t.style.left = `${left}px`;
  t.style.top = `${top}px`;
  t.style.visibility = '';
}

export function bindTips(root = document) {
  $$('[data-tip]', root).forEach((el) => {
    if (el.dataset.tipBound) return;
    el.dataset.tipBound = '1';
    const show = () => {
      if (tipOwner && tipOwner !== el) hide();
      tipOwner = el;
      const t = ensureTip();
      t.textContent = el.dataset.tip;
      t.dataset.in = 'false';
      placeTip(el);
      t.dataset.in = 'true';
      el.setAttribute('aria-describedby', 'kg-tip');
      t.id = 'kg-tip';
    };
    const hide = () => {
      if (tipOwner !== el) return;
      tipOwner = null;
      if (tipEl) tipEl.dataset.in = 'false';
      el.removeAttribute('aria-describedby');
    };
    el.addEventListener('pointerenter', show);
    el.addEventListener('pointerleave', hide);
    el.addEventListener('focus', show);
    el.addEventListener('blur', hide);
  });
}
bindTips();

addEventListener('scroll', () => { if (tipEl) tipEl.dataset.in = 'false'; }, { passive: true });

/* forge audio — only after an explicit press */
export const forgeAudio = (() => {
  let ctx = null;
  let master = null;
  let rumble = null;
  let enabled = false;

  function build() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);

    // low forge bed: filtered noise, very quiet
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 2.2;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 240;
    const g = ctx.createGain();
    g.gain.value = 0.22;
    src.connect(lp).connect(g).connect(master);
    src.start();
    rumble = { src, g };
    return ctx;
  }

  function chime(heat = 1) {
    if (!ctx || !enabled) return;
    const t = ctx.currentTime;
    const partials = [
      { f: 1180, a: 0.16, d: 0.42, type: 'triangle' },
      { f: 1770, a: 0.09, d: 0.30, type: 'sine' },
      { f: 2630, a: 0.05, d: 0.22, type: 'sine' },
      { f: 3920, a: 0.028, d: 0.15, type: 'sine' }
    ];
    partials.forEach((p, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = p.type;
      o.frequency.value = p.f * (0.96 + heat * 0.08);
      g.gain.setValueAtTime(0, t + i * 0.004);
      g.gain.linearRampToValueAtTime(p.a * 0.9, t + 0.008 + i * 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + p.d + 0.05);
      o.connect(g).connect(master);
      o.start(t + i * 0.004);
      o.stop(t + p.d + 0.12);
    });
    // strike transient
    const n = ctx.createBufferSource();
    const nlen = Math.floor(ctx.sampleRate * 0.09);
    const nb = ctx.createBuffer(1, nlen, ctx.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i = 0; i < nlen; i++) nd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / nlen, 6);
    n.buffer = nb;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2400;
    bp.Q.value = 0.9;
    const ng = ctx.createGain();
    ng.gain.value = 0.14;
    n.connect(bp).connect(ng).connect(master);
    n.start(t);
  }

  return {
    get on() { return enabled; },
    async enable() {
      if (!ctx) build();
      if (!ctx) return false;
      if (ctx.state === 'suspended') await ctx.resume();
      enabled = true;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.5, ctx.currentTime, 0.4);
      chime(0.6);
      return true;
    },
    disable() {
      enabled = false;
      if (ctx) master.gain.setTargetAtTime(0.0, ctx.currentTime, 0.25);
    },
    chime,
    suspend() { if (ctx && ctx.state === 'running') ctx.suspend(); },
    resume() { if (ctx && ctx.state === 'suspended' && enabled) ctx.resume(); }
  };
})();

document.addEventListener('visibilitychange', () => {
  if (document.hidden) forgeAudio.suspend();
  else forgeAudio.resume();
});

/* sound toggle buttons (any page) */
$$('[data-sound-toggle]').forEach((btn) => {
  const lbl = btn.querySelector('[data-sound-label]');
  const set = (on) => {
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (lbl) lbl.textContent = on ? 'Sound on' : 'Sound off';
    btn.setAttribute('aria-label', on ? 'Turn forge sound off' : 'Turn forge sound on');
  };
  set(false);
  btn.addEventListener('click', async () => {
    if (forgeAudio.on) { forgeAudio.disable(); set(false); }
    else { const ok = await forgeAudio.enable(); set(ok); }
  });
});

/* footer year */
$$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
