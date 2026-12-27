/* proportion-lab.html — Golden Ratio / Classical Order / span-to-height SVG
   elevation bench with four daylight presets and a running bench log. */

(() => {
  'use strict';
  const doc = document;
  const root = doc.querySelector('[data-lab]');
  if (!root) return;

  const svg = doc.querySelector('[data-svg]');
  const spanInput = doc.querySelector('[data-span]');
  const spanOut = doc.querySelector('[data-span-out]');
  const guidesBox = doc.querySelector('[data-guides]');
  const capEl = doc.querySelector('[data-board-cap]');
  const readEl = (k) => doc.querySelector(`[data-read="${k}"]`);

  const RULES = {
    golden: { label: 'Golden Section φ', caption: 'Golden Section φ — the whole height stands to one bay at 1 : 1.618. Set the span and every other dimension follows.', capD: 0.34, baseD: 0.30 },
    doric: { label: 'Doric 1:7', hD: 7, eD: 1.75, capD: 0.45, baseD: 0.28, caption: 'Doric — the stockiest order: column height 7 diameters, entablature 1.75, triglyphs set out in the frieze.' },
    ionic: { label: 'Ionic 1:9', hD: 9, eD: 1.9, capD: 0.42, baseD: 0.34, caption: 'Ionic — slender at 9 diameters, with volutes on the capital and a continuous frieze.' },
    corinthian: { label: 'Corinthian 1:10', hD: 10, eD: 2.0, capD: 0.58, baseD: 0.36, caption: 'Corinthian — the tallest order at 10 diameters, a bell capital and a dentilled cornice.' }
  };

  const LIGHTS = {
    dawn: { label: 'Dawn', alt: 12, az: -0.75, diffuse: false, sunX: 84, sunY: 128, r: 26, skyA: '#C7D5E8', skyB: '#F8FAFC', ring: '#1D4ED8', fill: '#F8FAFC' },
    noon: { label: 'Noon', alt: 64, az: 0, diffuse: false, sunX: 450, sunY: 50, r: 18, skyA: '#DDE5EF', skyB: '#F8FAFC', ring: '#DC2626', fill: '#F8FAFC' },
    dusk: { label: 'Dusk', alt: 8, az: 0.8, diffuse: false, sunX: 816, sunY: 132, r: 28, skyA: '#B8C3D4', skyB: '#E9EEF5', ring: '#DC2626', fill: '#DC2626' },
    overcast: { label: 'Overcast', alt: 30, az: 0, diffuse: true, sunX: 450, sunY: 70, r: 18, skyA: '#CFD8E3', skyB: '#EEF2F7', ring: '#64748B', fill: '#E2E8F0' }
  };

  const DEFAULTS = { rule: 'golden', span: 6.4, light: 'noon', guides: true };
  const state = Object.assign({}, DEFAULTS);

  const W = 900, HV = 560, GROUND = 498, BAYS = 5, COLN = 6;
  const n1 = (v) => Number(v).toFixed(1);

  function compute(ruleKey, S) {
    const R = RULES[ruleKey];
    let H, h, D, E, ped, stepH, hD;
    if (ruleKey === 'golden') {
      H = 1.6180339887 * S;
      h = 0.70 * H;
      E = 0.12 * H;
      ped = 0.11 * H;
      stepH = 0.07 * H;
      hD = 8.6;
      D = h / hD;
    } else {
      hD = R.hD;
      D = S / 3.25;
      h = R.hD * D;
      E = R.eD * D;
      ped = 0.55 * E;
      stepH = 0.4 * D;
      H = stepH + h + E + ped;
    }
    return { S, H, h, D, E, ped, stepH, hD, capD: R.capD, baseD: R.baseD, ratio: H / S, rule: R };
  }

  function daylight(ruleKey, S, lightKey) {
    const L = LIGHTS[lightKey];
    const base = 2.2 + 6.4 * Math.sin((L.alt * Math.PI) / 180) * (6.5 / S);
    return L.diffuse ? base * 0.85 : base;
  }

  /* ------------------------------------------------------------ drawing */

  function draw(c, L) {
    const k = Math.min((W - 96) / (BAYS * c.S + c.D), (GROUND - 44) / c.H);
    const wPx = (BAYS * c.S + c.D) * k;
    const hPx = c.H * k;
    const x0 = (W - wPx) / 2, x1 = x0 + wPx;
    const cxMid = W / 2;
    const baseY = GROUND;
    const stepPx = c.stepH * k, yStepTop = baseY - stepPx;
    const hColPx = c.h * k, EPx = c.E * k, pedPx = c.ped * k;
    const yColTop = yStepTop - hColPx;
    const yEntTop = yColTop - EPx;
    const yApex = yEntTop - pedPx;
    const Dpx = c.D * k;
    const capPx = c.capD * Dpx, basePx = c.baseD * Dpx;
    const colX = (i) => x0 + Dpx / 2 + i * c.S * k;
    const ruleKey = state.rule;

    /* --- sky, sun, paper grid --- */
    let art = `
      <defs>
        <linearGradient id="labSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${L.skyA}"/>
          <stop offset="1" stop-color="${L.skyB}"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${HV}" fill="url(#labSky)"/>
      <g stroke="#0F1115" stroke-opacity=".045" stroke-width="1">
        ${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 60}" y1="0" x2="${i * 60}" y2="${HV}"/>`).join('')}
        ${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${i * 56}" x2="${W}" y2="${i * 56}"/>`).join('')}
      </g>`;

    if (L.diffuse) {
      art += `<g fill="#CBD5E1" opacity=".85">
        <ellipse cx="180" cy="${Math.max(60, yApex * 0.5)}" rx="96" ry="20"/>
        <ellipse cx="330" cy="${Math.max(44, yApex * 0.35)}" rx="72" ry="15"/>
        <ellipse cx="660" cy="${Math.max(70, yApex * 0.55)}" rx="110" ry="22"/>
        <ellipse cx="790" cy="${Math.max(48, yApex * 0.38)}" rx="64" ry="14"/>
      </g>`;
    } else {
      let sx = L.sunX, sy = L.sunY;
      if (state.light === 'dawn') { sx = Math.max(44, x0 - 40); sy = Math.max(46, yApex - 46); }
      else if (state.light === 'dusk') { sx = Math.min(W - 44, x1 + 40); sy = Math.max(46, yApex - 46); }
      else if (state.light === 'noon') { sx = cxMid; sy = Math.max(34, yApex - 48); }
      const rays = Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return `<line x1="${(sx + Math.cos(a) * (L.r + 8)).toFixed(1)}" y1="${(sy + Math.sin(a) * (L.r + 8)).toFixed(1)}" x2="${(sx + Math.cos(a) * (L.r + 18)).toFixed(1)}" y2="${(sy + Math.sin(a) * (L.r + 18)).toFixed(1)}"/>`;
      }).join('');
      art += `<g stroke="${L.ring}" stroke-width="1.6" fill="none">
          <circle cx="${sx}" cy="${sy}" r="${L.r}" fill="${L.fill}"/>
          <circle cx="${sx}" cy="${sy}" r="${L.r + 6}" stroke-dasharray="2 6" opacity=".8"/>
          ${rays}
        </g>`;
    }

    /* --- stylobate steps --- */
    const sh3 = stepPx / 3;
    art += `<g fill="#E9EEF5" stroke="#0F1115" stroke-width="1.3">
      <rect x="${n1(x0 - 14)}" y="${n1(baseY - sh3)}" width="${n1(wPx + 28)}" height="${n1(sh3)}"/>
      <rect x="${n1(x0 - 7)}" y="${n1(baseY - sh3 * 2)}" width="${n1(wPx + 14)}" height="${n1(sh3)}"/>
      <rect x="${n1(x0)}" y="${n1(yStepTop)}" width="${n1(wPx)}" height="${n1(sh3)}"/>
    </g>
    <line x1="20" y1="${baseY}" x2="${W - 20}" y2="${baseY}" stroke="#0F1115" stroke-width="2"/>`;

    /* --- cast shadows --- */
    if (!L.diffuse) {
      const dir = L.az === 0 ? 1 : (L.az < 0 ? 1 : -1);
      const altRad = (L.alt * Math.PI) / 180;
      const lenPx = Math.min(hColPx * 1.05, (c.h / Math.tan(altRad)) * k * 0.32);
      const colHalf = Dpx * 0.42;
      let sh = '';
      for (let i = 0; i < COLN; i++) {
        const cx = colX(i);
        sh += `<polygon points="${n1(cx - colHalf)},${n1(yStepTop)} ${n1(cx + colHalf)},${n1(yStepTop)} ${n1(cx + colHalf + dir * lenPx)},${n1(baseY)} ${n1(cx - colHalf + dir * lenPx)},${n1(baseY)}"/>`;
      }
      art += `<g fill="#DC2626" opacity=".3">${sh}</g>`;
    }

    /* --- columns --- */
    const hb = Dpx * 0.46, ht = Dpx * 0.40;
    const ySb = yStepTop - basePx, ySt = yColTop + capPx;
    let cols = '';
    for (let i = 0; i < COLN; i++) {
      const cx = colX(i);
      const abH = Math.max(2.6, capPx * 0.26);
      const echTop = yColTop + abH;
      cols += `<g>`;
      // base
      cols += `<rect x="${n1(cx - Dpx / 2 - 2)}" y="${n1(yStepTop - basePx)}" width="${n1(Dpx + 4)}" height="${n1(basePx)}" fill="#E9EEF5" stroke="#0F1115" stroke-width="1.3"/>`;
      if (ruleKey === 'ionic' || ruleKey === 'corinthian') {
        cols += `<line x1="${n1(cx - Dpx / 2 - 3)}" y1="${n1(yStepTop - basePx - 1.5)}" x2="${n1(cx + Dpx / 2 + 3)}" y2="${n1(yStepTop - basePx - 1.5)}" stroke="#0F1115" stroke-width="2"/>`;
      }
      // shaft (slight taper / entasis)
      cols += `<polygon points="${n1(cx - hb)},${n1(ySb)} ${n1(cx + hb)},${n1(ySb)} ${n1(cx + ht)},${n1(ySt)} ${n1(cx - ht)},${n1(ySt)}" fill="#F8FAFC" stroke="#0F1115" stroke-width="1.4"/>`;
      cols += `<polygon points="${n1(cx + hb * 0.42)},${n1(ySb)} ${n1(cx + hb)},${n1(ySb)} ${n1(cx + ht)},${n1(ySt)} ${n1(cx + ht * 0.42)},${n1(ySt)}" fill="#0F1115" opacity=".07"/>`;
      [-0.42, 0, 0.42].forEach((t) => {
        cols += `<line x1="${n1(cx + t * ht * 1.5)}" y1="${n1(ySt + 8)}" x2="${n1(cx + t * hb * 1.5)}" y2="${n1(ySb - 8)}" stroke="#0F1115" stroke-opacity=".28" stroke-width="1"/>`;
      });
      // capital
      if (ruleKey === 'ionic') {
        const vr = Math.max(2.6, capPx * 0.34);
        cols += `<polygon points="${n1(cx - ht - 1)},${n1(ySt)} ${n1(cx + ht + 1)},${n1(ySt)} ${n1(cx + Dpx / 2 + 3)},${n1(echTop)} ${n1(cx - Dpx / 2 - 3)},${n1(echTop)}" fill="#E9EEF5" stroke="#0F1115" stroke-width="1.3"/>`;
        cols += `<circle cx="${n1(cx - Dpx / 2 + vr * 0.4)}" cy="${n1(yColTop + capPx * 0.62)}" r="${n1(vr)}" fill="#F8FAFC" stroke="#0F1115" stroke-width="1.3"/>`;
        cols += `<circle cx="${n1(cx + Dpx / 2 - vr * 0.4)}" cy="${n1(yColTop + capPx * 0.62)}" r="${n1(vr)}" fill="#F8FAFC" stroke="#0F1115" stroke-width="1.3"/>`;
        cols += `<rect x="${n1(cx - Dpx / 2 - 4)}" y="${n1(yColTop)}" width="${n1(Dpx + 8)}" height="${n1(abH)}" fill="#E9EEF5" stroke="#0F1115" stroke-width="1.3"/>`;
      } else if (ruleKey === 'corinthian') {
        cols += `<polygon points="${n1(cx - ht - 1)},${n1(ySt)} ${n1(cx + ht + 1)},${n1(ySt)} ${n1(cx + Dpx / 2 + 3)},${n1(echTop)} ${n1(cx - Dpx / 2 - 3)},${n1(echTop)}" fill="#E9EEF5" stroke="#0F1115" stroke-width="1.3"/>`;
        cols += `<path d="M${n1(cx - ht * 0.8)},${n1(ySt - 1)} Q${n1(cx - ht * 1.3)},${n1(ySt - capPx * 0.4)} ${n1(cx - ht * 0.4)},${n1(yColTop + capPx * 0.45)} M${n1(cx + ht * 0.8)},${n1(ySt - 1)} Q${n1(cx + ht * 1.3)},${n1(ySt - capPx * 0.4)} ${n1(cx + ht * 0.4)},${n1(yColTop + capPx * 0.45)} M${n1(cx)},${n1(ySt - 1)} L${n1(cx)},${n1(yColTop + capPx * 0.45)}" stroke="#0F1115" stroke-width="1.1" fill="none" opacity=".75"/>`;
        cols += `<rect x="${n1(cx - Dpx / 2 - 4)}" y="${n1(yColTop)}" width="${n1(Dpx + 8)}" height="${n1(abH)}" fill="#E9EEF5" stroke="#0F1115" stroke-width="1.3"/>`;
      } else {
        cols += `<polygon points="${n1(cx - ht - 1)},${n1(ySt)} ${n1(cx + ht + 1)},${n1(ySt)} ${n1(cx + Dpx / 2 + 2)},${n1(echTop)} ${n1(cx - Dpx / 2 - 2)},${n1(echTop)}" fill="#E9EEF5" stroke="#0F1115" stroke-width="1.3"/>`;
        cols += `<rect x="${n1(cx - Dpx / 2 - 4)}" y="${n1(yColTop)}" width="${n1(Dpx + 8)}" height="${n1(abH)}" fill="#E9EEF5" stroke="#0F1115" stroke-width="1.3"/>`;
      }
      cols += `</g>`;
    }
    art += cols;

    /* --- entablature --- */
    const ext = Dpx / 2 + 8;
    const ex0 = x0 - ext, ex1 = x1 + ext, ew = ex1 - ex0;
    art += `<rect x="${n1(ex0)}" y="${n1(yEntTop)}" width="${n1(ew)}" height="${n1(EPx)}" fill="#E9EEF5" stroke="#0F1115" stroke-width="1.7"/>`;
    art += `<line x1="${n1(ex0)}" y1="${n1(yEntTop + EPx * 0.32)}" x2="${n1(ex1)}" y2="${n1(yEntTop + EPx * 0.32)}" stroke="#0F1115" stroke-width="1.2"/>`;
    art += `<line x1="${n1(ex0)}" y1="${n1(yEntTop + EPx * 0.7)}" x2="${n1(ex1)}" y2="${n1(yEntTop + EPx * 0.7)}" stroke="#0F1115" stroke-width="1.2"/>`;
    art += `<line x1="${n1(ex0)}" y1="${n1(yEntTop + EPx * 0.1)}" x2="${n1(ex1)}" y2="${n1(yEntTop + EPx * 0.1)}" stroke="#0F1115" stroke-width="1.2"/>`;

    if (ruleKey === 'doric') {
      const spacing = (c.S * k) / 2;
      const count = Math.max(4, Math.floor((ew - 16) / spacing));
      const start = ex0 + (ew - (count - 1) * spacing) / 2;
      let tri = '';
      for (let i = 0; i < count; i++) {
        const tx = start + i * spacing;
        tri += `<rect x="${n1(tx - 5)}" y="${n1(yEntTop + EPx * 0.38)}" width="10" height="${n1(EPx * 0.26)}"/>`;
      }
      art += `<g fill="#0F1115" opacity=".86">${tri}</g>`;
    } else if (ruleKey === 'ionic') {
      const step = Math.max(6, Dpx * 0.32);
      let d = '';
      for (let tx = ex0 + 8; tx < ex1 - 8; tx += step) {
        d += `<rect x="${n1(tx)}" y="${n1(yEntTop + EPx * 0.12)}" width="3" height="${n1(EPx * 0.12)}"/>`;
      }
      art += `<g fill="#0F1115" opacity=".7">${d}</g>`;
      art += `<line x1="${n1(ex0 + 8)}" y1="${n1(yEntTop + EPx * 0.54)}" x2="${n1(ex1 - 8)}" y2="${n1(yEntTop + EPx * 0.54)}" stroke="#0F1115" stroke-width="1" stroke-dasharray="10 6" opacity=".55"/>`;
    } else if (ruleKey === 'corinthian') {
      const step = Math.max(5, Dpx * 0.26);
      let d = '';
      for (let tx = ex0 + 8; tx < ex1 - 8; tx += step) {
        d += `<rect x="${n1(tx)}" y="${n1(yEntTop + EPx * 0.12)}" width="3" height="${n1(EPx * 0.12)}"/>`;
      }
      art += `<g fill="#0F1115" opacity=".7">${d}</g>`;
      const sp = (c.S * k) / 2;
      let roses = '';
      for (let rx = ex0 + sp / 2; rx < ex1 - 6; rx += sp) {
        roses += `<circle cx="${n1(rx)}" cy="${n1(yEntTop + EPx * 0.51)}" r="${n1(Math.min(5, EPx * 0.1))}" fill="none" stroke="#0F1115" stroke-width="1.2"/>`;
      }
      art += `<g opacity=".7">${roses}</g>`;
    } else {
      art += `<line x1="${n1(ex0 + 6)}" y1="${n1(yEntTop + EPx * 0.51)}" x2="${n1(ex1 - 6)}" y2="${n1(yEntTop + EPx * 0.51)}" stroke="#0F1115" stroke-width="1" opacity=".5"/>`;
    }

    /* --- pediment --- */
    const px0 = ex0 - 10, px1 = ex1 + 10;
    art += `<polygon points="${n1(px0)},${n1(yEntTop)} ${n1(px1)},${n1(yEntTop)} ${n1(cxMid)},${n1(yApex)}" fill="#E9EEF5" stroke="#0F1115" stroke-width="1.8"/>`;
    art += `<polygon points="${n1(px0 + (cxMid - px0) * 0.2)},${n1(yEntTop - pedPx * 0.14)} ${n1(px1 - (px1 - cxMid) * 0.2)},${n1(yEntTop - pedPx * 0.14)} ${n1(cxMid)},${n1(yApex + pedPx * 0.28)}" fill="none" stroke="#0F1115" stroke-width="1.1" opacity=".5"/>`;
    const ocR = Math.max(5, pedPx * 0.15);
    art += `<circle cx="${n1(cxMid)}" cy="${n1(yEntTop - pedPx * 0.44)}" r="${n1(ocR)}" fill="#F8FAFC" stroke="#DC2626" stroke-width="2"/>`;
    art += `<circle cx="${n1(cxMid)}" cy="${n1(yEntTop - pedPx * 0.44)}" r="${n1(ocR * 0.35)}" fill="#DC2626"/>`;

    /* --- guides --- */
    if (state.guides) {
      let g = '';
      // bay span S
      const gx0 = colX(0), gx1 = colX(1), gy = baseY + 22;
      g += `<g stroke="#DC2626" stroke-width="1.3">
        <line x1="${n1(gx0)}" y1="${n1(gy)}" x2="${n1(gx1)}" y2="${n1(gy)}"/>
        <line x1="${n1(gx0)}" y1="${n1(gy - 5)}" x2="${n1(gx0)}" y2="${n1(gy + 5)}"/>
        <line x1="${n1(gx1)}" y1="${n1(gy - 5)}" x2="${n1(gx1)}" y2="${n1(gy + 5)}"/>
      </g>
      <text x="${n1((gx0 + gx1) / 2)}" y="${n1(gy - 6)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="1" fill="#DC2626">S ${c.S.toFixed(2)} m</text>`;
      // portico height H
      const hx = Math.min(W - 24, x1 + ext + 26);
      g += `<g stroke="#1D4ED8" stroke-width="1.3">
        <line x1="${n1(hx)}" y1="${n1(yApex)}" x2="${n1(hx)}" y2="${n1(baseY)}"/>
        <line x1="${n1(hx - 5)}" y1="${n1(yApex)}" x2="${n1(hx + 5)}" y2="${n1(yApex)}"/>
        <line x1="${n1(hx - 5)}" y1="${n1(baseY)}" x2="${n1(hx + 5)}" y2="${n1(baseY)}"/>
      </g>
      <text x="${n1(hx + 13)}" y="${n1((yApex + baseY) / 2)}" text-anchor="middle" transform="rotate(90 ${n1(hx + 13)} ${n1((yApex + baseY) / 2)})" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="1" fill="#1D4ED8">H ${c.H.toFixed(2)} m</text>`;
      // column height h
      const hxc = Math.max(14, x0 - 22);
      g += `<g stroke="#1D4ED8" stroke-width="1.2">
        <line x1="${n1(hxc)}" y1="${n1(yColTop)}" x2="${n1(hxc)}" y2="${n1(yStepTop)}"/>
        <line x1="${n1(hxc - 4)}" y1="${n1(yColTop)}" x2="${n1(hxc + 4)}" y2="${n1(yColTop)}"/>
        <line x1="${n1(hxc - 4)}" y1="${n1(yStepTop)}" x2="${n1(hxc + 4)}" y2="${n1(yStepTop)}"/>
      </g>
      <text x="${n1(hxc - 6)}" y="${n1((yColTop + yStepTop) / 2)}" text-anchor="middle" transform="rotate(-90 ${n1(hxc - 6)} ${n1((yColTop + yStepTop) / 2)})" font-family="IBM Plex Mono, monospace" font-size="9" letter-spacing="1" fill="#1D4ED8">h ${c.h.toFixed(2)} m</text>`;
      // golden rectangle across one bay
      if (ruleKey === 'golden') {
        const rx = colX(1);
        g += `<rect x="${n1(rx)}" y="${n1(yApex)}" width="${n1(c.S * k)}" height="${n1(hPx)}" fill="none" stroke="#1D4ED8" stroke-width="1.6" stroke-dasharray="6 5" opacity=".85"/>`;
        g += `<rect x="${n1(rx + 4)}" y="${n1(yApex + 4)}" width="70" height="17" fill="#F8FAFC" opacity=".82"/>`;
        g += `<text x="${n1(rx + 8)}" y="${n1(yApex + 16)}" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.4" fill="#1D4ED8">φ ${c.ratio.toFixed(3)}</text>`;
      }
      art += `<g data-guides-group>${g}</g>`;
    }

    /* --- scale bar + sheet note --- */
    const sbLen = 5 * k;
    art += `<g transform="translate(26 ${baseY + 36})" font-family="IBM Plex Mono, monospace" font-size="8" fill="#0F1115">
      <line x1="0" y1="0" x2="${n1(sbLen)}" y2="0" stroke="#0F1115" stroke-width="1.4"/>
      <line x1="0" y1="-4" x2="0" y2="4" stroke="#0F1115" stroke-width="1.2"/>
      <line x1="${n1(sbLen / 2)}" y1="-4" x2="${n1(sbLen / 2)}" y2="4" stroke="#0F1115" stroke-width="1.2"/>
      <line x1="${n1(sbLen)}" y1="-4" x2="${n1(sbLen)}" y2="4" stroke="#0F1115" stroke-width="1.2"/>
      <text x="0" y="-8">0</text><text x="${n1(sbLen / 2)}" y="-8" text-anchor="middle">2.5</text><text x="${n1(sbLen)}" y="-8" text-anchor="end">5 m</text>
    </g>
    <text x="${W - 24}" y="${HV - 12}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="8.5" letter-spacing="1.6" fill="#0F1115" opacity=".55">WEST PORTICO · THORNLEIGH COURT · 1:150</text>`;

    return art;
  }

  /* ------------------------------------------------------------ readouts */

  function setRead(key, val) {
    const el = readEl(key);
    if (el) el.textContent = val;
  }

  function render() {
    const c = compute(state.rule, state.span);
    const L = LIGHTS[state.light];
    const df = daylight(state.rule, state.span, state.light);

    root.dataset.rule = state.rule;
    root.dataset.light = state.light;
    svg.innerHTML = draw(c, L);
    svg.setAttribute('data-ratio', c.ratio.toFixed(3));
    svg.setAttribute('data-height', c.H.toFixed(2));
    svg.setAttribute('data-rule', state.rule);
    svg.setAttribute('data-light', state.light);

    setRead('rule', c.rule.label);
    setRead('span', `${c.S.toFixed(2)} m`);
    setRead('diameter', `${c.D.toFixed(2)} m`);
    setRead('column', `${c.h.toFixed(2)} m · 1:${c.hD.toFixed(1)}`);
    setRead('entablature', `${c.E.toFixed(2)} m`);
    setRead('height', `${c.H.toFixed(2)} m`);
    setRead('ratio', `${c.ratio.toFixed(3)} : 1`);
    setRead('daylight', `${df.toFixed(1)}%`);
    setRead('sun', `${L.alt}° · ${L.label}`);
    if (capEl) capEl.textContent = c.rule.caption;
    if (spanOut) spanOut.textContent = `${c.S.toFixed(2)} m`;
    if (spanInput) spanInput.style.setProperty('--pos', `${((c.S - 4) / 8) * 100}%`);
    svg.setAttribute('aria-label', `${c.rule.label} portico elevation: bay span ${c.S.toFixed(2)} metres, height ${c.H.toFixed(2)} metres, ${L.label} daylight ${df.toFixed(1)} percent.`);
  }

  /* -------------------------------------------------------------- events */

  doc.querySelectorAll('[data-rule]').forEach((btn) => {
    if (btn === root) return;
    if (btn.tagName !== 'BUTTON') return;
    btn.addEventListener('click', () => {
      state.rule = btn.dataset.rule;
      doc.querySelectorAll('button[data-rule]').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      render();
    });
  });

  if (spanInput) {
    spanInput.addEventListener('input', () => {
      state.span = parseFloat(spanInput.value);
      render();
    });
  }

  doc.querySelectorAll('[data-light-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.light = btn.dataset.lightOpt;
      doc.querySelectorAll('[data-light-opt]').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      render();
    });
  });

  if (guidesBox) {
    guidesBox.addEventListener('change', () => {
      state.guides = guidesBox.checked;
      render();
    });
  }

  const resetBtn = doc.querySelector('[data-reset]');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      Object.assign(state, DEFAULTS);
      doc.querySelectorAll('button[data-rule]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.rule === DEFAULTS.rule ? 'true' : 'false'));
      doc.querySelectorAll('[data-light-opt]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lightOpt === DEFAULTS.light ? 'true' : 'false'));
      if (spanInput) spanInput.value = String(DEFAULTS.span);
      if (guidesBox) guidesBox.checked = DEFAULTS.guides;
      render();
    });
  }

  /* ------------------------------------------------------------ bench log */

  const noteEl = doc.querySelector('[data-note]');
  const logEl = doc.querySelector('[data-log]');
  const logCount = doc.querySelector('[data-log-count]');
  const logEmpty = doc.querySelector('[data-log-empty]');
  const addBtn = doc.querySelector('[data-log-add]');
  const clearBtn = doc.querySelector('[data-log-clear]');

  function updateLog() {
    const n = logEl ? logEl.children.length : 0;
    if (logCount) logCount.textContent = String(n);
    if (logEmpty) logEmpty.hidden = n > 0;
  }

  if (addBtn && logEl) {
    addBtn.addEventListener('click', () => {
      const c = compute(state.rule, state.span);
      const L = LIGHTS[state.light];
      const df = daylight(state.rule, state.span, state.light);
      const note = (noteEl && noteEl.value || '').trim();
      const li = doc.createElement('li');
      const snap = doc.createElement('span');
      snap.className = 'bench__snap';
      snap.textContent = `${c.rule.label} · S ${c.S.toFixed(2)} m · H ${c.H.toFixed(2)} m · ${L.label} ${df.toFixed(1)}%`;
      li.appendChild(snap);
      if (note) {
        const em = doc.createElement('em');
        em.textContent = note;
        li.appendChild(em);
      }
      logEl.appendChild(li);
      while (logEl.children.length > 8) logEl.removeChild(logEl.firstElementChild);
      if (noteEl) noteEl.value = '';
      updateLog();
    });
  }
  if (clearBtn && logEl) {
    clearBtn.addEventListener('click', () => {
      logEl.innerHTML = '';
      updateLog();
    });
  }

  updateLog();
  render();

  window.VanceLab = {
    state, compute, daylight, render,
    get readings() {
      const c = compute(state.rule, state.span);
      return { ratio: c.ratio, height: c.H, column: c.h, diameter: c.D, daylight: daylight(state.rule, state.span, state.light) };
    }
  };
})();
