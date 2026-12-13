/* Meridian Hydrofoil — the hero curtain.
   Two Three.js r160 scenes share one wave field and one camera framing:
   left of the curtain the hull is in displacement (draft 1.35 m, foils stowed),
   right of the curtain it is foil-borne at 42 kt (draft 0.15 m, T-foils loaded).
   The wipe is a vertical clip-path on the hull canvas; the sea never breaks,
   so the two states line up across the seam. */

import * as THREE from '../vendor/three.module.min.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
console.log('HERO BUILD v5', Date.now());
const lerp = (a, b, t) => a + (b - a) * t;

/* ------------------------------------------------------------------ sky */
function makeSky(sunDir) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      uTop: { value: new THREE.Color('#04101E') },
      uMid: { value: new THREE.Color('#0C3346') },
      uHorizon: { value: new THREE.Color('#2E8C8E') },
      uSun: { value: new THREE.Color('#FFA183') },
      uSunDir: { value: sunDir.clone().normalize() },
    },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform vec3 uTop, uMid, uHorizon, uSun; uniform vec3 uSunDir; varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.01, 0.26, h));
        col = mix(col, uTop, smoothstep(0.16, 0.70, h));
        float s = max(dot(d, normalize(uSunDir)), 0.0);
        col += uSun * pow(s, 820.0) * 2.6;
        col += uSun * pow(s, 60.0) * 0.14;
        col += uSun * pow(s, 8.0) * 0.045;
        col += vec3(0.14, 0.44, 0.44) * pow(1.0 - abs(h), 34.0) * 0.55;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(520, 40, 26), mat);
  mesh.frustumCulled = false;
  return mesh;
}

/* ------------------------------------------------------------------ sea */
const WAVE_GLSL = `
  uniform float uTime;
  float waveH(vec2 p, out vec2 g){
    float h = 0.0; g = vec2(0.0);
    vec2 d1 = normalize(vec2(0.88, 0.47));
    float k1 = 0.30, a1 = 0.34;
    float p1 = dot(d1, p) * k1 + uTime * 0.62;
    h += a1 * sin(p1); g += d1 * k1 * a1 * cos(p1);
    vec2 d2 = normalize(vec2(-0.55, 0.83));
    float k2 = 0.74, a2 = 0.14;
    float p2 = dot(d2, p) * k2 + uTime * 0.98;
    h += a2 * sin(p2); g += d2 * k2 * a2 * cos(p2);
    vec2 d3 = normalize(vec2(0.97, -0.24));
    float k3 = 1.9, a3 = 0.05;
    float p3 = dot(d3, p) * k3 + uTime * 1.55;
    h += a3 * sin(p3); g += d3 * k3 * a3 * cos(p3);
    vec2 d4 = normalize(vec2(-0.68, -0.73));
    float k4 = 4.4, a4 = 0.016;
    float p4 = dot(d4, p) * k4 + uTime * 2.3;
    h += a4 * sin(p4); g += d4 * k4 * a4 * cos(p4);
    return h;
  }
`;

