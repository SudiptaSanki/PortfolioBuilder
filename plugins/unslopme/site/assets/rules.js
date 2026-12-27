/* UnslopMe rulebook — collections, search, category chips, checklist progress. */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const data = window.UNSLOP;
  const view = $("#rulesView");
  const chipsEl = $("#rulesChips");
  const countEl = $("#rulesCount");
  const search = $("#rulesSearch");
  const tabs = $$('[role="tab"][data-col]');
  if (!view || !data) return;

  const STORE = "unslop-checks-v1";
  let checked = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || "[]");
    if (Array.isArray(saved)) checked = new Set(saved);
  } catch (err) { /* storage blocked, keep in memory */ }

  const state = { col: "indicators", q: "", cat: "All" };

  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const CAT_ORDER = ["Type", "Color", "Chrome", "Layout", "Copy", "Visuals"];
  const GROUP_ORDER = ["Staging", "Rhythm", "Inflation", "Word habits", "Formatting", "Leftovers"];
  const SEC_ORDER = ["Privacy", "Consent", "Secrets", "Data", "Spend"];
  const STACK_LABELS = { motion: "Motion", ui: "UI", fonts: "Fonts", mockups: "Mockups", visuals: "Visuals", reference: "Reference" };
  const KIND_LABELS = {
    engine: "engine", library: "library", tool: "tool", skill: "agent skill", components: "components",
    sections: "sections", templates: "templates", kit: "starter kit", "design-system": "design system",
    builder: "builder", fonts: "typefaces", mockup: "mockup tool", video: "video", backgrounds: "backgrounds",
    icons: "icons", illustration: "illustration", imagery: "imagery", animation: "animation", inspiration: "gallery"
  };
  const kindLabel = (kind) => KIND_LABELS[kind] || kind;
  const groups = {
    indicators: () => CAT_ORDER.filter((c) => data.indicators.some((i) => i.cat === c)),
    copy: () => GROUP_ORDER.filter((g) => data.copyRules.some((r) => r.group === g)),
    security: () => SEC_ORDER.filter((c) => data.security.some((r) => r.cat === c)),
    checks: () => data.checklist.map((g) => g.group),
    gates: () => [],
    stack: () => data.stackCategories.map((c) => c.id)
  };

  const totalOf = {
    indicators: data.indicators.length,
    blueprints: data.blueprints.length,
    harmonies: data.harmonies.length,
    copy: data.copyRules.length,
    security: data.security.length,
    checks: data.checklist.reduce((n, g) => n + g.items.length, 0),
    gates: data.gates.length,
    stack: data.stack.length
  };

  /* ---------- filtering ---------- */
  function rows() {
    const q = state.q.trim().toLowerCase();
    if (state.col === "indicators") {
      return data.indicators.filter((i) => {
        const inCat = state.cat === "All" || i.cat === state.cat;
        const hay = [i.name, i.cat, i.tell, i.fix].join(" ").toLowerCase();
        return inCat && (!q || hay.includes(q));
      });
    }
    if (state.col === "copy") {
      return data.copyRules.filter((r) => {
        const inCat = state.cat === "All" || r.group === state.cat;
        const hay = [r.name, r.group, r.before, r.after, r.note].join(" ").toLowerCase();
        return inCat && (!q || hay.includes(q));
      });
    }
    if (state.col === "security") {
      return data.security.filter((r) => {
        const inCat = state.cat === "All" || r.cat === state.cat;
        const hay = [r.name, r.area, r.cat, r.sev, r.tell, r.fix, r.exposure, r.surface].join(" ").toLowerCase();
        return inCat && (!q || hay.includes(q));
      });
    }
    if (state.col === "stack") {
      return data.stack.filter((entry) => {
        const inCat = state.cat === "All" || entry.cat === state.cat;
        const hay = [entry.name, entry.cat, entry.kind, entry.summary, entry.use, entry.license, entry.install, (entry.tags || []).join(" ")].join(" ").toLowerCase();
        return inCat && (!q || hay.includes(q));
      });
    }
    if (state.col === "gates") {
      return data.gates.filter((g) => !q || [g.name, g.summary, g.threshold, g.fails, g.fix, g.inspiredBy, g.static.join(" "), g.runtime.join(" ")].join(" ").toLowerCase().includes(q));
    }
    if (state.col === "blueprints") {
      return data.blueprints.filter((b) => !q || [b.name, b.summary, b.structure, b.best].join(" ").toLowerCase().includes(q));
    }
    if (state.col === "harmonies") {
      return data.harmonies.filter((h) => !q || [h.name, h.harmony, h.note, h.best].join(" ").toLowerCase().includes(q));
    }
    return data.checklist
      .filter((g) => state.cat === "All" || g.group === state.cat)
      .map((g) => ({
        ...g,
        items: g.items.filter((it) => !q || (g.group + " " + it).toLowerCase().includes(q))
      }))
      .filter((g) => g.items.length);
  }

  function emptyState() {
    return `<div class="empty-state" style="color:var(--light-muted)"><strong>Nothing matches</strong>Clear the search or pick another category.</div>`;
  }

  /* ---------- render ---------- */
  function renderIndicators(items) {
    if (!items.length) return emptyState();
    return `<div class="ind-list">${items.map((i) => `
      <div class="ind" data-open="false">
        <button class="ind__head" type="button" aria-expanded="false">
          <span class="ind__num">${String(i.n).padStart(2, "0")}</span>
          <span class="ind__name">${esc(i.name)}</span>
          <span class="ind__cat">${esc(i.cat)}</span>
          <span class="ind__mark" aria-hidden="true">+</span>
        </button>
        <div class="ind__body">
          <div><span>The tell</span>${esc(i.tell)}</div>
          <div><span>The fix</span><b>${esc(i.fix)}</b></div>
        </div>
      </div>`).join("")}</div>`;
  }

  function renderSecurity(items) {
    if (!items.length) return emptyState();
    return `<div class="ind-list">${items.map((r) => `
      <div class="ind" data-open="false">
        <button class="ind__head" type="button" aria-expanded="false">
          <span class="ind__num">${String(r.n).padStart(2, "0")}</span>
          <span class="ind__name">${esc(r.name)}</span>
          <span class="ind__cat">${esc(r.area)}</span>
          <span class="ind__mark" aria-hidden="true">+</span>
        </button>
        <div class="ind__body">
          <div><span>The failure</span>${esc(r.tell)}</div>
          <div><span>The fix</span><b>${esc(r.fix)}</b></div>
          <div><span>Exposure</span>${esc(r.exposure)}</div>
          <div><span>Where it applies</span>${esc(r.surface)}</div>
        </div>
      </div>`).join("")}</div>`;
  }

  function renderBlueprints(items) {
    if (!items.length) return emptyState();
    return `<div class="bp-grid">${items.map((b, idx) => `
      <article class="bp-card">
        <div class="bp-card__canvas" aria-hidden="true"><svg viewBox="0 0 300 168" role="img" aria-label="${esc(b.name)} wireframe">${b.svg}</svg></div>
        <h3>${esc(b.name)}</h3>
        <p>${esc(b.summary)}</p>
        <div class="bp-card__meta"><span>grid <b>${esc(b.grid)}</b></span></div>
        <div class="bp-card__meta"><span>best <b>${esc(b.best)}</b></span></div>
        <button class="link-arrow" type="button" data-brief="${data.blueprints.indexOf(b)}">Copy brief
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </article>`).join("")}</div>`;
  }

  function renderHarmonies(items) {
    if (!items.length) return emptyState();
    return `<div class="harm-grid">${items.map((h) => `
      <article class="harm">
        <div class="harm__bar" aria-hidden="true"><i style="background:${h.bg}"></i><i style="background:${h.surface}"></i><i style="background:${h.accent}"></i></div>
        <div>
          <h3>${esc(h.name)}</h3>
          <p>${esc(h.note)}</p>
        </div>
        <div class="harm__roles">
          <div><i style="background:${h.bg}"></i> base <code>${esc(h.bg)}</code><span>60%</span></div>
          <div><i style="background:${h.surface}"></i> band <code>${esc(h.surface)}</code><span>30%</span></div>
          <div><i style="background:${h.accent}"></i> action <code>${esc(h.accent)}</code><span>10%</span></div>
          <div><i style="background:${h.support}"></i> support <code>${esc(h.support)}</code><span>accent only</span></div>
        </div>
      </article>`).join("")}</div>`;
  }

  function renderCopyRules(items) {
    if (!items.length) return emptyState();
    return `<div class="copy-rules">${items.map((r) => `
      <article class="cr">
        <div><div class="cr__name">${esc(r.name)}</div><span class="cr__sec">${esc(r.group)}</span></div>
        <p class="cr__before">${esc(r.before)}</p>
        <div><p class="cr__after">${esc(r.after)}</p><p class="cr__note">${esc(r.note)}</p></div>
      </article>`).join("")}</div>`;
  }

  function renderStack(items) {
    if (!items.length) return emptyState();
    return `<div class="stack-grid">${items.map((entry) => {
      return `
      <article class="stack-card">
        <div class="stack-card__top">
          <h3>${esc(entry.name)}</h3>
          <span class="stack-card__kind">${esc(kindLabel(entry.kind))}</span>
        </div>
        <span class="stack-card__cat">${esc(STACK_LABELS[entry.cat] || entry.cat)}</span>
        <p class="stack-card__summary">${esc(entry.summary)}</p>
        <p class="stack-card__use"><b>Use when:</b> ${esc(entry.use)}</p>
        <div class="stack-card__code">
          <code>${esc(entry.install || entry.url)}</code>
          <button class="copy-btn" type="button" data-copy-stack="${esc(entry.id)}" aria-label="Copy ${esc(entry.name)} details">Copy</button>
        </div>
        <div class="stack-card__foot">
          <a href="${esc(entry.url)}" target="_blank" rel="noopener">${esc(entry.url.replace(/^https?:\/\//, ""))}</a>
          <span>${esc(entry.license)}</span>
        </div>
        ${entry.caveat ? `<p class="stack-card__caveat">${esc(entry.caveat)}</p>` : ""}
      </article>`;
    }).join("")}</div>`;
  }

  function renderGates(items) {
    if (!items.length) return emptyState();
    return `<div class="ind-list">${items.map((g, i) => `
      <div class="ind" data-open="false">
        <button class="ind__head" type="button" aria-expanded="false">
          <span class="ind__num">${String(i + 1).padStart(2, "0")}</span>
          <span class="ind__name">${esc(g.name)}</span>
          <span class="ind__cat">${esc(g.inspiredBy.split(" ")[0])}</span>
          <span class="ind__mark" aria-hidden="true">+</span>
        </button>
        <div class="ind__body">
          <div><span>The gate</span>${esc(g.summary)}</div>
          <div><span>Passes when</span>${esc(g.threshold)}</div>
          <div><span>Fails when</span>${esc(g.fails)}</div>
          <div><span>How it measures</span>${esc(g.measure)}</div>
          <div><span>Static rules</span><code>${g.static.map(esc).join(" · ")}</code></div>
          <div><span>Runtime checks</span><code>${g.runtime.map(esc).join(" · ")}</code></div>
          <div><span>Inspired by</span>${esc(g.inspiredBy)}</div>
          <div><span>The fix</span><b>${esc(g.fix)}</b></div>
        </div>
      </div>`).join("")}</div>`;
  }

  function renderChecks(groupsList) {
    if (!groupsList.length) return emptyState();
    const total = totalOf.checks;
    const done = checked.size;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return `<div class="check-progress">
        <span class="mono">${done} of ${total}</span>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <button class="btn btn--ghost btn--small" type="button" id="copyChecklist">Copy checklist</button>
      </div>
      <div class="check-groups">${groupsList.map((g) => {
        const gi = data.checklist.indexOf(data.checklist.find((x) => x.group === g.group));
        return `<section class="check-group">
          <h3>${esc(g.group)} <span>${g.items.length} items</span></h3>
          ${g.items.map((item) => {
            const ii = data.checklist[gi].items.indexOf(item);
            const id = `${gi}-${ii}`;
            return `<label class="check"><input type="checkbox" data-check="${id}"${checked.has(id) ? " checked" : ""}><span>${esc(item)}</span></label>`;
          }).join("")}
        </section>`;
      }).join("")}</div>`;
  }

  function render() {
    const items = rows();
    const total = totalOf[state.col];
    const count = state.col === "checks" ? items.reduce((n, g) => n + g.items.length, 0) : items.length;
    countEl.textContent = `${count} of ${total}${state.q ? " · filtered" : ""}`;
    if (state.col === "indicators") view.innerHTML = renderIndicators(items);
    else if (state.col === "blueprints") view.innerHTML = renderBlueprints(items);
    else if (state.col === "harmonies") view.innerHTML = renderHarmonies(items);
    else if (state.col === "copy") view.innerHTML = renderCopyRules(items);
    else if (state.col === "security") view.innerHTML = renderSecurity(items);
    else if (state.col === "gates") view.innerHTML = renderGates(items);
    else if (state.col === "stack") view.innerHTML = renderStack(items);
    else view.innerHTML = renderChecks(items);
  }

  function renderChips() {
    const cats = groups[state.col] ? groups[state.col]() : [];
    if (!cats.length) { chipsEl.innerHTML = ""; return; }
    const label = (c) => (state.col === "stack" ? STACK_LABELS[c] || c : c);
    chipsEl.innerHTML = ["All", ...cats].map((c) =>
      `<button class="chip" type="button" data-rules-cat="${esc(c)}" aria-pressed="${state.cat === c}">${esc(label(c))}</button>`
    ).join("");
  }

  /* ---------- tabs ---------- */
  function selectCol(col, focus) {
    state.col = col;
    state.cat = "All";
    state.q = "";
    search.value = "";
    tabs.forEach((t) => {
      const on = t.getAttribute("data-col") === col;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    const tab = tabs.find((t) => t.getAttribute("data-col") === col);
    if (tab) view.setAttribute("aria-labelledby", tab.id);
    renderChips();
    render();
    if (focus && tab) tab.focus();
    try { history.replaceState(null, "", "#" + col); } catch (err) { /* file protocol */ }
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectCol(tab.getAttribute("data-col"), false));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectCol(next.getAttribute("data-col"), true); }
    });
  });

  chipsEl.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-rules-cat]");
    if (!chip) return;
    state.cat = chip.getAttribute("data-rules-cat");
    $$("[data-rules-cat]", chipsEl).forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
    render();
  });

  search.addEventListener("input", () => { state.q = search.value; render(); });

  /* ---------- interactions ---------- */
  view.addEventListener("click", async (e) => {
    const head = e.target.closest(".ind__head");
    if (head) {
      const row = head.closest(".ind");
      const open = row.getAttribute("data-open") === "true";
      row.setAttribute("data-open", open ? "false" : "true");
      head.setAttribute("aria-expanded", open ? "false" : "true");
      return;
    }
    const brief = e.target.closest("[data-brief]");
    if (brief) {
      const b = data.blueprints[Number(brief.getAttribute("data-brief"))];
      if (!b) return;
      const text = `${b.name}\n\n${b.summary}\n\nStructure: ${b.structure}\nGrid: ${b.grid}\nBest for: ${b.best}\n\nRules: no left-text / right-image split, one bright element, one accent.`;
      const ok = await window.unslopCopy(text);
      window.unslopToast(ok ? "Blueprint brief copied" : "Clipboard blocked by the browser");
      return;
    }
    const copyStack = e.target.closest("[data-copy-stack]");
    if (copyStack) {
      const entry = data.stack.find((item) => item.id === copyStack.getAttribute("data-copy-stack"));
      if (!entry) return;
      const text = [
        entry.name + " — " + entry.summary,
        "Use when: " + entry.use,
        entry.install ? "Install: " + entry.install : null,
        "Where: " + entry.url,
        entry.repo ? "Source: " + entry.repo : null,
        "Licence: " + entry.license,
        entry.caveat ? "Watch out: " + entry.caveat : null
      ].filter(Boolean).join("\n");
      const ok = await window.unslopCopy(text);
      window.unslopToast(ok ? entry.name + " copied" : "Clipboard blocked by the browser");
      return;
    }
    const copyChecks = e.target.closest("#copyChecklist");
    if (copyChecks) {
      const lines = ["UnslopMe verification checklist", ""];
      data.checklist.forEach((g, gi) => {
        lines.push(g.group);
        g.items.forEach((item, ii) => {
          lines.push(`  [${checked.has(`${gi}-${ii}`) ? "x" : " "}] ${item}`);
        });
        lines.push("");
      });
      const ok = await window.unslopCopy(lines.join("\n"));
      window.unslopToast(ok ? "Checklist copied" : "Clipboard blocked by the browser");
    }
  });

  view.addEventListener("change", (e) => {
    const box = e.target.closest("[data-check]");
    if (!box) return;
    const id = box.getAttribute("data-check");
    if (box.checked) checked.add(id); else checked.delete(id);
    try { localStorage.setItem(STORE, JSON.stringify(Array.from(checked))); } catch (err) { /* ignore */ }
    const total = totalOf.checks;
    const progress = view.querySelector(".check-progress");
    if (progress) {
      const bar = progress.querySelector(".bar i");
      const label = progress.querySelector(".mono");
      const done = checked.size;
      if (bar) bar.style.width = Math.round((done / total) * 100) + "%";
      if (label) label.textContent = `${done} of ${total}`;
    }
  });

  /* ---------- boot ---------- */
  function fromHash() {
    const initial = (location.hash || "").replace("#", "");
    return Object.prototype.hasOwnProperty.call(totalOf, initial) ? initial : "indicators";
  }
  selectCol(fromHash(), false);
  document.documentElement.classList.remove("js-loading");
  window.addEventListener("hashchange", () => {
    const col = fromHash();
    if (col !== state.col) selectCol(col, false);
  });
})();
