import { define } from '../_kit.js';

/* 24 — Leeway safe submenu
   A compact navigation with two hover submenus that stay open while the
   pointer travels diagonally toward them. The last point inside the trigger
   and the two near corners of the submenu form a safe triangle; pointer
   moves that stay inside it (or inside either panel) cancel the 300 ms close
   timer. A faint lime ghost triangle shows the leeway in real time. Click
   pins the menu for touch; Enter / ArrowDown / Escape work from keyboard. */

export const meta = {
  slug: 'leeway-safe-submenu',
  name: 'Leeway safe submenu',
  group: 'Inputs, Toggles & Micro-Flows',
  blurb: 'A smart safe-triangle hover submenu that stays open while you move diagonally toward it. The last point inside the trigger and the two near corners of the submenu form a safe triangle; pointer moves that stay inside it or inside either panel cancel the 300 ms close timer, and a faint lime ghost triangle draws that leeway live. Click pins the menu for touch, Enter or ArrowDown opens from the keyboard, and Escape closes.',
  hint: 'hover Studio or Archive · move diagonally down into the submenu · watch the ghost triangle hold it open'
};

const MENUS = [
  {
    id: 'studio', label: 'Studio',
    items: [
      { name: 'Prints', code: 'ST-01', note: 'Archival pigment on cotton rag, editions of 40.' },
      { name: 'Editions', code: 'ST-02', note: 'Bound folios with a signed colophon plate.' },
      { name: 'Framing', code: 'ST-03', note: 'Blackened oak, museum glass, float mount.' }
    ]
  },
  {
    id: 'archive', label: 'Archive',
    items: [
      { name: 'Catalogue 24', code: 'AR-14', note: 'Eleven plates from the winter studio series.' },
      { name: 'Catalogue 25', code: 'AR-15', note: 'Field notes and contact sheets from the coast.' },
      { name: 'Index', code: 'AR-00', note: 'A full alphabetical index of every edition.' }
    ]
  }
];

const itemHtml = MENUS.map(function (m, mi) {
  const items = m.items.map(function (it) {
    return '<button class="fx-lss__option" type="button" role="menuitem" data-pick="' + it.name + '" data-note="' + it.note + '"><span class="fx-lss__optname">' + it.name + '</span><span class="fx-lss__optcode">' + it.code + '</span></button>';
  }).join('');
  return '<div class="fx-lss__item" data-item="' + m.id + '">' +
    '<button class="fx-lss__trigger" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="fx-lss-menu-' + mi + '" data-trigger="' + m.id + '">' + m.label +
      '<svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 3.6 5 6.6l3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>' +
    '</button>' +
    '<div class="fx-lss__menu" id="fx-lss-menu-' + mi + '" role="menu" aria-label="' + m.label + ' submenu" data-menu="' + m.id + '" hidden>' + items + '</div>' +
  '</div>';
}).join('');

const html = `
<div class="fx-lss__inner" data-root>
  <div class="fx-lss__card">
    <div class="fx-lss__hud">
      <span class="fx-lss__tag"><i aria-hidden="true"></i>LEEWAY · SAFE SUBMENU</span>
      <span class="fx-lss__read" data-read>CLOSED · HOVER A MENU</span>
    </div>

    <div class="fx-lss__navwrap">
      <nav class="fx-lss__nav" aria-label="Studio navigation" data-nav>
${itemHtml}
        <button class="fx-lss__trigger fx-lss__trigger--plain" type="button" data-plain>Contact</button>
      </nav>
      <svg class="fx-lss__ghost" data-ghost aria-hidden="true"><polygon data-poly points="0,0 0,0 0,0" /></svg>
    </div>

    <div class="fx-lss__picked">
      <span class="fx-lss__picked-code" data-pcode>ST-01</span>
      <div>
        <p class="fx-lss__picked-name" data-pname>Prints</p>
        <p class="fx-lss__picked-note" data-pnote>Archival pigment on cotton rag, editions of 40.</p>
      </div>
    </div>

    <p class="fx-lss__hint">SAFE TRIANGLE · 300 MS CLOSE GRACE · CLICK PINS FOR TOUCH</p>
  </div>
</div>
`;