function makeSea(sunDir) {
  const geo = new THREE.PlaneGeometry(280, 280, 130, 130);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    fog: false,
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: sunDir.clone().normalize() },
      uDeep: { value: new THREE.Color('#04121D') },
      uMid: { value: new THREE.Color('#0A3145') },
      uCrest: { value: new THREE.Color('#1E8C92') },
      uSky: { value: new THREE.Color('#3E8F9C') },
      uSun: { value: new THREE.Color('#FFC7AE') },
      uFoam: { value: new THREE.Color('#DCF6F4') },
      uHaze: { value: new THREE.Color('#1A5461') },
    },
    vertexShader: `
      varying vec3 vWorld; varying vec3 vNorm; varying float vH;
      ${WAVE_GLSL}
      void main(){
        vec3 pos = position;
        vec2 g; float h = waveH(pos.xz, g);
        pos.y += h;
        vH = h;
        vNorm = normalize(vec3(-g.x, 1.0, -g.y));
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: `
      uniform vec3 uDeep, uMid, uCrest, uSky, uSun, uFoam, uSunDir, uHaze;
      uniform float uTime;
      varying vec3 vWorld; varying vec3 vNorm; varying float vH;
      void main(){
        vec3 N = normalize(vNorm);
        vec3 V = normalize(cameraPosition - vWorld);
        float hf = clamp(vH * 1.6 + 0.5, 0.0, 1.0);
        vec3 col = mix(uDeep, uMid, smoothstep(0.05, 0.66, hf));
        col = mix(col, uCrest, smoothstep(0.66, 1.0, hf) * 0.85);
        float fres = pow(1.0 - max(dot(N, V), 0.0), 5.0);
        col = mix(col, uSky, clamp(fres * 0.8, 0.0, 0.62));
        vec3 H = normalize(normalize(uSunDir) + V);
        col += uSun * pow(max(dot(N, H), 0.0), 620.0) * 1.5;
        col += uSun * pow(max(dot(N, H), 0.0), 42.0) * 0.055;
        float foam = smoothstep(0.93, 1.0, hf) * 0.14;
        col = mix(col, uFoam, foam);
        float d = length(cameraPosition - vWorld);
        col = mix(col, uHaze, smoothstep(42.0, 175.0, d) * 0.96);
        gl_FragColor = vec4(col, 0.94);
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  return mesh;
}

/* ---------------------------------------------------------------- hull */
function halfBeam(s, beam) {
  const b = beam / 2;
  if (s < 0.56) return b * (0.94 + 0.06 * Math.sin((s / 0.56) * Math.PI * 0.5));
  const u = Math.min(1, Math.max(0, (s - 0.56) / 0.44));
  return b * Math.pow(Math.cos(u * Math.PI * 0.5), 0.62) + 0.005;
}

function hullGeometry() {
  const L = 8.4, BEAM = 2.3, DEPTH = 1.22;
  const N = 36, M = 28;
  const pos = [];
  const idx = [];
  const DECK = 0.52;
  const stationX = (s) => -L / 2 + L * s;
  const keelY = (s) => -DEPTH * (0.92 - 0.66 * Math.pow(s, 2.6));
  const sheer = (s) => DECK + 0.42 * Math.pow(s, 2.4);

  for (let i = 0; i <= N; i++) {
    const s = i / N;
    const x = stationX(s);
    const w = halfBeam(s, BEAM);
    const ky = keelY(s);
    const dy = sheer(s);
    const rake = 0.62 * Math.pow(s, 3.4);
    for (let j = 0; j <= M; j++) {
      const th = -Math.PI / 2 + (Math.PI * j) / M;
      const sn = Math.sin(th);
      const cs = Math.cos(th);
      const py = ky + (dy - ky) * Math.pow(Math.abs(cs), 0.56);
      const pz = w * Math.sign(sn) * Math.pow(Math.abs(sn), 0.92);
      const frac = (py - ky) / Math.max(0.001, dy - ky);
      pos.push(x + rake * frac, py, pz);
    }
  }
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < M; j++) {
      const a = i * (M + 1) + j;
      const b = a + 1;
      const c = a + (M + 1);
      const d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const transomCenter = pos.length / 3;
  pos.push(stationX(0), (keelY(0) + sheer(0)) / 2, 0);
  for (let j = 0; j < M; j++) idx.push(transomCenter, j, j + 1);

  const deckStart = pos.length / 3;
  const K = 12;
  for (let i = 0; i <= N; i++) {
    const s = i / N;
    const x = stationX(s);
    const w = halfBeam(s, BEAM);
    const dy = sheer(s) + 0.03;
    for (let k = 0; k <= K; k++) {
      const u = -1 + (2 * k) / K;
      pos.push(x + 0.62 * Math.pow(s, 3.4), dy + 0.05 * (1 - u * u), w * u);
    }
  }
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < K; k++) {
      const a = deckStart + i * (K + 1) + k;
      const b = a + 1;
      const c = a + (K + 1);
      const d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  }
  const hullPos = pos.slice(0, deckStart * 3);
  const hull = new THREE.BufferGeometry();
  hull.setAttribute('position', new THREE.Float32BufferAttribute(hullPos, 3));
  hull.setIndex(idx.filter((i) => i < deckStart));
  hull.computeVertexNormals();

  const deckPos = pos.slice(deckStart * 3);
  const deckIdx = [];
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < K; k++) {
      const a = i * (K + 1) + k;
      const b = a + 1;
      const c = a + (K + 1);
      const d = c + 1;
      deckIdx.push(a, b, c, b, d, c);
    }
  }
  const deck = new THREE.BufferGeometry();
  deck.setAttribute('position', new THREE.Float32BufferAttribute(deckPos, 3));
  deck.setIndex(deckIdx);
  deck.computeVertexNormals();
  return { hull, deck };
}

