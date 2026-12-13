/* Vanguard Maritime Freight: sortable manifest with hull profiles.
   Filter chips and search narrow the list; header buttons and the mobile
   select sort it; a row opens a blueprint and the ship's particulars.
   Hover previews only where the pointer can hover, and never steals a pin. */

(function () {
  const list = document.querySelector("[data-manifest]");
  if (!list) return;
  const VMF = window.VMF;
  const countEl = document.querySelector("[data-count]");
  const emptyEl = document.querySelector("[data-empty]");
  const searchEl = document.querySelector("[data-search]");
  const chips = Array.from(document.querySelectorAll("[data-filter]"));
  const heads = Array.from(document.querySelectorAll("[data-sort]"));
  const mobileSort = document.querySelector("[data-mobile-sort]");
  const dirBtn = document.querySelector("[data-sort-dir]");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

  const state = { filter: "all", q: "", key: "name", dir: 1, open: new Set() };

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const openRank = (v) => {
    const [day, mon] = v.openDate.split(" ");
    const m = MONTHS.indexOf(mon);
    return (m <= 5 ? m + 12 : m) * 31 + Number(day);
  };

  const capacityOf = (v) => v.dwt;

  const SORTS = {
    name: (a, b) => a.name.localeCompare(b.name),
    cls: (a, b) => VMF.CLASSES[a.cls].name.localeCompare(VMF.CLASSES[b.cls].name) || a.name.localeCompare(b.name),
    capacity: (a, b) => capacityOf(a) - capacityOf(b),
    loa: (a, b) => a.loa - b.loa,
    draft: (a, b) => a.draft - b.draft,
    built: (a, b) => a.built - b.built,
    open: (a, b) => openRank(a) - openRank(b),
    rate: (a, b) => a.rate - b.rate,
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* --- hull profiles ---------------------------------------------------- */

  function panamax() {
    return `
      <path d="M64 110 L64 156 Q64 192 100 192 L560 192 Q600 192 616 170 Q626 154 624 132 L610 116 Z" fill="#E4EAF2"/>
      <path d="M64 110 L610 116" fill="none"/>
      <g fill="#F8FAFC" stroke-width="1.1">
        <rect x="118" y="103" width="66" height="7"/><rect x="192" y="103" width="66" height="7"/>
        <rect x="266" y="103" width="66" height="7"/><rect x="340" y="103" width="66" height="7"/>
        <rect x="414" y="103" width="42" height="7"/>
      </g>
      <g fill="none" stroke-width="1.2">
        <path d="M150 103V52M150 52l50 25M200 77v22"/>
        <path d="M240 103V52M240 52l50 25M290 77v22"/>
        <path d="M330 103V52M330 52l50 25M380 77v22"/>
        <path d="M420 103V52M420 52l44 23M464 75v24"/>
      </g>
      <g fill="#F8FAFC" stroke-width="1.3">
        <rect x="458" y="84" width="88" height="8"/>
        <rect x="466" y="66" width="72" height="44"/>
        <rect x="548" y="52" width="17" height="58"/>
      </g>
      <g stroke-width="0.8" stroke="#5B6878">
        <path d="M474 76h56M474 84h56M474 92h56M474 100h44"/>
      </g>
`;
  }

  function feeder() {
    return `
      <path d="M110 122 L110 160 Q110 190 140 190 L520 190 Q560 190 572 168 Q578 154 576 140 L562 124 Z" fill="#E4EAF2"/>
      <path d="M110 122 L562 124" fill="none"/>
      <g fill="#F8FAFC" stroke-width="1.1">
        <rect x="156" y="115" width="58" height="7"/><rect x="222" y="115" width="58" height="7"/>
        <rect x="288" y="115" width="58" height="7"/><rect x="354" y="115" width="58" height="7"/>
      </g>
      <g fill="none" stroke-width="1.2">
        <path d="M200 115V60M200 60l44 22M244 82v25"/>
        <path d="M300 115V60M300 60l44 22M344 82v25"/>
      </g>
      <g fill="#F8FAFC" stroke-width="1.3">
        <rect x="422" y="94" width="82" height="8"/>
        <rect x="430" y="80" width="66" height="42"/>
        <rect x="504" y="66" width="14" height="56"/>
      </g>
      <g stroke-width="0.8" stroke="#5B6878">
        <path d="M438 90h50M438 98h50M438 106h38"/>
      </g>
      <path d="M520 190 L520 124" stroke-width="1" stroke="#5B6878" stroke-dasharray="3 3"/>`;
  }

  function roro() {
    return `
      <path d="M76 86 L76 168 Q76 190 104 190 L548 190 Q590 190 604 168 Q614 150 610 128 L596 96 L560 86 Z" fill="#E4EAF2"/>
      <path d="M76 86 L560 86" fill="none"/>
      <g fill="none" stroke-width="1">
        <path d="M92 110h506M92 136h506M92 160h448" stroke="#5B6878"/>
      </g>
      <g fill="#F8FAFC" stroke-width="1.3">
        <path d="M76 150 L34 194 L48 200 L86 160"/>
        <rect x="462" y="62" width="90" height="8"/>
        <rect x="470" y="42" width="74" height="44"/>
        <rect x="556" y="26" width="16" height="60"/>
      </g>
      <g stroke-width="0.8" stroke="#5B6878">
        <path d="M478 52h58M478 60h58M478 68h44"/>
      </g>
      <path d="M236 86v14M266 86v14M296 86v14M326 86v14" stroke-width="1" stroke="#5B6878"/>`;
  }

  function lng() {
    return `
      <path d="M74 116 L74 160 Q74 192 106 192 L586 190 Q618 188 628 166 Q634 150 626 132 L606 116 Z" fill="#E4EAF2"/>
      <path d="M74 116 L606 116" fill="none"/>
      <g fill="#F8FAFC" stroke-width="1.3">
        <path d="M178 116a22 22 0 0 1 44 0z"/>
        <path d="M278 116a22 22 0 0 1 44 0z"/>
        <path d="M378 116a22 22 0 0 1 44 0z"/>
        <path d="M468 116a20 20 0 0 1 40 0z"/>
      </g>
      <g stroke-width="1" stroke="#5B6878" fill="none">
        <path d="M200 116v-8M300 116v-8M400 116v-8M488 116v-8"/>
        <path d="M336 116v16M348 116v16M360 116v16"/>
      </g>
      <g fill="#F8FAFC" stroke-width="1.3">
        <rect x="524" y="92" width="80" height="8"/>
        <rect x="532" y="74" width="64" height="42"/>
        <rect x="598" y="56" width="14" height="60"/>
      </g>
      <g stroke-width="0.8" stroke="#5B6878">
        <path d="M540 84h48M540 92h48M540 100h36"/>
      </g>`;
  }

  const PROFILE = { panamax, feeder, roro, lng };
  const PROFILE_LABEL = {
    panamax: "Panamax bulk carrier",
    feeder: "Geared container feeder",
    roro: "Vehicle carrier with stern ramp",
    lng: "Membrane LNG carrier",
  };

  function blueprint(v) {
    const cls = VMF.CLASSES[v.cls];
    const loaLine = v.cls === "feeder" ? [110, 576] : v.cls === "roro" ? [76, 610] : v.cls === "lng" ? [74, 628] : [64, 624];
    const mid = (loaLine[0] + loaLine[1]) / 2;
    return `
      <svg viewBox="0 0 660 250" role="img" aria-label="Side profile of ${esc(v.name)}, a ${esc(PROFILE_LABEL[v.cls].toLowerCase())}">
        <line x1="${loaLine[0]}" y1="246" x2="${loaLine[0]}" y2="214" stroke="#FF4F1F" stroke-width="1"/>
        <line x1="${loaLine[1]}" y1="246" x2="${loaLine[1]}" y2="214" stroke="#FF4F1F" stroke-width="1"/>
        <line x1="${loaLine[0]}" y1="238" x2="${loaLine[1]}" y2="238" stroke="#FF4F1F" stroke-width="1"/>
        <text x="${mid}" y="230" text-anchor="middle" font-family="'IBM Plex Mono', monospace" font-size="9" fill="#D63B0D">LOA ${v.loa.toFixed(1)} m</text>
        <g stroke="#1B2432" fill="none" stroke-width="1.5" stroke-linejoin="round">
          ${PROFILE[v.cls]()}
        </g>
        <line x1="${loaLine[0] - 10}" y1="168" x2="${loaLine[1] + 10}" y2="168" stroke="#1D4ED8" stroke-width="1" stroke-dasharray="5 4"/>
        <text x="${loaLine[0] - 4}" y="163" text-anchor="end" font-family="'IBM Plex Mono', monospace" font-size="8.5" fill="#1D4ED8">WL</text>
        <text x="${loaLine[0]}" y="208" font-family="'IBM Plex Mono', monospace" font-size="8" fill="#5B6878">AFT</text>
        <text x="${loaLine[1]}" y="208" text-anchor="end" font-family="'IBM Plex Mono', monospace" font-size="8" fill="#5B6878">FWD</text>
      </svg>`;
  }

  /* --- rows ------------------------------------------------------------- */

  function rowHTML(v) {
    const cls = VMF.CLASSES[v.cls];
    const cap = VMF.capacity(v);
    const [capVal, capUnit] = cap.split(" ");
    return `
    <div class="manifest-item" data-id="${v.id}" data-cls="${v.cls}">
      <button class="manifest-row" type="button" aria-expanded="false" aria-controls="panel-${v.id}">
        <span class="v-name">
          <svg class="chev" viewBox="0 0 14 14" stroke-width="1.6" aria-hidden="true"><path d="M5 2l5 5-5 5"/></svg>
          <span class="v-text"><b>${esc(v.name)}</b><span class="v-sub">IMO ${v.imo}</span></span>
        </span>
        <span class="m-cell m-class" data-class="${v.cls}"><i aria-hidden="true"></i>${cls.name}</span>
        <span class="m-cell num m-cap"><strong>${capVal}</strong>${capUnit}</span>
        <span class="m-cell num m-loa">${v.loa.toFixed(1)} m</span>
        <span class="m-cell num m-draft">${v.draft.toFixed(2)} m</span>
        <span class="m-cell num m-built">${v.built}</span>
        <span class="m-open m-open-date">${esc(v.openPort)}<span>${esc(v.openDate)}</span></span>
        <span class="m-cell num m-rate"><strong>$${v.rate.toLocaleString("en-US")}</strong>per day</span>
      </button>
      <div class="row-panel" id="panel-${v.id}">
        <div class="row-panel-inner">
          <div class="panel-body">
            <figure class="blueprint">
              ${blueprint(v)}
              <figcaption><span>${esc(PROFILE_LABEL[v.cls])}</span><span>${v.beam.toFixed(2)} m beam · ${v.draft.toFixed(2)} m draft</span></figcaption>
            </figure>
            <div class="particulars">
              <dl>
                <div><dt>IMO</dt><dd>${v.imo}</dd></div>
                <div><dt>Flag</dt><dd>${esc(v.flag)}</dd></div>
                <div><dt>Built</dt><dd>${v.built}</dd></div>
                <div><dt>Gross tonnage</dt><dd>${v.gt.toLocaleString("en-US")}</dd></div>
                <div><dt>Capacity</dt><dd>${cap}</dd></div>
                <div><dt>Service speed</dt><dd>${v.speed.toFixed(1)} kn</dd></div>
                <div><dt>Consumption</dt><dd>${v.consumption.toFixed(1)} t/day</dd></div>
                <div><dt>Builder</dt><dd>${esc(v.yard)}</dd></div>
                <div><dt>Open at</dt><dd>${esc(v.openPort)}</dd></div>
                <div><dt>Open date</dt><dd>${esc(v.openDate)}</dd></div>
                <div><dt>Day rate</dt><dd>$${v.rate.toLocaleString("en-US")}</dd></div>
                <div><dt>Class</dt><dd>${cls.name}</dd></div>
                <div class="note">${esc(v.note)}</div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }

  function visible() {
    const q = state.q.trim().toLowerCase();
    return VMF.VESSELS.filter((v) => {
      if (state.filter !== "all" && v.cls !== state.filter) return false;
      if (!q) return true;
      const hay = [v.name, v.imo, VMF.CLASSES[v.cls].name, v.openPort, v.flag].join(" ").toLowerCase();
      return hay.includes(q);
    }).sort((a, b) => SORTS[state.key](a, b) * state.dir);
  }

  function render() {
    const rows = visible();
    list.innerHTML = rows.map(rowHTML).join("");
    if (countEl) countEl.textContent = `${rows.length} of ${VMF.VESSELS.length} vessels`;
    if (emptyEl) emptyEl.hidden = rows.length > 0;

    rows.forEach((v) => {
      if (!state.open.has(v.id)) return;
      const item = list.querySelector(`[data-id="${v.id}"]`);
      if (!item) return;
      item.classList.add("is-open");
      item.querySelector(".manifest-row").setAttribute("aria-expanded", "true");
    });

    heads.forEach((head) => {
      const col = head.closest("[role=columnheader]");
      const active = head.dataset.sort === state.key;
      if (col) col.setAttribute("aria-sort", active ? (state.dir === 1 ? "ascending" : "descending") : "none");
      head.dataset.dir = active ? (state.dir === 1 ? "asc" : "desc") : "";
      const cell = head.closest("[role=columnheader]");
      if (cell) cell.dataset.dir = active ? (state.dir === 1 ? "asc" : "desc") : "";
    });
    if (mobileSort) mobileSort.value = state.key;
    if (dirBtn) {
      dirBtn.setAttribute("aria-pressed", String(state.dir === -1));
      dirBtn.setAttribute("aria-label", state.dir === 1 ? "Sort ascending" : "Sort descending");
    }
  }

  function toggle(item, force) {
    const id = item.dataset.id;
    const row = item.querySelector(".manifest-row");
    const open = typeof force === "boolean" ? force : !item.classList.contains("is-open");
    item.classList.toggle("is-open", open);
    row.setAttribute("aria-expanded", String(open));
    if (open) state.open.add(id);
    else state.open.delete(id);
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      render();
    });
  });

  heads.forEach((head) => {
    head.addEventListener("click", () => {
      const key = head.dataset.sort;
      if (state.key === key) state.dir *= -1;
      else {
        state.key = key;
        state.dir = key === "name" || key === "cls" || key === "open" ? 1 : -1;
      }
      render();
    });
  });

  if (mobileSort) {
    mobileSort.addEventListener("change", () => {
      state.key = mobileSort.value;
      state.dir = state.key === "name" || state.key === "cls" || state.key === "open" ? 1 : -1;
      render();
    });
  }

  if (dirBtn) {
    dirBtn.addEventListener("click", () => {
      state.dir *= -1;
      render();
    });
  }

  if (searchEl) {
    searchEl.addEventListener("input", () => {
      state.q = searchEl.value;
      render();
    });
  }

  list.addEventListener("click", (event) => {
    const row = event.target.closest(".manifest-row");
    if (!row) return;
    const item = row.closest(".manifest-item");
    if (!item) return;
    /* A row that hover has already opened becomes pinned by the click
       instead of closing under the pointer. */
    if (item.dataset.preview === "true") {
      delete item.dataset.preview;
      state.open.add(item.dataset.id);
      item.classList.add("is-open");
      row.setAttribute("aria-expanded", "true");
      return;
    }
    toggle(item);
  });

  list.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const item = event.target.closest(".manifest-item");
    if (item && item.classList.contains("is-open")) {
      toggle(item, false);
      item.querySelector(".manifest-row").focus();
    }
  });

  if (canHover) {
    list.addEventListener("pointerover", (event) => {
      const item = event.target.closest(".manifest-item");
      if (!item || item.contains(event.relatedTarget)) return;
      if (item.classList.contains("is-open")) return;
      item.dataset.preview = "true";
      item.classList.add("is-open");
      item.querySelector(".manifest-row").setAttribute("aria-expanded", "true");
    });
    list.addEventListener("pointerout", (event) => {
      const item = event.target.closest(".manifest-item");
      if (!item || item.contains(event.relatedTarget)) return;
      if (item.dataset.preview !== "true") return;
      delete item.dataset.preview;
      if (!state.open.has(item.dataset.id)) {
        item.classList.remove("is-open");
        item.querySelector(".manifest-row").setAttribute("aria-expanded", "false");
      }
    });
  }

  const wanted = new URLSearchParams(window.location.search).get("class");
  if (wanted && VMF.CLASSES[wanted]) {
    state.filter = wanted;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === wanted)));
  }

  render();
})();
