// DeskStage — owns the renderer, camera springs, raycasting, view choreography
// (banding-wheel vessel swap + spin, glazes board zoom + tile cursor, kiln mood light,
// wire-cutter focus, notebook opening) and all pointer / keyboard input for the glaze workbench.
import * as THREE from 'three';
import { buildScene, HEAD_TOP } from './scene.js';
import { LAYOUT, NOTEBOOK, TILEBOARD, propsLayout, tileCenter } from './layout.js';

const DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ss = (x) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

class Spring {
  constructor(v = 0, k = 90, c = 18) {
    this.v = v;
    this.target = v;
    this.vel = 0;
    this.k = k;
    this.c = c;
  }
  set(t) { this.target = t; }
  snap(t) { this.target = t; this.v = t; this.vel = 0; }
  step(dt) {
    const n = Math.min(26, Math.max(2, Math.ceil(dt / 0.008)));
    const h = dt / n;
    for (let i = 0; i < n; i += 1) {
      const a = -this.k * (this.v - this.target) - this.c * this.vel;
      this.vel += a * h;
      this.v += this.vel * h;
    }
    return this.v;
  }
}

const LIFTS = ['wheel', 'tiles', 'tools', 'notebook', 'tag'];
const VIEWS = ['desk', 'vessels', 'glazes', 'process', 'notes', 'contact'];
const TABS = ['exhibitions', 'stockists', 'press'];
const VESSEL_COUNT = 6;
const TILE_COUNT = 12;

// Oxidation: neutral studio daylight. Reduction: smoky warm kiln room with ember glow.
const OX = {
  hemiSky: new THREE.Color('#e8ede9'),
  hemiGround: new THREE.Color('#36322c'),
  key: new THREE.Color('#fff5e6'),
  fill: new THREE.Color('#c9dcda'),
  rim: new THREE.Color('#f1e9d8'),
  hemiInt: 1.26,
  keyInt: 2.3,
  fillInt: 0.55,
  rimInt: 0.26,
  exp: 1.03,
  glowA: 0,
  glowB: 0,
};
const RED = {
  hemiSky: new THREE.Color('#f2c59c'),
  hemiGround: new THREE.Color('#2c1e17'),
  key: new THREE.Color('#ffb072'),
  fill: new THREE.Color('#cf9672'),
  rim: new THREE.Color('#ffc79a'),
  hemiInt: 0.72,
  keyInt: 2.7,
  fillInt: 0.24,
  rimInt: 0.42,
  exp: 1.02,
  glowA: 22,
  glowB: 11,
};

const HOVER_RING = {
  wheel: { sx: 1.95, sz: 1.95 },
  tiles: { sx: 1.95, sz: 1.56 },
  tools: { sx: 2.0, sz: 1.5 },
  notebook: { sx: 1.68, sz: 2.05 },
  tag: { sx: 1.62, sz: 1.34 },
};

export class DeskStage {
  constructor(canvas, { onChange, onOpenVessel } = {}) {
    this.canvas = canvas;
    this.onChange = onChange || (() => {});
    this.onOpenVessel = onOpenVessel || (() => {});
    this.reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.vw = 1;
    this.vh = 1;
    this.aspect = 1;
    this.portrait = false;
    this.propLayout = propsLayout(false);
    this.layout = this.propLayout.desk;

    this.state = {
      view: 'desk',
      vesselIndex: 0,
      tileIndex: 0,
      notesTab: 'exhibitions',
      kiln: false,
      hover: null,
      reduced: this.reduced,
    };

    // camera springs
    this.camPos = new Spring(0, 58, 15.2);
    this.camPosY = new Spring(14, 58, 15.2);
    this.camPosZ = new Spring(4, 58, 15.2);
    this.camTgtX = new Spring(0, 58, 15.2);
    this.camTgtY = new Spring(0, 58, 15.2);
    this.camTgtZ = new Spring(0.1, 58, 15.2);
    this.camUpX = new Spring(0, 60, 16);
    this.camUpY = new Spring(0, 60, 16);
    this.camUpZ = new Spring(-1, 60, 16);
    this.camFov = new Spring(36, 70, 17);

    // desk pan / parallax
    this.panX = new Spring(0, 105, 21);
    this.panZ = new Spring(0, 105, 21);
    this.parX = new Spring(0, 45, 13);
    this.parZ = new Spring(0, 45, 13);

    // object springs
    this.lifts = {};
    LIFTS.forEach((k) => { this.lifts[k] = new Spring(0, 220, 25); });
    this.popT = new Spring(1, 190, 20);
    this.spinT = new Spring(0, 60, 14);
    this.hlT = new Spring(0, 180, 24);
    this.kilnT = new Spring(0, 78, 17.5);
    this.bookT = new Spring(0, 50, 14);
    this.tileX = new Spring(0, 150, 20);
    this.tileZ = new Spring(0, 150, 20);
    this.tileGlow = new Spring(0, 140, 18);
    this.spin = 0;
    this.idleSpin = 0;
    this.time = 0;

    // input state
    this.dragMode = null;
    this.drag = null;
    this.pointer = { x: 0, y: 0, inside: false };
    this.wheelAcc = 0;
    this.lastEmit = '';
    this.disposed = false;
    this.vel = { x: 0, z: 0 };
    this.hoverKey = null;
    this.tmpV = new THREE.Vector3();

    const c0 = tileCenter(0);
    this.tileX.snap(c0.x);
    this.tileZ.snap(c0.z - 0.04);
  }

