import { palFor } from "../core/engine.js";
import { paletteFor } from "../core/live-tokens.js";
import { exportContent } from "../exporters/index.js";
import { camel, toJsx, toJsxTs } from "../exporters/html.js";

/* ============================================================
   KIT BUNDLES — one deduplicated export for every piece in the
   kit: a self-contained HTML page, the CSS on its own, and React
   or Next.js named components with a barrel. Every piece keeps
   its own palette, so a saved kit looks exactly like the shelf.
   ============================================================ */

var TUNE = { rf: 1, spd: 1, glow: 70, blur: 1, tilt: 0 };

export var BUNDLE_TABS = [
  { key: "html", label: "HTML + CSS", file: "kit-bundle.html", mime: "text/html;charset=utf-8" },
  { key: "css", label: "CSS", file: "kit-bundle.css", mime: "text/css;charset=utf-8" },
  { key: "react", label: "React JSX", file: "kit-components.jsx", mime: "text/javascript;charset=utf-8" },
  { key: "next", label: "Next.js", file: "kit-components.tsx", mime: "text/javascript;charset=utf-8" }
];

function tabMeta(key) {
  for (var i = 0; i < BUNDLE_TABS.length; i++) if (BUNDLE_TABS[i].key === key) return BUNDLE_TABS[i];
  return BUNDLE_TABS[0];
}

function pad2(n) { return n < 10 ? "0" + n : "" + n; }

function indent(text, n) {
  var pad = new Array((n || 2) + 1).join(" ");
  return String(text == null ? "" : text).split("\n").map(function (l) { return pad + l; }).join("\n");
}

