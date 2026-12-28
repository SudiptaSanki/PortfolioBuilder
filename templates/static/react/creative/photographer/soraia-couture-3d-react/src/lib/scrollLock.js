const LOCK_CLASSES = ['is-loading', 'menu-open', 'dialog-open', 'look-dialog-open'];

function anyLocked() {
  const h = document.documentElement;
  return LOCK_CLASSES.some((c) => h.classList.contains(c));
}

/** Remember the scrollbar width before hiding overflow so the layout never jumps. */
export function measureScrollbar() {
  if (typeof window === 'undefined') return;
  if (anyLocked()) return;
  const h = document.documentElement;
  const sbw = Math.max(0, window.innerWidth - h.clientWidth);
  h.style.setProperty('--sbw', `${sbw}px`);
}

export function setLock(className, on) {
  const h = document.documentElement;
  if (on && !anyLocked()) {
    const sbw = Math.max(0, window.innerWidth - h.clientWidth);
    h.style.setProperty('--sbw', `${sbw}px`);
  }
  h.classList.toggle(className, on);
}
