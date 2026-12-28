// DeskStage — owns the renderer, the camera springs, raycasting, view choreography
// (press lid unbolting, specimen sheet flipping, magnifier lift, notebook opening, sun mode)
// and all pointer / keyboard input for the herbarium desk.
import * as THREE from 'three';
import { buildScene } from './scene.js';
import { LAYOUT, PRESS, NOTEBOOK, TRAY, propsLayout, jarWorld } from './layout.js';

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
  set(t) {
    this.target = t;
  }
  snap(t) {
    this.target = t;
    this.v = t;
    this.vel = 0;
  }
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

const LIFTS = ['press', 'sunlamp', 'jars', 'notebook', 'tag'];
const VIEWS = ['desk', 'specimens', 'field', 'notes', 'contact'];
const TABS = ['method', 'plates', 'publications'];
const SHEET_COUNT = 6;

const DAY = {
  hemiSky: new THREE.Color('#d5e2da'),
  hemiGround: new THREE.Color('#2c382f'),
  key: new THREE.Color('#f1f6f1'),
  fill: new THREE.Color('#b9d2c4'),
  rim: new THREE.Color('#e4ecd9'),
  hemiInt: 1.34,
  keyInt: 2.25,
  fillInt: 0.58,
  rimInt: 0.28,
  exp: 1.05,
  globe: 0.2,
  inner: 0.06,
};
const SUN = {
  hemiSky: new THREE.Color('#ffe0a8'),
  hemiGround: new THREE.Color('#3a2f1e'),
  key: new THREE.Color('#ffc470'),
  fill: new THREE.Color('#ffd39a'),
  rim: new THREE.Color('#ffe2b0'),
  hemiInt: 0.66,
  keyInt: 2.85,
  fillInt: 0.22,
  rimInt: 0.12,
  exp: 1.06,
  globe: 3.6,
  inner: 1.5,
};

const HOVER_RING = {
  press: { sx: 2.32, sz: 2.78 },
  sunlamp: { sx: 0.72, sz: 0.72 },
  jars: { sx: 1.58, sz: 1.92 },
  notebook: { sx: 1.68, sz: 2.05 },
  tag: { sx: 1.46, sz: 1.12 },
};

export class DeskStage {
  constructor(canvas, { onChange, onOpenSpecimen } = {}) {
    this.canvas = canvas;
    this.onChange = onChange || (() => {});
    this.onOpenSpecimen = onOpenSpecimen || (() => {});
    this.reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.vw = 1;
    this.vh = 1;
    this.aspect = 1;
    this.portrait = false;
    this.propLayout = propsLayout(false);
    this.layout = this.propLayout.desk;

    this.state = {
      view: 'desk',
      sheetIndex: 0,
      fieldIndex: 0,
      notesTab: 'method',
      sun: false,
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
    this.lidT = new Spring(0, 46, 14);
    this.sheetT = [];
    for (let i = 0; i < SHEET_COUNT; i += 1) this.sheetT.push(new Spring(0, 46, 14));
    this.popT = new Spring(1, 190, 20);
    this.hlT = new Spring(0, 180, 24);
    this.sunT = new Spring(0, 42, 14);
    this.bookT = new Spring(0, 50, 14);
    this.lensT = new Spring(0, 58, 15);
    this.lensX = new Spring(0, 58, 16);
    this.lensZ = new Spring(0, 58, 16);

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

    // start the magnifier at its rest slot
    const rest = this.lensRest(false);
    this.lensX.snap(rest.x);
    this.lensZ.snap(rest.z);
  }

  async init() {
    this.sceneKit = await buildScene();
    this.scene = this.sceneKit.scene;
    this.hitMeshes = this.sceneKit.hitMeshes;
    this.p = this.sceneKit.parts;
    this.lights = this.sceneKit.lights;
    this.nutBase = this.p.nuts.map((n) => n.rotation.y);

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

    // apply the current notes tab texture
    this.p.pageMat.map = this.p.pageTex[this.state.notesTab];
    this.p.pageMat.needsUpdate = true;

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
      // snap the magnifier rest and object placements into the new orientation
      if (this.reduced) this.snapAll();
      else if (this.p) this.applyLayoutToScene();
    }
  }

