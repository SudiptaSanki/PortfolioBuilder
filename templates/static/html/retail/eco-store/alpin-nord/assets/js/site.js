/* Alpin Nord — shared interface layer
   Navigation, mega menu, drawer, toasts, segmented controls,
   switches, tooltips, popovers, dialogs, bottom sheets, reveal. */

export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- units ---------------- */

const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem("alpin:" + key);
      return v === null ? fallback : JSON.parse(v);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try { localStorage.setItem("alpin:" + key, JSON.stringify(value)); } catch {}
  }
};

export const state = {
  units: store.get("units", "metric"),
  season: store.get("season", "winter")
};

export function setUnits(units, silent = false) {
  state.units = units;
  store.set("units", units);
  if (!silent) document.dispatchEvent(new CustomEvent("an:units", { detail: units }));
}

export const fmt = {
  weight(g) {
    if (state.units === "imperial") return `${Math.round(g * 0.035274)} oz`;
    return `${g.toLocaleString("en-US")} g`;
  },
  weightPair(g) {
    if (state.units === "imperial") return `${Math.round(g * 0.035274)} oz`;
    return `${g.toLocaleString("en-US")} g`;
  },
  temp(c, deg = 1) {
    if (state.units === "imperial") return `${(c * 9 / 5 + 32).toFixed(deg)} °F`;
    return `${c.toFixed(deg)} °C`;
  },
  tempValue(c, deg = 1) {
    return state.units === "imperial" ? (c * 9 / 5 + 32).toFixed(deg) : c.toFixed(deg);
  },
  tempUnit() { return state.units === "imperial" ? "°F" : "°C"; },
  length(cm) {
    if (state.units === "imperial") return `${(cm / 2.54).toFixed(1)} in`;
    return `${cm} cm`;
  },
  snow(cm) {
    if (state.units === "imperial") return `${Math.round(cm / 2.54)} in`;
    return `${cm} cm`;
  },
  speed(ms) {
    if (state.units === "imperial") return `${Math.round(ms * 2.23694)} mph`;
    return `${ms} m/s`;
  },
  price(n) { return `${n.toLocaleString("en-US")} kr`; }
};

/* ---------------- toasts ---------------- */

const toastHost = () => {
  let host = qs("#toasts");
  if (!host) {
    host = document.createElement("div");
    host.id = "toasts";
    host.className = "toasts";
    host.setAttribute("role", "status");
    host.setAttribute("aria-live", "polite");
    document.body.appendChild(host);
  }
  return host;
};

export function toast(title, text = "", tone = "", ms = 4800) {
  const host = toastHost();
  const el = document.createElement("div");
  el.className = "toast" + (tone ? ` toast--${tone}` : "");
  el.innerHTML = `
    <span class="toast__dot" aria-hidden="true"></span>
    <div class="toast__body"><strong></strong><span></span></div>
    <button class="toast__x" type="button" aria-label="Dismiss message">
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 2l8 8M10 2l-8 8"/></svg>
    </button>`;
  qs("strong", el).textContent = title;
  qs(".toast__body span", el).textContent = text;
  host.appendChild(el);

  let remaining = ms;
  let started = 0;
  let timer = 0;
  let paused = false;

  const remove = () => {
    clearTimeout(timer);
    el.classList.add("is-out");
    el.addEventListener("animationend", () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 400);
  };
  const run = () => {
    started = Date.now();
    timer = setTimeout(remove, remaining);
  };
  const pause = () => {
    if (paused) return;
    paused = true;
    clearTimeout(timer);
    remaining -= Date.now() - started;
  };
  const resume = () => {
    if (!paused) return;
    paused = false;
    run();
  };

  el.addEventListener("pointerenter", pause);
  el.addEventListener("pointerleave", resume);
  el.addEventListener("focusin", pause);
  el.addEventListener("focusout", resume);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause(); else resume();
  });
  qs(".toast__x", el).addEventListener("click", remove);
  run();
  return el;
}

/* ---------------- layer stack ---------------- */

const openStack = [];
let lastTrigger = null;

