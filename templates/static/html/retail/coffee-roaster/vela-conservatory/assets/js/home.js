/* VELA CONSERVATORY — home: counter tabs, roast ledger ages, cupping clock */
(() => {
  'use strict';
  const { $, $$ } = window.VELA;

  /* --------------------------------------------------- counter tabs */
  const tablist = $('[data-tabs]');
  if (tablist) {
    const tabs = $$('[role="tab"]', tablist);
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));

    const select = (index) => {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
      });
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
        select(next);
        tabs[next].focus();
      });
    });
  }

  /* --------------------------------------------------- roast ages */
  const DAY = 86400000;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  $$('[data-roast]').forEach((row) => {
    const el = $('.age', row);
    if (!el) return;
    const d = new Date(row.dataset.roast + 'T00:00:00');
    const days = Math.round((today - d) / DAY);
    let text;
    if (days <= 0) text = 'roasted today';
    else if (days === 1) text = '1 day';
    else text = `${days} days`;
    el.textContent = text;
    if (days >= 0 && days <= 4) el.setAttribute('data-fresh', 'true');
  });

  /* --------------------------------------------------- next cupping */
  const clock = $('[data-cupping]');
  if (clock) {
    // next Thursday 10:00
    const target = new Date(today);
    const delta = (4 - target.getDay() + 7) % 7;
    target.setDate(target.getDate() + (delta === 0 ? 0 : delta));
    target.setHours(10, 0, 0, 0);
    if (target < new Date()) target.setDate(target.getDate() + 7);

    const days = Math.round((target - today) / DAY);
    clock.textContent = days === 0 ? 'Today, 10:00' : days === 1 ? 'Tomorrow, 10:00' : `In ${days} days`;
  }
})();
