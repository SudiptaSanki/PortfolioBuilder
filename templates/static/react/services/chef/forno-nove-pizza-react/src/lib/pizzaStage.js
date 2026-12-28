// Forno Nove — procedural Three.js pizza stage.
//
// One factory powers both WebGL canvases on the page:
//   • hero    — low, cinematic angle, slow turntable, pointer parallax, embers
//   • builder — higher three-quarter angle, drop-in topping animations, live char swap
//
// Everything is generated in code: crust textures with leopard blisters, dough,
// sauce, cheese, nduja, basil leaves, truffle-honey drizzle, parmigiano shavings,
// the volcanic stone slab, the ember ring and the rising embers. No external assets.

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function easeOutBounce(x) {
  const n1 = 7.5625;
  const d1 = 2.75;
  if (x < 1 / d1) return n1 * x * x;
  if (x < 2 / d1) return n1 * (x -= 1.5 / d1) * x + 0.75;
  if (x < 2.5 / d1) return n1 * (x -= 2.25 / d1) * x + 0.9375;
  return n1 * (x -= 2.625 / d1) * x + 0.984375;
}

function easeInCubic(x) {
  return x * x * x;
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function canvasTexture(w, h, draw, { repeatX = false } = {}) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeatX) tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function normalizeUV(geo) {
  geo.computeBoundingBox();
  const min = geo.boundingBox.min;
  const max = geo.boundingBox.max;
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const dx = max.x - min.x || 1;
  const dy = max.y - min.y || 1;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) - min.x) / dx, (pos.getY(i) - min.y) / dy);
  }
  uv.needsUpdate = true;
  return geo;
}

/* ------------------------------------------------------------------ textures */

