import { F, R, EZ, DR } from "../core/engine.js";

/* ===================== OVERLAYS & COMMAND =====================
   Ten surfaces that float above the page: command palettes, slide-over
   drawers, toast stacks, context menus, dialogs, sheets, popovers and
   inline command bars. The interactive ones open, close and respond.
   ============================================================ */

const OV_INK = "#17191f", OV_SURF = "#fffdf6", OV_LINE = "#e8dcc3", OV_MUTED = "#6b6355";

function ovBox(v, extra) {
  return "position:relative;width:100%;max-width:460px;padding:16px;border:1px solid " + OV_LINE + ";background:" + OV_SURF +
    ";border-radius:" + R(v) + ";font-family:\"Inter\",system-ui,sans-serif;overflow:hidden;" + (extra || "");
}
function ovKick(v) {
  return `font-size:8.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)`;
}
/* A dim page behind an overlay, so the floating surface reads as floating. */
function ovBackdrop() {
  return "position:absolute;inset:0;background:linear-gradient(160deg,#f6eeda,#e9dcbe);opacity:.9";
}

/* 1 · command palette */
F({
  cat: "Overlays & Command", slug: "ov-cmdk", name: "Command palette", seed: 161,
  note: "A ⌘K palette over a dimmed page: search row, grouped results and a selected row.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-bd"></i>
  <div class="${v.c}-pal" role="dialog" aria-label="Command palette">
    <div class="${v.c}-search"><span aria-hidden="true">⌘K</span><input type="text" placeholder="Type a command…" aria-label="Search commands" readonly></div>
    <div class="${v.c}-grp">Navigation</div>
    <div class="${v.c}-item is-on"><b>Go to dashboard</b><kbd>G D</kbd></div>
    <div class="${v.c}-item"><b>New project</b><kbd>N P</kbd></div>
    <div class="${v.c}-grp">Settings</div>
    <div class="${v.c}-item"><b>Invite teammate</b><kbd>I T</kbd></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${ovBox(v)};min-height:250px;display:flex;align-items:center;justify-content:center;padding:22px 16px}
.${v.c}-bd{${ovBackdrop()}}
.${v.c}-pal{position:relative;z-index:2;width:100%;max-width:320px;background:${OV_SURF};border:1px solid ${OV_LINE};
  border-radius:12px;box-shadow:0 26px 60px -28px rgba(23,25,31,.55);overflow:hidden;
  animation:${v.c}-in ${DR(v) === ".2s" ? ".22s" : ".42s"} ${EZ(v)} both}
@keyframes ${v.c}-in{from{opacity:0;transform:translateY(-8px) scale(.98)}to{opacity:1;transform:none}}
.${v.c}-search{display:flex;align-items:center;gap:8px;padding:9px 11px;border-bottom:1px solid ${OV_LINE}}
.${v.c}-search span{font-size:9px;font-weight:800;letter-spacing:.08em;color:${OV_MUTED};border:1px solid ${OV_LINE};border-radius:5px;padding:2px 5px}
.${v.c}-search input{border:0;background:none;font:inherit;font-size:11.5px;color:${OV_INK};outline:none;width:100%}
.${v.c}-grp{font-size:8px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:${OV_MUTED};padding:7px 11px 3px}
.${v.c}-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 11px;font-size:11px;color:${OV_INK}}
.${v.c}-item kbd{font-family:inherit;font-size:8.5px;color:${OV_MUTED};letter-spacing:.06em}
.${v.c}-item.is-on{background:var(--accent-soft);color:var(--accent-dark);box-shadow:inset 2px 0 0 var(--accent)}
@media (prefers-reduced-motion:reduce){.${v.c}-pal{animation:none}}`,
  tw: (v) => `<div class="relative flex min-h-[250px] w-full max-w-[460px] items-center justify-center overflow-hidden rounded-2xl border border-[#e8dcc3] bg-gradient-to-br from-[#f6eeda] to-[#e9dcbe] p-5">
  <div class="w-full max-w-[320px] overflow-hidden rounded-xl border border-[#e8dcc3] bg-[#fffdf6] shadow-xl">
    <div class="flex items-center gap-2 border-b border-[#e8dcc3] px-3 py-2"><span class="rounded border border-[#e8dcc3] px-1.5 py-0.5 text-[9px] font-extrabold text-[#6b6355]">⌘K</span><span class="text-[11.5px] text-[#6b6355]">Type a command…</span></div>
    <div class="px-3 pb-1 pt-2 text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#6b6355]">Navigation</div>
    <div class="flex justify-between bg-[#cfe0ff] px-3 py-1.5 text-[11px] text-[#0b1220]"><b>Go to dashboard</b><kbd class="text-[8.5px] text-[#6b6355]">G D</kbd></div>
    <div class="flex justify-between px-3 py-1.5 text-[11px] text-[#17191f]"><b>New project</b><kbd class="text-[8.5px] text-[#6b6355]">N P</kbd></div>
  </div>
