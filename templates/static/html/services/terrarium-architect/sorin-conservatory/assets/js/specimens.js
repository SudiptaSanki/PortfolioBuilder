/* Sorin — pressed botanical plates, drawn as inline SVG.
   One drawing system for the home bloom cards, the biome specimen index,
   and the nocturnal carousel. */
(function () {
  'use strict';
  const Sorin = (window.Sorin = window.Sorin || {});

  const C = {
    line: '#CFE9E1',
    vein: 'rgba(207,233,225,.42)',
    leaf: 'rgba(22,88,70,.92)',
    leaf2: 'rgba(41,134,105,.78)',
    leaf3: 'rgba(12,54,44,.95)',
    stem: 'rgba(150,220,200,.9)',
    bloom: '#F0FDF9',
    bloom2: 'rgba(240,253,249,.6)',
    accent: '#FB7185',
    accent2: 'rgba(251,113,133,.55)',
    dark: '#0B2620',
    nightBloom: '#F6FFFC',
    nightLine: '#CFE9E1'
  };

  const r2 = (n) => Math.round(n * 100) / 100;
  const rnd = (seed) => {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  };

  function leafPath(shape, len, wid) {
    const l = r2(len), w = r2(wid);
    if (shape === 'paddle')
      return `M0 0 C${w * 0.52} ${-l * 0.16} ${w * 0.4} ${-l * 0.66} 0 ${-l} C${-w * 0.4} ${-l * 0.66} ${-w * 0.52} ${-l * 0.16} 0 0Z`;
    if (shape === 'strap')
      return `M0 0 C${w * 0.9} ${-l * 0.28} ${w * 0.62} ${-l * 0.78} 0 ${-l} C${-w * 0.62} ${-l * 0.78} ${-w * 0.9} ${-l * 0.28} 0 0Z`;
    if (shape === 'needle')
      return `M0 0 C${w * 0.5} ${-l * 0.4} ${w * 0.22} ${-l * 0.86} 0 ${-l} C${-w * 0.22} ${-l * 0.86} ${-w * 0.5} ${-l * 0.4} 0 0Z`;
    if (shape === 'oval')
      return `M0 0 C${w * 0.95} ${-l * 0.16} ${w * 0.8} ${-l * 0.78} 0 ${-l} C${-w * 0.8} ${-l * 0.78} ${-w * 0.95} ${-l * 0.16} 0 0Z`;
    return `M0 0 C${w * 0.62} ${-l * 0.2} ${w * 0.6} ${-l * 0.74} 0 ${-l} C${-w * 0.6} ${-l * 0.74} ${-w * 0.62} ${-l * 0.2} 0 0Z`;
  }

  function vein(len, wid, y0 = 0) {
    const l = r2(len), w = r2(wid);
    return `M0 ${-y0 * l} L0 ${-l}
      M0 ${-l * 0.3} C${w * 0.3} ${-l * 0.42} ${w * 0.55} ${-l * 0.58} ${w * 0.62} ${-l * 0.76}
      M0 ${-l * 0.3} C${-w * 0.3} ${-l * 0.42} ${-w * 0.55} ${-l * 0.58} ${-w * 0.62} ${-l * 0.76}
      M0 ${-l * 0.55} C${w * 0.24} ${-l * 0.64} ${w * 0.4} ${-l * 0.76} ${w * 0.42} ${-l * 0.88}
      M0 ${-l * 0.55} C${-w * 0.24} ${-l * 0.64} ${-w * 0.4} ${-l * 0.76} ${-w * 0.42} ${-l * 0.88}`;
  }

  function petal(len, wid) {
    const l = r2(len), w = r2(wid);
    return `M0 0 C${w} ${-l * 0.28} ${w * 0.62} ${-l * 0.86} 0 ${-l} C${-w * 0.62} ${-l * 0.86} ${-w} ${-l * 0.28} 0 0Z`;
  }

  function leaf(x, y, rot, len, wid, shape, opts = {}) {
    const fill = opts.fill || C.leaf;
    const stroke = opts.stroke || C.line;
    const sw = opts.sw || 1.1;
    const gid = opts.gid;
    return `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})">
      <path d="${leafPath(shape, len, wid)}" fill="${gid ? `url(#${gid})` : fill}" stroke="${stroke}" stroke-opacity="${opts.op || 0.55}" stroke-width="${sw}"/>
      <path d="${vein(len, wid)}" fill="none" stroke="${opts.vein || C.vein}" stroke-width="${sw * 0.7}" stroke-linecap="round"/>
    </g>`;
  }

  function flowerStem(x, y, h, bend = 0) {
    return `<path d="M${r2(x)} ${r2(y)} C${r2(x + bend * 0.4)} ${r2(y - h * 0.5)} ${r2(x + bend)} ${r2(y - h * 0.8)} ${r2(x + bend)} ${r2(y - h)}" fill="none" stroke="${C.stem}" stroke-width="2" stroke-linecap="round"/>`;
  }

  function flowerStar(cx, cy, petals, size, color = C.bloom, accent = C.accent, rot = 0) {
    let out = `<g transform="translate(${r2(cx)} ${r2(cy)}) rotate(${rot})">`;
    for (let i = 0; i < petals; i++) {
      const a = (360 / petals) * i;
      out += `<g transform="rotate(${a})"><path d="${petal(size, size * 0.42)}" fill="${color}" fill-opacity=".92" stroke="${C.line}" stroke-opacity=".5" stroke-width=".8"/></g>`;
    }
    out += `<circle r="${r2(size * 0.15)}" fill="${accent}"/><circle r="${r2(size * 0.28)}" fill="none" stroke="${accent}" stroke-opacity=".5" stroke-width=".8" stroke-dasharray="1 3"/></g>`;
    return out;
  }

  function flowerTrumpet(cx, cy, size, color = C.bloom, accent = C.accent, dir = 0) {
    return `<g transform="translate(${r2(cx)} ${r2(cy)}) rotate(${dir})">
      <path d="M-${r2(size * 0.5)} 0 C-${r2(size * 0.5)} ${-r2(size * 1.1)} ${r2(size * 0.5)} ${-r2(size * 1.1)} ${r2(size * 0.5)} 0 C${r2(size * 0.3)} ${r2(size * 0.5)} ${-r2(size * 0.3)} ${r2(size * 0.5)} -${r2(size * 0.5)} 0Z" fill="${color}" fill-opacity=".94" stroke="${C.line}" stroke-opacity=".45" stroke-width=".9"/>
      <path d="M0 ${r2(size * 0.05)} C${r2(size * 0.1)} ${-r2(size * 0.5)} ${-r2(size * 0.1)} ${-r2(size * 0.5)} 0 ${r2(size * 0.05)}" fill="none" stroke="${accent}" stroke-opacity=".6" stroke-width="1"/>
      <ellipse cy="${-r2(size * 0.52)}" rx="${r2(size * 0.2)}" ry="${r2(size * 0.16)}" fill="${accent}" fill-opacity=".85"/>
      <path d="M-${r2(size * 0.62)} ${r2(size * 0.08)} C-${r2(size * 0.5)} ${-r2(size * 0.3)} -${r2(size * 0.2)} ${-r2(size * 0.42)} 0 ${-r2(size * 0.44)} C${r2(size * 0.2)} ${-r2(size * 0.42)} ${r2(size * 0.5)} ${-r2(size * 0.3)} ${r2(size * 0.62)} ${r2(size * 0.08)}" fill="none" stroke="${C.line}" stroke-opacity=".35" stroke-width=".8"/>
    </g>`;
  }

  function flowerOrchid(cx, cy, size, rot = 0, accent = C.accent) {
    let out = `<g transform="translate(${r2(cx)} ${r2(cy)}) rotate(${rot})">`;
    [[0, 1.25], [72, 1], [-72, 1], [150, 0.75], [-150, 0.75]].forEach(([a, s]) => {
      out += `<g transform="rotate(${a})"><path d="${petal(size * 0.9 * s, size * 0.5 * s)}" fill="${C.bloom}" fill-opacity=".9" stroke="${C.line}" stroke-opacity=".5" stroke-width=".8"/></g>`;
    });
    out += `<g transform="rotate(180)"><path d="${petal(size * 0.8, size * 0.5)}" fill="${accent}" fill-opacity=".85" stroke="${accent}" stroke-width=".7"/></g>
      <circle r="${r2(size * 0.12)}" fill="${C.stem}"/></g>`;
    return out;
  }

  function flowerCactus(cx, cy, size, rot = 0) {
    let out = `<g transform="translate(${r2(cx)} ${r2(cy)}) rotate(${rot})">`;
    for (let i = 0; i < 14; i++) {
      const a = -80 + (160 / 13) * i;
      out += `<g transform="rotate(${a})"><path d="${petal(size, size * 0.25)}" fill="${C.bloom}" fill-opacity=".9" stroke="${C.line}" stroke-opacity=".4" stroke-width=".7"/></g>`;
    }
    out += `<g transform="rotate(0)"><path d="${petal(size * 0.6, size * 0.16)}" fill="${C.accent2}" fill-opacity=".45"/></g>`;
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      out += `<line x1="0" y1="0" x2="${r2(Math.cos(a) * size * 0.85)}" y2="${r2(Math.sin(a) * size * 0.85)}" stroke="${C.accent}" stroke-opacity=".55" stroke-width=".8"/><circle cx="${r2(Math.cos(a) * size * 0.9)}" cy="${r2(Math.sin(a) * size * 0.9)}" r="1.4" fill="${C.accent}"/>`;
    }
    out += `<circle r="3" fill="${C.accent}"/></g>`;
    return out;
  }

  function flowerSpike(x, y, n, step, size, color = C.bloom) {
    let out = '';
    for (let i = 0; i < n; i++) {
      const yy = y - i * step;
      const s = size * (1 - i / (n * 2.4));
      out += `<g transform="translate(${r2(x + (i % 2 ? 3 : -3))} ${r2(yy)}) rotate(${i % 2 ? 14 : -14})">
        <path d="${petal(s, s * 0.55)}" fill="${color}" fill-opacity=".86" stroke="${C.line}" stroke-opacity=".35" stroke-width=".7"/></g>`;
    }
    return out;
  }

  function ground(y, w = 120) {
    return `<path d="M${160 - w} ${y} Q160 ${y + 9} ${160 + w} ${y}" fill="none" stroke="${C.line}" stroke-opacity=".28" stroke-width="1"/>
      <g fill="${C.line}" fill-opacity=".3">
        <circle cx="${160 - w * 0.6}" cy="${y + 8}" r="1"/><circle cx="${160 - w * 0.3}" cy="${y + 11}" r="1"/>
        <circle cx="${160 + w * 0.2}" cy="${y + 9}" r="1"/><circle cx="${160 + w * 0.55}" cy="${y + 12}" r="1"/>
        <circle cx="${160 - w * 0.85}" cy="${y + 12}" r=".9"/><circle cx="${160 + w * 0.8}" cy="${y + 7}" r=".9"/>
      </g>`;
  }

  function scaleBar(y) {
    return `<g stroke="${C.line}" stroke-opacity=".45" stroke-width="1">
      <path d="M132 ${y}h56M132 ${y - 4}v8M160 ${y - 3}v6M188 ${y - 4}v8"/>
    </g>`;
  }

  function pot(cx, y, w, h) {
    return `<g><path d="M${cx - w / 2} ${y}h${w}l-${w * 0.14} ${h}h-${w * 0.72}Z" fill="${C.leaf3}" stroke="${C.line}" stroke-opacity=".45"/>
      <path d="M${cx - w / 2 - 4} ${y}h${w + 8}v6h-${w + 8}Z" fill="${C.line}" fill-opacity=".22" stroke="${C.line}" stroke-opacity=".5"/></g>`;
  }

  /* ---------------- species ---------------- */
  const SPECIES = {
    strelitzia: (c) => {
      const base = 356, cx = 158;
      let s = '';
      s += `<path d="M${cx} ${base} C${cx - 6} 300 ${cx + 4} 240 ${cx - 2} 176" fill="none" stroke="${C.stem}" stroke-width="2.6"/>`;
      s += leaf(cx - 4, base - 6, -68, 150, 46, 'paddle', { fill: C.leaf, gid: 'lg1' });
      s += leaf(cx + 2, base - 12, 62, 158, 44, 'paddle', { fill: C.leaf2 });
      s += leaf(cx - 3, base - 78, -38, 132, 38, 'paddle', { fill: C.leaf2 });
      s += leaf(cx + 1, base - 96, 34, 126, 36, 'paddle', { fill: C.leaf });
      s += leaf(cx - 2, base - 150, -14, 96, 26, 'oval', { fill: C.leaf2 });
      s += flowerStar(cx - 1, 176, 5, 30, C.bloom, C.accent, 12);
      s += `<path d="M${cx - 12} 184 C${cx - 4} 172 ${cx + 8} 172 ${cx + 14} 182" fill="none" stroke="${C.stem}" stroke-width="1.6"/>`;
      return s + ground(base + 4) + scaleBar(386);
    },
    victoria: (c) => {
      const base = 330, cx = 160;
      let s = `<ellipse cx="${cx}" cy="${base - 8}" rx="118" ry="34" fill="${C.leaf3}" stroke="${C.line}" stroke-opacity=".4"/>`;
      s += `<ellipse cx="${cx}" cy="${base - 14}" rx="106" ry="28" fill="${C.leaf}" stroke="${C.line}" stroke-opacity=".3"/>`;
      s += `<path d="M${cx + 52} ${base - 18} h96" stroke="${C.leaf3}" stroke-width="7" stroke-linecap="round"/>`;
      s += `<path d="M${cx - 108} ${base - 14}h216M${cx - 84} ${base - 24}h168" stroke="${C.vein}" stroke-width=".8"/>`;
      s += flowerStem(cx + 30, base - 24, 96, 4);
      s += `<g transform="translate(${cx + 34} ${base - 120})">`;
      for (let i = 0; i < 9; i++) {
        s += `<g transform="rotate(${i * 40})"><path d="${petal(34, 15)}" fill="${C.bloom}" fill-opacity=".9" stroke="${C.line}" stroke-opacity=".4" stroke-width=".8"/></g>`;
      }
      s += `<circle r="10" fill="${C.bloom}"/><circle r="16" fill="none" stroke="${C.accent}" stroke-opacity=".5" stroke-dasharray="1 3"/>`;
      s += `<g fill="${C.accent}"><circle cx="5" cy="-3" r="1.6"/><circle cx="-4" cy="4" r="1.4"/><circle cx="0" cy="-7" r="1.2"/></g></g>`;
      // pad rim turned up
      s += `<path d="M${cx - 118} ${base - 8} C${cx - 92} ${base - 46} ${cx - 30} ${base - 52} ${cx - 8} ${base - 30}" fill="${C.leaf2}" stroke="${C.line}" stroke-opacity=".35"/>`;
      return s + ground(base + 30, 140) + scaleBar(386);
    },
    cereus: (c) => {
      const base = 352, cx = 168;
      let s = `<path d="M${cx - 20} ${base} v-150 a20 20 0 0 1 40 0 v150Z" fill="${C.leaf}" stroke="${C.line}" stroke-opacity=".45"/>`;
      s += `<g stroke="${C.leaf3}" stroke-width="2.4" opacity=".8"><path d="M${cx - 8} ${base - 4}v-150M${cx + 8} ${base - 4}v-150"/></g>`;
      s += `<g stroke="${C.line}" stroke-opacity=".4">`;
      for (let i = 0; i < 12; i++) {
        const y = base - 16 - i * 12;
        s += `<path d="M${cx - 20} ${y}h-6M${cx + 20} ${y}h6M${cx - 12} ${y + 5}l-5 4M${cx + 12} ${y + 5}l5 4"/>`;
      }
      s += `</g>`;
      s += `<path d="M${cx - 30} ${base - 84} C${cx - 54} ${base - 96} ${cx - 58} ${base - 124} ${cx - 44} ${base - 138} C${cx - 36} ${base - 118} ${cx - 34} ${base - 102} ${cx - 30} ${base - 96}Z" fill="${C.leaf2}" stroke="${C.line}" stroke-opacity=".4"/>`;
      s += flowerCactus(cx + 2, base - 168, 52, 0);
      s += `<path d="M${cx} ${base - 150}v-16" stroke="${C.leaf3}" stroke-width="3"/>`;
      return s + ground(base + 6, 96) + scaleBar(388);
    },
    platycerium: (c) => {
      const base = 350;
      let s = `<path d="M96 ${base} C116 ${base - 50} 204 ${base - 50} 224 ${base}Z" fill="${C.leaf3}" stroke="${C.line}" stroke-opacity=".4"/>`;
      s += `<path d="M160 ${base - 6} C120 ${base - 40} 104 ${base - 96} 118 ${base - 132} C136 ${base - 100} 150 ${base - 64} 160 ${base - 6}Z" fill="${C.leaf2}" stroke="${C.line}" stroke-opacity=".4"/>`;
      s += `<path d="M160 ${base - 6} C200 ${base - 40} 216 ${base - 96} 202 ${base - 132} C184 ${base - 100} 170 ${base - 64} 160 ${base - 6}Z" fill="${C.leaf2}" stroke="${C.line}" stroke-opacity=".4"/>`;
      [[-40, 96], [-24, 128], [18, 120], [38, 92]].forEach(([a, l], i) => {
        s += leaf(160 + i * 2, base - 24, a, l, 26, 'strap', { fill: i % 2 ? C.leaf : C.leaf3 });
      });
      s += `<g stroke="${C.line}" stroke-opacity=".3" fill="none"><path d="M120 ${base - 40} C140 ${base - 80} 150 ${base - 104} 156 ${base - 124}"/><path d="M200 ${base - 40} C180 ${base - 80} 170 ${base - 104} 164 ${base - 124}"/></g>`;
      return s + ground(base + 4) + scaleBar(386);
    },
    monstera: (c) => {
      const base = 352, cx = 150;
      let s = `<path d="M${cx} ${base} C${cx - 10} ${base - 80} ${cx + 6} ${base - 130} ${cx + 2} ${base - 176}" fill="none" stroke="${C.stem}" stroke-width="2.4"/>`;
      const lub = (x, y, rot, len, wid, fill) => {
        let g = `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${rot})">`;
        g += `<path d="M0 0 L0 ${-r2(len)}" stroke="${C.line}" stroke-opacity=".4"/>`;
        for (let i = 1; i <= 4; i++) {
          const t = i / 4.6;
          const yy = -len * t;
          const spread = wid * (1 - t * 0.8);
          g += `<path d="M0 ${r2(yy)} C${r2(spread * 0.8)} ${r2(yy - len * 0.06)} ${r2(spread)} ${r2(yy - len * 0.14)} ${r2(spread * 0.85)} ${r2(yy - len * 0.2)} C${r2(spread * 0.4)} ${r2(yy - len * 0.16)} ${r2(spread * 0.2)} ${r2(yy - len * 0.1)} 0 ${r2(yy - len * 0.04)}Z" fill="${fill}" stroke="${C.line}" stroke-opacity=".35"/>`;
          g += `<path d="M0 ${r2(yy)} C${-r2(spread * 0.8)} ${r2(yy - len * 0.06)} ${-r2(spread)} ${r2(yy - len * 0.14)} ${-r2(spread * 0.85)} ${r2(yy - len * 0.2)} C${-r2(spread * 0.4)} ${r2(yy - len * 0.16)} ${-r2(spread * 0.2)} ${r2(yy - len * 0.1)} 0 ${r2(yy - len * 0.04)}Z" fill="${fill}" stroke="${C.line}" stroke-opacity=".35"/>`;
        }
        return g + '</g>';
      };
      s += lub(cx - 2, base - 160, -58, 130, 40, C.leaf);
      s += lub(cx + 4, base - 140, 52, 122, 36, C.leaf2);
      s += lub(cx, base - 96, -14, 112, 34, C.leaf2);
      s += lub(cx + 2, base - 58, 88, 84, 26, C.leaf3);
      return s + ground(base + 6, 108) + scaleBar(388);
    },
    rhipsalis: (c) => {
      const base = 344;
      let s = pot(160, base, 96, 44);
      s += `<g stroke="${C.stem}" stroke-width="2" fill="none">`;
      const paths = [
        [140, base, -46, 92], [158, base, -18, 132], [178, base, 26, 118], [196, base, 54, 88], [166, base, 74, 76]
      ];
      paths.forEach(([x, y, ang, len]) => {
        s += `<path d="M${x} ${y} C${x + ang * 0.4} ${y - len * 0.5} ${x + ang} ${y - len * 0.7} ${x + ang * 0.8} ${y - len}"/>`;
      });
      s += `</g>`;
      paths.forEach(([x, y, ang, len]) => {
        for (let i = 1; i <= 4; i++) {
          const t = i / 5;
          const px = x + ang * 0.8 * t + Math.sin(t * 3) * 4;
          const py = y - len * t;
          s += `<ellipse cx="${r2(px)}" cy="${r2(py)}" rx="7" ry="12" transform="rotate(${ang * 0.3} ${r2(px)} ${r2(py)})" fill="${C.leaf2}" stroke="${C.line}" stroke-opacity=".35"/>`;
          if (i % 2 === 0) s += `<circle cx="${r2(px + 7)}" cy="${r2(py)}" r="2.6" fill="${C.bloom}" stroke="${C.line}" stroke-opacity=".4"/>`;
        }
      });
      return s + ground(base + 52, 100) + scaleBar(388);
    },
    coffea: (c) => {
      const base = 356, cx = 158;
      let s = `<path d="M${cx} ${base} C${cx - 12} ${base - 70} ${cx + 10} ${base - 120} ${cx + 4} ${base - 168}" fill="none" stroke="${C.stem}" stroke-width="2.6"/>`;
      s += `<g stroke="${C.stem}" stroke-width="1.6" fill="none"><path d="M${cx} ${base - 84} C${cx - 34} ${base - 96} ${cx - 48} ${base - 112} ${cx - 56} ${base - 128}"/><path d="M${cx + 2} ${base - 118} C${cx + 36} ${base - 124} ${cx + 54} ${base - 138} ${cx + 62} ${base - 152}"/></g>`;
      s += leaf(cx - 56, base - 128, -136, 62, 26, 'oval', { fill: C.leaf });
      s += leaf(cx - 22, base - 148, -108, 66, 26, 'oval', { fill: C.leaf2 });
      s += leaf(cx + 62, base - 152, 42, 60, 25, 'oval', { fill: C.leaf2 });
      s += leaf(cx + 30, base - 162, 66, 66, 26, 'oval', { fill: C.leaf });
      s += leaf(cx + 2, base - 170, -4, 58, 22, 'oval', { fill: C.leaf2 });
      s += leaf(cx - 4, base - 176, -34, 50, 20, 'oval', { fill: C.leaf });
      s += `<g fill="${C.accent}" stroke="${C.accent}" stroke-opacity=".5"><circle cx="${cx - 40}" cy="${base - 108}" r="5"/><circle cx="${cx - 32}" cy="${base - 100}" r="4.4"/><circle cx="${cx + 48}" cy="${base - 134}" r="5"/><circle cx="${cx + 40}" cy="${base - 126}" r="4.2"/></g>`;
      s += flowerStar(cx + 6, base - 186, 5, 13, C.bloom, C.accent, 20);
      return s + ground(base + 2, 96) + scaleBar(386);
    },
    nymphaea: (c) => {
      const base = 330, cx = 160;
      let s = `<ellipse cx="${cx}" cy="${base}" rx="116" ry="32" fill="${C.leaf3}"/>`;
      s += `<path d="M${r2(cx + 4)} ${base - 26} A 104 28 0 1 1 ${r2(cx - 4)} ${base - 26} L ${cx} ${base} Z" fill="${C.leaf}" stroke="${C.line}" stroke-opacity=".45"/>`;
      s += `<g stroke="${C.line}" stroke-opacity=".25">`;
      for (let i = 0; i < 9; i++) {
        const a = (Math.PI * 2 * i) / 9 + 0.2;
        s += `<path d="M${cx} ${base} L${r2(cx + Math.cos(a) * 100)} ${r2(base + Math.sin(a) * 26)}"/>`;
      }
      s += `</g>`;
      s += flowerStem(cx + 18, base - 16, 88, -3);
      s += `<g transform="translate(${cx + 16} ${base - 104})">`;
      for (let i = 0; i < 12; i++) {
        s += `<g transform="rotate(${i * 30})"><path d="${petal(30, 11)}" fill="${C.bloom}" fill-opacity=".92" stroke="${C.line}" stroke-opacity=".4" stroke-width=".7"/></g>`;
      }
      s += `<circle r="7" fill="${C.accent}" fill-opacity=".8"/></g>`;
      s += `<ellipse cx="${cx - 40}" cy="${base - 8}" rx="26" ry="9" fill="${C.leaf2}" stroke="${C.line}" stroke-opacity=".3"/>`;
      return s + ground(base + 34, 120) + scaleBar(388);
    },
    nepenthes: (c) => {
      const base = 352;
      let s = `<path d="M160 ${base} C150 ${base - 70} 172 ${base - 110} 166 ${base - 160}" fill="none" stroke="${C.stem}" stroke-width="2.4"/>`;
      s += leaf(166, base - 158, -34, 74, 30, 'oval', { fill: C.leaf });
      s += leaf(164, base - 140, 34, 66, 26, 'oval', { fill: C.leaf2 });
      const pitcher = (x, y, rot, s0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s0})">
        <path d="M-16 -52 C-30 -18 -26 26 -14 44 C-4 60 12 58 20 42 C30 20 28 -20 14 -50 C4 -60 4 -58 -16 -52Z" fill="${C.leaf2}" stroke="${C.line}" stroke-opacity=".5"/>
        <path d="M-16 -52 C-6 -46 8 -48 14 -50" fill="none" stroke="${C.line}" stroke-opacity=".45"/>
        <ellipse cx="0" cy="-56" rx="20" ry="7" fill="${C.leaf}" stroke="${C.line}" stroke-opacity=".4"/>
        <path d="M-14 44 C-4 50 10 48 20 38" fill="none" stroke="${C.accent}" stroke-opacity=".6" stroke-width="2"/>
        <g stroke="${C.line}" stroke-opacity=".2"><path d="M-20 -24h40M-22 0h44M-20 22h40"/></g>
      </g>`;
      s += pitcher(150, base - 70, -8, 1);
      s += pitcher(196, base - 44, 12, 0.8);
      s += `<path d="M166 ${base - 158} C176 ${base - 130} 168 ${base - 100} 150 ${base - 122}" fill="none" stroke="${C.stem}" stroke-width="1.4"/>`;
      return s + ground(base + 4, 104) + scaleBar(388);
    },
    orchid: (c) => {
      const base = 350;
      let s = pot(150, base, 92, 46);
      s += `<path d="M150 ${base} C120 ${base - 80} 190 ${base - 120} 176 ${base - 196}" fill="none" stroke="${C.stem}" stroke-width="2"/>`;
      s += leaf(140, base - 6, -44, 90, 28, 'paddle', { fill: C.leaf });
      s += leaf(158, base - 10, 40, 84, 26, 'paddle', { fill: C.leaf2 });
      s += flowerOrchid(178, base - 200, 38, 8);
      s += flowerOrchid(142, base - 168, 30, -18);
      s += flowerOrchid(200, base - 152, 26, 22);
      s += `<g stroke="${C.stem}" stroke-width="1.4" fill="none"><path d="M176 ${base - 196} C186 ${base - 176} 190 ${base - 162} 200 ${base - 154}"/><path d="M176 ${base - 196} C158 ${base - 186} 150 ${base - 176} 142 ${base - 170}"/></g>`;
      return s + ground(base + 52, 100) + scaleBar(392);
    },
    brugmansia: (c) => {
      const base = 354, cx = 156;
      let s = `<path d="M${cx} ${base} C${cx - 8} ${base - 80} ${cx + 12} ${base - 130} ${cx + 6} ${base - 180}" fill="none" stroke="${C.stem}" stroke-width="2.6"/>`;
      s += leaf(cx - 12, base - 96, -58, 96, 36, 'broad', { fill: C.leaf });
      s += leaf(cx + 14, base - 128, 54, 90, 34, 'broad', { fill: C.leaf2 });
      s += leaf(cx - 4, base - 158, -26, 82, 30, 'broad', { fill: C.leaf2 });
      s += `<path d="M${cx + 4} ${base - 176} C${cx + 34} ${base - 168} ${cx + 44} ${base - 150} ${cx + 42} ${base - 136}" fill="none" stroke="${C.stem}" stroke-width="1.4"/>`;
      s += `<path d="M${cx + 2} ${base - 178} C${cx - 28} ${base - 174} ${cx - 38} ${base - 158} ${cx - 36} ${base - 144}" fill="none" stroke="${C.stem}" stroke-width="1.4"/>`;
      s += flowerTrumpet(cx + 42, base - 132, 40, C.bloom, C.accent, 172);
      s += flowerTrumpet(cx - 36, base - 140, 34, C.bloom, C.accent, 188);
      s += flowerTrumpet(cx + 10, base - 188, 30, C.bloom, C.accent, 176);
      return s + ground(base + 2, 100) + scaleBar(388);
    },
    agave: (c) => {
      const base = 350, cx = 160;
      let s = '';
      const leaves = [[-84, 120], [-62, 150], [-40, 168], [-18, 176], [4, 176], [26, 166], [48, 148], [70, 120], [92, 100]];
      leaves.forEach(([a, l], i) => {
        s += leaf(cx + (i - 4) * 3, base, a, l, 30, 'needle', { fill: i % 2 ? C.leaf : C.leaf2 });
      });
      s += `<g stroke="${C.line}" stroke-opacity=".5"><path d="M${cx - 40} ${base - 20}l-6 2M${cx + 28} ${base - 34}l6 2"/></g>`;
      s += `<path d="M${cx} ${base} v-10" stroke="${C.stem}" stroke-width="3"/>`;
      return s + ground(base + 6, 110) + scaleBar(388);
    },
    tillandsia: (c) => {
      const base = 348, cx = 160;
      let s = `<path d="M${cx - 34} ${base} C${cx - 20} ${base - 40} ${cx + 20} ${base - 40} ${cx + 34} ${base}Z" fill="${C.leaf3}" stroke="${C.line}" stroke-opacity=".4"/>`;
      for (let i = 0; i < 9; i++) {
        const a = -78 + i * 19;
        s += leaf(cx, base - 12, a, 90 - Math.abs(4 - i) * 6, 16, 'needle', { fill: i % 2 ? C.leaf2 : C.leaf });
      }
      s += flowerStar(cx, base - 96, 5, 24, C.bloom, C.accent, 0);
      s += `<g stroke="${C.line}" stroke-opacity=".35"><path d="M${cx - 24} ${base - 30}C${cx - 6} ${base - 52} ${cx + 10} ${base - 60} ${cx + 22} ${base - 84}"/></g>`;
      return s + ground(base + 6, 96) + scaleBar(388);
    },
    cyathea: (c) => {
      const base = 352, cx = 160;
      let s = `<path d="M${cx} ${base} C${cx + 2} ${base - 90} ${cx - 4} ${base - 160} ${cx - 2} ${base - 214}" fill="none" stroke="${C.stem}" stroke-width="3"/>`;
      for (let i = 0; i < 8; i++) {
        const side = i % 2 ? 1 : -1;
        const t = 0.3 + i * 0.09;
        const y = base - 214 + 214 * t;
        const len = 96 - i * 8;
        let g = `<g transform="translate(${r2(cx + side * 2)} ${r2(y)}) rotate(${side * (58 - i * 4)})">`;
        g += `<path d="M0 0 L0 ${-len}" stroke="${C.line}" stroke-opacity=".4"/>`;
        for (let k = 1; k <= 7; k++) {
          const yy = -len * (k / 8);
          const ww = 16 * (1 - k / 10);
          g += `<path d="M0 ${r2(yy)} C${r2(ww)} ${r2(yy - 6)} ${r2(ww)} ${r2(yy - 14)} ${r2(ww * 0.4)} ${r2(yy - 18)} C${r2(ww * 0.2)} ${r2(yy - 12)} 0 ${r2(yy - 8)} 0 ${r2(yy - 4)}Z" fill="${C.leaf2}" stroke="${C.line}" stroke-opacity=".25"/>`;
          g += `<path d="M0 ${r2(yy)} C${-r2(ww)} ${r2(yy - 6)} ${-r2(ww)} ${r2(yy - 14)} ${-r2(ww * 0.4)} ${r2(yy - 18)} C${-r2(ww * 0.2)} ${r2(yy - 12)} 0 ${r2(yy - 8)} 0 ${r2(yy - 4)}Z" fill="${C.leaf}" stroke="${C.line}" stroke-opacity=".25"/>`;
        }
        s += g + '</g>';
      }
      s += `<path d="M${cx - 2} ${base - 214} C${cx - 26} ${base - 226} ${cx - 40} ${base - 240} ${cx - 44} ${base - 252}" fill="none" stroke="${C.leaf2}" stroke-width="2"/>`;
      s += `<path d="M${cx - 2} ${base - 214} C${cx + 20} ${base - 228} ${cx + 32} ${base - 240} ${cx + 38} ${base - 252}" fill="none" stroke="${C.leaf}" stroke-width="2"/>`;
      return s + ground(base + 4, 100) + scaleBar(386);
    },
    dionaea: (c) => {
      const base = 350, cx = 160;
      let s = '';
      [[-52, 84, -22], [-16, 104, -6], [18, 100, 10], [50, 82, 26]].forEach(([dx, l, a], i) => {
        const bx = cx + dx * 0.4;
        s += `<path d="M${cx + dx * 0.2} ${base} C${bx} ${base - l * 0.5} ${bx + a} ${base - l * 0.75} ${bx + a * 1.3} ${base - l}" fill="none" stroke="${C.stem}" stroke-width="1.8"/>`;
        const tx = bx + a * 1.3, ty = base - l;
        s += `<g transform="translate(${r2(tx)} ${r2(ty)}) rotate(${a * 1.6})">
          <path d="M-18 0 C-26 -16 -6 -28 0 -28 C6 -28 26 -16 18 0 C10 8 -10 8 -18 0Z" fill="${C.leaf2}" stroke="${C.line}" stroke-opacity=".5"/>
          <path d="M-16 -4 C-8 -12 8 -12 16 -4" fill="none" stroke="${C.line}" stroke-opacity=".4"/>
          <g stroke="${C.accent}" stroke-width="1"><path d="M-14 -8l-6 -5M-8 -14l-4 -7M8 -14l4 -7M14 -8l6 -5"/></g>
        </g>`;
        if (i === 1) s += `<path d="M${r2(tx)} ${r2(ty - 30)} v-34" stroke="${C.stem}" stroke-width="1.4"/>` + flowerStar(tx, ty - 66, 6, 18, C.bloom, C.accent, 8);
      });
      return s + ground(base + 4, 104) + scaleBar(388);
    },
    passiflora: (c) => {
      const base = 350;
      let s = `<path d="M160 ${base} C140 ${base - 60} 190 ${base - 100} 178 ${base - 150} C172 ${base - 180} 150 ${base - 190} 148 ${base - 206}" fill="none" stroke="${C.stem}" stroke-width="2.2"/>`;
      s += `<path d="M178 ${base - 150} C210 ${base - 160} 222 ${base - 178} 224 ${base - 196}" fill="none" stroke="${C.stem}" stroke-width="1.4"/>`;
      s += leaf(160, base - 40, -50, 74, 34, 'broad', { fill: C.leaf });
      s += leaf(172, base - 96, 46, 70, 32, 'broad', { fill: C.leaf2 });
      s += `<g transform="translate(148 ${base - 214})">`;
      for (let i = 0; i < 10; i++) {
        s += `<g transform="rotate(${i * 36})"><path d="${petal(34, 10)}" fill="${C.bloom}" fill-opacity=".85" stroke="${C.line}" stroke-opacity=".35" stroke-width=".6"/></g>`;
      }
      for (let i = 0; i < 20; i++) {
        s += `<g transform="rotate(${i * 18})"><path d="${petal(26, 3)}" fill="${C.accent2}"/></g>`;
      }
      s += `<circle r="6" fill="${C.accent}"/></g>`;
      s += flowerStar(224, base - 202, 5, 20, C.bloom, C.accent, 12);
      return s + ground(base + 4, 100) + scaleBar(388);
    },
    stapelia: (c) => {
      const base = 350;
      let s = `<path d="M160 ${base} C156 ${base - 50} 164 ${base - 84} 160 ${base - 116}" fill="none" stroke="${C.stem}" stroke-width="3"/>`;
      s += `<path d="M160 ${base - 60} C176 ${base - 76} 190 ${base - 74} 196 ${base - 62}" fill="none" stroke="${C.stem}" stroke-width="2"/>`;
      const bloom = (x, y, r) => `<g transform="translate(${x} ${y})">
        <path d="M0 0 C${r} ${-r * 0.2} ${r} ${-r * 1.1} 0 ${-r * 1.2} C${-r} ${-r * 1.1} ${-r} ${-r * 0.2} 0 0Z" fill="${C.leaf2}" stroke="${C.line}" stroke-opacity=".4"/>
        <g stroke="${C.accent}" stroke-opacity=".75" stroke-width="1" fill="none">
          <path d="M0 0 C${r * 0.5} ${-r * 0.3} ${r * 0.6} ${-r * 0.8} 0 ${-r * 1.05}"/>
          <path d="M0 0 C${-r * 0.5} ${-r * 0.3} ${-r * 0.6} ${-r * 0.8} 0 ${-r * 1.05}"/>
          <path d="M0 0 V${-r * 1.1}"/>
        </g>
        <circle cy="${-r * 0.55}" r="${r * 0.16}" fill="${C.accent}"/>
      </g>`;
      s += bloom(160, base - 116, 30);
      s += bloom(196, base - 62, 22);
      s += `<g stroke="${C.line}" stroke-opacity=".35"><path d="M${160} ${base - 30} l-8 6M${160} ${base - 44} l8 6"/></g>`;
      return s + ground(base + 4, 92) + scaleBar(388);
    },
    hoya: (c) => {
      const base = 346;
      let s = pot(150, base, 84, 40);
      [[-16, -60, 1], [6, -90, 1.1], [22, -50, .85]].forEach(([dx, h, sc], i) => {
        let vx = 150 + dx, vy = base;
        for (let k = 0; k < 4; k++) {
          vy -= Math.abs(h) / 4;
          const tilt = Math.sin(k * 1.2 + i) * 16;
          s += leaf(vx, vy + 14, (k % 2 ? 66 : -66) + tilt, 34 * sc, 17 * sc, 'oval', { fill: k % 2 ? C.leaf : C.leaf2 });
          s += `<path d="M${r2(vx)} ${r2(vy + 14)} v${-14}" stroke="${C.stem}" stroke-width="1.4"/>`;
        }
        s += `<g transform="translate(${r2(vx)} ${r2(vy)})">`;
        for (let k = 0; k < 7; k++) {
          s += `<circle cx="${r2(Math.cos(k * 0.9) * 6)}" cy="${r2(Math.sin(k * 0.9) * 6)}" r="3.4" fill="${C.bloom}" fill-opacity=".9" stroke="${C.line}" stroke-opacity=".4"/>`;
        }
        s += `<circle r="3" fill="${C.accent}"/></g>`;
      });
      return s + ground(base + 50, 100) + scaleBar(390);
    },
    anthurium: (c) => {
      const base = 352;
      let s = `<path d="M158 ${base} C150 ${base - 60} 168 ${base - 100} 162 ${base - 150}" fill="none" stroke="${C.stem}" stroke-width="2.4"/>`;
      s += leaf(150, base - 30, -62, 92, 42, 'broad', { fill: C.leaf });
      s += leaf(172, base - 76, 58, 88, 40, 'broad', { fill: C.leaf2 });
      const spathe = (x, y, rot, sc) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">
        <path d="M0 0 C-30 -14 -30 -52 0 -62 C30 -52 30 -14 0 0Z" fill="${C.accent}" fill-opacity=".9" stroke="${C.line}" stroke-opacity=".3"/>
        <path d="M0 -6 V-58" stroke="${C.bloom}" stroke-opacity=".5"/>
        <path d="M0 -10 C4 -26 4 -44 0 -58" stroke="${C.bloom}" stroke-opacity=".45" fill="none"/>
        <path d="M0 -30 h-14M0 -42 h-10M0 -30 h14M0 -42 h10" stroke="${C.bloom}" stroke-opacity=".25"/>
      </g>`;
      s += `<path d="M162 ${base - 148} C176 ${base - 158} 190 ${base - 168} 196 ${base - 178}" fill="none" stroke="${C.stem}" stroke-width="1.4"/>`;
      s += spathe(162, base - 152, 0, 1.05);
      s += spathe(196, base - 180, 14, .8);
      s += `<path d="M162 ${base - 140} V${base - 122}" stroke="${C.stem}" stroke-width="1.6"/>`;
      return s + ground(base + 4, 96) + scaleBar(388);
    },
    calathea: (c) => {
      const base = 354;
      let s = `<path d="M160 ${base} C156 ${base - 60} 164 ${base - 96} 160 ${base - 128}" fill="none" stroke="${C.stem}" stroke-width="2.2"/>`;
      const lf = (x, y, a, len, wid) => {
        let g = `<g transform="translate(${x} ${y}) rotate(${a})">
          <path d="${leafPath('oval', len, wid)}" fill="${C.leaf}" stroke="${C.line}" stroke-opacity=".45"/>
          <path d="M0 0 V${-len}" stroke="${C.accent}" stroke-opacity=".35" stroke-width="1"/>
          <g stroke="${C.accent}" stroke-opacity=".3">`;
        for (let k = 1; k < 5; k++) {
          const yy = -(len * k) / 5;
          g += `<path d="M0 ${r2(yy)} C${r2(wid * 0.4)} ${r2(yy - len * 0.05)} ${r2(wid * 0.7)} ${r2(yy - len * 0.1)} ${r2(wid * 0.8)} ${r2(yy - len * 0.16)}"/>`;
          g += `<path d="M0 ${r2(yy)} C${-r2(wid * 0.4)} ${r2(yy - len * 0.05)} ${-r2(wid * 0.7)} ${r2(yy - len * 0.1)} ${-r2(wid * 0.8)} ${r2(yy - len * 0.16)}"/>`;
        }
        return g + `</g></g>`;
      };
      s += lf(160, base - 120, -6, 116, 44);
      s += lf(160, base - 86, -54, 96, 36);
      s += lf(160, base - 76, 50, 88, 34);
      s += lf(160, base - 40, -82, 70, 28);
      s += `<path d="M160 ${base - 120} C170 ${base - 140} 178 ${base - 150} 182 ${base - 160}" fill="none" stroke="${C.stem}" stroke-width="1.2"/>`;
      s += flowerSpike(182, base - 158, 5, 10, 16, C.bloom);
      return s + ground(base + 4, 100) + scaleBar(388);
    },
    pachypodium: (c) => {
      const base = 352;
      let s = `<path d="M${138} ${base} C142 ${base - 60} 146 ${base - 100} 150 ${base - 128} L166 ${base - 128} C170 ${base - 100} 174 ${base - 60} 178 ${base}Z" fill="${C.leaf3}" stroke="${C.line}" stroke-opacity=".45"/>`;
      s += `<g stroke="${C.line}" stroke-opacity=".35">`;
      for (let i = 0; i < 10; i++) s += `<path d="M${152 + i} ${base - 20 - i * 10}l-6 -4M${164 - i * 0.4} ${base - 26 - i * 10}l6 -4"/>`;
      s += `</g>`;
      s += `<path d="M158 ${base - 128} v-40" stroke="${C.stem}" stroke-width="3"/>`;
      s += flowerStar(158, base - 174, 6, 24, C.bloom, C.accent, 0);
      s += leaf(150, base - 40, -70, 56, 22, 'oval', { fill: C.leaf });
      s += leaf(166, base - 52, 66, 50, 20, 'oval', { fill: C.leaf2 });
      return s + ground(base + 4, 88) + scaleBar(388);
    },
    selenicereus: (c) => {
      const base = 352;
      let s = `<path d="M120 ${base} C150 ${base - 40} 190 ${base - 30} 210 ${base - 70}" fill="none" stroke="${C.leaf2}" stroke-width="8" stroke-linecap="round"/>`;
      s += `<path d="M120 ${base} C150 ${base - 40} 190 ${base - 30} 210 ${base - 70}" fill="none" stroke="${C.line}" stroke-opacity=".25" stroke-width="1"/>`;
      s += `<path d="M150 ${base - 36} C160 ${base - 80} 176 ${base - 96} 186 ${base - 120}" fill="none" stroke="${C.leaf2}" stroke-width="5" stroke-linecap="round"/>`;
      s += `<g transform="translate(186 ${base - 132})">`;
      for (let i = 0; i < 18; i++) {
        s += `<g transform="rotate(${(360 / 18) * i})"><path d="${petal(48, 9)}" fill="${C.bloom}" fill-opacity=".93" stroke="${C.line}" stroke-opacity=".3" stroke-width=".6"/></g>`;
      }
      s += `<circle r="9" fill="${C.accent}" fill-opacity=".35"/>`;
      for (let i = 0; i < 10; i++) {
        s += `<line x1="0" y1="0" x2="${r2(Math.cos(i * 0.63) * 26)}" y2="${r2(Math.sin(i * 0.63) * 26)}" stroke="${C.accent}" stroke-opacity=".5"/>`;
      }
      s += `</g>`;
      s += `<g stroke="${C.line}" stroke-opacity=".3"><path d="M128 ${base - 6}l-8 -10M150 ${base - 20}l-4 -12M196 ${base - 50}l8 -8"/></g>`;
      return s + ground(base + 4, 110) + scaleBar(388);
    },
    angraecum: (c) => {
      const base = 348;
      let s = pot(152, base, 88, 42);
      s += `<path d="M152 ${base} C130 ${base - 70} 196 ${base - 110} 178 ${base - 176}" fill="none" stroke="${C.stem}" stroke-width="2"/>`;
      s += leaf(140, base - 6, -50, 80, 24, 'strap', { fill: C.leaf });
      s += leaf(164, base - 8, 44, 74, 22, 'strap', { fill: C.leaf2 });
      [[176, -176], [196, -150], [158, -138]].forEach(([x, y]) => {
        s += `<g transform="translate(${x} ${base + y}) rotate(196)">
          <path d="M0 0 C10 -8 12 -30 0 -46 C-12 -30 -10 -8 0 0Z" fill="${C.bloom}" fill-opacity=".92" stroke="${C.line}" stroke-opacity=".4"/>
          <path d="M0 -8 C3 -22 3 -34 0 -44" fill="none" stroke="${C.line}" stroke-opacity=".35"/>
          <circle cy="-4" r="3.4" fill="${C.accent}"/>
          <path d="M0 0 C-2 12 -6 22 -16 30" fill="none" stroke="${C.stem}" stroke-width="1.2"/>
        </g>`;
      });
      return s + ground(base + 50, 96) + scaleBar(392);
    },
    dracaena: (c) => {
      const base = 352;
      let s = `<path d="M160 ${base} C156 ${base - 70} 164 ${base - 120} 160 ${base - 170}" fill="none" stroke="${C.leaf3}" stroke-width="4"/>`;
      s += `<path d="M160 ${base - 120} C136 ${base - 130} 120 ${base - 148} 116 ${base - 168}" fill="none" stroke="${C.leaf3}" stroke-width="2.6"/>`;
      s += `<path d="M160 ${base - 150} C182 ${base - 160} 196 ${base - 174} 200 ${base - 192}" fill="none" stroke="${C.leaf3}" stroke-width="2.2"/>`;
      [[-72, 78], [-52, 86], [-30, 92], [-8, 94], [14, 88], [36, 80], [58, 70]].forEach(([a, l]) => {
        s += leaf(160, base - 170, a, l, 22, 'needle', { fill: C.leaf });
      });
      s += leaf(116, base - 168, -110, 66, 18, 'needle', { fill: C.leaf2 });
      s += leaf(200, base - 192, 58, 60, 16, 'needle', { fill: C.leaf2 });
      s += `<g stroke="${C.line}" stroke-opacity=".3"><path d="M160 ${base - 40}l-10 -6M160 ${base - 60}l10 -6M160 ${base - 80}l-8 -8"/></g>`;
      return s + ground(base + 4, 100) + scaleBar(388);
    },
    euphorbia: (c) => {
      const base = 350;
      let s = `<path d="M160 ${base} a56 56 0 1 1 .1 0Z" fill="${C.leaf2}" stroke="${C.line}" stroke-opacity=".45" transform="translate(0 -56)"/>`;
      s += `<g stroke="${C.line}" stroke-opacity=".3">`;
      for (let i = 0; i < 7; i++) {
        const a = (Math.PI * 2 * i) / 7;
        s += `<path d="M160 ${base - 56} L${r2(160 + Math.cos(a) * 54)} ${r2(base - 56 + Math.sin(a) * 54)}"/>`;
      }
      s += `</g>`;
      s += `<path d="M160 ${base - 108} v-16" stroke="${C.accent}" stroke-width="2"/>`;
      s += flowerStar(160, base - 130, 5, 16, C.bloom, C.accent, 10);
      return s + ground(base + 4, 80) + scaleBar(388);
    },
    mangave: (c) => {
      const base = 350;
      let s = '';
      for (let i = 0; i < 11; i++) {
        const a = -82 + i * 16.4;
        const l = 120 - Math.abs(5 - i) * 9;
        s += leaf(160, base, a, l, 24, 'needle', { fill: i % 2 ? C.leaf : C.leaf2 });
      }
      s += `<g stroke="${C.accent}" stroke-opacity=".45">`;
      for (let i = 0; i < 6; i++) {
        s += `<path d="M${160 - 50 + i * 20} ${base - 30} l6 -8M${160 - 40 + i * 18} ${base - 60} l6 -8"/>`;
      }
      s += `</g>`;
      return s + ground(base + 4, 92) + scaleBar(388);
    },
    asplenium: (c) => {
      const base = 350;
      let s = `<path d="M160 ${base} C150 ${base - 60} 166 ${base - 110} 160 ${base - 156}" fill="none" stroke="${C.stem}" stroke-width="2.4"/>`;
      const frond = (x, y, rot, len) => {
        let g = `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0 V${-len}" stroke="${C.line}" stroke-opacity=".4"/>`;
        for (let k = 1; k <= 9; k++) {
          const yy = -(len * k) / 10;
          const ww = 20 * (1 - k / 12);
          g += `<path d="M0 ${r2(yy)} C${-r2(ww)} ${r2(yy - 4)} ${-r2(ww)} ${r2(yy - 12)} ${-r2(ww * 0.3)} ${r2(yy - 16)} C${-r2(ww * 0.1)} ${r2(yy - 10)} 0 ${r2(yy - 6)} 0 ${r2(yy - 3)}Z" fill="${C.leaf}" stroke="${C.line}" stroke-opacity=".2"/>`;
          g += `<path d="M0 ${r2(yy)} C${r2(ww)} ${r2(yy - 4)} ${r2(ww)} ${r2(yy - 12)} ${r2(ww * 0.3)} ${r2(yy - 16)} C${r2(ww * 0.1)} ${r2(yy - 10)} 0 ${r2(yy - 6)} 0 ${r2(yy - 3)}Z" fill="${C.leaf2}" stroke="${C.line}" stroke-opacity=".2"/>`;
        }
        return g + '</g>';
      };
      s += frond(160, base - 140, -16, 100);
      s += frond(160, base - 120, -58, 92);
      s += frond(160, base - 110, 52, 96);
      s += frond(160, base - 60, -84, 74);
      s += frond(160, base - 50, 78, 70);
      return s + ground(base + 4, 100) + scaleBar(388);
    },
    paphiopedilum: (c) => {
      const base = 350;
      let s = pot(154, base, 84, 40);
      s += leaf(140, base - 6, -58, 72, 26, 'strap', { fill: C.leaf });
      s += leaf(168, base - 6, 52, 66, 24, 'strap', { fill: C.leaf2 });
      s += `<path d="M158 ${base - 10} C150 ${base - 60} 168 ${base - 92} 164 ${base - 128}" fill="none" stroke="${C.stem}" stroke-width="2"/>`;
      s += `<g transform="translate(164 ${base - 140})">
        <path d="M0 0 C-26 -6 -34 -30 -22 -44 C-8 -56 8 -56 22 -44 C34 -30 26 -6 0 0Z" fill="${C.bloom}" fill-opacity=".9" stroke="${C.line}" stroke-opacity=".4"/>
        <path d="M0 4 C-12 18 -6 30 0 34 C6 30 12 18 0 4Z" fill="${C.accent}" fill-opacity=".85"/>
        <path d="M-16 -34 C-6 -50 6 -50 16 -34" fill="none" stroke="${C.accent}" stroke-opacity=".7" stroke-width="2"/>
        <circle cy="-30" r="5" fill="${C.accent}"/>
      </g>`;
      return s + ground(base + 50, 96) + scaleBar(392);
    }
  };

  /* ---------------- public ---------------- */
  Sorin.specimenSVG = function (key, opts = {}) {
    const fn = SPECIES[key] || SPECIES.strelitzia;
    const bg = opts.bg ? `<rect width="320" height="400" fill="${opts.bg}"/>` : '';
    return `<svg viewBox="0 0 320 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgba(47,154,120,.9)"/>
          <stop offset="1" stop-color="rgba(18,74,58,.95)"/>
        </linearGradient>
      </defs>
      ${bg}${fn()}</svg>`;
  };

  Sorin.specimenKeys = Object.keys(SPECIES);
})();
