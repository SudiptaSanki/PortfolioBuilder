import { ALL as ITEMS, BY_ID as BYID, content, scopeRule, variantFor } from "../core/engine.js";
import { accentify, paletteFor, resolveVars, tuneCss } from "../core/live-tokens.js";
import { toJsx, toJsxTs } from "../exporters/html.js";
import { wireCurated } from "../playground/wire-demo.js";
import { pieceOf, themeCss, indent, esc, CLOSE } from "./composer.js";

/* ============================================================
   LAB EXPORT — the five code flavours for a composed page:
   Complete HTML, CSS, Tailwind, React JSX and Next.js page.tsx.
   ============================================================ */

/* ---------------- Tailwind export ---------------- */
export function tailwindDoc(c, S) {
  var pal = paletteFor(c.tk.accent, 70);
  var a = c.tk.accent, surface = c.tk.surface, bg = c.tk.bg, text = c.tk.text, muted = c.tk.muted;
  var bits = [], styles = [], seq = 0;
  S.order.forEach(function (key) {
    var st = S.slots[key];
    if (!st || !st.on) return;
    var m = BYID[st.id];
    if (!m) return;
    seq++;
    var isText = m.cat === "Text Effects & Animations";
    var p = pieceOf(m, "tw" + seq, { bare: key === "hero" && isText, text: key === "hero" && isText ? S.text.head : null });
    var inner = p.tw ? resolveVars(p.tw, pal) : p.html;
    if (!p.tw) styles.push(themeCss(p.css));
    if (key === "nav") {
      bits.push('<header class="border-b bg-[' + surface + '] px-6 py-4">\n  <div class="mx-auto flex max-w-6xl items-center justify-between gap-4">\n' + indent(inner, 4) + "\n  </div>\n</header>");
    } else if (key === "hero") {
      bits.push('<section class="relative overflow-hidden px-6 py-24">\n  <div class="mx-auto max-w-6xl">\n' +
        (S.text.eyebrow ? '    <span class="mb-4 inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[' + a + ']">' + esc(S.text.eyebrow) + "</span>\n" : "") +
        indent(inner, 4) +
        (isText && S.text.sub ? '\n    <p class="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-[' + muted + ']">' + esc(S.text.sub) + "</p>" : "") +
        '\n    <a class="mt-6 inline-block border-b border-[' + a + ']/40 pb-0.5 text-sm font-semibold text-[' + a + ']" href="#features">See what it does →</a>' +
        "\n  </div>\n</section>");
    } else if (key === "cursor") {
      bits.push("<!-- Cursor / background piece: put this inside a fixed, pointer-events-none layer that covers the viewport. -->\n" + inner);
    } else if (key === "buttons") {
      bits.push('<section id="start" class="border-y bg-[' + surface + '] px-6 py-16">\n  <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">\n' +
        '    <div><span class="mb-3 inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[' + a + ']">Next step</span><h2 class="text-3xl font-bold tracking-[-0.03em]">Ready when you are</h2></div>\n' +
        indent(inner, 4) + "\n  </div>\n</section>");
    } else if (key === "cards") {
      if (m.cat === "Timelines & How It Works") {
        bits.push('<section id="how" class="px-6 py-20">\n  <div class="mx-auto max-w-6xl">\n' +
          '    <span class="mb-4 inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[' + a + ']">How it works</span>\n' +
          '    <h2 class="mb-8 text-3xl font-bold tracking-[-0.03em]">Three steps, one flow</h2>\n' +
          '    <div class="flex justify-center">\n' + indent(inner, 6) + "\n    </div>\n  </div>\n</section>");
        return;
      }
      bits.push('<section id="features" class="px-6 py-20">\n  <div class="mx-auto max-w-6xl">\n' +
        '    <span class="mb-4 inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[' + a + ']">What it does</span>\n' +
        '    <h2 class="mb-8 text-3xl font-bold tracking-[-0.03em]">Three things it does well</h2>\n' +
        '    <div class="grid gap-6 md:grid-cols-3">\n' + indent(inner, 6) + "\n    </div>\n  </div>\n</section>");
    } else if (key === "proof") {
      bits.push('<section id="proof" class="border-y bg-[' + surface + '] px-6 py-20">\n  <div class="mx-auto max-w-6xl">\n' +
        '    <span class="mb-4 inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[' + a + ']">In their words</span>\n' +
        '    <h2 class="mb-8 text-3xl font-bold tracking-[-0.03em]">Customers who stayed</h2>\n' +
        '    <div class="flex justify-center">\n' + indent(inner, 6) + "\n    </div>\n  </div>\n</section>");
    } else if (key === "footer") {
      bits.push('<footer class="border-t bg-[' + surface + '] px-6 py-12">\n  <div class="mx-auto flex max-w-6xl justify-center">\n' + indent(inner, 4) + "\n  </div>\n</footer>");
    }
  });
  return "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n" +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + esc(S.text.head) + "</title>\n" +
    '<scr' + 'ipt src="https://cdn.tailwindcss.com"></scr' + 'ipt>\n' +
    '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">\n' +
    "<style>\nbody{font-family:\"Inter\",system-ui,sans-serif;background:" + bg + ";color:" + text + "}\n" +
    ":root{--accent:" + a + ";--accent-dark:" + c.tk.accentDark + ";--accent-soft:" + c.tk.accentSoft +
    ";--accent-glow:" + c.tk.accentGlow + ";--accent-ink:" + c.tk.accentInk + ";}\n" +
    "/* keyframes, masks, canvas and split type that utilities cannot express */\n" + themeCss(styles.join("\n\n")) +
    "\n</style>\n</head>\n<body>\n" + bits.join("\n\n") + CLOSE;
}

