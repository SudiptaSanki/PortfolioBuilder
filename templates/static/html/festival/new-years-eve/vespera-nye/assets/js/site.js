/* Vespera NYE — shared interface behaviour. */

/* ---------------------------------------------------------------- toast */
const stack = () => {
  let el = document.querySelector('.toast-stack');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast-stack';
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-atomic', 'false');
    document.body.append(el);
  }
  return el;
};

export function showToast(message, { tone = 'note', time = 4200 } = {}) {
  const host = stack();
  const node = document.createElement('div');
  node.className = `toast toast--${tone}`;
  node.innerHTML = `<span class="toast__dot" aria-hidden="true"></span><span>${message}</span>
    <button class="toast__close" type="button" aria-label="Dismiss message">Close</button>`;
  host.append(node);
  requestAnimationFrame(() => requestAnimationFrame(() => node.classList.add('is-in')));
  let gone = false;
  const dismiss = () => {
    if (gone) return;
    gone = true;
    node.classList.remove('is-in');
    setTimeout(() => node.remove(), 500);
  };
  node.querySelector('.toast__close').addEventListener('click', dismiss);
  setTimeout(dismiss, time);
  return dismiss;
}

/* ---------------------------------------------------------------- strip */
export function initStrip() {
  const strip = document.querySelector('.strip');
  if (!strip) return;
  const onScroll = () => strip.setAttribute('data-stuck', String(window.scrollY > 24));
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
}

/* --------------------------------------------------------------- drawer */
export function initDrawer() {
  const sheet = document.getElementById('sheet');
  if (!sheet) return;
  const openers = document.querySelectorAll('[data-drawer-open]');
  const closers = sheet.querySelectorAll('[data-drawer-close]');
  const panel = sheet.querySelector('.sheet__panel');
  let last = null;

  const focusables = () => [...panel.querySelectorAll('a[href],button:not([disabled])')].filter((n) => n.offsetParent !== null);

  function open() {
    last = document.activeElement;
    sheet.dataset.open = 'true';
    sheet.setAttribute('aria-hidden', 'false');
    openers.forEach((b) => b.setAttribute('aria-expanded', 'true'));
    document.body.classList.add('is-locked');
    setTimeout(() => (focusables()[0] || panel).focus({ preventScroll: true }), 60);
    sheet.addEventListener('keydown', onKey);
  }
  function close() {
    sheet.dataset.open = 'false';
    sheet.setAttribute('aria-hidden', 'true');
    openers.forEach((b) => b.setAttribute('aria-expanded', 'false'));
    document.body.classList.remove('is-locked');
    sheet.removeEventListener('keydown', onKey);
    if (last) last.focus({ preventScroll: true });
  }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const list = focusables();
    if (!list.length) return;
    const first = list[0];
    const lastEl = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
  }
  openers.forEach((b) => b.addEventListener('click', () => (sheet.dataset.open === 'true' ? close() : open())));
  closers.forEach((b) => b.addEventListener('click', close));
  sheet.querySelector('.sheet__scrim').addEventListener('click', close);
  addEventListener('resize', () => { if (innerWidth >= 720 && sheet.dataset.open === 'true') close(); });
}

/* --------------------------------------------------------------- reveal */
export function initReveal() {
  const nodes = [...document.querySelectorAll('[data-reveal]')];
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window)) { nodes.forEach((n) => n.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const gi = el.dataset.revealDelay;
      if (gi) el.style.setProperty('--d', `${gi}ms`);
      el.classList.add('is-in');
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  nodes.forEach((n) => io.observe(n));
}

/* ------------------------------------------------------------ countdown */
export function initCountdowns(target = '2027-01-01T00:00:00') {
  const zones = [...document.querySelectorAll('[data-countdown]')];
  if (!zones.length) return;
  const when = new Date(target).getTime();
  const pad = (n) => String(n).padStart(2, '0');

  zones.forEach((zone) => {
    const cells = {};
    zone.querySelectorAll('[data-unit]').forEach((cell) => { cells[cell.dataset.unit] = cell; });
    const setCell = (unit, value) => {
      const cell = cells[unit];
      if (!cell) return;
      const num = cell.querySelector('.cd__num');
      if (!num) { cell.textContent = pad(value); return; }
      if (num.textContent !== pad(value)) {
        num.textContent = pad(value);
        num.classList.remove('tick');
        void num.offsetWidth;
        num.classList.add('tick');
      }
    };
    const tick = () => {
      const diff = when - Date.now();
      if (diff <= 0) {
        zone.dataset.done = 'true';
        Object.keys(cells).forEach((u) => setCell(u, 0));
        return;
      }
      const s = Math.floor(diff / 1000);
      setCell('days', Math.floor(s / 86400));
      setCell('hours', Math.floor((s % 86400) / 3600));
      setCell('minutes', Math.floor((s % 3600) / 60));
      setCell('seconds', s % 60);
    };
    tick();
    setInterval(tick, 1000);
  });
}

/* ---------------------------------------------------------------- share */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.append(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    return ok;
  }
}

export function initShare() {
  document.querySelectorAll('[data-share]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ok = await copyText(location.href.split('#')[0]);
      showToast(ok ? 'Link copied — send it to whoever you want beside you.' : 'Copy failed. The address bar has it.', { tone: ok ? 'ok' : 'note' });
    });
  });
}

/* ------------------------------------------------------------ clock chip */
export function initLocalClock() {
  const els = document.querySelectorAll('[data-clock]');
  if (!els.length) return;
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const tick = () => els.forEach((el) => { el.textContent = fmt.format(new Date()); });
  tick();
  setInterval(tick, 1000);
}

/* ---------------------------------------------------------- pointer tilt */
export function initTilt(selector = '[data-tilt]') {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll(selector).forEach((card) => {
    const strength = Number(card.dataset.tilt) || 6;
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--tx', `${(-y * strength).toFixed(2)}deg`);
      card.style.setProperty('--ty', `${(x * strength).toFixed(2)}deg`);
      card.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tx', '0deg');
      card.style.setProperty('--ty', '0deg');
    });
  });
}

/* ---------------------------------------------------------------- misc */
export function initPage() {
  initStrip();
  initDrawer();
  initReveal();
  initShare();
  initLocalClock();

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
}
