// DeskStage — owns the renderer, the spring camera, raycasting, all object choreography
// (Brightfield ↔ UV cross-fade, live microscopy stage, slide rack focus, binder slide +
// cover, 96-well plate wave, hover lifts) and the DOM overlay placement for the open binder.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  LAYOUT, propsLayout, slideLocal, slideWorld, discWorld, uvLampWorld, plateWorld, binderWorld,
  spreadWorld, badgeWorld,
} from './layout.js';
import { buildScene } from './scene.js';
import { buildTextures } from './textures.js';
import { SAMPLES } from '../data/lab.js';
import { clamp, lerp, ss } from './util.js';

const DEG = Math.PI / 180;
const L = LAYOUT;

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
    const n = Math.min(48, Math.max(2, Math.ceil(dt / 0.008)));
    const h = dt / n;
    for (let i = 0; i < n; i += 1) {
      const a = -this.k * (this.v - this.target) - this.c * this.vel;
      this.vel += a * h;
      this.v += this.vel * h;
    }
    return this.v;
  }
}

const SLIDE_KEYS = ['slide0', 'slide1', 'slide2', 'slide3', 'slide4', 'slide5'];
const ACTIVE_KEYS = ['act0', 'act1', 'act2', 'act3', 'act4', 'act5'];
const LIFTS = [...SLIDE_KEYS, 'microscope', 'plate', 'binder', 'badge'];

// palette anchors (linear-space Colors reused every frame)
const COL = {
  white: new THREE.Color(0xffffff),
  bgBright: new THREE.Color(0xcfdfe2),
  bgUv: new THREE.Color(0x04090c),
  deskBright: new THREE.Color(0xffffff),
  deskUv: new THREE.Color(0x596a75),
  matBright: new THREE.Color(0xffffff),
  matUv: new THREE.Color(0x2b444d),
  matGlow: new THREE.Color(0x14b8a6),
  hemiBright: new THREE.Color(0xf0f6f7),
  hemiUv: new THREE.Color(0x0e3a3a),
  groundBright: new THREE.Color(0x24323b),
  groundUv: new THREE.Color(0x04100f),
  keyBright: new THREE.Color(0xf4fafb),
  keyUv: new THREE.Color(0x14b8a6),
  fillBright: new THREE.Color(0xcfe6ea),
  fillUv: new THREE.Color(0x84cc16),
  glowBright: new THREE.Color(0xeaf6f7),
  glowUv: new THREE.Color(0x14b8a6),
  enamelBright: new THREE.Color(0xe9f1f2),
  enamelUv: new THREE.Color(0x9db8bb),
  tealBright: new THREE.Color(0x14b8a6),
  tealUv: new THREE.Color(0x0f9a8d),
  limeBright: new THREE.Color(0x84cc16),
  limeUv: new THREE.Color(0x84cc16),
  uvCapBright: new THREE.Color(0x8fa3a6),
  uvCapUv: new THREE.Color(0xffffff),
  slideEmBright: new THREE.Color(0xc8f2ea),
  slideEmUv: new THREE.Color(0xb9f3ea),
  slideColorBright: new THREE.Color(0xffffff),
  slideColorUv: new THREE.Color(0xd9fbff),
  ledBright: new THREE.Color(0x9be8b0),
  ledUv: new THREE.Color(0xbef264),
  plateWhite: new THREE.Color(1, 1, 1),
};

export class DeskStage {
  constructor(canvas, { onChange } = {}) {
    this.canvas = canvas;
    this.onChange = onChange || (() => {});
    this.onOpenDossier = null;
    this.onToast = null;
    this.onLight = null;
    this.onSample = null;

    this.reduced = typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;
    this.vw = 1;
    this.vh = 1;
    this.aspect = 1;
    this.portrait = false;
    this.layout = propsLayout(false);

    this.state = {
      view: 'desk',
      light: 'bright',
      sampleIndex: 0,
      hover: null,
      overlayReady: false,
      reduced: this.reduced,
      portrait: false,
      circle: null,
    };

    this.camPos = new Spring(0, 58, 15.2);
    this.camPosY = new Spring(14, 58, 15.2);
    this.camPosZ = new Spring(4, 58, 15.2);
    this.camTgtX = new Spring(0, 58, 15.2);
    this.camTgtY = new Spring(0, 58, 15.2);
    this.camTgtZ = new Spring(0.1, 58, 15.2);
    this.camUpX = new Spring(0, 60, 16);
    this.camUpY = new Spring(0, 60, 16);
    this.camUpZ = new Spring(-1, 60, 16);
    this.camFov = new Spring(35, 70, 17);

    this.lightT = new Spring(1, 44, 12.5);
    this.binderT = new Spring(0, 82, 19);
    this.coverT = new Spring(0, 138, 21);

    this.panX = new Spring(0, 105, 21);
    this.panZ = new Spring(0, 105, 21);
    this.parX = new Spring(0, 45, 13);
    this.parZ = new Spring(0, 45, 13);

    this.lifts = {};
    LIFTS.forEach((k) => { this.lifts[k] = new Spring(0, 210, 25); });
    this.active = {};
    ACTIVE_KEYS.forEach((k) => { this.active[k] = new Spring(0, 150, 22); });

    this.drag = null;
    this.dragMode = null;
    this.pointer = { x: 0, y: 0, inside: false };
    this.overlay = { binder: null };
    this.plateFocus = null;
    this.lastEmit = '';
    this.disposed = false;
    this.vel = { x: 0, z: 0 };
    this.tv = new THREE.Vector3();
    this.tv2 = new THREE.Vector3();
    this.tmpC = new THREE.Color();
    this.tmpC2 = new THREE.Color();
    this.lastPaintSig = '';
    this.paintCount = 0;
    this.clock = 0;
  }

