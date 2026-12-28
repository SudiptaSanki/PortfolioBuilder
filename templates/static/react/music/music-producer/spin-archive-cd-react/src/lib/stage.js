import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createDiscMaterial } from './discShader.js';
import { makeCoverCanvas, makeSpineCanvas } from './coverArt.js';

const FOV = 32;
const CASE_W = 1.42;
const CASE_H = 1.25;
const TAU = Math.PI * 2;

const THEMES = {
  dark: { bg: 0x090a0c, edge: 0xf2f3f0, edgeOp: 0.42, edgeOpHover: 0.78, plank: 0x17191c, env: 0.72, key: 1.25, hemi: 0.55, rim: 0.9, glare: 1 },
  light: { bg: 0xf2f3f0, edge: 0x14161a, edgeOp: 0.24, edgeOpHover: 0.5, plank: 0xc6c8c3, env: 0.95, key: 1.1, hemi: 0.85, rim: 0.45, glare: 0.72 },
};

// Critically-damped-ish spring used for every transform channel so layout,
// focus and pointer changes glide with a small tactile overshoot.
class Spring {
  constructor(v = 0) {
    this.v = v;
    this.vel = 0;
  }
  set(v) {
    this.v = v;
    this.vel = 0;
  }
  step(target, k, c, dt) {
    const a = (target - this.v) * k - this.vel * c;
    this.vel += a * dt;
    this.v += this.vel * dt;
  }
}

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

export function detectWebGL() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl');
    if (!gl) return false;
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return true;
  } catch (e) {
    return false;
  }
}

function makeScuffTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(16,16,16)';
  ctx.fillRect(0, 0, 512, 512);
  let seed = 20261225;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  // soft smudges (large, faint roughness patches)
  for (let i = 0; i < 16; i += 1) {
    const x = rnd() * 512;
    const y = rnd() * 512;
    const r = 40 + rnd() * 90;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(120,120,120,${0.05 + rnd() * 0.06})`);
    g.addColorStop(1, 'rgba(120,120,120,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // hairline scratches
  for (let i = 0; i < 110; i += 1) {
    const x = rnd() * 512;
    const y = rnd() * 512;
    const len = 20 + rnd() * 120;
    const ang = rnd() * TAU;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.strokeStyle = `rgba(${150 + Math.floor(rnd() * 90)},${150 + Math.floor(rnd() * 90)},${160 + Math.floor(rnd() * 80)},${0.12 + rnd() * 0.28})`;
    ctx.lineWidth = 0.6 + rnd() * 0.8;
    ctx.stroke();
  }
  // two long handling marks
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(rnd() * 200, rnd() * 512);
    ctx.quadraticCurveTo(256, 200 + rnd() * 200, 300 + rnd() * 200, rnd() * 512);
    ctx.strokeStyle = 'rgba(200,205,215,0.16)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeGlareTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);
  ctx.save();
  ctx.translate(256, 256);
  ctx.rotate(-0.52);
  const g = ctx.createLinearGradient(-300, 0, 300, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.40, 'rgba(255,255,255,0)');
  g.addColorStop(0.48, 'rgba(255,255,255,0.72)');
  g.addColorStop(0.52, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.58, 'rgba(255,255,255,0.06)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(-320, -340, 640, 680);
  const g2 = ctx.createLinearGradient(-300, 0, 300, 0);
  g2.addColorStop(0, 'rgba(255,255,255,0)');
  g2.addColorStop(0.70, 'rgba(255,255,255,0)');
  g2.addColorStop(0.74, 'rgba(255,255,255,0.34)');
  g2.addColorStop(0.78, 'rgba(255,255,255,0)');
  g2.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(-320, -340, 640, 680);
  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export class SpinStage {
  constructor(canvas, opts) {
    this.canvas = canvas;
    this.albums = opts.albums;
    this.layout = opts.layout || 'wave';
    this.focus = opts.focus || 0;
    this.theme = opts.theme || 'dark';
    this.reduced = !!opts.reduced;
    this.onSelect = opts.onSelect || (() => {});
    this.onInspect = opts.onInspect || (() => {});
    this.hover = -1;
    this.time = 0;
    this.frames = 0;
    this.energy = 0.25;
    this.sheen = 0;
    this.ptr = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, lastX: 0, lastY: 0, active: false };
    this.playing = !this.reduced;
    this.inView = true;
    this.ready = false;
    this.compact = false;
    this.landscape = false;
    this.size = { w: 1, h: 1 };
    this.camZ = 10;
    this.pitch = 0.185;
    this._raf = 0;
    this._last = 0;
    this._disposed = false;
  }

  async init() {
    // Make sure every face used by the canvas artwork is decoded before drawing.
    const loads = [
      '400 60px "Instrument Serif"',
      'italic 400 60px "Instrument Serif"',
      '500 16px Switzer',
      '600 16px Switzer',
      '700 16px Switzer',
      '400 12px "Commit Mono"',
      '700 12px "Commit Mono"',
    ].map((f) => document.fonts.load(f).catch(() => null));
    await Promise.all(loads);
    await document.fonts.ready.catch(() => {});

    const renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer = renderer;
    const gl = renderer.getContext();
    let rasterName = '';
    try {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) rasterName = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
    } catch (e) {
      rasterName = '';
    }
    this.raster = /swiftshader|llvmpipe|software|softpipe|basic render/i.test(rasterName);
    this.rendererName = rasterName.slice(0, 90);
    this.dpr = Math.min(window.devicePixelRatio || 1, this.raster ? 1 : 2);
    renderer.setPixelRatio(this.dpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;

    this.scene = new THREE.Scene();
    const th = THEMES[this.theme] || THEMES.dark;
    this.scene.background = new THREE.Color(th.bg);
    this.fog = new THREE.Fog(th.bg, 8, 15);
    this.scene.fog = this.fog;

    // Studio environment for the clear acrylic reflections.
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    this.envRT = pmrem.fromScene(room, 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = th.env;
    pmrem.dispose();

    this.hemi = new THREE.HemisphereLight(0xffffff, 0x2c3038, th.hemi);
    this.scene.add(this.hemi);
    this.key = new THREE.DirectionalLight(0xffffff, th.key);
    this.key.position.set(3.5, 5, 6);
    this.scene.add(this.key);
    this.rim = new THREE.DirectionalLight(0xbfd6ff, th.rim);
    this.rim.position.set(-6, 2.5, -3.5);
    this.scene.add(this.rim);
    this.fill = new THREE.DirectionalLight(0xffe6c8, 0.35);
    this.fill.position.set(-3, -1.5, 5);
    this.scene.add(this.fill);

    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);
    this.scene.add(this.camera);

    // Shared procedural textures.
    this.scuffTex = makeScuffTexture();
    this.glareTex = makeGlareTexture();

    const geo = {
      tray: new THREE.BoxGeometry(CASE_W, CASE_H, 0.055),
      recess: new THREE.BoxGeometry(CASE_W - 0.14, CASE_H - 0.12, 0.016),
      cover: new THREE.PlaneGeometry(CASE_W - 0.03, CASE_H - 0.035),
      spine: new THREE.PlaneGeometry(0.16, CASE_H - 0.035),
      lid: new THREE.BoxGeometry(CASE_W, CASE_H, 0.036),
      lidEdges: new THREE.EdgesGeometry(new THREE.BoxGeometry(CASE_W, CASE_H, 0.036)),
      glare: new THREE.PlaneGeometry(CASE_W - 0.04, CASE_H - 0.045),
      disc: new THREE.CircleGeometry(0.6, 96),
      discRim: new THREE.CylinderGeometry(0.6, 0.6, 0.014, 96, 1, true),
      hub: new THREE.CircleGeometry(0.115, 40),
      hit: new THREE.BoxGeometry(CASE_W + 0.06, CASE_H + 0.08, 0.22),
      hitDisc: new THREE.CircleGeometry(0.63, 20),
    };
    this.geo = geo;

    const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    this.cases = this.albums.map((album, i) => this._buildCase(album, i, geo, maxAniso, th));

    // Shelf plank: a matte rail under the spines, faded in only in Shelf.
    this.plankMat = new THREE.MeshStandardMaterial({ color: th.plank, roughness: 0.6, metalness: 0.2, transparent: true, opacity: 0 });
    this.plank = new THREE.Mesh(new THREE.BoxGeometry(1, 0.04, 0.4), this.plankMat);
    this.plank.position.set(0, -0.68, -0.03);
    this.plank.visible = false;
    this.scene.add(this.plank);
    this.plankOp = 0;

    this.raycaster = new THREE.Raycaster();
    this._ndc = new THREE.Vector2();
    this._v = new THREE.Vector3();
    this._v2 = new THREE.Vector3();

    this._bindEvents();
    this.ready = true;
    this.resize();
    if (this.reduced) {
      this.snapAndRender();
    } else {
      this._startLoop();
    }
    this.canvas.dataset.ready = '1';
    this.canvas.dataset.mode = this.reduced ? 'static' : 'webgl';
    this.canvas.dataset.reduced = this.reduced ? '1' : '0';
    this.canvas.dataset.raster = this.raster ? '1' : '0';
  }

  _buildCase(album, i, geo, maxAniso, th) {
    const group = new THREE.Group();
    group.userData.index = i;

    const trayMat = new THREE.MeshStandardMaterial({ color: 0x14161a, roughness: 0.42, metalness: 0.35, clearcoat: 0.4 });
    const tray = new THREE.Mesh(geo.tray, trayMat);
    tray.position.z = -0.028;
    group.add(tray);

    const recessMat = new THREE.MeshStandardMaterial({ color: 0x0a0b0d, roughness: 0.7, metalness: 0.1 });
    const recess = new THREE.Mesh(geo.recess, recessMat);
    recess.position.z = 0.004;
    group.add(recess);

    const coverTex = new THREE.CanvasTexture(makeCoverCanvas(album, 512));
    coverTex.colorSpace = THREE.SRGBColorSpace;
    coverTex.anisotropy = maxAniso;
    const coverMat = new THREE.MeshBasicMaterial({ map: coverTex, toneMapped: false });
    const cover = new THREE.Mesh(geo.cover, coverMat);
    cover.position.z = 0.014;
    group.add(cover);

    const spineTex = new THREE.CanvasTexture(makeSpineCanvas(album, 128, 1024));
    spineTex.colorSpace = THREE.SRGBColorSpace;
    spineTex.anisotropy = maxAniso;
    const spineMat = new THREE.MeshBasicMaterial({ map: spineTex, toneMapped: false });
    const spine = new THREE.Mesh(geo.spine, spineMat);
    spine.rotation.y = -Math.PI / 2;
    spine.position.set(-CASE_W / 2 + 0.004, 0, -0.004);
    group.add(spine);

    const lidMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
      roughness: 0.85,
      roughnessMap: this.scuffTex,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.45,
      depthWrite: false,
    });
    const lid = new THREE.Mesh(geo.lid, lidMat);
    lid.position.z = 0.062;
    lid.renderOrder = 3;
    group.add(lid);

    const edgeMat = new THREE.LineBasicMaterial({ color: th.edge, transparent: true, opacity: th.edgeOp });
    const edges = new THREE.LineSegments(geo.lidEdges, edgeMat);
    edges.position.z = 0.062;
    group.add(edges);

    // Scuff / inner-frame highlight on the front cover face
    const glareMat = new THREE.MeshBasicMaterial({
      map: this.glareTex,
      transparent: true,
      opacity: 0.08,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const glare = new THREE.Mesh(geo.glare, glareMat);
    glare.position.z = 0.086;
    glare.renderOrder = 4;
    group.add(glare);

    // Disc: slid out to the right of the focused case and spun in its plane.
    const discGroup = new THREE.Group();
    discGroup.position.set(0, 0, 0.1);
    const discMat = createDiscMaterial(album.hue);
    const disc = new THREE.Mesh(geo.disc, discMat);
    disc.renderOrder = 2;
    discGroup.add(disc);
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xb9bdc6, roughness: 0.28, metalness: 0.9 });
    const discRim = new THREE.Mesh(geo.discRim, rimMat);
    discRim.rotation.x = Math.PI / 2;
    discGroup.add(discRim);
    const hubMat = new THREE.MeshStandardMaterial({ color: 0x8f949e, roughness: 0.3, metalness: 0.7 });
    const hub = new THREE.Mesh(geo.hub, hubMat);
    hub.position.z = -0.002;
    discGroup.add(hub);
    const backDisc = new THREE.Mesh(geo.disc, discMat);
    backDisc.position.z = -0.006;
    backDisc.rotation.y = Math.PI;
    discGroup.add(backDisc);
    discGroup.scale.setScalar(0.001);
    group.add(discGroup);

    // Invisible raycaster targets (colorWrite off so nothing is drawn).
    const hitMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
    const hit = new THREE.Mesh(geo.hit, hitMat);
    hit.position.z = 0.04;
    hit.userData.index = i;
    group.add(hit);
    const hitDisc = new THREE.Mesh(geo.hitDisc, hitMat);
    hitDisc.userData.index = i;
    discGroup.add(hitDisc);

    this.scene.add(group);

    return {
      album,
      index: i,
      group,
      discGroup,
      discMat,
      glareMat,
      edgeMat,
      coverMat,
      spineMat,
      lidMat,
      trayMat,
      hit,
      hitDisc,
      spin: 0.4 + ((i * 37) % 10) * 0.03,
      spinPhase: i * 1.7,
      // spring channels
      sx: new Spring(0),
      sy: new Spring(0),
      sz: new Spring(0),
      srx: new Spring(0),
      sry: new Spring(0),
      srz: new Spring(0),
      ss: new Spring(1),
      sdx: new Spring(0),
      sds: new Spring(0.001),
      sdz: new Spring(0.1),
      sbright: new Spring(1),
      hitList: [hit, hitDisc],
    };
  }

  _bindEvents() {
    const c = this.canvas;
    this._onMove = (e) => {
      const rect = c.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      const p = this.ptr;
      p.vx = nx - (p.active ? p.tx : nx);
      p.vy = ny - (p.active ? p.ty : ny);
      p.tx = clamp(nx, -1, 1);
      p.ty = clamp(ny, -1, 1);
      p.active = true;
      this._hoverAt(e.clientX, e.clientY);
      if (this.reduced) this.snapAndRender();
    };
    this._onLeave = () => {
      this.ptr.active = false;
      this.ptr.tx = 0;
      this.ptr.ty = 0;
      if (this.hover !== -1) {
        this.hover = -1;
        this.canvas.dataset.hover = '';
        this.canvas.style.cursor = '';
      }
      if (this.reduced) this.snapAndRender();
    };
    this._onClick = (e) => {
      const rect = c.getBoundingClientRect();
      const hit = this._hoverAt(e.clientX, e.clientY, true);
      if (hit == null) return;
      if (hit === this.focus) this.onInspect(hit);
      else this.onSelect(hit);
    };
    this._onDown = (e) => {
      // tactile press: add a tiny impulse of energy to the sheen
      this.energy = Math.min(1.3, this.energy + 0.35);
    };
    c.addEventListener('pointermove', this._onMove);
    c.addEventListener('pointerleave', this._onLeave);
    c.addEventListener('pointerdown', this._onDown);
    c.addEventListener('click', this._onClick);

    this._ro = new ResizeObserver(() => this.resize());
    this._ro.observe(c.parentElement);
    this._io = new IntersectionObserver((entries) => {
      const e = entries[0];
      this.inView = e.isIntersecting;
      this.playing = !this.reduced && this.inView && !this._disposed;
    }, { threshold: 0.02 });
    this._io.observe(c);
  }

  _hoverAt(clientX, clientY, force = false) {
    const rect = this.canvas.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    if (nx < -1 || nx > 1 || ny < -1 || ny > 1) return null;
    this._ndc.set(nx, ny);
    this.raycaster.setFromCamera(this._ndc, this.camera);
    const targets = [];
    for (const rec of this.cases) {
      targets.push(rec.hit);
      if (rec.sds.v > 0.4) targets.push(rec.hitDisc);
    }
    const hits = this.raycaster.intersectObjects(targets, false);
    const idx = hits.length ? hits[0].object.userData.index : -1;
    if (force) return idx === -1 ? null : idx;
    if (idx !== this.hover) {
      this.hover = idx;
      this.canvas.dataset.hover = idx === -1 ? '' : String(idx);
      this.canvas.style.cursor = idx === -1 ? '' : 'pointer';
      if (this.reduced) this.snapAndRender();
    }
    return idx === -1 ? null : idx;
  }

  // --------------------------------------------------------------- layout math
  fitConfig() {
    const { w, h } = this.size;
    const L = this.layout;
    if (w < 640) return L === 'wave' ? { fitW: 2.95, fy: 0.34 } : { fitW: 2.45, fy: 0.365 };
    if (h < 540 && w > h) return L === 'wave' ? { fitW: 6.6, fy: 0.44 } : { fitW: 4.4, fy: 0.44 };
    if (w < 1024) return L === 'wave' ? { fitW: 7.6, fy: 0.4 } : { fitW: 5.0, fy: 0.41 };
    return L === 'wave' ? { fitW: 9.2, fy: 0.405 } : { fitW: 5.8, fy: 0.4 };
  }

  targetCamZ() {
    const { w, h } = this.size;
    const aspect = w / h;
    const halfH = (this.fitConfig().fitW / 2) / aspect;
    return halfH / Math.tan(((FOV * Math.PI) / 180) / 2);
  }

  caseTargets(i) {
    const { layout, focus, compact, hover } = this;
    const px = this.ptr.x;
    const py = this.ptr.y;
    const d = i - focus;
    const t = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, dx: 0, ds: 0.001, dz: 0.1, bright: 0.84 };
    if (layout === 'wave') {
      const spacing = compact ? 0.56 : 0.66;
      const ph = i * 0.95;
      t.x = d * spacing;
      t.z = Math.sin(ph) * 0.34 - Math.min(Math.abs(d), 6) * 0.17;
      t.y = Math.sin(i * 0.8 + 0.5) * 0.09;
      t.ry = -d * 0.05 + Math.sin(ph) * 0.07;
      t.rz = Math.sin(i * 0.8) * 0.03;
      t.s = 1 - Math.min(Math.abs(d), 5) * 0.018;
      t.bright = Math.max(0.72, 0.9 - Math.abs(d) * 0.03);
      if (d === 0) {
        t.z += 0.62;
        t.y += 0.02;
        t.ry *= 0.28;
        t.rz *= 0.3;
        t.s = 1.1;
        t.dx = compact ? 0.62 : 0.78;
        t.ds = compact ? 0.84 : 0.96;
        t.dz = 0.118;
        t.bright = 1;
      }
    } else {
      const pitch = compact ? 0.22 : 0.185;
      t.x = d * pitch;
      t.y = ((i % 3) - 1) * 0.008;
      t.ry = Math.PI / 2;
      t.rz = ((i % 5) - 2) * 0.006;
      t.z = -0.02 + (i % 2) * 0.014;
      t.bright = Math.max(0.74, 0.92 - Math.abs(d) * 0.025);
      if (d === 0) {
        t.z = 0.64;
        t.y = 0.075;
        t.ry = 0;
        t.rz = 0;
        t.s = 1.08;
        t.dx = compact ? 0.62 : 0.78;
        t.ds = compact ? 0.84 : 0.96;
        t.dz = 0.118;
        t.bright = 1;
      }
    }
    // Pointer tilt: the focused case leans toward the pointer, others follow softly.
    const tilt = d === 0 ? 1 : 0.34;
    t.ry += px * 0.2 * tilt;
    t.rx = -py * 0.13 * tilt;
    if (i === hover) {
      if (d === 0) {
        t.s *= 1.045;
        t.z += 0.05;
        t.rx -= py * 0.04;
      } else {
        t.y += 0.055;
        t.z += 0.17;
        t.s *= 1.04;
        t.ry += px * 0.07;
      }
      t.bright = 1;
    }
    // Quiet idle breathing on the focused case only.
    if (!this.reduced) t.y += Math.sin(this.time * 0.9 + i * 0.7) * 0.008 * (d === 0 ? 1 : 0.45);
    return t;
  }

  _stepAll(dt, snap = false) {
    const K = 115;
    const C = 17.5; // zeta ≈ 0.82, a small settle overshoot
    let move = 0;
    for (const rec of this.cases) {
      const t = this.caseTargets(rec.index);
      if (snap) {
        rec.sx.set(t.x); rec.sy.set(t.y); rec.sz.set(t.z);
        rec.srx.set(t.rx); rec.sry.set(t.ry); rec.srz.set(t.rz); rec.ss.set(t.s);
        rec.sdx.set(t.dx); rec.sds.set(t.ds); rec.sdz.set(t.dz); rec.sbright.set(t.bright);
      } else {
        move += Math.abs(t.x - rec.sx.v) + Math.abs(t.y - rec.sy.v) + Math.abs(t.z - rec.sz.v)
          + Math.abs(t.ry - rec.sry.v) * 1.4 + Math.abs(t.s - rec.ss.v) * 2
          + Math.abs(t.dx - rec.sdx.v) + Math.abs(t.ds - rec.sds.v) * 1.5;
        rec.sx.step(t.x, K, C, dt);
        rec.sy.step(t.y, K, C, dt);
        rec.sz.step(t.z, K, C, dt);
        rec.srx.step(t.rx, K, C, dt);
        rec.sry.step(t.ry, K, C, dt);
        rec.srz.step(t.rz, K, C, dt);
        rec.ss.step(t.s, K, C, dt);
        rec.sdx.step(t.dx, K, C, dt);
        rec.sds.step(t.ds, K, C, dt);
        rec.sdz.step(t.dz, K, C, dt);
        rec.sbright.step(t.bright, K, C, dt);
      }
      rec.group.position.set(rec.sx.v, rec.sy.v, rec.sz.v);
      rec.group.rotation.set(rec.srx.v, rec.sry.v, rec.srz.v);
      rec.group.scale.setScalar(rec.ss.v);
      rec.discGroup.position.set(rec.sdx.v, 0, rec.sdz.v);
      const ds = Math.max(0.001, rec.sds.v);
      rec.discGroup.scale.setScalar(ds);
      rec.coverMat.color.setScalar(rec.sbright.v);
      rec.spineMat.color.setScalar(Math.max(0.78, rec.sbright.v));
    }
    return move;
  }

  _updateUniforms(dt, move, snap = false) {
    // Sheen + energy (drives the diffraction bands and glare sweep).
    const th = THEMES[this.theme] || THEMES.dark;
    const speed = Math.min(1, Math.hypot(this.ptr.vx, this.ptr.vy) * 6);
    if (!snap) {
      this.ptr.vx *= Math.exp(-5 * dt);
      this.ptr.vy *= Math.exp(-5 * dt);
    }
    const layoutEnergy = Math.min(0.6, move * 0.05);
    const eTarget = this.reduced ? 0.3 : 0.22 + speed * 0.55 + layoutEnergy + (this.hover >= 0 ? 0.12 : 0);
    this.energy = snap ? eTarget : this.energy + (eTarget - this.energy) * (1 - Math.exp(-5.5 * dt));
    const sheenT = clamp(this.ptr.x * 0.85 + (this.layout === 'shelf' ? 0.22 : 0) + Math.sin(this.time * 0.45) * 0.12, -1, 1);
    this.sheen = snap ? sheenT : this.sheen + (sheenT - this.sheen) * (1 - Math.exp(-6 * dt));

    // Glare texture slides with the pointer.
    this.glareTex.offset.x = -this.ptr.x * 0.28 + Math.sin(this.time * 0.25) * 0.04;
    this.glareTex.offset.y = -this.ptr.y * 0.16;

    for (const rec of this.cases) {
      const d = rec.index - this.focus;
      const focused = d === 0;
      const hovered = rec.index === this.hover;
      rec.discMat.uniforms.uTime.value = this.time;
      rec.discMat.uniforms.uSheen.value = this.sheen;
      rec.discMat.uniforms.uEnergy.value = this.energy;
      const rotSpeed = (0.55 + (focused ? 0.95 : 0) + (hovered ? 0.5 : 0)) * (this.reduced ? 0 : 1);
      rec.spinPhase += dt * rotSpeed;
      rec.discGroup.rotation.z = rec.spinPhase + rec.index * 0.6;
      // Glare plane: swipes across the case, brighter when focused or hovered.
      const gOp = (focused ? 0.22 : hovered ? 0.26 : 0.07) * th.glare * (0.8 + this.energy * 0.35);
      rec.glareMat.opacity += (gOp - rec.glareMat.opacity) * (snap ? 1 : Math.min(1, dt * 9));
      rec.edgeMat.opacity += ((hovered ? th.edgeOpHover : focused ? th.edgeOp * 1.25 : th.edgeOp) - rec.edgeMat.opacity) * (snap ? 1 : Math.min(1, dt * 9));
    }
  }

  _updateCamera(dt, snap = false) {
    const camTarget = this.targetCamZ();
    if (snap || this.reduced) this.camZ = camTarget;
    else this.camZ += (camTarget - this.camZ) * (1 - Math.exp(-4.5 * dt));
    const tanHalf = Math.tan(((FOV * Math.PI) / 180) / 2);
    const Hv = 2 * this.camZ * tanHalf;
    const fy = this.fitConfig().fy;
    const lookY = -(0.5 - fy) * Hv;
    const t = this.reduced ? 0 : this.time;
    const driftX = Math.sin(t * 0.23) * 0.11;
    const driftY = Math.sin(t * 0.31 + 1.1) * 0.045;
    // On phones, nudge the view axis right so the case + exposed disc sit centred.
    const shiftX = this.compact ? 0.165 : 0;
    const camX = this.ptr.x * 0.36 + driftX;
    const camY = lookY + 0.26 + this.ptr.y * 0.17 + driftY;
    this.camera.position.set(camX, camY, this.camZ);
    this.camera.lookAt(this.ptr.x * 0.07 + shiftX, lookY + this.ptr.y * 0.045, 0);
    this.fog.near = this.camZ - 0.1;
    this.fog.far = this.camZ + 4.8;

    // Shelf plank fade; the rail follows the row so it always sits under the spines.
    const th = THEMES[this.theme] || THEMES.dark;
    const plankTarget = this.layout === 'shelf' ? 1 : 0;
    this.plankOp = snap || this.reduced ? plankTarget : this.plankOp + (plankTarget - this.plankOp) * (1 - Math.exp(-6 * dt));
    this.plank.visible = this.plankOp > 0.012;
    this.plankMat.opacity = Math.max(0, Math.min(1, this.plankOp));
    this.plankMat.color.setHex(th.plank);
    const pitch = this.compact ? 0.22 : 0.185;
    this.plank.scale.x = 11 * pitch + 0.66;
    this.plank.position.x = (5.5 - this.focus) * pitch;
  }

  _frame(dt, snap = false) {
    const raw = Math.min(0.3, Math.max(0.001, dt));
    const still = snap || this.reduced;
    if (!still) {
      this.time += raw;
      // smooth pointer
      const k = 1 - Math.exp(-7 * raw);
      this.ptr.x += (this.ptr.tx - this.ptr.x) * k;
      this.ptr.y += (this.ptr.ty - this.ptr.y) * k;
    } else {
      this.ptr.x = this.ptr.tx;
      this.ptr.y = this.ptr.ty;
      this.ptr.vx = 0;
      this.ptr.vy = 0;
    }
    // Sub-step the springs so transitions keep real-time pacing even when a slow
    // software rasterizer only delivers a few frames per second.
    const steps = still ? 1 : Math.max(1, Math.ceil(raw / 0.016));
    const h = raw / steps;
    let move = 0;
    for (let s = 0; s < steps; s += 1) {
      move = this._stepAll(h, still);
    }
    this._updateUniforms(raw, move, still);
    this._updateCamera(raw, still);
    this.renderNow();
    this.frames += 1;
  }

  _startLoop() {
    this._last = performance.now();
    const tick = (now) => {
      if (this._disposed) return;
      this._raf = requestAnimationFrame(tick);
      const dt = Math.min(0.3, Math.max(0.001, (now - this._last) / 1000));
      this._last = now;
      if (!this.inView) return;
      this._frame(dt, false);
    };
    this._raf = requestAnimationFrame(tick);
  }

  renderNow() {
    this.renderer.render(this.scene, this.camera);
  }

  snapAndRender() {
    if (!this.ready) return;
    this._frame(0.016, true);
  }

  // ------------------------------------------------------------------ public
  setFocus(i) {
    const next = clamp(i, 0, this.albums.length - 1);
    if (next === this.focus) return;
    this.focus = next;
    if (this.reduced) this.snapAndRender();
  }

  setLayout(layout) {
    if (layout === this.layout) return;
    this.layout = layout;
    if (this.reduced) this.snapAndRender();
  }

  setTheme(theme) {
    this.theme = theme;
    const th = THEMES[theme] || THEMES.dark;
    this.scene.background.setHex(th.bg);
    this.fog.color.setHex(th.bg);
    this.scene.environmentIntensity = th.env;
    this.hemi.intensity = th.hemi;
    this.key.intensity = th.key;
    this.rim.intensity = th.rim;
    for (const rec of this.cases) {
      rec.edgeMat.color.setHex(th.edge);
      rec.trayMat.color.setHex(theme === 'light' ? 0x2a2d31 : 0x14161a);
    }
    this.plankMat.color.setHex(th.plank);
    if (this.reduced) this.snapAndRender();
  }

  resize() {
    if (!this.renderer) return;
    const parent = this.canvas.parentElement;
    const w = Math.max(1, parent.clientWidth);
    const h = Math.max(1, parent.clientHeight);
    if (w === this.size.w && h === this.size.h) return;
    this.size = { w, h };
    this.compact = w < 640;
    this.landscape = h < 540 && w > h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.camZ = this.targetCamZ();
    if (this.ready && this.reduced) this.snapAndRender();
  }

  getState() {
    let maxV = 0;
    let move = 0;
    const keys = ['sx', 'sy', 'sz', 'srx', 'sry', 'srz', 'ss', 'sdx', 'sds', 'sdz', 'sbright'];
    if (this.cases) {
      for (const r of this.cases) {
        for (const k of keys) {
          const sp = r[k];
          maxV = Math.max(maxV, Math.abs(sp.vel));
          move += Math.abs(sp.v);
        }
      }
    }
    return {
      mode: this.reduced ? 'static' : 'webgl',
      layout: this.layout,
      focus: this.focus,
      hover: this.hover,
      frames: this.frames,
      playing: this.playing,
      reduced: this.reduced,
      raster: this.raster,
      renderer: this.rendererName,
      dpr: this.dpr,
      time: +this.time.toFixed(3),
      energy: +this.energy.toFixed(3),
      sheen: +this.sheen.toFixed(3),
      settled: maxV < 0.16,
      plankOp: +this.plankOp.toFixed(3),
      pointer: [+this.ptr.x.toFixed(3), +this.ptr.y.toFixed(3)],
      camera: this.camera ? [+this.camera.position.x.toFixed(4), +this.camera.position.y.toFixed(4), +this.camera.position.z.toFixed(4)] : [0, 0, 0],
      cases: this.cases
        ? this.cases.map((r) => ({
            i: r.index,
            pos: [+r.sx.v.toFixed(3), +r.sy.v.toFixed(3), +r.sz.v.toFixed(3)],
            rot: [+r.srx.v.toFixed(3), +r.sry.v.toFixed(3), +r.srz.v.toFixed(3)],
            scale: +r.ss.v.toFixed(3),
            discX: +r.sdx.v.toFixed(3),
            discScale: +r.sds.v.toFixed(3),
            spin: +r.spinPhase.toFixed(3),
          }))
        : [],
    };
  }

  projectCase(i) {
    const rec = this.cases[i];
    const rect = this.canvas.getBoundingClientRect();
    this._v.copy(rec.group.position);
    this._v.project(this.camera);
    return {
      x: (this._v.x * 0.5 + 0.5) * rect.width,
      y: (-this._v.y * 0.5 + 0.5) * rect.height,
      w: rect.width,
      h: rect.height,
    };
  }

  _projectWorld(v3) {
    const rect = this.canvas.getBoundingClientRect();
    const p = v3.clone().project(this.camera);
    return {
      x: (p.x * 0.5 + 0.5) * rect.width,
      y: (-p.y * 0.5 + 0.5) * rect.height,
      w: rect.width,
      h: rect.height,
    };
  }

  // Project a local offset on case i (in case units) to canvas pixels.
  projectCasePoint(i, lx = 0, ly = 0) {
    const rec = this.cases[i];
    const v = new THREE.Vector3(lx, ly, 0.06);
    rec.group.updateMatrixWorld();
    v.applyMatrix4(rec.group.matrixWorld);
    return this._projectWorld(v);
  }

  // Public raycast helper: which case index would a click at canvas (x, y) hit?
  hoverAt(x, y) {
    const rect = this.canvas.getBoundingClientRect();
    return this._hoverAt(rect.left + x, rect.top + y, true);
  }

  projectDisc(i) {
    const rec = this.cases[i];
    const center = new THREE.Vector3();
    rec.discGroup.getWorldPosition(center);
    // radius in world units along world X (independent of the disc's spin angle)
    const ws = rec.discGroup.getWorldScale(new THREE.Vector3()).x;
    const edge = center.clone().add(new THREE.Vector3(0.6 * ws, 0, 0));
    const c = this._projectWorld(center);
    const e = this._projectWorld(edge);
    return { x: c.x, y: c.y, radiusPx: Math.abs(e.x - c.x), w: c.w, h: c.h };
  }

  // Full-canvas pixel statistics: mean colour, luminance spread, chroma ratio and a hash.
  probe() {
    this.renderNow();
    const gl = this.renderer.getContext();
    const w = gl.drawingBufferWidth;
    const h = gl.drawingBufferHeight;
    const buf = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, buf);
    const step = Math.max(1, Math.floor(Math.max(w, h) / 320));
    let n = 0; let sr = 0; let sg = 0; let sb = 0; let sl = 0; let sl2 = 0; let chroma = 0; let bright = 0; let dark = 0;
    let sig = 2166136261 >>> 0;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const i = (y * w + x) * 4;
        const r = buf[i]; const g = buf[i + 1]; const b = buf[i + 2];
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        sr += r; sg += g; sb += b; sl += lum; sl2 += lum * lum; n += 1;
        const mx = Math.max(r, g, b); const mn = Math.min(r, g, b);
        if (mx - mn > 34) chroma += 1;
        if (lum > 150) bright += 1;
        if (lum < 40) dark += 1;
        sig ^= (r + (g << 8) + (b << 16) + x * 31 + y * 17) >>> 0;
        sig = Math.imul(sig, 16777619) >>> 0;
      }
    }
    const ml = sl / n;
    return {
      size: [w, h],
      mean: [Math.round(sr / n), Math.round(sg / n), Math.round(sb / n)],
      lum: Math.round(ml),
      lumStd: Math.round(Math.sqrt(Math.max(0, sl2 / n - ml * ml))),
      chromaRatio: +(chroma / n).toFixed(4),
      brightRatio: +(bright / n).toFixed(4),
      darkRatio: +(dark / n).toFixed(4),
      sig,
    };
  }

  // Pixel statistics inside the exposed disc of case i: saturation, hue spread
  // (0 = single colour, 1 = full spectrum), luminance and a hash for motion diffs.
  probeDisc(i) {
    const rec = this.cases[i];
    this.renderNow();
    const gl = this.renderer.getContext();
    const w = gl.drawingBufferWidth;
    const h = gl.drawingBufferHeight;
    const buf = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, buf);
    const pr = this.projectDisc(i);
    const dpr = this.renderer.getPixelRatio();
    const cx = pr.x * dpr;
    const cy = (this.size.h - pr.y) * dpr;
    const rad = Math.max(6, pr.radiusPx * dpr * 0.72);
    let n = 0; let sat = 0; let cs = 0; let sn = 0; let sl = 0;
    let sig = 2166136261 >>> 0;
    const step = Math.max(1, Math.floor(rad / 28));
    for (let y = Math.max(0, Math.floor(cy - rad)); y < Math.min(h, cy + rad); y += step) {
      for (let x = Math.max(0, Math.floor(cx - rad)); x < Math.min(w, cx + rad); x += step) {
        const dx = x - cx; const dy = y - cy;
        if (dx * dx + dy * dy > rad * rad) continue;
        const idx = (y * w + x) * 4;
        const r = buf[idx]; const g = buf[idx + 1]; const b = buf[idx + 2];
        n += 1;
        const mx = Math.max(r, g, b); const mn = Math.min(r, g, b);
        const s = mx === 0 ? 0 : (mx - mn) / mx;
        sl += 0.2126 * r + 0.7152 * g + 0.0722 * b;
        if (s > 0.18 && mx > 60) {
          let hue = 0;
          const d = mx - mn;
          if (mx === r) hue = ((g - b) / d + 6) % 6;
          else if (mx === g) hue = (b - r) / d + 2;
          else hue = (r - g) / d + 4;
          hue /= 6;
          sat += 1;
          cs += Math.cos(hue * TAU);
          sn += Math.sin(hue * TAU);
        }
        sig ^= (r + (g << 8) + (b << 16) + x * 13 + y * 7) >>> 0;
        sig = Math.imul(sig, 16777619) >>> 0;
      }
    }
    const R = sat > 0 ? Math.sqrt(cs * cs + sn * sn) / sat : 1;
    return {
      n,
      center: [Math.round(pr.x), Math.round(pr.y)],
      radiusPx: Math.round(pr.radiusPx),
      satRatio: n ? +(sat / n).toFixed(3) : 0,
      hueSpread: +(1 - R).toFixed(3),
      lum: n ? Math.round(sl / n) : 0,
      sig,
    };
  }

  dispose() {
    this._disposed = true;
    cancelAnimationFrame(this._raf);
    this._ro?.disconnect();
    this._io?.disconnect();
    const c = this.canvas;
    c.removeEventListener('pointermove', this._onMove);
    c.removeEventListener('pointerleave', this._onLeave);
    c.removeEventListener('pointerdown', this._onDown);
    c.removeEventListener('click', this._onClick);
    try {
      this.envRT?.dispose();
      this.renderer?.dispose();
    } catch (e) {}
  }
}
