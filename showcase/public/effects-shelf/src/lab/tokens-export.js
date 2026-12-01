import { pair, wcagGrade } from "./contrast.js";

/* ============================================================
   TOKEN EXPORT — the 60-30-10 palette as ready-to-drop CSS.
   Two documents: plain :root custom properties, and a Tailwind v4
   @theme block with the same values in the namespaces v4 reads.
   Every pair that matters is measured and written down beside it.
   ============================================================ */

function escComment(s) {
  return String(s == null ? "" : s).replace(/\*\//g, "* /");
}

function pad(s, n, left) {
  s = String(s);
  if (s.length >= n) return s;
  var fill = new Array(n - s.length + 1).join(" ");
  return left ? fill + s : s + fill;
}

function row(label, res) {
  return "/* " + pad(label, 22) + pad(res.wcag.toFixed(2) + ":1", 9, true) +
    " · " + pad("Lc " + Math.abs(res.apca).toFixed(0), 8, true) + " · " + wcagGrade(res.wcag) + " */";
}

function pairsOf(tk) {
  return [
    { label: "ink on ground", fg: tk.text, bg: tk.bg },
    { label: "ink on surface", fg: tk.text, bg: tk.surface },
    { label: "muted on ground", fg: tk.muted, bg: tk.bg },
    { label: "accent on ground", fg: tk.accent, bg: tk.bg },
    { label: "accent on surface", fg: tk.accent, bg: tk.surface },
    { label: "on-accent on accent", fg: tk.accentInk, bg: tk.accent }
  ].map(function (p) {
    p.res = pair(p.fg, p.bg);
    return p;
  });
}

function header(pal, kind) {
  return "/* Effects Shelf design tokens — " + kind + "\n" +
    "   Palette: " + escComment(pal.name) + " · " + pal.mode + " · " + escComment(pal.tone) + "\n" +
    "   60% ground " + pal.tk.bg + " · 30% surface " + pal.tk.surface + " · 10% accent " + pal.tk.accent + "\n" +
    "   Generated in the Page Lab (#lab). Pairs are measured with WCAG 2.1 and APCA. */\n";
}

/* ---------------- CSS :root ---------------- */
export function rootTokens(tk, pal) {
  var pairs = pairsOf(tk);
  var out = [];
  out.push(header(pal, "CSS custom properties"));
  out.push("");
  out.push(":root{");
  out.push("  color-scheme:" + tk.mode + ";");
  out.push("");
  out.push("  /* ---- 60% · ground: the page canvas ---- */");
  out.push("  --color-ground:" + tk.bg + ";");
  out.push("");
  out.push("  /* ---- 30% · surfaces: cards, nav, bands, rules ---- */");
  out.push("  --color-surface:" + tk.surface + ";");
  out.push("  --color-surface-raised:" + tk.surface2 + ";");
  out.push("  --color-border:" + tk.line + ";");
  out.push("");
  out.push("  /* ---- 10% · accent: CTAs, highlights, active states ---- */");
  out.push("  --color-accent:" + tk.accent + ";");
  out.push("  --color-accent-strong:" + tk.accentDark + ";");
  out.push("  --color-accent-soft:" + tk.accentSoft + ";");
  out.push("  --color-accent-glow:" + tk.accentGlow + ";");
  out.push("  --color-on-accent:" + tk.accentInk + ";");
  out.push("");
  out.push("  /* ---- ink ---- */");
  out.push("  --color-ink:" + tk.text + ";");
  out.push("  --color-ink-muted:" + tk.muted + ";");
  out.push("");
  out.push("  /* semantic aliases, so a rule never guesses a role */");
  out.push("  --text-primary:var(--color-ink);");
  out.push("  --text-secondary:var(--color-ink-muted);");
  out.push("  --surface-page:var(--color-ground);");
  out.push("  --surface-card:var(--color-surface);");
  out.push("  --border-default:var(--color-border);");
  out.push("  --focus-ring:var(--color-accent);");
  out.push("");
  out.push("  /* ---- type scale ---- */");
  out.push('  --font-sans:"Inter",-apple-system,"Segoe UI",system-ui,sans-serif;');
  out.push('  --font-mono:"IBM Plex Mono",ui-monospace,SFMono-Regular,Menlo,monospace;');
  out.push("  --text-xs:0.75rem;");
  out.push("  --text-sm:0.875rem;");
  out.push("  --text-base:1rem;");
  out.push("  --text-lg:1.25rem;");
  out.push("  --text-xl:clamp(1.5rem,2.4vw,1.875rem);");
  out.push("  --text-display:clamp(2.25rem,5vw,3.75rem);");
  out.push("  --leading-tight:1.06;");
  out.push("  --leading-body:1.6;");
  out.push("  --tracking-tight:-0.03em;");
  out.push("  --tracking-label:0.14em;");
  out.push("  --weight-body:400;");
  out.push("  --weight-strong:600;");
  out.push("  --weight-display:750;");
  out.push("");
  out.push("  /* ---- radii, depth, spacing, motion ---- */");
  out.push("  --radius-xs:4px;");
  out.push("  --radius-sm:8px;");
  out.push("  --radius-md:12px;");
  out.push("  --radius-lg:18px;");
  out.push("  --radius-pill:999px;");
  out.push("  --shadow-sm:0 1px 2px rgba(0,0,0,.35);");
  out.push("  --shadow-md:0 12px 30px -18px rgba(0,0,0,.65);");
  out.push("  --shadow-lg:0 30px 70px -40px rgba(0,0,0,.8);");
  out.push("  --space-1:4px;");
  out.push("  --space-2:8px;");
  out.push("  --space-3:12px;");
  out.push("  --space-4:16px;");
  out.push("  --space-5:24px;");
  out.push("  --space-6:32px;");
  out.push("  --space-7:48px;");
  out.push("  --space-8:64px;");
  out.push("  --page-max:1120px;");
  out.push("  --gutter:clamp(20px,5vw,64px);");
  out.push("  --ease-out:cubic-bezier(.2,.85,.15,1);");
  out.push("  --dur-fast:140ms;");
  out.push("  --dur-base:240ms;");
  out.push("  --dur-slow:420ms;");
  out.push("}");
  out.push("");
  out.push("/* contrast-checked pairs — WCAG 2.1 ratio · APCA Lc · grade */");
  pairs.forEach(function (p) { out.push(row(p.label, p.res)); });
  var weak = pairs.filter(function (p) { return p.res.wcag < 4.5; });
  if (weak.length) {
    out.push("");
    out.push("/* below 4.5:1 — " + weak.map(function (p) {
      return p.label + " " + p.res.wcag.toFixed(1) + ":1";
    }).join(", ") + ". Keep those in large type or decorative marks. */");
  }
  return out.join("\n") + "\n";
}

/* ---------------- Tailwind v4 @theme ---------------- */
export function themeTokens(tk, pal) {
  var pairs = pairsOf(tk);
  var out = [];
  out.push(header(pal, "Tailwind v4 @theme"));
  out.push("");
  out.push("/* Paste after @import \"tailwindcss\"; — each custom property below");
  out.push("   becomes a utility (bg-ground, text-ink, rounded-md, shadow-md…). */");
  out.push(":root{color-scheme:" + tk.mode + ";} /* native controls follow the palette */");
  out.push("");
  out.push("@theme {");
  out.push("");
  out.push("  /* 60 · ground, 30 · surfaces, 10 · accent */");
  out.push("  --color-ground:" + tk.bg + ";");
  out.push("  --color-surface:" + tk.surface + ";");
  out.push("  --color-surface-raised:" + tk.surface2 + ";");
  out.push("  --color-border:" + tk.line + ";");
  out.push("  --color-accent:" + tk.accent + ";");
  out.push("  --color-accent-strong:" + tk.accentDark + ";");
  out.push("  --color-accent-soft:" + tk.accentSoft + ";");
  out.push("  --color-on-accent:" + tk.accentInk + ";");
  out.push("  --color-ink:" + tk.text + ";");
  out.push("  --color-ink-muted:" + tk.muted + ";");
  out.push("");
  out.push("  /* type */");
  out.push('  --font-sans:"Inter",-apple-system,"Segoe UI",system-ui,sans-serif;');
  out.push('  --font-mono:"IBM Plex Mono",ui-monospace,SFMono-Regular,Menlo,monospace;');
  out.push("  --text-xs:0.75rem;");
  out.push("  --text-xs--line-height:1.5;");
  out.push("  --text-sm:0.875rem;");
  out.push("  --text-sm--line-height:1.55;");
  out.push("  --text-base:1rem;");
  out.push("  --text-base--line-height:1.6;");
  out.push("  --text-lg:1.25rem;");
  out.push("  --text-lg--line-height:1.5;");
  out.push("  --text-xl:clamp(1.5rem,2.4vw,1.875rem);");
  out.push("  --text-xl--line-height:1.2;");
  out.push("  --text-display:clamp(2.25rem,5vw,3.75rem);");
  out.push("  --text-display--line-height:1.06;");
  out.push("  --leading-tight:1.06;");
  out.push("  --leading-body:1.6;");
  out.push("  --tracking-tight:-0.03em;");
  out.push("  --tracking-label:0.14em;");
  out.push("");
  out.push("  /* shape, depth, spacing, motion */");
  out.push("  --radius-xs:4px;");
  out.push("  --radius-sm:8px;");
  out.push("  --radius-md:12px;");
  out.push("  --radius-lg:18px;");
  out.push("  --shadow-sm:0 1px 2px rgba(0,0,0,.35);");
  out.push("  --shadow-md:0 12px 30px -18px rgba(0,0,0,.65);");
  out.push("  --shadow-lg:0 30px 70px -40px rgba(0,0,0,.8);");
  out.push("  --spacing:0.25rem;");
  out.push("  --ease-out:cubic-bezier(.2,.85,.15,1);");
  out.push("}");
  out.push("");
  out.push("/* contrast-checked pairs — WCAG 2.1 ratio · APCA Lc · grade */");
  pairs.forEach(function (p) { out.push(row(p.label, p.res)); });
  return out.join("\n") + "\n";
}

export function tokenDoc(kind, tk, pal) {
  return kind === "theme" ? themeTokens(tk, pal) : rootTokens(tk, pal);
}