function crustTexture(mode) {
  const extra = mode === 'extra';
  const rnd = mulberry32(7); // same seed for both modes, so char simply deepens in place
  return canvasTexture(
    1024,
    256,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      if (extra) {
        g.addColorStop(0, '#53230D');
        g.addColorStop(0.28, '#733815');
        g.addColorStop(0.55, '#8E4A1D');
        g.addColorStop(1, '#451B08');
      } else {
        g.addColorStop(0, '#824419');
        g.addColorStop(0.28, '#AE6A2E');
        g.addColorStop(0.55, '#BE7D3A');
        g.addColorStop(1, '#763B14');
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // flour clouds
      for (let i = 0; i < 90; i++) {
        const x = rnd() * w;
        const y = rnd() * h;
        const r = 8 + rnd() * 46;
        const fg = ctx.createRadialGradient(x, y, 0, x, y, r);
        const a = 0.05 + rnd() * 0.1;
        fg.addColorStop(0, `rgba(250,232,200,${a})`);
        fg.addColorStop(1, 'rgba(250,232,200,0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.ellipse(x, y, r, r * (0.35 + rnd() * 0.4), 0, 0, TAU);
        ctx.fill();
      }

      // blisters / leopard spots (drawn with wrap copies so the seam stays invisible)
      const count = extra ? 118 : 52;
      for (let i = 0; i < count; i++) {
        const bx = rnd() * w;
        const by = h * (0.16 + rnd() * 0.68);
        const br = extra ? 5 + rnd() * 15 : 3 + rnd() * 11;
        const rot = rnd() * 3;
        const squash = 0.55 + rnd() * 0.5;
        for (const off of [-w, 0, w]) {
          const x = bx + off;
          const halo = ctx.createRadialGradient(x, by, 0, x, by, br * 1.9);
          halo.addColorStop(0, extra ? 'rgba(86,36,11,0.72)' : 'rgba(150,80,32,0.5)');
          halo.addColorStop(1, 'rgba(120,60,20,0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.ellipse(x, by, br * 1.9, br * 1.35, rot, 0, TAU);
          ctx.fill();

          ctx.fillStyle = extra ? 'rgba(16,7,3,0.96)' : 'rgba(42,20,9,0.9)';
          ctx.beginPath();
          ctx.ellipse(x, by, br, br * squash, rot, 0, TAU);
          ctx.fill();
          if (rnd() > 0.4) {
            ctx.fillStyle = extra ? 'rgba(9,4,2,0.92)' : 'rgba(30,14,6,0.8)';
            ctx.beginPath();
            ctx.arc(x + (rnd() - 0.5) * br * 1.5, by + (rnd() - 0.5) * br * 0.9, br * (0.25 + rnd() * 0.35), 0, TAU);
            ctx.fill();
          }
        }
      }

      // fine char speckles
      for (let i = 0; i < (extra ? 190 : 70); i++) {
        ctx.fillStyle = extra ? 'rgba(20,9,4,0.65)' : 'rgba(30,14,6,0.5)';
        ctx.beginPath();
        ctx.arc(rnd() * w, rnd() * h, 1 + rnd() * 2.4, 0, TAU);
        ctx.fill();
      }
    },
    { repeatX: true }
  );
}

function doughTexture() {
  const rnd = mulberry32(11);
  return canvasTexture(512, 512, (ctx, w, h) => {
    const cx = w / 2;
    const cy = h / 2;
    const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 250);
    g.addColorStop(0, '#EFD9B2');
    g.addColorStop(0.6, '#EAD0A2');
    g.addColorStop(0.84, '#DDB883');
    g.addColorStop(1, '#C89255');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = `rgba(252,244,228,${0.05 + rnd() * 0.14})`;
      ctx.beginPath();
      ctx.arc(rnd() * w, rnd() * h, 1 + rnd() * 5, 0, TAU);
      ctx.fill();
    }
    for (let i = 0; i < 26; i++) {
      const a = rnd() * TAU;
      const rr = rnd() * 190;
      const x = cx + Math.cos(a) * rr;
      const y = cy + Math.sin(a) * rr;
      const r = 8 + rnd() * 20;
      const dg = ctx.createRadialGradient(x, y, 0, x, y, r);
      dg.addColorStop(0, 'rgba(180,130,74,0.18)');
      dg.addColorStop(1, 'rgba(180,130,74,0)');
      ctx.fillStyle = dg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  });
}

function sauceTexture() {
  const rnd = mulberry32(23);
  return canvasTexture(512, 512, (ctx, w, h) => {
    const cx = 256;
    const cy = 256;
    const R = 236;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#A62F16';
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.92, 0, TAU);
    ctx.fill();
    for (let i = 0; i < 44; i++) {
      const a = (i / 44) * TAU;
      const rr = R * (0.88 + rnd() * 0.08);
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 9 + rnd() * 14, 0, TAU);
      ctx.fill();
    }
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.985, 0, TAU);
    ctx.clip();
    for (let i = 0; i < 130; i++) {
      const a = rnd() * TAU;
      const rr = Math.sqrt(rnd()) * R * 0.94;
      const x = cx + Math.cos(a) * rr;
      const y = cy + Math.sin(a) * rr;
      const r = 10 + rnd() * 44;
      const col = rnd() > 0.5 ? 'rgba(140,39,18,0.5)' : rnd() > 0.5 ? 'rgba(200,74,34,0.45)' : 'rgba(112,26,12,0.4)';
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, col);
      rg.addColorStop(1, 'rgba(140,39,18,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (let i = 0; i < 70; i++) {
      const a = rnd() * TAU;
      const rr = Math.sqrt(rnd()) * R * 0.9;
      ctx.fillStyle = 'rgba(70,18,8,0.5)';
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 1.2 + rnd() * 2.6, 0, TAU);
      ctx.fill();
    }
    for (let i = 0; i < 30; i++) {
      const a = rnd() * TAU;
      const rr = Math.sqrt(rnd()) * R * 0.8;
      ctx.fillStyle = 'rgba(255,170,110,0.22)';
      ctx.beginPath();
      ctx.ellipse(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 4 + rnd() * 10, 1.5 + rnd() * 3, rnd() * 3, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  });
}

function cheeseTexture() {
  const rnd = mulberry32(31);
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#F8EACA';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 52; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      const r = 8 + rnd() * 30;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rnd() > 0.42 ? 'rgba(228,180,110,0.58)' : 'rgba(255,250,236,0.8)');
      g.addColorStop(1, 'rgba(244,220,176,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    for (let i = 0; i < 70; i++) {
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(206,150,82,0.4)' : 'rgba(255,244,214,0.5)';
      ctx.beginPath();
      ctx.arc(rnd() * w, rnd() * h, 1 + rnd() * 2.5, 0, TAU);
      ctx.fill();
    }
  });
}

function ndujaTexture() {
  const rnd = mulberry32(37);
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#B93A12';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      const r = 6 + rnd() * 22;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rnd() > 0.5 ? 'rgba(220,82,24,0.65)' : 'rgba(120,26,8,0.6)');
      g.addColorStop(1, 'rgba(160,40,12,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (let i = 0; i < 130; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      ctx.fillStyle = rnd() > 0.55 ? 'rgba(248,176,64,0.9)' : 'rgba(90,16,4,0.85)';
      ctx.beginPath();
      ctx.ellipse(x, y, 1.2 + rnd() * 2.6, 0.8 + rnd() * 1.5, rnd() * 3, 0, TAU);
      ctx.fill();
    }
  });
}