  async init() {
    this.sceneKit = await buildScene();
    this.scene = this.sceneKit.scene;
    this.hitMeshes = this.sceneKit.hitMeshes;
    this.p = this.sceneKit.parts;
    this.lights = this.sceneKit.lights;

    this.debugParams = new URLSearchParams(window.location.search);
    this.renderer = this.makeRenderer(this.canvas);
    this.ctxLost = 0;
    this.ctxRestored = 0;

    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 150);
    this.camera.up.set(0, 0, -1);
    this.ray = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();
    this.tv = new THREE.Vector3();

    this.resize(true);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    this.bindCanvas();

    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onMq = (e) => { this.reduced = e.matches; this.state.reduced = e.matches; if (e.matches) this.snapAll(); };
    if (this.mq.addEventListener) this.mq.addEventListener('change', this.onMq);

    // apply the current notebook tab + kiln texture
    this.p.pageMat.map = this.p.pageTex[this.state.notesTab];
    this.p.pageMat.needsUpdate = true;
    this.p.tileMat.map = this.state.kiln ? this.p.tileTexRed : this.p.tileTexOx;
    this.p.tileMat.needsUpdate = true;

    this.snapAll();
    this.lastTime = performance.now();
    this.loop = this.loop.bind(this);
    this.raf = requestAnimationFrame(this.loop);
    return this;
  }

  bindCanvas() {
    const c = this.canvas;
    c.addEventListener('pointerdown', this.onPointerDown);
    c.addEventListener('pointermove', this.onPointerMove);
    c.addEventListener('pointerup', this.onPointerUp);
    c.addEventListener('pointercancel', this.onPointerUp);
    c.addEventListener('pointerleave', this.onPointerLeave);
    c.addEventListener('wheel', this.onWheel, { passive: false });
    c.addEventListener('webglcontextlost', this.onContextLost);
    c.addEventListener('webglcontextrestored', this.onContextRestored);
  }

  makeRenderer(canvas) {
    const q = this.debugParams || new URLSearchParams(window.location.search);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: q.get('aa') !== '0', powerPreference: 'high-performance' });
    renderer.shadowMap.enabled = q.get('shadow') !== 'off';
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    return renderer;
  }

  onContextLost = (ev) => {
    ev.preventDefault();
    this.ctxLost += 1;
  };

  onContextRestored = () => {
    this.ctxRestored += 1;
    if (this.renderer) this.renderer.shadowMap.needsUpdate = true;
    if (this.scene) {
      this.scene.traverse((o) => {
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => { m.needsUpdate = true; });
      });
    }
    this.lastTime = performance.now();
  };

  onResize = () => {
    this.resize(false);
    if (this.reduced) this.snapAll();
  };

  resize(force = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.vw = w;
    this.vh = h;
    this.aspect = w / h;
    const wasPortrait = this.portrait;
    this.portrait = this.aspect < 0.82;
    this.propLayout = propsLayout(this.portrait);
    this.layout = this.propLayout.desk;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    if (force || wasPortrait !== this.portrait) {
      if (this.reduced) this.snapAll();
      else if (this.p) this.applyLayoutToScene();
    }
  }

  applyLayoutToScene() {
    // reposition the static groups immediately so a rotation never shows props in flight
    const L = this.propLayout;
    const p = this.p;
    if (!p) return;
    p.wheelGroup.position.set(L.wheel.x, 0.004, L.wheel.z);
    p.tileGroup.position.set(L.tiles.x, 0.004, L.tiles.z);
    p.tileGroup.rotation.y = L.tiles.rotY;
    p.toolsGroup.position.set(L.tools.x, 0.004, L.tools.z);
    p.toolsGroup.rotation.y = L.tools.rotY;
    p.notebookGroup.position.set(L.notebook.x, 0.004, L.notebook.z);
    p.notebookGroup.rotation.y = L.notebook.rotY;
    p.tagGroup.position.set(L.tag.x, 0.006, L.tag.z);
    p.tagGroup.rotation.y = L.tag.rotY;
    p.bowlGroup.position.set(L.bowl.x, 0.004, L.bowl.z);
    p.cards.position.set(L.cards.x, 0.004, L.cards.z);
    p.cards.rotation.y = L.cards.rotY;
  }

  /* -------------------------------------------------------------- poses */

  fitD(halfW, halfH, fov) {
    const t = Math.tan((fov * DEG) / 2);
    return Math.max(halfH / t, halfW / (t * this.aspect));
  }

  // Shift the subject by fx (fraction of viewport width, + = right) and fy (+ = up).
  flatPose({ target, halfW, halfH, tiltDeg, fov, fx = 0, fy = 0 }) {
    const d = this.fitD(halfW, halfH, fov);
    const th = Math.tan((fov * DEG) / 2);
    const visH = d * th;
    const visW = visH * this.aspect;
    const t = new THREE.Vector3(target.x - fx * 2 * visW, target.y, target.z + fy * 2 * visH);
    const tilt = tiltDeg * DEG;
    const dir = new THREE.Vector3(0, Math.cos(tilt), Math.sin(tilt));
    return { pos: t.clone().addScaledVector(dir, d), target: t, up: new THREE.Vector3(0, 0, -1), fov, d };
  }

  computePose() {
    const s = this.state;
    const view = s.view;
    const portrait = this.portrait;
    const L = this.propLayout;
    const upFlat = new THREE.Vector3(0, 0, -1);

    if (view === 'desk') {
      const D = L.desk;
      const px = this.panX.v + this.parX.v;
      const pz = this.panZ.v + this.parZ.v;
      const target = new THREE.Vector3(D.cx + px, 0, D.cz + pz);
      const tilt = D.tiltDeg * DEG;
      const yaw = -this.panX.v * 0.03;
      const fov = D.fov;
      const d = this.fitD(D.halfW, D.halfH, fov) * (portrait ? 1.0 : 1.04);
      const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(tilt), Math.cos(tilt), Math.cos(yaw) * Math.sin(tilt));
      return { pos: target.clone().addScaledVector(dir, d), target, up: upFlat, fov, d };
    }

    if (view === 'vessels') {
      return this.flatPose({
        target: new THREE.Vector3(L.wheel.x, 0.98, L.wheel.z - 0.02),
        halfW: portrait ? 2.6 : 3.05,
        halfH: portrait ? 2.85 : 2.5,
        tiltDeg: 23,
        fov: 36,
        fx: portrait ? 0 : 0.15,
        fy: portrait ? 0.27 : 0.0,
      });
    }

    if (view === 'glazes') {
      return this.flatPose({
        target: new THREE.Vector3(L.tiles.x, 0.14, L.tiles.z - 0.02),
        halfW: portrait ? 2.1 : 2.2,
        halfH: portrait ? 1.95 : 1.82,
        tiltDeg: 15,
        fov: 36,
        fx: portrait ? 0 : 0.16,
        fy: portrait ? 0.27 : 0.0,
      });
    }

    if (view === 'process') {
      return this.flatPose({
        target: new THREE.Vector3(L.tools.x, 0.1, L.tools.z - 0.02),
        halfW: portrait ? 2.15 : 2.4,
        halfH: portrait ? 1.85 : 1.6,
        tiltDeg: 14,
        fov: 36,
        fx: portrait ? 0 : 0.17,
        fy: portrait ? 0.27 : 0.0,
      });
    }

    if (view === 'notes') {
      return this.flatPose({
        target: new THREE.Vector3(L.notebook.x + NOTEBOOK.openShiftX, 0.12, L.notebook.z),
        halfW: portrait ? 2.95 : 4.25,
        halfH: portrait ? 1.75 : 2.42,
        tiltDeg: 6,
        fov: 36,
        fx: portrait ? 0 : -0.16,
        fy: portrait ? 0.28 : 0.0,
      });
    }

    // contact
    return this.flatPose({
      target: new THREE.Vector3(L.tag.x, 0.08, L.tag.z + 0.1),
      halfW: portrait ? 2.0 : 2.2,
      halfH: portrait ? 1.9 : 1.5,
      tiltDeg: 5,
      fov: 36,
      fx: portrait ? 0 : -0.17,
      fy: portrait ? 0.27 : 0.0,
    });
  }

  /* ------------------------------------------------------- view control */

  emit(force = false) {
    this.pose = null;
    const s = this.state;
    const snap = {
      view: s.view,
      vesselIndex: s.vesselIndex,
      tileIndex: s.tileIndex,
      notesTab: s.notesTab,
      kiln: s.kiln,
      hover: s.hover,
      reduced: this.reduced,
      portrait: this.portrait,
    };
    const key = JSON.stringify(snap);
    if (!force && key === this.lastEmit) return;
    this.lastEmit = key;
    this.onChange(snap);
  }

  go(view, opts = {}) {
    if (!VIEWS.includes(view)) return;
    const s = this.state;
    s.view = view;
    if (view === 'vessels' && opts.vessel != null) this.stateVessel(clamp(opts.vessel, 0, VESSEL_COUNT - 1));
    if (view === 'glazes' && opts.tile != null) this.stateTile(clamp(opts.tile, 0, TILE_COUNT - 1));
    if (view === 'notes' && opts.tab) s.notesTab = TABS.includes(opts.tab) ? opts.tab : 'exhibitions';
    if (view === 'desk') { this.panX.set(0); this.panZ.set(0); }
    s.hover = null;
    this.hoverKey = null;
    this.applyHoverTargets();
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  back() {
    if (this.state.view !== 'desk') this.go('desk');
  }

  stateVessel(i) {
    if (i === this.state.vesselIndex) return;
    this.state.vesselIndex = i;
    // spin the wheel by a full turn and pop the new form in
    this.spinT.snap(1);
    this.spinT.set(0);
    this.popT.snap(0.62);
    this.popT.set(1);
    if (this.reduced) { this.spinT.snap(0); this.popT.snap(1); }
  }

  nextVessel(dir) {
    const n = ((this.state.vesselIndex + dir) % VESSEL_COUNT + VESSEL_COUNT) % VESSEL_COUNT;
    this.setVessel(n);
  }

  setVessel(i) {
    if (this.state.view !== 'vessels') return;
    const n = clamp(i, 0, VESSEL_COUNT - 1);
    if (n === this.state.vesselIndex) return;
    this.stateVessel(n);
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  stateTile(n) {
    if (n === this.state.tileIndex) return;
    this.state.tileIndex = n;
    const c = tileCenter(n);
    this.tileX.set(c.x);
    this.tileZ.set(c.z - 0.04);
    this.tileGlow.snap(0.4);
    this.tileGlow.set(1);
    if (this.reduced) { this.tileX.snap(c.x); this.tileZ.snap(c.z - 0.04); this.tileGlow.snap(1); }
  }

  setTile(i) {
    if (this.state.view !== 'glazes') return;
    const n = clamp(i, 0, TILE_COUNT - 1);
    if (n === this.state.tileIndex) return;
    this.stateTile(n);
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  nextTile(dir) {
    const n = ((this.state.tileIndex + dir) % TILE_COUNT + TILE_COUNT) % TILE_COUNT;
    this.setTile(n);
  }

  setNotesTab(tab) {
    const t = typeof tab === 'number' ? TABS[((tab % 3) + 3) % 3] : TABS.includes(tab) ? tab : null;
    if (!t || t === this.state.notesTab) return;
    this.state.notesTab = t;
    if (this.p) {
      this.p.pageMat.map = this.p.pageTex[t];
      this.p.pageMat.needsUpdate = true;
      this.renderer.shadowMap.needsUpdate = true;
    }
    this.emit();
  }

  toggleKiln() {
    this.state.kiln = !this.state.kiln;
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  applyTargets() {
    const s = this.state;
    const view = s.view;
    this.kilnT.set(s.kiln ? 1 : 0);
    this.bookT.set(view === 'notes' ? 1 : 0);
    const c = tileCenter(s.tileIndex);
    this.tileX.set(c.x);
    this.tileZ.set(c.z - 0.04);
    if (this.p) {
      const want = s.kiln ? this.p.tileTexRed : this.p.tileTexOx;
      if (this.p.tileMat.map !== want) {
        this.p.tileMat.map = want;
        this.p.tileMat.needsUpdate = true;
        this.renderer.shadowMap.needsUpdate = true;
      }
    }
    if (view !== 'desk') {
      this.panX.set(0);
      this.panZ.set(0);
      this.parX.set(0);
      this.parZ.set(0);
    }
  }

  snapPose() {
    const pose = this.computePose();
    this.camPos.snap(pose.pos.x); this.camPosY.snap(pose.pos.y); this.camPosZ.snap(pose.pos.z);
    this.camTgtX.snap(pose.target.x); this.camTgtY.snap(pose.target.y); this.camTgtZ.snap(pose.target.z);
    this.camUpX.snap(pose.up.x); this.camUpY.snap(pose.up.y); this.camUpZ.snap(pose.up.z);
    this.camFov.snap(pose.fov);
    this.lastD = pose.d;
  }

  snapTargets() {
    const all = [
      this.camPos, this.camPosY, this.camPosZ, this.camTgtX, this.camTgtY, this.camTgtZ,
      this.camUpX, this.camUpY, this.camUpZ, this.camFov, this.panX, this.panZ, this.parX, this.parZ,
      this.popT, this.spinT, this.hlT, this.kilnT, this.bookT, this.tileX, this.tileZ, this.tileGlow,
      ...LIFTS.map((k) => this.lifts[k]),
    ];
    all.forEach((sp) => { if (sp.v !== sp.target) sp.snap(sp.target); });
  }

  snapAll() {
    this.applyTargets();
    this.panX.snap(clamp(this.panX.target, -1.9, 1.9));
    this.panZ.snap(clamp(this.panZ.target, -1.1, 1.1));
    this.parX.snap(0); this.parZ.snap(0);
    LIFTS.forEach((k) => { this.lifts[k].set(0); this.lifts[k].snap(0); });
    this.spinT.snap(0);
    this.snapTargets();
    this.snapPose();
    if (this.p) this.applyLayoutToScene();
  }

  poseSettled() {
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps && Math.abs(sp.vel) < eps * 8;
    return (
      e(this.camPos, 0.02) && e(this.camPosY, 0.02) && e(this.camPosZ, 0.02) &&
      e(this.camTgtX, 0.02) && e(this.camTgtY, 0.02) && e(this.camTgtZ, 0.02) &&
      e(this.camUpX, 0.01) && e(this.camUpY, 0.01) && e(this.camUpZ, 0.01) && e(this.camFov, 0.05)
    );
  }

  projectPoint(x, y, z) {
    this.tv.set(x, y, z).project(this.camera);
    return {
      x: (this.tv.x * 0.5 + 0.5) * this.vw,
      y: (-this.tv.y * 0.5 + 0.5) * this.vh,
      ndcX: +this.tv.x.toFixed(4),
      ndcY: +this.tv.y.toFixed(4),
    };
  }

  // Screen-space point of a prop, used by the verification harness to click the real 3D thing.
  propScreenPoint(key) {
    const L = this.propLayout;
    if (key === 'wheel') return this.projectPoint(L.wheel.x, HEAD_TOP + 0.01, L.wheel.z + 1.34);
    if (key === 'vessel') return this.projectPoint(L.wheel.x, HEAD_TOP + 1.05, L.wheel.z + 0.32);
    if (key === 'vesselMid') return this.projectPoint(L.wheel.x, HEAD_TOP + 1.0, L.wheel.z);
    if (key === 'tiles') return this.projectPoint(L.tiles.x, 0.16, L.tiles.z);
    if (key === 'tile') return this.projectPoint(L.tiles.x, 0.16, L.tiles.z - 0.3);
    if (key === 'tools') return this.projectPoint(L.tools.x - 0.61, 0.09, L.tools.z + 0.73);
    if (key === 'notebook') return this.projectPoint(L.notebook.x, 0.24, L.notebook.z);
    if (key === 'tag') return this.projectPoint(L.tag.x, 0.05, L.tag.z);
    if (key === 'page') return this.projectPoint(L.notebook.x + 0.35, 0.2, L.notebook.z + 0.1);
    if (key === 'empty') return this.projectPoint(L.desk.cx + 1.9, 0, L.desk.cz + 3.3);
    return null;
  }

  debug() {
    const s = this.state;
    const li = this.lights;
    return {
      view: s.view,
      vesselIndex: s.vesselIndex,
      tileIndex: s.tileIndex,
      notesTab: s.notesTab,
      kiln: s.kiln,
      kilnT: +this.kilnT.v.toFixed(4),
      popT: +this.popT.v.toFixed(4),
      spinT: +this.spinT.v.toFixed(4),
      spin: +this.spin.toFixed(3),
      idleSpin: +this.idleSpin.toFixed(3),
      vesselVisible: this.p.vessels.map((v) => (v.visible ? 1 : 0)),
      vesselScale: +this.p.vessels[s.vesselIndex].scale.x.toFixed(3),
      tileCursor: [+this.tileX.v.toFixed(3), +this.tileZ.v.toFixed(3)],
      tileMapOx: this.p.tileMat.map === this.p.tileTexOx,
      bookT: +this.bookT.v.toFixed(4),
      bookAngle: +this.p.coverPivot.rotation.z.toFixed(3),
      cam: [+this.camPos.v.toFixed(3), +this.camPosY.v.toFixed(3), +this.camPosZ.v.toFixed(3)],
      target: [+this.camTgtX.v.toFixed(3), +this.camTgtY.v.toFixed(3), +this.camTgtZ.v.toFixed(3)],
      up: [+this.camUpX.v.toFixed(3), +this.camUpY.v.toFixed(3), +this.camUpZ.v.toFixed(3)],
      fov: +this.camFov.v.toFixed(2),
      pan: [+this.panX.v.toFixed(3), +this.panZ.v.toFixed(3)],
      wheelX: +this.propLayout.wheel.x.toFixed(3),
      wheelZ: +this.propLayout.wheel.z.toFixed(3),
      tilesX: +this.propLayout.tiles.x.toFixed(3),
      tilesZ: +this.propLayout.tiles.z.toFixed(3),
      hover: s.hover,
      portrait: this.portrait,
      reduced: this.reduced,
      frames: this.frameCount || 0,
      calls: this.renderer ? this.renderer.info.render.calls : 0,
      tris: this.renderer ? this.renderer.info.render.triangles : 0,
      textures: this.renderer ? this.renderer.info.memory.textures : 0,
      ctxLost: this.ctxLost || 0,
      ctxRestored: this.ctxRestored || 0,
      lights: li ? {
        hemi: +li.hemi.intensity.toFixed(3),
        key: +li.key.intensity.toFixed(3),
        glowA: +li.kilnPoint.intensity.toFixed(2),
        glowB: +li.kilnPointB.intensity.toFixed(2),
        exp: +this.renderer.toneMappingExposure.toFixed(3),
        hemiHex: '#' + li.hemi.color.getHexString(),
        keyHex: '#' + li.key.color.getHexString(),
      } : null,
      settled: (() => {
        const p = this.pose;
        const n = (sp, val, eps) => Math.abs(sp.v - val) < eps;
        if (!p) return false;
        const camOk = n(this.camPos, p.pos.x, 0.015) && n(this.camPosY, p.pos.y, 0.015) && n(this.camPosZ, p.pos.z, 0.015)
          && n(this.camTgtX, p.target.x, 0.015) && n(this.camTgtY, p.target.y, 0.015) && n(this.camTgtZ, p.target.z, 0.015)
          && n(this.camUpX, p.up.x, 0.008) && n(this.camUpY, p.up.y, 0.008) && n(this.camUpZ, p.up.z, 0.008)
          && n(this.camFov, p.fov, 0.05);
        const objOk = n(this.kilnT, s.kiln ? 1 : 0, 0.01)
          && n(this.bookT, s.view === 'notes' ? 1 : 0, 0.008)
          && n(this.tileX, this.tileX.target, 0.012) && n(this.tileZ, this.tileZ.target, 0.012)
          && n(this.popT, 1, 0.02) && n(this.spinT, 0, 0.01);
        return camOk && objOk && this.poseSettled();
      })(),
    };
  }

  /* ------------------------------------------------------------- picking */

  pickAt(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    const hits = this.ray.intersectObjects(this.hitMeshes, false);
    if (!hits.length) return null;
    const h = hits[0];
    return { kind: h.object.userData.hit, object: h.object, point: h.point };
  }

  resolveHover(pick) {
    const s = this.state;
    if (s.view === 'desk') return pick ? pick.kind : null;
    if (s.view === 'vessels') return pick && pick.kind === 'wheel' ? 'wheel' : null;
    if (s.view === 'glazes') return pick && pick.kind === 'tiles' ? 'tiles' : null;
    if (s.view === 'process') return pick && pick.kind === 'tools' ? 'tools' : null;
    if (s.view === 'notes') return pick && pick.kind === 'notebook' ? 'notebook' : null;
    if (s.view === 'contact') return pick && pick.kind === 'tag' ? 'tag' : null;
    return null;
  }

  setHover(h) {
    if (h === this.state.hover) return;
    this.state.hover = h;
    this.applyHoverTargets();
    this.emit();
  }

  applyHoverTargets() {
    const h = this.state.hover;
    LIFTS.forEach((k) => this.lifts[k].set(0));
    if (h && this.lifts[h]) this.lifts[h].set(1);
    this.hlT.set(h ? 1 : 0);
    this.hoverKey = h;
  }

  handleClick(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return;
      if (pick.kind === 'wheel') this.go('vessels');
      else if (pick.kind === 'tiles') this.go('glazes');
      else if (pick.kind === 'tools') this.go('process');
      else if (pick.kind === 'notebook') this.go('notes');
      else if (pick.kind === 'tag') this.go('contact');
      return;
    }
    if (s.view === 'vessels') {
      if (pick && pick.kind === 'wheel') this.nextVessel(1);
      return;
    }
    if (s.view === 'glazes') {
      if (pick && pick.kind === 'tiles') this.nextTile(1);
      return;
    }
    if (s.view === 'notes') {
      if (pick && pick.kind === 'notebook') this.setNotesTab((TABS.indexOf(s.notesTab) + 1) % 3);
    }
  }

  /* --------------------------------------------------------------- input */

  setCursor() {
    const s = this.state;
    let cur = 'default';
    if (s.view === 'desk') cur = this.dragMode === 'pan' ? 'grabbing' : s.hover ? 'pointer' : 'grab';
    else cur = s.hover ? 'pointer' : 'default';
    if (this.canvas.style.cursor !== cur) this.canvas.style.cursor = cur;
  }

  onPointerDown = (e) => {
    if (e.button != null && e.button !== 0) return;
    this.pointer.x = e.clientX; this.pointer.y = e.clientY; this.pointer.inside = true;
    const s = this.state;
    try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: 0, lastX: e.clientX, lastY: e.clientY };
    if (s.view === 'desk') {
      this.dragMode = 'pan';
      this.drag.startPanX = this.panX.target;
      this.drag.startPanZ = this.panZ.target;
      this.vel.x = 0; this.vel.z = 0;
    } else if (s.view === 'vessels') {
      this.dragMode = 'swipe';
    } else {
      this.dragMode = null;
    }
    this.setCursor();
  };

  onPointerMove = (e) => {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = e.clientX; this.pointer.y = e.clientY; this.pointer.inside = true;
    if (this.state.view === 'desk' && !this.reduced) {
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      this.parX.set(clamp(nx, -1, 1) * 0.16);
      this.parZ.set(clamp(ny, -1, 1) * 0.12);
    }
    if (this.drag && e.pointerId === this.drag.id) {
      const dx = e.clientX - this.drag.x;
      const dy = e.clientY - this.drag.y;
      this.drag.moved = Math.max(this.drag.moved, Math.hypot(dx, dy));
      if (this.dragMode === 'pan') {
        const halfWVis = (this.lastD || 15) * Math.tan(((this.lastFov || 36) * DEG) / 2) * this.aspect;
        const wpp = (halfWVis * 2) / this.vw;
        const nx = clamp(this.drag.startPanX - dx * wpp, -1.9, 1.9);
        const nz = clamp(this.drag.startPanZ - dy * wpp * 0.85, -1.1, 1.1);
        this.vel.x = (nx - this.panX.target) * 0.5 + this.vel.x * 0.5;
        this.vel.z = (nz - this.panZ.target) * 0.5 + this.vel.z * 0.5;
        this.panX.set(nx); this.panZ.set(nz);
      }
      this.drag.lastX = e.clientX; this.drag.lastY = e.clientY;
      return;
    }
    if (e.pointerType === 'touch') return;
    const pick = this.pickAt(e.clientX, e.clientY);
    this.setHover(this.resolveHover(pick));
    this.setCursor();
  };

  onPointerUp = (e) => {
    const wasDrag = this.drag;
    const mode = this.dragMode;
    this.drag = null;
    this.dragMode = null;
    try { this.canvas.releasePointerCapture(e.pointerId); } catch (err) { /* noop */ }
    if (this.canvas.style.cursor !== 'default') this.canvas.style.cursor = '';
    if (!wasDrag) return;
    const dt = Math.max(1, performance.now() - wasDrag.t);
    const upX = e.clientX, upY = e.clientY;
    if (mode === 'pan') {
      const fling = Math.min(1, dt / 260);
      this.panX.set(clamp(this.panX.target + this.vel.x * 0.9 * fling, -1.9, 1.9));
      this.panZ.set(clamp(this.panZ.target + this.vel.z * 0.9 * fling, -1.1, 1.1));
    }
    if (wasDrag.moved < 9 && dt < 800) {
      const pick = this.pickAt(upX, upY);
      if (mode === 'swipe') {
        this.setHover(this.resolveHover(pick));
        this.handleClick(pick);
      } else {
        if (mode !== 'pan') this.setHover(this.resolveHover(pick));
        this.handleClick(pick);
      }
    } else if (mode === 'swipe') {
      const dx = upX - wasDrag.x;
      if (Math.abs(dx) > 54) this.nextVessel(dx < 0 ? 1 : -1);
    }
    if (e.pointerType !== 'touch') {
      const pick = this.pickAt(upX, upY);
      this.setHover(this.resolveHover(pick));
    } else {
      this.setHover(null);
    }
    this.setCursor();
  };

  onPointerLeave = () => {
    this.pointer.inside = false;
    this.parX.set(0); this.parZ.set(0);
    if (!this.drag && this.state.view === 'desk') this.setHover(null);
  };

  onWheel = (e) => {
    e.preventDefault();
    const s = this.state;
    if (s.view === 'vessels' || s.view === 'glazes') {
      const d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 420 : 1);
      this.wheelAcc += d;
      if (this.wheelAcc > 34) {
        this.wheelAcc = 0;
        if (s.view === 'vessels') this.nextVessel(1); else this.nextTile(1);
      } else if (this.wheelAcc < -34) {
        this.wheelAcc = 0;
        if (s.view === 'vessels') this.nextVessel(-1); else this.nextTile(-1);
      }
      if (Math.abs(this.wheelAcc) > 800) this.wheelAcc = 0;
    }
  };

  onKeyDown = (e) => {
    if (e.defaultPrevented) return;
    if (document.querySelector('dialog[open]')) return;
    const tg = (e.target && e.target.tagName) || '';
    if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT' || (e.target && e.target.isContentEditable)) return;
    const s = this.state;
    if (e.key === 'Escape') {
      if (s.view !== 'desk') { e.preventDefault(); this.back(); }
      return;
    }
    if ((e.key === 'k' || e.key === 'K') && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      this.toggleKiln();
      return;
    }
    if (s.view === 'vessels') {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); this.nextVessel(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); this.nextVessel(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); this.onOpenVessel && this.onOpenVessel(); }
    } else if (s.view === 'glazes') {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); this.nextTile(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); this.nextTile(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); this.toggleKiln(); }
    } else if (s.view === 'notes') {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); this.setNotesTab((TABS.indexOf(s.notesTab) + 1) % 3); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); this.setNotesTab((TABS.indexOf(s.notesTab) + 2) % 3); }
    }
  };

  /* ---------------------------------------------------------------- loop */

  loop(now) {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = clamp((now - this.lastTime) / 1000, 0.001, 0.25);
    this.lastTime = now;
    this.frameCount = (this.frameCount || 0) + 1;
    this.time += dt;
    const s = this.state;
    const L = this.propLayout;

    this.applyTargets();
    if (this.reduced) this.snapTargets();

    if (!this.reduced) {
      this.panX.step(dt); this.panZ.step(dt);
      this.parX.step(dt); this.parZ.step(dt);
      this.popT.step(dt); this.spinT.step(dt); this.hlT.step(dt); this.kilnT.step(dt);
      this.bookT.step(dt); this.tileX.step(dt); this.tileZ.step(dt); this.tileGlow.step(dt);
      LIFTS.forEach((k) => this.lifts[k].step(dt));
    }

    // camera --------------------------------------------------------------
    const pose = this.computePose();
    this.camPos.set(pose.pos.x); this.camPosY.set(pose.pos.y); this.camPosZ.set(pose.pos.z);
    this.camTgtX.set(pose.target.x); this.camTgtY.set(pose.target.y); this.camTgtZ.set(pose.target.z);
    this.camUpX.set(pose.up.x); this.camUpY.set(pose.up.y); this.camUpZ.set(pose.up.z);
    this.camFov.set(pose.fov);
    if (this.reduced) {
      this.camPos.snap(pose.pos.x); this.camPosY.snap(pose.pos.y); this.camPosZ.snap(pose.pos.z);
      this.camTgtX.snap(pose.target.x); this.camTgtY.snap(pose.target.y); this.camTgtZ.snap(pose.target.z);
      this.camUpX.snap(pose.up.x); this.camUpY.snap(pose.up.y); this.camUpZ.snap(pose.up.z);
      this.camFov.snap(pose.fov);
    } else {
      this.camPos.step(dt); this.camPosY.step(dt); this.camPosZ.step(dt);
      this.camTgtX.step(dt); this.camTgtY.step(dt); this.camTgtZ.step(dt);
      this.camUpX.step(dt); this.camUpY.step(dt); this.camUpZ.step(dt);
      this.camFov.step(dt);
    }
    this.camera.position.set(this.camPos.v, this.camPosY.v, this.camPosZ.v);
    this.camera.up.set(this.camUpX.v, this.camUpY.v, this.camUpZ.v).normalize();
    this.camera.lookAt(this.camTgtX.v, this.camTgtY.v, this.camTgtZ.v);
    if (Math.abs(this.camera.fov - this.camFov.v) > 0.001) {
      this.camera.fov = this.camFov.v;
      this.camera.updateProjectionMatrix();
    }
    this.lastD = pose.d;
    this.lastFov = this.camFov.v;
    this.pose = pose;

    // props ----------------------------------------------------------------
    const p = this.p;
    const lift = this.lifts;

    // static placements follow the active orientation
    p.cards.position.set(L.cards.x, 0.004, L.cards.z);
    p.cards.rotation.y = L.cards.rotY;

    // hover ring
    {
      const hk = s.view === 'desk' ? s.hover : null;
      const ring = this.sceneKit.hl;
      if (hk && HOVER_RING[hk]) {
        const R = HOVER_RING[hk];
        let cx = 0, cz = 0;
        if (hk === 'wheel') { cx = L.wheel.x; cz = L.wheel.z; }
        else if (hk === 'tiles') { cx = L.tiles.x; cz = L.tiles.z; }
        else if (hk === 'tools') { cx = L.tools.x; cz = L.tools.z; }
        else if (hk === 'notebook') { cx = L.notebook.x; cz = L.notebook.z; }
        else if (hk === 'tag') { cx = L.tag.x; cz = L.tag.z; }
        ring.position.set(cx, 0.026, cz);
        ring.scale.set(R.sx, R.sz, 1);
        ring.material.opacity = 0.5 * this.hlT.v;
        ring.visible = this.hlT.v > 0.01;
      } else {
        ring.visible = false;
      }
    }

    // banding wheel + vessels ------------------------------------------------
    p.wheelGroup.position.set(L.wheel.x, 0.004 + 0.022 * lift.wheel.v, L.wheel.z);
    {
      const inVessels = s.view === 'vessels';
      // idle turntable spin while inspecting; extra full turn on every vessel swap
      const idleTarget = inVessels && !this.reduced ? 0.3 : 0;
      this.idleSpin += (idleTarget - this.idleSpin) * Math.min(1, dt * 3.2);
      this.spin += (inVessels && !this.reduced ? dt * this.idleSpin : 0);
      const angle = this.spin + (this.reduced ? 0 : this.spinT.v * Math.PI * 2);
      p.wheelHead.rotation.y = angle;
      p.vesselGroup.rotation.y = angle;
      // vessel visibility + pop scale
      const pop = this.reduced ? 1 : clamp(this.popT.v, 0.55, 1.04);
      p.vessels.forEach((v, i) => {
        const on = i === s.vesselIndex;
        v.visible = on;
        if (on) {
          v.scale.setScalar(pop);
          v.position.y = 0.004 * Math.max(0, pop - 0.55);
        }
      });
    }

    // glaze test-tile board ---------------------------------------------------
    p.tileGroup.position.set(L.tiles.x, 0.004 + 0.03 * lift.tiles.v, L.tiles.z);
    p.tileGroup.rotation.y = L.tiles.rotY + 0.02 * lift.tiles.v;
    {
      p.tileCursor.position.x = this.tileX.v;
      p.tileCursor.position.z = this.tileZ.v;
      p.tileCursor.position.y = 0.25 + (this.reduced ? 0 : 0.012 * Math.sin(clamp(this.tileGlow.v, 0, 1) * Math.PI));
      p.tileCursor.scale.setScalar(1 + (this.reduced ? 0 : 0.01 * (this.tileGlow.v - 1)));
    }

    // wire cutter & ribs ------------------------------------------------------
    p.toolsGroup.position.set(L.tools.x, 0.004 + 0.035 * lift.tools.v, L.tools.z);
    p.toolsGroup.rotation.y = L.tools.rotY + 0.03 * lift.tools.v;

    // firing notebook -----------------------------------------------------------
    p.notebookGroup.position.set(L.notebook.x, 0.004 + 0.02 * lift.notebook.v, L.notebook.z);
    p.notebookGroup.rotation.y = L.notebook.rotY;
    {
      const bt = this.reduced ? (s.view === 'notes' ? 1 : 0) : clamp(this.bookT.v, 0, 1);
      const open = ss(bt);
      p.coverPivot.rotation.z = open * Math.PI;
      p.coverPivot.position.y = NOTEBOOK.coverPivotY - (NOTEBOOK.coverPivotY - 0.055) * ss(clamp((bt - 0.25) / 0.75, 0, 1));
      p.coverPivot.position.x = -(NOTEBOOK.w + 0.06) / 2 + 0.02 * Math.sin(bt * Math.PI);
    }

    // packing tag & wax seal ------------------------------------------------------
    p.tagGroup.position.set(L.tag.x, 0.006 + 0.055 * lift.tag.v, L.tag.z);
    p.tagGroup.rotation.y = L.tag.rotY + 0.022 * lift.tag.v;

    // kiln mood lighting ------------------------------------------------------------
    {
      const lt = this.reduced ? (s.kiln ? 1 : 0) : ss(clamp(this.kilnT.v, 0, 1));
      const li = this.lights;
      li.hemi.color.copy(OX.hemiSky).lerp(RED.hemiSky, lt);
      li.hemi.groundColor.copy(OX.hemiGround).lerp(RED.hemiGround, lt);
      li.hemi.intensity = lerp(OX.hemiInt, RED.hemiInt, lt);
      li.key.color.copy(OX.key).lerp(RED.key, lt);
      li.key.intensity = lerp(OX.keyInt, RED.keyInt, lt);
      li.fill.color.copy(OX.fill).lerp(RED.fill, lt);
      li.fill.intensity = lerp(OX.fillInt, RED.fillInt, lt);
      li.rim.color.copy(OX.rim).lerp(RED.rim, lt);
      li.rim.intensity = lerp(OX.rimInt, RED.rimInt, lt);
      this.renderer.toneMappingExposure = lerp(OX.exp, RED.exp, lt);
      const flick = this.reduced ? 1 : 0.93 + 0.07 * Math.sin(this.time * 2.3) * Math.sin(this.time * 0.71 + 1.2);
      li.kilnPoint.intensity = lerp(OX.glowA, RED.glowA, lt) * flick;
      li.kilnPointB.intensity = lerp(OX.glowB, RED.glowB, lt) * (2 - flick) * 0.5;
    }

    // shadow map only re-renders while something that casts is actually moving
    const chk = (sp) => Math.abs(sp.v - sp.target) > 0.0012 || Math.abs(sp.vel) > 0.004;
    let moving = chk(this.kilnT) || chk(this.popT) || chk(this.bookT) || chk(this.tileX) || chk(this.tileZ) || chk(this.spinT);
    if (!moving) {
      for (let i = 0; i < LIFTS.length; i += 1) if (chk(lift[LIFTS[i]])) { moving = true; break; }
    }
    if (moving || this.frameCount < 5) this.renderer.shadowMap.needsUpdate = true;

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('orientationchange', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    if (this.mq && this.mq.removeEventListener) this.mq.removeEventListener('change', this.onMq);
    try { this.renderer.dispose(); } catch (e) { /* noop */ }
  }
}
