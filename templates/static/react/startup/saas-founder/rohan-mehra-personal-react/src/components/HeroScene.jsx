import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/* ============================================================================
   HeroScene — the real 3D hero.
   A floating cluster of six glass build cards (procedural canvas textures on
   rounded ShapeGeometry panels), three wire-mesh ghost cards, a tilted orbital
   particle field and three orbit rings — all in Three.js / WebGL.

   Interaction: pointer move tilts the cluster, pointer drag orbits it with
   inertia, pointer velocity pushes the particle field, scroll lifts and turns
   the stack as the page leaves the hero. Under prefers-reduced-motion the
   scene renders one still frame and nothing animates.
   ========================================================================== */

const CARD_W = 2.02;
const CARD_H = 1.2625;
const CARD_R = 0.11;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ----------------------------------------------------------------------------
   Rounded-rect card geometry with 0..1 UVs so the canvas texture maps cleanly
   ---------------------------------------------------------------------------- */
function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function cardGeometry(w = CARD_W, h = CARD_H, r = CARD_R) {
  const shape = roundedRectShape(w, h, r);
  const geo = new THREE.ShapeGeometry(shape, 14);
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i += 1) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    uv.setXY(i, (px - bb.min.x) / (bb.max.x - bb.min.x), (py - bb.min.y) / (bb.max.y - bb.min.y));
  }
  uv.needsUpdate = true;
  return { geo, shape };
}

/* ----------------------------------------------------------------------------
   Canvas texture painting helpers
   ---------------------------------------------------------------------------- */
function rr(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapLines(ctx, text, x, y, maxWidth, lineHeight, maxLines = 2) {
  const words = String(text).split(/\s+/);
  let line = '';
  let row = 0;
  for (let i = 0; i < words.length; i += 1) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + row * lineHeight);
      row += 1;
      line = words[i];
      if (row >= maxLines) break;
    } else {
      line = test;
    }
  }
  if (row < maxLines && line) ctx.fillText(line, x, y + row * lineHeight);
}

function baseGlass(ctx, W, H, accentA, accentB) {
  ctx.clearRect(0, 0, W, H);

  /* base panel */
  rr(ctx, 0, 0, W, H, 58);
  ctx.save();
  ctx.clip();

  const base = ctx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, 'rgba(22, 38, 68, 0.97)');
  base.addColorStop(0.5, 'rgba(11, 20, 38, 0.97)');
  base.addColorStop(1, 'rgba(8, 14, 28, 0.98)');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  /* accent light bloom top-right */
  const glow = ctx.createRadialGradient(W * 0.88, H * 0.08, 10, W * 0.88, H * 0.08, W * 0.72);
  glow.addColorStop(0, accentA);
  glow.addColorStop(0.45, accentB);
  glow.addColorStop(1, 'rgba(37, 99, 235, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  /* faint blueprint grid */
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.085)';
  ctx.lineWidth = 1.5;
  for (let x = 64; x < W; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 64; y < H; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  /* glass glare streak */
  ctx.fillStyle = 'rgba(241, 245, 249, 0.055)';
  ctx.beginPath();
  ctx.moveTo(W * 0.56, 0);
  ctx.lineTo(W * 0.78, 0);
  ctx.lineTo(W * 0.34, H);
  ctx.lineTo(W * 0.12, H);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  /* glass rim */
  rr(ctx, 4, 4, W - 8, H - 8, 54);
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.52)';
  ctx.lineWidth = 4;
  ctx.stroke();
  rr(ctx, 18, 18, W - 36, H - 36, 42);
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.09)';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawChart(ctx, x, y, w, h, seed, accent) {
  rr(ctx, x, y, w, h, 26);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.07)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.font = '500 22px "IBM Plex Mono", monospace';
  ctx.fillStyle = 'rgba(148, 163, 184, 0.85)';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('TRACTION / 12 MO', x + 24, y + 42);

  const bars = 8;
  const innerW = w - 56;
  const baseY = y + h - 26;
  const maxH = h - 92;
  const step = innerW / bars;
  const pts = [];
  for (let i = 0; i < bars; i += 1) {
    const t = i / (bars - 1);
    const wobble = Math.sin(seed * 1.7 + i * 1.9) * 0.09;
    const v = clamp(0.16 + Math.pow(t, 1.35) * 0.78 + wobble, 0.12, 0.96);
    const bh = maxH * v;
    const bx = x + 28 + i * step;
    const bw = Math.max(12, step * 0.46);
    const g = ctx.createLinearGradient(0, baseY - bh, 0, baseY);
    g.addColorStop(0, i === bars - 1 ? accent : 'rgba(59, 118, 246, 0.95)');
    g.addColorStop(1, i === bars - 1 ? 'rgba(56, 189, 248, 0.45)' : 'rgba(37, 99, 235, 0.25)');
    ctx.fillStyle = g;
    rr(ctx, bx, baseY - bh, bw, bh, 7);
    ctx.fill();
    pts.push([bx + bw / 2, baseY - bh - 8]);
  }
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.7)';
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
  ctx.stroke();
  const [lx, ly] = pts[pts.length - 1];
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(lx, ly, 7, 0, Math.PI * 2);
  ctx.fill();
}

