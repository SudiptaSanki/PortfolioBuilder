// DeskStage — owns the renderer, camera springs, raycasting, camera views and all
// object choreography (lid hinge, folder cover, paper fan, badge flip, hover lifts).
import * as THREE from 'three';
import { buildScene } from './scene.js';
import { LAYOUT, propsLayout, badgeCardCenter } from './layout.js';
import { hitRect } from './canvas.js';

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
    const n = Math.min(24, Math.max(2, Math.ceil(dt / 0.008)));
    const h = dt / n;
    for (let i = 0; i < n; i += 1) {
      const a = -this.k * (this.v - this.target) - this.c * this.vel;
      this.vel += a * h;
      this.v += this.vel * h;
    }
    return this.v;
  }
}

const LIFTS = ['laptop', 'folder', 'idCard', 'toolsSheet', 'phone', 'sheet0', 'sheet1', 'sheet2', 'sheet3'];

export class DeskStage {
  constructor(canvas, { onChange } = {}) {
    this.canvas = canvas;
    this.onChange = onChange || (() => {});
    this.reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.vw = 1;
    this.vh = 1;
    this.aspect = 1;
    this.portrait = false;
    this.layout = propsLayout(false);

    this.state = {
      view: 'desk',
      sheetIndex: 0,
      flip: false,
      hover: null,
      tool: null,
      spreadTarget: 0,
      spreadDone: false,
      time: 0,
    };

    // camera + object springs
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

    this.spreadT = new Spring(0, 90, 19);
    this.flipT = new Spring(0, 150, 17.5);
    this.lidT = new Spring(0, 95, 17.5);
    this.coverT = new Spring(0, 150, 23);
    this.slideT = new Spring(0, 85, 17.5);

    this.panX = new Spring(0, 105, 21);
    this.panZ = new Spring(0, 105, 21);
    this.parX = new Spring(0, 45, 13);
    this.parZ = new Spring(0, 45, 13);

    this.lifts = {};
    LIFTS.forEach((k) => { this.lifts[k] = new Spring(0, 220, 25); });

    // input state
    this.dragMode = null; // 'pan' | 'spread' | null
    this.drag = null;
    this.pointer = { x: 0, y: 0, inside: false };
    this.lastHover = null;
    this.overlay = { laptop: null, phone: null };
    this.lastEmit = '';
    this.disposed = false;
    this.vel = { x: 0, z: 0 };
  }

  async init() {
    this.sceneKit = await buildScene();
    this.scene = this.sceneKit.scene;
    this.hitMeshes = this.sceneKit.hitMeshes;
    this.g = this.sceneKit.group;
    this.m = this.sceneKit.mesh;
    this.d = this.sceneKit.data;

    this.debugParams = new URLSearchParams(window.location.search);
    const renderer = this.makeRenderer(this.canvas);
    this.renderer = renderer;
    this.ctxLost = 0;
    this.ctxRestored = 0;
    this.rebuilding = false;

    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 120);
    this.camera.up.set(0, 0, -1);

    this.ray = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();
    this.tv = new THREE.Vector3();

    this.resize();
    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    this.bindCanvas();

    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onMq = (e) => { this.reduced = e.matches; };
    if (this.mq.addEventListener) this.mq.addEventListener('change', this.onMq);

