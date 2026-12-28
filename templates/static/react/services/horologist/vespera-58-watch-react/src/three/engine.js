// Vespera 58 — stage engine. Owns the WebGL renderer, camera choreography,
// scroll timeline, pointer hit-testing (colourway ring + exploded parts) and debug hooks.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createWorld } from './buildWorld.js';
import { COLOURWAYS, PARTS } from '../data/content.js';

const FOV = 30;
const HALF = 2 * Math.tan((FOV / 2) * (Math.PI / 180)); // visible height per unit distance
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const damp = (cur, target, k, dt) => cur + (target - cur) * (1 - Math.exp(-k * dt));

export class WatchEngine {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.opts = opts;
    this.initFailed = false;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.03;
    this.renderer = renderer;

    this.world = createWorld(renderer);
    const world = this.world;

    // Studio environment reflections (procedural RoomEnvironment — no HDR download).
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.035);
    world.scene.environment = envRT.texture;
    if ('environmentIntensity' in world.scene) world.scene.environmentIntensity = 0.94;
    pmrem.dispose();

    // Key / rim lights give the brushed metals their directional sheen.
    const key = new THREE.DirectionalLight(0xfff2e2, 1.55);
    key.position.set(3.4, 4.6, 6.5);
    world.scene.add(key);
    const rim = new THREE.DirectionalLight(0xa9c0ff, 1.3);
    rim.position.set(-5.5, -3.2, -4.5);
    world.scene.add(rim);
    const fill = new THREE.DirectionalLight(0xffffff, 0.55);
    fill.position.set(-3.5, 4.0, 5.0);
    world.scene.add(fill);
    this.accentLight = new THREE.PointLight(0xe2682e, 16, 16, 2);
    this.accentLight.position.set(0.6, -1.2, 3.4);
    world.scene.add(this.accentLight);

    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 140);
    this.camera.position.set(0, 0, 13);

    this.raycaster = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();

    this.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.matchMedia) {
      this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.mqHandler = (e) => {
        this.reduced = e.matches;
        if (this.world) this.world._frozenDate = new Date();
      };
      if (this.mq.addEventListener) this.mq.addEventListener('change', this.mqHandler);
      else if (this.mq.addListener) this.mq.addListener(this.mqHandler);
    }

    this.sc = { hero: 0, type: 0, heart: 0, exploded: 0, bracelet: 0, active: 0 };
    this.selIndex = -1;
    this.hoverRing = -1;
    this.hoverPart = -1;
    this.down = null;
    this.holdTimer = null;
    this.frames = 0;
    this.darkFlag = false;
    this.lastNow = 0;
    this.ringScreen = { r: 0, cx: 0, cy: 0 };
    this.fps = 60;

    this.cur = {
      rotY: 0,
      rotX: 0,
      wx: 0,
      wy: 0,
      wz: 0,
      wScale: 1,
      explode: 0,
      camX: 0,
      camY: 0,
      camDist: 12,
      ringFade: 1,
      dark: 0,
      braceletQ: 0,
      shadow: 0.3,
      rotYInit: false
    };

    this.resize();
    this.bindEvents();
    this.applyColourwayDom(0);

    this._frame = this._frame.bind(this);
    this._raf = null;
  }

  /* ------------------------------------------------------------------ setup */
  start(computeScroll) {
    this.computeScroll = computeScroll;
    this.lastNow = performance.now();
    if (this._raf == null) this._raf = requestAnimationFrame(this._frame);
  }

  stop() {
    if (this._raf != null) cancelAnimationFrame(this._raf);
    this._raf = null;
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.width = w;
    this.height = h;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.layout = this.computeLayout(this.camera.aspect);
    PARTS.forEach((p, i) => {
      this.world.partRigs[i].explodePos.set(this.layout.pts[i][0], this.layout.pts[i][1], 0);
    });
    // keep camera distance sensible after an aspect change
    if (this.cur.camDist < 2) this.cur.camDist = 12;
  }

  computeLayout(aspect) {
    if (aspect >= 1.08) {
      const dx = 2.12;
      const pts = [0, 1, 2, 3, 4, 5].map((i) => [(i - 2.5) * dx, 0]);
      return { mode: 'row6', frameW: 5 * dx + 3.0, frameH: 2.35, pts };
    }
    if (aspect >= 0.62) {
      const xs = [-2.32, 0, 2.32];
      const ys = [1.3, -1.3];
      const pts = [0, 1, 2, 3, 4, 5].map((i) => [xs[i % 3], ys[Math.floor(i / 3)]]);
      return { mode: 'grid3x2', frameW: 4.64 + 2.15, frameH: 2.6 + 2.15, pts };
    }
    const xs = [-1.42, 1.42];
    const ys = [2.52, 0, -2.52];
    const pts = [0, 1, 2, 3, 4, 5].map((i) => [xs[i % 2], ys[Math.floor(i / 2)]]);
    return { mode: 'grid2x3', frameW: 2.84 + 2.15, frameH: 5.04 + 2.15, pts };
  }

  bindEvents() {
    this._pd = (e) => this.onPointerDown(e);
    this._pu = (e) => this.onPointerUp(e);
    this._pm = (e) => this.onPointerMove(e);
    this._pl = () => this.onPointerLeave();
    this._pc = () => this.cancelHold();
    this._rs = () => this.resize();
    this.canvas.addEventListener('pointerdown', this._pd);
    window.addEventListener('pointerup', this._pu);
    this.canvas.addEventListener('pointermove', this._pm);
    this.canvas.addEventListener('pointerleave', this._pl);
    window.addEventListener('pointercancel', this._pc);
    window.addEventListener('resize', this._rs);
  }

  destroy() {
    this.stop();
    this.cancelHold();
    this.canvas.removeEventListener('pointerdown', this._pd);
    window.removeEventListener('pointerup', this._pu);
    this.canvas.removeEventListener('pointermove', this._pm);
    this.canvas.removeEventListener('pointerleave', this._pl);
    window.removeEventListener('pointercancel', this._pc);
    window.removeEventListener('resize', this._rs);
    if (this.mq && this.mqHandler) {
      if (this.mq.removeEventListener) this.mq.removeEventListener('change', this.mqHandler);
      else if (this.mq.removeListener) this.mq.removeListener(this.mqHandler);
    }
    try {
      this.renderer.dispose();
    } catch (e) {
      /* ignore */
    }
  }

  /* ------------------------------------------------------------- React bridge */
  setColourway(i) {
    const idx = clamp(i, 0, COLOURWAYS.length - 1);
    this.world.setColourway(idx, this.reduced);
    this.applyColourwayDom(idx);
  }

  applyColourwayDom(idx) {
    if (this.opts.onColourway) this.opts.onColourway(idx);
  }

  setInspect(i) {
    if (i == null || i < 0) {
      this.selIndex = -1;
    } else {
      this.selIndex = clamp(i, 0, PARTS.length - 1);
      this.hoverPart = -1;
    }
  }

  cancelHold() {
    if (this.holdTimer) {
      clearTimeout(this.holdTimer);
      this.holdTimer = null;
    }
    this.down = null;
  }

  /* ------------------------------------------------------------- pointer logic */
  ringHit(clientX, clientY) {
    if (!this.camera || !this.ringScreen.r) return -1;
    const { cx, cy, r } = this.ringScreen;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const d = Math.hypot(dx, dy);
    if (r <= 0) return -1;
    if (d < r * 0.84 || d > r * 1.2) return -1;
    let ang = (Math.atan2(-dy, dx) * 180) / Math.PI;
    if (ang < 0) ang += 360;
    const spans = this.world.ringMeta.spans;
    for (let i = 0; i < spans.length; i++) {
      const s = spans[i][0] - 4;
      const e = spans[i][0] + spans[i][1] + 4;
      if (ang >= s && ang <= e) return i;
    }
    return -1;
  }

  rayPart(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.world.hitDiscs, false);
    if (hits.length) {
      const idx = hits[0].object.userData.partIndex;
      return typeof idx === 'number' ? idx : -1;
    }
    return -1;
  }

  setHoverRing(i) {
    if (this.hoverRing !== i) {
      this.hoverRing = i;
      if (this.opts.onHoverRing) this.opts.onHoverRing(i);
    }
  }

  setHoverPart(i) {
    if (this.hoverPart !== i) {
      this.hoverPart = i;
      if (this.opts.onHoverPart) this.opts.onHoverPart(i);
    }
  }

  onPointerMove(e) {
    const x = e.clientX;
    const y = e.clientY;
    let hoverRing = -1;
    let hoverPart = -1;
    if (this.sc.active === 0 && this.cur.ringFade > 0.35) {
      hoverRing = this.ringHit(x, y);
    } else if (this.sc.active === 3 && this.selIndex < 0 && this.cur.explode > 0.5) {
      hoverPart = this.rayPart(x, y);
    }
    this.setHoverRing(hoverRing);
    this.setHoverPart(hoverPart);
    this.canvas.style.cursor = hoverRing >= 0 || hoverPart >= 0 ? 'pointer' : 'default';
  }

  onPointerLeave() {
    this.setHoverRing(-1);
    this.setHoverPart(-1);
    this.canvas.style.cursor = 'default';
  }

  onPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    this.cancelHold();
    const d = { x: e.clientX, y: e.clientY, ring: -1, part: -1, fired: false };
    if (this.sc.active === 0 && this.cur.ringFade > 0.35) {
      d.ring = this.ringHit(e.clientX, e.clientY);
    } else if (this.sc.active === 3 && this.selIndex < 0 && this.cur.explode > 0.5) {
      const p = this.rayPart(e.clientX, e.clientY);
      if (p >= 0) {
        d.part = p;
        this.holdTimer = setTimeout(() => {
          this.holdTimer = null;
          if (this.down && this.down.part >= 0 && !this.down.fired) {
            this.down.fired = true;
            this.pickPart(d.part);
          }
        }, 190);
      }
    }
    this.down = d;
  }

  onPointerUp(e) {
    const d = this.down;
    if (this.holdTimer) {
      clearTimeout(this.holdTimer);
      this.holdTimer = null;
    }
    this.down = null;
    if (!d || d.fired) return;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 14) return;
    if (d.ring >= 0) {
      this.pickRing(d.ring);
      return;
    }
    if (d.part >= 0) this.pickPart(d.part);
  }

  pickPart(i) {
    if (this.selIndex === i) return;
    this.selIndex = i;
    this.setHoverPart(-1);
    if (this.opts.onPickPart) this.opts.onPickPart(i);
  }

  pickRing(i) {
    if (this.opts.onPickRing) this.opts.onPickRing(i);
  }

  /* ------------------------------------------------------------------ timeline */
  fitDist(frameW, frameH) {
    const aspect = this.camera.aspect || 1;
    return Math.max(frameH / HALF, frameW / (HALF * aspect));
  }

  computeDesired(sc, t) {
    const reduced = this.reduced;
    const out = {
      rotY: 0,
      rotX: 0,
      wx: 0,
      wy: 0,
      wz: 0,
      wScale: 1,
      explode: 0,
      ringFade: 1,
      dark: 0,
      shadow: 0.3,
      frameW: 4.9,
      frameH: 6.5,
      camX: 0,
      camY: 0,
      inspect: false,
      watchVisible: true,
      bracelet: false,
      labelOpacity: 0
    };
    const active = sc.active;

    if (active === 0) {
      const p = sc.hero;
      out.rotY = 0.02 + 0.42 * p + (reduced ? 0 : 0.05 * Math.sin(t * 1.1));
      out.rotX = -0.03 + 0.05 * p;
      out.wy = reduced ? 0 : Math.sin(t * 0.7) * 0.025;
      out.wx = 0;
      out.wz = 0;
      out.frameH = 6.5;
      out.frameW = 4.5;
      out.ringFade = clamp((1 - p) * 8, 0, 1);
      out.dark = 0;
      out.shadow = 0;
      out.camY = -0.05;
    } else if (active === 1) {
      const p = sc.type;
      out.rotY = 0.44 + p * 2.82;
      out.rotX = Math.sin(p * Math.PI * 2) * 0.08;
      out.wx = Math.sin(p * Math.PI * 2) * 0.72;
      out.wy = Math.sin(p * Math.PI) * 0.42;
      out.wz = Math.sin(p * Math.PI) * 1.55;
      out.frameH = 7.4;
      out.frameW = 5.4;
      out.ringFade = clamp((0.05 - p) * 22, 0, 1);
      out.dark = smoothstep(0.74, 1.0, p);
      out.shadow = 0;
    } else if (active === 2) {
      const p = sc.heart;
      out.rotY = 3.26 + (reduced ? 0 : Math.sin(t * 0.42) * 0.24 * smoothstep(0, 0.2, p));
      out.rotX = -0.04;
      out.wy = reduced ? 0 : Math.sin(t * 0.55) * 0.03;
      out.wScale = 0.985;
      out.frameH = 6.1;
      out.frameW = 4.9;
      out.ringFade = 0;
      out.dark = 1;
      out.camY = -0.08;
      out.shadow = 0;
    } else if (active === 3) {
      const p = sc.exploded;
      const rp = smoothstep(0, 0.2, p);
      out.rotY = 3.26 + rp * (Math.PI * 2 - 3.26);
      out.rotX = 0;
      out.explode = smoothstep(0.17, 0.6, p);
      out.ringFade = 0;
      out.dark = 1;
      out.frameW = this.layout.frameW;
      out.frameH = this.layout.frameH;
      out.shadow = 0;
      out.labelOpacity = smoothstep(0.55, 0.85, p);
      if (this.selIndex >= 0) {
        out.inspect = true;
      }
    } else if (active === 4) {
      const p = sc.bracelet;
      out.watchVisible = false;
      out.bracelet = true;
      out.rotY = 0;
      out.wScale = 1;
      out.frameH = 5.55;
      out.frameW = 5.0;
      out.ringFade = 0;
      out.dark = 1 - smoothstep(0, 0.14, p);
      out.camY = 0.05;
      out.shadow = 0;
    } else {
      // footer / idle
      out.watchVisible = false;
      out.ringFade = 0;
      out.dark = 0;
      out.shadow = 0;
    }
    return out;
  }

  /* ---------------------------------------------------------------- frame loop */
  _frame(now) {
    this._raf = requestAnimationFrame(this._frame);
    if (!this.computeScroll) return;
    const dtRaw = (now - this.lastNow) / 1000;
    this.lastNow = now;
    const dt = clamp(dtRaw || 0.016, 0.001, 0.05);
    if (dtRaw > 0.002) this.fps = this.fps * 0.92 + (1 / dtRaw) * 0.08;

    const sc = this.computeScroll();
    this.sc = sc;
    const world = this.world;
    const t = world.t;
    const reduced = this.reduced;
    const desired = this.computeDesired(sc, t);

    // --- damp scroll-driven transforms
    const kT = reduced ? 18 : 7.5;
    const kE = reduced ? 18 : 6.2;
    const kC = desired.inspect ? (reduced ? 30 : 5.2) : reduced ? 16 : 6.4;
    const c = this.cur;
    if (!c.rotYInit) {
      c.rotYInit = true;
      c.rotY = desired.rotY;
      c.camDist = this.fitDist(desired.frameW, desired.frameH);
    }
    c.rotY = damp(c.rotY, desired.rotY, kT, dt);
    c.rotX = damp(c.rotX, desired.rotX, kT, dt);
    c.wx = damp(c.wx, desired.wx, kT, dt);
    c.wy = damp(c.wy, desired.wy, kT, dt);
    c.wz = damp(c.wz, desired.wz, kT, dt);
    c.wScale = damp(c.wScale, desired.wScale, kT, dt);
    c.explode = damp(c.explode, desired.explode, kE, dt);
    c.ringFade = damp(c.ringFade, desired.ringFade, kE, dt);
    c.dark = damp(c.dark, desired.dark, reduced ? 14 : 4.6, dt);
    c.shadow = damp(c.shadow, desired.shadow, 5, dt);

    // --- bracelet assembly progress (scroll-driven, staggered per link)
    const bqTarget = desired.bracelet ? smoothstep(0.03, 0.46, sc.bracelet) : 0;
    c.braceletQ = damp(c.braceletQ, bqTarget, reduced ? 18 : 7, dt);

    // --- watch root
    world.watchRoot.visible = desired.watchVisible;
    world.watchRoot.rotation.set(c.rotX, c.rotY, 0);
    world.watchRoot.position.set(c.wx, c.wy, c.wz);
    world.watchRoot.scale.setScalar(c.wScale);

    // --- exploded shell & part rigs
    const e = c.explode;
    const shellScale = 1 - smoothstep(0.02, 0.28, e);
    world.shell.visible = shellScale > 0.012;
    world.shell.scale.setScalar(Math.max(0.001, shellScale));
    world.backDetails.visible = shellScale > 0.012;
    world.backDetails.scale.setScalar(Math.max(0.001, shellScale));

    world.partRigs.forEach((rig, i) => {
      const ei = smoothstep(i * 0.055, 0.56 + i * 0.055, e);
      const hoverT = i === this.hoverPart && this.selIndex < 0 ? 1 : 0;
      const selT = this.selIndex === i ? 1 : 0;
      rig.hover = damp(rig.hover, hoverT, 12, dt);
      rig.sel = damp(rig.sel, selT, 9, dt);
      const dim = this.selIndex >= 0 && this.selIndex !== i ? 0.9 : 1;
      const px = rig.anchor.x + (rig.explodePos.x - rig.anchor.x) * ei;
      const py = rig.anchor.y + (rig.explodePos.y - rig.anchor.y) * ei + rig.hover * 0.07 + rig.sel * 0.03;
      const pz = rig.anchor.z + (0 - rig.anchor.z) * ei;
      rig.group.position.set(px, py, pz);
      const sca = (1 + rig.hover * 0.045) * (rig.sel > 0 ? 1 + rig.sel * 0.05 : dim);
      rig.group.scale.setScalar(sca);
      rig.group.rotation.y = 0.15 * ei * (1 - rig.sel) + 0.01 * rig.sel;
      rig.group.rotation.x = 0;
      if (rig.inner) {
        const grow = PARTS[i].id === 'balance' ? 0.95 : PARTS[i].id === 'barrel' ? 0.42 : 0;
        rig.inner.scale.setScalar(1 + grow * ei);
      }
      rig.halo.visible = e > 0.03;
      const haloOp = e * (this.selIndex >= 0 ? rig.sel * 0.85 + (1 - rig.sel) * 0.07 : 0.22 + rig.hover * 0.55);
      rig.haloMat.opacity = clamp(haloOp, 0, 1);
    });

    // --- bracelet assembly links
    world.braceletRoot.visible = desired.bracelet;
    if (desired.bracelet) {
      const q = c.braceletQ;
      world.braceletRoot.rotation.y = (reduced ? 0 : Math.sin(t * 0.34) * 0.07) + 0.26 + (1 - q) * 0.16;
      world.braceletRoot.rotation.x = -0.5 + (1 - q) * 0.16;
      world.braceletRoot.position.y = 0.03;
      for (let i = 0; i < world.assemblyLinks.length; i++) {
        const l = world.assemblyLinks[i];
        const lt = smoothstep(l.delay, l.delay + 0.5, q);
        l.mesh.position.set(
          l.scatter.x + (l.assembled.x - l.scatter.x) * lt,
          l.scatter.y + (l.assembled.y - l.scatter.y) * lt + Math.sin(Math.PI * lt) * l.lift * 0.35,
          l.scatter.z + (l.assembled.z - l.scatter.z) * lt + Math.sin(Math.PI * lt) * l.lift * 0.6
        );
        l.mesh.rotation.set(
          l.scatterRot.x + (l.assembledRot.x - l.scatterRot.x) * lt,
          l.scatterRot.y + (l.assembledRot.y - l.scatterRot.y) * lt,
          l.scatterRot.z + (l.assembledRot.z - l.scatterRot.z) * lt
        );
        if (lt >= 0.999 && !reduced) {
          // assembled links settle with a whisper of breathing
          l.mesh.position.z += Math.sin(t * 0.9 + l.phase) * 0.006;
        }
      }
    }

    // --- colourway ring
    const ringVisible = c.ringFade > 0.012;
    world.ringGroup.visible = ringVisible;
    if (ringVisible) {
      world.ringGroup.scale.setScalar(1 + (reduced ? 0 : Math.sin(t * 0.8) * 0.006));
      world.ringSegs.forEach((seg) => {
        const hotT = seg.i === this.hoverRing || seg.i === this.world.cwIndex ? 1 : 0;
        seg.hot = damp(seg.hot, hotT, 12, dt);
        seg.baseMat.opacity = c.ringFade * (0.66 - seg.hot * 0.36);
        seg.hotMat.opacity = c.ringFade * seg.hot * 0.95;
        if (seg.pipMat) seg.pipMat.opacity = c.ringFade * (0.26 + seg.hot * 0.72);
      });
      world.ringTrackMat.opacity = c.ringFade * 0.34;
    }

    // --- dust, glow, shadow, backdrop
    const dustOp = 0.9 * c.dark * (reduced ? 0.85 : 0.86 + 0.14 * Math.sin(t * 1.6));
    world.dust.visible = dustOp > 0.012;
    world.dustMat.opacity = clamp(dustOp, 0, 1);
    const glowOp = 0.2 * c.dark;
    world.glowPlane.visible = glowOp > 0.01;
    world.glowMat.opacity = glowOp;
    world.glowPlane.rotation.z = reduced ? 0 : t * 0.05;

    world.shadowMat.opacity = clamp(0.13 * c.shadow * shellScale, 0, 0.5);
    world.shadowPlane.visible = world.shadowMat.opacity > 0.004 && desired.watchVisible;
    world.shadowPlane.position.set(c.wx * 0.82 + 0.1, c.wy * 0.82 - 0.02, -0.78);
    world.shadowPlane.scale.setScalar(0.9 + 0.1 * c.wScale);

    this.accentLight.color.copy(world.accentCur);

    // --- camera
    let camX = desired.camX;
    let camY = desired.camY;
    let dist = this.fitDist(desired.frameW, desired.frameH);
    if (desired.inspect && this.selIndex >= 0) {
      const rig = world.partRigs[this.selIndex];
      const aspect = this.camera.aspect;
      const f = aspect >= 1 ? 3.15 : 2.6;
      dist = this.fitDist(f, f);
      const visH = dist * HALF;
      const visW = visH * aspect;
      camX = rig.group.position.x;
      camY = rig.group.position.y;
      if (aspect >= 1.0) camX -= visW * 0.16;
      else camY -= visH * 0.1;
    }
    c.camX = damp(c.camX, camX, kC, dt);
    c.camY = damp(c.camY, camY, kC, dt);
    c.camDist = damp(c.camDist, dist, kC, dt);
    this.camera.position.set(c.camX, c.camY, c.camDist);
    this.camera.lookAt(c.camX, c.camY, 0);
    this.camera.updateMatrixWorld();

    // --- animate + colour + render
    world.tick(dt, c.dark, reduced);
    world.updateColourway(dt, reduced);
    this.renderer.render(world.scene, this.camera);
    this.frames += 1;

    // --- tone flip
    const isDark = c.dark > 0.5;
    if (isDark !== this.darkFlag) {
      this.darkFlag = isDark;
      if (this.opts.onTone) this.opts.onTone(isDark);
    }

    // --- projections for DOM overlays
    this.updateProjections(desired);
  }

  projectPoint(x, y, z) {
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    return {
      x: (v.x * 0.5 + 0.5) * this.width,
      y: (-v.y * 0.5 + 0.5) * this.height
    };
  }

  updateProjections(desired) {
    // ring screen metrics (labels around the 4 quadrants)
    const rm = this.world.ringMeta;
    const c0 = this.projectPoint(0, 0, rm.z);
    const c1 = this.projectPoint(rm.radius, 0, rm.z);
    const rPx = Math.abs(c1.x - c0.x);
    this.ringScreen = { cx: c0.x, cy: c0.y, r: rPx };

    const parts = [];
    if (this.sc.active === 3) {
      this.world.partRigs.forEach((rig) => {
        const p = this.projectPoint(rig.group.position.x, rig.group.position.y - 1.12 + rig.hover * 0.07, 0);
        parts.push({ x: p.x, y: p.y });
      });
    }
    if (this.opts.onFrame) {
      this.opts.onFrame({
        ringR: rPx,
        ringCx: c0.x,
        ringCy: c0.y,
        parts,
        labelOpacity: desired.labelOpacity,
        active: this.sc.active,
        dark: this.cur.dark,
        inspect: desired.inspect && this.selIndex >= 0
      });
    }
  }

  /* -------------------------------------------------------------------- debug */
  getDebug() {
    const w = this.world;
    const c = this.cur;
    return {
      webgl: true,
      reduced: this.reduced,
      frames: this.frames,
      fps: Math.round(this.fps),
      active: this.sc.active,
      progress: { hero: this.sc.hero, type: this.sc.type, heart: this.sc.heart, exploded: this.sc.exploded, bracelet: this.sc.bracelet },
      cw: w.cwIndex,
      cwId: COLOURWAYS[w.cwIndex].id,
      cwName: COLOURWAYS[w.cwIndex].name,
      tone: this.darkFlag,
      dark: c.dark,
      sel: this.selIndex,
      hoverRing: this.hoverRing,
      hoverPart: this.hoverPart,
      explode: c.explode,
      braceletQ: c.braceletQ,
      ringFade: c.ringFade,
      ringScreen: { r: this.ringScreen.r, cx: this.ringScreen.cx, cy: this.ringScreen.cy },
      cam: { x: c.camX, y: c.camY, dist: c.camDist, aspect: this.camera.aspect },
      watch: { rotY: c.rotY, rotX: c.rotX, x: c.wx, y: c.wy, z: c.wz, scale: c.wScale, visible: w.watchRoot.visible, shellScale: w.shell.scale.x },
      dustOpacity: w.dustMat.opacity,
      shadowOpacity: w.shadowMat.opacity,
      bg: '#' + w.bgCur.getHexString(),
      accent: '#' + w.accentCur.getHexString(),
      layout: this.layout.mode,
      parts: w.partRigs.map((r, i) => {
        const s = this.projectPoint(r.group.position.x, r.group.position.y, 0);
        return {
          id: PARTS[i].id,
          x: r.group.position.x,
          y: r.group.position.y,
          z: r.group.position.z,
          sx: s.x,
          sy: s.y,
          halo: r.haloMat.opacity,
          hover: r.hover,
          sel: r.sel
        };
      }),
      render: { calls: this.renderer.info.render.calls, triangles: this.renderer.info.render.triangles }
    };
  }
}