  applyLayoutToScene() {
    // reposition the static groups immediately so a rotation never shows props in flight
    const L = this.propLayout;
    const p = this.p;
    if (!p) return;
    p.pressRoot.position.set(L.press.x, 0.004, L.press.z);
    p.sunlampGroup.position.set(L.sunlamp.x, 0.004, L.sunlamp.z);
    p.sunlampGroup.rotation.y = L.sunlamp.rotY;
    p.jarGroup.position.set(L.jars.x, 0.004, L.jars.z);
    p.jarGroup.rotation.y = L.jars.rotY;
    p.notebookGroup.position.set(L.notebook.x, 0.004, L.notebook.z);
    p.notebookGroup.rotation.y = L.notebook.rotY;
    p.tagGroup.position.set(L.tag.x, 0.006, L.tag.z);
    p.tagGroup.rotation.y = L.tag.rotY;
    p.pencil.position.set(L.pencil.x, 0.06, L.pencil.z);
    p.pencil.rotation.y = L.pencil.rotY;
    p.paperStack.position.set(L.paperStack.x, 0.004, L.paperStack.z);
    p.paperStack.rotation.y = L.paperStack.rotY;
  }

  lensRest(portrait) {
    const L = portrait ? propsLayout(true) : this.propLayout;
    const r = TRAY.lensRest;
    const c = Math.cos(L.jars.rotY);
    const s = Math.sin(L.jars.rotY);
    return {
      x: L.jars.x + r.x * c + r.z * s,
      z: L.jars.z - r.x * s + r.z * c,
      rot: L.jars.rotY + r.rot,
    };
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

    if (view === 'specimens') {
      return this.flatPose({
        target: new THREE.Vector3(L.press.x, 0.3, L.press.z - 0.02),
        halfW: portrait ? 3.55 : 3.55,
        halfH: portrait ? 3.1 : 3.25,
        tiltDeg: 12,
        fov: 36,
        fx: portrait ? 0 : 0.14,
        fy: portrait ? 0.26 : 0.0,
      });
    }

    if (view === 'field') {
      return this.flatPose({
        target: new THREE.Vector3(L.jars.x, 0.55, L.jars.z - 0.28),
        halfW: portrait ? 2.3 : 2.55,
        halfH: portrait ? 2.3 : 2.3,
        tiltDeg: 9,
        fov: 36,
        fx: portrait ? 0 : 0.15,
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
      halfW: portrait ? 1.95 : 2.1,
      halfH: portrait ? 1.85 : 1.48,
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
      sheetIndex: s.sheetIndex,
      fieldIndex: s.fieldIndex,
      notesTab: s.notesTab,
      sun: s.sun,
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
    if (view === 'specimens' && opts.sheet != null) s.sheetIndex = clamp(opts.sheet, 0, SHEET_COUNT - 1);
    if (view === 'field' && opts.field != null) s.fieldIndex = clamp(opts.field, 0, TRAY.jars.length - 1);
    if (view === 'notes' && opts.tab) s.notesTab = TABS.includes(opts.tab) ? opts.tab : 'method';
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

  nextSheet(dir) {
    if (this.state.view !== 'specimens') return;
    const n = clamp(this.state.sheetIndex + dir, 0, SHEET_COUNT - 1);
    if (n === this.state.sheetIndex) return;
    this.setStateSheet(n);
  }

  setSheet(i) {
    if (this.state.view !== 'specimens') return;
    const n = clamp(i, 0, SHEET_COUNT - 1);
    if (n === this.state.sheetIndex) return;
    this.setStateSheet(n);
  }

  setStateSheet(n) {
    this.state.sheetIndex = n;
    this.popT.snap(0.7);
    this.popT.set(1);
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  setField(i) {
    const n = ((i % TRAY.jars.length) + TRAY.jars.length) % TRAY.jars.length;
    if (n === this.state.fieldIndex) return;
    this.state.fieldIndex = n;
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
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

  toggleSun() {
    this.state.sun = !this.state.sun;
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  applyTargets() {
    const s = this.state;
    const L = this.propLayout;
    const view = s.view;
    this.lidT.set(view === 'specimens' ? 1 : 0);
    for (let i = 0; i < SHEET_COUNT; i += 1) {
      if (view === 'specimens') this.sheetT[i].set(i === s.sheetIndex ? 0 : i < s.sheetIndex ? -1 : 1);
      else this.sheetT[i].set(0);
    }
    this.sunT.set(s.sun ? 1 : 0);
    this.bookT.set(view === 'notes' ? 1 : 0);
    this.lensT.set(view === 'field' ? 1 : 0);
    const rest = this.lensRest(this.portrait);
    const jars = jarWorld(L);
    const j = jars[s.fieldIndex] || jars[0];
    this.lensX.set(view === 'field' ? j.x : rest.x);
    this.lensZ.set(view === 'field' ? j.z + 0.08 : rest.z);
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
      this.lidT, this.popT, this.hlT, this.sunT, this.bookT, this.lensT, this.lensX, this.lensZ,
      ...LIFTS.map((k) => this.lifts[k]),
      ...this.sheetT,
    ];
    all.forEach((sp) => { if (sp.v !== sp.target) sp.snap(sp.target); });
  }

  snapAll() {
    this.applyTargets();
    this.panX.snap(clamp(this.panX.target, -1.9, 1.9));
    this.panZ.snap(clamp(this.panZ.target, -1.1, 1.1));
    this.parX.snap(0); this.parZ.snap(0);
    LIFTS.forEach((k) => { this.lifts[k].set(0); this.lifts[k].snap(0); });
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

  // Screen-space centre of a prop, used by the verification harness to click the real 3D thing.
  propScreenPoint(key) {
    const L = this.propLayout;
    const jars = jarWorld(L);
    if (key === 'press') return this.projectPoint(L.press.x, 0.6, L.press.z);
    if (key === 'sunlamp') return this.projectPoint(L.sunlamp.x, 0.1, L.sunlamp.z);
    if (key === 'jars') return this.projectPoint(jars[2].x, jars[2].top - 0.2, jars[2].z);
    if (key === 'jar1') return this.projectPoint(jars[1].x, jars[1].top - 0.2, jars[1].z);
    if (key === 'notebook') return this.projectPoint(L.notebook.x, 0.24, L.notebook.z);
    if (key === 'tag') return this.projectPoint(L.tag.x, 0.05, L.tag.z);
    if (key === 'sheet') return this.projectPoint(L.press.x, 0.22, L.press.z + 0.25);
    if (key === 'page') return this.projectPoint(L.notebook.x + 0.35, 0.2, L.notebook.z + 0.1);
    if (key === 'empty') return this.projectPoint(L.desk.cx + 1.9, 0, L.desk.cz + 3.3);
    return null;
  }

  debug() {
    const s = this.state;
    const li = this.lights;
    return {
      view: s.view,
      sheetIndex: s.sheetIndex,
      fieldIndex: s.fieldIndex,
      notesTab: s.notesTab,
      sun: s.sun,
      sunT: +this.sunT.v.toFixed(4),
      lidT: +this.lidT.v.toFixed(4),
      lidY: +this.p.pressLidPivot.position.y.toFixed(3),
      lidPos: [+this.p.pressLidPivot.position.x.toFixed(2), +this.p.pressLidPivot.position.y.toFixed(2), +this.p.pressLidPivot.position.z.toFixed(2)],
      lidRotZ: +this.p.pressLidPivot.rotation.z.toFixed(3),
      nutY: +this.p.nuts[0].position.y.toFixed(3),
      sheetT: this.sheetT.map((sp) => +sp.v.toFixed(3)),
      bookT: +this.bookT.v.toFixed(4),
      bookAngle: +this.p.coverPivot.rotation.z.toFixed(3),
      lensT: +this.lensT.v.toFixed(4),
      lens: [+this.lensX.v.toFixed(3), +this.p.magnifier.position.y.toFixed(3), +this.lensZ.v.toFixed(3)],
      cam: [+this.camPos.v.toFixed(3), +this.camPosY.v.toFixed(3), +this.camPosZ.v.toFixed(3)],
      target: [+this.camTgtX.v.toFixed(3), +this.camTgtY.v.toFixed(3), +this.camTgtZ.v.toFixed(3)],
      up: [+this.camUpX.v.toFixed(3), +this.camUpY.v.toFixed(3), +this.camUpZ.v.toFixed(3)],
      fov: +this.camFov.v.toFixed(2),
      pan: [+this.panX.v.toFixed(3), +this.panZ.v.toFixed(3)],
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
        spot: +li.sunSpot.intensity.toFixed(2),
        spotVisible: li.sunSpot.visible,
        point: +li.sunPoint.intensity.toFixed(2),
        globe: +this.p.globeMat.emissiveIntensity.toFixed(3),
        inner: +this.p.sunInnerMat.emissiveIntensity.toFixed(3),
        beam: +this.p.sunBeamMat.opacity.toFixed(4),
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
        const lidTarget = s.view === 'specimens' ? 1 : 0;
        const objOk = n(this.lidT, lidTarget, 0.008) && Math.abs(this.lidT.vel) < 0.05
          && this.sheetT.every((sp, i) => n(sp, s.view === 'specimens' ? (i === s.sheetIndex ? 0 : i < s.sheetIndex ? -1 : 1) : 0, 0.008) && Math.abs(sp.vel) < 0.05)
          && n(this.sunT, s.sun ? 1 : 0, 0.01)
          && n(this.bookT, s.view === 'notes' ? 1 : 0, 0.008)
          && n(this.lensT, s.view === 'field' ? 1 : 0, 0.01)
          && n(this.lensX, this.lensX.target, 0.02) && n(this.lensZ, this.lensZ.target, 0.02);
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
    if (s.view === 'specimens') return pick && pick.kind === 'press' ? 'press' : null;
    if (s.view === 'field') return pick && pick.kind === 'jars' ? 'jars' : null;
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
      if (pick.kind === 'press') this.go('specimens');
      else if (pick.kind === 'jars') this.go('field');
      else if (pick.kind === 'notebook') this.go('notes');
      else if (pick.kind === 'tag') this.go('contact');
      else if (pick.kind === 'sunlamp') this.toggleSun();
      return;
    }
    if (s.view === 'specimens') {
      if (pick && pick.kind === 'press') this.onOpenSpecimen && this.onOpenSpecimen();
      return;
    }
    if (s.view === 'field') {
      if (pick && pick.kind === 'jars') this.setField(s.fieldIndex + 1);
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
    else if (s.view === 'specimens') cur = this.dragMode === 'swipe' ? 'grabbing' : s.hover ? 'pointer' : 'grab';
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
    } else if (s.view === 'specimens') {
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
      const dy = upY - wasDrag.y;
      const dx = upX - wasDrag.x;
      if (Math.abs(dy) > 44 && Math.abs(dy) > Math.abs(dx)) this.nextSheet(dy < 0 ? 1 : -1);
      else if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy)) this.nextSheet(dx < 0 ? 1 : -1);
    }
    if (this.state.view === 'desk' || this.state.view === 'specimens' || this.state.view === 'field' || this.state.view === 'notes' || this.state.view === 'contact') {
      if (e.pointerType !== 'touch') {
        const pick = this.pickAt(upX, upY);
        this.setHover(this.resolveHover(pick));
      } else {
        this.setHover(null);
      }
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
    if (s.view === 'specimens') {
      const d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 420 : 1);
      this.wheelAcc += d;
      if (this.wheelAcc > 34) {
        this.wheelAcc = 0;
        this.nextSheet(1);
      } else if (this.wheelAcc < -34) {
        this.wheelAcc = 0;
        this.nextSheet(-1);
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
    if (e.key === 's' || e.key === 'S') {
      if (!e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); this.toggleSun(); }
      return;
    }
    if (s.view === 'specimens') {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); this.nextSheet(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); this.nextSheet(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); this.onOpenSpecimen && this.onOpenSpecimen(); }
    } else if (s.view === 'field') {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); this.setField(s.fieldIndex + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); this.setField(s.fieldIndex - 1); }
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
    const s = this.state;
    const L = this.propLayout;

    this.applyTargets();
    if (this.reduced) this.snapTargets();

    if (!this.reduced) {
      this.panX.step(dt); this.panZ.step(dt);
      this.parX.step(dt); this.parZ.step(dt);
      this.lidT.step(dt); this.popT.step(dt); this.hlT.step(dt); this.sunT.step(dt);
      this.bookT.step(dt); this.lensT.step(dt); this.lensX.step(dt); this.lensZ.step(dt);
      LIFTS.forEach((k) => this.lifts[k].step(dt));
      for (let i = 0; i < SHEET_COUNT; i += 1) this.sheetT[i].step(dt);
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
    p.paperStack.position.set(L.paperStack.x, 0.004, L.paperStack.z);
    p.paperStack.rotation.y = L.paperStack.rotY;
    p.pencil.position.set(L.pencil.x, 0.062, L.pencil.z);
    p.pencil.rotation.y = L.pencil.rotY;

    // sun-lamp
    p.sunlampGroup.position.set(L.sunlamp.x, 0.004 + 0.035 * lift.sunlamp.v, L.sunlamp.z);
    p.sunlampGroup.rotation.y = L.sunlamp.rotY + 0.02 * lift.sunlamp.v;

    // hover ring
    {
      const hk = s.view === 'desk' ? s.hover : null;
      const ring = this.sceneKit.hl;
      if (hk && HOVER_RING[hk]) {
        const R = HOVER_RING[hk];
        let cx = 0, cz = 0;
        if (hk === 'press') { cx = L.press.x; cz = L.press.z; }
        else if (hk === 'sunlamp') { cx = L.sunlamp.x; cz = L.sunlamp.z; }
        else if (hk === 'jars') { cx = L.jars.x; cz = L.jars.z; }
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

    // plant press ----------------------------------------------------------
    p.pressRoot.position.set(L.press.x, 0.004 + 0.02 * lift.press.v, L.press.z);
    {
      const lt = this.reduced ? (s.view === 'specimens' ? 1 : 0) : clamp(this.lidT.v, 0, 1);
      const nutP = ss(clamp(lt / 0.3, 0, 1));
      const liftP = ss(clamp(lt / 0.26, 0, 1));
      const slideP = ss(clamp((lt - 0.16) / 0.84, 0, 1));
      // lid park: laid flat to the back-left on desktop, set on its long edge beside the press on portrait
      const park = this.portrait
        ? { x: 2.98, y: 1.98, z: 0.05, ry: 0.0, rz: -Math.PI / 2 }
        : { x: -4.0, y: 0.225, z: -4.25, ry: -0.16, rz: -0.025 };
      p.pressLidPivot.position.x = park.x * slideP;
      p.pressLidPivot.position.y = lerp(PRESS.lidY, park.y, slideP) + (0.3 + 0.45 * liftP) * Math.sin(Math.PI * slideP);
      p.pressLidPivot.position.z = park.z * slideP;
      p.pressLidPivot.rotation.y = park.ry * slideP;
      p.pressLidPivot.rotation.z = park.rz * slideP;
      p.pressLidPivot.rotation.x = 0;
      p.nuts.forEach((n, i) => {
        n.position.y = PRESS.nutRestY + PRESS.nutRise * nutP;
        n.rotation.y = this.nutBase[i] + nutP * Math.PI * 4.5 * (i % 2 ? 1 : -1);
      });
      const inSpec = s.view === 'specimens';
      for (let i = 0; i < SHEET_COUNT; i += 1) {
        const g = p.sheetGroups[i];
        const target = inSpec ? (i === s.sheetIndex ? 0 : i < s.sheetIndex ? -1 : 1) : 0;
        const t = this.reduced ? target : clamp(this.sheetT[i].v, -1, 1);
        const at = Math.min(1, Math.abs(t));
        if (inSpec) g.visible = true;
        else g.visible = i === s.sheetIndex && at < 0.4;
        if (!g.visible) continue;
        let px = 0, pz = 0, ry = 0, rz = 0;
        if (t < 0) {
          const k = i;
          px = -(PRESS.w / 2 + PRESS.sheetW / 2 - 0.34) - 0.035 * k;
          pz = 0.42 + 0.022 * k;
          ry = 0.05; rz = 0.04;
        } else if (t > 0) {
          const k = 5 - i;
          px = PRESS.w / 2 + PRESS.sheetW / 2 - 0.34 + 0.035 * k;
          pz = 0.1 - 0.022 * k;
          ry = -0.06; rz = -0.045;
        }
        const arc = 0.72 * Math.sin(Math.PI * at);
        const restY = lerp(PRESS.bedY + 0.004, 0.022 + 0.03 * (t < 0 ? i : 5 - i), at);
        const popY = (1 - at) * 0.03 * clamp(1 - this.popT.v, 0, 0.3);
        g.position.set(px * at, restY + arc + popY, pz * at);
        g.rotation.y = ry * at;
        g.rotation.z = rz * at;
      }
    }

    // seed jars & magnifier ------------------------------------------------
    p.jarGroup.position.set(L.jars.x, 0.004 + 0.03 * lift.jars.v, L.jars.z);
    p.jarGroup.rotation.y = L.jars.rotY + 0.02 * lift.jars.v;
    {
      const jars = jarWorld(L);
      const j = jars[s.fieldIndex] || jars[0];
      const rest = this.lensRest(this.portrait);
      const f = this.reduced ? (s.view === 'field' ? 1 : 0) : ss(clamp(this.lensT.v, 0, 1));
      const lx = this.reduced ? (s.view === 'field' ? j.x : rest.x) : this.lensX.v;
      const lz = this.reduced ? (s.view === 'field' ? j.z : rest.z) : this.lensZ.v;
      const hoverY = j.top + 0.52;
      p.magnifier.position.set(lx, lerp(0.1, hoverY, f), lz);
      const lensMesh = p.magnifier.userData.lens;
      if (lensMesh) {
        const wantMap = s.view === 'field' ? p.lensFieldTex[s.fieldIndex] : p.lensTex;
        if (lensMesh.material.map !== wantMap) {
          lensMesh.material.map = wantMap;
          lensMesh.material.needsUpdate = true;
        }
      }
      p.magnifier.rotation.y = lerp(rest.rot, L.jars.rotY + 0.35, f);
      p.magnifier.rotation.z = Math.sin(f * Math.PI) * 0.05;
    }

    // field notebook ---------------------------------------------------------
    p.notebookGroup.position.set(L.notebook.x, 0.004 + 0.02 * lift.notebook.v, L.notebook.z);
    p.notebookGroup.rotation.y = L.notebook.rotY;
    {
      const bt = this.reduced ? (s.view === 'notes' ? 1 : 0) : clamp(this.bookT.v, 0, 1);
      const open = ss(bt);
      p.coverPivot.rotation.z = open * Math.PI;
      p.coverPivot.position.y = NOTEBOOK.coverPivotY - (NOTEBOOK.coverPivotY - 0.055) * ss(clamp((bt - 0.25) / 0.75, 0, 1));
      p.coverPivot.position.x = -(NOTEBOOK.w + 0.06) / 2 + 0.02 * Math.sin(bt * Math.PI);
    }

    // brass tag & pencil -----------------------------------------------------
    p.tagGroup.position.set(L.tag.x, 0.006 + 0.055 * lift.tag.v, L.tag.z);
    p.tagGroup.rotation.y = L.tag.rotY + 0.022 * lift.tag.v;

    // sun mode lighting --------------------------------------------------------
    {
      const lt = this.reduced ? (s.sun ? 1 : 0) : ss(clamp(this.sunT.v, 0, 1));
      const li = this.lights;
      li.hemi.color.copy(DAY.hemiSky).lerp(SUN.hemiSky, lt);
      li.hemi.groundColor.copy(DAY.hemiGround).lerp(SUN.hemiGround, lt);
      li.hemi.intensity = lerp(DAY.hemiInt, SUN.hemiInt, lt);
      li.key.color.copy(DAY.key).lerp(SUN.key, lt);
      li.key.intensity = lerp(DAY.keyInt, SUN.keyInt, lt);
      li.fill.color.copy(DAY.fill).lerp(SUN.fill, lt);
      li.fill.intensity = lerp(DAY.fillInt, SUN.fillInt, lt);
      li.rim.color.copy(DAY.rim).lerp(SUN.rim, lt);
      li.rim.intensity = lerp(DAY.rimInt, SUN.rimInt, lt);
      this.renderer.toneMappingExposure = lerp(DAY.exp, SUN.exp, lt);
      p.globeMat.emissiveIntensity = lerp(DAY.globe, SUN.globe, lt);
      p.sunInnerMat.emissiveIntensity = lerp(DAY.inner, SUN.inner, lt);
      p.sunBeamMat.opacity = 0.05 * lt;
      p.sunBeamMat.visible = lt > 0.015;
      p.sunBeamBig.visible = lt > 0.015;

      p.sunlampGroup.updateWorldMatrix(true, false);
      p.sunGlobe.updateWorldMatrix(true, false);
      p.sunGlobe.getWorldPosition(this.tmpV);
      li.sunSpot.position.copy(this.tmpV);
      li.sunPoint.position.copy(this.tmpV);
      li.sunSpot.target.position.set(L.press.x, 0, L.press.z);
      li.sunSpot.target.updateMatrixWorld();
      li.sunSpot.intensity = 150 * Math.pow(lt, 1.2);
      li.sunPoint.intensity = 6.5 * lt;
      li.sunSpot.visible = lt > 0.012;
    }

    // shadow map only re-renders while something that casts is actually moving
    const chk = (sp) => Math.abs(sp.v - sp.target) > 0.0012 || Math.abs(sp.vel) > 0.004;
    let moving = chk(this.lidT) || chk(this.sunT) || chk(this.popT) || chk(this.bookT) || chk(this.lensT) || chk(this.lensX) || chk(this.lensZ);
    if (!moving) {
      for (let i = 0; i < SHEET_COUNT; i += 1) if (chk(this.sheetT[i])) { moving = true; break; }
    }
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
