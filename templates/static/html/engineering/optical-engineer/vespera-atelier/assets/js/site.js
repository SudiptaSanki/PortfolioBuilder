/* Vespera Atelier — site shell: header, drawer, sound, toasts, reveal */
(function () {
  'use strict';

  const doc = document;
  const $ = (s, r) => (r || doc).querySelector(s);
  const $$ = (s, r) => Array.from((r || doc).querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------ header */
  const head = $('.site-head');
  if (head) {
    const onScroll = () => head.setAttribute('data-scrolled', String(window.scrollY > 12));
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------ drawer */
  const drawer = $('[data-drawer]');
  const backdrop = $('[data-drawer-backdrop]');
  const burger = $('[data-drawer-open]');
  const closeBtn = $('[data-drawer-close]');
  let lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = doc.activeElement;
    drawer.setAttribute('data-open', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('data-open', 'true');
    burger.setAttribute('aria-expanded', 'true');
    doc.body.classList.add('is-locked');
    const first = drawer.querySelector('a, button');
    if (first) setTimeout(() => first.focus({ preventScroll: true }), 160);
  }

  function closeDrawer() {
    if (!drawer || drawer.getAttribute('data-open') !== 'true') return;
    drawer.setAttribute('data-open', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('data-open', 'false');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    doc.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  if (drawer) {
    if (burger) burger.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    $$('a', drawer).forEach((a) => a.addEventListener('click', closeDrawer));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 880) closeDrawer();
    });
  }

  /* ------------------------------------------------------------ toasts */
  const toastHost = $('.toasts');

  function toast(title, note, kind) {
    if (!toastHost) return;
    while (toastHost.children.length >= 3) toastHost.removeChild(toastHost.firstElementChild);
    const el = doc.createElement('div');
    el.className = 'toast';
    el.dataset.kind = kind || 'lime';
    el.setAttribute('role', 'status');
    el.innerHTML =
      '<span class="toast__icon" aria-hidden="true">' +
      (kind === 'violet' ? '&#8599;' : '&#9679;') +
      '</span>' +
      '<span class="toast__body"><b></b><span></span></span>' +
      '<button class="toast__x" type="button" aria-label="Dismiss notification">&#215;</button>';
    el.querySelector('b').textContent = title;
    el.querySelector('.toast__body span').textContent = note || '';
    el.querySelector('.toast__x').addEventListener('click', () => dismiss(el));
    toastHost.appendChild(el);
    const timer = setTimeout(() => dismiss(el), 4600);
    function dismiss(node) {
      clearTimeout(timer);
      if (!node.parentNode) return;
      node.classList.add('is-out');
      setTimeout(() => node.remove(), 320);
    }
  }

  /* ------------------------------------------------------------ sound */
  const Sound = (function () {
    let ctx = null;
    let noise = null;
    let enabled = false;
    try {
      enabled = localStorage.getItem('va:sound') === 'on';
    } catch (err) {
      enabled = false;
    }

    function ensure() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        const len = Math.floor(ctx.sampleRate * 0.14);
        noise = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = noise.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 1.4;
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    function burst(at, dur, freq, q, gain, pan) {
      const src = ctx.createBufferSource();
      src.buffer = noise;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = freq;
      bp.Q.value = q;
      const amp = ctx.createGain();
      amp.gain.setValueAtTime(0.0001, at);
      amp.gain.exponentialRampToValueAtTime(gain, at + 0.0025);
      amp.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (p) p.pan.value = pan || 0;
      src.connect(bp).connect(amp);
      if (p) amp.connect(p).connect(ctx.destination);
      else amp.connect(ctx.destination);
      src.start(at, Math.random() * 0.05, dur + 0.02);
    }

    function thump(at, freq, gain, dur) {
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, at);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.6, at + dur);
      amp.gain.setValueAtTime(0.0001, at);
      amp.gain.exponentialRampToValueAtTime(gain, at + 0.004);
      amp.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      osc.connect(amp).connect(ctx.destination);
      osc.start(at);
      osc.stop(at + dur + 0.02);
    }

    function shutter() {
      if (!enabled) return;
      const c = ensure();
      if (!c) return;
      const t = c.currentTime + 0.01;
      burst(t, 0.03, 3100, 1.1, 0.42, -0.14);
      burst(t + 0.012, 0.024, 5200, 2.4, 0.16, 0.1);
      burst(t + 0.062, 0.045, 1750, 0.9, 0.34, 0.16);
      thump(t, 132, 0.2, 0.055);
      thump(t + 0.062, 96, 0.12, 0.07);
    }

    function tick(pitch) {
      if (!enabled) return;
      const c = ensure();
      if (!c) return;
      const t = c.currentTime + 0.005;
      burst(t, 0.02, 2400 + (pitch || 0) * 260, 2.2, 0.14, 0);
    }

    function set(next) {
      enabled = !!next;
      try {
        localStorage.setItem('va:sound', enabled ? 'on' : 'off');
      } catch (err) {
        /* private mode */
      }
      if (enabled) {
        ensure();
        shutter();
      }
      sync();
    }

    function sync() {
      $$('[data-sound-toggle]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(enabled));
        btn.setAttribute('aria-label', enabled ? 'Turn shutter sound off' : 'Turn shutter sound on');
        const label = btn.querySelector('[data-sound-label]');
        if (label) label.textContent = enabled ? 'Sound on' : 'Shutter sound';
      });
    }

    $$('[data-sound-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        set(!enabled);
        toast(enabled ? 'Shutter sound on' : 'Shutter sound off', enabled ? 'Leaf blades, 11 ms open. Turn it down if you like.' : 'Silent from here. The blades still move.', enabled ? 'lime' : 'plain');
      });
    });

    sync();

    return {
      get on() {
        return enabled;
      },
      set,
      shutter,
      tick,
      ready: ensure
    };
  })();

  /* ------------------------------------------------------------ reveal */
  const revealEls = $$('.reveal');
  if (revealEls.length) {
    if (reduce.matches || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.setAttribute('data-shown', 'true'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute('data-shown', 'true');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* ------------------------------------------------------------ clock */
  const clocks = $$('[data-clock]');
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Rome',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const tickClock = () => {
      const time = fmt.format(new Date());
      clocks.forEach((el) => {
        el.textContent = time + ' Trieste';
      });
    };
    tickClock();
    setInterval(tickClock, 30000);
  }

  /* ------------------------------------------------------------ misc */
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        toast('Copied', value, 'violet');
      } catch (err) {
        toast('Copy blocked', 'Select the text and copy it by hand.', 'plain');
      }
    });
  });

  window.VA = {
    sound: Sound,
    toast,
    reduce
  };
})();
