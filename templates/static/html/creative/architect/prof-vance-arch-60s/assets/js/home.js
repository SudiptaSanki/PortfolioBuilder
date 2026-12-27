/* index.html — 4-plane depth stage, Voronoi crack-seam compare, seminar ledger */

(() => {
  'use strict';
  const doc = document;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ====================================================== 4-plane stage motion */
  const stage = doc.querySelector('[data-stage]');
  const planes = Array.from(doc.querySelectorAll('[data-depth]'));
  const cut = doc.querySelector('[data-tilt]');

  if (stage && planes.length) {
    let tx = 0, ty = 0, raf = null;

    const apply = () => {
      raf = null;
      const sy = window.scrollY || 0;
      planes.forEach((p) => {
        const d = parseFloat(p.dataset.depth || '0');
        if (p === cut) {
          p.style.transform = `translate3d(${tx.toFixed(2)}px, ${(ty + sy * d).toFixed(2)}px, 0) rotate(${(tx * 0.055).toFixed(2)}deg)`;
        } else {
          p.style.transform = `translate3d(0, ${(sy * d).toFixed(2)}px, 0)`;
        }
      });
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(apply); };

    if (!reduceMotion.matches) {
      window.addEventListener('scroll', () => {
        if (window.scrollY < stage.offsetHeight + 400) schedule();
      }, { passive: true });

      stage.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const r = stage.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * -26;
        ty = ((e.clientY - r.top) / r.height - 0.5) * -16;
        schedule();
      });
      stage.addEventListener('pointerleave', () => { tx = 0; ty = 0; schedule(); });
    }
    apply();
  }

  /* =============================================== Voronoi crack-seam compare */
  const svg = doc.getElementById('seamSvg');
  const range = doc.querySelector('[data-seam-range]');
  const read = doc.querySelector('[data-seam-read]');

  if (svg && range) {
    const W = 1200, H = 560;

    // deterministic PRNG so the drawing is identical on every visit
    const mulberry32 = (a) => () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const rnd = mulberry32(6804);

    // 8 × 4 seed grid, jittered
    const seeds = [];
    const COLS = 8, ROWS = 4;
    const cw = W / COLS, ch = H / ROWS;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        seeds.push({
          x: (c + 0.5) * cw + (rnd() - 0.5) * cw * 0.62,
          y: (r + 0.5) * ch + (rnd() - 0.5) * ch * 0.62
        });
      }
    }

    const clipHalf = (poly, nx, ny, c) => {
      const out = [];
      const n = poly.length;
      for (let i = 0; i < n; i++) {
        const a = poly[i], b = poly[(i + 1) % n];
        const da = nx * a[0] + ny * a[1] - c;
        const db = nx * b[0] + ny * b[1] - c;
        const ina = da <= 1e-9, inb = db <= 1e-9;
        if (ina) out.push(a);
        if (ina !== inb) {
          const t = da / (da - db);
          out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
        }
      }
      return out;
    };

    const cells = seeds.map((p, i) => {
      let poly = [[0, 0], [W, 0], [W, H], [0, H]];
      for (let j = 0; j < seeds.length; j++) {
        if (j === i) continue;
        const q = seeds[j];
        const nx = q.x - p.x, ny = q.y - p.y;
        const c = (q.x * q.x + q.y * q.y - p.x * p.x - p.y * p.y) / 2;
        poly = clipHalf(poly, nx, ny, c);
        if (poly.length === 0) break;
      }
      // area centroid
      let a2 = 0, cx = 0, cy = 0;
      for (let k = 0; k < poly.length; k++) {
        const [x0, y0] = poly[k], [x1, y1] = poly[(k + 1) % poly.length];
        const f = x0 * y1 - x1 * y0;
        a2 += f; cx += (x0 + x1) * f; cy += (y0 + y1) * f;
      }
      if (Math.abs(a2) > 1e-9) { cx /= (3 * a2); cy /= (3 * a2); } else { cx = p.x; cy = p.y; }
      return { poly, cx, cy };
    });

    // shared edges → pairs (seam candidates)
    const edgeMap = new Map();
    cells.forEach((cell, i) => {
      const n = cell.poly.length;
      for (let k = 0; k < n; k++) {
        const a = cell.poly[k], b = cell.poly[(k + 1) % n];
        const mx = ((a[0] + b[0]) / 2).toFixed(1);
        const my = ((a[1] + b[1]) / 2).toFixed(1);
        const key = `${mx}|${my}`;
        if (!edgeMap.has(key)) edgeMap.set(key, { a, b, cells: [i] });
        else edgeMap.get(key).cells.push(i);
      }
    });

    /* ------------------------------------------------------------ artwork */
    const planArt = `
      <rect width="${W}" height="${H}" fill="#F8FAFC"/>
      <g stroke="#0F1115" stroke-opacity=".10" stroke-width="1">
        ${[140, 260, 380, 500, 620, 740, 860, 980, 1100].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`).join('')}
        ${[90, 200, 310, 420, 520].map((y) => `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`).join('')}
      </g>
      <g font-family="IBM Plex Mono, monospace" font-size="10" fill="#0F1115" opacity=".55">
        ${['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((l, i) => `<circle cx="${140 + i * 120}" cy="26" r="11" fill="none" stroke="#0F1115" stroke-opacity=".45"/><text x="${140 + i * 120}" y="30" text-anchor="middle" stroke="none" fill="#0F1115">${l}</text>`).join('')}
        ${['1', '2', '3', '4'].map((l, i) => `<circle cx="28" cy="${90 + i * 110 + 20}" r="11" fill="none" stroke="#0F1115" stroke-opacity=".45"/><text x="28" y="${94 + i * 110 + 20}" text-anchor="middle" stroke="none" fill="#0F1115">${l}</text>`).join('')}
      </g>
      <!-- building envelope + poché -->
      <rect x="100" y="70" width="660" height="420" fill="#E9EEF5"/>
      <g fill="#0F1115">
        <rect x="100" y="70" width="660" height="13"/>
        <rect x="100" y="477" width="660" height="13"/>
        <rect x="100" y="70" width="13" height="420"/>
        <rect x="747" y="70" width="13" height="420"/>
        <rect x="300" y="83" width="9" height="176"/>
        <rect x="113" y="260" width="196" height="9"/>
        <rect x="300" y="360" width="9" height="117"/>
        <rect x="309" y="360" width="250" height="9"/>
        <rect x="560" y="83" width="9" height="146"/>
        <rect x="569" y="226" width="178" height="9"/>
        <rect x="648" y="235" width="9" height="120"/>
        <rect x="560" y="430" width="187" height="9"/>
      </g>
      <!-- court -->
      <rect x="330" y="104" width="200" height="132" fill="#F8FAFC" stroke="#1D4ED8" stroke-width="2"/>
      <g fill="#DC2626">
        ${[345, 402, 460, 517].map((x) => `<circle cx="${x}" cy="113" r="4"/><circle cx="${x}" cy="227" r="4"/>`).join('')}
        ${[150, 190].map((y) => `<circle cx="336" cy="${y}" r="4"/><circle cx="524" cy="${y}" r="4"/>`).join('')}
      </g>
      <rect x="395" y="150" width="70" height="40" fill="none" stroke="#0F1115" stroke-width="1.5" stroke-dasharray="4 4"/>
      <g font-family="IBM Plex Mono, monospace" fill="#0F1115">
        <text x="430" y="136" font-size="11" text-anchor="middle" letter-spacing="2">COURT</text>
        <text x="430" y="212" font-size="8" text-anchor="middle" letter-spacing="1.5" opacity=".7">IMPLUVIUM</text>
        <text x="150" y="150" font-size="11" letter-spacing="2">SURVEY HALL</text>
        <text x="150" y="166" font-size="8" letter-spacing="1.2" opacity=".6">14.0 × 9.5 m</text>
        <text x="590" y="130" font-size="11" letter-spacing="2">LIBRARY</text>
        <text x="590" y="146" font-size="8" letter-spacing="1.2" opacity=".6">8.2 × 6.0 m</text>
        <text x="150" y="330" font-size="11" letter-spacing="2">ARCHIVE</text>
        <text x="150" y="346" font-size="8" letter-spacing="1.2" opacity=".6">7.5 × 6.8 m</text>
        <text x="330" y="410" font-size="11" letter-spacing="2">CLOISTER</text>
        <text x="330" y="426" font-size="8" letter-spacing="1.2" opacity=".6">12.0 × 4.4 m</text>
        <text x="672" y="352" font-size="10" letter-spacing="1.8" text-anchor="middle">STEPS</text>
        <text x="668" y="470" font-size="8" letter-spacing="1.4" text-anchor="middle" opacity=".7">ENTRANCE · W</text>
      </g>
      <!-- stair run -->
      <g stroke="#0F1115" stroke-width="1.4">
        ${[446, 452, 458, 464, 470].map((y) => `<line x1="656" y1="${y}" x2="742" y2="${y}"/>`).join('')}
        <line x1="699" y1="440" x2="699" y2="474"/><path d="M699 440l-4 7h8z" fill="#0F1115"/>
      </g>
      <!-- door swings -->
      <g fill="none" stroke="#1D4ED8" stroke-width="1.6">
        <path d="M226 268a34 34 0 0 1 34 34"/><line x1="226" y1="268" x2="226" y2="302"/>
        <path d="M648 300a30 30 0 0 1 30-30"/><line x1="648" y1="300" x2="618" y2="300"/>
        <path d="M412 360a30 30 0 0 0 30 30"/><line x1="412" y1="360" x2="412" y2="390"/>
      </g>
      <!-- dimensions -->
      <g stroke="#DC2626" stroke-width="1.2">
        <line x1="100" y1="48" x2="760" y2="48"/>
        <line x1="100" y1="42" x2="100" y2="54"/><line x1="760" y1="42" x2="760" y2="54"/>
        <line x1="64" y1="70" x2="64" y2="490"/>
        <line x1="58" y1="70" x2="70" y2="70"/><line x1="58" y1="490" x2="70" y2="490"/>
      </g>
      <g font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#DC2626" letter-spacing="1.4">
        <text x="430" y="42" text-anchor="middle">44.00 m</text>
        <text x="54" y="280" text-anchor="middle" transform="rotate(-90 54 280)">26.40 m</text>
      </g>
      <!-- north + scale bar -->
      <g transform="translate(840 96)" stroke="#0F1115" fill="none" stroke-width="1.4">
        <circle r="18" opacity=".5"/><path d="M0 -13L5 6H-5Z" fill="#0F1115" stroke="none"/>
        <text x="0" y="-24" font-family="IBM Plex Mono, monospace" font-size="9" fill="#0F1115" text-anchor="middle" stroke="none" letter-spacing="1.5">N</text>
      </g>
      <g transform="translate(100 524)" font-family="IBM Plex Mono, monospace" font-size="8.5" fill="#0F1115">
        <line x1="0" y1="0" x2="132" y2="0" stroke="#0F1115" stroke-width="1.4"/>
        ${[0, 33, 66, 99, 132].map((x) => `<line x1="${x}" y1="-4" x2="${x}" y2="4" stroke="#0F1115" stroke-width="1.2"/>`).join('')}
        <text x="0" y="-8">0</text><text x="66" y="-8" text-anchor="middle">10</text><text x="132" y="-8" text-anchor="end">20 m</text>
      </g>
    `;

    const elevArt = `
      <rect width="${W}" height="${H}" fill="#0F1115"/>
      <g stroke="#F8FAFC" stroke-opacity=".07" stroke-width="1">
        ${[60, 130, 200, 270, 340, 410, 480].map((y) => `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`).join('')}
        ${Array.from({ length: 15 }, (_, i) => `<line x1="${i * 85}" y1="0" x2="${i * 85}" y2="${H}"/>`).join('')}
      </g>
      <!-- sun + beam -->
      <g transform="translate(150 100)" stroke="#DC2626" fill="none" stroke-width="1.6">
        <circle r="24"/><circle r="34" stroke-dasharray="3 6" opacity=".7"/>
        ${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="${Math.cos(a) * 40}" y1="${Math.sin(a) * 40}" x2="${Math.cos(a) * 52}" y2="${Math.sin(a) * 52}"/>`; }).join('')}
      </g>
      <polygon points="150,124 640,150 980,500 420,500" fill="#F8FAFC" opacity=".045"/>
      <!-- ground -->
      <line x1="0" y1="504" x2="${W}" y2="504" stroke="#F8FAFC" stroke-width="2.5"/>
      <line x1="0" y1="520" x2="${W}" y2="520" stroke="#F8FAFC" stroke-opacity=".25" stroke-width="1"/>
      <!-- stylobate steps -->
      <g fill="#1B2028" stroke="#F8FAFC" stroke-width="1.4">
        <rect x="168" y="478" width="864" height="9"/>
        <rect x="192" y="487" width="816" height="9"/>
        <rect x="216" y="496" width="768" height="8"/>
      </g>
      <!-- cast column shadows (to the right) -->
      <g fill="#DC2626" opacity=".33">
        ${[230, 354, 478, 600, 722, 846, 970].map((cx) => `<polygon points="${cx + 12},478 ${cx + 96},500 ${cx + 132},500 ${cx + 40},478"/>`).join('')}
      </g>
      <!-- columns -->
      ${[230, 354, 478, 600, 722, 846, 970].map((cx) => `
        <g>
          <rect x="${cx - 13}" y="466" width="26" height="12" fill="#1B2028" stroke="#F8FAFC" stroke-width="1.4"/>
          <rect x="${cx - 12}" y="236" width="24" height="230" fill="#15181E" stroke="#F8FAFC" stroke-width="1.5"/>
          <line x1="${cx - 4}" y1="242" x2="${cx - 4}" y2="462" stroke="#F8FAFC" stroke-opacity=".3" stroke-width="1"/>
          <line x1="${cx + 4}" y1="242" x2="${cx + 4}" y2="462" stroke="#F8FAFC" stroke-opacity=".3" stroke-width="1"/>
          <polygon points="${cx - 11},236 ${cx + 11},236 ${cx + 17},222 ${cx - 17},222" fill="#1B2028" stroke="#F8FAFC" stroke-width="1.4"/>
          <rect x="${cx - 19}" y="214" width="38" height="8" fill="#1B2028" stroke="#F8FAFC" stroke-width="1.4"/>
        </g>`).join('')}
      <!-- entablature -->
      <rect x="196" y="150" width="808" height="64" fill="#15181E" stroke="#F8FAFC" stroke-width="1.8"/>
      <line x1="196" y1="170" x2="1004" y2="170" stroke="#F8FAFC" stroke-width="1.2"/>
      <line x1="196" y1="196" x2="1004" y2="196" stroke="#F8FAFC" stroke-width="1.2"/>
      <g fill="#DC2626">
        ${Array.from({ length: 21 }, (_, i) => `<rect x="${214 + i * 38}" y="175" width="14" height="16"/>`).join('')}
      </g>
      <g fill="#F8FAFC" opacity=".5">
        ${Array.from({ length: 20 }, (_, i) => `<rect x="${238 + i * 38}" y="196" width="4" height="5"/>`).join('')}
      </g>
      <!-- pediment -->
      <polygon points="164,150 1036,150 600,66" fill="#15181E" stroke="#F8FAFC" stroke-width="2"/>
      <polygon points="228,143 972,143 600,88" fill="none" stroke="#F8FAFC" stroke-opacity=".55" stroke-width="1.2"/>
      <circle cx="600" cy="122" r="15" fill="none" stroke="#DC2626" stroke-width="2"/>
      <circle cx="600" cy="122" r="6" fill="#DC2626"/>
      <!-- dimension lines -->
      <g stroke="#1D4ED8" stroke-width="1.4">
        <line x1="230" y1="534" x2="970" y2="534"/>
        <line x1="230" y1="528" x2="230" y2="540"/><line x1="970" y1="528" x2="970" y2="540"/>
        <line x1="1110" y1="66" x2="1110" y2="504"/>
        <line x1="1104" y1="66" x2="1116" y2="66"/><line x1="1104" y1="504" x2="1116" y2="504"/>
      </g>
      <g font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#60A5FA" letter-spacing="1.4">
        <text x="600" y="528" text-anchor="middle">7 BAYS · CENTRES AT 2.25 D</text>
        <text x="1124" y="286" text-anchor="middle" transform="rotate(90 1124 286)">PORTICO HEIGHT · H</text>
      </g>
      <text x="112" y="542" font-family="IBM Plex Mono, monospace" font-size="9" fill="#F8FAFC" opacity=".55" letter-spacing="1.6">THORNLEIGH COURT · SHEET 01b · HELIOTYPE 1968</text>
    `;

    svg.innerHTML = `
      <defs>
        <clipPath id="clipPlan"></clipPath>
        <clipPath id="clipElev"></clipPath>
      </defs>
      <g clip-path="url(#clipPlan)">${planArt}</g>
      <g clip-path="url(#clipElev)">${elevArt}</g>
      <g data-seam-lines></g>
    `;

    const clipPlanEl = svg.querySelector('#clipPlan');
    const clipElevEl = svg.querySelector('#clipElev');
    const seamLinesEl = svg.querySelector('[data-seam-lines]');
    const pts = (poly) => poly.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

    function setSeam(pct) {
      const v = Math.max(0, Math.min(100, Number(pct)));
      const xCut = (v / 100) * W;
      const planPolys = [];
      const elevPolys = [];
      const sides = cells.map((c) => (c.cx < xCut ? 'plan' : 'elev'));
      cells.forEach((c, i) => {
        const s = `<polygon points="${pts(c.poly)}"/>`;
        if (sides[i] === 'plan') planPolys.push(s); else elevPolys.push(s);
      });
      clipPlanEl.innerHTML = planPolys.join('');
      clipElevEl.innerHTML = elevPolys.join('');

      let seam = '';
      edgeMap.forEach((edge) => {
        if (edge.cells.length === 2) {
          const [a, b] = edge.cells;
          if (sides[a] !== sides[b]) {
            seam += `<line x1="${edge.a[0].toFixed(1)}" y1="${edge.a[1].toFixed(1)}" x2="${edge.b[0].toFixed(1)}" y2="${edge.b[1].toFixed(1)}"/>`;
          }
        }
      });
      seamLinesEl.innerHTML =
        `<g stroke="#F8FAFC" stroke-width="9" stroke-linecap="round" opacity=".95">${seam}</g>` +
        `<g stroke="#DC2626" stroke-width="4.5" stroke-linecap="round">${seam}</g>` +
        `<g fill="#F8FAFC" stroke="#DC2626" stroke-width="2">` +
        Array.from(edgeMap.values()).filter((e) => e.cells.length >= 1).flatMap((e) => {
          if (e.cells.length === 2 && sides[e.cells[0]] !== sides[e.cells[1]]) {
            return [`<circle cx="${e.a[0].toFixed(1)}" cy="${e.a[1].toFixed(1)}" r="3.4"/>`];
          }
          return [];
        }).join('') + '</g>';

      const nPlan = sides.filter((s) => s === 'plan').length;
      const nElev = sides.length - nPlan;
      if (read) read.innerHTML = `Seam ${Math.round(v)}% · <b>${nPlan}</b> plan / <b>${nElev}</b> elevation cells`;
      range.style.setProperty('--pos', `${v}%`);
      range.setAttribute('aria-valuetext', `Seam at ${Math.round(v)} percent, ${nPlan} plan cells and ${nElev} elevation cells`);
      svg.setAttribute('data-seam', String(Math.round(v)));
    }

    range.addEventListener('input', () => setSeam(range.value));
    setSeam(range.value);
    window.VanceHome = Object.assign(window.VanceHome || {}, { setSeam, cells: cells.length });
  }

  /* ============================================================ seminar ledger */
  doc.querySelectorAll('[data-ledger]').forEach((ledger) => {
    ledger.querySelectorAll('[data-ledger-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panel = doc.getElementById(btn.getAttribute('aria-controls'));
        if (!panel) return;
        const open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
        panel.hidden = open;
      });
    });
  });
})();
