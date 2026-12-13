/* Oakhaven Observatory — sixteen transparent instrument cutouts.
   Each drawing is line work on no ground: no plate, no card, no fill behind
   the instrument. Four families, four variations each, all generated here so
   the records stay consistent and every path is hand-set geometry. */

(() => {
  const TAU = Math.PI * 2;
  const D = Math.PI / 180;
  const p = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;

  function ringTicks(cx, cy, r1, r2, count, from = 0, to = 360, every = 5) {
    let out = '';
    for (let i = 0; i < count; i++) {
      const a = (from + ((to - from) * i) / (count - 1)) * D;
      const long = i % every === 0;
      const rr = long ? r2 + 4 : r2;
      out += `<path class="ln-2" d="M${p(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1)}L${p(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr)}"/>`;
    }
    return out;
  }

  /* ------------------------------------------------------------- astrolabe */
  function astrolabe(v) {
    const cx = 120, cy = 126;
    const ticks = [60, 72, 48, 60][v];
    let s = '';
    s += `<circle class="ln" cx="${cx}" cy="${cy}" r="98"/>`;
    s += `<circle class="ln-2" cx="${cx}" cy="${cy}" r="89"/>`;
    s += ringTicks(cx, cy, 89, 98, ticks, 0, 360, 6);
    s += `<circle class="ln-2" cx="${cx}" cy="${cy}" r="62" opacity=".55"/>`;
    s += `<circle class="ln-2" cx="${cx}" cy="${cy}" r="34" opacity=".35"/>`;

    if (v === 0) {
      /* rete with star pointers */
      s += `<path class="ln" d="M${p(cx, cy - 88)}c18 16 40 20 52 34M${p(cx, cy - 88)}c-18 16-40 20-52 34"/>`;
      s += `<path class="ln-2" d="M${p(cx - 52, cy - 54)}c26 8 32 30 24 52M${p(cx + 52, cy - 54)}c-26 8-32 30-24 52"/>`;
      const stars = [[-66, -30], [62, -18], [-40, 54], [44, 62], [8, -62], [-12, 74]];
      stars.forEach(([dx, dy], i) => {
        s += `<path class="accent" d="M${p(cx + dx, cy + dy)}l4-10 4 10-4 10z"/>`;
        s += `<circle class="ln-2" cx="${cx + dx + 4}" cy="${cy + dy}" r="1.6"/>`;
        if (i === 0) s += `<path class="ln-2" d="M${p(cx + dx + 4, cy + dy)}L${p(cx, cy)}" opacity=".35"/>`;
      });
    } else if (v === 1) {
      /* saphea: the universal projection, straight grid through a circle */
      for (let i = -3; i <= 3; i++) {
        const off = i * 22;
        s += `<path class="ln-2" d="M${p(cx - 86, cy + off)}L${p(cx + 86, cy + off)}" opacity="${i === 0 ? '.6' : '.32'}"/>`;
        s += `<path class="ln-2" d="M${p(cx + off, cy - 86)}L${p(cx + off, cy + 86)}" opacity="${i === 0 ? '.6' : '.32'}"/>`;
      }
      s += `<path class="ln" d="M${p(cx - 44, cy - 44)}L${p(cx + 44, cy + 44)}"/>`;
      s += `<path class="ln" d="M${p(cx + 44, cy - 44)}L${p(cx - 44, cy + 44)}"/>`;
    } else if (v === 2) {
      /* mariner's: heavy spokes, a single degree scale, no rete */
      s += `<circle class="ln-2" cx="${cx}" cy="${cy}" r="72"/>`;
      for (let i = 0; i < 4; i++) {
        const a = (i * 90 + 45) * D;
        s += `<path class="ln" d="M${p(cx + Math.cos(a) * 30, cy + Math.sin(a) * 30)}L${p(cx + Math.cos(a) * 96, cy + Math.sin(a) * 96)}"/>`;
      }
      s += `<circle class="accent" cx="${cx}" cy="${cy}" r="7"/>`;
      s += ringTicks(cx, cy, 86, 98, 40, -46, 46, 5);
    } else {
      /* quadrant: a quarter plate folded into a case */
      s += `<path class="ln" d="M${p(cx - 74, cy + 74)}L${p(cx - 74, cy - 74)}A148 148 0 0 1 ${p(cx + 74, cy + 74)}z"/>`;
      s += `<path class="ln-2" d="M${p(cx - 62, cy + 74)}L${p(cx - 62, cy - 36)}A122 122 0 0 1 ${p(cx + 48, cy + 62)}"/>`;
      s += ringTicks(cx - 74, cy + 74, 132, 148, 18, -90, 0, 3);
      s += `<path class="ln" d="M${p(cx - 74, cy + 74)}L${p(cx + 22, cy - 62)}"/>`;
    }

    /* the alidade and its pin */
    const alidade = [-32, 18, 64, -28][v];
    const half = v === 3 ? 66 : 96;
    s += `<g transform="rotate(${alidade} ${cx} ${cy})"><path class="ln" d="M${p(cx, cy - half)}L${p(cx, cy + half)}" opacity=".8"/><circle class="ln-2" cx="${cx}" cy="${cy - 96}" r="3"/><circle class="ln-2" cx="${cx}" cy="${cy + 96}" r="3"/></g>`;
    s += `<circle class="ln" cx="${cx}" cy="${cy}" r="4.5"/>`;
    s += `<circle class="accent" cx="${cx}" cy="${cy}" r="1.6"/>`;
    /* throne */
    s += `<path class="ln" d="M${p(cx - 14, cy - 98)}a14 14 0 0 1 28 0M${p(cx, cy - 112)}v8"/>`;
    s += `<circle class="ln-2" cx="${cx}" cy="${cy - 118}" r="6"/>`;
    return s;
  }

  /* --------------------------------------------------------------- sextant */
  function sextant(v) {
    const px = 120, py = 40;
    const rIn = 122, rOut = 138;
    const aStart = 34, aEnd = 146;
    const pt = (a, r) => p(px + Math.cos(a * D) * r, py + Math.sin(a * D) * r);
    let s = '';
    /* the limb: two arcs and two end caps */
    s += `<path class="ln" d="M${pt(aStart, rOut)}A${rOut} ${rOut} 0 0 1 ${pt(aEnd, rOut)}"/>`;
    s += `<path class="ln" d="M${pt(aStart, rIn)}A${rIn} ${rIn} 0 0 1 ${pt(aEnd, rIn)}"/>`;
    s += `<path class="ln-2" d="M${pt(aStart, rOut)}L${pt(aStart, rIn)}M${pt(aEnd, rOut)}L${pt(aEnd, rIn)}"/>`;
    for (let i = 0; i <= 30; i++) {
      const a = aStart + ((aEnd - aStart) * i) / 30;
      const long = i % 5 === 0;
      s += `<path class="ln-2" d="M${pt(a, rOut)}L${pt(a, long ? rOut - 9 : rOut - 4.5)}" opacity="${long ? '.85' : '.45'}"/>`;
      if (long) {
        const lx = px + Math.cos(a * D) * (rOut - 17);
        const ly = py + Math.sin(a * D) * (rOut - 17);
        s += `<text class="num" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle">${(i * 4).toString().padStart(2, '0')}</text>`;
      }
    }
    /* the two frame arms */
    s += `<path class="ln" d="M${pt(aStart + 2, rOut - 3)}L${px} ${py + 2}"/>`;
    s += `<path class="ln" d="M${pt(aEnd - 2, rOut - 3)}L${px} ${py + 2}"/>`;
    /* index arm and its clamp */
    const arm = aStart + 24 + v * 16;
    s += `<path class="ln" d="M${px} ${py + 2}L${pt(arm, rIn + 1)}" stroke-width="1.8"/>`;
    s += `<rect class="ln" x="${(px + Math.cos(arm * D) * (rIn - 6) - 7).toFixed(1)}" y="${(py + Math.sin(arm * D) * (rIn - 6) - 4).toFixed(1)}" width="14" height="8" transform="rotate(${(arm + 90).toFixed(1)} ${(px + Math.cos(arm * D) * (rIn - 6)).toFixed(1)} ${(py + Math.sin(arm * D) * (rIn - 6)).toFixed(1)})"/>`;
    /* horizon mirror at the pivot */
    s += `<rect class="ln" x="${px - 10}" y="${py - 7}" width="20" height="14" transform="rotate(${34 + v * 4} ${px} ${py})"/>`;
    s += `<path class="ln-2" d="M${px} ${py + 2}v-12" opacity=".5"/>`;
    /* telescope, short and to the left */
    const tilt = -22 + v * 3;
    s += `<g transform="rotate(${tilt} ${px - 4} ${py + 18})"><rect class="ln" x="${px - 44}" y="${py + 13}" width="44" height="11" rx="2"/><circle class="ln-2" cx="${px - 44}" cy="${py + 18.5}" r="5.5"/><path class="ln-2" d="M${px - 12} ${py + 13}v11M${px - 28} ${py + 13}v11" opacity=".5"/></g>`;
    /* handle under the limb */
    s += `<path class="ln-2" d="M${px - 14} 198c2 12 26 12 28 0" opacity=".7"/>`;
    /* vernier screw */
    s += `<path class="ln-2" d="M${pt(arm, rOut + 2)}l7 7" opacity=".7"/>`;
    if (v === 3) {
      s += `<path class="ln-2" d="M${px + 34} ${py + 14}l16-8" opacity=".55"/>`;
      s += `<circle class="accent" cx="${px + 52}" cy="${py + 5}" r="2.6"/>`;
    }
    return s;
  }

  /* ------------------------------------------------------------ dome optic */
  function optic(v) {
    const cx = 120, cy = 120;
    let s = '';
    if (v === 0) {
      /* the dome lens: crown glass, 6.4 m, in its iron ring */
      s += `<circle class="ln" cx="${cx}" cy="${cy}" r="96"/>`;
      s += `<circle class="ln-2" cx="${cx}" cy="${cy}" r="88"/>`;
      s += `<circle class="ln-2" cx="${cx}" cy="${cy}" r="64" opacity=".45"/>`;
      s += `<circle class="ln-2" cx="${cx}" cy="${cy}" r="40" opacity=".3"/>`;
      for (let i = 0; i < 12; i++) {
        const a = (i * 30 + 6) * D;
        s += `<circle class="ln-2" cx="${(cx + Math.cos(a) * 92).toFixed(1)}" cy="${(cy + Math.sin(a) * 92).toFixed(1)}" r="3"/>`;
      }
      s += `<path class="accent" d="M${p(cx - 58, cy + 46)}a72 72 0 0 1 100-58" opacity=".8"/>`;
      s += `<path class="ln-2" d="M${p(cx - 74, cy + 30)}l18-10" opacity=".6"/>`;
    } else if (v === 1) {
      /* coelostat flat: a 420 mm mirror on an inclined fork, light entering */
      s += `<ellipse class="ln" cx="${cx + 12}" cy="${cy}" rx="64" ry="20" transform="rotate(-24 ${cx + 12} ${cy})"/>`;
      s += `<ellipse class="ln-2" cx="${cx + 12}" cy="${cy}" rx="54" ry="15" transform="rotate(-24 ${cx + 12} ${cy})" opacity=".5"/>`;
      s += `<path class="ln" d="M${p(cx - 46, cy + 44)}L${p(cx - 20, cy + 22)}M${p(cx + 64, cy + 30)}L${p(cx + 42, cy + 16)}"/>`;
      s += `<path class="ln-2" d="M${p(cx - 60, cy + 58)}h48M${p(cx - 60, cy + 58)}v-16"/>`;
      s += `<path class="accent" d="M${p(cx - 66, cy - 62)}L${p(cx - 8, cy - 18)}" opacity=".85"/>`;
      s += `<path class="accent" d="M${p(cx - 8, cy - 18)}L${p(cx + 46, cy + 22)}" opacity=".5"/>`;
      s += `<path class="ln-2" d="M${p(cx - 66, cy - 62)}h14M${p(cx - 66, cy - 62)}v14" opacity=".5"/>`;
    } else if (v === 2) {
      /* zenith prism and its level */
      s += `<path class="ln" d="M${cx} 46L174 154H66z"/>`;
      s += `<path class="ln-2" d="M${cx} 70v58M${cx} 128l34 26" opacity=".6"/>`;
      s += `<path class="accent" d="M${cx} 128L${cx - 34} 154" opacity=".8"/>`;
      s += `<circle class="ln-2" cx="${cx}" cy="58" r="8"/>`;
      s += `<path class="ln-2" d="M66 168h108" opacity=".4"/>`;
      s += `<path class="ln" d="M${cx - 30} 168a30 30 0 0 1 60 0"/>`;
      s += `<path class="ln-2" d="M${cx} 168v-10M${cx - 3} 155h6"/>`;
    } else {
      /* dome finder: a short wide guide scope on the shutter */
      s += `<circle class="ln" cx="${cx - 48}" cy="${cy}" r="34"/>`;
      s += `<circle class="ln-2" cx="${cx - 48}" cy="${cy}" r="26"/>`;
      s += `<path class="ln" d="M${cx - 14} ${cy - 20}h104a12 12 0 0 1 0 40H${cx - 14}"/>`;
      s += `<path class="ln-2" d="M${cx - 14} ${cy - 12}h96M${cx - 14} ${cy + 12}h96" opacity=".45"/>`;
      s += `<path class="ln" d="M${cx + 90} ${cy - 20}l16-8v56l-16-8"/>`;
      s += `<circle class="ln-2" cx="${cx + 22}" cy="${cy}" r="10"/>`;
      s += `<path class="ln-2" d="M${cx + 22} ${cy + 40}v22M${cx - 6} ${cy + 62}h56"/>`;
      s += `<path class="accent" d="M${cx + 96} ${cy - 4}h18" opacity=".7"/>`;
    }
    return s;
  }

  /* -------------------------------------------------------------- meridian */
  function meridian(v) {
    const cx = 120, cy = 128;
    let s = '';
    if (v === 3) {
      /* the armillary ring: three rings, an axis and a short stand */
      s += `<circle class="ln" cx="${cx}" cy="${cy - 6}" r="84"/>`;
      s += `<circle class="ln-2" cx="${cx}" cy="${cy - 6}" r="76" opacity=".55"/>`;
      s += ringTicks(cx, cy - 6, 76, 84, 48, 0, 360, 4);
      s += `<ellipse class="ln" cx="${cx}" cy="${cy - 6}" rx="31" ry="84"/>`;
      s += `<ellipse class="ln" cx="${cx}" cy="${cy - 6}" rx="84" ry="25"/>`;
      s += `<ellipse class="ln-2" cx="${cx}" cy="${cy - 6}" rx="84" ry="25" transform="rotate(-23.4 ${cx} ${cy - 6})" opacity=".7"/>`;
      s += `<path class="ln-2" d="M${cx} ${cy - 96}v174" opacity=".45"/>`;
      s += `<circle class="accent" cx="${cx}" cy="${cy - 6}" r="3"/>`;
      s += `<path class="ln" d="M${cx} ${cy + 80}v10M${cx - 20} ${cy + 94}h40l-4 7H${cx + 4}"/>`;
      s += `<path class="ln-2" d="M${cx - 30} ${cy + 101}h60" opacity=".6"/>`;
      return s;
    }
    /* graduated circle */
    s += `<circle class="ln" cx="${cx}" cy="${cy}" r="82"/>`;
    s += `<circle class="ln-2" cx="${cx}" cy="${cy}" r="73"/>`;
    s += ringTicks(cx, cy, 73, 82, 72, 0, 360, 6);
    /* axis and tube */
    const tilt = [-6, 8, 0, -14][v];
    s += `<g transform="rotate(${tilt} ${cx} ${cy})">`;
    s += `<path class="ln" d="M${p(cx - 96, cy)}L${p(cx + 96, cy)}" opacity=".5"/>`;
    s += `<rect class="ln" x="${cx - 116}" y="${cy - 7}" width="88" height="14"/>`;
    s += `<path class="ln-2" d="M${cx - 116} ${cy - 3}h-14M${cx - 116} ${cy + 3}h-14"/>`;
    s += `<rect class="ln" x="${cx + 46}" y="${cy - 6}" width="72" height="12"/>`;
    s += `<path class="ln-2" d="M${cx + 118} ${cy - 3}h16M${cx + 118} ${cy + 3}h16"/>`;
    s += `</g>`;
    /* piers */
    s += `<path class="ln" d="M${cx - 104} ${cy - 44}v88M${cx + 104} ${cy - 44}v88"/>`;
    s += `<path class="ln-2" d="M${cx - 112} ${cy - 44}h16M${cx + 96} ${cy - 44}h16M${cx - 112} ${cy + 44}h16M${cx + 96} ${cy + 44}h16"/>`;
    /* microscopes, four around the limb */
    [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([dx, dy]) => {
      const x = cx + dx * 96, y = cy + dy * 96;
      s += `<rect class="ln-2" x="${x - 7}" y="${y - 5}" width="14" height="10"/>`;
    });
    if (v === 1) {
      /* reversible Ys drawn as two small forks */
      s += `<path class="ln-2" d="M${cx - 16} ${cy - 92}l-8-12M${cx - 16} ${cy - 92}l8-12M${cx + 16} ${cy + 92}l-8 12M${cx + 16} ${cy + 92}l8 12" opacity=".7"/>`;
    }
    if (v === 2) {
      /* prism: a Danjon astrolabe block on the same circle */
      s += `<path class="ln" d="M${cx - 22} ${cy - 46}l22-14 22 14-22 14z"/>`;
      s += `<path class="ln-2" d="M${cx} ${cy - 60}v28M${cx - 22} ${cy - 46}h44" opacity=".5"/>`;
      s += `<path class="accent" d="M${cx} ${cy - 32}l16 30" opacity=".7"/>`;
    }
    return s;
  }

  const draw = { astrolabe, sextant, optic, meridian };

  function render(item) {
    const family = item.art.split('-')[0];
    const v = Number(item.art.split('-')[1] || 0);
    const inner = draw[family](v);
    return `<svg class="cutout" viewBox="0 0 240 240" role="img" aria-label="${item.name}, line drawing" focusable="false">
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</g>
    </svg>`;
  }

  window.OakhavenOptics = { render };
})();
