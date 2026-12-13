/* Kuroshio Acoustics — shared shell
   navigation drawer, reveal, toasts, tooltips, popover, sound engine, clock. */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const pad = (n) => String(n).padStart(2, '0');
export const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --------------------------------------------------------------- navigation */
const drawer = $('[data-drawer]');
const backdrop = $('[data-drawer-backdrop]');
let drawerOpenBtn = null;
let lastFocus = null;

const focusables = (root) =>
  $$('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])', root).filter(
    (el) => el.offsetParent !== null
  );

export function closeDrawer() {
  if (!drawer || !drawer.classList.contains('is-open')) return;
  drawer.classList.remove('is-open');
  backdrop?.classList.remove('is-open');
  drawerOpenBtn?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('no-scroll');
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

function openDrawer(btn) {
  if (!drawer) return;
  lastFocus = btn;
  drawerOpenBtn = btn;
  drawer.classList.add('is-open');
  backdrop?.classList.add('is-open');
  btn.setAttribute('aria-expanded', 'true');
  document.body.classList.add('no-scroll');
  const first = focusables(drawer)[0];
  first?.focus({ preventScroll: true });
}

$$('[data-drawer-open]').forEach((btn) => btn.addEventListener('click', () => openDrawer(btn)));
$$('[data-drawer-close]').forEach((btn) => btn.addEventListener('click', closeDrawer));
backdrop?.addEventListener('click', closeDrawer);
$$('[data-drawer] a').forEach((a) => a.addEventListener('click', closeDrawer));
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
    closePopovers();
  }
  if (e.key === 'Tab' && drawer?.classList.contains('is-open')) {
    const items = focusables(drawer);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 980) closeDrawer();
});

/* ---------------------------------------------------------------- the clock */
const clock = $('[data-clock]');
if (clock) {
  const tick = () => {
    const now = new Date();
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tokyo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    clock.textContent = fmt.format(now) + ' JST';
  };
  tick();
  setInterval(tick, 20000);
}

/* ----------------------------------------------------------------- reveal */
const reveals = $$('[data-reveal]');
if (reveals.length) {
  if (REDUCED || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  }
}

