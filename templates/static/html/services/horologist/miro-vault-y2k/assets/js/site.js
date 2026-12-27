/* ==============================================================
   Miro & Vault — site.js
   Shared shell: header state, drawer, escapement audio, reveals,
   the seven-segment LCD renderer, small utilities.
   No dependencies.
   ============================================================== */
(() => {
  'use strict';

  const MV = (window.MV = window.MV || {});
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  MV.$ = $;
  MV.$$ = $$;
  MV.reduced = () => reduced.matches;

  /* --------------------------------------------------- header on scroll */
  const hdr = $('#hdr');
  if (hdr) {
    const onScroll = () => hdr.setAttribute('data-solid', window.scrollY > 24 ? '1' : '0');
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------ drawer */
  const burger = $('#burger');
  const drawer = $('#drawer');
  const scrim = $('#scrim');
  let lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.setAttribute('data-open', '1');
    scrim.hidden = false;
    scrim.setAttribute('data-open', '1');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
    const first = drawer.querySelector('a, button');
    if (first) first.focus({ preventScroll: true });
  }
  function closeDrawer(restore = true) {
    if (!drawer || drawer.getAttribute('data-open') !== '1') return;
    drawer.setAttribute('data-open', '0');
    scrim.setAttribute('data-open', '0');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
    window.setTimeout(() => { scrim.hidden = true; }, 300);
    if (restore && lastFocus) lastFocus.focus({ preventScroll: true });
  }
  if (burger) {
    burger.addEventListener('click', () => {
      if (drawer.getAttribute('data-open') === '1') closeDrawer();
      else openDrawer();
    });
  }
  if (scrim) scrim.addEventListener('click', () => closeDrawer());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.getAttribute('data-open') === '1') closeDrawer();
    if (e.key === 'Tab' && drawer && drawer.getAttribute('data-open') === '1') {
      const f = $$('a[href], button:not([disabled]), input, select, textarea', drawer);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeDrawer(false);
  });
  MV.closeDrawer = closeDrawer;

  /* -------------------------------------------------- escapement audio */
  const Sound = (MV.sound = {
    on: false,
    rate: 1,
    ctx: null,
    timer: 0,
    flip: false
  });

  function audioCtx() {
    if (Sound.unavailable) return null;
    if (!Sound.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { Sound.unavailable = true; return null; }
      try {
        Sound.ctx = new AC();
        Sound.master = Sound.ctx.createGain();
        Sound.master.gain.value = 0.075;
        Sound.master.connect(Sound.ctx.destination);
      } catch (err) {
        Sound.unavailable = true;
        Sound.ctx = null;
        return null;
      }
    }
    try {
      if (Sound.ctx.state === 'suspended') Sound.ctx.resume();
    } catch (err) {
      Sound.unavailable = true;
    }
    return Sound.ctx;
  }

  function click(when, freq, gain, decay) {
    const ctx = Sound.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, when);
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(gain, when + 0.0015);
    g.gain.exponentialRampToValueAtTime(0.0001, when + decay);
    osc.connect(g).connect(Sound.master);
    osc.start(when);
    osc.stop(when + decay + 0.01);
  }

  function tick() {
    const ctx = Sound.ctx;
    if (!ctx) return;
    const t = ctx.currentTime + 0.01;
    Sound.flip = !Sound.flip;
    if (Sound.rate >= 4) {
      // mechanical: escapement alternates impulse and unlock
      click(t, Sound.flip ? 2600 : 2050, 0.5, 0.018);
      click(t + 0.03, Sound.flip ? 1700 : 1350, 0.16, 0.035);
    } else {
      // quartz: a single crisp step per second, with the coil buzz underneath
      click(t, 3100, 0.42, 0.012);
      click(t + 0.006, 940, 0.1, 0.03);
    }
  }

  function schedule() {
    window.clearInterval(Sound.timer);
    if (!Sound.on) return;
    const ms = 1000 / Sound.rate;
    Sound.timer = window.setInterval(tick, ms);
    tick();
  }

  Sound.setRate = (hz) => {
    Sound.rate = Math.max(0.5, Math.min(8, hz));
    if (Sound.on) schedule();
  };
  Sound.toggle = () => {
    Sound.on = !Sound.on;
    if (Sound.on && !audioCtx()) {
      // no audio device — refuse to pretend
      Sound.on = false;
    }
    if (Sound.on) schedule();
    else window.clearInterval(Sound.timer);
    Sound.sync();
    return Sound.on;
  };
  Sound.sync = () => {
    $$('#sound, [data-sound]').forEach((b) => {
      b.setAttribute('aria-pressed', Sound.on ? 'true' : 'false');
      const lab = b.querySelector('[data-sound-label]');
      if (lab) lab.textContent = Sound.on ? 'Ticking' : 'Escapement';
      if (Sound.unavailable) {
        b.disabled = true;
        b.title = 'No audio device — escapement sound unavailable';
      }
    });
    document.dispatchEvent(new CustomEvent('mv:sound', { detail: { on: Sound.on, rate: Sound.rate } }));
  };

  $$('#sound, [data-sound]').forEach((btn) => {
    btn.addEventListener('click', () => Sound.toggle());
  });

  document.addEventListener('visibilitychange', () => {
    if (!Sound.ctx) return;
    if (document.hidden && Sound.ctx.state === 'running') Sound.ctx.suspend();
    else if (!document.hidden && Sound.on) Sound.ctx.resume();
  });

  /* ------------------------------------------------------ seven-seg LCD */
  const SEG_PATHS = {
    a: 'M5 2.2h12l-2.4 3.2H7.4z',
    b: 'M18.6 3.6v12.2l-2.5-2.8V6.4z',
    c: 'M18.6 24.2v12.2l-2.5-2.8V27z',
    d: 'M5 37.8h12l-2.4-3.2H7.4z',
    e: 'M3.4 24.2v12.2l2.5-2.8V27z',
    f: 'M3.4 3.6v12.2l2.5-2.8V6.4z',
    g: 'M6.4 19.2h9.2l1.4 1.8-1.4 1.8H6.4l-1.4-1.8z'
  };
  const DIGITS = {
    '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc',
    '5': 'afgcd', '6': 'afgecd', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg',
    '-': 'g', ' ': '', 'A': 'abcefg', 'E': 'adefg', 'H': 'bcefg'
  };

  MV.drawLcd = (host, text, opts = {}) => {
    if (!host) return;
    const cell = opts.cell || 26;
    const gap = opts.gap || 6;
    let x = 0;
    const parts = [];
    const height = cell * 2;
    for (const ch of String(text)) {
      if (ch === ':') {
        parts.push(`<g class="lcd__colon"><rect x="${x + 2}" y="${height * 0.3}" width="${cell * 0.22}" height="${cell * 0.22}"/><rect x="${x + 2}" y="${height * 0.62}" width="${cell * 0.22}" height="${cell * 0.22}"/></g>`);
        x += cell * 0.55 + gap;
        continue;
      }
      const on = DIGITS[ch] || '';
      const paths = Object.entries(SEG_PATHS).map(([k, d]) =>
        `<path class="sg ${on.includes(k) ? 'is-on' : ''}" d="${d}"/>`).join('');
      parts.push(`<g transform="translate(${x} 0)">${paths}</g>`);
      x += cell + gap;
    }
    host.innerHTML = `<svg class="lcd" viewBox="0 0 ${Math.max(x, 10)} ${height}" role="img" aria-label="${text}">${parts.join('')}</svg>`;
    host.style.setProperty('--lcd-w', `${Math.round(x)}px`);
  };

  MV.clock24 = (d = new Date()) => {
    const p = (n) => String(n).padStart(2, '0');
    return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  };
  MV.dateStamp = (d = new Date()) => {
    const p = (n) => String(n).padStart(2, '0');
    return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}`;
  };

  /* ------------------------------------------------------------ reveals */
  const reveal = () => {
    const items = $$('[data-reveal]');
    if (!items.length) return;
    if (reduced.matches || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  };

  /* -------------------------------------------------------------- misc */
  MV.countUp = (el, to, opts = {}) => {
    const dur = opts.duration || 1400;
    const from = 0;
    const dec = opts.decimals || 0;
    if (reduced.matches) { el.textContent = to.toFixed(dec); return; }
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      el.textContent = (from + (to - from) * e).toFixed(dec);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { reveal(); Sound.sync(); });
  } else {
    reveal(); Sound.sync();
  }

  MV.reveal = reveal;
})();