function airfoilGeometry(chord, thick, span, taper = 0.82) {
  const s = new THREE.Shape();
  const c = chord / 2;
  s.moveTo(-c, 0);
  s.bezierCurveTo(-c * 0.55, thick * 0.5, c * 0.25, thick * 0.42, c, 0);
  s.bezierCurveTo(c * 0.2, -thick * 0.36, -c * 0.5, -thick * 0.5, -c, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: span, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2, curveSegments: 10 });
  g.translate(0, 0, -span / 2);
  if (taper !== 1) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const z = p.getZ(i);
      const t = Math.min(1, Math.abs(z) / (span / 2));
      const k = 1 - (1 - taper) * Math.pow(t, 1.7);
      p.setX(i, p.getX(i) * k);
      p.setY(i, p.getY(i) * k);
    }
  }
  return g;
}

function roundedShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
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

function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}

function makeBoat(kind) {
  const group = new THREE.Group();
  const hullMat = new THREE.MeshPhysicalMaterial({ color: '#50748A', metalness: 0.2, roughness: 0.46, clearcoat: 0.35, clearcoatRoughness: 0.42, side: THREE.DoubleSide });
  hullMat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vHullPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvHullPos = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vHullPos;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        if (vHullPos.y > 0.30 && vHullPos.y < 0.355) diffuseColor.rgb = vec3(0.055, 0.60, 0.55);
      `);
  };

  const darkMat = new THREE.MeshStandardMaterial({ color: '#122A38', metalness: 0.5, roughness: 0.42 });
  const foilMat = new THREE.MeshStandardMaterial({ color: '#8FB6C6', metalness: 0.4, roughness: 0.28, emissive: kind === 'foil' ? '#0E6B63' : '#000000', emissiveIntensity: kind === 'foil' ? 0.35 : 0 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#153A50', metalness: 0.55, roughness: 0.07, emissive: '#0F4E4A', emissiveIntensity: 0.3 });
  const tealMat = new THREE.MeshStandardMaterial({ color: '#14B8A6', metalness: 0.35, roughness: 0.3, emissive: '#0B4F49', emissiveIntensity: 0.8 });
  const coralMat = new THREE.MeshStandardMaterial({ color: '#F43F5E', metalness: 0.3, roughness: 0.36, emissive: '#5C1023', emissiveIntensity: 0.4 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#DCE7EF', metalness: 0.18, roughness: 0.42 });
  const deckMat = new THREE.MeshStandardMaterial({ color: '#27404F', metalness: 0.2, roughness: 0.62 });

  const parts = hullGeometry();
  group.add(new THREE.Mesh(parts.hull, hullMat));
  group.add(new THREE.Mesh(parts.deck, deckMat));

  // low cabin with a raked front and a wraparound glass band
  const cabin = new THREE.Group();
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(roundedShape(4.95, 0.86, 0.22), { depth: 1.66, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2, curveSegments: 8 }), hullMat);
  body.position.z = -0.83;
  const band = new THREE.Mesh(new THREE.ExtrudeGeometry(roundedShape(4.74, 0.36, 0.12), { depth: 1.72, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1 }), glassMat);
  band.position.set(0.04, 0.1, -0.86);
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(roundedShape(5.1, 1.72, 0.3), { depth: 0.085, bevelEnabled: false, curveSegments: 10 }), whiteMat);
  roof.rotation.x = Math.PI / 2;
  roof.position.set(0, 0.5, 0);
  cabin.add(body, band, roof);
  // window mullions
  for (let i = -1; i <= 1; i++) cabin.add(box(0.05, 0.3, 1.74, darkMat, i * 1.05, 0.1, 0));
  // roof stripe + pod
  cabin.add(box(3.6, 0.02, 0.1, tealMat, 0, 0.56, 0.62));
  cabin.add(box(3.6, 0.02, 0.1, tealMat, 0, 0.56, -0.62));
  cabin.add(box(4.2, 0.02, 0.12, coralMat, 0, 0.545, 0));
  cabin.add(box(0.5, 0.06, 0.4, darkMat, -1.1, 0.58, 0));
  cabin.position.set(-0.34, 1.04, 0);
  group.add(cabin);

  // raked windscreen joining the roof to the foredeck
  const wind = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.72, 1.6), glassMat);
  wind.position.set(2.18, 1.3, 0);
  wind.rotation.z = 0.46;
  group.add(wind);
  const bowDeck = box(0.8, 0.05, 1.42, deckMat, 2.62, 0.63, 0);
  bowDeck.rotation.z = -0.08;
  group.add(bowDeck);

  // aft cockpit: two benches and a rail
  group.add(box(1.15, 0.28, 0.5, whiteMat, -2.55, 0.78, 0.55));
  group.add(box(1.15, 0.28, 0.5, whiteMat, -2.55, 0.78, -0.55));

  // transom panel, so the stern reads as a dark face and not a lit sail
  const transom = box(0.06, 1.05, 2.1, darkMat, -4.16, 0.12, 0);
  group.add(transom);

  // mast + light + bow hardware
  const mast = box(0.026, 0.44, 0.026, darkMat, -1.95, 1.7, 0);
  const mastLight = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), tealMat);
  mastLight.position.set(-1.95, 1.94, 0);
  group.add(mast, mastLight);
  group.add(box(0.3, 0.04, 0.4, darkMat, 2.75, 0.62, 0));
  const coralTag = box(0.06, 0.1, 0.42, coralMat, 3.62, 0.72, 0);
  group.add(coralTag);

  if (kind === 'foil') {
    const strutF = new THREE.Mesh(airfoilGeometry(0.7, 0.19, 1.75, 0.7), foilMat);
    strutF.rotation.x = Math.PI / 2;
    strutF.position.set(1.45, -1.7, 0);
    group.add(strutF);

    const wingF = new THREE.Mesh(airfoilGeometry(0.58, 0.115, 5.9, 0.58), foilMat);
    wingF.position.set(1.45, -2.72, 0);
    group.add(wingF);

    const tipL = new THREE.Mesh(airfoilGeometry(0.48, 0.095, 0.9, 0.55), foilMat);
    tipL.position.set(1.45, -2.68, -3.0);
    tipL.rotation.x = 0.2;
    const tipR = tipL.clone();
    tipR.position.z = 3.0;
    tipR.rotation.x = -0.2;
    group.add(tipL, tipR);
    group.add(box(0.28, 0.34, 0.03, foilMat, 1.45, -2.62, -3.4));
    group.add(box(0.28, 0.34, 0.03, foilMat, 1.45, -2.62, 3.4));

    const strutR = new THREE.Mesh(airfoilGeometry(0.52, 0.14, 1.15, 0.72), foilMat);
    strutR.rotation.x = Math.PI / 2;
    strutR.position.set(-1.9, -1.1, 0);
    const wingR = new THREE.Mesh(airfoilGeometry(0.48, 0.095, 2.4, 0.66), foilMat);
    wingR.position.set(-1.9, -1.68, 0);
    group.add(strutR, wingR);

    const podGeo = new THREE.CapsuleGeometry(0.25, 1.55, 6, 18);
    const podL = new THREE.Mesh(podGeo, foilMat);
    podL.rotation.z = Math.PI / 2;
    podL.position.set(-0.15, -0.58, 0.62);
    const podR = podL.clone();
    podR.position.z = -0.62;
    group.add(podL, podR);
    [0.62, -0.62].forEach((z) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.014, 6, 20), tealMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(0.35, -0.58, z);
      group.add(ring);
    });
  } else {
    const stowed = new THREE.Mesh(airfoilGeometry(0.44, 0.095, 3.0, 0.7), foilMat);
    stowed.position.set(-1.1, -0.82, 0);
    group.add(stowed);
  }

  group.rotation.y = -0.06;
  return group;
}

/* --------------------------------------------------------------- spray */
function sprayTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(238,252,250,1)');
  grd.addColorStop(0.3, 'rgba(214,246,244,0.5)');
  grd.addColorStop(1, 'rgba(200,240,240,0)');
  g.fillStyle = grd;
  g.beginPath();
  g.arc(32, 32, 32, 0, Math.PI * 2);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeSpray(tex, count) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) pos[i * 3 + 1] = -999;
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    map: tex, transparent: true, depthWrite: false, size: 0.11, sizeAttenuation: true,
    opacity: 0.55, color: '#E6FDFB', blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  const parts = Array.from({ length: count }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0 }));
  return {
    points, parts, count,
    emit(o) {
      const pt = parts.find((q) => q.life <= 0);
      if (!pt) return;
      pt.p.set(o.ox + (Math.random() - 0.5) * o.jitter, o.oy + Math.random() * 0.1, o.oz + (Math.random() - 0.5) * o.jitterZ);
      pt.v.set(
        o.vx + (Math.random() - 0.5) * o.vJitter,
        o.vy + Math.random() * o.vyJitter,
        o.vz + (Math.random() - 0.5) * o.vJitter
      );
      pt.life = o.life * (0.6 + Math.random() * 0.8);
    },
    update(dt, gravity) {
      const arr = geo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        const q = parts[i];
        if (q.life > 0) {
          q.life -= dt;
          q.v.y -= gravity * dt;
          q.v.multiplyScalar(0.985);
          q.p.addScaledVector(q.v, dt);
          arr[i * 3] = q.p.x; arr[i * 3 + 1] = q.p.y; arr[i * 3 + 2] = q.p.z;
        } else {
          arr[i * 3 + 1] = -999;
        }
      }
      geo.attributes.position.needsUpdate = true;
    },
  };
}

function wakeTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const g = c.getContext('2d');
  g.translate(256, 8);
  for (let s = 0; s < 2; s++) {
    const dir = s === 0 ? 1 : -1;
    const grd = g.createLinearGradient(0, 0, 0, 480);
    grd.addColorStop(0, 'rgba(223,247,245,0.46)');
    grd.addColorStop(0.4, 'rgba(200,240,240,0.16)');
    grd.addColorStop(1, 'rgba(200,240,240,0)');
    g.strokeStyle = grd;
    g.lineWidth = 12;
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(dir * 150, 240, dir * 236, 480);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ---------------------------------------------------------------- world */
function makeWorld(kind, tex) {
  const sunDir = new THREE.Vector3(7.5, 1.15, -16).normalize();
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0B2A3A, 0.011);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 900);
  const look = new THREE.Vector3(-2.2, kind === 'foil' ? 2.05 : 1.0, 0);

  scene.add(makeSky(sunDir));
  scene.add(makeSea(sunDir));

  const hemi = new THREE.HemisphereLight(0x4A94A4, 0x081A26, 1.6);
  const key = new THREE.DirectionalLight(0xBFF3EE, 1.5);
  key.position.set(4, 8, 10);
  const rim = new THREE.DirectionalLight(0xFF9F7E, 1.55);
  rim.position.copy(sunDir).multiplyScalar(30);
  const fill = new THREE.DirectionalLight(0x2DD4BF, 1.1);
  fill.position.set(-8, 1.5, 4);
  scene.add(hemi, key, rim, fill);

  const baseY = kind === 'foil' ? 2.62 : 0.56;
  const boat = makeBoat(kind);
  boat.position.y = baseY;
  scene.add(boat);

  const spray = makeSpray(tex, kind === 'foil' ? 160 : 120);
  spray.points.renderOrder = 4;
  scene.add(spray.points);

  let bob = 0;
  return {
    kind, scene, camera, look, boat, spray,
    update(dt, elapsed) {
      scene.children.forEach((c) => { if (c.material && c.material.uniforms && c.material.uniforms.uTime) c.material.uniforms.uTime.value = elapsed; });
      spray.update(dt, kind === 'foil' ? 3.8 : 5.6);
      bob = Math.sin(elapsed * 0.85) * (kind === 'foil' ? 0.04 : 0.055)
        + Math.sin(elapsed * 1.9 + 1.2) * (kind === 'foil' ? 0.016 : 0.024);
      boat.position.y = baseY + bob;
      boat.rotation.x = Math.sin(elapsed * 0.7) * (kind === 'foil' ? 0.004 : 0.009);
      boat.rotation.z = Math.sin(elapsed * 1.1 + 0.4) * (kind === 'foil' ? 0.008 : 0.013);

      for (let i = 0; i < (kind === 'hull' ? 3 : 2); i++) {
        if (kind === 'foil') {
          const rear = Math.random() < 0.6;
          spray.emit({
            ox: rear ? -2.4 : 1.6, oy: 0.06, oz: (Math.random() - 0.5) * 0.8,
            vx: rear ? -3.2 - Math.random() * 2 : 0.5,
            vy: rear ? 1.2 : 1.6,
            vz: (Math.random() - 0.5) * 0.6,
            jitter: 0.5, jitterZ: 0.6, vJitter: 0.8, vyJitter: 1.8, life: 1.4,
          });
        } else {
          spray.emit({
            ox: 3.2, oy: 0.12, oz: (Math.random() - 0.5) * 1.2,
            vx: 0.8, vy: 1.0, vz: (Math.random() - 0.5) * 1.2,
            jitter: 0.5, jitterZ: 1.2, vJitter: 1.2, vyJitter: 1.8, life: 1.2,
          });
        }
      }
    },
  };
}

/* --------------------------------------------------------------- render */
function frameCamera(world, w, h) {
  const aspect = Math.max(0.3, w / h);
  const cam = world.camera;
  const fov = aspect < 0.8 ? 46 : 36;
  cam.aspect = aspect;
  cam.fov = fov;
  const fit = aspect < 0.8 ? 13.4 : 23.5;
  const tan = Math.tan((fov * Math.PI) / 360);
  const d = clamp(fit / (2 * tan * aspect), 10, 60);
  world.look.x = aspect < 0.8 ? -1.0 : -2.2;
  if (aspect < 0.8) world.look.y += 0.55;
  const dir = new THREE.Vector3(0.28, 0.052, 0.958).normalize();
  cam.position.copy(world.look).addScaledVector(dir, d);
  cam.position.y = clamp(cam.position.y, 1.15, 2.1);
  cam.lookAt(world.look);
  cam.updateProjectionMatrix();
}

export function initCurtainHero(stage) {
  const canvas = stage.querySelector('[data-hero-canvas]');
  if (!canvas) return;

  const tex = sprayTexture();
  const worlds = { hull: makeWorld('hull', tex), foil: makeWorld('foil', tex) };
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (err) {
    stage.classList.add('is-flat');
    return;
  }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.setClearColor(0x04101c, 1);
  renderer.autoClear = false;
  renderer.setScissorTest(true);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let W = 1, H = 1, dpr = 1;

  function size() {
    const rect = stage.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    dpr = clamp(window.devicePixelRatio || 1, 1, W < 760 ? 1.25 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    Object.values(worlds).forEach((w) => frameCamera(w, W, H));
    if (reduce.matches) renderOnce();
  }

  let elapsed = 0;
  let last = performance.now();
  let running = false;
  let p = 54;

  /* two scenes on one canvas: the left of the seam is displacement, the right
     is flight. Scissoring keeps a single camera framing and one continuous sea. */
  function paint() {
    const split = Math.round(clamp(p / 100, 0, 1) * W);
    renderer.setViewport(0, 0, W, H);
    renderer.setScissor(0, 0, Math.max(1, split), H);
    renderer.clear(true, true, true);
    renderer.render(worlds.hull.scene, worlds.hull.camera);
    renderer.setScissor(split, 0, Math.max(1, W - split), H);
    renderer.clear(true, true, true);
    renderer.render(worlds.foil.scene, worlds.foil.camera);
  }

  function draw(dt) {
    elapsed += dt;
    worlds.hull.update(dt, elapsed);
    worlds.foil.update(dt, elapsed);
    const sway = reduce.matches ? 0 : Math.sin(elapsed * 0.2) * 0.26;
    ['hull', 'foil'].forEach((k) => {
      const w = worlds[k];
      w.camera.position.x += sway;
      w.camera.lookAt(w.look);
      w.camera.position.x -= sway;
    });
    paint();
  }

  function renderOnce() {
    worlds.hull.update(0.016, elapsed);
    worlds.foil.update(0.016, elapsed);
    Object.values(worlds).forEach((w) => w.camera.lookAt(w.look));
    paint();
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.06, (now - last) / 1000);
    last = now;
    draw(dt);
    requestAnimationFrame(loop);
  }

  function start() {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(loop);
  }

  /* ---- the curtain ---- */
  const handle = stage.querySelector('.wipe-handle');
  const hint = stage.querySelector('.wipe-hint');

  function setP(next, user = false) {
    p = clamp(next, 3, 97);
    stage.style.setProperty('--p', p.toFixed(2) + '%');
    if (handle) {
      handle.setAttribute('aria-valuenow', String(Math.round(p)));
      handle.setAttribute('aria-valuetext', `${Math.round(100 - p)}% hull-down displacement, ${Math.round(p)}% foil-borne flight`);
    }
    if (user) {
      stage.classList.add('is-touched');
      if (hint) hint.style.opacity = '0';
    }
    if (reduce.matches) renderOnce();
    stage.dispatchEvent(new CustomEvent('curtain', { detail: { p } }));
  }

  let dragging = false;
  const fromEvent = (e) => {
    const rect = stage.getBoundingClientRect();
    return ((e.clientX - rect.left) / rect.width) * 100;
  };
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('a,button:not(.wipe-handle)')) return;
    dragging = true;
    stage.classList.add('is-dragging');
    stage.setPointerCapture?.(e.pointerId);
    setP(fromEvent(e), true);
  });
  stage.addEventListener('pointermove', (e) => { if (dragging) setP(fromEvent(e), true); });
  const stop = () => { dragging = false; stage.classList.remove('is-dragging'); };
  stage.addEventListener('pointerup', stop);
  stage.addEventListener('pointercancel', stop);

  handle?.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 8 : 2;
    let next = p;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = p - step;
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = p + step;
    else if (e.key === 'Home') next = 3;
    else if (e.key === 'End') next = 97;
    else return;
    e.preventDefault();
    setP(next, true);
  });

  size();
  setP(p);
  stage.__worlds = worlds;

  if (!reduce.matches) {
    // intro sweep: run the curtain across the boat once, unless the visitor grabs it
    let touched = false;
    const mark = () => { touched = true; };
    stage.addEventListener('pointerdown', mark, { once: true });
    handle?.addEventListener('keydown', mark, { once: true });
    let startT = null;
    const intro = (now) => {
      if (touched) return;
      if (startT === null) startT = now;
      const k = clamp((now - startT) / 1500, 0, 1);
      setP(lerp(96, 54, 1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(intro);
    };
    setTimeout(() => requestAnimationFrame(intro), 480);
    start();
  } else {
    renderOnce();
  }

  window.addEventListener('resize', size, { passive: true });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !reduce.matches) start();
      else if (!entries[0].isIntersecting && running) running = false;
    }, { threshold: 0.02 });
    io.observe(stage);
  }
}