  async init() {
    // 1. procedural textures + scene
    this.textures = buildTextures();
    const kit = buildScene(this.textures);
    this.kit = kit;
    this.scene = kit.scene;
    this.hitMeshes = kit.hitMeshes;
    this.g = kit.g;
    this.lights = kit.lights;

    // 2. renderer + environment
    const renderer = this.makeRenderer(this.canvas);
    this.renderer = renderer;
    this.ctxLost = 0;
    this.ctxRestored = 0;
    this.frameCount = 0;

    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new RoomEnvironment();
      this.envRT = pmrem.fromScene(envScene, 0.04);
      this.envTex = this.envRT.texture;
      pmrem.dispose();
      this.envMats = [];
      this.scene.traverse((o) => {
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => {
          if (m && m.isMeshStandardMaterial && m.metalness >= 0.45 && !m.envMap) {
            m.envMap = this.envTex;
            m.needsUpdate = true;
            const base = m.envMapIntensity || 1;
            this.envMats.push({ mat: m, base });
          }
        });
      });
    } catch (e) {
      this.envTex = null;
    }

    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 140);
    this.camera.up.set(0, 0, -1);
    this.ray = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();

    this.resize(true);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('wheel', this.onWheel, { passive: false });
    this.bindCanvas();

    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onMq = (e) => { this.reduced = e.matches; this.state.reduced = e.matches; };
    if (this.mq.addEventListener) this.mq.addEventListener('change', this.onMq);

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
    c.addEventListener('webglcontextlost', this.onContextLost, false);
    c.addEventListener('webglcontextrestored', this.onContextRestored, false);
  }

  makeRenderer(canvas) {
    const q = new URLSearchParams(window.location.search);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: q.get('aa') !== '0', powerPreference: 'high-performance' });
    renderer.shadowMap.enabled = q.get('shadow') !== 'off';
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    try { this.loseExt = renderer.getContext().getExtension('WEBGL_lose_context'); } catch (e) { this.loseExt = null; }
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
    this.resize();
    if (this.reduced) this.snapAll();
  };

  resize(first = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.vw = w;
    this.vh = h;
    this.aspect = w / h;
    const prevPortrait = this.portrait;
    this.portrait = this.aspect < 0.82;
    this.layout = propsLayout(this.portrait);
    this.state.portrait = this.portrait;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    if (first || prevPortrait !== this.portrait) this.applyProps();
    if (!first && prevPortrait !== this.portrait && this.reduced) this.snapAll();
  }

  applyProps() {
    const Lp = this.layout;
    const g = this.g;
    g.micro.group.position.set(Lp.microscope.x, 0, Lp.microscope.z);
    g.rack.group.position.set(Lp.rack.x, 0, Lp.rack.z);
    g.rack.group.rotation.y = Lp.rack.rot;
    g.plate.group.position.set(Lp.plate.x, 0, Lp.plate.z);
    g.plate.group.rotation.y = Lp.plate.rot;
    g.badge.group.position.set(Lp.badge.x, 0, Lp.badge.z);
    g.badge.group.rotation.y = Lp.badge.rot;
    if (this.state.view !== 'binder') {
      g.binder.group.position.set(Lp.binder.x, 0, Lp.binder.z);
      g.binder.group.rotation.y = Lp.binder.rot;
    }
  }

  /* --------------------------------------------------------------- poses */

  framePose(center, halfW, halfH, tiltDeg, fov, shift) {
    const t = Math.tan((fov * DEG) / 2);
    const d = Math.max(halfH / t, halfW / (t * this.aspect));
    const visHalfH = d * t;
    const visHalfW = visHalfH * this.aspect;
    const target = new THREE.Vector3(center.x, center.y, center.z);
    if (shift) {
      target.x += (shift.x || 0) * visHalfW;
      target.z += (shift.z || 0) * visHalfH;
    }
    const tilt = tiltDeg * DEG;
    const dir = new THREE.Vector3(0, Math.cos(tilt), Math.sin(tilt));
    const pos = target.clone().addScaledVector(dir, d);
    return { pos, target, up: new THREE.Vector3(0, 0, -1), fov, d };
  }

  // shift.x that centres a prop in the area left of the right-hand panel
  panelShift() {
    if (this.vw <= 760) return 0;
    const pw = this.vh < 460 ? 372 : 478;
    return (pw / this.vw) * 0.8;
  }

  computePose() {
    const view = this.state.view;
    const portrait = this.portrait;
    const Lp = this.layout;
    const short = this.vh < 500;

    if (view === 'desk') {
      const D = Lp.desk;
      const px = this.panX.v + this.parX.v;
      const pz = this.panZ.v + this.parZ.v;
      // short landscape phones: fit the whole bench width, trim the empty north/south bands
      const shortLand = !portrait && this.vh < 500 && this.vw > 600;
      const target = new THREE.Vector3(D.cx + px, 0, D.cz + pz + (shortLand ? 0.5 : 0));
      const tilt = D.tiltDeg * DEG;
      const yaw = -this.panX.v * 0.03;
      const fov = D.fov;
      const t = Math.tan((fov * DEG) / 2);
      const halfW = shortLand ? 10.6 : D.halfW;
      const halfH = shortLand ? 4.75 : D.halfH;
      const d = Math.max(halfH / t, halfW / (t * this.aspect)) * (portrait ? 1.0 : 1.025);
      const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(tilt), Math.cos(tilt), Math.cos(yaw) * Math.sin(tilt));
      return { pos: target.clone().addScaledVector(dir, d), target, up: new THREE.Vector3(0, 0, -1), fov, d };
    }

    if (view === 'scope') {
      const dsc = discWorld(portrait);
      const target = { x: dsc.x, y: 0.42, z: dsc.z };
      if (!portrait) {
        return this.framePose(target, 2.9, short ? 1.74 : 1.78, 3, 35, { x: 0, z: 0.16 });
      }
      return this.framePose(target, 1.42, 1.42, 3, 35, { x: 0, z: 0.18 });
    }

    if (view === 'methods') {
      const p = plateWorld(portrait);
      const target = { x: p.x, y: 0.34, z: p.z };
      if (!portrait) {
        return this.framePose(target, 2.55, 2.3, 20, 35, { x: this.panelShift(), z: 0.0 });
      }
      return this.framePose(target, 2.45, 2.45, 16, 35, { x: 0, z: 0.58 });
    }

    if (view === 'binder') {
      const Sp = spreadWorld();
      const target = { x: Sp.x, y: 0.8, z: Sp.z };
      if (!portrait) return this.framePose(target, 3.04, 2.32, 5, 35, { x: 0, z: -0.01 });
      return this.framePose(target, 2.98, 2.98, 6, 35, { x: 0, z: 0.0 });
    }

    // contact
    const b = badgeWorld(portrait);
    const target = { x: b.x, y: 0.36, z: b.z };
    if (!portrait) {
      return this.framePose(target, 2.5, short ? 2.56 : 2.3, 8, 35, { x: this.panelShift() * (short ? 1.12 : 1.0), z: -0.02 });
    }
    return this.framePose(target, 2.62, 2.62, 9, 35, { x: 0, z: 0.6 });
  }

  /* --------------------------------------------------------- view control */

  emit(force = false) {
    const s = this.state;
    const snap = {
      view: s.view,
      light: s.light,
      sampleIndex: s.sampleIndex,
      hover: s.hover,
      overlayReady: s.overlayReady,
      reduced: this.reduced,
      portrait: this.portrait,
      circle: s.circle,
    };
    const key = JSON.stringify(snap);
    if (!force && key === this.lastEmit) return;
    this.lastEmit = key;
    this.onChange(snap);
  }

  go(view) {
    const s = this.state;
    if (s.view === view) return;
    s.view = view;
    if (view === 'desk') {
      this.panX.set(0);
      this.panZ.set(0);
      this.parX.set(0);
      this.parZ.set(0);
    }
    s.hover = null;
    s.overlayReady = false;
    s.circle = null;
    if (view === 'binder') {
      this.binderT.set(1);
      this.coverT.set(1);
    } else {
      this.binderT.set(0);
      this.coverT.set(0);
    }
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  back() {
    if (this.state.view !== 'desk') this.go('desk');
  }

  toggleLight() {
    this.state.light = this.state.light === 'bright' ? 'uv' : 'bright';
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
    if (this.onLight) this.onLight(this.state.light);
    return this.state.light;
  }

  setLight(mode) {
    if (this.state.light !== mode) this.toggleLight();
  }

  setSample(i, { emitNow = true } = {}) {
    const n = SAMPLES.length;
    const next = ((i % n) + n) % n;
    if (next === this.state.sampleIndex) return this.state.sampleIndex;
    this.state.sampleIndex = next;
    this.applyTargets();
    if (this.reduced) {
      ACTIVE_KEYS.forEach((k) => this.active[k].snap(this.active[k].target));
    }
    if (emitNow) this.emit();
    if (this.onSample) this.onSample(next);
    return next;
  }

  stepSample(dir) {
    return this.setSample(this.state.sampleIndex + dir);
  }

  setPlateFocus(i) {
    this.plateFocus = i === null || i === undefined ? null : i;
  }

  applyTargets() {
    const s = this.state;
    this.lightT.set(s.light === 'bright' ? 1 : 0);
    const open = s.view === 'binder' ? 1 : 0;
    this.binderT.set(open);
    this.coverT.set(open);
    ACTIVE_KEYS.forEach((k, i) => this.active[k].set(i === s.sampleIndex ? 1 : 0));
  }

  applyHoverTargets() {
    const h = this.state.hover;
    LIFTS.forEach((k) => this.lifts[k].set(0));
    if (!h) return;
    if (h.startsWith('slide:')) this.lifts['slide' + h.split(':')[1]].set(1);
    else if (h === 'microscope') this.lifts.microscope.set(1);
    else if (h === 'plate') this.lifts.plate.set(1);
    else if (h === 'binder') this.lifts.binder.set(1);
    else if (h === 'badge') this.lifts.badge.set(1);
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
    [
      this.camPos, this.camPosY, this.camPosZ, this.camTgtX, this.camTgtY, this.camTgtZ,
      this.camUpX, this.camUpY, this.camUpZ, this.camFov,
      this.lightT, this.binderT, this.coverT,
      this.panX, this.panZ, this.parX, this.parZ,
      ...LIFTS.map((k) => this.lifts[k]),
      ...ACTIVE_KEYS.map((k) => this.active[k]),
    ].forEach((sp) => { if (sp.v !== sp.target) sp.snap(sp.target); });
  }

  snapAll() {
    this.applyTargets();
    this.panX.snap(this.panX.target);
    this.panZ.snap(this.panZ.target);
    this.parX.snap(0);
    this.parZ.snap(0);
    LIFTS.forEach((k) => this.lifts[k].snap(0));
    ACTIVE_KEYS.forEach((k) => this.active[k].snap(this.active[k].target));
    this.snapPose();
  }

  attachOverlay(el) {
    this.overlay.binder = el || null;
  }

  poseSettled() {
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps && Math.abs(sp.vel) < eps * 7;
    return (
      e(this.camPos, 0.015) && e(this.camPosY, 0.015) && e(this.camPosZ, 0.015) &&
      e(this.camTgtX, 0.015) && e(this.camTgtY, 0.015) && e(this.camTgtZ, 0.015) &&
      e(this.camFov, 0.08) && e(this.binderT, 0.006) && e(this.coverT, 0.006)
    );
  }

  /* ------------------------------------------------------------- picking */

  projectPoint(x, y, z) {
    this.tv.set(x, y, z).project(this.camera);
    return {
      x: (this.tv.x * 0.5 + 0.5) * this.vw,
      y: (-this.tv.y * 0.5 + 0.5) * this.vh,
    };
  }

  pickAt(clientX, clientY) {
    // The UV lamp on the microscope head sits just in front of the eyepiece pads: give it
    // priority inside its projected circle so the toggle always wins over "microscope".
    if (this.state.view === 'desk') {
      const u = uvLampWorld(this.portrait);
      const sp = this.projectPoint(u.x, u.y, u.z);
      const rad = Math.max(30, Math.min(this.vw, this.vh) * 0.045);
      if (Math.hypot(clientX - sp.x, clientY - sp.y) <= rad) return { kind: 'uv', index: undefined, object: null };
    }
    const rect = this.canvas.getBoundingClientRect();
    this.ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    const hits = this.ray.intersectObjects(this.hitMeshes, false);
    if (!hits.length) return null;
    const h = hits[0];
    const ud = h.object.userData;
    if (!ud || !ud.hit) return null;
    return { kind: ud.hit, index: ud.index, object: h.object };
  }

  resolveHover(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return null;
      if (pick.kind === 'slide') return 'slide:' + pick.index;
      if (pick.kind === 'microscope' || pick.kind === 'uv' || pick.kind === 'plate' || pick.kind === 'binder' || pick.kind === 'badge') return pick.kind;
      return null;
    }
    if (s.view === 'scope') {
      if (pick && pick.kind === 'microscope') return 'microscope';
      return null;
    }
    return null;
  }

  setHover(h) {
    if (h === this.state.hover) return;
    this.state.hover = h;
    if (h && h.startsWith('slide:')) {
      const idx = parseInt(h.split(':')[1], 10);
      if (idx !== this.state.sampleIndex) {
        this.state.sampleIndex = idx;
        this.applyTargets();
        if (this.reduced) ACTIVE_KEYS.forEach((k) => this.active[k].snap(this.active[k].target));
        if (this.onSample) this.onSample(idx);
      }
    }
    this.applyHoverTargets();
    this.emit();
  }

  setCursor() {
    const s = this.state;
    let cur = 'default';
    if (s.view === 'desk') {
      cur = this.dragMode === 'pan' ? 'grabbing' : s.hover ? 'pointer' : 'grab';
    } else if (s.view === 'scope') {
      cur = s.hover ? 'pointer' : 'crosshair';
    }
    if (this.canvas.style.cursor !== cur) this.canvas.style.cursor = cur;
  }

  handleClick(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return;
      if (pick.kind === 'slide') {
        this.setSample(pick.index);
        if (this.onOpenDossier) this.onOpenDossier(pick.index);
      } else if (pick.kind === 'microscope') {
        this.go('scope');
      } else if (pick.kind === 'uv') {
        this.toggleLight();
      } else if (pick.kind === 'plate') {
        this.go('methods');
      } else if (pick.kind === 'binder') {
        this.go('binder');
      } else if (pick.kind === 'badge') {
        this.go('contact');
      }
      return;
    }
    if (s.view === 'scope' && pick && pick.kind === 'microscope') {
      this.stepSample(1);
      if (this.onToast) this.onToast(`Sample ${SAMPLES[this.state.sampleIndex].n} — ${SAMPLES[this.state.sampleIndex].short}`);
    }
  }

  /* --------------------------------------------------------------- input */

  pointInRack(clientX, clientY) {
    const r = this.portrait ? L.rackPortrait : L.rack;
    const pts = [[-1.78, -2.2], [1.78, -2.2], [1.78, 2.2], [-1.78, 2.2]].map(([lx, lz]) => {
      const c = Math.cos(r.rot);
      const s = Math.sin(r.rot);
      return this.projectPoint(r.x + lx * c + lz * s, 0.3, r.z - lx * s + lz * c);
    });
    let inside = false;
    for (let i = 0, j = 3; i < 4; j = i, i += 1) {
      const xi = pts[i].x; const yi = pts[i].y;
      const xj = pts[j].x; const yj = pts[j].y;
      if (((yi > clientY) !== (yj > clientY)) && (clientX < ((xj - xi) * (clientY - yi)) / (yj - yi) + xi)) inside = !inside;
    }
    return inside;
  }

  onWheel = (e) => {
    const s = this.state;
    if (document.querySelector('dialog[open]')) return;
    if (s.view === 'scope') {
      e.preventDefault();
      this.stepSample(e.deltaY > 0 ? 1 : -1);
      return;
    }
    if (s.view === 'desk' && this.vw > 0 && this.pointInRack(e.clientX, e.clientY)) {
      e.preventDefault();
      this.stepSample(e.deltaY > 0 ? 1 : -1);
    }
  };

  onPointerDown = (e) => {
    if (e.button != null && e.button !== 0) return;
    this.pointer.x = e.clientX;
    this.pointer.y = e.clientY;
    this.pointer.inside = true;
    const s = this.state;
    try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
    if (s.view === 'desk') {
      this.dragMode = 'pan';
      this.drag.startPanX = this.panX.target;
      this.drag.startPanZ = this.panZ.target;
      this.vel.x = 0;
      this.vel.z = 0;
    } else {
      this.dragMode = null;
    }
    this.setCursor();
  };

  onPointerMove = (e) => {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = e.clientX;
    this.pointer.y = e.clientY;
    this.pointer.inside = true;
    const s = this.state;
    if (s.view === 'desk' && !this.reduced) {
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      this.parX.set(clamp(nx, -1, 1) * 0.14);
      this.parZ.set(clamp(ny, -1, 1) * 0.1);
    }
    if (this.drag && e.pointerId === this.drag.id) {
      const dx = e.clientX - this.drag.x;
      const dy = e.clientY - this.drag.y;
      this.drag.moved = Math.max(this.drag.moved, Math.hypot(dx, dy));
      if (this.dragMode === 'pan') {
        const halfWVis = (this.lastD || 18) * Math.tan(((this.lastFov || 35) * DEG) / 2) * this.aspect;
        const wpp = (halfWVis * 2) / this.vw;
        const nx = clamp(this.drag.startPanX - dx * wpp, -1.5, 1.5);
        const nz = clamp(this.drag.startPanZ - dy * wpp * 0.8, -0.85, 0.85);
        this.vel.x = (nx - this.panX.target) * 0.5 + this.vel.x * 0.5;
        this.vel.z = (nz - this.panZ.target) * 0.5 + this.vel.z * 0.5;
        this.panX.set(nx);
        this.panZ.set(nz);
      }
      return;
    }
    // hover (mouse / pen only)
    if (e.pointerType === 'touch') return;
    const pick = this.pickAt(e.clientX, e.clientY);
    const h = this.resolveHover(pick);
    this.setHover(h);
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
    const upX = e.clientX;
    const upY = e.clientY;
    if (mode === 'pan') {
      const fling = Math.min(1, dt / 260);
      this.panX.set(clamp(this.panX.target + this.vel.x * 0.9 * fling, -1.5, 1.5));
      this.panZ.set(clamp(this.panZ.target + this.vel.z * 0.9 * fling, -0.85, 0.85));
    }
    if (wasDrag.moved < 9 && dt < 750) {
      const pick = this.pickAt(upX, upY);
      if (mode !== 'pan') this.setHover(this.resolveHover(pick));
      this.handleClick(pick);
    }
    if (this.state.view === 'desk' && e.pointerType !== 'touch') {
      const pick = this.pickAt(upX, upY);
      this.setHover(this.resolveHover(pick));
    } else if (this.state.view !== 'desk') {
      this.setHover(null);
    }
    this.setCursor();
  };

  onPointerLeave = () => {
    this.pointer.inside = false;
    this.parX.set(0);
    this.parZ.set(0);
    if (!this.drag && this.state.view === 'desk') this.setHover(null);
  };

  onKeyDown = (e) => {
    if (e.defaultPrevented) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape') {
      if (this.state.view !== 'desk') {
        e.preventDefault();
        this.back();
      }
      return;
    }
    const k = e.key;
    if ((k === 'u' || k === 'U') && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      this.toggleLight();
      return;
    }
    if (this.state.view === 'desk' || this.state.view === 'scope') {
      if (k === 'ArrowRight' || k === 'ArrowDown') {
        e.preventDefault();
        this.stepSample(1);
      } else if (k === 'ArrowLeft' || k === 'ArrowUp') {
        e.preventDefault();
        this.stepSample(-1);
      }
    }
  };

  /* ------------------------------------------------------------- overlay */

  placeOverlay(el, anchor, halfW, halfD, opts) {
    const v = this.tv;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    const corners = [[-halfW, 0, -halfD], [halfW, 0, -halfD], [halfW, 0, halfD], [-halfW, 0, halfD]];
    for (let i = 0; i < 4; i += 1) {
      v.set(corners[i][0], corners[i][1], corners[i][2]);
      anchor.localToWorld(v);
      v.project(this.camera);
      const sx = (v.x * 0.5 + 0.5) * this.vw;
      const sy = (-v.y * 0.5 + 0.5) * this.vh;
      if (sx < minX) minX = sx;
      if (sx > maxX) maxX = sx;
      if (sy < minY) minY = sy;
      if (sy > maxY) maxY = sy;
    }
    const inset = opts.inset || 0;
    let left = minX + inset;
    let top = minY + inset;
    let w = maxX - minX - inset * 2;
    let h = maxY - minY - inset * 2;
    if (!isFinite(w) || w <= 0 || h <= 0) return;
    const minW = this.vw * (opts.minWf || 0);
    if (w < minW) {
      const cx = left + w / 2;
      const cy = top + h / 2;
      const ratio = w / h;
      w = minW;
      h = Math.max(h, w / ratio);
      left = cx - w / 2;
      top = cy - h / 2;
    }
    const minH = this.vh * (opts.minHf || 0);
    if (h < minH) {
      const cx = left + w / 2;
      const cy = top + h / 2;
      const ratio = w / h;
      h = minH;
      w = Math.max(w, h * ratio);
      left = cx - w / 2;
      top = cy - h / 2;
    }
    const padX = 8;
    const padTop = 60;
    const padBottom = this.vw < 760 ? 118 : this.vh < 470 ? 58 : 62;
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

  /* ---------------------------------------------------------------- loop */

  loop(now) {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = clamp((now - this.lastTime) / 1000, 0.001, 0.4);
    this.lastTime = now;
    this.frameCount += 1;
    const t = now / 1000;
    this.clock += dt;

    this.applyTargets();
    if (this.reduced) this.snapTargets();

    // springs -------------------------------------------------------------
    if (!this.reduced) {
      this.panX.step(dt); this.panZ.step(dt);
      this.parX.step(dt); this.parZ.step(dt);
      this.lightT.step(dt);
      this.binderT.step(dt);
      this.coverT.step(dt);
      LIFTS.forEach((k) => this.lifts[k].step(dt));
      ACTIVE_KEYS.forEach((k) => this.active[k].step(dt));
    }

    const s = this.state;
    const g = this.g;
    const Lp = this.layout;
    const lift = this.lifts;

    /* ---- prop transforms ---- */
    g.micro.group.position.set(Lp.microscope.x, 0, Lp.microscope.z);
    g.rack.group.position.set(Lp.rack.x, 0, Lp.rack.z);
    g.rack.group.rotation.y = Lp.rack.rot;
    g.plate.group.position.set(Lp.plate.x, 0.035 * lift.plate.v, Lp.plate.z);
    g.plate.group.rotation.y = Lp.plate.rot + 0.012 * lift.plate.v;
    g.badge.group.position.set(Lp.badge.x, 0.035 * lift.badge.v, Lp.badge.z);
    g.badge.group.rotation.y = Lp.badge.rot + 0.02 * lift.badge.v;
    g.badge.group.rotation.z = 0.016 * lift.badge.v;

    // slides: active one rises out of its slot, hovered one leans up
    for (let i = 0; i < g.rack.slideGroups.length; i += 1) {
      const sg = g.rack.slideGroups[i];
      const act = this.active[ACTIVE_KEYS[i]].v;
      const hov = lift['slide' + i].v;
      sg.position.y = 0.365 + 0.085 * act + 0.05 * hov;
      sg.rotation.x = 0.2 - 0.07 * act - 0.03 * hov;
      sg.rotation.z = 0.018 * hov;
      sg.rotation.y = 0.02 * act;
    }

    // binder: slides to the bench centre and opens its cover
    const bt = ss(clamp(this.binderT.v, 0, 1));
    const cov = clamp(this.coverT.v, 0, 1.01);
    g.binder.group.position.set(
      lerp(Lp.binder.x, L.binderOpen.x, bt),
      lerp(0, L.binderOpen.y, bt) + 0.05 * lift.binder.v,
      lerp(Lp.binder.z, L.binderOpen.z, bt),
    );
    g.binder.group.rotation.y = lerp(Lp.binder.rot, 0, bt);
    g.binder.group.updateMatrixWorld(true);
    g.binder.coverPivot.rotation.z = cov * Math.PI;

    /* ---- camera ---- */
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
    this.camera.updateMatrixWorld(true);
    this.lastD = pose.d;
    this.lastFov = this.camFov.v;

    /* ---- light mode ---- */
    const lt = ss(clamp(this.lightT.v, 0, 1));
    const breath = this.reduced ? 0 : Math.sin(t * 1.25) * 0.02;
    this.applyLight(lt, breath);
    this.litT = lt;

    /* ---- live microscopy on the stage disc ---- */
    const uvness = 1 - lt;
    const sample = SAMPLES[s.sampleIndex];
    const tPlay = this.reduced ? 1.6 : this.clock;
    const sig = `${sample.kind}:${Math.round(uvness * 64)}:${this.reduced ? 's' : Math.floor(this.clock * 24)}`;
    if (sig !== this.lastPaintSig) {
      this.lastPaintSig = sig;
      g.micro.painter.paint(sample.kind, uvness, tPlay);
      g.micro.microTex.needsUpdate = true;
      this.paintCount += 1;
    }

    /* ---- 96-well plate wave + focus ---- */
    this.updateWells(this.reduced ? 4.2 : t, uvness);

    /* ---- overlay: open binder ---- */
    const wantOverlay = s.view === 'binder';
    const ready = wantOverlay && this.poseSettled();
    if (ready && this.overlay.binder) {
      const compact = this.vw < 760 || this.vh < 560 || this.portrait;
      this.placeOverlay(this.overlay.binder, g.binder.spreadAnchor, 3.0, 1.92, {
        inset: 4,
        minWf: compact ? 0.93 : 0,
        minHf: compact ? 0.64 : 0,
      });
    }
    if (ready !== s.overlayReady) {
      s.overlayReady = ready;
      this.emit();
    }

    /* ---- scope circle for the DOM overlay ---- */
    if (s.view === 'scope') {
      const c = this.scopeCircle();
      const prev = s.circle;
      if (!prev || Math.abs(prev.x - c.x) > 0.6 || Math.abs(prev.y - c.y) > 0.6 || Math.abs(prev.r - c.r) > 0.6) {
        s.circle = { x: Math.round(c.x), y: Math.round(c.y), r: Math.round(c.r) };
        this.emit();
      }
    }

    /* ---- shadows only refresh while something actually moves ---- */
    const chk = (sp) => Math.abs(sp.v - sp.target) > 0.0012 || Math.abs(sp.vel) > 0.004;
    let moving = chk(this.binderT) || chk(this.coverT) || chk(this.lightT);
    if (!moving) {
      for (let i = 0; i < LIFTS.length; i += 1) {
        if (chk(this.lifts[LIFTS[i]])) { moving = true; break; }
      }
    }
    if (!moving) {
      for (let i = 0; i < ACTIVE_KEYS.length; i += 1) {
        if (chk(this.active[ACTIVE_KEYS[i]])) { moving = true; break; }
      }
    }
    if (moving || this.frameCount < 4) this.renderer.shadowMap.needsUpdate = true;

    this.renderer.render(this.scene, this.camera);
  }

  updateWells(t, uvness) {
    const g = this.g;
    const pl = g.plate;
    const liq = pl.wellLiquids;
    const idx = pl.wellIndex;
    const focus = this.plateFocus;
    for (let i = 0; i < 96; i += 1) {
      const w = idx[i];
      const base = pl.baseColors[i];
      let b;
      if (w.group === 'ctrl') b = 0.86 + 0.1 * Math.sin(t * 1.4 + w.r * 0.5 + w.c * 0.45);
      else b = 0.56 + 0.42 * Math.sin(t * 2.0 - w.c * 0.55 + w.r * 0.4);
      // brightfield: pale tinted liquid; UV: saturated glowing well
      this.tmpC.copy(base).lerp(COL.plateWhite, 0.36).multiplyScalar(0.78 + 0.27 * b);
      this.tmpC2.copy(base).multiplyScalar(0.56 + 0.68 * b);
      this.tmpC.lerp(this.tmpC2, uvness);
      if (focus !== null) {
        if (i === focus) this.tmpC.multiplyScalar(1.55);
        else this.tmpC.multiplyScalar(0.62);
      }
      liq.setColorAt(i, this.tmpC);
    }
    liq.instanceColor.needsUpdate = true;
  }

  applyLight(lt, breath) {
    const g = this.g;
    const Lx = this.lights;
    const uv = 1 - lt;
    // surfaces
    this.kit.deskMat.color.copy(COL.deskUv).lerp(COL.deskBright, lt);
    this.kit.matTopMat.color.copy(COL.matUv).lerp(COL.matBright, lt);
    this.kit.matTopMat.emissiveIntensity = lerp(0.22 + breath, 0.0, lt);
    this.kit.spillMat.opacity = lerp(0.5 + breath * 2, 0.04, lt);
    this.scene.background.copy(COL.bgUv).lerp(COL.bgBright, lt);
    // lights
    Lx.hemi.color.copy(COL.hemiUv).lerp(COL.hemiBright, lt);
    Lx.hemi.groundColor.copy(COL.groundUv).lerp(COL.groundBright, lt);
    Lx.hemi.intensity = lerp(0.36, 0.62, lt);
    Lx.key.color.copy(COL.keyUv).lerp(COL.keyBright, lt);
    Lx.key.intensity = lerp(0.55, 1.28, lt);
    Lx.fill.color.copy(COL.fillUv).lerp(COL.fillBright, lt);
    Lx.fill.intensity = lerp(0.14, 0.34, lt);
    Lx.glowLight.color.copy(COL.glowUv).lerp(COL.glowBright, lt);
    Lx.glowLight.intensity = lerp(26 + breath * 12, 4, lt);
    this.renderer.toneMappingExposure = lerp(1.02, 0.98, lt);
    if (this.envMats) {
      const k = lerp(0.55, 1, lt);
      for (let i = 0; i < this.envMats.length; i += 1) this.envMats[i].mat.envMapIntensity = this.envMats[i].base * k;
    }
    // material families
    const lit = this.kit.lit;
    for (let i = 0; i < lit.enamel.length; i += 1) lit.enamel[i].color.copy(COL.enamelUv).lerp(COL.enamelBright, lt);
    for (let i = 0; i < lit.teal.length; i += 1) {
      lit.teal[i].color.copy(COL.tealUv).lerp(COL.tealBright, lt);
      lit.teal[i].emissiveIntensity = lerp(0.6, 0.0, lt);
    }
    for (let i = 0; i < lit.lime.length; i += 1) {
      lit.lime[i].color.copy(COL.limeUv).lerp(COL.limeBright, lt);
      lit.lime[i].emissiveIntensity = lerp(0.55, 0.0, lt);
    }
    for (let i = 0; i < lit.glass.length; i += 1) lit.glass[i].emissiveIntensity = lerp(0.32, 0.05, lt);
    // microscope
    const m = g.micro;
    m.bezelMat.emissiveIntensity = lerp(0.85, 0.0, lt);
    m.haloMat.opacity = lerp(0.82 + breath * 2, 0.0, lt);
    m.uvCapMat.color.copy(COL.uvCapBright).lerp(COL.uvCapUv, lt);
    m.eyeGlassMat.emissiveIntensity = lerp(1.3, 0.1, lt);
    m.ledMat.color.copy(COL.ledUv).lerp(COL.ledBright, lt);
    m.discMat.color.setScalar(lerp(1, 0.94, lt));
    // slides
    for (let i = 0; i < g.rack.slideTopMats.length; i += 1) {
      const sm = g.rack.slideTopMats[i];
      sm.emissiveIntensity = lerp(0.7, 0.035, lt);
      sm.emissive.copy(COL.slideEmUv).lerp(COL.slideEmBright, lt);
      sm.color.copy(COL.slideColorUv).lerp(COL.slideColorBright, lt);
    }
    g.badge.cardMat.emissiveIntensity = lerp(0.12, 0.0, lt);
    g.petri.agarMat.emissiveIntensity = lerp(0.5, 0.0, lt);
    void uv;
  }

  /* --------------------------------------------------------------- debug */

  debug() {
    const s = this.state;
    const pose = this.computePose();
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps;
    return {
      view: s.view,
      light: s.light,
      sampleIndex: s.sampleIndex,
      hover: s.hover,
      overlayReady: s.overlayReady,
      portrait: this.portrait,
      reduced: this.reduced,
      lightT: +this.lightT.v.toFixed(4),
      binderT: +this.binderT.v.toFixed(4),
      coverT: +this.coverT.v.toFixed(4),
      pan: [+this.panX.v.toFixed(3), +this.panZ.v.toFixed(3)],
      cam: [+this.camPos.v.toFixed(3), +this.camPosY.v.toFixed(3), +this.camPosZ.v.toFixed(3)],
      target: [+this.camTgtX.v.toFixed(3), +this.camTgtY.v.toFixed(3), +this.camTgtZ.v.toFixed(3)],
      fov: +this.camFov.v.toFixed(2),
      frames: this.frameCount,
      calls: this.renderer ? this.renderer.info.render.calls : 0,
      tris: this.renderer ? this.renderer.info.render.triangles : 0,
      textures: this.renderer ? this.renderer.info.memory.textures : 0,
      buildMs: this.textures ? this.textures.buildMs : 0,
      ctxLost: this.ctxLost || 0,
      ctxRestored: this.ctxRestored || 0,
      settled: this.poseSettled(),
      paintCount: this.paintCount,
      plateFocus: this.plateFocus,
      near: {
        cam: e(this.camPos, 0.02) && e(this.camPosY, 0.02) && e(this.camPosZ, 0.02),
        tgt: e(this.camTgtX, 0.02) && e(this.camTgtY, 0.02) && e(this.camTgtZ, 0.02),
      },
      poseD: +pose.d.toFixed(3),
    };
  }

  // screen-space positions used by the verification harness (real pointer clicks)
  screenOfSlide(i) {
    const w = slideWorld(i, this.portrait);
    return this.projectPoint(w.x, w.y + 0.04, w.z);
  }

  screenOfMicroscope() {
    const d = discWorld(this.portrait);
    return this.projectPoint(d.x, d.y, d.z);
  }

  screenOfUv() {
    const u = uvLampWorld(this.portrait);
    return this.projectPoint(u.x, u.y, u.z);
  }

  screenOfPlate() {
    const p = plateWorld(this.portrait);
    return this.projectPoint(p.x, p.y, p.z);
  }

  screenOfBinder() {
    const b = binderWorld(this.portrait);
    return this.projectPoint(b.x, b.y, b.z);
  }

  screenOfBadge() {
    const b = badgeWorld(this.portrait);
    return this.projectPoint(b.x, b.y + 0.05, b.z);
  }

  screenOfWell(i) {
    const p = plateWorld(this.portrait);
    const pl = this.layout.plate;
    const x = pl.x + L.plateSlot.x - 1.1 + (i % 12) * 0.2;
    const z = pl.z + L.plateSlot.z - 0.7 + Math.floor(i / 12) * 0.2;
    return this.projectPoint(x, L.plateSlot.h + 0.03, z);
  }

  scopeCircle() {
    const d = discWorld(this.portrait);
    const c = this.projectPoint(d.x, d.y, d.z);
    const e = this.projectPoint(d.x + d.r, d.y, d.z);
    return { x: c.x, y: c.y, r: Math.hypot(e.x - c.x, e.y - c.y) };
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('orientationchange', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('wheel', this.onWheel);
    if (this.mq && this.mq.removeEventListener) this.mq.removeEventListener('change', this.onMq);
    try { this.renderer.dispose(); } catch (e) { /* noop */ }
    try { if (this.envRT) this.envRT.dispose(); } catch (e) { /* noop */ }
  }
}
