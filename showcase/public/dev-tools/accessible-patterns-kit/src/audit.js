/*
 * Live audits. Every row reads the mounted pattern's DOM and its snapshot;
 * nothing is hard-coded as "pass". Idle rows are waiting to be exercised.
 */

const row = (label, value, state) => ({ label, value: String(value), state });
const pass = (label, value) => row(label, value, 'pass');
const fail = (label, value) => row(label, value, 'fail');
const idle = (label, value) => row(label, value, 'idle');

/* ---------- 01 command palette ---------- */

function auditPalette({ instance }) {
  const s = instance.snapshot();
  const dialog = document.getElementById('pp-dialog');
  const input = document.getElementById('pp-input');
  const list = document.getElementById('pp-list');
  const options = Array.from(document.querySelectorAll('#pp-list [role="option"]'));
  const activeEl = s.activeId ? document.getElementById(s.activeId) : null;
  const labelled = dialog ? document.getElementById(dialog.getAttribute('aria-labelledby')) : null;
  const selectedCount = options.filter((o) => o.getAttribute('aria-selected') === 'true').length;

  const rows = [];
  rows.push(dialog && dialog.getAttribute('role') === 'dialog' ? pass('Dialog role', 'dialog') : fail('Dialog role', 'missing'));
  rows.push(dialog && dialog.getAttribute('aria-modal') === 'true' ? pass('aria-modal', 'true') : fail('aria-modal', 'missing'));
  rows.push(labelled ? pass('Named by heading', `#${labelled.id}`) : fail('Named by heading', 'unresolved'));

  if (s.open) rows.push(s.focusInside ? pass('Focus containment', 'inside') : fail('Focus containment', 'escaped'));
  else rows.push(idle('Focus containment', 'closed'));

  rows.push(input && input.getAttribute('aria-expanded') === String(s.open)
    ? pass('aria-expanded tracks state', s.expanded)
    : fail('aria-expanded tracks state', input ? input.getAttribute('aria-expanded') : 'missing'));

  if (s.open && s.results) {
    const good = activeEl && activeEl.getAttribute('role') === 'option' && list && list.contains(activeEl);
    rows.push(good ? pass('Active option resolves', s.activeId) : fail('Active option resolves', s.activeId || 'none'));
    rows.push(selectedCount === 1 ? pass('One selected row', `${selectedCount} selected`) : fail('One selected row', `${selectedCount} selected`));
  } else {
    rows.push(idle('Active option resolves', s.open ? 'no results' : 'closed'));
    rows.push(idle('One selected row', s.open ? 'no results' : 'closed'));
  }

  if (s.lastClose) {
    rows.push(s.lastClose.restored ? pass('Focus returned to opener', s.lastClose.reason) : fail('Focus returned to opener', s.lastClose.reason));
  } else {
    rows.push(idle('Focus returned to opener', 'not closed yet'));
  }

  rows.push(idle('Results', `${s.results} of ${s.total}`));
  return rows;
}

/* ---------- 02 modal + drawer ---------- */

