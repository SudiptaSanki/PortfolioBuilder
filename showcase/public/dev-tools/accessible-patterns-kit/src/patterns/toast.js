/*
 * Accessible toast stack — polite live region with pausable timers.
 * No dependencies, ES module.
 *
 * Markup contract: a stack element with [data-to-region] that carries
 * aria-live="polite" and is already in the DOM before any toast arrives.
 *
 *   const toasts = createToastStack(document.querySelector('.p-toast'));
 *   toasts.push({ tone: 'success', title: 'Saved', body: '...' });
 *
 * Hover or focus holds every timer; Esc dismisses the focused toast; the
 * close button is labelled with the toast title.
 */
export function createToastStack(root, { onEvent = () => {} } = {}) {
  const region = root.querySelector('[data-to-region]');
  const pauseBtn = root.querySelector('[data-to-pause]');
  const clearBtn = root.querySelector('[data-to-clear]');
  const buttons = Array.from(root.querySelectorAll('[data-to-push]'));

  document.body.appendChild(region);

  const MAX_VISIBLE = 4;
  const DEFAULT_MS = 5600;
  const live = new Set();
  const queue = [];
  const byId = new Map();
  let uid = 0;
  let pauseAll = false;
  let hovering = false;
  let lastDismissed = null;

  const emit = (type, detail = {}) => onEvent({ type, ...detail });

  const COPY = {
    success: { title: 'Deploy finished', body: 'v4f21c is live in 3 regions after a 48s build.' },
    info: { title: 'Weekly report is ready', body: '12 deploys, 4 rollbacks and 1 incident, summarised.' },
    warning: { title: 'Rate limit at 82%', body: 'Requests above 90% wait in the queue. Raise the cap in settings.' },
    batch: [
      { tone: 'success', title: 'Backup complete', body: 'Snapshot saved to eu-west-1.' },
      { tone: 'info', title: 'Review requested', body: 'ana asked for a pass on PR #482.' },
      { tone: 'warning', title: 'Certificate expires soon', body: 'Renews in 6 days, or manually today.' },
    ],
  };

  const ICONS = {
    success: '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="m3.6 8.4 2.9 2.9 5.9-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    info: '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 7.2v4M8 4.9v.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    warning: '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 2.6 14 13.4H2z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 6.4v3M8 11.2v.1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  };

  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- timers ---------- */

  function isPaused() {
    return pauseAll || hovering || region.contains(document.activeElement);
  }

  function startTimer(item) {
    const duration = item.duration;
    let remaining = duration;
    let last = performance.now();

    function frame(now) {
      if (item.removed) return;
      const paused = isPaused();
      const delta = now - last;
      last = now;
      if (!paused) remaining -= delta;
      const ratio = Math.max(0, Math.min(1, remaining / duration));
      item.bar.style.transform = `scaleX(${ratio})`;
      item.el.classList.toggle('is-paused', paused && remaining > 0);
      if (remaining <= 0) {
        dismiss(item, 'timeout');
        return;
      }
      item.raf = requestAnimationFrame(frame);
    }
    item.raf = requestAnimationFrame(frame);
  }

  /* ---------- lifecycle ---------- */

  function spawn(data) {
    if (live.size >= MAX_VISIBLE) {
      queue.push(data);
      emit('queued', { queued: queue.length });
      return null;
    }

    const tone = data.tone || 'info';
    const duration = data.duration || DEFAULT_MS;
    const id = ++uid;
    const el = document.createElement('div');
    el.className = 'to-toast';
    el.dataset.tone = tone;
    el.dataset.id = String(id);
    el.innerHTML = `
      <span class="to-ico" aria-hidden="true">${ICONS[tone] || ICONS.info}</span>
      <div class="to-copy">
        <p class="to-title">${escapeHtml(data.title)}</p>
        ${data.body ? `<p class="to-body">${escapeHtml(data.body)}</p>` : ''}
      </div>
      <span class="to-paused" aria-hidden="true">paused</span>
      <button class="to-close" type="button" data-to-close aria-label="Dismiss notification: ${escapeHtml(data.title)}">
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="m4.5 4.5 7 7M11.5 4.5l-7 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </button>
      <span class="to-bar" aria-hidden="true"></span>`;

    region.appendChild(el);
    const item = {
      id,
      el,
      bar: el.querySelector('.to-bar'),
      duration,
      removed: false,
      raf: 0,
    };
    live.add(item);
    byId.set(id, item);
    startTimer(item);
    emit('push', { tone, title: data.title, visible: live.size });
    return item;
  }

  function dismiss(item, reason = 'button') {
    if (!item || item.removed) return;
    item.removed = true;
    cancelAnimationFrame(item.raf);
    live.delete(item);
    byId.delete(item.id);
    lastDismissed = { title: item.el.querySelector('.to-title').textContent, reason };
    item.el.classList.add('is-out');
    item.el.querySelectorAll('button').forEach((b) => { b.disabled = true; });
    window.setTimeout(() => {
      item.el.remove();
      pump();
    }, 170);
    emit('dismiss', { reason, visible: live.size });
  }

  function pump() {
    while (live.size < MAX_VISIBLE && queue.length) spawn(queue.shift());
  }

  /* ---------- events ---------- */

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tone = btn.dataset.toPush;
      const copy = COPY[tone] || COPY.info;
      spawn({ tone, ...copy });
    });
  });

  const batchBtn = root.querySelector('[data-to-batch]');
  if (batchBtn) {
    batchBtn.addEventListener('click', () => {
      COPY.batch.forEach((toast, i) => window.setTimeout(() => spawn({ ...toast }), i * 160));
      emit('batch');
    });
  }

  pauseBtn.addEventListener('click', () => {
    pauseAll = !pauseAll;
    pauseBtn.setAttribute('aria-pressed', String(pauseAll));
    emit('pause', { paused: pauseAll });
  });

  clearBtn.addEventListener('click', () => {
    queue.length = 0;
    Array.from(live).forEach((item) => dismiss(item, 'clear'));
    emit('clear');
  });

  region.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-to-close]');
    if (!btn) return;
    dismiss(byId.get(Number(btn.closest('.to-toast').dataset.id)), 'button');
  });

  region.addEventListener('mouseenter', () => { hovering = true; });
  region.addEventListener('mouseleave', () => { hovering = false; });

  region.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    const focused = Array.from(live).find((item) => item.el.contains(document.activeElement));
    dismiss(focused || Array.from(live).pop(), 'escape');
  });

  return {
    push: spawn,
    clear: () => { queue.length = 0; Array.from(live).forEach((item) => dismiss(item, 'clear')); },
    snapshot: () => ({
      visible: live.size,
      queued: queue.length,
      paused: isPaused(),
      pauseAll,
      hovering,
      inBody: region.parentElement === document.body,
      live: region.getAttribute('aria-live'),
      titles: Array.from(live).map((item) => item.el.querySelector('.to-title').textContent),
      closeLabels: Array.from(live).map((item) => item.el.querySelector('[data-to-close]').getAttribute('aria-label')),
      hasCloseLabel: Array.from(live).every((item) => !!item.el.querySelector('[data-to-close]').getAttribute('aria-label')),
      lastDismissed,
    }),
  };
}