const css = `
.fx-lss{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-lss,.fx-lss *,.fx-lss *::before,.fx-lss *::after{box-sizing:border-box}
.fx-lss__inner{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(90% 85% at 50% 34%,#15122A 0%,#08090C 58%,#05060A 100%)}
.fx-lss__card{display:flex;flex-direction:column;gap:12px;width:min(100%,430px);padding:18px 18px 14px;border-radius:24px;border:1px solid rgba(244,244,241,.14);background:linear-gradient(170deg,rgba(24,21,42,.94),rgba(10,10,16,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 24px 50px rgba(0,0,0,.48)}
.fx-lss__hud{display:flex;align-items:center;justify-content:space-between;gap:8px}
.fx-lss__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-lss__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-lss__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.08em;color:#A3E635;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-lss__navwrap{position:relative;padding-bottom:108px}
.fx-lss__nav{position:relative;z-index:12;display:flex;align-items:center;gap:4px;padding:5px;border-radius:15px;border:1px solid rgba(244,244,241,.14);background:rgba(8,9,14,.72)}
.fx-lss__item{position:relative;flex:1 1 0}
.fx-lss__trigger{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:5px;width:100%;min-height:44px;padding:0 12px;border:0;border-radius:11px;background:transparent;color:#C6C1DC;font-family:inherit;font-size:13px;font-weight:600;letter-spacing:-.02em;cursor:pointer;outline:none;white-space:nowrap;touch-action:manipulation;transition:background .22s,color .22s}
.fx-lss__trigger svg{transition:transform .3s cubic-bezier(.2,1.4,.4,1)}
.fx-lss__trigger[aria-expanded="true"]{background:rgba(167,139,250,.2);color:#F7FEE7}
.fx-lss__trigger[aria-expanded="true"] svg{transform:rotate(180deg)}
.fx-lss__trigger:focus-visible{outline:2px solid #A3E635;outline-offset:2px}
@media (hover:hover){
  .fx-lss__trigger:hover{background:rgba(167,139,250,.13);color:#F4F4F1}
}
.fx-lss__trigger--plain{flex:1 1 0;width:auto}
.fx-lss__menu{position:absolute;left:0;top:calc(100% + 8px);z-index:14;min-width:168px;display:flex;flex-direction:column;gap:2px;padding:6px;border-radius:15px;border:1px solid rgba(167,139,250,.42);background:linear-gradient(170deg,rgba(34,29,58,.98),rgba(12,11,20,.99));box-shadow:0 20px 42px rgba(0,0,0,.56),inset 0 1px 0 rgba(255,255,255,.1);animation:fx-lss-in .22s cubic-bezier(.2,1.2,.3,1)}
.fx-lss__menu[hidden]{display:none}
@keyframes fx-lss-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.fx-lss__option{appearance:none;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px;padding:0 11px;border:0;border-radius:10px;background:transparent;color:#DDD8F0;font-family:inherit;font-size:12.5px;font-weight:500;letter-spacing:-.01em;text-align:left;cursor:pointer;outline:none;touch-action:manipulation;transition:background .2s,color .2s}
.fx-lss__option:focus-visible{outline:2px solid #A3E635;outline-offset:-2px}
@media (hover:hover){
  .fx-lss__option:hover{background:rgba(163,230,53,.16);color:#F7FEE7}
}
.fx-lss__optcode{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.1em;color:#A3E635}
/* ghost safe triangle overlay */
.fx-lss__ghost{position:absolute;left:0;top:0;width:100%;height:100%;z-index:11;pointer-events:none;overflow:visible;opacity:0;transition:opacity .2s}
.fx-lss__ghost.is-on{opacity:1}
.fx-lss__ghost polygon{fill:rgba(163,230,53,.09);stroke:rgba(163,230,53,.7);stroke-width:1;stroke-dasharray:3 3;vector-effect:non-scaling-stroke}
.fx-lss__picked{display:flex;gap:11px;align-items:flex-start;padding:11px 12px;border-radius:16px;border:1px solid rgba(244,244,241,.1);background:rgba(8,9,14,.66)}
.fx-lss__picked-code{flex:none;display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:44px;border-radius:12px;border:1px solid rgba(163,230,53,.36);background:rgba(163,230,53,.1);color:#D9F99D;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;font-weight:700;letter-spacing:.06em}
.fx-lss__picked-name{margin:0 0 2px;font-size:14px;font-weight:600;letter-spacing:-.02em;color:#F4F4F1}
.fx-lss__picked-note{margin:0;font-size:11.5px;line-height:1.48;color:#A9A4C0;text-wrap:pretty}
.fx-lss__hint{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6);text-align:center}
@container (max-width:390px){
  .fx-lss__inner{padding:8px}
  .fx-lss__card{padding:14px 12px 11px;border-radius:20px}
  .fx-lss__trigger{font-size:12px;padding:0 8px}
  .fx-lss__read,.fx-lss__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-lss__trigger,.fx-lss__trigger svg,.fx-lss__menu,.fx-lss__ghost,.fx-lss__option{transition:none !important;animation:none !important}
}
`;

