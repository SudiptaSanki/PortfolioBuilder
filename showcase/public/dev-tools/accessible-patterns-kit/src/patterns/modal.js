/*
 * Focus-trapped modal and drawer — WAI-ARIA APG dialog pattern.
 * No dependencies, ES module.
 *
 * Markup contract: [data-pm-open="dialog|drawer"] triggers inside the root,
 * one [data-pm-layer] overlay holding a panel per kind, each with
 * role="dialog" aria-modal="true" and a labelled heading.
 *
 *   const dialogs = createDialog(document.querySelector('.p-modal'), {
 *     onEvent: (e) => console.log(e.type, e.kind),
 *   });
 *
 * The overlay moves to <body>; everything else on the page gets `inert` while
 * a panel is open. Tab and Shift+Tab wrap inside, Esc and the backdrop close,
 * and focus returns to the trigger.
 */
export function createDialog(root, { onEvent = () => {} } = {}) {
  const layer = root.querySelector('[data-pm-layer]');
  const panels = {
    dialog: root.querySelector('[data-pm-panel="dialog"]'),
    drawer: root.querySelector('[data-pm-panel="drawer"]'),
  };
  const triggers = root.querySelectorAll('[data-pm-open]');
  const confirmInput = panels.dialog.querySelector('[data-pm-confirm-input]');
  const confirmBtn = panels.dialog.querySelector('[data-pm-confirm]');
  const errorEl = panels.dialog.querySelector('[data-pm-error]');
  const uptime = panels.drawer.querySelector('#pm-uptime');
  const uptimeOut = panels.drawer.querySelector('[data-pm-uptime]');
  const resetBtn = panels.drawer.querySelector('[data-pm-reset]');
  const applyBtn = panels.drawer.querySelector('[data-pm-apply]');

  document.body.appendChild(layer);

  const target = 'staging-eu-2';
  let kind = null;
  let opener = null;
  let lastClose = null;
  let closeTimer = 0;
  let inerted = [];

  const emit = (type, detail = {}) => onEvent({ type, ...detail });
  const panel = () => (kind ? panels[kind] : null);

  /* ---------- background isolation ---------- */

  function isolate(on) {
    if (on) {
      inerted = Array.from(document.body.children)
        .filter((el) => el !== layer && !['SCRIPT', 'STYLE', 'LINK', 'TEMPLATE'].includes(el.tagName))
        .map((el) => ({ el, was: el.inert }));
      inerted.forEach(({ el }) => { el.inert = true; });
    } else {
      inerted.forEach(({ el, was }) => { el.inert = was; });
      inerted = [];
    }
  }

  /* ---------- focus trap ---------- */

  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function focusables() {
    return Array.from(panel().querySelectorAll(FOCUSABLE))
      .filter((el) => el.getClientRects().length > 0);
  }

  function firstFocus() {
    const p = panel();
    if (!p) return null;
    return p.querySelector('[data-pm-autofocus]') || focusables()[0] || p;
  }

  function trapTab(event) {
    const f = focusables();
    if (!f.length) { event.preventDefault(); panel().focus(); return; }
    const first = f[0];
    const last = f[f.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (!f.includes(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- open / close ---------- */

  function open(kindName, trigger) {
    if (kind === kindName) return;
    if (kind) close('switch');
    kind = kindName;
    opener = trigger instanceof HTMLElement ? trigger : document.activeElement;
    window.clearTimeout(closeTimer);

    layer.hidden = false;
    layer.dataset.kind = kindName;
    layer.classList.remove('is-closing');
    panels.dialog.hidden = kindName !== 'dialog';
    panels.drawer.hidden = kindName !== 'drawer';
    panels.dialog.removeAttribute('aria-hidden');
    panels.drawer.removeAttribute('aria-hidden');

    isolate(true);
    document.body.classList.add('pm-lock');

    const f = firstFocus();
    requestAnimationFrame(() => { if (f) f.focus(); });
    emit('open', { kind: kindName });
  }

  function close(reason = 'programmatic') {
    if (!kind) return;
    const closedKind = kind;
    const p = panels[closedKind];
    kind = null;

    p.setAttribute('aria-hidden', 'true');
    layer.classList.add('is-closing');
    isolate(false);
    document.body.classList.remove('pm-lock');

    if (opener && document.contains(opener) && !opener.inert) opener.focus();
    lastClose = { reason, kind: closedKind, restored: !!opener && document.activeElement === opener };

    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      layer.hidden = true;
      layer.classList.remove('is-closing');
      panels.dialog.hidden = true;
      panels.drawer.hidden = true;
      p.removeAttribute('aria-hidden');
    }, 160);

    emit('close', { kind: closedKind, reason, restored: lastClose.restored });
  }

  /* ---------- triggers + dismissal ---------- */

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => open(trigger.dataset.pmOpen, trigger));
  });

  layer.querySelector('.pm-scrim').addEventListener('click', () => close('backdrop'));

  layer.querySelectorAll('[data-pm-close]').forEach((btn) => {
    if (btn.classList.contains('pm-scrim')) return;
    btn.addEventListener('click', () => close('button'));
  });

  layer.addEventListener('keydown', (event) => {
    if (!kind) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close('escape');
      return;
    }
    if (event.key === 'Tab') trapTab(event);
  });

  document.addEventListener('focusin', (event) => {
    if (!kind) return;
    const p = panel();
    if (p && !p.contains(event.target)) {
      const f = firstFocus();
      if (f) f.focus();
    }
  });

  /* ---------- delete confirmation ---------- */

  function checkMatch() {
    const ok = confirmInput.value.trim() === target;
    confirmBtn.disabled = !ok;
    if (ok) errorEl.hidden = true;
    return ok;
  }

  confirmInput.addEventListener('input', () => {
    errorEl.hidden = true;
    checkMatch();
  });

  confirmInput.addEventListener('blur', () => {
    if (confirmInput.value.trim() && !checkMatch()) errorEl.hidden = false;
  });

  confirmInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && checkMatch()) {
      event.preventDefault();
      confirmAction();
    }
  });

  function confirmAction() {
    emit('confirm', { environment: target });
    close('confirm');
  }

  confirmBtn.addEventListener('click', confirmAction);

  /* ---------- drawer controls ---------- */

  function syncUptime() {
    uptimeOut.textContent = `${Number(uptime.value)}%`;
  }
  uptime.addEventListener('input', syncUptime);
  syncUptime();

  resetBtn.addEventListener('click', () => {
    panels.drawer.querySelectorAll('input[type="checkbox"]').forEach((box) => { box.checked = box.value === 'ready'; });
    panels.drawer.querySelector('input[type="radio"][value="all"]').checked = true;
    uptime.value = '99';
    syncUptime();
    emit('reset');
  });

  applyBtn.addEventListener('click', () => {
    const status = Array.from(panels.drawer.querySelectorAll('input[name="pm-status"]:checked')).map((i) => i.value);
    const region = panels.drawer.querySelector('input[name="pm-region"]:checked').value;
    emit('apply', { status, region, uptime: Number(uptime.value) });
    close('apply');
  });

  return {
    open,
    close,
    isOpen: () => kind,
    snapshot: () => ({
      open: kind,
      focusInside: kind ? panel().contains(document.activeElement) : false,
      focusedRole: kind && document.activeElement ? document.activeElement.tagName.toLowerCase() : null,
      inertCount: inerted.length,
      lastClose,
      openerTag: opener ? opener.tagName.toLowerCase() : null,
      confirmReady: !confirmBtn.disabled,
    }),
  };
}