function makeBuildTexture(build, idx, renderer) {
  const W = 1024;
  const H = 640;
  const canvas = document.createElement('canvas');
  canvas.width = W * 1.5;
  canvas.height = H * 1.5;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(1.5, 0, 0, 1.5, 0, 0);

  const accents = [
    ['rgba(56, 189, 248, 0.42)', 'rgba(37, 99, 235, 0.16)'],
    ['rgba(56, 189, 248, 0.36)', 'rgba(37, 99, 235, 0.2)'],
    ['rgba(125, 211, 252, 0.4)', 'rgba(37, 99, 235, 0.14)'],
    ['rgba(96, 165, 250, 0.4)', 'rgba(56, 189, 248, 0.12)'],
    ['rgba(56, 189, 248, 0.38)', 'rgba(29, 78, 216, 0.18)']
  ];
  const [a1, a2] = accents[idx % accents.length];
  baseGlass(ctx, W, H, a1, a2);

  /* meta row */
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '500 25px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#7dd3fc';
  ctx.fillText(`${build.index}  /  ${build.category.toUpperCase()}`, 56, 86);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(148, 163, 184, 0.9)';
  ctx.fillText(build.year, W - 56, 86);

  /* name */
  ctx.textAlign = 'left';
  ctx.font = '700 108px Sora, "Segoe UI", sans-serif';
  ctx.fillStyle = '#f1f5f9';
  ctx.fillText(build.name, 50, 214);

  /* descriptor */
  ctx.font = '500 29px Manrope, "Segoe UI", sans-serif';
  ctx.fillStyle = '#a9bad0';
  wrapLines(ctx, build.descriptor, 56, 266, 520, 38, 2);

  /* divider */
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(56, 350);
  ctx.lineTo(540, 350);
  ctx.stroke();

  /* metric */
  ctx.font = '700 82px Sora, "Segoe UI", sans-serif';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(build.metric, 52, 448);

  ctx.font = '500 26px Manrope, "Segoe UI", sans-serif';
  ctx.fillStyle = '#9fb3cc';
  ctx.fillText(build.metricLabel, 56, 492);

  /* tags */
  let tx = 56;
  const ty = 546;
  ctx.font = '500 21px "IBM Plex Mono", monospace';
  ctx.textBaseline = 'middle';
  build.tags.slice(0, 3).forEach((tag) => {
    const tw = ctx.measureText(tag).width;
    const pw = tw + 34;
    if (tx + pw > 560) return;
    rr(ctx, tx, ty, pw, 42, 21);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#bae6fd';
    ctx.fillText(tag, tx + 17, ty + 23);
    tx += pw + 12;
  });
  ctx.textBaseline = 'alphabetic';

  /* chart */
  drawChart(ctx, 604, 344, 364, 234, idx + 1.4, '#38bdf8');

  /* bottom accent strip */
  const strip = ctx.createLinearGradient(56, 0, 620, 0);
  strip.addColorStop(0, 'rgba(37, 99, 235, 0)');
  strip.addColorStop(0.25, 'rgba(59, 118, 246, 0.9)');
  strip.addColorStop(0.7, 'rgba(56, 189, 248, 0.95)');
  strip.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = strip;
  rr(ctx, 56, 606, 564, 6, 3);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function makeStatusTexture(renderer, email) {
  const W = 1024;
  const H = 640;
  const canvas = document.createElement('canvas');
  canvas.width = W * 1.5;
  canvas.height = H * 1.5;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(1.5, 0, 0, 1.5, 0, 0);
  baseGlass(ctx, W, H, 'rgba(52, 211, 153, 0.3)', 'rgba(37, 99, 235, 0.16)');

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '500 26px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#7dd3fc';
  ctx.fillText('STATUS  /  NOW', 56, 92);

  /* live dot */
  ctx.fillStyle = '#34d399';
  ctx.beginPath();
  ctx.arc(86, 180, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.3)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(86, 180, 30, 0, Math.PI * 2);
  ctx.stroke();

  ctx.font = '700 86px Sora, "Segoe UI", sans-serif';
  ctx.fillStyle = '#f1f5f9';
  ctx.fillText('Open for 2027', 56, 300);

  ctx.font = '500 34px Manrope, "Segoe UI", sans-serif';
  ctx.fillStyle = '#a9bad0';
  ctx.fillText('Calm products, built end to end.', 56, 364);

  ctx.font = '500 27px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#7dd3fc';
  ctx.fillText(email, 56, 470);

  ctx.fillStyle = 'rgba(148, 163, 184, 0.8)';
  ctx.fillText('BENGALURU  ·  REMOTE  ·  IST', 56, 520);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function makeGlowTexture(inner, outer) {
  const S = 256;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.35, outer);
  g.addColorStop(1, 'rgba(7, 11, 20, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ----------------------------------------------------------------------------
   Component
   ---------------------------------------------------------------------------- */
export default function HeroScene({ builds, email, heroRef, reduceMotion, ready, onFail }) {
  const wrapRef = useRef(null);
  const readyRef = useRef(ready);
  const onFailRef = useRef(onFail);
  readyRef.current = ready;
  onFailRef.current = onFail;

  useEffect(() => {
    const wrap = wrapRef.current;
    const heroEl = heroRef?.current || wrap?.parentElement;
    if (!wrap || !heroEl) return undefined;

    let disposed = false;
    let teardown = null;

    const boot = async () => {
      /* Wait for the embedded WOFF2 faces so canvas card titles render in Sora */
      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch (err) {
          /* ignore */
        }
      }
      if (disposed) return;

      /* Let the preloader counter run at full frame rate before the scene build */
      const waitStart = performance.now();
      while (
        !disposed &&
        document.body.classList.contains('preloading') &&
        performance.now() - waitStart < 800
      ) {
        // eslint-disable-next-line no-await-in-loop
        await new Promise((resolve) => {
          window.setTimeout(resolve, 40);
        });
      }
      if (disposed) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        });
      } catch (err) {
        onFailRef.current?.();
        return;
      }
      if (!renderer || !renderer.getContext()) {
        onFailRef.current?.();
        return;
      }

      renderer.setClearColor(0x000000, 0);

      /* Software WebGL (SwiftShader / llvmpipe in headless QA) gets a lighter
         backing store so frames stay quick; real GPUs render at full DPR.
         ?hq=1 opts out for full-resolution capture. */
      let softwareGL = false;
      try {
        const hq = typeof location !== 'undefined' && /[?&]hq=1/.test(location.search);
        const gl = renderer.getContext();
        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
        const rname = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
        softwareGL = !hq && /swiftshader|llvmpipe|software|basic render/i.test(rname);
      } catch (err) {
        softwareGL = false;
      }
      const pickDpr = () =>
        softwareGL ? 0.7 : Math.min(Math.max(window.devicePixelRatio || 1, 0.75), 1.75);
      renderer.setPixelRatio(pickDpr());
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      const canvas = renderer.domElement;
      canvas.className = 'hero-canvas__gl';
      canvas.setAttribute('aria-hidden', 'true');
      wrap.appendChild(canvas);
      wrap.dataset.webgl = '1';
      wrap.dataset.motion = reduceMotion ? 'static' : 'live';

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
      camera.position.set(0, 0, 8.6);

      const world = new THREE.Group();
      scene.add(world);

      /* ---------- glow sprites behind the cluster ---------- */
      const glowBlue = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: makeGlowTexture('rgba(59,118,246,0.55)', 'rgba(37,99,235,0.22)'),
          blending: THREE.AdditiveBlending,
          transparent: true,
          depthWrite: false
        })
      );
      glowBlue.scale.set(10.5, 10.5, 1);
      glowBlue.position.set(0.3, 0.1, -2.4);
      world.add(glowBlue);

      const glowCyan = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: makeGlowTexture('rgba(56,189,248,0.45)', 'rgba(56,189,248,0.12)'),
          blending: THREE.AdditiveBlending,
          transparent: true,
          depthWrite: false
        })
      );
      glowCyan.scale.set(6.5, 6.5, 1);
      glowCyan.position.set(2.1, 1.1, -1.6);
      world.add(glowCyan);

      /* ---------- glass card cluster ---------- */
      const cluster = new THREE.Group();
      world.add(cluster);

      const { geo: cardGeo, shape: cardShape } = cardGeometry();
      const rimPoints = cardShape.getPoints(18).map((p) => new THREE.Vector3(p.x, p.y, 0.004));
      const rimGeo = new THREE.BufferGeometry().setFromPoints(rimPoints);
      const rimMat = new THREE.LineBasicMaterial({
        color: 0x9ddcff,
        transparent: true,
        opacity: 0.5
      });

      const layout = [
        { pos: [0.0, 0.26, 1.15], rot: [0.03, -0.2, 0.0], scale: 1.2, bob: 0.05, speed: 0.52, phase: 0.0 },
        { pos: [-1.5, 1.2, -0.5], rot: [-0.08, 0.38, 0.04], scale: 0.84, bob: 0.07, speed: 0.44, phase: 1.4 },
        { pos: [-1.66, -1.0, 0.2], rot: [0.12, 0.5, -0.05], scale: 0.92, bob: 0.06, speed: 0.6, phase: 2.5 },
        { pos: [1.68, -1.16, -0.55], rot: [0.1, -0.48, 0.05], scale: 0.86, bob: 0.065, speed: 0.5, phase: 3.3 },
        { pos: [1.96, 1.04, -1.1], rot: [-0.05, -0.42, -0.03], scale: 0.76, bob: 0.08, speed: 0.42, phase: 4.2 },
        { pos: [0.12, -1.74, 0.78], rot: [0.2, 0.16, 0.03], scale: 0.55, bob: 0.045, speed: 0.66, phase: 5.1 }
      ];

      const cards = [];
      const textures = [];
      const materials = [];

      for (let i = 0; i < layout.length; i += 1) {
        const L = layout[i];
        const tex =
          i < builds.length
            ? makeBuildTexture(builds[i], i, renderer)
            : makeStatusTexture(renderer, email);
        textures.push(tex);
        const mat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity: 0.96,
          side: THREE.DoubleSide
        });
        materials.push(mat);
        const mesh = new THREE.Mesh(cardGeo, mat);
        mesh.position.set(L.pos[0], L.pos[1], L.pos[2]);
        mesh.rotation.set(L.rot[0], L.rot[1], L.rot[2]);
        mesh.scale.setScalar(L.scale);
        mesh.renderOrder = 4 + i;
        const rim = new THREE.LineLoop(rimGeo, rimMat);
        rim.scale.set(1.004, 1.004, 1);
        mesh.add(rim);
        cluster.add(mesh);
        cards.push({ mesh, ...L });
      }

      /* ---------- wire-mesh ghost cards ---------- */
      const meshMatA = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.2
      });
      const meshMatB = new THREE.LineBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.15
      });
      const meshGhosts = [];
      const ghostDefs = [
        { pos: [-0.55, 1.95, -1.9], rot: [-0.25, 0.5, 0.12], scale: 0.95, mat: meshMatA, seg: [9, 6] },
        { pos: [2.75, -0.15, -1.8], rot: [0.18, -0.62, -0.1], scale: 0.85, mat: meshMatB, seg: [9, 6] },
        { pos: [-2.7, 0.25, -1.3], rot: [0.06, 0.7, -0.08], scale: 0.72, mat: meshMatB, seg: [7, 5] }
      ];
      ghostDefs.forEach((g) => {
        const plane = new THREE.PlaneGeometry(CARD_W, CARD_H, g.seg[0], g.seg[1]);
        const wire = new THREE.WireframeGeometry(plane);
        plane.dispose();
        const ghost = new THREE.LineSegments(wire, g.mat);
        ghost.position.set(g.pos[0], g.pos[1], g.pos[2]);
        ghost.rotation.set(g.rot[0], g.rot[1], g.rot[2]);
        ghost.scale.setScalar(g.scale);
        cluster.add(ghost);
        meshGhosts.push({ ghost, baseY: g.pos[1], phase: Math.random() * 6.28 + ghostDefs.indexOf(g) * 2 });
      });

      /* ---------- orbital rings ---------- */
      const orbitGroup = new THREE.Group();
      world.add(orbitGroup);
      const orbitMats = [];
      const orbitDefs = [
        { ax: 4.1, az: 2.7, rx: 1.12, rz: 0.32, color: 0x38bdf8, opacity: 0.26 },
        { ax: 3.3, az: 3.0, rx: 1.32, rz: -0.5, color: 0x2563eb, opacity: 0.4 },
        { ax: 4.9, az: 2.2, rx: 1.48, rz: 0.85, color: 0x7dd3fc, opacity: 0.14 }
      ];
      orbitDefs.forEach((o) => {
        const pts = [];
        for (let i = 0; i <= 180; i += 1) {
          const a = (i / 180) * Math.PI * 2;
          pts.push(new THREE.Vector3(Math.cos(a) * o.ax, 0, Math.sin(a) * o.az));
        }
        const mat = new THREE.LineBasicMaterial({
          color: o.color,
          transparent: true,
          opacity: o.opacity
        });
        orbitMats.push(mat);
        const ring = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), mat);
        ring.rotation.x = o.rx;
        ring.rotation.z = o.rz;
        orbitGroup.add(ring);
      });

      /* ---------- orbital particle field ---------- */
      const COUNT = softwareGL ? 720 : 1400;
      const pGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(COUNT * 3);
      const attrRadius = new Float32Array(COUNT);
      const attrAngle = new Float32Array(COUNT);
      const attrSpeed = new Float32Array(COUNT);
      const attrY = new Float32Array(COUNT);
      const attrSize = new Float32Array(COUNT);
      const attrColor = new Float32Array(COUNT * 3);
      const cCyan = new THREE.Color(0x38bdf8);
      const cCobalt = new THREE.Color(0x3b82f6);
      const cIce = new THREE.Color(0xe0f2fe);

      for (let i = 0; i < COUNT; i += 1) {
        /* three loose bands: inner halo, main orbital plane, far dust */
        const band = i % 10;
        let r;
        if (band < 2) r = 1.5 + Math.random() * 1.1;
        else if (band < 8) r = 2.4 + Math.random() * 2.3;
        else r = 4.6 + Math.random() * 2.2;
        const ySpread = band < 2 ? 0.9 : band < 8 ? 1.25 : 2.4;
        const lightRandom = Math.random();
        const col =
          lightRandom > 0.82 ? cIce : lightRandom > 0.42 ? cCyan : cCobalt;
        attrRadius[i] = r;
        attrAngle[i] = Math.random() * Math.PI * 2;
        attrSpeed[i] = (0.035 + Math.random() * 0.11) * (Math.random() > 0.5 ? 1 : -1) * (2.6 / r);
        attrY[i] = (Math.random() * 2 - 1) * ySpread * (Math.random() > 0.35 ? 0.55 : 1);
        attrSize[i] = (band < 2 ? 0.06 : 0.044) + Math.random() * 0.085;
        attrColor[i * 3] = col.r;
        attrColor[i * 3 + 1] = col.g;
        attrColor[i * 3 + 2] = col.b;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      pGeo.setAttribute('aRadius', new THREE.BufferAttribute(attrRadius, 1));
      pGeo.setAttribute('aAngle', new THREE.BufferAttribute(attrAngle, 1));
      pGeo.setAttribute('aSpeed', new THREE.BufferAttribute(attrSpeed, 1));
      pGeo.setAttribute('aY', new THREE.BufferAttribute(attrY, 1));
      pGeo.setAttribute('aSize', new THREE.BufferAttribute(attrSize, 1));
      pGeo.setAttribute('aColor', new THREE.BufferAttribute(attrColor, 3));

      const pMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: renderer.getPixelRatio() },
          uVel: { value: 0 }
        },
        vertexShader: `
          uniform float uTime;
          uniform float uPixelRatio;
          uniform float uVel;
          attribute float aRadius;
          attribute float aAngle;
          attribute float aSpeed;
          attribute float aY;
          attribute float aSize;
          attribute vec3 aColor;
          varying vec3 vColor;
          varying float vTwinkle;
          void main() {
            float ang = aAngle + uTime * aSpeed * (1.0 + uVel * 1.1);
            vec3 p = vec3(
              cos(ang) * aRadius,
              aY + sin(ang * 2.0 + aAngle) * 0.09,
              sin(ang) * aRadius * 0.64
            );
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = clamp(aSize * uPixelRatio * (40.0 / max(0.1, -mv.z)), 1.4, 52.0);
            vColor = aColor;
            vTwinkle = 0.55 + 0.45 * sin(uTime * 1.1 + aAngle * 4.0);
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vTwinkle;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.05, d);
            gl_FragColor = vec4(vColor, a * (0.42 + 0.72 * vTwinkle));
          }
        `
      });
      const particles = new THREE.Points(pGeo, pMat);
      particles.frustumCulled = false;
      world.add(particles);

      /* ---------- viewport framing ---------- */
      const frame = {
        x: 1.48,
        y: 0,
        scale: 0.98,
        camZ: 8.6
      };

      const applyViewport = (w, h) => {
        const aspect = w / h;
        if (w <= 820 || aspect < 0.85) {
          /* stacked layout: cluster floats top-centre, copy sits below */
          const visW = 2 * Math.tan((36 * Math.PI) / 360) * 9.4 * aspect;
          frame.x = -0.08;
          frame.y = 1.5;
          frame.scale = clamp((visW * 0.78) / 4.5, 0.44, 0.82);
          frame.camZ = 9.4;
        } else if (w <= 1080) {
          frame.x = 1.22;
          frame.y = 0.1;
          frame.scale = 0.82;
          frame.camZ = 8.9;
        } else if (aspect > 2.0) {
          frame.x = 2.2;
          frame.y = 0.05;
          frame.scale = 0.92;
          frame.camZ = 8.6;
        } else {
          frame.x = 1.84;
          frame.y = 0;
          frame.scale = 0.97;
          frame.camZ = 8.6;
        }
        camera.position.z = frame.camZ;
        cluster.position.x = frame.x;
        cluster.position.y = frame.y;
        cluster.scale.setScalar(frame.scale);
        glowBlue.position.x = frame.x + 0.3;
        glowBlue.position.y = frame.y + 0.1;
        glowCyan.position.x = frame.x + 2.1;
        glowCyan.position.y = frame.y + 1.1;
        orbitGroup.position.set(frame.x * 0.35, frame.y * 0.35, -0.4);
        orbitGroup.scale.setScalar(Math.max(0.62, frame.scale * 0.92));
        particles.position.set(frame.x * 0.3, frame.y * 0.4, -0.6);
        particles.scale.setScalar(Math.max(0.6, frame.scale * 0.9));
      };

      const resize = () => {
        const w = wrap.clientWidth || heroEl.clientWidth;
        const h = wrap.clientHeight || heroEl.clientHeight;
        if (!w || !h) return;
        renderer.setPixelRatio(pickDpr());
        renderer.setSize(w, h, false);
        pMat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        applyViewport(w, h);
        if (reduceMotion) renderer.render(scene, camera);
      };

      const ro = new ResizeObserver(resize);
      ro.observe(wrap);
      resize();

      /* ---------- static fallback: one clean frame, no loop, no listeners ---------- */
      if (reduceMotion) {
        cluster.rotation.x = 0.06;
        cluster.rotation.y = -0.16;
        cards.forEach((c) => {
          c.mesh.position.y = c.pos[1];
        });
        pMat.uniforms.uTime.value = 4.2;
        wrap.dataset.ry = cluster.rotation.y.toFixed(3);
        wrap.dataset.rx = cluster.rotation.x.toFixed(3);
        wrap.dataset.cy = cluster.position.y.toFixed(3);
        renderer.render(scene, camera);

        teardown = () => {
          ro.disconnect();
          cardGeo.dispose();
          rimGeo.dispose();
          rimMat.dispose();
          pGeo.dispose();
          pMat.dispose();
          textures.forEach((t) => t.dispose());
          materials.forEach((m) => m.dispose());
          orbitGroup.traverse((o) => {
            if (o.geometry) o.geometry.dispose();
            if (o.material) o.material.dispose();
          });
          meshGhosts.forEach(({ ghost }) => ghost.geometry.dispose());
          meshMatA.dispose();
          meshMatB.dispose();
          glowBlue.material.map?.dispose();
          glowBlue.material.dispose();
          glowCyan.material.map?.dispose();
          glowCyan.material.dispose();
          renderer.dispose();
          if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
        };
        return;
      }

      /* ---------- live interaction state ---------- */
      const rest = { rx: 0.05, ry: -0.12 };
      const dragRest = { rx: 0, ry: 0 };
      const pointerTilt = { x: 0, y: 0, tx: 0, ty: 0 };
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let velPulse = 0;
      let scrollProg = 0;
      let introStart = -1;

      const heroRect = () => heroEl.getBoundingClientRect();

      const onPointerMove = (e) => {
        if (e.pointerType === 'touch' && !dragging) return;
        const rect = heroRect();
        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;

        if (dragging) {
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          dragRest.ry = clamp(dragRest.ry + dx * 0.0062, -1.15, 1.15);
          dragRest.rx = clamp(dragRest.rx + dy * 0.0046, -0.62, 0.62);
          velPulse = Math.min(1, velPulse + (Math.abs(dx) + Math.abs(dy)) / 150);
          lastX = e.clientX;
          lastY = e.clientY;
          return;
        }
        if (!inside) {
          pointerTilt.tx = 0;
          pointerTilt.ty = 0;
          return;
        }
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        pointerTilt.tx = nx;
        pointerTilt.ty = ny;
      };

      const onPointerDown = (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        /* never steal pointer capture from dialogs, forms or overlaid buttons */
        if (document.body.classList.contains('modal-open')) return;
        const target = e.target instanceof Element ? e.target : null;
        if (!target || (target !== canvas && !target.closest('.hero-canvas'))) return;
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        heroEl.classList.add('is-dragging');
        try {
          canvas.setPointerCapture?.(e.pointerId);
        } catch (err) {
          /* ignore */
        }
      };

      const endDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        heroEl.classList.remove('is-dragging');
        if (e && e.pointerId !== undefined) {
          try {
            canvas.releasePointerCapture?.(e.pointerId);
          } catch (err) {
            /* ignore */
          }
        }
      };

      const onScroll = () => {
        const rect = heroRect();
        scrollProg = clamp(-rect.top / Math.max(1, rect.height), 0, 1);
        if (reduceMotion) return;
        heroEl.style.setProperty('--hero-scroll', scrollProg.toFixed(3));
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      window.addEventListener('pointerup', endDrag, { passive: true });
      window.addEventListener('pointercancel', endDrag, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      /* ---------- render loop (paused while the hero is off-screen) ---------- */
      const clock = new THREE.Clock();
      let simTime = 0;
      let frameCount = 0;
      let raf = 0;
      let inView = true;
      let viewIO = null;
      if (typeof IntersectionObserver !== 'undefined') {
        viewIO = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              inView = entry.isIntersecting;
            });
          },
          { rootMargin: '120px 0px' }
        );
        viewIO.observe(heroEl);
      }

      const render = () => {
        raf = window.requestAnimationFrame(render);
        wrap.dataset.inview = inView ? '1' : '0';
        /* skip GPU work while off-screen, hidden, or a modal dialog is open */
        if (!inView || document.hidden || document.body.classList.contains('modal-open')) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        simTime += dt;
        const t = simTime;

        /* intro — cards float in once the preloader curtain has split */
        if (readyRef.current && introStart < 0) introStart = t;
        const introP = introStart < 0 ? 0 : clamp((t - introStart) / 1.15, 0, 1);
        const introEase = 1 - Math.pow(1 - introP, 3);

        pointerTilt.x += (pointerTilt.tx - pointerTilt.x) * 0.055;
        pointerTilt.y += (pointerTilt.ty - pointerTilt.y) * 0.055;
        velPulse *= 0.93;

        const ry = rest.ry + dragRest.ry + pointerTilt.x * 0.34;
        const rx = rest.rx + dragRest.rx + pointerTilt.y * 0.2;

        /* cluster motion */
        cluster.rotation.y = ry + Math.sin(t * 0.2) * 0.05 + scrollProg * 0.55 + (1 - introEase) * -0.5;
        cluster.rotation.x = rx + scrollProg * 0.22 + (1 - introEase) * 0.18;
        cluster.position.y =
          frame.y - scrollProg * 1.5 - (1 - introEase) * 0.45 + Math.sin(t * 0.42) * 0.05;
        cluster.scale.setScalar(frame.scale * (0.82 + 0.18 * introEase));

        cards.forEach((c) => {
          const breathe = 1 + Math.sin(t * 0.7 + c.phase) * 0.012;
          c.mesh.position.y = c.pos[1] + Math.sin(t * c.speed + c.phase) * c.bob;
          c.mesh.position.z = c.pos[2] + Math.sin(t * c.speed * 0.7 + c.phase * 1.3) * 0.06;
          c.mesh.position.x = c.pos[0] + Math.sin(t * c.speed * 0.5 + c.phase * 2.1) * 0.035;
          c.mesh.rotation.z = c.rot[2] + Math.sin(t * c.speed * 0.6 + c.phase) * 0.022;
          c.mesh.rotation.y = c.rot[1] + Math.sin(t * c.speed * 0.45 + c.phase * 0.7) * 0.05;
          c.mesh.scale.setScalar(c.scale * breathe);
        });

        meshGhosts.forEach(({ ghost, baseY, phase }) => {
          ghost.position.y = baseY + Math.sin(t * 0.38 + phase) * 0.09;
          ghost.rotation.z += dt * 0.03 * (phase % 2 > 1 ? 1 : -1);
        });

        orbitGroup.rotation.y = t * 0.035 + ry * 0.5;
        orbitGroup.position.y = frame.y - scrollProg * 0.9;
        particles.rotation.y = t * 0.012 + ry * 0.42 + scrollProg * 0.4;
        particles.position.y = frame.y * 0.4 - scrollProg * 0.7 + Math.sin(t * 0.3) * 0.06;

        pMat.uniforms.uTime.value = t;
        pMat.uniforms.uVel.value += (velPulse + Math.abs(pointerTilt.x) * 0.25 - pMat.uniforms.uVel.value) * 0.08;

        glowBlue.material.opacity = 0.82 + Math.sin(t * 0.5) * 0.08;
        glowCyan.material.opacity = 0.78 + Math.sin(t * 0.62 + 1.4) * 0.1;

        camera.position.x = pointerTilt.x * 0.42;
        camera.position.y = -pointerTilt.y * 0.22 + scrollProg * 0.3;
        camera.lookAt(0.35, 0, 0);

        frameCount += 1;
        wrap.dataset.ry = cluster.rotation.y.toFixed(3);
        wrap.dataset.rx = cluster.rotation.x.toFixed(3);
        wrap.dataset.cy = cluster.position.y.toFixed(3);
        wrap.dataset.t = simTime.toFixed(2);
        wrap.dataset.f = String(frameCount);

        renderer.render(scene, camera);
      };
      raf = window.requestAnimationFrame(render);

      teardown = () => {
        window.cancelAnimationFrame(raf);
        if (viewIO) viewIO.disconnect();
        ro.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', endDrag);
        window.removeEventListener('pointercancel', endDrag);
        window.removeEventListener('scroll', onScroll);
        heroEl.classList.remove('is-dragging');
        cardGeo.dispose();
        rimGeo.dispose();
        rimMat.dispose();
        pGeo.dispose();
        pMat.dispose();
        textures.forEach((t) => t.dispose());
        materials.forEach((m) => m.dispose());
        orbitGroup.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) o.material.dispose();
        });
        meshGhosts.forEach(({ ghost }) => ghost.geometry.dispose());
        meshMatA.dispose();
        meshMatB.dispose();
        glowBlue.material.map?.dispose();
        glowBlue.material.dispose();
        glowCyan.material.map?.dispose();
        glowCyan.material.dispose();
        renderer.dispose();
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
        delete wrap.dataset.webgl;
      };
    };

    boot();

    return () => {
      disposed = true;
      if (teardown) teardown();
    };
  }, [builds, email, heroRef, reduceMotion]);

  return <div className="hero-canvas" ref={wrapRef} aria-hidden="true" />;
}