const itemTw = MENUS.map(function (m, mi) {
  const items = m.items.map(function (it) {
    return '<button class="fx-lss__option flex min-h-11 cursor-pointer touch-manipulation items-center justify-between gap-3 rounded-[10px] px-[11px] text-left font-medium" type="button" role="menuitem" data-pick="' + it.name + '" data-note="' + it.note + '"><span class="fx-lss__optname">' + it.name + '</span><span class="fx-lss__optcode font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.1em]">' + it.code + '</span></button>';
  }).join('');
  return '<div class="fx-lss__item relative flex-1" data-item="' + m.id + '">' +
    '<button class="fx-lss__trigger inline-flex min-h-11 w-full cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-[11px] px-3 font-semibold" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="fx-lss-menu-' + mi + '" data-trigger="' + m.id + '">' + m.label +
      '<svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 3.6 5 6.6l3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>' +
    '</button>' +
    '<div class="fx-lss__menu absolute left-0 top-full z-[14] mt-2 flex min-w-[168px] flex-col gap-0.5 rounded-[15px] p-1.5" id="fx-lss-menu-' + mi + '" role="menu" aria-label="' + m.label + ' submenu" data-menu="' + m.id + '" hidden>' + items + '</div>' +
  '</div>';
}).join('\n        ');

