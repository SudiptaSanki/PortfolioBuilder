/* KOMA KINETIC LAB — shared interface kit.
   Rail spine, drawer, mega menu, toasts, dialogs, sheets, popovers,
   tooltips, accordions, segmented controls, dual range slider, carousel,
   pagination helpers and the two global switches.

   Every piece degrades to plain markup with no JS: content stays readable,
   controls keep their native semantics, and Escape always closes. */

const KK = (function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const isPhone = () => window.matchMedia('(max-width: 959px)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* file:// or private mode */ }
    }
  };

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  function calm() {
    return document.documentElement.classList.contains('calm') || motionQuery.matches;
  }

  function announce(message) {
    const live = $('#live-region');
    if (!live) return;
    live.textContent = '';
    window.setTimeout(() => { live.textContent = message; }, 40);
  }

  /* ------------------------------------------------------------------ focus */

  function focusables(root) {
    return $$(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      root
    ).filter((el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement);
  }

  function trap(root) {
    let last = document.activeElement;
    const onKey = (e) => {
      if (e.key !== 'Tab') return;
      const list = focusables(root);
      if (!list.length) return;
      const first = list[0];
      const end = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); end.focus();
      } else if (!e.shiftKey && document.activeElement === end) {
        e.preventDefault(); first.focus();
      }
    };
    root.addEventListener('keydown', onKey);
    const first = focusables(root)[0];
    if (first) first.focus({ preventScroll: true });
    return function release() {
      root.removeEventListener('keydown', onKey);
      if (last && last.focus) last.focus({ preventScroll: true });
    };
  }

  function lockBody(lock) {
    document.body.classList.toggle('is-locked', lock);
  }

  /* ------------------------------------------------------------------ toast */

  let toastWrap = null;

  function toast(options) {
    const opts = typeof options === 'string' ? { title: options } : (options || {});
    if (!toastWrap) {
      toastWrap = document.createElement('div');
      toastWrap.className = 'toasts';
      toastWrap.setAttribute('aria-live', 'polite');
      toastWrap.setAttribute('aria-atomic', 'false');
      document.body.appendChild(toastWrap);
    }
    const el = document.createElement('div');
    el.className = 'toast' + (opts.tone ? ' toast--' + opts.tone : '');
    el.innerHTML =
      '<span class="toast__bar"></span>' +
      '<div class="toast__body"><b></b><p></p></div>' +
      '<button class="toast__x" type="button" aria-label="Dismiss notification">' +
      '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.4" fill="none"/></svg>' +
      '</button>';
    el.querySelector('b').textContent = opts.title || 'Bench update';
    el.querySelector('p').textContent = opts.body || '';
    if (!opts.body) el.querySelector('p').remove();

    let timer = null;
    const life = opts.life || 4800;

    const kill = () => {
      window.clearTimeout(timer);
      el.classList.add('is-out');
      window.setTimeout(() => el.remove(), 280);
    };

    const start = () => {
      if (opts.sticky) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(kill, life);
    };

    el.querySelector('.toast__x').addEventListener('click', kill);
    el.addEventListener('mouseenter', () => window.clearTimeout(timer));
    el.addEventListener('mouseleave', start);
    el.addEventListener('focusin', () => window.clearTimeout(timer));
    el.addEventListener('focusout', start);

    toastWrap.appendChild(el);
    start();
    while (toastWrap.children.length > 3) toastWrap.firstElementChild.remove();
    return el;
  }

  /* ----------------------------------------------------------- dialog/sheet */

  const dialogState = new WeakMap();

  function openDialog(el) {
    if (!el) return;
    if (dialogState.has(el)) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    lockBody(true);
    const release = trap(el.querySelector('.dialog__card, .sheet__body') || el);
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeDialog(el); }
    };
    document.addEventListener('keydown', onKey);
    const scrim = el.querySelector('.dialog__scrim');
    if (scrim) scrim.addEventListener('click', () => closeDialog(el));
    dialogState.set(el, { release, onKey, scrim });
  }

  function closeDialog(el) {
    if (!el || !dialogState.has(el)) return;
    const state = dialogState.get(el);
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    lockBody(false);
    state.release();
    document.removeEventListener('keydown', state.onKey);
    if (state.scrim) state.scrim.removeEventListener('click', () => closeDialog(el));
    dialogState.delete(el);
  }

  /* ---------------------------------------------------------------- sheet */

  function initSheet(el) {
    if (!el) return;
    const grab = el.querySelector('.sheet__grab');
    let startY = 0;
    let delta = 0;
    let dragging = false;

    const move = (e) => {
      if (!dragging) return;
      delta = Math.max(0, (e.touches ? e.touches[0].clientY : e.clientY) - startY);
      el.style.transform = 'translateY(' + delta + 'px)';
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      el.style.transform = '';
      if (delta > 90) closeDialog(el);
      delta = 0;
    };
    if (grab) {
      grab.addEventListener('pointerdown', (e) => {
        dragging = true; startY = e.clientY; grab.setPointerCapture(e.pointerId);
      });
      grab.addEventListener('pointermove', move);
      grab.addEventListener('pointerup', up);
      grab.addEventListener('pointercancel', up);
    }
    const x = el.querySelector('.sheet__x');
    if (x) x.addEventListener('click', () => closeDialog(el));
  }

  /* ------------------------------------------------------------- popovers */

  let popOpen = null;

  function initPopovers() {
    $$('[data-pop]').forEach((trigger) => {
      const id = trigger.getAttribute('data-pop');
      const panel = document.getElementById(id);
      if (!panel) return;
      panel.classList.add('pop');
      panel.setAttribute('role', panel.getAttribute('role') || 'dialog');
      if (!panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1');

      const place = () => {
        const r = trigger.getBoundingClientRect();
        panel.classList.add('is-open');
        const pw = panel.offsetWidth;
        const ph = panel.offsetHeight;
        const gap = 10;
        const below = r.bottom + gap + ph < window.innerHeight - 8;
        let left = r.left + r.width / 2 - pw / 2;
        left = clamp(left, 10, window.innerWidth - pw - 10);
        const top = below ? r.bottom + gap : Math.max(10, r.top - gap - ph);
        panel.style.left = left + 'px';
        panel.style.top = top + 'px';
        panel.classList.toggle('is-above', !below);
        const origin = clamp(r.left + r.width / 2 - left, 14, pw - 14);
        panel.style.setProperty('--origin', origin + 'px');
        let arrow = panel.querySelector('.pop__arrow');
        if (!arrow) {
          arrow = document.createElement('span');
          arrow.className = 'pop__arrow';
          panel.appendChild(arrow);
        }
      };

      const close = () => {
        panel.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
        if (popOpen === panel) popOpen = null;
      };

      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-controls', id);

      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        if (panel.classList.contains('is-open')) { close(); return; }
        if (popOpen && popOpen !== panel) {
          popOpen.classList.remove('is-open');
          const prev = popOpen.__trigger;
          if (prev) prev.setAttribute('aria-expanded', 'false');
        }
        place();
        popOpen = panel;
        panel.__trigger = trigger;
        trigger.setAttribute('aria-expanded', 'true');
        window.setTimeout(() => { if (panel.classList.contains('is-open')) panel.focus({ preventScroll: true }); }, 60);
      });

      const onDoc = (e) => {
        if (!panel.classList.contains('is-open')) return;
        if (panel.contains(e.target) || trigger.contains(e.target)) return;
        close();
      };
      document.addEventListener('pointerdown', onDoc);
      document.addEventListener('focusin', (e) => {
        if (!panel.classList.contains('is-open')) return;
        if (panel.contains(e.target) || trigger.contains(e.target)) return;
        close();
      });
      panel.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { e.stopPropagation(); close(); trigger.focus(); }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && panel.classList.contains('is-open')) { close(); trigger.focus(); }
      });
      window.addEventListener('resize', () => { if (panel.classList.contains('is-open')) place(); });
    });
  }

  /* -------------------------------------------------------------- tooltip */

  function initTooltips() {
    let tip = null;
    let timer = null;
    let current = null;

    const show = (trigger) => {
      const text = trigger.getAttribute('data-tip');
      if (!text) return;
      if (!tip) {
        tip = document.createElement('div');
        tip.className = 'tip';
        tip.setAttribute('role', 'tooltip');
        document.body.appendChild(tip);
      }
      tip.textContent = text;
      tip.classList.add('is-on');
      const r = trigger.getBoundingClientRect();
      const tw = tip.offsetWidth;
      const th = tip.offsetHeight;
      let left = clamp(r.left + r.width / 2 - tw / 2, 8, window.innerWidth - tw - 8);
      let below = r.top - th - 9 < 8;
      const top = below ? r.bottom + 9 : r.top - th - 9;
      tip.style.left = left + 'px';
      tip.style.top = top + 'px';
      tip.classList.toggle('is-below', below);
      tip.style.setProperty('--origin', clamp(r.left + r.width / 2 - left, 8, tw - 8) + 'px');
      current = trigger;
      trigger.setAttribute('aria-describedby', 'kk-tip');
      tip.id = 'kk-tip';
    };

    const hide = () => {
      window.clearTimeout(timer);
      if (tip) tip.classList.remove('is-on');
      if (current) current.removeAttribute('aria-describedby');
      current = null;
    };

    $$('[data-tip]').forEach((trigger) => {
      trigger.addEventListener('mouseenter', () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => show(trigger), 280);
      });
      trigger.addEventListener('mouseleave', hide);
      trigger.addEventListener('focus', () => { window.clearTimeout(timer); show(trigger); });
      trigger.addEventListener('blur', hide);
      trigger.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
    });
    document.addEventListener('scroll', () => { if (current) hide(); }, { passive: true });
  }

  /* ------------------------------------------------------------- accordion */

  function initAccordions() {
    $$('.accordion').forEach((group) => {
      const single = group.getAttribute('data-single') !== 'false';
      $$('.acc__head', group).forEach((head) => {
        head.setAttribute('aria-expanded', head.getAttribute('aria-expanded') || 'false');
        head.addEventListener('click', () => {
          const item = head.closest('.acc');
          const isOpen = head.getAttribute('aria-expanded') === 'true';
          if (single && !isOpen) {
            $$('.acc', group).forEach((other) => {
              if (other === item) return;
              other.classList.remove('is-open');
              const h = $('.acc__head', other);
              if (h) h.setAttribute('aria-expanded', 'false');
            });
          }
          head.setAttribute('aria-expanded', String(!isOpen));
          item.classList.toggle('is-open', !isOpen);
        });
      });
    });
  }

  /* -------------------------------------------------------- segmented ctrl */

  function initSegmented() {
    $$('[data-seg]').forEach((seg) => {
      const buttons = $$('.segmented__btn', seg);
      let pill = $('.segmented__pill', seg);
      if (!pill) {
        pill = document.createElement('span');
        pill.className = 'segmented__pill';
        seg.prepend(pill);
      }
      const select = (btn, focus) => {
        buttons.forEach((b) => {
          const on = b === btn;
          b.setAttribute('aria-selected', String(on));
          b.tabIndex = on ? 0 : -1;
        });
        const move = () => {
          pill.style.width = btn.offsetWidth + 'px';
          pill.style.transform = 'translateX(' + (btn.offsetLeft - 4) + 'px)';
        };
        move();
        if (focus) btn.focus();
        seg.dispatchEvent(new CustomEvent('segchange', { detail: { value: btn.dataset.value, label: btn.textContent.trim() } }));
      };
      buttons.forEach((btn, i) => {
        btn.setAttribute('role', 'tab');
        btn.addEventListener('click', () => select(btn));
        btn.addEventListener('keydown', (e) => {
          let next = null;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(i + 1) % buttons.length];
          if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(i - 1 + buttons.length) % buttons.length];
          if (e.key === 'Home') next = buttons[0];
          if (e.key === 'End') next = buttons[buttons.length - 1];
          if (next) { e.preventDefault(); select(next, true); }
        });
      });
      const active = buttons.find((b) => b.getAttribute('aria-selected') === 'true') || buttons[0];
      if (active) window.requestAnimationFrame(() => select(active));
      window.addEventListener('resize', () => {
        const on = buttons.find((b) => b.getAttribute('aria-selected') === 'true');
        if (on) {
          pill.style.width = on.offsetWidth + 'px';
          pill.style.transform = 'translateX(' + (on.offsetLeft - 4) + 'px)';
        }
      });
    });
  }

  /* ------------------------------------------------------- dual range slider */

  function initRange(root, onChange) {
    if (!root) return null;
    const min = Number(root.dataset.min);
    const max = Number(root.dataset.max);
    const step = Number(root.dataset.step || 1);
    const fmt = (v) => (root.dataset.format ? root.dataset.format.replace('{v}', v) : String(v));
    let low = Number(root.dataset.low);
    let high = Number(root.dataset.high);
    const rail = $('.range__rail', root);
    const fill = $('.range__fill', root);
    const left = $('.range__thumb--low', root);
    const right = $('.range__thumb--high', root);
    const leftBubble = $('.range__bubble--low', root);
    const rightBubble = $('.range__bubble--high', root);
    const ticks = $('.range__ticks', root);
    const outLow = $('[data-out="low"]', root);
    const outHigh = $('[data-out="high"]', root);

    if (ticks && !ticks.children.length) {
      const count = 9;
      for (let i = 0; i < count; i++) ticks.appendChild(document.createElement('i'));
    }

    const pct = (v) => ((v - min) / (max - min)) * 100;

    function paint() {
      const lo = pct(low);
      const hi = pct(high);
      fill.style.left = lo + '%';
      fill.style.width = hi - lo + '%';
      left.style.left = lo + '%';
      right.style.left = hi + '%';
      leftBubble.style.left = 'calc(' + lo + '% + 0px)';
      rightBubble.style.left = 'calc(' + hi + '% + 0px)';
      leftBubble.textContent = fmt(low);
      rightBubble.textContent = fmt(high);
      left.setAttribute('aria-valuenow', String(low));
      right.setAttribute('aria-valuenow', String(high));
      left.setAttribute('aria-valuetext', fmt(low));
      right.setAttribute('aria-valuetext', fmt(high));
      if (outLow) outLow.textContent = fmt(low);
      if (outHigh) outHigh.textContent = fmt(high);
    }

    const snap = (v) => clamp(Math.round(v / step) * step, min, max);

    function apply(which, value, notify) {
      const v = snap(value);
      if (which === 'low') low = Math.min(v, high);
      else high = Math.max(v, low);
      paint();
      if (notify && onChange) onChange({ low, high });
    }

    function fromEvent(e) {
      const rect = rail.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      return min + (clamp(x, 0, rect.width) / rect.width) * (max - min);
    }

    let dragging = null;

    const down = (which) => (e) => {
      e.preventDefault();
      dragging = which;
      const v = fromEvent(e);
      apply(which, v, true);
      left.setPointerCapture && left.setPointerCapture(e.pointerId);
    };

    left.addEventListener('pointerdown', down('low'));
    right.addEventListener('pointerdown', down('high'));

    rail.addEventListener('pointerdown', (e) => {
      if (e.target === left || e.target === right) return;
      const v = fromEvent(e);
      const which = Math.abs(v - low) <= Math.abs(v - high) ? 'low' : 'high';
      dragging = which;
      apply(which, v, true);
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      apply(dragging, fromEvent(e), true);
      leftBubble.classList.toggle('is-on', dragging === 'low');
      rightBubble.classList.toggle('is-on', dragging === 'high');
    });
    window.addEventListener('pointerup', () => {
      dragging = null;
      leftBubble.classList.remove('is-on');
      rightBubble.classList.remove('is-on');
    });

    const key = (which) => (e) => {
      let d = 0;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') d = -step;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') d = step;
      if (e.key === 'PageDown') d = -step * 5;
      if (e.key === 'PageUp') d = step * 5;
      if (e.key === 'Home') { e.preventDefault(); apply(which, which === 'low' ? min : low, true); return; }
      if (e.key === 'End') { e.preventDefault(); apply(which, which === 'high' ? max : high, true); return; }
      if (!d) return;
      e.preventDefault();
      apply(which, (which === 'low' ? low : high) + d, true);
    };
    left.addEventListener('keydown', key('low'));
    right.addEventListener('keydown', key('high'));

    paint();
    return {
      get: () => ({ low, high }),
      set: (a, b) => { low = snap(a); high = snap(b); paint(); }
    };
  }

  /* ------------------------------------------------------------- carousel */

  function initCarousel(root) {
    if (!root) return;
    const viewport = $('.carousel__viewport', root);
    const slides = $$('.carousel__slide', root);
    const prev = $('.carousel__arrow--prev', root);
    const next = $('.carousel__arrow--next', root);
    const dotsWrap = $('.carousel__dots', root);
    const counter = $('[data-carousel-count]', root);
    let index = 0;

    slides.forEach((s, i) => {
      if (dotsWrap) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel__dot' + (i === 0 ? ' is-on' : '');
        dot.setAttribute('aria-label', 'Go to run ' + (i + 1));
        dot.addEventListener('click', () => go(i));
        dotsWrap.appendChild(dot);
      }
    });

    const dots = dotsWrap ? $$('.carousel__dot', dotsWrap) : [];

    function go(i) {
      index = clamp(i, 0, slides.length - 1);
      const slide = slides[index];
      if (slide) viewport.scrollTo({ left: slide.offsetLeft - viewport.offsetLeft, behavior: calm() ? 'auto' : 'smooth' });
      sync();
    }

    function sync() {
      const left = viewport.scrollLeft;
      let best = 0;
      let bestD = Infinity;
      slides.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft - viewport.offsetLeft - left);
        if (d < bestD) { bestD = d; best = i; }
      });
      index = best;
      dots.forEach((d, i) => {
        d.classList.toggle('is-on', i === index);
        d.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
      if (counter) counter.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
    }

    if (prev) prev.addEventListener('click', () => go(index - 1));
    if (next) next.addEventListener('click', () => go(index + 1));

    viewport.addEventListener('scroll', () => {
      window.clearTimeout(viewport.__t);
      viewport.__t = window.setTimeout(sync, 80);
    }, { passive: true });

    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });

    let downX = 0;
    let startLeft = 0;
    let dragging = false;
    viewport.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      dragging = true; downX = e.clientX; startLeft = viewport.scrollLeft;
      viewport.classList.add('is-drag');
    });
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      viewport.scrollLeft = startLeft - (e.clientX - downX);
    });
    window.addEventListener('pointerup', () => {
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove('is-drag');
      go(index);
    });

    sync();
    window.addEventListener('resize', () => go(index));
    return { go, sync };
  }

  /* ---------------------------------------------------------------- toggle */

  function initSwitches() {
    const calmToggles = $$('[data-calm-toggle]');
    const heatToggles = $$('[data-heat-toggle]');

    const setCalm = (on, announceIt) => {
      document.documentElement.classList.toggle('calm', on);
      calmToggles.forEach((t) => { t.checked = on; });
      store.set('kk-calm', on);
      if (announceIt) {
        toast({
          title: on ? 'Calm motion on' : 'Calm motion off',
          body: on ? 'Animations hold still until you switch this back. The heat map and feeds keep their last frame.' : 'The ribbon, tanks and plate shaders are moving again.',
          tone: 'coral'
        });
        announce(on ? 'Calm motion enabled' : 'Calm motion disabled');
      }
      document.dispatchEvent(new CustomEvent('kk:calm', { detail: { calm: on } }));
    };

    const setHeat = (on, announceIt) => {
      heatToggles.forEach((t) => { t.checked = on; });
      store.set('kk-heat', on);
      document.dispatchEvent(new CustomEvent('kk:heat', { detail: { on } }));
      if (announceIt) {
        toast({
          title: on ? 'Heat map recording' : 'Heat map paused',
          body: on ? 'Pointer movement is drawn into the telemetry buffer again.' : 'The buffer keeps what it already recorded until you resume.',
          tone: on ? 'accent' : 'coral'
        });
      }
    };

    const savedCalm = store.get('kk-calm', null);
    if (savedCalm === true) document.documentElement.classList.add('calm');
    calmToggles.forEach((t) => {
      t.checked = document.documentElement.classList.contains('calm');
      t.addEventListener('change', () => setCalm(t.checked, true));
    });

    heatToggles.forEach((t) => {
      t.checked = store.get('kk-heat', true) !== false;
      t.addEventListener('change', () => setHeat(t.checked, true));
    });
    const initialHeat = store.get('kk-heat', true) !== false;
    document.dispatchEvent(new CustomEvent('kk:heat', { detail: { on: initialHeat } }));

    document.addEventListener('kk:toggle-calm', () => setCalm(!document.documentElement.classList.contains('calm'), true));
    document.addEventListener('kk:toggle-heat', () => {
      const t = heatToggles[0];
      setHeat(!(t && t.checked), true);
    });

    return { setCalm, setHeat };
  }

  /* ------------------------------------------------------ drawer + mega */

  function initNav() {
    const drawer = $('#drawer');
    const scrim = $('#scrim');
    const burger = $('#burger');
    let drawerRelease = null;

    const closeDrawer = () => {
      if (!drawer || !drawer.classList.contains('is-open')) return;
      drawer.classList.remove('is-open');
      scrim && scrim.classList.remove('is-open');
      burger && burger.setAttribute('aria-expanded', 'false');
      lockBody(false);
      document.removeEventListener('keydown', onDrawerKey);
      if (drawerRelease) { drawerRelease(); drawerRelease = null; }
    };

    const onDrawerKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); }
      if (e.key !== 'Tab' || !drawer) return;
      const list = focusables(drawer);
      if (!list.length) return;
      const first = list[0];
      const end = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
    };

    const openDrawer = () => {
      if (!drawer) return;
      drawerRelease = trap(drawer);
      drawer.classList.add('is-open');
      scrim && scrim.classList.add('is-open');
      burger && burger.setAttribute('aria-expanded', 'true');
      lockBody(true);
      document.addEventListener('keydown', onDrawerKey);
    };

    if (burger) burger.addEventListener('click', () => {
      if (drawer && drawer.classList.contains('is-open')) closeDrawer(); else openDrawer();
    });
    if (scrim) scrim.addEventListener('click', closeDrawer);
    $$('[data-close-drawer]').forEach((b) => b.addEventListener('click', closeDrawer));
    window.addEventListener('resize', () => { if (!isPhone()) closeDrawer(); });

    /* mega menu (rail on desktop, inline panel inside the drawer on phones) */
    const mega = $('#mega');
    const triggers = $$('[data-mega-btn]');
    if (mega && triggers.length) {
      // move the panel into the drawer on phones so it is not clipped
      const drawerHost = $('#drawer-mega-host');
      const deskHost = document.body;
      const placeMega = () => {
        if (isPhone()) {
          if (drawerHost && mega.parentElement !== drawerHost) drawerHost.appendChild(mega);
          mega.classList.remove('is-open');
        } else if (mega.parentElement !== deskHost) {
          deskHost.appendChild(mega);
          mega.classList.remove('is-open');
        }
      };
      placeMega();
      window.addEventListener('resize', placeMega);

      const closeMega = () => {
        mega.classList.remove('is-open');
        triggers.forEach((t) => t.setAttribute('aria-expanded', 'false'));
      };

      const positionMega = () => {
        if (isPhone()) return;
        const rail = $('.rail');
        const w = rail ? rail.getBoundingClientRect().width : 220;
        mega.style.left = w + 12 + 'px';
      };

      triggers.forEach((btn) => {
        btn.setAttribute('aria-expanded', 'false');
        btn.addEventListener('click', () => {
          const open = mega.classList.contains('is-open');
          if (open) { closeMega(); return; }
          positionMega();
          mega.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          window.setTimeout(() => {
            const first = $('a', mega);
            if (first && mega.classList.contains('is-open')) first.focus({ preventScroll: true });
          }, 60);
        });
      });

      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !mega.classList.contains('is-open')) return;
        closeMega();
        const t = triggers[0];
        if (t) t.focus();
      });

      mega.addEventListener('keydown', (e) => {
        const links = $$('a', mega);
        const i = links.indexOf(document.activeElement);
        if (e.key === 'Escape') { e.preventDefault(); closeMega(); const t = triggers[0]; if (t) t.focus(); }
        if (e.key === 'ArrowDown' && i > -1) { e.preventDefault(); (links[i + 1] || links[0]).focus(); }
        if (e.key === 'ArrowUp' && i > -1) { e.preventDefault(); (links[i - 1] || links[links.length - 1]).focus(); }
      });

      document.addEventListener('pointerdown', (e) => {
        if (!mega.classList.contains('is-open')) return;
        if (mega.contains(e.target)) return;
        if (triggers.some((t) => t.contains(e.target))) return;
        closeMega();
      });
      document.addEventListener('focusin', (e) => {
        if (!mega.classList.contains('is-open')) return;
        if (mega.contains(e.target)) return;
        if (triggers.some((t) => t.contains(e.target))) return;
        closeMega();
      });
      $$('a', mega).forEach((a) => a.addEventListener('click', () => { if (isPhone()) closeDrawer(); }));
    }

    return { closeDrawer };
  }

  /* -------------------------------------------------------------- reveal */

  function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || calm()) {
      items.forEach((i) => i.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((i) => io.observe(i));
  }

  /* ------------------------------------------------------------------ init */

  document.addEventListener('DOMContentLoaded', () => {
    const sw = initSwitches();
    const nav = initNav();
    initPopovers();
    initTooltips();
    initAccordions();
    initSegmented();
    initReveal();

    $$('[data-open-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => openDialog(document.getElementById(btn.getAttribute('data-open-dialog'))));
    });
    $$('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => closeDialog(btn.closest('.dialog, .sheet')));
    });
    $$('.dialog').forEach((d) => {
      if (d.classList.contains('sheet')) initSheet(d);
      else d.querySelector('.dialog__scrim') && d.querySelector('.dialog__scrim').addEventListener('click', () => closeDialog(d));
      const scrim = d.querySelector('.dialog__scrim');
      if (scrim) scrim.addEventListener('click', () => closeDialog(d));
    });
    $$('.sheet').forEach(initSheet);

    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-toast]');
      if (!t) return;
      toast({
        title: t.getAttribute('data-toast') || 'Message queued',
        body: t.getAttribute('data-toast-body') || 'The control room will pick this up on the next shift.',
        tone: t.getAttribute('data-toast-tone') || 'accent'
      });
    });

    window.KK.ready = true;
    document.dispatchEvent(new CustomEvent('kk:ready'));
    void sw; void nav;
  });

  return {
    $, $$, toast, calm, toastStore: store, announce,
    openDialog, closeDialog, initRange, initCarousel, trap, clamp,
    setCalm: (on) => { document.documentElement.classList.toggle('calm', on); $$('[data-calm-toggle]').forEach((t) => { t.checked = on; }); store.set('kk-calm', on); document.dispatchEvent(new CustomEvent('kk:calm', { detail: { calm: on } })); },
    setHeat: (on) => { $$('[data-heat-toggle]').forEach((t) => { t.checked = on; }); store.set('kk-heat', on); document.dispatchEvent(new CustomEvent('kk:heat', { detail: { on } })); },
    heatOn: () => store.get('kk-heat', true) !== false,
    store,
    ready: false
  };
})();

window.KK = KK;