/* ----------------------------------------------------------------- toasts */
const toastHost = $('[data-toasts]');
export function toast(title, note = '', tone = 'ok') {
  if (!toastHost) return;
  const el = document.createElement('div');
  el.className = 'toast toast--' + tone;
  el.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><div><b>${title}</b>${note ? `<span>${note}</span>` : ''}</div>`;
  toastHost.append(el);
  while (toastHost.children.length > 3) toastHost.firstElementChild.remove();
  requestAnimationFrame(() => el.classList.add('is-in'));
  setTimeout(() => {
    el.classList.remove('is-in');
    setTimeout(() => el.remove(), 420);
  }, 4200);
}

/* --------------------------------------------------------------- tooltips */
const tip = document.createElement('div');
tip.className = 'tip';
tip.setAttribute('role', 'tooltip');
document.body.append(tip);

function placeTip(target) {
  const r = target.getBoundingClientRect();
  tip.textContent = target.getAttribute('data-tip');
  tip.classList.add('is-on');
  const tw = tip.offsetWidth;
  const th = tip.offsetHeight;
  let x = r.left + r.width / 2 - tw / 2;
  let y = r.top - th - 10;
  if (y < 8) y = r.bottom + 10;
  x = clamp(x, 10, window.innerWidth - tw - 10);
  tip.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
}

$$('[data-tip]').forEach((el) => {
  el.addEventListener('pointerenter', () => placeTip(el));
  el.addEventListener('pointerleave', () => tip.classList.remove('is-on'));
  el.addEventListener('focus', () => placeTip(el));
  el.addEventListener('blur', () => tip.classList.remove('is-on'));
});

/* ---------------------------------------------------------------- popovers */
export function closePopovers(except) {
  $$('[data-popover]').forEach((panel) => {
    if (panel === except) return;
    if (!panel.hidden) {
      panel.hidden = true;
      panel.__btn?.setAttribute('aria-expanded', 'false');
    }
  });
}

$$('[data-popover-btn]').forEach((btn) => {
  const panel = document.getElementById(btn.getAttribute('aria-controls'));
  if (!panel) return;
  panel.hidden = true;
  panel.__btn = btn;
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = panel.hidden;
    closePopovers(panel);
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    if (open) {
      const first = focusables(panel)[0];
      first?.focus({ preventScroll: true });
    }
  });
  panel.addEventListener('click', (e) => e.stopPropagation());
});

document.addEventListener('click', () => closePopovers());

/* ------------------------------------------------------------- scroll math */
export function trackProgress(el, cb) {
  if (!el) return;
  let queued = false;
  const run = () => {
    queued = false;
    const rect = el.getBoundingClientRect();
    const range = rect.height - window.innerHeight;
    const p = range <= 0 ? 0 : clamp(-rect.top / range);
    cb(p, rect);
  };
  const onScroll = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(run);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  run();
}

/* ------------------------------------------------------------ sound engine */
class RoomTone {
  constructor() {
    this.ctx = null;
    this.hiss = null;
    this.hissGain = null;
    this.onChange = null;
    this.enabled = false;
    this.level = 0.032;
  }

  build() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    try {
      this.ctx = new Ctx();
    } catch (err) {
      this.error = true;
      return false;
    }
    const ctx = this.ctx;

    const seconds = 4;
    const buffer = ctx.createBuffer(2, ctx.sampleRate * seconds, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = buffer.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < data.length; i += 1) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      }
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 3600;
    lp.Q.value = 0.4;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 42;

    const gain = ctx.createGain();
    gain.gain.value = 0;

    /* slow tape flutter */
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.19;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.0045;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    lfo.start();

    src.connect(hp).connect(lp).connect(gain).connect(ctx.destination);
    src.start();
    this.hiss = src;
    this.hissGain = gain;
    this.lfo = lfo;
    return true;
  }

  async enable() {
    if (!this.ctx && !this.build()) {
      this.error = true;
      return false;
    }
    try {
      await this.ctx.resume();
    } catch (err) {
      this.error = true;
      return false;
    }
    if (this.ctx.state !== 'running') {
      this.error = true;
      return false;
    }
    this.error = false;
    const t = this.ctx.currentTime;
    this.hissGain.gain.cancelScheduledValues(t);
    this.hissGain.gain.setValueAtTime(this.hissGain.gain.value, t);
    this.hissGain.gain.linearRampToValueAtTime(this.level, t + 0.9);
    this.enabled = true;
    this.onChange?.(true);
    return true;
  }

  disable() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.hissGain.gain.cancelScheduledValues(t);
    this.hissGain.gain.setValueAtTime(this.hissGain.gain.value, t);
    this.hissGain.gain.linearRampToValueAtTime(0, t + 0.45);
    this.enabled = false;
    this.onChange?.(false);
  }

  toggle() {
    return this.enabled ? (this.disable(), false) : this.enable();
  }

  chime(root = 528) {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    [root, root * 1.5, root * 2.02].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = freq;
      bp.Q.value = 6;
      osc.type = i === 2 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.11 / (i + 1), t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.1 + i * 0.22);
      osc.connect(bp).connect(g).connect(ctx.destination);
      osc.start(t + i * 0.035);
      osc.stop(t + 2.6);
    });
  }
}

export const roomTone = new RoomTone();

/* header sound button + first-visit prompt */
const soundBtns = $$('[data-sound-toggle]');
const prompt = $('[data-sound-prompt]');
const levelBars = $$('[data-room-bars]');

const paintSound = (on) => {
  soundBtns.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(on));
    btn.classList.toggle('is-on', on);
    const label = btn.querySelector('[data-sound-label]');
    if (label) label.textContent = on ? 'Room tone on' : 'Room tone';
  });
  levelBars.forEach((wrap) => wrap.classList.toggle('is-live', on));
};

roomTone.onChange = (on) => {
  paintSound(on);
  if (prompt) prompt.hidden = true;
};

soundBtns.forEach((btn) =>
  btn.addEventListener('click', async () => {
    const on = await roomTone.toggle();
    if (on) {
      roomTone.chime(528);
      toast('Room tone on', 'Tape hiss at 27.4 dB(A) · ribbon chime test');
    } else if (roomTone.error) {
      toast('No audio device', 'This browser could not open an audio output. The bench still measures.', 'warn');
    } else {
      toast('Room tone off', 'The bench is quiet again', 'mute');
    }
  })
);

const dismissed = sessionStorage.getItem('ka-sound-dismissed') === '1';
if (prompt && !dismissed && document.body.dataset.page === 'index') {
  setTimeout(() => {
    prompt.hidden = false;
  }, 2600);
}
$$('[data-sound-enable]').forEach((btn) =>
  btn.addEventListener('click', async () => {
    const on = await roomTone.enable();
    if (on) {
      roomTone.chime(528);
      toast('Room tone on', 'Tape hiss at 27.4 dB(A) · ribbon chime test');
    } else {
      toast('No audio device', 'This browser could not open an audio output. The bench still measures.', 'warn');
    }
  })
);
$$('[data-sound-dismiss]').forEach((btn) =>
  btn.addEventListener('click', () => {
    if (prompt) prompt.hidden = true;
    sessionStorage.setItem('ka-sound-dismissed', '1');
  })
);
paintSound(false);

/* ------------------------------------------------------------- page helpers */
export function copyText(text) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(
      () => toast('Copied', text.length > 46 ? text.slice(0, 44) + '…' : text),
      () => toast('Copy blocked', 'Select the text and copy it', 'warn')
    );
  } else {
    toast('Copy unavailable', 'Select the text and copy it', 'warn');
  }
}