function focusables(root) {
  return qsa(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    root
  ).filter((el) => el.offsetParent !== null || el === document.activeElement);
}

function syncBody() {
  document.body.classList.toggle("is-locked", openStack.length > 0);
}

function pushLayer(el, close, trigger) {
  if (openStack.some((l) => l.el === el)) return;
  openStack.push({ el, close });
  syncBody();
  lastTrigger = trigger || document.activeElement;
}

function popLayer(el) {
  const i = openStack.findIndex((l) => l.el === el);
  if (i < 0) return;
  openStack.splice(i, 1);
  syncBody();
  if (lastTrigger && document.contains(lastTrigger)) {
    try { lastTrigger.focus({ preventScroll: true }); } catch {}
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && openStack.length) {
    const top = openStack[openStack.length - 1];
    e.preventDefault();
    top.close();
    return;
  }
  if (e.key === "Tab" && openStack.length) {
    const top = openStack[openStack.length - 1];
    const list = focusables(top.el);
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

/* ---------------- dialogs & sheets ---------------- */

export function openDialog(sel, trigger) {
  const dlg = typeof sel === "string" ? qs(sel) : sel;
  if (!dlg) return;
  dlg.classList.add("is-open");
  dlg.setAttribute("aria-hidden", "false");
  const close = () => {
    dlg.classList.remove("is-open");
    dlg.setAttribute("aria-hidden", "true");
    popLayer(dlg);
  };
  dlg._close = close;
  pushLayer(dlg, close, trigger);
  const target = qs("[data-autofocus]", dlg) || focusables(dlg)[0];
  setTimeout(() => target && target.focus({ preventScroll: true }), 60);
}

export function openSheet(sel, trigger) {
  const sheet = typeof sel === "string" ? qs(sel) : sel;
  if (!sheet) return;
  sheet.classList.add("is-open");
  sheet.setAttribute("aria-hidden", "false");
  const panel = qs(".sheet__panel", sheet);
  const close = () => {
    sheet.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
    if (panel) panel.style.transform = "";
    popLayer(sheet);
  };
  sheet._close = close;
  pushLayer(sheet, close, trigger);
  const target = qs("[data-autofocus]", sheet) || focusables(sheet)[0];
  setTimeout(() => target && target.focus({ preventScroll: true }), 80);
}

export function initLayers() {
  qsa("[data-open-dialog]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openDialog(btn.dataset.openDialog, btn);
    });
  });
  qsa("[data-open-sheet]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openSheet(btn.dataset.openSheet, btn);
    });
  });
  qsa("[data-close-dialog]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const dlg = btn.closest(".dialog");
      if (dlg && dlg._close) dlg._close();
    })
  );
  qsa("[data-close-sheet]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const sheet = btn.closest(".sheet");
      if (sheet && sheet._close) sheet._close();
    })
  );
  qsa(".dialog .dialog__scrim").forEach((scrim) =>
    scrim.addEventListener("click", () => {
      const dlg = scrim.closest(".dialog");
      if (dlg && dlg._close) dlg._close();
    })
  );
  qsa(".sheet .sheet__scrim").forEach((scrim) =>
    scrim.addEventListener("click", () => {
      const sheet = scrim.closest(".sheet");
      if (sheet && sheet._close) sheet._close();
    })
  );
  // drag a sheet down to dismiss
  qsa(".sheet__grip").forEach((grip) => {
    const sheet = grip.closest(".sheet");
    const panel = qs(".sheet__panel", sheet);
    if (!panel) return;
    let startY = 0;
    let dy = 0;
    let down = false;
    grip.addEventListener("pointerdown", (e) => {
      down = true;
      startY = e.clientY;
      dy = 0;
      panel.style.transition = "none";
      grip.setPointerCapture(e.pointerId);
    });
    grip.addEventListener("pointermove", (e) => {
      if (!down) return;
      dy = Math.max(0, e.clientY - startY);
      panel.style.transform = `translate(-50%, ${dy}px)`;
    });
    const end = () => {
      if (!down) return;
      down = false;
      panel.style.transition = "";
      if (dy > 110 && sheet._close) sheet._close();
      else panel.style.transform = "";
    };
    grip.addEventListener("pointerup", end);
    grip.addEventListener("pointercancel", end);
  });
}