function safeComment(text) {
  return String(text == null ? "" : text).replace(/\*\//g, "* /").replace(/\s+/g, " ").trim();
}

function piecesOf(items) {
  return items.map(function (m) {
    var pal = palFor(m);
    return { m: m, pal: pal, ex: exportContent(m, pal, TUNE) };
  });
}

function emptyPalette() { return paletteFor("#1d4ed8", 70); }

/* ---- CSS de-duplication ----
   Walk the stylesheet once, keeping strings, comments and nested
   at-rules intact, then drop an identical rule that already appeared.
   Different pieces always sit in their own class names, so this only
   removes genuinely repeated rules (shared keyframes, resets). */
function cssParts(css) {
  var segs = [], i = 0, n = css.length, start = 0, depth = 0, quote = "", comment = false;
  while (i < n) {
    var ch = css[i], nx = css[i + 1];
    if (comment) {
      if (ch === "*" && nx === "/") { comment = false; i += 2; continue; }
      i++; continue;
    }
    if (quote) {
      if (ch === "\\") { i += 2; continue; }
      if (ch === quote) quote = "";
      i++; continue;
    }
    if (ch === "/" && nx === "*") { comment = true; i += 2; continue; }
    if (ch === '"' || ch === "'") { quote = ch; i++; continue; }
    if (ch === "{") { depth++; i++; continue; }
    if (ch === "}") {
      depth--;
      if (depth <= 0) {
        depth = 0;
        segs.push({ block: true, text: css.slice(start, i + 1) });
        start = i + 1;
      }
      i++; continue;
    }
    i++;
  }
  if (start < n) segs.push({ block: false, text: css.slice(start) });
  return segs;
}

export function dedupeCss(css) {
  var seen = Object.create(null), out = [];
  cssParts(String(css || "")).forEach(function (seg) {
    if (!seg.block) { out.push(seg.text); return; }
    var key = seg.text.replace(/\s+/g, " ").trim();
    if (!key || seen[key]) return;
    seen[key] = 1;
    out.push(seg.text);
  });
  return out.join("");
}

function rootBlock(pal, count) {
  return [
    "/* :root tokens — kit " + count + (count === 1 ? " piece" : " pieces") + ". Each piece below carries",
    "   its own palette inline; these are for the page around them and for",
    "   your own additions. */",
    ":root{",
    "  --accent:" + pal.a + ";",
    "  --accent-dark:" + pal.ad + ";",
    "  --accent-soft:" + pal.as + ";",
    "  --accent-glow:" + pal.ag + ";",
    "  --accent-ink:" + pal.ink + ";",
    "  --kit-bg:#09090b;",
    "  --kit-surface:#111114;",
    "  --kit-ink:#f4f4f5;",
    "  --kit-muted:#a1a1aa;",
    "  --kit-border:#1f1f24;",
    "}"
  ].join("\n");
}

function componentCss(pieces) {
  return pieces.map(function (p, i) {
    return "/* " + pad2(i + 1) + " · " + safeComment(p.m.name) + " — " + safeComment(p.m.cat) + " · #" + p.m.id + " */\n" + p.ex.css;
  }).join("\n\n");
}

/* ---------------- combined HTML page ---------------- */
export function kitHtml(items) {
  var pieces = piecesOf(items);
  var palette = pieces[0] ? pieces[0].pal : emptyPalette();
  var css = [
    rootBlock(palette, pieces.length),
    "",
    "/* the page around the pieces */",
    "body{margin:0;background:var(--kit-bg);color:var(--kit-ink);",
    'font-family:"Inter",system-ui,-apple-system,"Segoe UI",sans-serif;font-size:15px;line-height:1.55;',
    "-webkit-font-smoothing:antialiased}",
    ".kit-piece{display:flex;align-items:center;justify-content:center;padding:40px 22px;",
    "border-bottom:1px solid var(--kit-border);overflow:visible}",
    ".kit-piece:last-child{border-bottom:0}",
    "",
    "/* ---- components ---- */",
    dedupeCss(componentCss(pieces))
  ].join("\n");

  var body = pieces.map(function (p, i) {
    return "<!-- " + pad2(i + 1) + " · " + safeComment(p.m.name) + " — " + safeComment(p.m.cat) + " · #" + p.m.id + " -->\n" +
      '<div class="kit-piece" data-kit="' + p.m.id + '">\n' + indent(p.ex.html, 2) + "\n</div>";
  }).join("\n\n");

  var wired = pieces.filter(function (p) { return !!p.ex.js; });
  var js = "";
  if (wired.length) {
    var cases = wired.map(function (p) {
      var body2 = p.ex.js.replace(/<\/script/gi, "<\\/script");
      return "    " + JSON.stringify(p.m.id) + ": function (root) {\n" + indent(body2, 6) + "\n    }";
    }).join(",\n");
    js = "\n<scr" + "ipt>\n(function () {\n  var wires = {\n" + cases + "\n  };\n" +
      "  Object.keys(wires).forEach(function (id) {\n" +
      "    document.querySelectorAll('[data-kit=\"' + id + '\"]').forEach(function (root) {\n" +
      "      try { wires[id](root); } catch (e) {}\n" +
      "    });\n  });\n})();\n</scr" + "ipt>\n";
  }

  var html = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n" +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<meta name="color-scheme" content="dark">\n' +
    "<title>Saved kit (" + pieces.length + ")</title>\n" +
    "<style>\n" + css + "\n</style>\n</head>\n<body>\n" +
    (body || "<!-- The kit is empty: add pieces from the shelf. -->") + js + "</body>\n</html>\n";
  return html;
}

/* ---------------- CSS only ---------------- */
export function kitCss(items) {
  var pieces = piecesOf(items);
  var palette = pieces[0] ? pieces[0].pal : emptyPalette();
  return "/* Effects Shelf kit — " + pieces.length + (pieces.length === 1 ? " component" : " components") + ".\n" +
    "   Rules are scoped to each piece's own class names; nothing here touches\n" +
    "   a bare element selector except the root block. */\n\n" +
    rootBlock(palette, pieces.length) + "\n\n" +
    "/* ---- components ---- */\n" +
    dedupeCss(componentCss(pieces)) + "\n";
}

/* ---------------- React / Next.js ---------------- */
function uniqueNames(pieces) {
  var used = {}, names = [];
  pieces.forEach(function (p) {
    var base = camel(p.m.id).replace(/^[0-9]/, "P$&") || "Piece";
    var name = base, n = 2;
    while (used[name]) { name = base + n; n++; }
    used[name] = 1;
    names.push(name);
  });
  return names;
}

function templateCss(css) {
  return String(css || "").replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}

export function kitReact(items, next) {
  var pieces = piecesOf(items);
  var names = uniqueNames(pieces);
  var anyJs = pieces.some(function (p) { return !!p.ex.js; });
  var jsxList = pieces.map(function (p) { return next ? toJsxTs(p.ex.html) : toJsx(p.ex.html); });
  var anyCssProps = next && jsxList.some(function (j) { return j.indexOf("as CSSProperties") !== -1; });

  var head = [];
  if (next) { head.push('"use client";', ""); }
  if (anyJs) head.push('import { useEffect, useRef } from "react";');
  if (anyCssProps) head.push('import type { CSSProperties } from "react";');
  if (anyJs || anyCssProps) head.push("");
  head.push("/* Effects Shelf kit — " + pieces.length + (pieces.length === 1 ? " component" : " components") + ", saved from the shelf.");
  head.push("   Every piece is a named export and carries its own <style> block.");
  head.push(next ? "   Drop this file in as app/components/Kit.tsx, or split it per component. */"
    : "   Save as components/Kit.jsx, or split it per component. */");
  head.push("");

  var blocks = pieces.map(function (p, i) {
    var name = names[i];
    var ex = p.ex;
    var css = templateCss(ex.css);
    var jsx = jsxList[i];
    var out = [];
    out.push("/* " + pad2(i + 1) + " · " + safeComment(p.m.name) + " — " + safeComment(p.m.cat) + " · #" + p.m.id + " */");
    out.push("export function " + name + "() {");
    if (ex.js) {
      out.push(next ? "  const ref = useRef<HTMLDivElement | null>(null);" : "  const ref = useRef(null);");
      out.push("");
      out.push("  useEffect(() => {");
      out.push("    const root = ref.current" + (next ? " as any" : "") + "; // the piece's wiring is plain DOM code");
      out.push("    if (!root) return;");
      out.push(indent(ex.js, 4));
      out.push("  }, []);");
      out.push("");
    }
    out.push("  return (");
    out.push("    <div" + (ex.js ? " ref={ref}" : "") + ">");
    out.push("      <style>{`" + css + "`}</style>");
    out.push("      " + jsx.split("\n").join("\n      "));
    out.push("    </div>");
    out.push("  );");
    out.push("}");
    return out.join("\n");
  });

  var barrel = [
    "/* Barrel — one import for the whole kit:",
    "",
    '   // components/index.' + (next ? "ts" : "js"),
    "   export { " + names.join(", ") + ' } from "./Kit";',
    "*/",
    "export const kitComponents = { " + names.join(", ") + " };"
  ].join("\n");

  return head.join("\n") + blocks.join("\n\n") + "\n\n" + barrel + "\n";
}

/* ---------------- one call for the drawer ---------------- */
export function bundleFor(kind, items) {
  var meta = tabMeta(kind);
  var text;
  if (kind === "css") text = kitCss(items);
  else if (kind === "react") text = kitReact(items, false);
  else if (kind === "next") text = kitReact(items, true);
  else text = kitHtml(items);
  return { key: meta.key, label: meta.label, file: meta.file, mime: meta.mime, text: text };
}