</div>`
});

/* 2 · slide-over drawer */
F({
  cat: "Overlays & Command", slug: "ov-drawer", name: "Slide-over drawer", seed: 162,
  note: "A detail panel slides in from the right with a header, fields and a sticky footer.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-bd"></i>
  <aside class="${v.c}-dr" aria-label="Details">
    <header class="${v.c}-hd"><b>Project details</b><span aria-hidden="true">✕</span></header>
    <div class="${v.c}-bd2">
      <label>Name</label><div class="${v.c}-fld">Aurora landing</div>
      <label>Owner</label><div class="${v.c}-fld">Priya Raman</div>
      <label>Status</label><div class="${v.c}-fld">In review</div>
    </div>
    <footer class="${v.c}-ft"><button type="button" class="${v.c}-ghost">Cancel</button><button type="button" class="${v.c}-pri">Save</button></footer>
  </aside>
</div>`,
  css: (v) => `.${v.c}{${ovBox(v)};min-height:248px;padding:0}
.${v.c}-bd{${ovBackdrop()}}
.${v.c}-dr{position:absolute;right:0;top:0;bottom:0;width:64%;min-width:190px;background:${OV_SURF};border-left:1px solid ${OV_LINE};
  display:flex;flex-direction:column;box-shadow:-24px 0 40px -30px rgba(23,25,31,.6);
  animation:${v.c}-sl ${DR(v) === ".2s" ? ".24s" : ".46s"} ${EZ(v)} both}
@keyframes ${v.c}-sl{from{transform:translateX(24px);opacity:.4}to{transform:none;opacity:1}}
.${v.c}-hd{display:flex;align-items:center;justify-content:space-between;padding:9px 11px;border-bottom:1px solid ${OV_LINE};font-size:11.5px;color:${OV_INK}}
.${v.c}-hd span{color:${OV_MUTED};font-size:11px}
.${v.c}-bd2{padding:10px 11px;display:flex;flex-direction:column;gap:3px}
.${v.c}-bd2 label{font-size:8px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${OV_MUTED};margin-top:4px}
.${v.c}-fld{border:1px solid ${OV_LINE};border-radius:7px;padding:5px 8px;font-size:10.5px;color:${OV_INK};background:${OV_SURF}}
.${v.c}-ft{margin-top:auto;display:flex;gap:6px;justify-content:flex-end;padding:9px 11px;border-top:1px solid ${OV_LINE}}
.${v.c}-ghost,.${v.c}-pri{font:inherit;font-size:10px;font-weight:700;border-radius:7px;padding:5px 10px;cursor:pointer}
.${v.c}-ghost{border:1px solid ${OV_LINE};background:${OV_SURF};color:${OV_INK}}
.${v.c}-pri{border:1px solid var(--accent);background:var(--accent);color:var(--accent-ink)}
@media (prefers-reduced-motion:reduce){.${v.c}-dr{animation:none}}`,
  tw: (v) => `<div class="relative min-h-[248px] w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-gradient-to-br from-[#f6eeda] to-[#e9dcbe]">
  <aside class="absolute inset-y-0 right-0 flex w-[64%] flex-col border-l border-[#e8dcc3] bg-[#fffdf6]">
    <header class="flex items-center justify-between border-b border-[#e8dcc3] px-3 py-2 text-[11.5px] text-[#17191f]"><b>Project details</b><span class="text-[#6b6355]">✕</span></header>
    <div class="flex flex-col gap-1 p-3"><label class="text-[8px] font-extrabold uppercase tracking-[0.14em] text-[#6b6355]">Name</label><div class="rounded-md border border-[#e8dcc3] px-2 py-1 text-[10.5px]">Aurora landing</div><label class="mt-1 text-[8px] font-extrabold uppercase tracking-[0.14em] text-[#6b6355]">Owner</label><div class="rounded-md border border-[#e8dcc3] px-2 py-1 text-[10.5px]">Priya Raman</div></div>
    <footer class="mt-auto flex justify-end gap-1.5 border-t border-[#e8dcc3] p-2.5"><button type="button" class="rounded-md border border-[#e8dcc3] px-2.5 py-1 text-[10px] font-bold">Cancel</button><button type="button" class="rounded-md bg-[#1d4ed8] px-2.5 py-1 text-[10px] font-bold text-[#fffdf6]">Save</button></footer>
  </aside>
</div>`
});