/* ---------------- segmented controls ---------------- */

export function initSeg(root, onChange) {
  const opts = qsa('[role="radio"], [role="tab"]', root);
  const thumb = qs(".seg__thumb", root);
  const isTab = opts[0] && opts[0].getAttribute("role") === "tab";

  const moveThumb = () => {
    const active = opts.find((o) =>
      isTab ? o.getAttribute("aria-selected") === "true" : o.getAttribute("aria-checked") === "true"
    );
    if (!thumb || !active) return;
    thumb.style.setProperty("--seg-w", active.offsetWidth + "px");
    thumb.style.setProperty("--seg-x", active.offsetLeft - 3 + "px");
  };

  const select = (btn, fire = true) => {
    opts.forEach((o) => {
      const on = o === btn;
      o.setAttribute("tabindex", on ? "0" : "-1");
      if (isTab) o.setAttribute("aria-selected", String(on));
      else o.setAttribute("aria-checked", String(on));
    });
    moveThumb();
    if (fire && onChange) onChange(btn.dataset.value, btn);
  };

  opts.forEach((btn) => {
    btn.addEventListener("click", () => select(btn));
    btn.addEventListener("keydown", (e) => {
      const i = opts.indexOf(btn);
      let next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = opts[(i + 1) % opts.length];
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = opts[(i - 1 + opts.length) % opts.length];
      if (e.key === "Home") next = opts[0];
      if (e.key === "End") next = opts[opts.length - 1];
      if (next) {
        e.preventDefault();
        select(next);
        next.focus();
      }
    });
  });

  const active = opts.find((o) => o.getAttribute("tabindex") === "0") || opts[0];
  if (active) select(active, false);
  requestAnimationFrame(moveThumb);
  window.addEventListener("resize", moveThumb);
  return { select: (v) => { const b = opts.find((o) => o.dataset.value === v); if (b) select(b); } };
}

/* ---------------- switches ---------------- */

export function initSwitches() {
  qsa(".switch").forEach((sw) => {
    if (sw.dataset.bound) return;
    sw.dataset.bound = "1";
    const toggle = () => {
      const on = sw.getAttribute("aria-checked") !== "true";
      sw.setAttribute("aria-checked", String(on));
      sw.dispatchEvent(new CustomEvent("switchchange", { bubbles: true, detail: { on } }));
    };
    sw.addEventListener("click", toggle);
    sw.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        toggle();
      }
    });
  });
}

/* ---------------- reveal ---------------- */

