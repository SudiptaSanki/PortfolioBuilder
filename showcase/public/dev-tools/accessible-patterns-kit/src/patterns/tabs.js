/*
 * Roving tabindex tabs and toolbar — WAI-ARIA APG tabs + toolbar patterns.
 * No dependencies, ES module.
 *
 * Markup contract: [role="tablist"] with [data-pt-tab] buttons, panels with
 * [data-pt-panel], and a [role="toolbar"] with [data-pt-tool] toggle buttons.
 *
 *   const tabs = createTabsToolbar(document.querySelector('.p-tabs'), {
 *     onEvent: (e) => console.log(e.type),
 *   });
 *
 * Tabs: ← → Home End move and activate, aria-selected and tabindex follow.
 * Toolbar: one tab stop, arrows move focus, Space/Enter toggles aria-pressed.
 */
export function createTabsToolbar(root, { onEvent = () => {} } = {}) {
  const tablist = root.querySelector('[data-pt-tablist]');
  const tabs = Array.from(root.querySelectorAll('[data-pt-tab]'));
  const panels = Array.from(root.querySelectorAll('[data-pt-panel]'));
  const indicator = root.querySelector('[data-pt-indicator]');
  const toolbar = root.querySelector('[data-pt-toolbar]');
  const tools = Array.from(toolbar.querySelectorAll('button'));
  const sample = root.querySelector('[data-pt-sample]');

  let activeTab = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');
  if (activeTab < 0) activeTab = 0;
  let toolStop = 0;
  let lastKey = null;
  let arrowUses = 0;

  const emit = (type, detail = {}) => onEvent({ type, ...detail });

  /* ---------- tabs ---------- */

  function selectTab(index, { focus = false, via = 'pointer' } = {}) {
    activeTab = ((index % tabs.length) + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const on = i === activeTab;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) tabs[activeTab].focus();
    moveIndicator();
    emit('tab', { index: activeTab, id: tabs[activeTab].id, via });
  }

  function moveIndicator() {
    const tab = tabs[activeTab];
    if (!tab || !indicator) return;
    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(index, { via: 'pointer' }));
    tab.addEventListener('keydown', (event) => {
      let next = null;
      if (event.key === 'ArrowRight') next = activeTab + 1;
      else if (event.key === 'ArrowLeft') next = activeTab - 1;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      event.preventDefault();
      lastKey = event.key;
      arrowUses += 1;
      selectTab(next, { focus: true, via: 'keyboard' });
    });
  });

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => moveIndicator());
    ro.observe(tablist);
    tabs.forEach((tab) => ro.observe(tab));
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
  requestAnimationFrame(moveIndicator);
  window.addEventListener('resize', moveIndicator);

  /* ---------- toolbar ---------- */

  function setToolStop(index, { focus = false } = {}) {
    toolStop = ((index % tools.length) + tools.length) % tools.length;
    tools.forEach((tool, i) => { tool.tabIndex = i === toolStop ? 0 : -1; });
    if (focus) tools[toolStop].focus();
    emit('tool-focus', { index: toolStop, label: tools[toolStop].getAttribute('aria-label') || tools[toolStop].textContent.trim() });
  }

  toolbar.addEventListener('keydown', (event) => {
    const current = tools.indexOf(document.activeElement);
    let next = null;
    if (event.key === 'ArrowRight') next = current + 1;
    else if (event.key === 'ArrowLeft') next = current - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tools.length - 1;
    if (next === null) return;
    event.preventDefault();
    lastKey = event.key;
    arrowUses += 1;
    setToolStop(next, { focus: true });
  });

  tools.forEach((tool, index) => {
    tool.addEventListener('focus', () => { if (tool.tabIndex === 0) toolStop = index; });
  });

  tools.forEach((tool) => {
    tool.addEventListener('click', () => {
      if (tool.hasAttribute('data-pt-clear')) {
        tools.forEach((t) => {
          if (t.hasAttribute('data-pt-tool')) t.setAttribute('aria-pressed', 'false');
        });
        sample.className = 'pt-sample';
        emit('clear');
        return;
      }
      const name = tool.dataset.ptTool;
      const on = tool.getAttribute('aria-pressed') === 'true';
      tool.setAttribute('aria-pressed', String(!on));
      sample.classList.toggle(`is-${name}`, !on);
      emit('toggle', { tool: name, pressed: !on });
    });
  });

  return {
    selectTab,
    snapshot: () => {
      const selected = tabs.filter((t) => t.getAttribute('aria-selected') === 'true');
      const visiblePanels = panels.filter((p) => !p.hidden);
      const tab = tabs[activeTab];
      const iRect = indicator ? indicator.getBoundingClientRect() : null;
      const tRect = tab ? tab.getBoundingClientRect() : null;
      return {
        activeTab,
        tabId: tab ? tab.id : null,
        selected: selected.length,
        tabStops: tabs.filter((t) => t.tabIndex === 0).length,
        visiblePanels: visiblePanels.length,
        panelId: visiblePanels[0] ? visiblePanels[0].id : null,
        panelLabelledBy: visiblePanels[0] ? visiblePanels[0].getAttribute('aria-labelledby') : null,
        indicatorDelta: iRect && tRect ? Math.round(Math.abs(iRect.left - tRect.left) + Math.abs(iRect.width - tRect.width)) : null,
        toolStops: tools.filter((t) => t.tabIndex === 0).length,
        pressed: tools.filter((t) => t.getAttribute('aria-pressed') === 'true').length,
        lastKey,
        arrowUses,
      };
    },
  };
}