const twHtml = `
<div class="fx-lss__inner absolute inset-0 flex items-center justify-center overflow-hidden p-4" data-root>
  <div class="fx-lss__card flex w-[min(100%,430px)] flex-col gap-3 rounded-3xl px-[18px] pb-3.5 pt-[18px]">
    <div class="fx-lss__hud flex items-center justify-between gap-2">
      <span class="fx-lss__tag inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>LEEWAY · SAFE SUBMENU</span>
      <span class="fx-lss__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.08em]" data-read>CLOSED · HOVER A MENU</span>
    </div>

    <div class="fx-lss__navwrap relative pb-[108px]">
      <nav class="fx-lss__nav relative z-[12] flex items-center gap-1 rounded-[15px] p-[5px]" aria-label="Studio navigation" data-nav>
        ${itemTw}
        <button class="fx-lss__trigger fx-lss__trigger--plain inline-flex min-h-11 flex-1 cursor-pointer touch-manipulation items-center justify-center rounded-[11px] px-3 font-semibold" type="button" data-plain>Contact</button>
      </nav>
      <svg class="fx-lss__ghost absolute left-0 top-0 z-[11] h-full w-full overflow-visible" data-ghost aria-hidden="true"><polygon data-poly points="0,0 0,0 0,0" /></svg>
    </div>

    <div class="fx-lss__picked flex items-start gap-3 rounded-2xl px-3 py-2.5">
      <span class="fx-lss__picked-code inline-flex h-11 min-w-11 flex-none items-center justify-center rounded-xl font-[Commit_Mono,ui-monospace,monospace] text-[8px] font-bold tracking-[0.06em]" data-pcode>ST-01</span>
      <div>
        <p class="fx-lss__picked-name m-0 mb-0.5 text-sm font-semibold" data-pname>Prints</p>
        <p class="fx-lss__picked-note m-0 text-[11.5px]">Archival pigment on cotton rag, editions of 40.</p>
      </div>
    </div>

    <p class="fx-lss__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">SAFE TRIANGLE · 300 MS CLOSE GRACE · CLICK PINS FOR TOUCH</p>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const readEl = root.querySelector('[data-read]');
  const navwrap = root.querySelector('.fx-lss__navwrap');
  const ghost = root.querySelector('[data-ghost]');
  const poly = root.querySelector('[data-poly]');
  const pcode = root.querySelector('[data-pcode]');
  const pname = root.querySelector('[data-pname]');
  const pnote = root.querySelector('[data-pnote]');
  const plain = root.querySelector('[data-plain]');

  const items = Array.from(root.querySelectorAll('[data-item]'));
  const triggers = Array.from(root.querySelectorAll('[data-trigger]'));
  const menus = Array.from(root.querySelectorAll('[data-menu]'));
  const options = Array.from(root.querySelectorAll('[data-pick]'));

  let openId = null;
  let pinned = false;
  let closeTimer = 0;
  let anchor = null; /* {x, y} last point inside trigger */
  let held = 0;
  let heldThisHover = false;
  let pointer = null;

  function triggerOf(id) { return root.querySelector('[data-trigger="' + id + '"]'); }
  function menuOf(id) { return root.querySelector('[data-menu="' + id + '"]'); }

  function inRect(p, r, pad) {
    return p.x >= r.left - pad && p.x <= r.right + pad && p.y >= r.top - pad && p.y <= r.bottom + pad;
  }

  function signed(ax, ay, bx, by, px, py) {
    return (px - bx) * (ay - by) - (ax - bx) * (py - by);
  }

  function inTriangle(p, a, b, c) {
    const d1 = signed(p.x, p.y, a.x, a.y, b.x, b.y);
    const d2 = signed(p.x, p.y, b.x, b.y, c.x, c.y);
    const d3 = signed(p.x, p.y, c.x, c.y, a.x, a.y);
    const neg = d1 < 0 || d2 < 0 || d3 < 0;
    const pos = d1 > 0 || d2 > 0 || d3 > 0;
    return !(neg && pos);
  }

  function triangleFor(id) {
    const tr = triggerOf(id);
    const mn = menuOf(id);
    if (!tr || !mn || !anchor) return null;
    const mr = mn.getBoundingClientRect();
    const a = anchor;
    const b = { x: mr.left + 2, y: mr.top + 2 };
    const c = { x: mr.right - 2, y: mr.top + 2 };
    return { a: a, b: b, c: c };
  }

  function drawGhost() {
    if (!openId || !anchor) { ghost.classList.remove('is-on'); return; }
    const tri = triangleFor(openId);
    if (!tri) { ghost.classList.remove('is-on'); return; }
    const base = navwrap.getBoundingClientRect();
    /* clip the triangle top to the trigger bottom edge: anchor y is already inside trigger */
    const pts = [tri.a, tri.b, tri.c].map(function (p) {
      return (p.x - base.left).toFixed(1) + ',' + (p.y - base.top).toFixed(1);
    }).join(' ');
    poly.setAttribute('points', pts);
    ghost.classList.add('is-on');
  }

  function paint() {
    triggers.forEach(function (tr) {
      const id = tr.getAttribute('data-trigger');
      tr.setAttribute('aria-expanded', id === openId ? 'true' : 'false');
    });
    menus.forEach(function (mn) {
      mn.hidden = mn.getAttribute('data-menu') !== openId;
    });
    drawGhost();
    const label = openId ? openId.toUpperCase() : 'CLOSED';
    readEl.textContent = openId ? 'OPEN · ' + label + ' · TRIANGLE HELD ' + held : 'CLOSED · HOVER A MENU';
  }

  function openMenu(id, viaClick) {
    window.clearTimeout(closeTimer);
    if (openId !== id) {
      openId = id;
      anchor = pointer ? { x: pointer.x, y: pointer.y } : null;
      heldThisHover = false;
      ghost.classList.remove('is-on');
    }
    pinned = !!viaClick;
    paint();
  }

  function closeMenu() {
    if (!openId && !pinned) return;
    window.clearTimeout(closeTimer);
    openId = null;
    pinned = false;
    anchor = null;
    heldThisHover = false;
    ghost.classList.remove('is-on');
    paint();
  }

  function scheduleClose() {
    if (pinned) return;
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(function () { if (!pinned) closeMenu(); }, 300);
  }

  function evaluate() {
    if (!openId || !pointer) return;
    const tr = triggerOf(openId);
    const mn = menuOf(openId);
    if (!tr || !mn) return;
    const trRect = tr.getBoundingClientRect();
    const mnRect = mn.getBoundingClientRect();
    if (inRect(pointer, trRect, 4)) {
      anchor = { x: pointer.x, y: pointer.y };
      window.clearTimeout(closeTimer);
      drawGhost();
      return;
    }
    if (inRect(pointer, mnRect, 4)) {
      window.clearTimeout(closeTimer);
      if (!heldThisHover && anchor) { heldThisHover = true; }
      drawGhost();
      return;
    }
    const tri = triangleFor(openId);
    if (tri && inTriangle(pointer, tri.a, tri.b, tri.c)) {
      window.clearTimeout(closeTimer);
      if (!heldThisHover) { heldThisHover = true; held += 1; readEl.textContent = 'OPEN · ' + openId.toUpperCase() + ' · TRIANGLE HELD ' + held; }
      drawGhost();
      return;
    }
    scheduleClose();
  }

  function onTrigEnter(e) {
    if (e.pointerType === 'touch') return;
    pointer = { x: e.clientX, y: e.clientY };
    openMenu(e.currentTarget.getAttribute('data-trigger'), false);
  }
  function onTrigClick(e) {
    const id = e.currentTarget.getAttribute('data-trigger');
    if (openId === id && pinned) closeMenu();
    else openMenu(id, true);
  }
  function onTrigKey(e) {
    const id = e.currentTarget.getAttribute('data-trigger');
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openMenu(id, true);
      const first = menuOf(id).querySelector('[role="menuitem"]');
      if (first) first.focus();
    }
    if (e.key === 'Escape') { closeMenu(); }
  }

  function onRootMove(e) {
    pointer = { x: e.clientX, y: e.clientY };
    if (openId) evaluate();
  }
  function onRootLeave() {
    pointer = null;
    if (!pinned) scheduleClose();
  }
  function onRootDown(e) {
    if (!openId) return;
    if (e.target.closest('[data-item]') || e.target.closest('[data-menu]')) return;
    closeMenu();
  }

  function onMenuKey(e) {
    const menu = e.currentTarget;
    const list = Array.from(menu.querySelectorAll('[role="menuitem"]'));
    const cur = list.indexOf(document.activeElement);
    const id = menu.getAttribute('data-menu');
    if (e.key === 'ArrowDown') { e.preventDefault(); list[(cur + 1 + list.length) % list.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); list[(cur - 1 + list.length) % list.length].focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); closeMenu(); const tr = triggerOf(id); if (tr) tr.focus(); }
    else if (e.key === 'Tab') { window.setTimeout(closeMenu, 0); }
  }

  function onPick(e) {
    const btn = e.currentTarget;
    const menu = btn.closest('[data-menu]');
    const code = btn.querySelector('.fx-lss__optcode').textContent;
    pname.textContent = btn.getAttribute('data-pick');
    pcode.textContent = code;
    pnote.textContent = btn.getAttribute('data-note');
    readEl.textContent = 'PICKED · ' + btn.getAttribute('data-pick').toUpperCase();
    closeMenu();
    readEl.textContent = 'PICKED · ' + btn.getAttribute('data-pick').toUpperCase();
    void menu;
  }

  function onPlain() {
    closeMenu();
    readEl.textContent = 'CLOSED · CONTACT IS A PLAIN LINK';
  }

  const trigHandlers = triggers.map(function (tr) {
    const enter = function (e) { onTrigEnter(e); };
    const click = function (e) { onTrigClick(e); };
    const key = function (e) { onTrigKey(e); };
    tr.addEventListener('pointerenter', enter);
    tr.addEventListener('click', click);
    tr.addEventListener('keydown', key);
    return { tr: tr, enter: enter, click: click, key: key };
  });
  const menuHandlers = menus.map(function (mn) {
    const key = function (e) { onMenuKey(e); };
    mn.addEventListener('keydown', key);
    return { mn: mn, key: key };
  });
  const pickHandlers = options.map(function (op) {
    const pick = function (e) { onPick(e); };
    op.addEventListener('click', pick);
    return { op: op, pick: pick };
  });

  root.addEventListener('pointermove', onRootMove);
  root.addEventListener('pointerleave', onRootLeave);
  root.addEventListener('pointerdown', onRootDown);
  plain.addEventListener('click', onPlain);

  paint();

  return function () {
    root.removeEventListener('pointermove', onRootMove);
    root.removeEventListener('pointerleave', onRootLeave);
    root.removeEventListener('pointerdown', onRootDown);
    plain.removeEventListener('click', onPlain);
    window.clearTimeout(closeTimer);
    trigHandlers.forEach(function (h) { h.tr.removeEventListener('pointerenter', h.enter); h.tr.removeEventListener('click', h.click); h.tr.removeEventListener('keydown', h.key); });
    menuHandlers.forEach(function (h) { h.mn.removeEventListener('keydown', h.key); });
    pickHandlers.forEach(function (h) { h.op.removeEventListener('click', h.pick); });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-lss',
  componentName: 'LeewaySafeSubmenu'
});

export const mount = component.mount;
export const code = component.code;
export default component;