export function initReveal() {
  const items = qsa(".reveal");
  if (!items.length) return;
  if (reduced() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------------- header, mega menu, drawer ---------------- */

export function initNav() {
  const trigger = qs("[data-mega-trigger]");
  const mega = qs("#mega");
  if (trigger && mega) {
    let closeTimer = 0;
    let suppressOpen = false;
    const open = () => {
      if (suppressOpen) { suppressOpen = false; return; }
      clearTimeout(closeTimer);
      mega.classList.add("is-open");
      mega.removeAttribute("inert");
      mega.setAttribute("aria-hidden", "false");
      trigger.setAttribute("aria-expanded", "true");
    };
    const close = (refocus = false) => {
      mega.classList.remove("is-open");
      mega.setAttribute("inert", "");
      mega.setAttribute("aria-hidden", "true");
      trigger.setAttribute("aria-expanded", "false");
      if (refocus) {
        suppressOpen = true;
        trigger.focus({ preventScroll: true });
      }
    };
    const schedule = () => {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(close, 160);
    };

    trigger.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "touch") return;
      open();
    });
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      open();
    });
    trigger.addEventListener("pointerleave", schedule);
    trigger.addEventListener("focus", open);
    mega.addEventListener("pointerenter", () => clearTimeout(closeTimer));
    mega.addEventListener("pointerleave", schedule);
    mega.addEventListener("focusout", (e) => {
      if (!mega.contains(e.relatedTarget) && e.relatedTarget !== trigger) schedule();
    });
    mega.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        close(true);
      }
    });
    document.addEventListener("click", (e) => {
      if (!mega.contains(e.target) && !trigger.contains(e.target)) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mega.classList.contains("is-open")) {
        close(true);
      }
    });
  }

  const drawer = qs("#drawer");
  if (!drawer) return;
  const panel = qs(".drawer__panel", drawer);
  let opener = null;

  const open = (btn) => {
    opener = btn || document.activeElement;
    drawer.classList.add("is-open");
    drawer.removeAttribute("inert");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    const focusTarget = qs("[data-drawer-close]", drawer);
    setTimeout(() => focusTarget && focusTarget.focus({ preventScroll: true }), 120);
    pushLayer(drawer, close, opener);
  };
  const close = () => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("inert", "");
    drawer.setAttribute("aria-hidden", "true");
    syncBody();
    popLayer(drawer);
  };
  drawer._close = close;

  qsa("[data-drawer-open]").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      open(btn);
    })
  );
  qsa("[data-drawer-close], .drawer__scrim", drawer).forEach((el) =>
    el.addEventListener("click", close)
  );
  qsa("[data-drawer-toggle]", drawer).forEach((btn) => {
    btn.addEventListener("click", () => {
      const sub = document.getElementById(btn.getAttribute("aria-controls"));
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      if (sub) sub.hidden = expanded;
    });
  });
  qsa("a", drawer).forEach((a) =>
    a.addEventListener("click", () => {
      if (a.dataset.drawerToggle) return;
      if (drawer.classList.contains("is-open")) close();
    })
  );
  drawer.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const list = focusables(panel || drawer);
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/* ---------------- tooltips ---------------- */

let tipEl = null;
let tipShown = false;

function ensureTip() {
  if (!tipEl) {
    tipEl = document.createElement("div");
    tipEl.className = "tip";
    tipEl.setAttribute("role", "tooltip");
    document.body.appendChild(tipEl);
  }
  return tipEl;
}

function placeTip(target) {
  const el = ensureTip();
  const r = target.getBoundingClientRect();
  el.style.left = "0px";
  el.style.top = "0px";
  el.style.maxWidth = Math.min(260, window.innerWidth - 24) + "px";
  const box = el.getBoundingClientRect();
  let x = r.left + r.width / 2 - box.width / 2;
  x = Math.max(10, Math.min(window.innerWidth - box.width - 10, x));
  let y = r.top - box.height - 8;
  if (y < 8) y = r.bottom + 8;
  el.style.left = x + "px";
  el.style.top = y + "px";
}

export function initTooltips() {
  qsa("[data-tip]").forEach((target) => {
    if (target.dataset.tipBound) return;
    target.dataset.tipBound = "1";
    target.setAttribute("aria-describedby", "an-tip");
    let timer = 0;
    const show = () => {
      const el = ensureTip();
      el.textContent = target.dataset.tip;
      el.id = "an-tip";
      el.classList.add("is-open");
      placeTip(target);
      tipShown = true;
    };
    const hide = () => {
      clearTimeout(timer);
      const el = ensureTip();
      el.classList.remove("is-open");
    };
    target.addEventListener("pointerenter", () => {
      const delay = tipShown ? 0 : 380;
      timer = setTimeout(show, delay);
    });
    target.addEventListener("pointerleave", hide);
    target.addEventListener("focus", show);
    target.addEventListener("blur", hide);
    target.addEventListener("click", show);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && tipEl) tipEl.classList.remove("is-open");
  });
  window.addEventListener("scroll", () => tipEl && tipEl.classList.remove("is-open"), { passive: true });
}

/* ---------------- popovers ---------------- */