    // initial snap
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
    renderer.shadowMap.type = q.get('shadow') === 'basic' ? THREE.BasicShadowMap : THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    try { this.loseExt = renderer.getContext().getExtension('WEBGL_lose_context'); } catch (e) { this.loseExt = null; }
    return renderer;
  }

  onContextLost = (ev) => {
    ev.preventDefault();
    this.ctxLost += 1;
    // Browser-initiated loss (software-GL hiccup / GPU reset): the browser re-restores the
    // context on its own; WebGLRenderer re-initialises and our canvases are still in memory,
    // so every procedural texture re-uploads intact. Nothing else to do but wait.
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

  async rebuild() {
    if (this.rebuilding || this.disposed) return;
    this.rebuilding = true;
    try {
      const old = this.canvas;
      const fresh = document.createElement('canvas');
      fresh.className = old.className;
      fresh.setAttribute('role', old.getAttribute('role') || 'img');
      fresh.setAttribute('aria-label', old.getAttribute('aria-label') || '');
      old.replaceWith(fresh);
      this.canvas = fresh;
      this.bindCanvas();
      try { this.renderer.dispose(); } catch (e) { /* noop */ }
      this.renderer = this.makeRenderer(fresh);
      this.resize();
      this.sceneKit = await buildScene();
      this.scene = this.sceneKit.scene;
      this.hitMeshes = this.sceneKit.hitMeshes;
      this.g = this.sceneKit.group;
      this.m = this.sceneKit.mesh;
      this.d = this.sceneKit.data;
      this.ctxRestored += 1;
      this.renderer.shadowMap.needsUpdate = true;
      this.frameCount = 0;
      this.lastTime = performance.now();
      if (this.state.view !== 'desk') this.emit(true);
    } catch (e) {
      console.error('Desk rebuild failed', e);
    }
    this.rebuilding = false;
  }

  onResize = () => {
    this.resize();
    if (this.reduced) this.snapAll();
  };

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.vw = w;
    this.vh = h;
    this.aspect = w / h;
    this.portrait = this.aspect < 0.82;
    this.layout = propsLayout(this.portrait);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
  }

  /* -------------------------------------------------------------- poses */

  fitD(halfW, halfH, fov) {
    const t = Math.tan((fov * DEG) / 2);
    return Math.max(halfH / t, halfW / (t * this.aspect));
  }

  computePose() {
    const { view, sheetIndex } = this.state;
    const portrait = this.portrait;
    const L = this.layout;
    const upFlat = new THREE.Vector3(0, 0, -1);

    if (view === 'desk') {
      const D = L.desk;
      const px = this.panX.v + this.parX.v;
      const pz = this.panZ.v + this.parZ.v;
      const target = new THREE.Vector3(D.cx + px, 0, D.cz + pz);
      const tilt = D.tiltDeg * DEG;
      const yaw = -this.panX.v * 0.032;
      const fov = D.fov;
      const d = this.fitD(D.halfW, D.halfH, fov) * (portrait ? 1.0 : 1.045);
      const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(tilt), Math.cos(tilt), Math.cos(yaw) * Math.sin(tilt));
      return { pos: target.clone().addScaledVector(dir, d), target, up: upFlat, fov, d };
    }

    if (view === 'id') {
      const b = L.badge;
      const c = badgeCardCenter(b);
      const cardUp = new THREE.Vector3(-Math.sin(b.yaw), 0, -Math.cos(b.yaw));
      const cardDown = cardUp.clone().negate();
      const tilt = 6 * DEG;
      const fov = 30;
      const halfW = portrait ? 2.04 : 2.54;
      const halfH = 1.62;
      const d = this.fitD(halfW, halfH, fov);
      const dir = new THREE.Vector3(0, Math.cos(tilt), 0).addScaledVector(cardDown, Math.sin(tilt)).normalize();
      const target = new THREE.Vector3(c.x, c.y, c.z);
      return { pos: target.clone().addScaledVector(dir, d), target, up: cardUp, fov, d };
    }

    if (view === 'folder') {
      const s = ss(clamp(this.spreadT.v, 0, 1));
      const A = {
        target: portrait ? new THREE.Vector3(-0.68, 0.5, -0.08) : new THREE.Vector3(-0.68, 0.5, -0.12),
        halfW: portrait ? 3.36 : 3.64,
        halfH: portrait ? 2.62 : 2.64,
        tilt: portrait ? 7 : 8,
      };
      const Bn = LAYOUT.spread[portrait ? 'portrait' : 'landscape'].bounds;
      const B = { target: new THREE.Vector3(Bn.cx, 0.5, Bn.cz), halfW: Bn.halfW, halfH: Bn.halfH, tilt: portrait ? 4 : 5 };
      const target = A.target.clone().lerp(B.target, s);
      const halfW = lerp(A.halfW, B.halfW, s);
      const halfH = lerp(A.halfH, B.halfH, s);
      const tilt = lerp(A.tilt, B.tilt, s) * DEG;
      const fov = 36;
      const d = this.fitD(halfW, halfH, fov);
      const dir = new THREE.Vector3(0, Math.cos(tilt), Math.sin(tilt));
      return { pos: target.clone().addScaledVector(dir, d), target, up: upFlat, fov, d };
    }

    if (view === 'sheet') {
      const Sp = LAYOUT.spread[portrait ? 'portrait' : 'landscape'];
      const sh = Sp.sheets[sheetIndex] || Sp.sheets[0];
      const target = new THREE.Vector3(sh.x, 0.5, sh.z);
      const fov = 36;
      const halfW = 2.0;
      const halfH = 2.46;
      const d = this.fitD(halfW, halfH, fov);
      const tilt = 4 * DEG;
      const dir = new THREE.Vector3(0, Math.cos(tilt), Math.sin(tilt));
      return { pos: target.clone().addScaledVector(dir, d), target, up: upFlat, fov, d };
    }

    if (view === 'laptop') {
      const Lp = LAYOUT.laptop;
      const th = Lp.openDeg * DEG;
      const y0 = -0.014;
      const cy = y0 * Math.cos(th) + Lp.screenZ * Math.sin(th);
      const cz = -y0 * Math.sin(th) + Lp.screenZ * Math.cos(th);
      const normal = new THREE.Vector3(0, -Math.cos(th), Math.sin(th)).normalize();
      const up = new THREE.Vector3(0, Math.sin(th), -Math.cos(th)).normalize();
      // frame the screen with a little of the keyboard deck and hinge beneath it
      const target = new THREE.Vector3(Lp.cx, Lp.pivotY + cy, Lp.hingeZ + cz).addScaledVector(up, -0.62);
      const fov = 36;
      let d = this.fitD(5.85, 4.15, fov);
      if (portrait) d = Math.min(d, 14.5);
      return { pos: target.clone().addScaledVector(normal, d), target, up, fov, d };
    }

    if (view === 'tools') {
      const T = LAYOUT.tools;
      const tp = L.tools;
      const localX = portrait ? -0.05 : -0.45;
      const target = new THREE.Vector3(tp.x + localX * Math.cos(T.rotY), 0.08, tp.z - localX * Math.sin(T.rotY) + 0.08);
      const fov = 36;
      const halfW = portrait ? 2.05 : 2.25;
      const halfH = this.vh < 560 ? 3.06 : portrait ? 3.0 : 2.72;
      const d = this.fitD(halfW, halfH, fov);
      const tilt = 5 * DEG;
      const dir = new THREE.Vector3(0, Math.cos(tilt), Math.sin(tilt));
      return { pos: target.clone().addScaledVector(dir, d), target, up: upFlat, fov, d };
    }

    // phone
    const yaw = LAYOUT.phone.rotY;
    const p = L.phone;
    const target = new THREE.Vector3(p.x, 0.2, p.z);
    const down = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
    const up = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
    const fov = 36;
    const halfW = portrait ? 1.04 : 1.3;
    const halfH = 2.16;
    const d = this.fitD(halfW, halfH, fov);
    const tilt = 4 * DEG;
    const dir = new THREE.Vector3(0, Math.cos(tilt), 0).addScaledVector(down, Math.sin(tilt)).normalize();
    return { pos: target.clone().addScaledVector(dir, d), target, up, fov, d };
  }

  /* ------------------------------------------------------- view control */

  emit(force = false) {
    const s = this.state;
    const snap = {
      view: s.view,
      sheetIndex: s.sheetIndex,
      flip: s.flip,
      hover: s.hover,
      tool: s.tool,
      spreadDone: s.spreadDone,
      reduced: this.reduced,
    };
    const key = JSON.stringify(snap);
    if (!force && key === this.lastEmit) return;
    this.lastEmit = key;
    this.onChange(snap);
  }

  go(view, opts = {}) {
    const s = this.state;
    s.view = view;
    if (opts.sheet != null) s.sheetIndex = opts.sheet;
    if (view !== 'id') s.flip = false;
    if (view === 'folder' && opts.spread != null) s.spreadTarget = clamp(opts.spread, 0, 1);
    if (view !== 'folder' && view !== 'sheet') s.spreadTarget = 0;
    if (view === 'desk') {
      this.panX.set(0); this.panZ.set(0);
    }
    if (view !== 'tools') s.tool = null;
    if (view === 'id' && opts.flip) s.flip = true;
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  back() {
    const v = this.state.view;
    if (v === 'sheet') this.go('folder');
    else if (v !== 'desk') this.go('desk');
  }

  toggleFlip() {
    if (this.state.view !== 'id') return;
    this.state.flip = !this.state.flip;
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  nextSheet(dir) {
    if (this.state.view !== 'sheet') return;
    const n = 4;
    this.state.sheetIndex = (this.state.sheetIndex + dir + n) % n;
    this.emit();
  }

  setSpreadTarget(t) {
    this.state.spreadTarget = clamp(t, 0, 1);
    if (this.reduced) this.spreadT.snap(this.state.spreadTarget);
  }

  nudgeSpread(d) {
    this.setSpreadTarget(this.state.spreadTarget + d);
  }

  applyTargets() {
    const s = this.state;
    this.spreadT.set(s.view === 'desk' ? 0 : s.spreadTarget);
    this.flipT.set(s.flip ? 1 : 0);
    this.lidT.set(s.view === 'laptop' ? 1 : 0);
    this.coverT.set(s.view === 'folder' || s.view === 'sheet' ? 1 : 0);
    this.slideT.set(s.view === 'laptop' ? 1 : 0);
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
    // reduced motion: every state change lands instantly, nothing tweens or floats
    [
      this.camPos, this.camPosY, this.camPosZ, this.camTgtX, this.camTgtY, this.camTgtZ,
      this.camUpX, this.camUpY, this.camUpZ, this.camFov, this.spreadT, this.flipT, this.lidT,
      this.coverT, this.slideT, this.panX, this.panZ, this.parX, this.parZ,
      ...LIFTS.map((k) => this.lifts[k]),
    ].forEach((sp) => { if (sp.v !== sp.target) sp.snap(sp.target); });
  }

  snapAll() {
    this.applyTargets();
    this.spreadT.snap(this.state.view === 'desk' ? 0 : this.state.spreadTarget);
    this.flipT.snap(this.state.flip ? 1 : 0);
    this.lidT.snap(this.state.view === 'laptop' ? 1 : 0);
    this.coverT.snap(this.state.view === 'folder' || this.state.view === 'sheet' ? 1 : 0);
    this.slideT.snap(this.state.view === 'laptop' ? 1 : 0);
    this.panX.snap(this.panX.target); this.panZ.snap(this.panZ.target);
    this.parX.snap(0); this.parZ.snap(0);
    LIFTS.forEach((k) => this.lifts[k].snap(0));
    this.snapPose();
  }

  attachOverlays(els) {
    this.overlay = { laptop: els.laptop || null, phone: els.phone || null };
  }

  poseSettled() {
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps && Math.abs(sp.vel) < eps * 6;
    return (
      e(this.camPos, 0.012) && e(this.camPosY, 0.012) && e(this.camPosZ, 0.012) &&
      e(this.camTgtX, 0.012) && e(this.camTgtY, 0.012) && e(this.camTgtZ, 0.012) &&
      e(this.camUpX, 0.005) && e(this.camUpY, 0.005) && e(this.camUpZ, 0.005) &&
      e(this.camFov, 0.05) &&
      e(this.lidT, 0.004) && e(this.slideT, 0.004) && e(this.coverT, 0.005) &&
      e(this.flipT, 0.005) && e(this.spreadT, 0.002)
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

  debug() {
    const s = this.state;
    return {
      view: s.view,
      sheetIndex: s.sheetIndex,
      flip: s.flip,
      spread: +this.spreadT.v.toFixed(4),
      spreadTarget: s.spreadTarget,
      flipAngle: +(this.flipT.v * Math.PI).toFixed(4),
      lidAngle: +(this.lidT.v * LAYOUT.laptop.openDeg).toFixed(2),
      coverOpen: +this.coverT.v.toFixed(3),
      folderSlide: +this.slideT.v.toFixed(3),
      cam: [+this.camPos.v.toFixed(3), +this.camPosY.v.toFixed(3), +this.camPosZ.v.toFixed(3)],
      target: [+this.camTgtX.v.toFixed(3), +this.camTgtY.v.toFixed(3), +this.camTgtZ.v.toFixed(3)],
      pan: [+this.panX.v.toFixed(3), +this.panZ.v.toFixed(3)],
      hover: s.hover,
      tool: s.tool,
      portrait: this.portrait,
      reduced: this.reduced,
      frames: this.frameCount || 0,
      calls: this.renderer ? this.renderer.info.render.calls : 0,
      tris: this.renderer ? this.renderer.info.render.triangles : 0,
      textures: this.renderer ? this.renderer.info.memory.textures : 0,
      ctxLost: this.ctxLost || 0,
      ctxRestored: this.ctxRestored || 0,
      spreadValues: this.m && this.m.sheetMeshes ? this.m.sheetMeshes.map((m) => [+m.position.x.toFixed(3), +m.position.z.toFixed(3)]) : [],
      settled:
        Math.abs(this.camPos.v - this.camPos.target) < 0.01 &&
        Math.abs(this.camPosY.v - this.camPosY.target) < 0.01 &&
        Math.abs(this.camPosZ.v - this.camPosZ.target) < 0.01 &&
        Math.abs(this.camTgtX.v - this.camTgtX.target) < 0.01 &&
        Math.abs(this.camTgtY.v - this.camTgtY.target) < 0.01 &&
        Math.abs(this.camTgtZ.v - this.camTgtZ.target) < 0.01 &&
        Math.abs(this.camUpX.v - this.camUpX.target) < 0.004 &&
        Math.abs(this.camUpY.v - this.camUpY.target) < 0.004 &&
        Math.abs(this.camUpZ.v - this.camUpZ.target) < 0.004 &&
        Math.abs(this.lidT.v - this.lidT.target) < 0.004 &&
        Math.abs(this.coverT.v - this.coverT.target) < 0.006 &&
        Math.abs(this.slideT.v - this.slideT.target) < 0.004 &&
        Math.abs(this.flipT.v - this.flipT.target) < 0.006 &&
        Math.abs(this.spreadT.v - this.spreadT.target) < 0.002,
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
    const ud = h.object.userData;
    let region = null;
    if (ud.hits && h.uv) region = hitRect(ud.hits, h.uv);
    return { kind: ud.hit, region, index: ud.index, object: h.object };
  }

  resolveHover(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return null;
      if (pick.kind === 'folder' || pick.kind === 'notePhone') return 'folder';
      if (pick.kind === 'laptop' || pick.kind === 'idCard' || pick.kind === 'toolsSheet' || pick.kind === 'phone') return pick.kind;
      return null;
    }
    if (s.view === 'id') {
      if (pick && pick.kind === 'idCard') return s.flip && pick.region === 'copyHandle' ? 'copyHandle' : 'idCard';
      return null;
    }
    if (s.view === 'folder') {
      if (!pick) return null;
      if (pick.kind === 'card') {
        if (pick.region === 'chip:resume') return 'chip:resume';
        if (pick.region === 'chip:contact') return 'chip:contact';
        return null;
      }
      if (pick.kind === 'sheet' && this.spreadT.v > 0.92) return 'sheet:' + pick.index;
      if (pick.kind === 'notePhone' && this.spreadT.v < 0.55) return 'notePhone';
      return null;
    }
    if (s.view === 'tools') {
      if (pick && pick.kind === 'toolsSheet' && pick.region && pick.region.startsWith('tool:')) return pick.region;
      return null;
    }
    return null;
  }

  setHover(h) {
    if (h === this.state.hover) return;
    this.state.hover = h;
    if (this.state.view === 'tools') {
      this.state.tool = h ? parseInt(h.split(':')[1], 10) : null;
    } else {
      this.state.tool = null;
    }
    this.applyHoverTargets();
    this.emit();
  }

  applyHoverTargets() {
    const h = this.state.hover;
    LIFTS.forEach((k) => this.lifts[k].set(0));
    if (!h) return;
    if (h === 'laptop') this.lifts.laptop.set(1);
    else if (h === 'folder') this.lifts.folder.set(1);
    else if (h === 'idCard' || h === 'copyHandle') this.lifts.idCard.set(1);
    else if (h === 'toolsSheet' || h.startsWith('tool:')) this.lifts.toolsSheet.set(0.7);
    else if (h === 'phone') this.lifts.phone.set(1);
    else if (h.startsWith('sheet:')) this.lifts['sheet' + h.split(':')[1]].set(1);
  }

  handleClick(pick) {
    const s = this.state;
    if (!pick) return;
    if (s.view === 'desk') {
      if (pick.kind === 'laptop') this.go('laptop');
      else if (pick.kind === 'folder' || pick.kind === 'notePhone') this.go('folder', { spread: 0 });
      else if (pick.kind === 'idCard') this.go('id');
      else if (pick.kind === 'toolsSheet') this.go('tools');
      else if (pick.kind === 'phone') this.go('phone');
      return;
    }
    if (s.view === 'id') {
      if (pick.kind !== 'idCard') return;
      if (s.flip && pick.region === 'copyHandle') {
        // copy is handled through the DOM button too; clicking the drawn chip also copies
        this.onCopyHandle && this.onCopyHandle();
        return;
      }
      this.toggleFlip();
      return;
    }
    if (s.view === 'folder') {
      if (pick.kind === 'card' && pick.region === 'chip:resume') {
        this.onResume && this.onResume();
        return;
      }
      if (pick.kind === 'card' && pick.region === 'chip:contact') {
        this.go('phone');
        return;
      }
      if (pick.kind === 'sheet' && this.spreadT.v > 0.92) {
        this.go('sheet', { sheet: pick.index });
        return;
      }
      if (pick.kind === 'notePhone' && this.spreadT.v < 0.55) {
        this.go('phone');
        return;
      }
      // clicking the background of an open folder spreads the papers too (helps touch users)
      if (!pick && this.spreadT.v < 0.5) this.nudgeSpread(1);
      return;
    }
    if (s.view === 'tools') {
      if (pick.kind === 'toolsSheet' && pick.region && pick.region.startsWith('tool:')) {
        const idx = parseInt(pick.region.split(':')[1], 10);
        // tap keeps the row detail open (no toggle — the pointerdown hover already selected it)
        this.state.tool = idx;
        this.state.hover = pick.region;
        this.applyHoverTargets();
        this.emit();
      }
    }
  }

  /* -------------------------------------------------------------- input */

  setCursor() {
    const s = this.state;
    let cur = 'default';
    if (s.view === 'desk') cur = this.dragMode === 'pan' ? 'grabbing' : s.hover ? 'pointer' : 'grab';
    else if (s.view === 'folder' && this.dragMode === 'spread') cur = 'grabbing';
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
    } else if (s.view === 'folder') {
      this.dragMode = 'spread';
      this.drag.startSpread = s.spreadTarget;
    } else {
      this.dragMode = null;
    }
    this.setCursor();
  };

  onPointerMove = (e) => {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = e.clientX; this.pointer.y = e.clientY; this.pointer.inside = true;
    // gentle pointer parallax on the desk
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
        const halfWVis = (this.lastD || 15) * Math.tan((this.lastFov || 36) * DEG / 2) * this.aspect;
        const wpp = (halfWVis * 2) / this.vw;
        const nx = clamp(this.drag.startPanX - dx * wpp, -2.1, 2.1);
        const nz = clamp(this.drag.startPanZ - dy * wpp * 0.85, -1.25, 1.25);
        this.vel.x = (nx - this.panX.target) * 0.5 + this.vel.x * 0.5;
        this.vel.z = (nz - this.panZ.target) * 0.5 + this.vel.z * 0.5;
        this.panX.set(nx); this.panZ.set(nz);
      } else if (this.dragMode === 'spread') {
        const delta = (this.drag.y - e.clientY) / (this.vh * 0.42);
        this.setSpreadTarget(this.drag.startSpread + delta);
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
      // fling
      const fling = Math.min(1, dt / 260);
      this.panX.set(clamp(this.panX.target + this.vel.x * 0.9 * fling, -2.1, 2.1));
      this.panZ.set(clamp(this.panZ.target + this.vel.z * 0.9 * fling, -1.25, 1.25));
    }
    if (wasDrag.moved < 8 && dt < 700) {
      const pick = this.pickAt(upX, upY);
      if (mode !== 'pan') this.setHover(this.resolveHover(pick));
      this.handleClick(pick);
    }
    if (this.state.view === 'desk' && e.pointerType !== 'touch') {
      const pick = this.pickAt(upX, upY);
      this.setHover(this.resolveHover(pick));
    } else if (this.state.view !== 'tools') {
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
    const s = this.state;
    if (s.view === 'folder') {
      e.preventDefault();
      const d = e.deltaY * (e.deltaMode === 1 ? 34 : e.deltaMode === 2 ? 600 : 1);
      this.nudgeSpread(d * 0.0015);
    } else if (s.view === 'sheet' && e.deltaY < -10) {
      e.preventDefault();
      this.go('folder');
    } else if (s.view === 'desk') {
      e.preventDefault();
    }
  };

  onKeyDown = (e) => {
    if (e.defaultPrevented) return;
    if (document.querySelector('dialog[open]')) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
    const s = this.state;
    if (e.key === 'Escape') {
      if (s.view !== 'desk') { e.preventDefault(); this.back(); }
      return;
    }
    if (s.view === 'folder') {
      if (e.key === 'ArrowDown') { e.preventDefault(); this.nudgeSpread(0.24); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); this.nudgeSpread(-0.24); }
      else if (e.key === 'End' || e.key === 'PageDown') { e.preventDefault(); this.setSpreadTarget(1); }
      else if (e.key === 'Home' || e.key === 'PageUp') { e.preventDefault(); this.setSpreadTarget(0); }
    } else if (s.view === 'sheet') {
      if (e.key === 'ArrowRight') { e.preventDefault(); this.nextSheet(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); this.nextSheet(-1); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); this.go('folder'); }
    } else if (s.view === 'id') {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.toggleFlip(); }
    }
  };

  /* --------------------------------------------------------------- loop */

  placeOverlay(el, mesh, hw, hh, opts) {
    const v = this.tv;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
    for (const [x, y] of corners) {
      v.set(x, 0, y);
      mesh.localToWorld(v);
      v.project(this.camera);
      const sx = (v.x * 0.5 + 0.5) * this.vw;
      const sy = (-v.y * 0.5 + 0.5) * this.vh;
      if (sx < minX) minX = sx;
      if (sx > maxX) maxX = sx;
      if (sy < minY) minY = sy;
      if (sy > maxY) maxY = sy;
    }
    const inset = opts.inset;
    let left = minX + inset, top = minY + inset;
    let w = maxX - minX - inset * 2, h = maxY - minY - inset * 2;
    if (!isFinite(w) || w <= 0 || h <= 0) return;
    // small screens: expand the panel so text stays readable
    const minW = Math.max(this.vw * (opts.minWf || 0), opts.minWpx || 0);
    if (w < minW && w > 0) {
      const cx = left + w / 2, cy = top + h / 2;
      const ratio = w / h;
      w = minW;
      h = Math.max(h, w / ratio);
      left = cx - w / 2; top = cy - h / 2;
    }
    if (opts.minHf) {
      const minH = this.vh * opts.minHf;
      if (h < minH) {
        const cx = left + w / 2, cy = top + h / 2;
        const ratio = w / h;
        h = minH;
        w = Math.max(w, h * ratio);
        left = cx - w / 2; top = cy - h / 2;
      }
    }
    // clamp inside the viewport
    const padX = 8, padTop = 66, padBottom = 64;
    if (w > this.vw - padX * 2) w = this.vw - padX * 2;
    if (h > this.vh - padTop - padBottom) h = this.vh - padTop - padBottom;
    left = clamp(left, padX, Math.max(padX, this.vw - w - padX));
    top = clamp(top, padTop, Math.max(padTop, this.vh - h - padBottom));
    el.style.left = `${left.toFixed(1)}px`;
    el.style.top = `${top.toFixed(1)}px`;
    el.style.width = `${w.toFixed(1)}px`;
    el.style.height = `${h.toFixed(1)}px`;
    if (el.dataset.placed !== '1') el.dataset.placed = '1';
  }

  loop(now) {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = clamp((now - this.lastTime) / 1000, 0.001, 0.25);
    this.lastTime = now;
    this.frameCount = (this.frameCount || 0) + 1;
    this.state.time += dt;
    const t = this.state.time;
    // keep every spring target in sync with the current view + interaction state
    this.applyTargets();
    if (this.reduced) this.snapTargets();

    // springs ------------------------------------------------------------
    const st = this.reduced ? 0 : 1;
    if (!this.reduced) {
      this.panX.step(dt); this.panZ.step(dt);
      this.parX.step(dt); this.parZ.step(dt);
      this.spreadT.step(dt);
      this.flipT.step(dt);
      this.lidT.step(dt);
      this.coverT.step(dt);
      this.slideT.step(dt);
      LIFTS.forEach((k) => this.lifts[k].step(dt));
    }

    // camera -------------------------------------------------------------
    if (this.reduced) this.snapPose();
    const pose = this.computePose();
    this.camPos.set(pose.pos.x); this.camPosY.set(pose.pos.y); this.camPosZ.set(pose.pos.z);
    this.camTgtX.set(pose.target.x); this.camTgtY.set(pose.target.y); this.camTgtZ.set(pose.target.z);
    this.camUpX.set(pose.up.x); this.camUpY.set(pose.up.y); this.camUpZ.set(pose.up.z);
    this.camFov.set(pose.fov);
    if (!this.reduced) {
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

    // objects --------------------------------------------------------------
    const s = this.state;
    const L = this.layout;
    const F = LAYOUT.folder;
    const { laptopGroup, lidPivot, folderGroup, coverPivot, badgeGroup, flipGroup, clipGroup, toolsGroup, phoneGroup, matchaGroup, ribbonGroup } = this.g;
    const lift = this.lifts;

    laptopGroup.position.y = 0.035 * lift.laptop.v;

    // lid hinge
    lidPivot.rotation.x = -this.lidT.v * LAYOUT.laptop.openDeg * DEG;

    // folder slide (laptop view) + hover lift
    const sl = ss(clamp(this.slideT.v, 0, 1));
    const S0 = LAYOUT.folder.slide;
    folderGroup.position.set(lerp(F.x, S0.x, sl), lerp(F.y, S0.y, sl) + 0.045 * lift.folder.v, lerp(F.z, S0.z, sl));
    folderGroup.rotation.set(0.016 * lift.folder.v - 0.05 * sl, S0.rotY * sl, S0.rotZ * sl);

    // cover open
    const cov = clamp(this.coverT.v, 0, 1.02);
    coverPivot.rotation.z = cov * Math.PI;
    coverPivot.position.y = lerp(F.coverYClosed, F.coverYOpen, ss(clamp(cov, 0, 1)));

    // paper spread
    const sp = clamp(this.spreadT.v, 0, 1);
    const Sp = LAYOUT.spread[this.portrait ? 'portrait' : 'landscape'];
    const sheetRest = [
      [0.12, 0.052, 0.09, 0.04], [0.15, 0.075, 0.14, -0.045], [0.1, 0.098, 0.02, 0.03], [0.14, 0.121, 0.11, -0.035],
    ];
    this.m.sheetMeshes.forEach((mesh, i) => {
      const pi = ss(clamp(sp * 1.36 - i * 0.12, 0, 1));
      const r = sheetRest[i];
      const tx = Sp.sheets[i].x - F.x;
      const tz = Sp.sheets[i].z - F.z;
      let x = lerp(r[0], tx, pi);
      let z = lerp(r[2], tz, pi);
      let y = lerp(r[1], 0.225 + i * 0.005, pi) + 0.075 * lift['sheet' + i].v;
      const sc = 1 + 0.02 * lift['sheet' + i].v;
      mesh.position.set(x, y, z);
      mesh.rotation.y = -lerp(r[3], Sp.sheets[i].rotZ, pi);
      mesh.scale.setScalar(sc);
    });
    {
      const pc = ss(clamp(sp * 1.22, 0, 1));
      const cx = lerp(0.15, Sp.card.x - F.x, pc);
      const cz = lerp(0.05, Sp.card.z - F.z, pc);
      const cy = lerp(0.172, 0.275, pc);
      this.m.cardMesh.position.set(cx, cy, cz);
      this.m.cardMesh.rotation.y = -lerp(-0.012, Sp.card.rotZ, pc);
      this.m.cardMesh.scale.setScalar(lerp(1, Sp.card.scale, pc));
    }
    {
      const pn = ss(clamp((sp - 0.12) * 1.3, 0, 1));
      const n = Sp.note;
      this.m.notePhone.position.set(
        lerp(1.8, n.x - F.x, pn),
        lerp(0.155, n.y - F.y, pn),
        lerp(2.27, n.z - F.z, pn)
      );
      this.m.notePhone.rotation.y = -lerp(-0.03, n.rotZ, pn);
      this.m.notePhone.visible = true;
    }

    // badge & ribbon & props follow the active orientation layout
    badgeGroup.position.set(L.badge.x, LAYOUT.badge.baseY + 0.055 * lift.idCard.v + (s.view === 'id' && !this.reduced ? Math.sin(t * 1.5) * 0.004 : 0), L.badge.z);
    badgeGroup.rotation.y = L.badge.yaw;
    badgeGroup.rotation.x = 0.03 * lift.idCard.v;
    flipGroup.rotation.y = Math.min(this.flipT.v, 1.04) * Math.PI;
    // charms breathe a little while the badge is being inspected
    const charmW = s.view === 'id' ? 1 : 0;
    const bob = this.reduced ? 0 : Math.sin(t * 1.9) * 0.012 * charmW;
    clipGroup.position.y = bob;
    clipGroup.rotation.z = this.reduced ? 0 : Math.sin(t * 1.4) * 0.012 * charmW;

    const ra = this.sceneKit.ringAnchor;
    ribbonGroup.position.set(L.badge.x + ra.dx, ra.y, L.badge.z + ra.dz);
    ribbonGroup.rotation.y = this.portrait ? Math.PI * 0.5 : 0;

    toolsGroup.position.y = 0.04 * lift.toolsSheet.v;
    this.m.toolsMesh.position.set(L.tools.x, 0.014, L.tools.z);

    phoneGroup.position.set(L.phone.x, 0.14 + 0.05 * lift.phone.v, L.phone.z);
    phoneGroup.rotation.y = LAYOUT.phone.rotY;

    matchaGroup.position.set(L.matcha.x, 0, L.matcha.z);

    this.m.stickerSheet.position.set(L.stickers.x, 0.012, L.stickers.z);
    this.m.stickerSheet.rotation.y = L.stickers.rotY;

    // tool row highlight + detail
    const hl = this.m.highlight;
    const toolsHit = this.d.toolsHits;
    if (s.view === 'tools' && s.tool != null && toolsHit[s.tool]) {
      const r = toolsHit[s.tool];
      const u = (r.x + r.w / 2) / r.W;
      const v2 = 1 - (r.y + r.h / 2) / r.H;
      hl.visible = true;
      hl.position.set((u - 0.5) * LAYOUT.tools.w, (v2 - 0.5) * LAYOUT.tools.d, 0.004);
    } else {
      hl.visible = false;
    }

    // matcha ice drift (ambient, disabled for reduced motion)
    if (!this.reduced) {
      const kids = matchaGroup.children;
      for (let i = 0; i < kids.length; i += 1) {
        const k = kids[i];
        if (k.userData && k.userData.ice) {
          k.position.y = k.userData.baseY + Math.sin(t * 0.9 + k.userData.phase) * 0.02;
          k.rotation.y = k.userData.baseRy + Math.sin(t * 0.35 + k.userData.phase) * 0.11;
        }
      }
    }

    // spreadDone emission
    const done = sp > 0.985;
    if (done !== s.spreadDone) {
      s.spreadDone = done;
      this.emit();
    }

    // overlays
    const compactH = this.vh < 560;
    const ready = this.poseSettled() || this.reduced;
    if (s.view === 'laptop' && this.overlay.laptop && ready) {
      this.placeOverlay(this.overlay.laptop, this.m.screenMesh, LAYOUT.laptop.screenW / 2, LAYOUT.laptop.screenD / 2, {
        inset: 2,
        minWf: this.vw < 720 ? 0.92 : compactH ? 0.78 : 0,
        minHf: this.vw < 720 ? 0.64 : compactH ? 0.6 : 0,
      });
    }
    if (s.view === 'phone' && this.overlay.phone && ready) {
      this.placeOverlay(this.overlay.phone, this.m.phoneScreen, LAYOUT.phone.screenW / 2, LAYOUT.phone.screenD / 2, {
        inset: -1,
        minWf: this.vw < 720 ? 0.86 : 0,
        minWpx: compactH && this.vw >= 720 ? 338 : 0,
        minHf: compactH && this.vw >= 720 ? 0.62 : 0,
      });
    }

    // shadow map only re-renders while objects are actually moving
    const chk = (sp) => Math.abs(sp.v - sp.target) > 0.0012 || Math.abs(sp.vel) > 0.004;
    let moving = chk(this.lidT) || chk(this.coverT) || chk(this.slideT) || chk(this.flipT) || chk(this.spreadT);
    if (!moving) {
      for (let i = 0; i < LIFTS.length; i += 1) {
        if (chk(this.lifts[LIFTS[i]])) { moving = true; break; }
      }
    }
    if (moving || this.frameCount < 4) this.renderer.shadowMap.needsUpdate = true;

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
