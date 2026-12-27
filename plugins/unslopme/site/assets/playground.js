/* UnslopMe playground — local audit engine, humanizer, palette switcher, blueprint generator. */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const data = window.UNSLOP;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const C = 2 * Math.PI * 34;

  const ta = $("#codeInput");
  const modeButtons = $$(".mode-tab");
  const resultScore = $("#resultScore");
  const resultRing = $("#resultRing");
  const resultVerdict = $("#resultVerdict");
  const resultDesc = $("#resultDesc");
  const resultTallies = $("#resultTallies");
  const resultBody = $("#resultBody");
  const resultFoot = $("#resultFoot");
  const rewriteList = $("#rewriteList");
  const rewriteEmpty = $("#rewriteEmpty");
  let lastReport = { score: null, findings: [], rewrites: [] };
  let mode = "html";

  if (!ta) return;

  /* ---------- presets ---------- */
  const PRESETS = [
    {
      id: "slop", label: "AI slop landing page", mode: "html",
      code: `<style>
  .hero {
    background: radial-gradient(60% 60% at 50% 0%, #8b5cf6 0%, #0f0f23 70%);
    font-family: 'Instrument Serif', serif;
    padding: 120px 32px;
    text-align: center;
  }
  .kicker {
    text-transform: uppercase;
    letter-spacing: 0.16em;
    font-size: 11px;
    color: rgba(255, 255, 255, 0.6);
  }
  .pill {
    border: 1px solid rgba(139, 92, 246, 0.4);
    border-radius: 999px;
    opacity: 0.85;
  }
  .cta {
    background: linear-gradient(90deg, #8b5cf6, #6366f1);
    box-shadow: 0 0 60px rgba(139, 92, 246, 0.65);
    border-radius: 999px;
  }
  .card {
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 16px;
    margin: 24px auto;
    max-width: 360px;
  }
</style>
<!-- ~/projects/2026/index -->
<section class="hero">
  <span class="pill">New ✨</span>
  <p class="kicker">Introducing</p>
  <h1>Design that matters.</h1>
  <p>The future of design, reimagined for today's teams.</p>

  <h2>01 / Features</h2>
  <div class="card">Uptime 99.99% · latency 12ms</div>
  <div class="card">Trusted by 10,000+ teams</div>
  <div class="card">Blazing fast, fully scalable</div>
  <p>Built for modern teams who want to supercharge their workflow.</p>

  <button class="cta">Supercharge your workflow!</button>
</section>`
    },
    {
      id: "copy", label: "AI-sounding copy", mode: "copy",
      code: `In today's fast-moving design landscape, teams need a better way to ship interfaces. UnslopMe isn't just a linter, it's a design partner.

Our revolutionary engine delves into your markup and unlocks a seamless, robust workflow — no setup, no friction — so you can supercharge every page you build.

It's worth noting that many teams use various tools. Try it now!! You'll love it!`
    },
    {
      id: "security", label: "Leaky signup", mode: "html",
      code: `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
<form action="/signup">
  <input type="email" name="email" placeholder="you@example.com">
  <input type="tel" name="phone" placeholder="Phone number">
  <button>Text me a code</button>
</form>
<div class="chat-shell"><textarea placeholder="Ask us anything"></textarea></div>
<script>
  const supabase = createClient('https://abcd1234.supabase.co', 'eyJhbGciOiJIUzI1NiIs');
  const gemini = "AIzaSyD-1234567890abcdefghijklmnopqrstuv";
  fetch('/api/chat', { method: 'POST' });
</script>`
    },
    {
      id: "clean", label: "Clean craft page", mode: "html",
      code: `<style>
  .intro {
    background: #0d1117;
    color: #f1f5f9;
    font-family: 'Switzer', sans-serif;
    padding: 96px 40px;
  }
  .intro h1 {
    font-size: clamp(40px, 6vw, 72px);
    letter-spacing: -0.02em;
    font-weight: 500;
  }
  .intro p {
    color: #94a3b8;
    max-width: 56ch;
    line-height: 1.6;
  }
  .intro a {
    background: #14b8a6;
    color: #04211e;
    border-radius: 8px;
    padding: 12px 20px;
  }
</style>
<section class="intro">
  <h1>Audit a page in one pass</h1>
  <p>Paste a file and the report returns with the line, the rule and the fix.</p>
  <a href="/audit">Run the audit</a>
</section>`
    }
  ];

  const presetRow = $("#presetRow");
  PRESETS.forEach((p) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "preset";
    b.textContent = p.label;
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      PRESETS.forEach((x) => {});
      $$(".preset", presetRow).forEach((x) => x.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", "true");
      setMode(p.mode);
      ta.value = p.code;
      updateCounts();
      runAudit();
    });
    presetRow.appendChild(b);
  });

  function setMode(next) {
    mode = next;
    modeButtons.forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-mode") === next ? "true" : "false"));
    const label = $("#resultScoreLabel");
    if (label) label.textContent = next === "security" ? "risk score" : "slop score";
  }
  modeButtons.forEach((b) => b.addEventListener("click", () => setMode(b.getAttribute("data-mode"))));

  function updateCounts() {
    const value = ta.value;
    const lines = value ? value.split("\n").length : 0;
    $("#codeCount").textContent = lines + (lines === 1 ? " line" : " lines");
    $("#charCount").textContent = String(value.length);
  }
  ta.addEventListener("input", updateCounts);
  $("#clearInput").addEventListener("click", () => {
    ta.value = "";
    updateCounts();
    ta.focus();
  });
  $("#runAudit").addEventListener("click", runAudit);
  ta.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runAudit(); }
    if (e.key === "Tab") {
      e.preventDefault();
      const start = ta.selectionStart, end = ta.selectionEnd;
      ta.value = ta.value.slice(0, start) + "  " + ta.value.slice(end);
      ta.selectionStart = ta.selectionEnd = start + 2;
      updateCounts();
    }
  });

  /* ---------- audit rules ---------- */
  const CODE_RULES = [
    {
      id: "glow-gradient", name: "Gradient wash", cat: "Color", sev: "blocker", weight: 6,
      fix: "Remove the wash. One flat field, one bright surface in the product.",
      test: (t) => mm(t, /(?:linear|radial|conic)-gradient\s*\(/gi, 3)
    },
    {
      id: "pill-badge", name: "Pill badge", cat: "Chrome", sev: "blocker", weight: 6,
      fix: "Delete the pill, and the emoji with it. The heading is the opening move.",
      test: (t) => mm(t, /class(?:Name)?\s*=\s*["'][^"']*\b(?:pill|badge|chip)\b[^"']*["']|\.(?:pill|badge|chip)\s*\{/gi, 3)
    },
    {
      id: "uppercase-label", name: "Uppercase tracked label", cat: "Type", sev: "warning", weight: 3,
      fix: "Set the label in sentence case at 13px, or remove it and let the heading stand.",
      test: (t) => {
        const up = /text-transform:\s*uppercase/gi.test(t);
        const track = /letter-spacing:\s*0?\.\d+em/gi.test(t);
        if (!up && !track) return [];
        return mm(t, /text-transform:\s*uppercase[^;]*;?/gi, 2).concat(mm(t, /letter-spacing:\s*0?\.\d+em/gi, 1));
      }
    },
    {
      id: "crushed-tracking", name: "Crushed negative tracking", cat: "Type", sev: "warning", weight: 3,
      fix: "Set tracking once at display sizes, around -0.02em, and leave body text at zero.",
      test: (t) => mm(t, /letter-spacing:\s*-\s*0?\.0[3-9]\d*em|tracking-\[-0?\.0[3-9]/gi, 2)
    },
    {
      id: "instrument-serif", name: "Instrument Serif default", cat: "Type", sev: "warning", weight: 3,
      fix: "Choose a face the product earns. Instrument Serif is the house style of every template.",
      test: (t) => mm(t, /instrument\s+serif/gi, 2)
    },
    {
      id: "ai-fonts", name: "Default AI typeface", cat: "Type", sev: "note", weight: 1.5,
      fix: "Swap Geist, Space Grotesk or JetBrains Mono for a face that fits the product.",
      test: (t) => mm(t, /\b(?:geist|space\s+grotesk|jetbrains\s+mono|instrument\s+sans|bricolage\s+grotesque)\b/gi, 2)
    },
    {
      id: "italic-display", name: "Italic as decoration", cat: "Type", sev: "note", weight: 1.5,
      fix: "Keep roman type. Size and spacing carry emphasis better than a slant.",
      test: (t) => mm(t, /font-style:\s*italic|<em>|<i>/gi, 2)
    },
    {
      id: "border-everything", name: "Border on every container", cat: "Chrome", sev: "warning", weight: 3,
      fix: "Let related content share a surface. Keep borders for inputs and real dividers.",
      test: (t) => {
        const all = mm(t, /border\s*:\s*1px\s+solid[^;]*/gi, 40);
        return all.length > 4 ? all.slice(0, 2) : [];
      }
    },
    {
      id: "dividers", name: "Divider on every row", cat: "Layout", sev: "warning", weight: 3,
      fix: "Group with space. One hairline where a real boundary exists is enough.",
      test: (t) => {
        const all = mm(t, /border-(?:top|bottom)\s*:\s*1px|divide-y/gi, 40);
        return all.length > 3 ? all.slice(0, 2) : [];
      }
    },
    {
      id: "washed-shades", name: "Washed opacity", cat: "Color", sev: "warning", weight: 3,
      fix: "Use three deliberate text roles and crisp neutral steps instead of fog.",
      test: (t) => mm(t, /rgba?\([^)]*,\s*0?\.\d+\s*\)|opacity:\s*0?\.[0-6]\d?/gi, 3)
    },
    {
      id: "glow-shadow", name: "Colored glow shadow", cat: "Color", sev: "warning", weight: 3,
      fix: "Drop the glow. If a surface floats, use a small neutral shadow.",
      test: (t) => mm(t, /box-shadow:[^;]*rgba?\([^)]*\)[^;]*/gi, 2)
    },
    {
      id: "fake-telemetry", name: "Fake telemetry", cat: "Chrome", sev: "note", weight: 1.5,
      fix: "Remove the readout or connect it to a real number.",
      test: (t) => mm(t, /\b(?:uptime|latency|99\.9\d?%?|p99|cpu|req\/s|ms)\b/gi, 3)
    },
    {
      id: "squiggle", name: "Squiggle accent", cat: "Visuals", sev: "note", weight: 1.5,
      fix: "Use one underline aligned to the text, only where a link needs finding.",
      test: (t) => mm(t, /squiggle|wavy/gi, 2)
    },
    {
      id: "dither", name: "Dither or noise overlay", cat: "Visuals", sev: "note", weight: 1.5,
      fix: "Choose a material that belongs to the product and render it properly.",
      test: (t) => mm(t, /dither|feTurbulence|noise\.(?:png|svg)/gi, 2)
    },
    {
      id: "ascii-art", name: "ASCII art block", cat: "Visuals", sev: "note", weight: 1.5,
      fix: "Show the product, or use type alone.",
      test: (t) => mm(t, /[▓▒░█╔╗╚╝]/, 2)
    },
    {
      id: "breadcrumb", name: "Code breadcrumb", cat: "Copy", sev: "warning", weight: 3,
      fix: "Remove the path. A plain label is enough orientation.",
      test: (t) => mm(t, /~\/|\/\/\s*SECTION|projects\s*\/\s*20\d\d/gi, 2)
    },
    {
      id: "section-number", name: "Reflexive section number", cat: "Layout", sev: "warning", weight: 3,
      fix: "Number steps a reader must follow. Drop the numbers on a feature list.",
      test: (t) => mm(t, /<h[23][^>]*>\s*(?:0\d|\d{2})\s*[\/.]/gi, 2)
    },
    {
      id: "mono-everywhere", name: "Monospace on labels", cat: "Type", sev: "warning", weight: 3,
      fix: "Reserve mono for code, paths and figures. Set labels in the text face.",
      test: (t) => {
        const all = mm(t, /font-family:[^;]*mono[^;]*/gi, 40);
        return all.length > 3 ? all.slice(0, 2) : [];
      }
    },
    {
      id: "headline-period", name: "Period on the headline", cat: "Copy", sev: "note", weight: 1.5,
      fix: "Drop the stop. Headings do not need borrowed gravity.",
      test: (t) => mm(t, /<h1[^>]*>[^<]*[a-z0-9]\.\s*<\/h1>/gi, 2)
    },
    {
      id: "dead-hover", name: "No visible hover state", cat: "Chrome", sev: "warning", weight: 3,
      fix: "Give every control a visible :hover and :focus-visible change: fill, border, transform, shadow or underline. cursor:pointer alone is not a state.",
      test: (t) => {
        const controls = (t.match(/<(?:button|a\s+[^>]*href)/gi) || []).length;
        if (controls < 2) return [];
        const bodies = [...t.matchAll(/:hover\b[^{}]*\{([^{}]*)\}/g)].map((m) => m[1] || "");
        const visual = /(?:transform|translate|scale|background|color|border|box-shadow|opacity|filter|outline|text-decoration|letter-spacing|clip-path)\s*:/i;
        if (bodies.some((body) => visual.test(body))) return [];
        if (/\bhover:(?:bg|text|border|shadow|scale|translate|rotate|opacity|underline|ring)-/.test(t)) return [];
        return mm(t, /<(?:button|a\s+[^>]*href)/gi, 2);
      }
    },
    {
      id: "uncontained-stream", name: "Stream container with no reserved space", cat: "Layout", sev: "warning", weight: 3,
      fix: "Reserve the region with min-height, aspect-ratio or contain-intrinsic-size so streamed content does not shift the page below it.",
      test: (t) => {
        const stream = /(?:aria-live\s*=\s*["'](?:polite|assertive)["']|role\s*=\s*["'](?:log|status|feed)["']|class(?:Name)?\s*=\s*["'][^"']*\b(?:stream|feed|messages|chat-log|results)\b)/i;
        if (!stream.test(t)) return [];
        if (/(?:min-height|aspect-ratio|contain-intrinsic-size)\s*:/i.test(t)) return [];
        return mm(t, stream, 2);
      }
    }
  ];

  const COPY_RULES = [
    {
      id: "hype", name: "Hype word", cat: "Copy", sev: "blocker", weight: 6,
      fix: "Name the action or the number. Drop the promise.",
      test: (t) => mm(t, /\b(?:supercharge|revolutioni[sz]\w*|game[- ]changing|cutting[- ]edge|seamless(?:ly)?|unlock(?:s|ed|ing)?|elevate|leverage|delve|robust|tapestry|magic)\b/gi, 3)
    },
    {
      id: "exclaim", name: "Exclamation mark", cat: "Copy", sev: "warning", weight: 3,
      fix: "Delete the exclamation. A plain instruction travels further.",
      test: (t) => mm(t, /!+/g, 3)
    },
    {
      id: "not-just", name: "Not-X-but-Y contrast", cat: "Copy", sev: "warning", weight: 3,
      fix: "State the claim once. The contrast adds weight, not information.",
      test: (t) => mm(t, /\b(?:isn'?t|aren'?t|is not|are not)\s+(?:just|only)\b[^.!?]{0,90}(?:,\s*(?:it'?s|it is|they'?re|but))/gi, 2)
    },
    {
      id: "staged-opener", name: "Staged opener", cat: "Copy", sev: "warning", weight: 3,
      fix: "Start with the fact the reader came for.",
      test: (t) => mm(t, /\b(?:in today'?s|in a world where|imagine a world)\b/gi, 2)
    },
    {
      id: "filler", name: "Filler transition", cat: "Copy", sev: "note", weight: 1.5,
      fix: "Delete the frame and keep the fact.",
      test: (t) => mm(t, /\b(?:it'?s worth noting(?: that)?|needless to say|at the end of the day|when it comes to)\b/gi, 2)
    },
    {
      id: "vague", name: "Vague quantifier", cat: "Copy", sev: "note", weight: 1.5,
      fix: "Use the count you know. If you do not know it, drop the claim.",
      test: (t) => {
        const all = mm(t, /\b(?:many|various|numerous|a wide range of)\b/gi, 6);
        return all.length > 1 ? all.slice(0, 2) : [];
      }
    },
    {
      id: "chat-residue", name: "Chatbot residue", cat: "Copy", sev: "warning", weight: 3,
      fix: "Praise and offers to help belong in a chat window, not on a page.",
      test: (t) => mm(t, /\b(?:great question|certainly[!,]|of course[!,]|here'?s how|let'?s dive in)\b/gi, 2)
    },
    {
      id: "dash-pileup", name: "Em-dash pileup", cat: "Copy", sev: "warning", weight: 3,
      fix: "One dash per page at most. Sentences carry the aside better.",
      test: (t) => {
        const all = mm(t, /\s—\s/g, 6);
        return all.length > 1 ? all.slice(0, 2) : [];
      }
    },
    {
      id: "bold-label", name: "Bold-label bullet", cat: "Copy", sev: "note", weight: 1.5,
      fix: "Write the value as the sentence instead of labeling it.",
      test: (t) => mm(t, /\*\*[^*]{2,30}:\*\*/g, 2)
    }
  ];

  function mm(text, re, cap) {
    const out = [];
    re.lastIndex = 0;
    let m;
    const limit = cap || 3;
    while ((m = re.exec(text)) && out.length < limit) {
      out.push({ index: m.index, snippet: m[0] });
      if (m[0] === "") re.lastIndex++;
    }
    return out;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function cleanSnippet(s) {
    const t = String(s).replace(/\s+/g, " ").trim();
    return t.length > 118 ? t.slice(0, 115) + "…" : t;
  }
  function lineOf(text, index) {
    if (index == null || index < 0) return null;
    return text.slice(0, index).split("\n").length;
  }
  function decodeEntities(s) {
    return s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
  }
  function extractText(raw) {
    let t = raw
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ");
    t = decodeEntities(t).replace(/\s+/g, " ").trim();
    return t;
  }
  // prose blocks only: keeps headings, paragraphs, links and buttons,
  // drops decorative counters and card labels that read badly out of context
  function extractBlocks(raw) {
    try {
      const doc = new DOMParser().parseFromString(raw, "text/html");
      Array.from(doc.querySelectorAll("script,style,svg")).forEach((n) => n.remove());
      const nodes = Array.from(doc.querySelectorAll("p,li,h1,h2,h3,h4,h5,h6,button,a,blockquote,figcaption,dd,dt,label"))
        .map((n) => decodeEntities(n.textContent || "").replace(/\s+/g, " ").trim())
        .filter((t) => t.split(" ").length >= 3 && t.length >= 12);
      const seen = new Set();
      const unique = nodes.filter((t) => { const k = t.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
      if (unique.length) return unique.join("\n");
      return extractText(raw);
    } catch (err) {
      return extractText(raw);
    }
  }
  function contentWords(s) {
    const stop = new Set("the a an and or but of to in on for with is are was were be been it its this that from at by as you your we our they their".split(" "));
    return String(s).toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !stop.has(w));
  }

  /* ---------- run ---------- */
  function runAudit() {
    const raw = ta.value;
    if (!raw.trim()) {
      window.unslopToast("Paste a file or load a preset first");
      ta.focus();
      return;
    }
    updateCounts();
    if (mode === "security") {
      runSecurityAudit(raw);
      return;
    }
    const text = mode === "copy" ? extractText(raw) : extractBlocks(raw);
    const isCopy = mode === "copy";
    const findings = [];
    let triggeredRules = 0;
    let penalty = 0;

    const codeRules = mode === "copy" ? [] : CODE_RULES;
    const copyRules = COPY_RULES;

    codeRules.forEach((rule) => {
      const hits = rule.test(raw);
      if (!hits.length) return;
      triggeredRules++;
      penalty += rule.weight * Math.min(hits.length, 3);
      hits.forEach((h) => {
        findings.push({
          name: rule.name, cat: rule.cat, sev: rule.sev,
          line: lineOf(raw, h.index), snippet: cleanSnippet(h.snippet), fix: rule.fix
        });
      });
    });

    copyRules.forEach((rule) => {
      const hits = rule.test(text);
      if (!hits.length) return;
      triggeredRules++;
      penalty += rule.weight * Math.min(hits.length, 3);
      hits.forEach((h) => {
        const found = raw.toLowerCase().indexOf(String(h.snippet).toLowerCase());
        findings.push({
          name: rule.name, cat: rule.cat, sev: rule.sev,
          line: found >= 0 ? lineOf(raw, found) : null,
          snippet: cleanSnippet(h.snippet), fix: rule.fix
        });
      });
    });

    // heading echo: the first paragraph repeats the heading
    if (!isCopy && mode !== "css") {
      const h1 = raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      const p = raw.match(/<h1[^>]*>[\s\S]*?<\/h1>\s*<p[^>]*>([\s\S]*?)<\/p>/i);
      if (h1 && p) {
        const a = contentWords(extractText(h1[1]));
        const b = contentWords(extractText(p[1]));
        if (a.length && b.length) {
          const shared = a.filter((w) => b.includes(w)).length;
          if (shared / new Set(a).size >= 0.5) {
            triggeredRules++;
            penalty += 6;
            findings.push({
              name: "Subtitle repeats the heading", cat: "Copy", sev: "blocker",
              line: lineOf(raw, raw.indexOf(p[1].slice(0, 24))),
              snippet: cleanSnippet(extractText(p[1])), fix: "Make the subhead carry a fact the headline could not."
            });
          }
        }
      }
    }

    const score = Math.max(4, Math.round(100 / (1 + penalty / 30)));
    findings.sort((a, b) => {
      const order = { blocker: 0, warning: 1, note: 2 };
      if (order[a.sev] !== order[b.sev]) return order[a.sev] - order[b.sev];
      return (a.line || 0) - (b.line || 0);
    });

    const rewrites = rewriteCopy(text);
    lastReport = { score, findings, rewrites };
    renderResult(score, findings, triggeredRules, rewrites.length ? text : text);
    renderRewrites(rewrites);
    animateResultScore(score);
  }

  /* ---------- security mode: the ten-point audit ---------- */
  function runSecurityAudit(raw) {
    const engine = window.unslopSecurity;
    if (!engine) {
      window.unslopToast("The security engine did not load");
      return;
    }
    const report = engine.run(raw);
    lastReport = { security: true, report };

    const verdict = report.passed ? "Nothing applicable fails" : report.summary.failed >= 5 ? "Do not ship this" : "Fix before the launch";
    resultVerdict.textContent = verdict;
    resultDesc.textContent = report.passed
      ? "Every check that applies to this input passes. A pasted file cannot prove project-wide controls; the CLI reads the whole tree."
      : report.summary.failed + (report.summary.failed === 1 ? " check fails" : " checks fail") + (report.summary.critical ? ", one critical" : "") + ". Open a row for the line and the fix.";
    resultTallies.innerHTML = `<span><b>${report.summary.failed}</b> fail</span><span><b>${report.summary.passed}</b> pass</span><span><b>${report.summary.notApplicable}</b> n/a</span><span><b>${report.summary.critical}</b> critical</span>`;
    resultFoot.textContent = `security · ${report.score}/100 · ${report.summary.points} checks`;

    const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    resultBody.innerHTML = `<div class="sec-rows">${report.points.map((point) => {
      const statusClass = point.status === "fail" ? "fail" : point.status === "pass" ? "pass" : "na";
      const statusText = point.status === "fail" ? "FAIL" : point.status === "pass" ? "PASS" : "N/A";
      const why = point.status === "n/a" ? point.reason : point.tell;
      const evidence = (point.evidence || []).map((entry) => `<li><b>L${entry.line}</b> ${esc(entry.snippet)}</li>`).join("");
      return `<div class="sec-row" data-open="${point.status === "fail" ? "true" : "false"}">
        <button class="sec-row__head" type="button" aria-expanded="${point.status === "fail" ? "true" : "false"}">
          <span class="sec-row__idx">${String(point.n).padStart(2, "0")}</span>
          <span class="sec-row__name">${esc(point.name)}</span>
          <span class="sec-row__sev sec-row__sev--${point.sev}">${esc(point.sev)}</span>
          <span class="sec-row__status sec-row__status--${statusClass}">${statusText}</span>
        </button>
        <div class="sec-row__body">
          <p class="sec-row__why">${esc(why || "")}</p>
          ${evidence ? `<ul class="sec-row__ev">${evidence}</ul>` : ""}
          ${point.status === "fail" ? `<p class="sec-row__exposure"><b>Exposure</b> ${esc(point.exposure)}</p><p class="sec-row__fix"><b>Fix</b> ${esc(point.fix)}</p>` : ""}
        </div>
      </div>`;
    }).join("")}</div>`;

    rewriteEmpty.hidden = false;
    rewriteEmpty.textContent = "The security pass reads the same input but does not rewrite copy. Switch back to HTML, CSS, JSX or Copy for the humanizer.";
    if (rewriteList) rewriteList.innerHTML = "";
    animateResultScore(report.score);
  }

  resultBody.addEventListener("click", (e) => {
    const head = e.target.closest(".sec-row__head");
    if (!head) return;
    const row = head.closest(".sec-row");
    const open = row.getAttribute("data-open") === "true";
    row.setAttribute("data-open", open ? "false" : "true");
    head.setAttribute("aria-expanded", open ? "false" : "true");
  });

  function renderResult(score, findings, triggered, text) {
    const counts = { blocker: 0, warning: 0, note: 0 };
    findings.forEach((f) => { counts[f.sev]++; });
    const totalRules = (mode === "copy" ? 0 : CODE_RULES.length) + COPY_RULES.length + 1;
    const passed = Math.max(0, totalRules - triggered);
    const verdict = score >= 88 ? "Clean craft" : score >= 70 ? "Light slop" : score >= 45 ? "Visible slop" : "Heavy slop";
    const desc = score >= 88
      ? "No blocking tells. Check the notes and ship."
      : score >= 70
        ? "A few tells are left. The chrome needs one pass."
        : score >= 45
          ? "The structure reads generated. Fix the blockers first."
          : "This is the template look. Start with spacing, then remove the wash and the labels.";

    resultVerdict.textContent = verdict;
    resultDesc.textContent = desc;
    resultTallies.innerHTML = `<span><b>${counts.blocker}</b> blockers</span><span><b>${counts.warning}</b> warnings</span><span><b>${counts.note}</b> notes</span><span><b>${passed}</b> checks passed</span>`;
    resultFoot.textContent = `${findings.length} findings · ${passed} checks passed · ${mode.toUpperCase()}`;

    if (!findings.length) {
      resultBody.innerHTML = `<div class="result-empty"><strong>Clean run</strong>No tell matched this input. The copy pass found nothing to rewrite either.</div>`;
      return;
    }

    resultBody.innerHTML = `<ul class="findings">${findings.map((f) => `
      <li class="finding">
        <span class="finding__line">${f.line ? "L" + f.line : "copy"}</span>
        <div>
          <div class="finding__title">${esc(f.name)} <span class="finding__sev finding__sev--${f.sev}">${f.sev}</span></div>
          <code class="finding__snippet">${esc(f.snippet)}</code>
          <p class="finding__fix"><b>Fix</b> ${esc(f.fix)}</p>
        </div>
      </li>`).join("")}</ul>`;
  }

  function animateResultScore(to) {
    if (!resultRing) return;
    resultRing.style.strokeDasharray = C.toFixed(2);
    resultRing.style.stroke = to >= 88 ? "#0B8D81" : to >= 70 ? "#B07A06" : "#D9482F";
    const apply = (v) => {
      resultScore.textContent = String(Math.round(v));
      resultRing.style.strokeDashoffset = (C * (1 - v / 100)).toFixed(2);
    };
    if (reduce) { apply(to); return; }
    const from = 100;
    const start = performance.now();
    const dur = 700;
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      apply(from + (to - from) * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    apply(from);
    requestAnimationFrame(tick);
  }

  /* ---------- humanizer ---------- */
  const WORD_FIXES = [
    [/\bsupercharge(s|d)?\b/gi, (m, s) => s === "s" ? "speeds up" : s === "d" ? "sped up" : "speed up", "sales language"],
    [/\bunlock(s|ed|ing)?\b/gi, (m, s) => s === "s" ? "opens" : s === "ed" ? "opened" : s === "ing" ? "opening" : "open", "sales language"],
    [/\belevate(s|d)?\b/gi, (m, s) => s === "s" ? "improves" : s === "d" ? "improved" : "improve", "sales language"],
    [/\bleverag(e|es|ed|ing)\b/gi, (m, s) => s === "es" ? "uses" : s === "ed" ? "used" : s === "ing" ? "using" : "use", "stock AI word"],
    [/\bseamless(ly)?\b/gi, (m, s) => s ? "simply" : "simple", "stock AI word"],
    [/\brobust\b/gi, () => "reliable", "stock AI word"],
    [/\brevolutioni[sz](e|es|ed|ing|ary)\b/gi, (m, s) => s === "ary" ? "practical" : s === "es" ? "changes" : s === "ed" ? "changed" : s === "ing" ? "changing" : "change", "inflated claim"],
    [/\bgame[- ]changing\b/gi, () => "different", "inflated claim"],
    [/\bcutting[- ]edge\b/gi, () => "current", "inflated claim"],
    [/\bdelve(s|d)? into\b/gi, (m, s) => s === "s" ? "looks at" : s === "d" ? "looked at" : "look at", "stock AI word"],
    [/\btapestry\b/gi, () => "mix", "stock AI word"],
    [/\bmagic(al)?\b/gi, () => "useful", "sales language"],
    [/\bdelves? into\b/gi, () => "looks at", "stock AI word"]
  ];

  function rewriteSentence(sentence) {
    let s = sentence.trim();
    const tells = new Set();

    const before = s;

    s = s.replace(/^(?:Great question|Certainly|Of course|Absolutely)[!.,]\s*/i, () => { tells.add("chat residue"); return ""; });
    s = s.replace(/^In today'?s [^,]+,\s*/i, () => { tells.add("staged opener"); return ""; });
    s = s.replace(/^In a world where [^,]+,\s*/i, () => { tells.add("staged opener"); return ""; });
    s = s.replace(/^(?:It'?s worth noting(?: that)?|Needless to say,?|At the end of the day,?)\s+/i, () => { tells.add("filler transition"); return ""; });

    const contrast = s.match(/^(.+?)\s+(isn'?t|aren'?t|is not|are not)\s+(?:just|only)\s+[^,]+,\s*(?:it'?s|it is|they'?re|they are|but it'?s|but)\s+(.+)$/i);
    if (contrast) {
      const subject = contrast[1].trim();
      const verb = /aren'?t|are not/i.test(contrast[2]) ? "are" : "is";
      s = subject + " " + verb + " " + contrast[3].trim();
      tells.add("not-X-but-Y contrast");
    }

    WORD_FIXES.forEach(([re, fn, tell]) => {
      s = s.replace(re, (...args) => {
        tells.add(tell);
        return fn(...args);
      });
    });

    if (/!/.test(s)) {
      tells.add("exclamation");
      s = s.replace(/\s*!+/g, ".");
    }

    if (/\s—\s/.test(s)) {
      tells.add("em-dash pileup");
      s = s.replace(/\s—\s/g, ", ");
    }

    s = s.replace(/\s{2,}/g, " ").replace(/\s+([.,;:])/g, "$1").trim();
    if (s && !/[.!?]$/.test(s)) s += ".";
    s = s.charAt(0).toUpperCase() + s.slice(1);
    s = s.replace(/^([a-z])/, (m) => m.toUpperCase());

    if (s === before || !tells.size) return null;
    return { before, after: s, tells: Array.from(tells) };
  }

  function rewriteCopy(text) {
    const sentences = text.match(/[^.!?\n]+[.!?]*/g) || [];
    const out = [];
    sentences.forEach((sentence) => {
      if (!sentence.trim()) return;
      if (sentence.trim().split(/\s+/).length < 3) return;
      const r = rewriteSentence(sentence);
      if (r) out.push(r);
    });
    return out.slice(0, 12);
  }

  function renderRewrites(rewrites) {
    if (!rewriteList || !rewriteEmpty) return;
    if (!rewrites.length) {
      rewriteEmpty.hidden = false;
      rewriteEmpty.textContent = "No rewriteable sentence in this run. The copy pass found no hype word, staged opener, dash pileup or exclamation.";
      rewriteList.innerHTML = "";
      return;
    }
    rewriteEmpty.hidden = true;
    rewriteList.innerHTML = rewrites.map((r) => `
      <li class="rewrite">
        <div class="rewrite__tells">${r.tells.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <div class="rewrite__texts">
          <p class="rewrite__before">${esc(r.before)}</p>
          <p class="rewrite__after"><b>${esc(r.after)}</b></p>
        </div>
      </li>`).join("");
  }

  /* ---------- report copy ---------- */
  $("#copyReport").addEventListener("click", async () => {
    if (lastReport.security) {
      const ok = await window.unslopCopy(window.unslopSecurity.formatReport(lastReport.report));
      window.unslopToast(ok ? "Security report copied" : "Clipboard blocked by the browser");
      return;
    }
    if (!lastReport.score && lastReport.score !== 0) {
      window.unslopToast("Run an audit first");
      return;
    }
    const lines = [];
    lines.push(`UnslopMe report — score ${lastReport.score}/100`);
    lines.push("");
    if (lastReport.findings.length) {
      lastReport.findings.forEach((f) => {
        lines.push(`${f.line ? "L" + f.line : "copy"}  ${f.sev.toUpperCase()}  ${f.name}`);
        lines.push(`     ${f.snippet}`);
        lines.push(`     fix: ${f.fix}`);
      });
    } else {
      lines.push("No findings. Clean run.");
    }
    if (lastReport.rewrites.length) {
      lines.push("");
      lines.push("Rewrites:");
      lastReport.rewrites.forEach((r) => {
        lines.push(`  before: ${r.before}`);
        lines.push(`  after:  ${r.after}`);
      });
    }
    const ok = await window.unslopCopy(lines.join("\n"));
    window.unslopToast(ok ? "Report copied" : "Clipboard blocked by the browser");
  });

  /* ---------- palette switcher ---------- */
  const paletteList = $("#paletteList");
  const preview = $("#palettePreview");
  const readout = $("#paletteReadout");
  let paletteId = "obsidian";

  function hexRgb(hex) {
    let h = hex.replace("#", "");
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  }
  function luminance(hex) {
    const [r, g, b] = hexRgb(hex).map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function contrast(a, b) {
    const l1 = luminance(a), l2 = luminance(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function renderPalettes() {
    data.harmonies.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "palette-item";
      b.setAttribute("aria-pressed", p.id === paletteId ? "true" : "false");
      b.setAttribute("data-palette", p.id);
      b.innerHTML = `<span class="palette-item__dots" aria-hidden="true"><i style="background:${p.bg}"></i><i style="background:${p.accent}"></i><i style="background:${p.support}"></i></span>
        <span><span class="palette-item__name">${esc(p.name)}</span><span class="palette-item__harmony">${esc(p.harmony)}</span></span>`;
      b.addEventListener("click", () => selectPalette(p.id));
      paletteList.appendChild(b);
    });
    selectPalette(paletteId);
  }

  function selectPalette(id) {
    const p = data.harmonies.find((x) => x.id === id) || data.harmonies[0];
    paletteId = p.id;
    $$(".palette-item", paletteList).forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-palette") === p.id ? "true" : "false"));
    preview.style.setProperty("--p-bg", p.bg);
    preview.style.setProperty("--p-surface", p.surface);
    preview.style.setProperty("--p-line", "rgba(255,255,255,0.14)");
    preview.style.setProperty("--p-text", p.text);
    preview.style.setProperty("--p-muted", p.muted);
    preview.style.setProperty("--p-accent", p.accent);
    preview.style.setProperty("--p-on", p.on);
    preview.style.setProperty("--p-support", p.support);
    $("#paletteHarmony").textContent = p.harmony;
    $("#paletteHeadline").textContent = p.headline;
    $("#paletteSub").textContent = p.sub;
    const pairs = [
      ["Body text", contrast(p.text, p.bg)],
      ["Muted text", contrast(p.muted, p.bg)],
      ["Action label", contrast(p.on, p.accent)],
      ["Support mark", contrast(p.support, p.bg)]
    ];
    readout.innerHTML = pairs.map(([label, ratio]) => {
      const bad = ratio < 4.5;
      return `<div class="${bad ? "bad" : ""}">${label} <b>${ratio.toFixed(1)}:1</b>${bad ? " · under 4.5" : ""}</div>`;
    }).join("");
  }
  renderPalettes();

  /* ---------- blueprint generator ---------- */
  const canvas = $("#bpCanvas");
  let bpIndex = 0;
  function renderBlueprint(index, announce) {
    const b = data.blueprints[index];
    bpIndex = index;
    canvas.innerHTML = `<svg viewBox="0 0 300 168" role="img" aria-label="${b.name} wireframe">${b.svg}</svg>`;
    $("#bpName").textContent = b.name;
    $("#bpSummary").textContent = b.summary;
    $("#bpStructure").textContent = b.structure;
    $("#bpGrid").textContent = b.grid;
    $("#bpBest").textContent = b.best;
    if (announce) window.unslopToast("Blueprint: " + b.name);
  }
  renderBlueprint(0, false);

  $("#bpNew").addEventListener("click", () => {
    let next = bpIndex;
    while (next === bpIndex) next = Math.floor(Math.random() * data.blueprints.length);
    renderBlueprint(next, true);
  });

  $("#bpCopy").addEventListener("click", async () => {
    const b = data.blueprints[bpIndex];
    const brief = `${b.name}\n\n${b.summary}\n\nStructure: ${b.structure}\nGrid: ${b.grid}\nBest for: ${b.best}\n\nRules: no left-text / right-image split, one bright element, one accent.`;
    const ok = await window.unslopCopy(brief);
    window.unslopToast(ok ? "Blueprint brief copied" : "Clipboard blocked by the browser");
  });

  /* ---------- boot ---------- */
  updateCounts();
  const first = $(".preset", presetRow);
  if (first) first.click();
})();