function leafTexture() {
  const rnd = mulberry32(43);
  return canvasTexture(128, 64, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#2E8B44');
    g.addColorStop(0.55, '#1F7A35');
    g.addColorStop(0.84, '#185C29');
    g.addColorStop(1, '#3B1E0C');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(86,160,84,0.35)' : 'rgba(14,70,30,0.4)';
      ctx.beginPath();
      ctx.ellipse(rnd() * w, rnd() * h, 3 + rnd() * 9, 2 + rnd() * 4, rnd() * 3, 0, TAU);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(168,214,132,0.8)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(4, h / 2);
    ctx.lineTo(w - 4, h / 2);
    ctx.stroke();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(150,200,120,0.5)';
    for (let i = 1; i < 7; i++) {
      const x = 10 + (i * (w - 20)) / 7;
      ctx.beginPath();
      ctx.moveTo(x, h / 2);
      ctx.lineTo(x + 11, h * 0.16);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, h / 2);
      ctx.lineTo(x + 11, h * 0.84);
      ctx.stroke();
    }
    const cg = ctx.createLinearGradient(w * 0.76, 0, w, 0);
    cg.addColorStop(0, 'rgba(20,10,5,0)');
    cg.addColorStop(1, 'rgba(16,8,4,0.88)');
    ctx.fillStyle = cg;
    ctx.fillRect(w * 0.76, 0, w * 0.24, h);
  });
}

