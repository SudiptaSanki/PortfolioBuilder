'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { buildVeloxData } from '../lib/shoeData';
import { COLORWAYS, TERRAIN_PALETTE } from '../lib/content';

// One geometry build shared by the hero stage and the colorway preview.
let DATA = null;
function getData() {
  if (!DATA) DATA = buildVeloxData();
  return DATA;
}

const VERT = /* glsl */ `
uniform float uAB;
uniform float uBC;
uniform float uIntro;
uniform float uHighlight;
uniform float uTime;
uniform float uScale;
uniform float uSizeMul;
uniform float uPointerK;
uniform vec2 uPointer;
uniform vec3 uCA;
uniform vec3 uCF;
uniform vec3 uCX;
uniform vec3 uCO;
uniform vec3 uTLow;
uniform vec3 uTHigh;
uniform vec3 uTPeak;

attribute vec3 aPosA;
attribute vec3 aPosB;
attribute vec3 aPosC;
attribute vec3 aScatter;
attribute vec4 aWeight;
attribute float aLayer;
attribute float aSize;
attribute float aSeed;
attribute float aTerrainH;

varying vec3 vColor;
varying float vAlpha;

float ease(float x) {
  x = clamp(x, 0.0, 1.0);
  return x * x * (3.0 - 2.0 * x);
}

void main() {
  float ab = ease((uAB - aSeed * 0.3) / 0.7);
  float bc = ease((uBC - aSeed * 0.3) / 0.7);

  vec3 pos = mix(aPosA, aPosB, ab);
  pos = mix(pos, aPosC, bc);

  vec3 colShoe = aWeight.x * uCA + aWeight.y * uCF + aWeight.z * uCX + aWeight.w * uCO;
  float th = clamp(aTerrainH, 0.0, 1.0);
  vec3 colT = mix(uTLow, uTHigh, smoothstep(0.0, 0.86, th));
  colT = mix(colT, uTPeak, smoothstep(0.74, 1.0, th));
  vec3 col = mix(colShoe, colT, bc);

  // intro: converge from a wide scatter shell into the shoe
  float it = 1.0 - pow(1.0 - clamp((uIntro - aSeed * 0.5) / 0.5, 0.0, 1.0), 3.0);
  pos = mix(aScatter, pos, it);

  // idle drift
  float ph = aSeed * 43.0;
  pos += vec3(sin(uTime * 0.55 + ph), cos(uTime * 0.47 + ph * 1.3), sin(uTime * 0.39 + ph * 0.7)) * 0.011 * it;

  // pointer vortex: nearby particles part and swirl away from the pointer
  vec2 d = pos.xy - uPointer;
  float r2 = dot(d, d);
  float w = exp(-r2 * 1.25) * uPointerK * it;
  vec2 dir = d / (sqrt(r2) + 0.0001);
  pos.xy += dir * w * 0.24 + vec2(-dir.y, dir.x) * w * 0.19;
  pos.z += w * (aSeed - 0.5) * 0.5;

  // anatomy highlight (exploded view only)
  float isHl = 1.0 - step(0.5, abs(aLayer - uHighlight));
  float hasHl = step(-0.5, uHighlight) * (1.0 - bc);
  col *= mix(1.0, mix(0.42, 1.12, isHl), hasHl);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  float sizeK = mix(1.0, mix(0.82, 1.42, isHl), hasHl);
  float px = aSize * sizeK * uScale * uSizeMul / max(0.1, -mv.z);
  gl_PointSize = clamp(px, 1.1, 11.0);

  vColor = col;
  vAlpha = mix(1.0, mix(0.36, 1.0, isHl), hasHl);
}
`;

const FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = 1.0 - smoothstep(0.58, 1.0, d);
  if (a < 0.02) discard;
  vec3 col = vColor + vec3(pow(1.0 - min(d, 1.0), 3.0) * 0.08);
  gl_FragColor = vec4(col, a * vAlpha);
  #include <colorspace_fragment>
}
`;

const palCache = new Map();
function paletteFor(cw) {
  let p = palCache.get(cw.id);
  if (!p) {
    p = {
      base: new THREE.Color(cw.cloud.base),
      foam: new THREE.Color(cw.cloud.foam),
      accent: new THREE.Color(cw.cloud.accent),
      outsole: new THREE.Color(cw.cloud.outsole),
    };
    palCache.set(cw.id, p);
  }
  return p;
}
const TERRAIN = {
  low: new THREE.Color(TERRAIN_PALETTE.low),
  high: new THREE.Color(TERRAIN_PALETTE.high),
  peak: new THREE.Color(TERRAIN_PALETTE.peak),
};

const FOV = 32;
const TAN_H = Math.tan((FOV * Math.PI) / 360);

// Camera keyframes for the three stage states, adapted to the viewport aspect.
// k0 assembled shoe, k1 exploded layers (shifted right on desktop / up on portrait),
// k2 topographic terrain.
function stageKeys(aspect) {
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const short = vh < 540;
  if (aspect >= 0.85) {
    if (short) {
      // phone landscape: shallow viewport, exploded layers sit right of the narrow text column
      return {
        k0: { pos: [0, 0.5, 5.2], tgt: [0, 0.58, 0], yaw: -0.36 },
        k1: { pos: [0.15, 0.6, 9.4], tgt: [-1.5, 0.4, 0], yaw: -0.22 },
        k2: { pos: [0, 4.8, 9.0], tgt: [-0.9, -0.28, 0], yaw: 0 },
      };
    }
    const wide = Math.max(1, 1.12 / aspect);
    const z1 = 7.9 * wide;
    const z2 = 8.8 * wide;
    const shiftX = 0.52 * Math.min(1, aspect / 1.3);
    return {
      k0: { pos: [0, 0.52, 6.2 * wide], tgt: [0, 0.7, 0], yaw: -0.34 },
      k1: { pos: [0.15, 0.6, z1], tgt: [-0.7 * Math.min(1, aspect / 1.3), 0.36, 0], yaw: -0.22 },
      k2: { pos: [0, 4.6 * wide, z2], tgt: [-shiftX, -0.5, 0], yaw: 0 },
    };
  }
  const fitA = 1.0 / aspect;
  const fitE = 0.98 / aspect;
  const fitT = 1.2 / aspect;
  const z1 = 7.9 * fitE;
  const d2 = Math.hypot(4.6 * fitT, 8.8 * fitT);
  return {
    k0: { pos: [0, 0.5, 6.2 * fitA], tgt: [0, 0.34, 0], yaw: -0.5 },
    k1: { pos: [0.1, 0.6, z1], tgt: [0, 0.36 - 0.235 * 2 * TAN_H * z1, 0], yaw: -0.24 },
    k2: { pos: [0, 4.6 * fitT, 8.8 * fitT], tgt: [0, -0.05 - 0.2 * 2 * TAN_H * d2, 0], yaw: 0 },
  };
}

function previewKeys(aspect) {
  const fit = Math.max(1, 1.0 / Math.min(aspect, 1.2));
  return { pos: [0, 0.56, 6.5 * fit], tgt: [0, 0.5, 0] };
}

const easeIO = (x) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;

export default function PointCloud({ variant = 'stage', ctrlRef, apiRef }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
    } catch (e) {
      renderer = null;
    }
    if (!renderer) {
      host.dataset.webgl = 'fail';
      return undefined;
    }
    host.dataset.webgl = 'ok';
    renderer.setClearColor(new THREE.Color('#0E1114'), 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const data = getData();
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('aPosA', new THREE.BufferAttribute(data.posA, 3));
    geo.setAttribute('aPosB', new THREE.BufferAttribute(data.posB, 3));
    geo.setAttribute('aPosC', new THREE.BufferAttribute(data.posC, 3));
    geo.setAttribute('aScatter', new THREE.BufferAttribute(data.scatter, 3));
    geo.setAttribute('aWeight', new THREE.BufferAttribute(data.weights, 4));
    geo.setAttribute('aLayer', new THREE.BufferAttribute(data.layer, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(data.size, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(data.seed, 1));
    geo.setAttribute('aTerrainH', new THREE.BufferAttribute(data.terrainH, 1));
    // three needs a 'position' attribute to determine draw count; reuse posA by reference
    geo.setAttribute('position', new THREE.BufferAttribute(data.posA, 3));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.4, 0), 12);
    geo.setDrawRange(0, data.count);

    const uniforms = {
      uAB: { value: 0 },
      uBC: { value: 0 },
      uIntro: { value: 0 },
      uHighlight: { value: -1 },
      uTime: { value: 0 },
      uScale: { value: 1000 },
      uSizeMul: { value: 1 },
      uPointerK: { value: 0 },
      uPointer: { value: new THREE.Vector2(99, 99) },
      uCA: { value: new THREE.Color('#EEF3E4') },
      uCF: { value: new THREE.Color('#A8B29F') },
      uCX: { value: new THREE.Color('#B7F34D') },
      uCO: { value: new THREE.Color('#5A6657') },
      uTLow: { value: TERRAIN.low.clone() },
      uTHigh: { value: TERRAIN.high.clone() },
      uTPeak: { value: TERRAIN.peak.clone() },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.NormalBlending,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    const group = new THREE.Group();
    group.add(points);
    const scene = new THREE.Scene();
    scene.add(group);

    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 120);

    let W = 1;
    let H = 1;
    let aspect = 1;
    let keys = variant === 'stage' ? stageKeys(1) : previewKeys(1);

    const resize = () => {
      W = Math.max(1, host.clientWidth);
      H = Math.max(1, host.clientHeight);
      aspect = W / H;
      const pr = Math.min(2, window.devicePixelRatio || 1);
      renderer.setPixelRatio(pr);
      renderer.setSize(W, H, false);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      uniforms.uScale.value = (H * pr) / (2 * TAN_H);
      keys = variant === 'stage' ? stageKeys(aspect) : previewKeys(aspect);
      if (variant === 'preview') {
        const refZ = keys.pos[2];
        uniforms.uSizeMul.value = 1.12 * (refZ / 5.5);
      } else {
        uniforms.uSizeMul.value = keys.k0.pos[2] / 6.2;
      }
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) drawStatic();
    });
    ro.observe(host);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctrl = ctrlRef || { current: {} };

    // smoothed state
    const sm = {
      ab: 0,
      bc: 0,
      hl: -1,
      px: 0,
      py: 0,
      pk: 0,
      introStart: 0,
      started: 0,
    };
    let t0 = performance.now();
    let last = t0;
    let raf = 0;
    let running = false;
    let visible = true;

    const applyPalette = () => {
      const c = ctrl.current || {};
      const cw = COLORWAYS[c.colorway ?? 0] || COLORWAYS[0];
      const p = paletteFor(cw);
      uniforms.uCA.value.copy(p.base);
      uniforms.uCF.value.copy(p.foam);
      uniforms.uCX.value.copy(p.accent);
      uniforms.uCO.value.copy(p.outsole);
    };

    const setCamera = (posArr, tgtArr) => {
      camera.position.set(posArr[0], posArr[1], posArr[2]);
      camera.lookAt(tgtArr[0], tgtArr[1], tgtArr[2]);
      camera.updateMatrixWorld();
    };

    // One static frame for prefers-reduced-motion (and for resize / state changes).
    const drawStatic = () => {
      const c = ctrl.current || {};
      applyPalette();
      uniforms.uTime.value = 0;
      uniforms.uIntro.value = 1;
      let ab = 0;
      let bc = 0;
      if (variant === 'stage') {
        const mode = c.modeOverride ?? 0;
        ab = mode >= 1 ? 1 : 0;
        bc = mode >= 2 ? 1 : 0;
      }
      uniforms.uAB.value = ab;
      uniforms.uBC.value = bc;
      uniforms.uHighlight.value = variant === 'stage' && ab === 1 && bc === 0 ? c.highlight ?? -1 : -1;
      uniforms.uPointerK.value = 0;
      group.rotation.set(0, 0, 0);
      if (variant === 'stage') {
        const k0 = keys.k0, k1 = keys.k1, k2 = keys.k2;
        const lerp3 = (a, b, t2) => [lerp(a[0], b[0], t2), lerp(a[1], b[1], t2), lerp(a[2], b[2], t2)];
        let pos = lerp3(k0.pos, k1.pos, ab);
        let tgt = lerp3(k0.tgt, k1.tgt, ab);
        let yaw = lerp(k0.yaw, k1.yaw, ab);
        pos = lerp3(pos, k2.pos, bc);
        tgt = lerp3(tgt, k2.tgt, bc);
        yaw = lerp(yaw, k2.yaw, bc);
        group.rotation.y = yaw;
        group.rotation.x = bc > 0.5 ? 0 : 0.05;
        setCamera(pos, tgt);
      } else {
        setCamera(keys.pos, keys.tgt);
        group.rotation.set(0.06, -0.5, 0);
      }
      renderer.render(scene, camera);
    };

    const setUniformsPreview = () => {
      uniforms.uAB.value = 0;
      uniforms.uBC.value = 0;
      uniforms.uHighlight.value = -1;
      uniforms.uPointerK.value = 0;
    };

    const drawFrame = (now) => {
      const c = ctrl.current || {};
      const dt = Math.min(0.06, (now - last) / 1000);
      last = now;
      const time = (now - t0) / 1000;
      uniforms.uTime.value = time;
      applyPalette();

      if (variant === 'preview') {
        setUniformsPreview();
        const intro = ctrl.current.previewReset ?? now - 1400;
        const it = Math.min(1, (now - intro) / 1400);
        uniforms.uIntro.value = it;
        const refZ = keys.pos[2];
        group.rotation.y = -0.46 + Math.sin(time * 0.44) * 0.3;
        group.rotation.x = 0.06;
        // pointer parallax / vortex in world coordinates of the target plane
        const k = 1 - Math.exp(-dt * 7);
        sm.pk += ((c.pointerK ?? 0) - sm.pk) * k;
        sm.px += ((c.pointerX ?? 0) - sm.px) * k;
        sm.py += ((c.pointerY ?? 0) - sm.py) * k;
        uniforms.uPointerK.value = sm.pk * 0.85;
        const hw = TAN_H * aspect * refZ;
        const hh = TAN_H * refZ;
        uniforms.uPointer.value.set(sm.px * hw, 0.5 + sm.py * hh);
        group.position.set(0, 0, 0);
        setCamera(keys.pos, keys.tgt);
        renderer.render(scene, camera);
        return;
      }

      // ----- stage variant -----
      const p = Math.min(1, Math.max(0, c.phase ?? 0));
      const abT = easeIO((p - 0.2) / 0.24);
      const bcT = easeIO((p - 0.6) / 0.24);
      const km = 1 - Math.exp(-dt * 7.5);
      sm.ab += (abT - sm.ab) * km;
      sm.bc += (bcT - sm.bc) * km;
      if (Math.abs(sm.ab - abT) < 0.0005) sm.ab = abT;
      if (Math.abs(sm.bc - bcT) < 0.0005) sm.bc = bcT;

      const k2 = 1 - Math.exp(-dt * 10);
      sm.hl += ((c.highlight ?? -1) - sm.hl) * k2;
      sm.pk += ((c.pointerK ?? 0) - sm.pk) * k2;
      sm.px += ((c.pointerX ?? 0) - sm.px) * k2;
      sm.py += ((c.pointerY ?? 0) - sm.py) * k2;

      uniforms.uAB.value = sm.ab;
      uniforms.uBC.value = sm.bc;
      uniforms.uHighlight.value = Math.abs(sm.hl) < 0.25 ? -1 : sm.hl;
      uniforms.uIntro.value = Math.min(1, Math.max(0, (now - sm.introStart) / 1500));

      const e1 = sm.ab;
      const e2 = sm.bc;
      const k0 = keys.k0, k1 = keys.k1, kk2 = keys.k2;
      const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
      let pos = mix3(k0.pos, k1.pos, e1);
      let tgt = mix3(k0.tgt, k1.tgt, e1);
      let yaw = lerp(k0.yaw, k1.yaw, e1);
      pos = mix3(pos, kk2.pos, e2);
      tgt = mix3(tgt, kk2.tgt, e2);
      yaw = lerp(yaw, kk2.yaw, e2);
      setCamera(pos, tgt);

      const sway = Math.sin(time * 0.3) * (0.075 * (1 - e1 * 0.45) * (1 - e2));
      const rotY = yaw + sway + sm.px * 0.055 * (1 - e2 * 0.6);
      const rotX = lerp(lerp(0.04, 0.09, e1), 0.0, e2) + sm.py * 0.022;
      group.rotation.y = rotY;
      group.rotation.x = rotX;

      // pointer vortex in group-local coordinates on the target plane
      const dist = Math.hypot(pos[0] - tgt[0], pos[1] - tgt[1], pos[2] - tgt[2]);
      const hw = TAN_H * aspect * dist;
      const hh = TAN_H * dist;
      const wx = sm.px * hw;
      const wy = tgt[1] + sm.py * hh;
      const cs = Math.cos(rotY);
      const sn = Math.sin(rotY);
      uniforms.uPointer.value.set(wx * cs, wy);
      uniforms.uPointerK.value = sm.pk * (1 - e2 * 0.65);

      renderer.render(scene, camera);
    };

    const frame = (now) => {
      raf = 0;
      if (!running) return;
      drawFrame(now);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    // visibility: only render when the canvas is on screen
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) {
          if (variant === 'preview') ctrl.current.previewReset = performance.now();
          start();
        } else {
          stop();
        }
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(host);

    sm.introStart = performance.now();
    ctrl.current.previewReset = sm.introStart;

    if (reduced) {
      drawStatic();
    } else {
      start();
    }

    if (apiRef) {
      apiRef.current = {
        renderOnce: () => drawStatic(),
      };
    }

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant]);

  return <div ref={hostRef} className="cloud-host" data-variant={variant} aria-hidden="true" />;
}