function auditModal({ instance }) {
  const s = instance.snapshot();
  const openPanel = s.open ? document.querySelector(`[data-pm-panel="${s.open}"]`) : document.querySelector('[data-pm-panel="dialog"]');
  const labelEl = openPanel ? document.getElementById(openPanel.getAttribute('aria-labelledby')) : null;

  const rows = [];
  rows.push(openPanel && openPanel.getAttribute('role') === 'dialog' ? pass('Dialog role', 'dialog') : fail('Dialog role', 'missing'));
  rows.push(openPanel && openPanel.getAttribute('aria-modal') === 'true' ? pass('aria-modal', 'true') : fail('aria-modal', 'missing'));
  rows.push(labelEl ? pass('Named by heading', labelEl.textContent.trim().slice(0, 22) || labelEl.id) : fail('Named by heading', 'unresolved'));

  if (s.open) {
    rows.push(s.focusInside ? pass('Focus containment', 'inside panel') : fail('Focus containment', 'escaped'));
    rows.push(s.inertCount > 0 ? pass('Background inert', `${s.inertCount} siblings`) : fail('Background inert', 'not set'));
  } else {
    rows.push(idle('Focus containment', 'closed'));
    rows.push(idle('Background inert', 'restored'));
  }

  if (s.lastClose) {
    const viaKey = s.lastClose.reason === 'escape' || s.lastClose.reason === 'backdrop';
    rows.push(viaKey ? pass('Esc / backdrop dismissed', s.lastClose.reason) : idle('Esc / backdrop dismissed', s.lastClose.reason));
    rows.push(s.lastClose.restored ? pass('Focus returned to trigger', s.openerTag || 'yes') : fail('Focus returned to trigger', 'no'));
  } else {
    rows.push(idle('Esc / backdrop dismissed', 'not yet'));
    rows.push(idle('Focus returned to trigger', 'not yet'));
  }

  const confirmInput = document.querySelector('[data-pm-confirm-input]');
  const confirmBtn = document.querySelector('[data-pm-confirm]');
  const gate = confirmInput && confirmBtn && !confirmInput.value
    ? (confirmBtn.disabled ? pass('Destructive action gated', 'disabled') : fail('Destructive action gated', 'enabled'))
    : idle('Destructive action gated', confirmInput && confirmBtn ? (confirmBtn.disabled ? 'disabled' : 'match typed') : 'missing');
  rows.push(gate);

  const drawerBody = document.querySelector('.pm-drawer-body');
  rows.push(drawerBody && getComputedStyle(drawerBody).overflowY === 'auto'
    ? pass('Drawer scrolls itself', 'overflow-y auto')
    : idle('Drawer scrolls itself', 'missing'));
  return rows;
}

/* ---------- 03 tabs + toolbar ---------- */

function auditTabs({ root, instance }) {
  const s = instance.snapshot();
  const tablist = root.querySelector('[data-pt-tablist]');
  const tabs = Array.from(root.querySelectorAll('[data-pt-tab]'));
  const panel = s.panelId ? document.getElementById(s.panelId) : null;
  const labelledBy = panel ? document.getElementById(panel.getAttribute('aria-labelledby')) : null;

  const rows = [];
  rows.push(tablist && tablist.getAttribute('role') === 'tablist' ? pass('Tablist role', 'tablist') : fail('Tablist role', 'missing'));
  rows.push(s.selected === 1 ? pass('One selected tab', `${s.selected}`) : fail('One selected tab', `${s.selected}`));
  rows.push(s.tabStops === 1 ? pass('One tab stop', `${s.tabStops}`) : fail('One tab stop', `${s.tabStops}`));
  rows.push(panel && labelledBy && labelledBy.id === panel.getAttribute('aria-labelledby')
    ? pass('Panel points back to tab', labelledBy.id)
    : fail('Panel points back to tab', 'unresolved'));
  rows.push(s.visiblePanels === 1 ? pass('One panel exposed', `${s.visiblePanels}`) : fail('One panel exposed', `${s.visiblePanels}`));
  rows.push(s.indicatorDelta !== null && s.indicatorDelta <= 2
    ? pass('Indicator on active tab', `${s.indicatorDelta}px off`)
    : fail('Indicator on active tab', s.indicatorDelta === null ? 'missing' : `${s.indicatorDelta}px off`));

  if (s.arrowUses > 0) rows.push(pass('Arrow keys used', `${s.arrowUses} presses`));
  else rows.push(idle('Arrow keys used', 'not yet'));

  rows.push(s.toolStops === 1 ? pass('Toolbar one tab stop', `${s.toolStops}`) : fail('Toolbar one tab stop', `${s.toolStops}`));
  rows.push(idle('Toolbar toggles pressed', `${s.pressed} of ${root.querySelectorAll('[data-pt-tool]').length}`));
  return rows;
}

/* ---------- 04 combobox ---------- */