function stoneTexture() {
  const rnd = mulberry32(41);
  return canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#191614';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      const c = rnd() > 0.55 ? '44,40,37' : rnd() > 0.5 ? '12,10,9' : '62,55,48';
      ctx.fillStyle = `rgba(${c},${0.12 + rnd() * 0.3})`;
      ctx.beginPath();
      ctx.arc(rnd() * w, rnd() * h, 1 + rnd() * 6, 0, TAU);
      ctx.fill();
    }
    const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 250);
    g.addColorStop(0, 'rgba(234,88,12,0.14)');
    g.addColorStop(0.6, 'rgba(234,88,12,0.03)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

function shadowTexture() {
  return canvasTexture(256, 256, (ctx) => {
    const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 126);
    g.addColorStop(0, 'rgba(0,0,0,0.8)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.46)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.clearRect(0, 0, 256, 256);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  });
}

function emberTexture() {
  const c = makeCanvas(64, 64);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,220,160,0.9)');
  g.addColorStop(0.6, 'rgba(255,120,30,0.35)');
  g.addColorStop(1, 'rgba(255,80,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ------------------------------------------------------------------ geometry */

function scatter(seed, n, rMin, rMax, sizeMin, sizeMax) {
  const rnd = mulberry32(seed);
  const arr = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rnd() * 1.05;
    const rr = rMin + Math.sqrt(rnd()) * (rMax - rMin);
    arr.push({ x: Math.cos(a) * rr, z: Math.sin(a) * rr, r: sizeMin + rnd() * (sizeMax - sizeMin), ry: rnd() * Math.PI });
  }
  return arr;
}

function leafGeometry(size) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.3, 0.3, 0.7, 0.3, 1.0, 0.03);
  s.bezierCurveTo(0.7, -0.26, 0.3, -0.26, 0, 0);
  const g = new THREE.ShapeGeometry(s, 10);
  normalizeUV(g);
  g.rotateX(-Math.PI / 2);
  g.scale(size, 1, size);
  g.translate(-0.5 * size, 0, 0);
  return g;
}

function buildTopping(id, mats) {
  const group = new THREE.Group();
  const pieces = [];
  const add = (geo, mat, delay = 0) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    group.add(mesh);
    pieces.push({ mesh, delay });
  };

  if (id === 'sanmarzano') {
    const disc = new THREE.CircleGeometry(0.95, 72);
    disc.rotateX(-Math.PI / 2);
    disc.translate(0, 0.058, 0);
    add(disc, mats.sauce, 0);
    const rnd = mulberry32(55);
    for (let c = 0; c < 3; c++) {
      const geos = [];
      for (let k = 0; k < 4; k++) {
        const a = rnd() * TAU;
        const rr = 0.22 + rnd() * 0.52;
        const g = new THREE.SphereGeometry(0.055 + rnd() * 0.04, 10, 7);
        g.scale(1.35, 0.42, 1.0);
        g.rotateY(rnd() * 3);
        g.translate(Math.cos(a) * rr, 0.075, Math.sin(a) * rr);
        geos.push(g);
      }
      add(mergeGeometries(geos, false), mats.tomato, 0.07 + c * 0.08);
    }
    return { group, pieces };
  }

  if (id === 'fiordilatte') {
    const specs = scatter(61, 16, 0.14, 0.66, 0.105, 0.185);
    for (let c = 0; c < 4; c++) {
      const geos = specs
        .filter((_, i) => i % 4 === c)
        .map((s) => {
          const g = new THREE.SphereGeometry(s.r, 14, 10);
          g.scale(1.32, 0.3, 0.95);
          g.rotateY(s.ry);
          g.translate(s.x, 0.08, s.z);
          return g;
        });
      add(mergeGeometries(geos, false), mats.cheese, c * 0.09);
    }
    return { group, pieces };
  }

  if (id === 'burrata') {
    const spots = [
      { x: -0.3, z: 0.14, r: 0.24, ry: 0.4 },
      { x: 0.33, z: -0.07, r: 0.22, ry: 2.1 },
      { x: 0.02, z: 0.4, r: 0.17, ry: 1.2 },
      { x: -0.06, z: -0.25, r: 0.185, ry: 2.9 }
    ];
    spots.forEach((s, i) => {
      const g = new THREE.SphereGeometry(s.r, 20, 14);
      g.scale(1.28, 0.72, 1.05);
      g.rotateY(s.ry);
      g.translate(s.x, 0.115, s.z);
      add(g, mats.burrata, i * 0.09);
    });
    return { group, pieces };
  }

  if (id === 'nduja') {
    const specs = scatter(71, 12, 0.16, 0.68, 0.08, 0.13);
    for (let c = 0; c < 3; c++) {
      const geos = specs
        .filter((_, i) => i % 3 === c)
        .map((s) => {
          const g = new THREE.SphereGeometry(s.r, 12, 8);
          g.scale(1.25, 0.42, 1.0);
          g.rotateY(s.ry);
          g.translate(s.x, 0.088, s.z);
          return g;
        });
      add(mergeGeometries(geos, false), mats.nduja, c * 0.1);
    }
    return { group, pieces };
  }

  if (id === 'basil') {
    const rnd = mulberry32(83);
    const placed = [];
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * TAU + rnd() * 0.9;
      const rr = 0.15 + rnd() * 0.52;
      const size = 0.25 + rnd() * 0.1;
      const g = leafGeometry(size);
      g.rotateY(a + rnd() * 1.4);
      g.translate(Math.cos(a) * rr, 0.128 + (i % 3) * 0.007, Math.sin(a) * rr);
      placed.push(g);
    }
    for (let c = 0; c < 3; c++) {
      add(mergeGeometries(placed.filter((_, i) => i % 3 === c), false), mats.basil, c * 0.11);
    }
    return { group, pieces };
  }

  if (id === 'honey') {
    const curves = [
      [[-0.7, -0.1], [-0.44, 0.26], [-0.16, -0.18], [0.12, 0.27], [0.4, -0.12], [0.66, 0.2]],
      [[-0.5, -0.42], [-0.2, -0.1], [0.1, -0.42], [0.38, -0.06], [0.6, -0.34]]
    ];
    curves.forEach((pts, i) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0.146, z)));
      const tube = new THREE.TubeGeometry(curve, 56, 0.021, 6, false);
      add(tube, mats.honey, i * 0.1);
    });
    const rnd = mulberry32(97);
    const flakes = [];
    for (let i = 0; i < 8; i++) {
      const a = rnd() * TAU;
      const rr = 0.15 + rnd() * 0.56;
      const g = new THREE.CircleGeometry(0.028 + rnd() * 0.02, 5);
      g.rotateX(-Math.PI / 2);
      g.rotateY(rnd() * 3);
      g.translate(Math.cos(a) * rr, 0.152, Math.sin(a) * rr);
      flakes.push(g);
    }
    add(mergeGeometries(flakes, false), mats.truffle, 0.22);
    return { group, pieces };
  }

  if (id === 'parmigiano') {
    const rnd = mulberry32(103);
    const geos = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU + rnd() * 0.8;
      const rr = 0.12 + Math.sqrt(rnd()) * 0.58;
      const s = new THREE.Shape();
      const sides = 3 + Math.floor(rnd() * 3);
      const sz = 0.055 + rnd() * 0.05;
      const pts = [];
      for (let k = 0; k < sides; k++) {
        const ang = (k / sides) * TAU + rnd() * 0.7;
        const rad = sz * (0.55 + rnd() * 0.75);
        pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad * 1.5]);
      }
      s.moveTo(pts[0][0], pts[0][1]);
      for (let k = 1; k < sides; k++) s.lineTo(pts[k][0], pts[k][1]);
      s.closePath();
      const g = new THREE.ShapeGeometry(s);
      normalizeUV(g);
      g.rotateX(-Math.PI / 2);
      g.rotateY(rnd() * 3);
      g.translate(Math.cos(a) * rr, 0.132 + rnd() * 0.012, Math.sin(a) * rr);
      geos.push(g);
    }
    for (let c = 0; c < 3; c++) {
      add(mergeGeometries(geos.filter((_, i) => i % 3 === c), false), mats.parm, c * 0.1);
    }
    return { group, pieces };
  }

  return { group, pieces };
}

