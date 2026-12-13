/* Sable & Loom — shared shell: drawer, shuttle audio, toasts, reveals */
(() => {
  'use strict';

  /* ---------------- drawer ---------------- */
  const body = document.body;
  const burger = document.querySelector('.burger');
  const drawer = document.getElementById('drawer');

  function setDrawer(open) {
    if (!burger || !drawer) return;
    body.classList.toggle('drawer-open', open);
    body.classList.toggle('no-scroll', open);
    burger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.querySelectorAll('a').forEach((a) => { a.tabIndex = open ? 0 : -1; });
    if (open) {
      const first = drawer.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    }
  }
  if (burger) {
    burger.addEventListener('click', () => setDrawer(!body.classList.contains('drawer-open')));
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && body.classList.contains('drawer-open')) { setDrawer(false); burger.focus(); }
    });
    let wasNarrow = window.innerWidth <= 1040;
    window.addEventListener('resize', () => {
      const narrow = window.innerWidth <= 1040;
      if (narrow !== wasNarrow) {
        wasNarrow = narrow;
        if (!narrow && body.classList.contains('drawer-open')) setDrawer(false);
      }
    });
    if (window.innerWidth > 1040) setDrawer(false);
  }

  /* ---------------- toasts ---------------- */
  let host = document.querySelector('.toast-host');
  function toast(title, msg, kind) {
    if (!host) {
      host = document.createElement('div');
      host.className = 'toast-host';
      host.setAttribute('role', 'status');
      host.setAttribute('aria-live', 'polite');
      body.appendChild(host);
    }
    while (host.children.length >= 3) host.removeChild(host.firstElementChild);
    const el = document.createElement('div');
    el.className = 'toast' + (kind === 'lime' ? ' toast--lime' : '');
    el.innerHTML = '<span class="toast__bar" aria-hidden="true"></span>' +
      '<div class="toast__body"><p class="toast__title"></p><p class="toast__msg"></p></div>' +
      '<button class="toast__x" type="button" aria-label="Dismiss message">&times;</button>';
    el.querySelector('.toast__title').textContent = title;
    el.querySelector('.toast__msg').textContent = msg;
    const kill = () => {
      el.classList.remove('is-in');
      setTimeout(() => el.remove(), 340);
    };
    el.querySelector('.toast__x').addEventListener('click', kill);
    host.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-in'));
    const t = setTimeout(kill, 5200);
    el.addEventListener('pointerenter', () => clearTimeout(t));
    el.addEventListener('pointerleave', () => setTimeout(kill, 2600));
  }

  document.querySelectorAll('[data-toast]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toast(btn.dataset.toastTitle || 'Noted', btn.dataset.toast, btn.dataset.toastKind);
    });
  });

  /* ---------------- shuttle audio ---------------- */
  const audio = {
    ctx: null,
    on: false,
    master: null,
    ensure() {
      if (this.ctx) return this.ctx;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.ctx.destination);
      return this.ctx;
    },
    noise(dur) {
      const ctx = this.ctx;
      const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      return src;
    },
    clack(strength = 1) {
      if (!this.on) return;
      const ctx = this.ensure();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime;
      const bus = ctx.createGain();
      bus.gain.value = 0.85 * strength;
      bus.connect(this.master);

      // wooden knock body
      const body = ctx.createOscillator();
      const bodyGain = ctx.createGain();
      body.type = 'triangle';
      body.frequency.setValueAtTime(210 + Math.random() * 40, t);
      body.frequency.exponentialRampToValueAtTime(120, t + 0.09);
      bodyGain.gain.setValueAtTime(0.0001, t);
      bodyGain.gain.exponentialRampToValueAtTime(0.6, t + 0.004);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
      body.connect(bodyGain).connect(bus);
      body.start(t); body.stop(t + 0.2);

      // sley slap: short filtered noise
      const n = this.noise(0.09);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1350 + Math.random() * 500;
      bp.Q.value = 1.6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.55, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
      n.connect(bp).connect(g).connect(bus);
      n.start(t);

      // shuttle strike rebound
      const n2 = this.noise(0.05);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 2400;
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.16, t + 0.055);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
      n2.connect(hp).connect(g2).connect(bus);
      n2.start(t + 0.055);

      setTimeout(() => bus.disconnect(), 500);
    },
    thrum() {
      if (!this.on) return;
      const ctx = this.ensure();
      if (!ctx) return;
      const t = ctx.currentTime;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      g.connect(this.master);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 420;
      lp.connect(g);
      [82, 123, 164].forEach((f, i) => {
        const o = ctx.createOscillator();
        o.type = i === 2 ? 'triangle' : 'sine';
        o.frequency.value = f;
        const og = ctx.createGain();
        og.gain.value = 0.5 / (i + 1);
        o.connect(og).connect(lp);
        o.start(t); o.stop(t + 1.2);
      });
    },
    set(value) {
      this.on = value;
      document.querySelectorAll('[data-sound]').forEach((b) => {
        b.setAttribute('aria-pressed', String(value));
        const label = b.querySelector('[data-sound-label]');
        if (label) label.textContent = value ? 'Shuttle audio on' : 'Shuttle audio off';
      });
      if (value) { this.ensure(); if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); this.clack(0.8); }
    }
  };

  document.querySelectorAll('[data-sound]').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.set(!audio.on);
      if (audio.on) toast('Shuttle audio', 'Web Audio running. Panels clack as they open.', 'lime');
      else toast('Shuttle audio', 'Muted. The loom runs quiet.', null);
    });
  });

  /* ---------------- reveals ---------------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-seen'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-seen'));
  }

  /* ---------------- copy spec ---------------- */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        toast('Spec copied', text.slice(0, 76) + (text.length > 76 ? '…' : ''), 'lime');
      } catch (e) {
        toast('Copy blocked', 'Your browser refused the clipboard. The spec is on screen.', null);
      }
    });
  });

  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  window.SL = { toast, audio };
})();