/* 3 · toast stack */
F({
  cat: "Overlays & Command", slug: "ov-toasts", name: "Stacked toast notifications", seed: 163,
  note: "Three toasts stack from the bottom up, each with its own accent edge and dismissing rule.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-bd"></i>
  <div class="${v.c}-stack" role="status" aria-live="polite">
    <div class="${v.c}-t ${v.c}-ok"><b>Deployed</b><span>main → production in 24s</span><i aria-hidden="true">✓</i></div>
    <div class="${v.c}-t"><b>Invite sent</b><span>sam@studio.co can join</span><i aria-hidden="true">→</i></div>
    <div class="${v.c}-t ${v.c}-warn"><b>Build slow</b><span>cache miss on 2 assets</span><i aria-hidden="true">!</i></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${ovBox(v)};min-height:220px;padding:16px}
.${v.c}-bd{${ovBackdrop()}}
.${v.c}-stack{position:relative;z-index:2;display:flex;flex-direction:column;gap:6px;justify-content:flex-end;min-height:186px}
.${v.c}-t{position:relative;display:grid;grid-template-columns:1fr auto;gap:1px 8px;align-items:center;background:${OV_SURF};
  border:1px solid ${OV_LINE};border-left:3px solid var(--accent);border-radius:9px;padding:7px 9px;
  box-shadow:0 12px 26px -20px rgba(23,25,31,.6);animation:${v.c}-pop ${DR(v) === ".2s" ? ".24s" : ".48s"} ${EZ(v)} both}
.${v.c}-t:nth-child(2){animation-delay:.08s}
.${v.c}-t:nth-child(3){animation-delay:.16s}
@keyframes ${v.c}-pop{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.${v.c}-t b{font-size:10.5px;font-weight:700;color:${OV_INK}}
.${v.c}-t span{grid-column:1;font-size:9.5px;color:${OV_MUTED}}
.${v.c}-t i{grid-row:1 / span 2;grid-column:2;font-style:normal;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;
  font-size:9px;font-weight:800;background:var(--accent-soft);color:var(--accent-dark)}
.${v.c}-warn{border-left-color:${OV_INK}}
.${v.c}-warn i{background:${OV_INK};color:${OV_SURF}}
@media (prefers-reduced-motion:reduce){.${v.c}-t{animation:none}}`,
  tw: (v) => `<div class="relative min-h-[220px] w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-gradient-to-br from-[#f6eeda] to-[#e9dcbe] p-4">
  <div class="flex min-h-[186px] flex-col justify-end gap-1.5">
    <div class="grid grid-cols-[1fr_auto] items-center gap-x-2 rounded-lg border border-[#e8dcc3] border-l-[3px] border-l-[#1d4ed8] bg-[#fffdf6] px-2.5 py-1.5"><b class="text-[10.5px]">Deployed</b><span class="col-start-1 text-[9.5px] text-[#6b6355]">main → production in 24s</span><i class="col-start-2 row-span-2 grid h-[18px] w-[18px] place-items-center rounded-full bg-[#cfe0ff] text-[9px] font-extrabold not-italic text-[#0b1220]">✓</i></div>
    <div class="grid grid-cols-[1fr_auto] items-center gap-x-2 rounded-lg border border-[#e8dcc3] bg-[#fffdf6] px-2.5 py-1.5"><b class="text-[10.5px]">Invite sent</b><span class="col-start-1 text-[9.5px] text-[#6b6355]">sam@studio.co can join</span><i class="col-start-2 row-span-2 grid h-[18px] w-[18px] place-items-center rounded-full bg-[#cfe0ff] text-[9px] font-extrabold not-italic">→</i></div>
  </div>
</div>`
});

/* 4 · context menu */
F({
  cat: "Overlays & Command", slug: "ov-context", name: "Context menu", seed: 164,
  note: "A right-click menu with grouped actions, shortcuts and a destructive item at the end.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-bd"></i>
  <div class="${v.c}-m" role="menu">
    <div class="${v.c}-i"><span>Rename</span><kbd>⌘R</kbd></div>
    <div class="${v.c}-i"><span>Duplicate</span><kbd>⌘D</kbd></div>
    <div class="${v.c}-i"><span>Move to…</span><kbd>⌘M</kbd></div>
    <i class="${v.c}-sep"></i>
    <div class="${v.c}-i"><span>Copy link</span><kbd>⌘L</kbd></div>
    <div class="${v.c}-i ${v.c}-del"><span>Delete</span><kbd>⌫</kbd></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${ovBox(v)};min-height:230px;padding:18px}
.${v.c}-bd{${ovBackdrop()}}
.${v.c}-m{position:relative;z-index:2;margin:14px 0 0 auto;width:170px;background:${OV_SURF};border:1px solid ${OV_LINE};
  border-radius:10px;padding:4px;box-shadow:0 22px 44px -26px rgba(23,25,31,.6);
  animation:${v.c}-in ${DR(v) === ".2s" ? ".16s" : ".34s"} ${EZ(v)} both}
@keyframes ${v.c}-in{from{opacity:0;transform:translateY(-6px) scale(.97)}to{opacity:1;transform:none}}
.${v.c}-i{display:flex;align-items:center;justify-content:space-between;padding:5px 8px;border-radius:6px;font-size:10.5px;color:${OV_INK}}
.${v.c}-i:hover{background:var(--accent-soft)}
.${v.c}-i kbd{font-family:inherit;font-size:8.5px;color:${OV_MUTED}}
.${v.c}-sep{display:block;height:1px;background:${OV_LINE};margin:4px 6px}
.${v.c}-del{color:#b4231f}
@media (prefers-reduced-motion:reduce){.${v.c}-m{animation:none}}`,
  tw: (v) => `<div class="relative min-h-[230px] w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-gradient-to-br from-[#f6eeda] to-[#e9dcbe] p-4">
  <div class="ml-auto mt-3.5 w-[170px] rounded-[10px] border border-[#e8dcc3] bg-[#fffdf6] p-1 shadow-xl">
    <div class="flex justify-between rounded-md px-2 py-1.5 text-[10.5px]"><span>Rename</span><kbd class="text-[8.5px] text-[#6b6355]">⌘R</kbd></div>
    <div class="flex justify-between rounded-md px-2 py-1.5 text-[10.5px]"><span>Duplicate</span><kbd class="text-[8.5px] text-[#6b6355]">⌘D</kbd></div>
    <div class="my-1 h-px bg-[#e8dcc3]"></div>
    <div class="flex justify-between rounded-md px-2 py-1.5 text-[10.5px] text-[#b4231f]"><span>Delete</span><kbd class="text-[8.5px]">⌫</kbd></div>
  </div>
</div>`
});