function auditCombobox({ root, instance }) {
  const s = instance.snapshot();
  const input = root.querySelector('[data-pc-input]');
  const list = root.querySelector('[data-pc-list]');
  const controls = input ? document.getElementById(input.getAttribute('aria-controls')) : null;
  const activeEl = s.activeId ? document.getElementById(s.activeId) : null;
  const listOptions = Array.from(root.querySelectorAll('[role="option"]'));

  const rows = [];
  rows.push(input && input.getAttribute('role') === 'combobox' ? pass('Combobox role', 'combobox') : fail('Combobox role', 'missing'));
  rows.push(controls && controls === list ? pass('aria-controls resolves', `#${controls.id}`) : fail('aria-controls resolves', 'broken'));
  rows.push(input && input.getAttribute('aria-expanded') === String(s.open)
    ? pass('aria-expanded in sync', s.expanded)
    : fail('aria-expanded in sync', input ? input.getAttribute('aria-expanded') : 'missing'));

  if (s.open && s.results) {
    const good = activeEl && activeEl.getAttribute('role') === 'option' && list && list.contains(activeEl);
    rows.push(good ? pass('Active option resolves', s.activeId) : fail('Active option resolves', s.activeId || 'none'));
    rows.push(listOptions.filter((o) => o.getAttribute('aria-selected') === 'true').length === 1
      ? pass('One active option', `${listOptions.length} options`)
      : fail('One active option', 'selection unclear'));
  } else {
    rows.push(idle('Active option resolves', s.open ? 'no matches' : 'closed'));
    rows.push(idle('One active option', s.open ? 'no matches' : 'closed'));
  }

  if (s.open) rows.push(s.focusOnInput ? pass('Focus stays on input', 'input') : fail('Focus stays on input', 'moved'));
  else rows.push(idle('Focus stays on input', 'closed'));

  const countOk = s.open && s.results === 0 ? /No matches/.test(s.status) : /\d/.test(s.status);
  rows.push(countOk ? pass('Match count announced', s.status.slice(0, 22)) : fail('Match count announced', s.status ? 'no count' : 'empty'));
  rows.push(idle('Selected city', s.selected || 'none'));
  return rows;
}

/* ---------- 05 toast stack ---------- */

function auditToast({ root, instance }) {
  const s = instance.snapshot();
  const region = document.querySelector('[data-to-region]');

  const rows = [];
  rows.push(region && s.inBody ? pass('Live region in place', 'body > region') : fail('Live region in place', 'missing'));
  rows.push(region && s.live === 'polite' ? pass('Politeness', 'polite') : fail('Politeness', s.live || 'none'));
  rows.push(region && /additions/.test(region.getAttribute('aria-relevant') || '')
    ? pass('Announces additions', region.getAttribute('aria-relevant'))
    : fail('Announces additions', 'not set'));

  if (s.visible) rows.push(s.paused ? pass('Timer held', 'paused') : idle('Timer held', 'running'));
  else rows.push(idle('Timer held', 'no toast'));

  if (s.visible) {
    rows.push(s.hasCloseLabel ? pass('Dismiss buttons labelled', `${s.visible} labels`) : fail('Dismiss buttons labelled', 'unlabelled'));
  } else {
    rows.push(idle('Dismiss buttons labelled', 'no toast'));
  }

  rows.push(s.lastDismissed && s.lastDismissed.reason === 'escape'
    ? pass('Esc dismisses focused toast', s.lastDismissed.title.slice(0, 20))
    : idle('Esc dismisses focused toast', s.lastDismissed ? s.lastDismissed.reason : 'not yet'));

  rows.push(idle('On screen', `${s.visible} of 4`));
  if (s.queued) rows.push(idle('Queued', `${s.queued}`));
  return rows;
}

/* ---------- 06 chord registry ---------- */

function auditChords({ root, instance }) {
  const s = instance.snapshot();
  const rows = [];
  rows.push(s.bindings > 0 ? pass('Registry armed', `${s.bindings} bindings`) : fail('Registry armed', 'none'));
  rows.push(idle('Buffer', s.pending || 'empty'));

  if (s.blocked > 0) rows.push(pass('Input guard blocked keys', `${s.blocked}`));
  else rows.push(idle('Input guard blocked keys', 'type in the field'));

  rows.push(s.guardActive ? pass('Guard sees editable focus', 'input') : idle('Guard sees editable focus', 'no'));

  if (s.fired > 0 && s.lastFired) rows.push(pass('Sequence fired', s.lastFired.keys));
  else rows.push(idle('Sequence fired', 'not yet'));

  rows.push(idle('Last result', s.lastResult.slice(0, 30)));
  rows.push(idle('Fires this session', `${s.fired}`));
  return rows;
}

export const AUDITS = {
  palette: auditPalette,
  modal: auditModal,
  tabs: auditTabs,
  combobox: auditCombobox,
  toast: auditToast,
  chords: auditChords,
};

export function scoreRows(rows) {
  const passCount = rows.filter((r) => r.state === 'pass').length;
  const failCount = rows.filter((r) => r.state === 'fail').length;
  return { pass: passCount, fail: failCount, tested: passCount + failCount };
}
