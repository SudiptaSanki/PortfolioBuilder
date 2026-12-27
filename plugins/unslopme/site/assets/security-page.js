/* UnslopMe — security page: presets, the ten-point bench, the ledger. */
(function () {
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const engine = window.unslopSecurity;
  const RULES = (window.UNSLOP && window.UNSLOP.security) || [];
  if (!engine) return;

  const C = 2 * Math.PI * 34;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const input = $("#secInput");
  const body = $("#secBody");
  const runBtn = $("#secRun");
  const scoreEl = $("#secScore");
  const ring = $("#secRing");
  const verdictEl = $("#secVerdict");
  const descEl = $("#secDesc");
  const tallies = $("#secTallies");
  const footEl = $("#secFoot");
  const fileEl = $("#secFile");
  const linesEl = $("#secLines");
  const charsEl = $("#secChars");
  let lastReport = null;

  /* ---------- presets ---------- */
  const PRESETS = [
    {
      label: "Leaky signup",
      file: "signup.html",
      code: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>
  <form action="/signup">
    <input type="email" name="email" placeholder="you@example.com">
    <input type="tel" name="phone" placeholder="Phone number">
    <button>Text me a code</button>
  </form>

  <div class="chat-widget">
    <textarea placeholder="Ask us anything"></textarea>
  </div>

  <script>
    const supabase = createClient('https://abcd1234.supabase.co', 'eyJhbGciOiJIUzI1NiIs');
    const gemini = "AIzaSyD-1234567890abcdefghijklmnopqrstuv";
    fetch('/api/chat', { method: 'POST' });

    // identity check
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    const scan = await startFaceScan(stream);
  </script>
</body>
</html>`
    },
    {
      label: "Half fixed",
      file: "signup.html",
      code: `<!doctype html>
<html lang="en">
<head>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>
  <form action="/signup">
    <input type="email" name="email" placeholder="you@example.com">
    <input type="tel" name="phone" placeholder="Phone number">
    <button>Send me a code</button>
  </form>
  <div class="chat-shell">
    <textarea placeholder="Ask us anything"></textarea>
  </div>
  <script>
    // the key moved to the server; the policy link is in the footer now
    fetch('/api/chat', { method: 'POST' });
  </script>
  <footer><a href="/privacy">Privacy policy</a></footer>
</body>
</html>`
    },
    {
      label: "Compliant build",
      file: "signup.html",
      code: `<!doctype html>
<html lang="en">
<head>
  <style>
    @font-face { font-family: Inter; src: url("/fonts/inter.woff2") format("woff2"); font-display: swap; }
  </style>
</head>
<body>
  <form action="/signup">
    <input type="email" name="email" placeholder="you@example.com">
    <input type="tel" name="phone" placeholder="Phone number">
    <label>
      <input type="checkbox" name="sms_consent">
      I agree to receive recurring automated text messages from this service. Consent is not a
      condition of purchase. Message and data rates may apply. Reply STOP to opt out.
    </label>
    <button>Send me a code</button>
  </form>

  <div class="chat-shell">
    <textarea placeholder="Ask us anything"></textarea>
    <p class="chat-note">Automated assistant. Answers may be inaccurate; the policies in our help centre apply.</p>
  </div>

  <script>
    // the model key lives on the server; the route is rate limited
    fetch('/api/chat', { method: 'POST' });
  </script>

  <footer>
    <a href="/privacy">Privacy policy</a>
    <a href="/terms">Terms</a>
  </footer>
</body>
</html>`
    },
    {
      label: "vercel.json",
      file: "vercel.json",
      code: `{
  "builds": [{ "src": "api/*.js", "use": "@vercel/node" }],
  "rewrites": [{ "source": "/api/(.*)", "destination": "/api/$1" }]
}`
    },
    {
      label: "Migration (RLS on)",
      file: "001_notes.sql",
      code: `alter table notes enable row level security;

create policy "own rows" on notes
  for select using (auth.uid() = user_id);`
    }
  ];

  const presetRow = $("#secPresets");
  if (presetRow) {
    PRESETS.forEach((preset) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "preset";
      button.textContent = preset.label;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        $$(".preset", presetRow).forEach((other) => other.setAttribute("aria-pressed", other === button ? "true" : "false"));
        input.value = preset.code;
        if (fileEl) fileEl.textContent = preset.file;
        updateCounts();
        runAudit();
      });
      presetRow.appendChild(button);
    });
  }

  function updateCounts() {
    const value = input ? input.value : "";
    const lines = value ? value.split("\n").length : 0;
    if (linesEl) linesEl.textContent = lines + (lines === 1 ? " line" : " lines");
    if (charsEl) charsEl.textContent = String(value.length);
  }

  function esc(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const STATUS_TEXT = { fail: "FAIL", pass: "PASS", "n/a": "N/A" };

  function renderRow(point) {
    const statusClass = point.status === "fail" ? "fail" : point.status === "pass" ? "pass" : "na";
    const evidence = point.evidence || [];
    const evidenceList = evidence.length
      ? `<ul class="sec-row__ev">${evidence
          .map((entry) => `<li><b>L${entry.line}</b> ${esc(entry.snippet)}</li>`)
          .join("")}</ul>`
      : "";
    const why = point.status === "n/a" ? point.reason : point.tell;
    return `<div class="sec-row" data-open="false">
      <button class="sec-row__head" type="button" aria-expanded="false">
        <span class="sec-row__idx">${String(point.n).padStart(2, "0")}</span>
        <span class="sec-row__name">${esc(point.name)}</span>
        <span class="sec-row__sev sec-row__sev--${point.sev}">${esc(point.sev)}</span>
        <span class="sec-row__status sec-row__status--${statusClass}">${STATUS_TEXT[point.status] || "N/A"}</span>
      </button>
      <div class="sec-row__body">
        <p class="sec-row__why">${esc(why || "")}</p>
        ${evidenceList}
        ${point.status === "fail" ? `<p class="sec-row__exposure"><b>Exposure</b> ${esc(point.exposure)}</p><p class="sec-row__fix"><b>Fix</b> ${esc(point.fix)}</p>` : ""}
      </div>
    </div>`;
  }

  function animateScore(to) {
    if (!ring || !scoreEl) return;
    ring.style.strokeDasharray = C.toFixed(2);
    ring.style.stroke = to >= 93 ? "#0e7c72" : to >= 75 ? "#b07a06" : "#d9482f";
    const apply = (value) => {
      scoreEl.textContent = String(Math.round(value));
      ring.style.strokeDashoffset = (C * (1 - value / 100)).toFixed(2);
    };
    if (reduce) {
      apply(to);
      return;
    }
    const start = performance.now();
    const from = 100;
    const duration = 650;
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      apply(from + (to - from) * eased);
      if (progress < 1) requestAnimationFrame(tick);
    }
    apply(from);
    requestAnimationFrame(tick);
  }

  function runAudit() {
    if (!input) return;
    const raw = input.value;
    if (!raw.trim()) {
      window.unslopToast("Paste a file or load a preset first");
      input.focus();
      return;
    }
    updateCounts();
    const report = engine.run(raw);
    lastReport = report;

    const verdict = report.passed ? "Nothing applicable fails" : report.summary.failed >= 5 ? "Do not ship this" : "Fix before the launch";
    if (verdictEl) verdictEl.textContent = verdict;
    if (descEl) {
      descEl.textContent = report.passed
        ? "Every check that applies to this file passes. The CLI reads the rest of the project."
        : report.summary.failed + (report.summary.failed === 1 ? " check fails" : " checks fail") + (report.summary.critical ? ", one of them critical" : "") + ". Open a row for the line and the fix.";
    }
    if (tallies) {
      tallies.innerHTML = `<span><b>${report.summary.failed}</b> fail</span><span><b>${report.summary.passed}</b> pass</span><span><b>${report.summary.notApplicable}</b> n/a</span><span><b>${report.summary.critical}</b> critical</span>`;
    }
    if (footEl) footEl.textContent = `${report.score}/100 · grade ${report.grade} · ${report.summary.points} checks`;
    if (body) body.innerHTML = report.points.map(renderRow).join("");
    animateScore(report.score);
  }

  if (runBtn) runBtn.addEventListener("click", runAudit);
  if (input) {
    input.addEventListener("input", updateCounts);
    input.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        runAudit();
      }
    });
  }
  const clearBtn = $("#secClear");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      updateCounts();
      input.focus();
    });
  }

  /* ---------- open a row ---------- */
  if (body) {
    body.addEventListener("click", (event) => {
      const head = event.target.closest(".sec-row__head");
      if (!head) return;
      const row = head.closest(".sec-row");
      const open = row.getAttribute("data-open") === "true";
      row.setAttribute("data-open", open ? "false" : "true");
      head.setAttribute("aria-expanded", open ? "false" : "true");
    });
  }

  /* ---------- copy ---------- */
  const copyBtn = $("#secCopy");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!lastReport) {
        window.unslopToast("Run the ten first");
        return;
      }
      const ok = await window.unslopCopy(engine.formatReport(lastReport));
      window.unslopToast(ok ? "Report copied" : "Clipboard blocked by the browser");
    });
  }

  /* ---------- the ledger ---------- */
  const list = $("#secList");
  if (list) {
    list.innerHTML = RULES.map(
      (rule) => `<div class="ind" data-open="false">
        <button class="ind__head" type="button" aria-expanded="false">
          <span class="ind__num">${String(rule.n).padStart(2, "0")}</span>
          <span class="ind__name">${esc(rule.name)}</span>
          <span class="ind__cat">${esc(rule.area)}</span>
          <span class="ind__mark" aria-hidden="true">+</span>
        </button>
        <div class="ind__body">
          <div><span>The failure</span>${esc(rule.tell)}</div>
          <div><span>The fix</span><b>${esc(rule.fix)}</b></div>
          <div><span>Exposure</span>${esc(rule.exposure)}</div>
          <div><span>Where it applies</span>${esc(rule.surface)}</div>
        </div>
      </div>`
    ).join("");
    list.addEventListener("click", (event) => {
      const head = event.target.closest(".ind__head");
      if (!head) return;
      const row = head.closest(".ind");
      const open = row.getAttribute("data-open") === "true";
      row.setAttribute("data-open", open ? "false" : "true");
      head.setAttribute("aria-expanded", open ? "false" : "true");
    });
  }

  /* ---------- boot ---------- */
  updateCounts();
  const first = presetRow ? $(".preset", presetRow) : null;
  if (first) first.click();
})();