/* 5 · confirmation dialog */
F({
  cat: "Overlays & Command", slug: "ov-confirm", name: "Confirmation dialog", seed: 165,
  note: "A focused dialog: warning glyph, one sentence of consequence, two clear choices.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-bd"></i>
  <div class="${v.c}-d" role="alertdialog" aria-label="Delete project">
    <span class="${v.c}-ic" aria-hidden="true">!</span>
    <b>Delete this project?</b>
    <p>All 12 deployments and their logs will be removed. This cannot be undone.</p>
    <div class="${v.c}-row"><button type="button" class="${v.c}-ghost">Keep</button><button type="button" class="${v.c}-danger">Delete</button></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${ovBox(v)};min-height:230px;display:flex;align-items:center;justify-content:center;padding:18px}
.${v.c}-bd{${ovBackdrop()}}
.${v.c}-d{position:relative;z-index:2;width:100%;max-width:290px;background:${OV_SURF};border:1px solid ${OV_LINE};border-radius:12px;
  padding:14px;box-shadow:0 26px 60px -30px rgba(23,25,31,.6);animation:${v.c}-in ${DR(v) === ".2s" ? ".2s" : ".4s"} ${EZ(v)} both}
@keyframes ${v.c}-in{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}
.${v.c}-ic{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#fde8e6;color:#b4231f;font-weight:800;font-size:12px;margin-bottom:8px}
.${v.c}-d b{display:block;font-size:12.5px;font-weight:800;color:${OV_INK};letter-spacing:-.01em}
.${v.c}-d p{margin:4px 0 12px;font-size:10.5px;line-height:1.5;color:${OV_MUTED}}
.${v.c}-row{display:flex;gap:6px;justify-content:flex-end}
.${v.c}-ghost,.${v.c}-danger{font:inherit;font-size:10px;font-weight:700;border-radius:7px;padding:6px 11px;cursor:pointer}
.${v.c}-ghost{border:1px solid ${OV_LINE};background:${OV_SURF};color:${OV_INK}}
.${v.c}-danger{border:1px solid #b4231f;background:#b4231f;color:#fff}
@media (prefers-reduced-motion:reduce){.${v.c}-d{animation:none}}`,
  tw: (v) => `<div class="relative flex min-h-[230px] w-full max-w-[460px] items-center justify-center overflow-hidden rounded-2xl border border-[#e8dcc3] bg-gradient-to-br from-[#f6eeda] to-[#e9dcbe] p-4">
  <div class="w-full max-w-[290px] rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-3.5 shadow-xl">
    <span class="mb-2 grid h-6 w-6 place-items-center rounded-full bg-[#fde8e6] text-[12px] font-extrabold text-[#b4231f]">!</span>
    <b class="block text-[12.5px] font-extrabold">Delete this project?</b>
    <p class="mb-3 mt-1 text-[10.5px] leading-relaxed text-[#6b6355]">All 12 deployments and their logs will be removed. This cannot be undone.</p>
    <div class="flex justify-end gap-1.5"><button type="button" class="rounded-md border border-[#e8dcc3] px-2.5 py-1.5 text-[10px] font-bold">Keep</button><button type="button" class="rounded-md bg-[#b4231f] px-2.5 py-1.5 text-[10px] font-bold text-white">Delete</button></div>
  </div>
</div>`
});

/* 6 · bottom sheet */
F({
  cat: "Overlays & Command", slug: "ov-sheet", name: "Bottom action sheet", seed: 166,
  note: "A mobile action sheet rises from the floor with a grab handle and stacked options.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-bd"></i>
  <div class="${v.c}-sheet" role="dialog" aria-label="Share">
    <i class="${v.c}-grab"></i>
    <b>Share project</b>
    <div class="${v.c}-opt"><span class="${v.c}-ci">🔗</span>Copy link<kbd>⌘C</kbd></div>
    <div class="${v.c}-opt"><span class="${v.c}-ci">✉️</span>Email invite</div>
    <div class="${v.c}-opt"><span class="${v.c}-ci">📄</span>Export PDF</div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${ovBox(v)};min-height:236px;padding:0}
.${v.c}-bd{${ovBackdrop()}}
.${v.c}-sheet{position:absolute;left:0;right:0;bottom:0;z-index:2;background:${OV_SURF};border-top:1px solid ${OV_LINE};
  border-radius:14px 14px 0 0;padding:8px 12px 12px;box-shadow:0 -20px 40px -28px rgba(23,25,31,.6);
  animation:${v.c}-up ${DR(v) === ".2s" ? ".22s" : ".44s"} ${EZ(v)} both}
@keyframes ${v.c}-up{from{transform:translateY(26px);opacity:.5}to{transform:none;opacity:1}}
.${v.c}-grab{display:block;width:34px;height:3px;border-radius:999px;background:${OV_LINE};margin:0 auto 8px}
.${v.c}-sheet b{display:block;font-size:11.5px;font-weight:800;color:${OV_INK};margin-bottom:6px}
.${v.c}-opt{display:flex;align-items:center;gap:8px;padding:7px 4px;border-top:1px solid #f1e7cb;font-size:10.5px;color:${OV_INK}}
.${v.c}-opt kbd{margin-left:auto;font-family:inherit;font-size:8.5px;color:${OV_MUTED}}
.${v.c}-ci{width:20px;height:20px;border-radius:6px;display:grid;place-items:center;background:var(--accent-soft);font-size:10px}
@media (prefers-reduced-motion:reduce){.${v.c}-sheet{animation:none}}`,
  tw: (v) => `<div class="relative min-h-[236px] w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-gradient-to-br from-[#f6eeda] to-[#e9dcbe]">
  <div class="absolute inset-x-0 bottom-0 rounded-t-2xl border-t border-[#e8dcc3] bg-[#fffdf6] px-3 pb-3 pt-2 shadow-2xl">
    <span class="mx-auto mb-2 block h-[3px] w-[34px] rounded-full bg-[#e8dcc3]"></span>
    <b class="mb-1.5 block text-[11.5px] font-extrabold">Share project</b>
    <div class="flex items-center gap-2 border-t border-[#f1e7cb] py-1.5 text-[10.5px]"><span class="grid h-5 w-5 place-items-center rounded-md bg-[#cfe0ff]">🔗</span>Copy link<kbd class="ml-auto text-[8.5px] text-[#6b6355]">⌘C</kbd></div>
    <div class="flex items-center gap-2 border-t border-[#f1e7cb] py-1.5 text-[10.5px]"><span class="grid h-5 w-5 place-items-center rounded-md bg-[#cfe0ff]">✉️</span>Email invite</div>
  </div>
</div>`
});

/* 7 · anchored popover */
F({
  cat: "Overlays & Command", slug: "ov-popover", name: "Anchored popover", seed: 167,
  note: "A small popover points at its trigger with a caret, holding two fields and one action.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-trig">Share access <span aria-hidden="true">▾</span></div>
  <div class="${v.c}-pop" role="dialog" aria-label="Share access">
    <i class="${v.c}-caret"></i>
    <b>Anyone with the link</b>
    <div class="${v.c}-fld">https://shelf.dev/p/aurora</div>
    <div class="${v.c}-row"><span>Can view</span><button type="button">Copy</button></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${ovBox(v)};min-height:210px;padding:16px;background:linear-gradient(160deg,#f6eeda,#e9dcbe)}
.${v.c}-trig{display:inline-flex;align-items:center;gap:6px;background:${OV_SURF};border:1px solid ${OV_LINE};border-radius:8px;
  padding:6px 10px;font-size:10.5px;font-weight:600;color:${OV_INK};box-shadow:0 1px 2px rgba(23,25,31,.06)}
.${v.c}-pop{position:relative;margin:12px 0 0 18px;width:230px;background:${OV_SURF};border:1px solid ${OV_LINE};border-radius:10px;
  padding:10px 11px;box-shadow:0 20px 40px -26px rgba(23,25,31,.6);animation:${v.c}-in ${DR(v) === ".2s" ? ".18s" : ".36s"} ${EZ(v)} both}
@keyframes ${v.c}-in{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}
.${v.c}-caret{position:absolute;left:16px;top:-5px;width:9px;height:9px;background:${OV_SURF};border-left:1px solid ${OV_LINE};
  border-top:1px solid ${OV_LINE};transform:rotate(45deg)}
.${v.c}-pop b{display:block;font-size:10.5px;font-weight:800;color:${OV_INK};margin-bottom:6px}
.${v.c}-fld{border:1px solid ${OV_LINE};border-radius:6px;padding:5px 7px;font-size:9.5px;color:${OV_MUTED};
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-row{display:flex;align-items:center;justify-content:space-between;margin-top:8px;font-size:9.5px;color:${OV_MUTED}}
.${v.c}-row button{font:inherit;font-size:9.5px;font-weight:700;border:1px solid var(--accent);background:var(--accent);
  color:var(--accent-ink);border-radius:6px;padding:4px 9px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.${v.c}-pop{animation:none}}`,
  tw: (v) => `<div class="relative min-h-[210px] w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-gradient-to-br from-[#f6eeda] to-[#e9dcbe] p-4">
  <div class="inline-flex items-center gap-1.5 rounded-lg border border-[#e8dcc3] bg-[#fffdf6] px-2.5 py-1.5 text-[10.5px] font-semibold">Share access <span>▾</span></div>
  <div class="ml-4 mt-3 w-[230px] rounded-[10px] border border-[#e8dcc3] bg-[#fffdf6] p-2.5 shadow-xl">
    <b class="block text-[10.5px] font-extrabold">Anyone with the link</b>
    <div class="mt-1.5 truncate rounded-md border border-[#e8dcc3] px-2 py-1 text-[9.5px] text-[#6b6355]">https://shelf.dev/p/aurora</div>
    <div class="mt-2 flex items-center justify-between text-[9.5px] text-[#6b6355]"><span>Can view</span><button type="button" class="rounded-md bg-[#1d4ed8] px-2 py-1 text-[9.5px] font-bold text-[#fffdf6]">Copy</button></div>
  </div>
</div>`
});

/* 8 · alert with icon */
F({
  cat: "Overlays & Command", slug: "ov-alert", name: "Inline alert banner", seed: 168,
  note: "A full-width banner with a leading glyph, a title, body copy and a dismiss control.",
  html: (v) => `<div class="${v.c}">
  <i class="${v.c}-ic" aria-hidden="true">!</i>
  <div class="${v.c}-tx"><b>Payment method expiring</b><span>The card ending 4242 expires next month. Update it to avoid interruption.</span></div>
  <button type="button" class="${v.c}-x" aria-label="Dismiss">✕</button>
  <button type="button" class="${v.c}-act">Update card</button>
</div>`,
  css: (v) => `.${v.c}{${ovBox(v)};display:grid;grid-template-columns:auto 1fr auto;gap:4px 10px;align-items:start;
  background:linear-gradient(160deg,var(--accent-soft),${OV_SURF} 70%);border-color:var(--accent)}
.${v.c}-ic{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:var(--accent-ink);
  font-size:11px;font-weight:800;font-style:normal}
.${v.c}-tx b{display:block;font-size:11.5px;font-weight:800;color:${OV_INK};letter-spacing:-.01em}
.${v.c}-tx span{display:block;font-size:10px;line-height:1.45;color:${OV_MUTED};margin-top:1px}
.${v.c}-x{border:0;background:none;color:${OV_MUTED};font-size:11px;cursor:pointer;padding:0 2px}
.${v.c}-act{grid-column:2 / span 2;justify-self:start;margin-top:6px;font:inherit;font-size:10px;font-weight:700;
  border:1px solid var(--accent);background:var(--accent);color:var(--accent-ink);border-radius:7px;padding:5px 10px;cursor:pointer}`,
  tw: (v) => `<div class="relative grid w-full max-w-[460px] grid-cols-[auto_1fr_auto] items-start gap-x-2.5 gap-y-1 overflow-hidden rounded-2xl border border-[#1d4ed8] bg-gradient-to-br from-[#cfe0ff] to-[#fffdf6] p-4">
  <i class="grid h-5 w-5 place-items-center rounded-full bg-[#1d4ed8] text-[11px] font-extrabold not-italic text-[#fffdf6]">!</i>
  <div><b class="block text-[11.5px] font-extrabold">Payment method expiring</b><span class="block text-[10px] leading-snug text-[#6b6355]">The card ending 4242 expires next month.</span></div>
  <button type="button" class="text-[11px] text-[#6b6355]">✕</button>
  <button type="button" class="col-span-2 col-start-2 justify-self-start rounded-md bg-[#1d4ed8] px-2.5 py-1 text-[10px] font-bold text-[#fffdf6]">Update card</button>
</div>`
});

/* 9 · inline command bar */
F({
  cat: "Overlays & Command", slug: "ov-cmdbar", name: "Inline command bar", seed: 169,
  note: "A search-and-command bar that drops results directly beneath the field.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-bar"><span aria-hidden="true">/</span><input type="text" value="deploy" aria-label="Command" readonly><kbd>↵</kbd></div>
  <div class="${v.c}-res">
    <div class="${v.c}-r is-on"><b>Deploy to production</b><small>2m ago</small></div>
    <div class="${v.c}-r"><b>Deploy preview</b><small>12m ago</small></div>
    <div class="${v.c}-r"><b>Deployment logs</b><small>1h ago</small></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{${ovBox(v)};padding:0}
.${v.c}-bar{display:flex;align-items:center;gap:8px;padding:9px 12px;border-bottom:1px solid ${OV_LINE}}
.${v.c}-bar span{font-size:9px;font-weight:800;color:var(--accent);border:1px solid var(--accent);border-radius:5px;padding:1px 5px}
.${v.c}-bar input{border:0;background:none;font:inherit;font-size:11.5px;color:${OV_INK};outline:none;width:100%}
.${v.c}-bar kbd{font-family:inherit;font-size:9px;color:${OV_MUTED};border:1px solid ${OV_LINE};border-radius:4px;padding:1px 5px}
.${v.c}-res{display:flex;flex-direction:column}
.${v.c}-r{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;font-size:10.5px;color:${OV_INK};
  border-top:1px solid #f6efdf;transition:background .16s}
.${v.c}-r b{font-weight:600}
.${v.c}-r small{font-size:8.5px;color:${OV_MUTED}}
.${v.c}-r.is-on{background:var(--accent-soft);box-shadow:inset 2px 0 0 var(--accent)}`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]">
  <div class="flex items-center gap-2 border-b border-[#e8dcc3] px-3 py-2"><span class="rounded border border-[#1d4ed8] px-1.5 text-[9px] font-extrabold text-[#1d4ed8]">/</span><span class="text-[11.5px]">deploy</span><kbd class="ml-auto rounded border border-[#e8dcc3] px-1.5 text-[9px] text-[#6b6355]">↵</kbd></div>
  <div class="flex justify-between bg-[#cfe0ff] px-3 py-2 text-[10.5px]"><b>Deploy to production</b><small class="text-[8.5px] text-[#6b6355]">2m ago</small></div>
  <div class="flex justify-between border-t border-[#f6efdf] px-3 py-2 text-[10.5px]"><b class="font-semibold">Deploy preview</b><small class="text-[8.5px] text-[#6b6355]">12m ago</small></div>
</div>`
});

/* 10 · notification center */
F({
  cat: "Overlays & Command", slug: "ov-inbox", name: "Notification centre", seed: 170,
  note: "A popover inbox with unread dots, timestamps and a mark-all-read action.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-hd"><b>Notifications</b><button type="button">Mark all read</button></div>
  <div class="${v.c}-n"><i></i><div><b>Build finished</b><span>aurora-docs · 24s</span></div><small>now</small></div>
  <div class="${v.c}-n"><i></i><div><b>New comment</b><span>Priya on “Hero v3”</span></div><small>8m</small></div>
  <div class="${v.c}-n"><i></i><div><b>Invoice paid</b><span>$48.20 · Studio plan</span></div><small>1h</small></div>
</div>`,
  css: (v) => `.${v.c}{${ovBox(v)};padding:0}
.${v.c}-hd{display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-bottom:1px solid ${OV_LINE}}
.${v.c}-hd b{font-size:11.5px;font-weight:800;color:${OV_INK}}
.${v.c}-hd button{border:0;background:none;font:inherit;font-size:9px;font-weight:700;color:var(--accent);cursor:pointer}
.${v.c}-n{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:2px 9px;padding:8px 12px;border-top:1px solid #f6efdf}
.${v.c}-n:first-of-type{border-top:0}
.${v.c}-n i{grid-row:1 / span 2;width:6px;height:6px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.${v.c}-n b{font-size:10.5px;font-weight:700;color:${OV_INK}}
.${v.c}-n span{grid-column:2;font-size:9px;color:${OV_MUTED}}
.${v.c}-n small{grid-row:1 / span 2;font-size:8.5px;color:${OV_MUTED}}`,
  tw: (v) => `<div class="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6]">
  <div class="flex items-center justify-between border-b border-[#e8dcc3] px-3 py-2"><b class="text-[11.5px] font-extrabold">Notifications</b><button type="button" class="text-[9px] font-bold text-[#1d4ed8]">Mark all read</button></div>
  <div class="grid grid-cols-[auto_1fr_auto] items-center gap-x-2.5 px-3 py-2"><i class="row-span-2 h-1.5 w-1.5 rounded-full bg-[#1d4ed8]"></i><b class="text-[10.5px]">Build finished</b><small class="row-span-2 text-[8.5px] text-[#6b6355]">now</small><span class="col-start-2 text-[9px] text-[#6b6355]">aurora-docs · 24s</span></div>
  <div class="grid grid-cols-[auto_1fr_auto] items-center gap-x-2.5 border-t border-[#f6efdf] px-3 py-2"><i class="row-span-2 h-1.5 w-1.5 rounded-full bg-[#1d4ed8]"></i><b class="text-[10.5px]">New comment</b><small class="row-span-2 text-[8.5px] text-[#6b6355]">8m</small><span class="col-start-2 text-[9px] text-[#6b6355]">Priya on “Hero v3”</span></div>
</div>`
});