export function initPopovers() {
  qsa("[data-pop]").forEach((trigger) => {
    const pop = document.getElementById(trigger.dataset.pop);
    if (!pop) return;
    const place = () => {
      const r = trigger.getBoundingClientRect();
      pop.style.left = "0px";
      pop.style.top = "0px";
      const box = pop.getBoundingClientRect();
      let x = r.left + r.width / 2 - box.width / 2;
      x = Math.max(12, Math.min(window.innerWidth - box.width - 12, x));
      let y = r.bottom + 10;
      if (y + box.height > window.innerHeight - 12) y = r.top - box.height - 10;
      pop.style.left = x + "px";
      pop.style.top = y + "px";
      const ox = ((r.left + r.width / 2 - x) / box.width) * 100;
      const oy = y < r.top ? 100 : 0;
      pop.style.setProperty("--origin-x", ox.toFixed(1) + "%");
      pop.style.setProperty("--origin-y", oy + "%");
    };
    const open = () => {
      qsa(".pop.is-open").forEach((p) => p !== pop && p.classList.remove("is-open"));
      pop.classList.add("is-open");
      pop.setAttribute("aria-hidden", "false");
      trigger.setAttribute("aria-expanded", "true");
      place();
    };
    const close = () => {
      pop.classList.remove("is-open");
      pop.setAttribute("aria-hidden", "true");
      trigger.setAttribute("aria-expanded", "false");
    };
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      pop.classList.contains("is-open") ? close() : open();
    });
    document.addEventListener("click", (e) => {
      if (!pop.contains(e.target) && !trigger.contains(e.target)) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        close();
      }
    });
    window.addEventListener("resize", () => {
      if (pop.classList.contains("is-open")) place();
    });
    window.addEventListener("scroll", () => {
      if (pop.classList.contains("is-open")) place();
    }, { passive: true });
  });
}

/* ---------------- misc ---------------- */

export function initAccordions() {
  qsa(".acc").forEach((acc, accIndex) => {
    const items = qsa(".acc__item", acc);
    const sync = () => {
      items.forEach((item, i) => {
        const btn = qs(".acc__btn", item);
        const panel = qs(".acc__panel", item);
        if (!panel) return;
        if (!panel.id) panel.id = `acc-${accIndex}-panel-${i}`;
        btn.setAttribute("aria-controls", panel.id);
        if (btn.getAttribute("aria-expanded") === "true") {
          panel.removeAttribute("aria-hidden");
          panel.removeAttribute("inert");
        } else {
          panel.setAttribute("aria-hidden", "true");
          panel.setAttribute("inert", "");
        }
      });
    };

    qsa(".acc__btn", acc).forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".acc__item");
        const open = btn.getAttribute("aria-expanded") === "true";
        qsa(".acc__item", acc).forEach((other) => {
          qs(".acc__btn", other).setAttribute("aria-expanded", "false");
          other.classList.remove("is-open");
        });
        if (!open) {
          btn.setAttribute("aria-expanded", "true");
          item.classList.add("is-open");
        }
        sync();
      });
    });
    sync();
  });
}

export function initCommon() {
  initSwitches();
  initLayers();
  initAccordions();
  initNav();
  initTooltips();
  initPopovers();
  initReveal();
  qsa("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  initSegUnitControls();
}

export function bindUnitControls() {
  qsa("[data-units]").forEach((seg) => {
    qsa('[role="radio"]', seg).forEach((btn) => {
      const on = btn.dataset.value === state.units;
      btn.setAttribute("aria-checked", String(on));
      btn.setAttribute("tabindex", on ? "0" : "-1");
    });
    initSeg(seg, (value) => setUnits(value));
  });

  document.addEventListener("an:units", () => {
    qsa("[data-units]").forEach((seg) => {
      qsa('[role="radio"]', seg).forEach((btn) => {
        const on = btn.dataset.value === state.units;
        btn.setAttribute("aria-checked", String(on));
        btn.setAttribute("tabindex", on ? "0" : "-1");
      });
    });
    syncUnitThumbs();
  });
}

function syncUnitThumbs() {
  qsa("[data-units]").forEach((seg) => {
    const active = qs('[role="radio"][aria-checked="true"]', seg);
    const thumb = qs(".seg__thumb", seg);
    if (active && thumb) {
      thumb.style.setProperty("--seg-w", active.offsetWidth + "px");
      thumb.style.setProperty("--seg-x", active.offsetLeft - 3 + "px");
    }
  });
}

function initSegUnitControls() {
  bindUnitControls();
}
