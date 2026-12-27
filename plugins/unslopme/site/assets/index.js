/* UnslopMe index — install tabs and architecture inspector. */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const data = window.UNSLOP;

  /* ---------- install tabs ---------- */
  const root = $("#installTabs");
  if (root && data) {
    const tabs = data.installs.map((item, i) => {
      const adapter = item.adapter ? data.adapters.find((a) => a.id === item.adapter) : null;
      const file = adapter ? adapter.file : "terminal";
      const lang = item.lang || (adapter && adapter.lang) || "text";
      const code = item.code || (adapter ? adapter.code : "");
      const codeId = `install-code-${item.id}`;
      return {
        ...item,
        tab: `<button role="tab" id="tab-${item.id}" aria-controls="panel-${item.id}" data-tab="${item.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${item.label}</button>`,
        panel: `<div class="tabpanel" role="tabpanel" id="panel-${item.id}" data-panel="${item.id}" aria-labelledby="tab-${item.id}"${i === 0 ? "" : " hidden"}>
          <div class="install-grid">
            <div class="install-copy">
              <h3>${item.label}</h3>
              <p>${item.note}</p>
              <div class="path">Target <code>${file}</code></div>
              <div class="install-actions">
                <button class="btn btn--primary btn--small" data-copy="#${codeId}">Copy config</button>
                <a class="link-arrow" href="adapters.html">All adapters
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </a>
              </div>
            </div>
            <div class="codeblock">
              <div class="codeblock__bar"><span>${lang === "bash" ? "shell" : file.split("/").pop()}</span><button class="copy-btn" data-copy="#${codeId}">Copy</button></div>
              <pre id="${codeId}"><code>${code.replace(/</g, "&lt;")}</code></pre>
            </div>
          </div>
        </div>`
      };
    });
    root.innerHTML = `<div class="tablist" role="tablist" aria-label="Install targets">${tabs.map((t) => t.tab).join("")}</div>${tabs.map((t) => t.panel).join("")}`;
    // re-run tab wiring for freshly injected tabs
    const group = root;
    const tabEls = $$('[role="tab"]', group);
    const panelEls = $$('[role="tabpanel"]', group);
    function activate(tab, focus) {
      tabEls.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      panelEls.forEach((p) => { p.hidden = p.getAttribute("data-panel") !== tab.getAttribute("data-tab"); });
      if (focus) tab.focus();
    }
    tabEls.forEach((tab, i) => {
      tab.addEventListener("click", () => activate(tab, false));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabEls[(i + 1) % tabEls.length];
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabEls[(i - 1 + tabEls.length) % tabEls.length];
        if (e.key === "Home") next = tabEls[0];
        if (e.key === "End") next = tabEls[tabEls.length - 1];
        if (next) { e.preventDefault(); activate(next, true); }
      });
    });
    activate(tabEls[0], false);
  }

  /* ---------- architecture inspector ---------- */
  const nodes = $$("[data-node]");
  const panel = $("#inspector");
  if (nodes.length && panel) {
    const title = $("#inspectorTitle");
    const tag = $("#inspectorTag");
    const body = $("#inspectorBody");
    const code = $("#inspectorCode");
    function select(node) {
      nodes.forEach((n) => n.setAttribute("aria-pressed", n === node ? "true" : "false"));
      title.textContent = node.getAttribute("data-title");
      tag.textContent = node.getAttribute("data-tag");
      body.textContent = node.getAttribute("data-body");
      code.innerHTML = node.getAttribute("data-code");
    }
    nodes.forEach((node) => node.addEventListener("click", () => select(node)));
    select(nodes[0]);
  }
})();