/* ---------------- React / Next.js export ---------------- */
/* One generator, two files: a React component (MyPage) and an App
   Router page (app/page.tsx) that adds 'use client', typed refs and
   CSSProperties casts, so the whole file type-checks as TSX. */
export function reactDoc(c, next) {
  var tk = c.tk, pal = c.pal;
  var jsx = next ? toJsxTs(c.body) : toJsx(c.body);
  var castProps = next && jsx.indexOf("as CSSProperties") !== -1;
  var refNames = [];
  jsx = jsx.replace(/className="(lp-s\d+)"/g, function (_, cls) {
    var n = cls.replace("lp-s", "");
    if (refNames.indexOf("r" + n) === -1) refNames.push("r" + n);
    return 'className="' + cls + '" ref={r' + n + "}";
  });
  jsx = jsx.replace(/className="(lp-sd\d)"/g, function (_, cls) {
    var n = "c" + cls.slice(-1);
    if (refNames.indexOf(n) === -1) refNames.push(n);
    return 'className="' + cls + '" ref={' + n + "}";
  });
  var out = [];
  if (next) { out.push('"use client";'); out.push(""); }
  out.push('import { useEffect, useRef } from "react";');
  if (castProps) out.push('import type { CSSProperties } from "react";');
  out.push("");
  out.push("/* One page, composed in the Effects Shelf Page Lab.");
  out.push("   Palette: " + pal.name + " — " + pal.mode + " · " + pal.tone);
  out.push("   60% " + tk.bg + " · 30% " + tk.surface + " · 10% " + tk.accent);
  out.push(next
    ? "   Save as app/page.tsx in an App Router project — it needs nothing else. */"
    : "   Save as MyPage.tsx and render <MyPage />. */");
  out.push("");
  out.push(next ? "export default function Page() {" : "export default function MyPage() {");
  refNames.forEach(function (n) {
    out.push("  const " + n + " = " + (next ? "useRef<HTMLDivElement | null>(null);" : "useRef(null);"));
  });
  out.push("");

  (c.parts || []).forEach(function (p) {
    var ref = p.sel.indexOf(".lp-sd") === 0 ? "c" + p.sel.slice(-1) : "r" + p.sel.replace(".lp-s", "");
    if (refNames.indexOf(ref) === -1) return;
    out.push("  useEffect(() => {");
    out.push("    const root = " + ref + ".current" + (next ? " as any" : "") + ";");
    out.push("    if (!root) return;");
    if (p.id) {
      out.push("    try {");
      out.push("      (" + wireCurated.toString() + ")(" + JSON.stringify(p.id) + ", root);");
      out.push("    } catch (e) {}");
    } else {
      out.push("    try {");
      out.push(indent(p.js, 6));
      out.push("    } catch (e) {}");
    }
    out.push("  }, []);");
    out.push("");
  });
  if (c.hasCursor) {
    out.push("  /* the cursor layer proxies the page pointer into the piece */");
    out.push("  useEffect(() => {");
    out.push("    const layer = document.querySelector(\".lp-cursor\");");
    out.push("    if (!layer) return;");
    out.push("    const targets = [layer].concat([].slice.call(layer.querySelectorAll(\"*\")));");
    out.push("    let raf = 0, mx = 0, my = 0;");
    out.push("    const fire = () => { raf = 0; targets.forEach((t) => t.dispatchEvent(new MouseEvent(\"mousemove\", { clientX: mx, clientY: my }))); };");
    out.push("    const onMove = (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(fire); };");
    out.push("    document.addEventListener(\"mousemove\", onMove, { passive: true });");
    out.push("    return () => document.removeEventListener(\"mousemove\", onMove);");
    out.push("  }, []);");
    out.push("");
  }
  out.push("  return (");
  out.push("    <>");
  out.push("      <style>{`" + c.css.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${") + "`}</style>");
  out.push("      " + jsx.split("\n").join("\n      "));
  out.push("    </>");
  out.push("  );");
  out.push("}");
  return out.join("\n");
}
export function nextDoc(c) { return reactDoc(c, true); }

