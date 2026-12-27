/* UnslopMe adapters — filterable directory with preview sheet. */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const data = window.UNSLOP;
  const grid = $("#adapterGrid");
  if (!grid || !data) return;

  const groupOf = { editor: "editor", skill: "skill", contract: "skill", protocol: "protocol", ci: "ci" };
  const state = { cat: "all", q: "" };
  let lastTrigger = null;

  function cardHTML(a) {
    return `<article class="adapter" data-id="${a.id}" data-cat="${groupOf[a.cat] || a.cat}">
      <div class="adapter__top">
        <div class="adapter__id">
          <span class="adapter__glyph" aria-hidden="true">${a.glyph}</span>
          <div>
            <h3>${a.name}</h3>
            <p class="adapter__kind">${a.kind}</p>
          </div>
        </div>
      </div>
      <div class="adapter__file">${a.file}</div>
      <p>${a.blurb}</p>
      <div class="adapter__foot">
        <button class="btn btn--ghost btn--small" type="button" data-open-adapter="${a.id}">Preview config</button>
        <span class="mono">${a.needs}</span>
      </div>
    </article>`;
  }

  function render() {
    const q = state.q.trim().toLowerCase();
    const rows = data.adapters.filter((a) => {
      const inCat = state.cat === "all" || (groupOf[a.cat] || a.cat) === state.cat;
      const hay = [a.name, a.file, a.kind, a.blurb, a.needs, a.lang].join(" ").toLowerCase();
      return inCat && (!q || hay.includes(q));
    });
    if (!rows.length) {
      grid.innerHTML = `<div class="empty-state"><strong>No adapter matches that</strong>Clear the search or pick another kind.</div>`;
    } else {
      grid.innerHTML = rows.map(cardHTML).join("");
    }
    $("#adapterCount").textContent = `${rows.length} of ${data.adapters.length} adapters`;
  }

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-adapter]");
    if (!btn) return;
    const adapter = data.adapters.find((a) => a.id === btn.getAttribute("data-open-adapter"));
    if (adapter) { lastTrigger = btn; openModal(adapter); }
  });

  $$(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.cat = chip.getAttribute("data-cat");
      $$(".chip").forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
      render();
    });
  });

  const search = $("#adapterSearch");
  search.addEventListener("input", () => { state.q = search.value; render(); });

  /* ---------- modal ---------- */
  const modal = $("#adapterModal");
  const modalCode = $("#modalCode code");
  const modalTitle = $("#modalTitle");
  const modalFile = $("#modalFile");
  const modalLang = $("#modalLang");
  const modalNote = $("#modalNote");
  const modalNeeds = $("#modalNeeds");
  const modalClose = $(".modal__close", modal);

  function openModal(adapter) {
    modalTitle.textContent = adapter.name;
    modalFile.textContent = adapter.file;
    modalLang.textContent = adapter.lang === "bash" ? "shell" : adapter.file.split("/").pop();
    modalCode.textContent = adapter.code;
    modalNote.textContent = adapter.blurb;
    modalNeeds.textContent = adapter.needs;
    modal.setAttribute("data-open", "true");
    document.body.classList.add("is-locked");
    setTimeout(() => modalClose.focus(), 30);
  }

  function closeModal() {
    modal.setAttribute("data-open", "false");
    document.body.classList.remove("is-locked");
    if (lastTrigger) lastTrigger.focus();
  }

  $$("[data-close-modal]", modal).forEach((el) => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => {
    if (modal.getAttribute("data-open") !== "true") return;
    if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
    if (e.key === "Tab") {
      const focusables = $$('button, [href], input, [tabindex]:not([tabindex="-1"])', modal).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  render();
  document.documentElement.classList.remove("js-loading");
})();