/* ------------------------------------------------------------------ factory */

export const TOPPING_IDS = ['sanmarzano', 'fiordilatte', 'burrata', 'nduja', 'basil', 'honey', 'parmigiano'];

export function createPizzaStage(canvas, opts = {}) {
  const {
    mode = 'hero',
    reduced: reducedOpt = false,
    initialToppings = ['sanmarzano', 'fiordilatte', 'basil'],
    initialChar = 'classic',
    autoSpeed = null
  } = opts;

  const isBuilder = mode === 'builder';
  const autoRotateSpeed = autoSpeed ?? (isBuilder ? 0.08 : 0.16);
  const parallax = !isBuilder;
  const container = canvas.parentElement || canvas;

  let reduced = !!reducedOpt;
  let charMode = initialChar === 'extra' ? 'extra' : 'classic';

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const VFOV = isBuilder ? 34 : 30;
  const camera = new THREE.PerspectiveCamera(VFOV, 1, 0.1, 60);
  const camBase = isBuilder ? new THREE.Vector3(0, 3.9, 4.35) : new THREE.Vector3(0, 2.1, 4.35);
  const camTarget = isBuilder ? new THREE.Vector3(0, -0.5, 0) : new THREE.Vector3(0, -0.3, 0);
  let camFit = 1;
  const par = { x: 0, y: 0 };
  const parTarget = { x: 0, y: 0 };

  /* lights */
  const hemi = new THREE.HemisphereLight(0xffe4c4, 0x2a1508, 0.46);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffd9a8, 2.05);
  key.position.set(3.2, 6, 4.2);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xfff7ed, 0.45);
  fill.position.set(-4.5, 3.2, 4.5);
  scene.add(fill);
  const rimLight = new THREE.PointLight(0xea580c, 30, 14, 2);
  rimLight.position.set(-2.5, 1.5, -2.2);
  scene.add(rimLight);
  const rimLight2 = new THREE.PointLight(0xf97316, 12, 12, 2);
  rimLight2.position.set(2.4, 0.7, -2.6);
  scene.add(rimLight2);

  /* textures */
  const texClassic = crustTexture('classic');
  const texExtra = crustTexture('extra');
  const texDough = doughTexture();
  const texSauce = sauceTexture();
  const texCheese = cheeseTexture();
  const texNduja = ndujaTexture();
  const texLeaf = leafTexture();
  const texStone = stoneTexture();
  const texShadow = shadowTexture();
  const texEmber = emberTexture();

  /* materials */
  const mats = {
    dough: new THREE.MeshStandardMaterial({ map: texDough, roughness: 0.86, metalness: 0 }),
    sauce: new THREE.MeshStandardMaterial({ map: texSauce, roughness: 0.6, metalness: 0 }),
    tomato: new THREE.MeshStandardMaterial({ color: 0xb5381f, roughness: 0.5 }),
    crust: new THREE.MeshStandardMaterial({ map: texClassic, bumpMap: texClassic, bumpScale: 0.032, roughness: 0.76 }),
    cheese: new THREE.MeshStandardMaterial({ map: texCheese, roughness: 0.34, metalness: 0 }),
    burrata: new THREE.MeshStandardMaterial({ map: texCheese, color: 0xffffff, roughness: 0.24, metalness: 0 }),
    nduja: new THREE.MeshStandardMaterial({ map: texNduja, roughness: 0.42 }),
    basil: new THREE.MeshStandardMaterial({ map: texLeaf, side: THREE.DoubleSide, roughness: 0.66 }),
    honey: new THREE.MeshStandardMaterial({ color: 0xba6a12, emissive: 0x5b2c05, emissiveIntensity: 0.6, roughness: 0.14, metalness: 0.06 }),
    truffle: new THREE.MeshStandardMaterial({ color: 0x17120f, roughness: 0.7, side: THREE.DoubleSide }),
    parm: new THREE.MeshStandardMaterial({ color: 0xf2dfae, side: THREE.DoubleSide, roughness: 0.5 }),
    stone: new THREE.MeshStandardMaterial({ map: texStone, roughness: 0.9, metalness: 0.02 }),
    ring: new THREE.MeshStandardMaterial({ color: 0x7c2d12, emissive: 0xea580c, emissiveIntensity: 2.2, roughness: 0.4 }),
    shadow: new THREE.MeshBasicMaterial({ map: texShadow, transparent: true, depthWrite: false })
  };

  /* stone slab, ember ring, fake contact shadow */
  const stoneGeo = new THREE.CylinderGeometry(1.95, 2.08, 0.24, 72, 1);
  const stone = new THREE.Mesh(stoneGeo, mats.stone);
  stone.position.y = -0.155;
  scene.add(stone);

  const ringGeo = new THREE.TorusGeometry(2.02, 0.022, 8, 120);
  ringGeo.rotateX(Math.PI / 2);
  const emberRing = new THREE.Mesh(ringGeo, mats.ring);
  emberRing.position.y = -0.105;
  scene.add(emberRing);

  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 6.4), mats.shadow);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.3;
  scene.add(shadowPlane);

  /* the pizza */
  const pizzaGroup = new THREE.Group();
  pizzaGroup.rotation.y = isBuilder ? -0.45 : -0.7;
  scene.add(pizzaGroup);

  const baseGeo = new THREE.CylinderGeometry(1.13, 1.1, 0.05, 72, 1);
  const baseMesh = new THREE.Mesh(baseGeo, mats.dough);
  baseMesh.position.y = 0.025;
  pizzaGroup.add(baseMesh);

  const rimGeo = new THREE.TorusGeometry(1.125, 0.235, 26, 128);
  rimGeo.rotateX(Math.PI / 2);
  rimGeo.scale(1, 0.62, 1);
  {
    const pos = rimGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const ang = Math.atan2(z, x);
      const radial = Math.hypot(x, z) || 1;
      const wob = Math.sin(ang * 3 + 0.7) * 0.038 + Math.sin(ang * 7 + 2.1) * 0.018 + Math.sin(ang * 11 + 0.3) * 0.01;
      const k = 1 + wob / radial;
      const ywob = Math.sin(ang * 4 + 1.3) * 0.028 + Math.sin(ang * 9) * 0.014;
      pos.setXYZ(i, x * k, y * (1 + Math.sin(ang * 5 + 0.4) * 0.12) + ywob + 0.098, z * k);
    }
    rimGeo.computeVertexNormals();
  }
  const rimMesh = new THREE.Mesh(rimGeo, mats.crust);
  pizzaGroup.add(rimMesh);
  const rimMat = mats.crust;

  /* toppings */
  const toppingMap = new Map();
  for (const id of TOPPING_IDS) {
    const built = buildTopping(id, mats);
    built.group.visible = false;
    pizzaGroup.add(built.group);
    toppingMap.set(id, { ...built, active: false, phase: 'idle', start: 0 });
  }

  /* embers */
  const EMBER_N = 110;
  const emberRnd = mulberry32(137);
  const emberData = [];
  const emberPos = new Float32Array(EMBER_N * 3);
  const emberCol = new Float32Array(EMBER_N * 3);
  const tmpColor = new THREE.Color();
  for (let i = 0; i < EMBER_N; i++) {
    emberData.push({
      angle: emberRnd() * TAU,
      radius: 0.55 + emberRnd() * 2.05,
      speed: 0.2 + emberRnd() * 0.45,
      y0: emberRnd() * 4.4,
      wob: emberRnd() * TAU
    });
    tmpColor.setHSL(0.03 + emberRnd() * 0.055, 1, 0.52 + emberRnd() * 0.18);
    emberCol[i * 3] = tmpColor.r;
    emberCol[i * 3 + 1] = tmpColor.g;
    emberCol[i * 3 + 2] = tmpColor.b;
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
  emberGeo.setAttribute('color', new THREE.BufferAttribute(emberCol, 3));
  const emberMat = new THREE.PointsMaterial({
    size: 0.075,
    map: texEmber,
    vertexColors: true,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const embers = new THREE.Points(emberGeo, emberMat);
  embers.renderOrder = 3;
  scene.add(embers);

  function updateEmbers(t) {
    for (let i = 0; i < EMBER_N; i++) {
      const e = emberData[i];
      const y = ((e.y0 + t * e.speed) % 4.4) + 0.15;
      const a = e.angle + Math.sin(t * 0.5 + e.wob) * 0.25;
      const r = e.radius * (0.85 + y * 0.06);
      emberPos[i * 3] = Math.cos(a) * r;
      emberPos[i * 3 + 1] = y;
      emberPos[i * 3 + 2] = Math.sin(a) * r;
    }
    emberGeo.attributes.position.needsUpdate = true;
  }
  updateEmbers(0);

  /* ---------------------------------------------------------------- state */

  const drops = { count: 0 };
  let nowTime = 0;

  function syncDataset() {
    const active = TOPPING_IDS.filter((id) => toppingMap.get(id).active);
    canvas.dataset.canvasToppings = active.join(',');
    canvas.dataset.canvasChar = charMode;
    canvas.dataset.canvasDrops = String(drops.count);
  }

  function setTopping(id, on, { instant: forceInstant = false } = {}) {
    const entry = toppingMap.get(id);
    if (!entry) return;
    const instant = forceInstant || reduced;
    if (on) {
      if (entry.active && entry.phase !== 'removing') return;
      entry.active = true;
      entry.group.visible = true;
      for (const p of entry.pieces) {
        p.mesh.position.y = 0;
      }
      if (instant) {
        entry.phase = 'idle';
        entry.start = nowTime;
      } else {
        entry.phase = 'dropping';
        entry.start = nowTime;
        drops.count += 1;
      }
    } else {
      if (!entry.active && entry.phase !== 'dropping') return;
      entry.active = false;
      if (instant) {
        entry.phase = 'idle';
        entry.group.visible = false;
        for (const p of entry.pieces) p.mesh.position.y = 0;
      } else {
        entry.phase = 'removing';
        entry.start = nowTime;
      }
    }
    syncDataset();
    syncMotionDataset();
  }

  function setChar(mode) {
    charMode = mode === 'extra' ? 'extra' : 'classic';
    rimMat.map = charMode === 'extra' ? texExtra : texClassic;
    rimMat.bumpMap = rimMat.map;
    rimMat.needsUpdate = true;
    emberRing.material.emissiveIntensity = charMode === 'extra' ? 3.1 : 2.2;
    syncDataset();
  }

  function updateToppings(t) {
    for (const id of TOPPING_IDS) {
      const entry = toppingMap.get(id);
      if (entry.phase === 'dropping') {
        const DUR = 0.54;
        let allDone = true;
        for (const p of entry.pieces) {
          const local = (t - entry.start - p.delay) / DUR;
          if (local <= 0) {
            p.mesh.position.y = 2.7;
            allDone = false;
          } else if (local >= 1) {
            p.mesh.position.y = 0;
          } else {
            const b = easeOutBounce(local);
            p.mesh.position.y = (1 - b) * 2.7;
            allDone = false;
          }
        }
        if (allDone) entry.phase = 'idle';
      } else if (entry.phase === 'removing') {
        const local = (t - entry.start) / 0.22;
        if (local >= 1) {
          entry.phase = 'idle';
          entry.group.visible = false;
          for (const p of entry.pieces) p.mesh.position.y = 0;
        } else {
          const lift = easeInCubic(local) * 0.9;
          for (const p of entry.pieces) p.mesh.position.y = lift;
        }
      }
    }
  }

  /* initial toppings (instant) */
  for (const id of TOPPING_IDS) {
    if (initialToppings.includes(id)) setTopping(id, true, { instant: true });
  }
  setChar(charMode);

  /* ---------------------------------------------------------------- camera */

  const camVec = new THREE.Vector3();
  function applyCamera() {
    camVec.copy(camBase).multiplyScalar(camFit);
    if (parallax && !reduced) {
      camVec.x += par.x * 0.52;
      camVec.y += -par.y * 0.26;
    }
    camera.position.copy(camVec);
    camera.lookAt(camTarget);
  }

  let lastW = 0;
  let lastH = 0;
  function resize() {
    const w = Math.max(1, container.clientWidth || canvas.clientWidth || 1);
    const h = Math.max(1, container.clientHeight || canvas.clientHeight || 1);
    if (w === lastW && h === lastH) return;
    lastW = w;
    lastH = h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const halfTan = Math.tan((VFOV * Math.PI) / 360);
    const baseDist = camBase.length();
    const fitW = isBuilder ? 4.25 : 4.3;
    const needDistW = fitW / (2 * halfTan * camera.aspect);
    camFit = Math.max(1, needDistW / baseDist);
    camera.updateProjectionMatrix();
  }

  /* ---------------------------------------------------------------- interaction */

  let dragging = false;
  let lastX = 0;
  let spinVel = 0;

  const onDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true;
    lastX = e.clientX;
    spinVel = 0;
    canvas.classList.add('is-dragging');
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (_) {
      /* ignore */
    }
  };
  const onMove = (e) => {
    if (dragging) {
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      const rot = dx * 0.0088;
      pizzaGroup.rotation.y += rot;
      spinVel = rot;
    }
    if (parallax && !reduced) {
      const r = canvas.getBoundingClientRect();
      if (r.width && r.height) {
        const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
        parTarget.x = Math.max(-1, Math.min(1, nx));
        parTarget.y = Math.max(-1, Math.min(1, ny));
      }
    }
  };
  const onUp = (e) => {
    if (!dragging) return;
    dragging = false;
    canvas.classList.remove('is-dragging');
    if (e && canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (_) {
        /* ignore */
      }
    }
  };

  canvas.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);

  /* ---------------------------------------------------------------- loop */

  let raf = 0;
  let lastT = performance.now() / 1000;
  let visible = true;

  function syncMotionDataset() {
    let animating = false;
    for (const id of TOPPING_IDS) {
      if (toppingMap.get(id).phase !== 'idle') {
        animating = true;
        break;
      }
    }
    canvas.dataset.canvasAnimating = animating ? '1' : '0';
    canvas.dataset.canvasRot = pizzaGroup.rotation.y.toFixed(3);
  }

  function renderOnce() {
    resize();
    applyCamera();
    syncMotionDataset();
    renderer.render(scene, camera);
  }

  function frame(ms) {
    raf = requestAnimationFrame(frame);
    const t = ms / 1000;
    const dt = Math.min(0.05, Math.max(0.001, t - lastT));
    lastT = t;
    nowTime = t;

    if (!visible) {
      // Keep drop/settle state advancing even while the canvas is off-screen,
      // so nothing freezes mid-animation when the visitor scrolls back.
      updateToppings(t);
      syncMotionDataset();
      return;
    }

    if (!reduced) {
      if (!dragging) {
        pizzaGroup.rotation.y += autoRotateSpeed * dt + spinVel;
      }
      spinVel *= Math.exp(-dt * 4.2);
      updateEmbers(t);
      rimLight.intensity = 30 + Math.sin(t * 7.1) * 4.5 + Math.sin(t * 13.7) * 2;
      emberRing.material.emissiveIntensity = (charMode === 'extra' ? 2.9 : 2.1) + Math.sin(t * 3.3) * 0.45;
      if (parallax) {
        const k = Math.min(1, dt * 5);
        par.x += (parTarget.x - par.x) * k;
        par.y += (parTarget.y - par.y) * k;
      }
    }

    updateToppings(t);
    syncMotionDataset();
    applyCamera();
    renderer.render(scene, camera);
  }

  const ro = new ResizeObserver(() => {
    resize();
  });
  ro.observe(container);

  let io = null;
  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) visible = en.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(container);
  }

  resize();
  applyCamera();
  syncMotionDataset();
  renderer.render(scene, camera);
  raf = requestAnimationFrame(frame);
  canvas.dataset.ready = '1';
  canvas.dataset.scene = mode;
  canvas.dataset.canvasAnimating = '0';

  function setReduced(value) {
    reduced = !!value;
  }

  function dispose() {
    cancelAnimationFrame(raf);
    ro.disconnect();
    if (io) io.disconnect();
    canvas.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const list = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of list) {
          for (const k in m) {
            const v = m[k];
            if (v && v.isTexture) v.dispose();
          }
          m.dispose();
        }
      }
    });
    renderer.dispose();
    if (renderer.forceContextLoss) renderer.forceContextLoss();
  }

  return {
    setTopping,
    setChar,
    setReduced,
    dispose,
    renderOnce
  };
}
