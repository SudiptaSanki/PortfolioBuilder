/* Solstice Arcade — shared shell: header, drawer, reveals, chiptune, toasts */
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
export const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

/* ---------- header ---------- */
const header = $('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- drawer ---------- */
const drawer = $('[data-drawer]');
const menuBtn = $('[data-menu-open]');
const menuClose = $('[data-menu-close]');
let lastFocus = null;

function openDrawer() {
  if (!drawer) return;
  lastFocus = document.activeElement;
  drawer.dataset.open = 'true';
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('drawer-open');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  (drawer.querySelector('.drawer-link') || drawer.querySelector('button'))?.focus();
}
function closeDrawer() {
  if (!drawer) return;
  drawer.dataset.open = 'false';
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('drawer-open');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  lastFocus?.focus?.();
}
menuBtn?.addEventListener('click', openDrawer);
menuClose?.addEventListener('click', closeDrawer);
drawer?.addEventListener('click', (e) => {
  if (e.target.closest('a')) closeDrawer();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer?.dataset.open === 'true') closeDrawer();
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 720 && drawer?.dataset.open === 'true') closeDrawer();
});

/* ---------- reveal on scroll ---------- */
const reveals = $$('.reveal');
if (reveals.length) {
  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    reveals.forEach((el) => io.observe(el));
  }
}

/* ---------- chiptune chime ---------- */
export const Sound = (() => {
  let ctx = null;
  let master = null;
  let enabled = sessionStorage.getItem('sa-sound') === 'on';
  const btn = $('[data-sound]');

  function paint() {
    if (!btn) return;
    btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    btn.setAttribute('aria-label', enabled ? 'Chiptune chime is on. Turn it off' : 'Turn the chiptune chime on');
    const label = btn.querySelector('.sb-label');
    if (label) label.textContent = enabled ? 'Sound on' : 'Sound off';
  }

  function boot() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.045;
    master.connect(ctx.destination);
    return ctx;
  }

  function blip(freq, at, dur, type = 'square', gain = 1) {
    if (!ctx) return;
    const t = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  return {
    get enabled() { return enabled; },
    paint,
    set on(v) {
      enabled = !!v;
      sessionStorage.setItem('sa-sound', enabled ? 'on' : 'off');
      paint();
    },
    async unlock() {
      const c = boot();
      if (c && c.state === 'suspended') await c.resume();
    },
    chime(kind = 'pick') {
      if (!enabled) return;
      boot();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();
      const sets = {
        pick: [[523.25, 0, 0.10], [783.99, 0.055, 0.12], [1046.5, 0.11, 0.16]],
        unlock: [[659.25, 0, 0.09], [880, 0.06, 0.09], [1174.66, 0.12, 0.18], [1567.98, 0.2, 0.22]],
        step: [[440, 0, 0.07], [587.33, 0.05, 0.1]],
        power: [[110, 0, 0.16], [220, 0.04, 0.2], [330, 0.1, 0.24]]
      };
      (sets[kind] || sets.pick).forEach(([f, at, d]) => blip(f, at, d, kind === 'power' ? 'triangle' : 'square', kind === 'power' ? 1.4 : 1));
    },
    async toggle() {
      this.on = !enabled;
      if (enabled) {
        await this.unlock();
        this.chime('unlock');
      }
    }
  };
})();

if (Sound && document.querySelector('[data-sound]')) {
  Sound.paint();
  document.querySelector('[data-sound]').addEventListener('click', () => Sound.toggle());
}

/* ---------- toasts ---------- */
let toastRegion = null;
export function toast(title, sub = '', kind = 'info', ms = 5200) {
  if (!toastRegion) {
    toastRegion = document.createElement('div');
    toastRegion.className = 'toast-region';
    toastRegion.setAttribute('role', 'status');
    toastRegion.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastRegion);
  }
  const el = document.createElement('div');
  el.className = 'toast';
  el.dataset.kind = kind;
  const ico = kind === 'trophy' ? '★' : kind === 'step' ? '›' : '◆';
  el.innerHTML = `<span class="toast-ico" aria-hidden="true">${ico}</span>
    <span class="toast-body"><b></b><span></span></span>
    <button class="toast-x" type="button" aria-label="Dismiss notification">✕</button>`;
  el.querySelector('b').textContent = title;
  el.querySelector('.toast-body span').textContent = sub;
  if (window.innerWidth <= 720) {
    while (toastRegion.firstElementChild) toastRegion.firstElementChild.remove();
  }
  toastRegion.appendChild(el);
  while (toastRegion.children.length > 3) toastRegion.firstElementChild.remove();
  requestAnimationFrame(() => { el.dataset.show = 'true'; });
  const close = () => {
    el.dataset.show = 'false';
    setTimeout(() => el.remove(), 350);
  };
  el.querySelector('.toast-x').addEventListener('click', close);
  if (ms) setTimeout(close, ms);
  return el;
}

/* ---------- misc ---------- */
export function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  return Promise.reject(new Error('no clipboard'));
}

export const fmt = (n) => new Intl.NumberFormat('en-US').format(n);
