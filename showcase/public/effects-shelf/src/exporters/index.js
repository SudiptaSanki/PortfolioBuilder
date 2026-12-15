import { content, scopeRule, variantFor } from "../core/engine.js";
import { resolveVars, tuneCss, tuneTailwind } from "../core/live-tokens.js";

/* One resolved export bundle for a piece: the palette is baked into the
   HTML and CSS, and the tuning (radius, speed, glow, blur) is applied to
   the CSS and the Tailwind markup. Every exporter reads this shape. */
export function exportContent(m, pal, t, opts) {
  var c = content(m);
  opts = opts || {};
  return {
    html: resolveVars(c.html, pal),
    css: tuneCss(c.rawCss, pal, t, {
      customColor: !!opts.customColor,
      hasCanvas: /<canvas/i.test(c.html || "")
    }),
    js: c.js,
    tw: c.tw ? tuneTailwind(resolveVars(c.tw, pal), t) : null
  };
}

/* Preview bundle: the piece rebuilt for a fresh class name, so several
   instances (cards, playground, lab) never share a stylesheet. */
export function previewContent(m, pal, t) {
  var c = content(m);
  if (m.kind === "gen") {
    var v = variantFor(m.f, m.vi);
    v.c = "pgs-" + m.id;
    var raw = scopeRule(v) + "\n" + m.f.css(v);
    return { html: m.f.html(v), rawCss: raw, js: m.f.wire ? m.f.wire(v) : null };
  }
  return { html: c.html, rawCss: c.rawCss, js: c.js };
}
