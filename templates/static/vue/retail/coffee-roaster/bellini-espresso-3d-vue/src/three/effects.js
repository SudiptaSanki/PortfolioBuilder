// Bellini Brass — atmospheric shader systems:
//   • GPU steam plume (THREE.Points, per-particle drift, growth and fade from the wand tip)
//   • drifting volumetric haze sheets (GLSL fbm, additive, three soft layers)
//   • quiet overhead light shafts above the machine (fresnel-softened GLSL cones)
import * as THREE from 'three'

const NOISE_GLSL = /* glsl */`
  float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = p * 2.03 + vec2(17.3, 9.1); a *= 0.5; }
    return v;
  }
`

/* ---------------- GPU steam plume ---------------- */
export function createSteam(count = 200) {
  const pos = new Float32Array(count * 3)
  const seed = new Float32Array(count)
  const phase = new Float32Array(count)
  const speed = new Float32Array(count)
  const size = new Float32Array(count)
  let s = 4517
  const rnd = () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
  for (let i = 0; i < count; i += 1) {
    pos[i * 3] = 0
    pos[i * 3 + 1] = 0
    pos[i * 3 + 2] = 0
    seed[i] = rnd()
    phase[i] = rnd()
    speed[i] = 0.62 + rnd() * 0.7
    size[i] = 1.15 + Math.pow(rnd(), 1.6) * 3.1
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1))
  geo.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1))
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOrigin: { value: new THREE.Vector3(1.95, 0.78, 1.78) },
      uColor: { value: new THREE.Color(0.93, 0.95, 0.97) },
      uOpacity: { value: 0.5 },
      uPixelRatio: { value: 1 },
      uRise: { value: 2.9 },
      uStrength: { value: 1 },
    },
    vertexShader: /* glsl */`
      uniform float uTime; uniform float uPixelRatio; uniform vec3 uOrigin; uniform float uRise;
      attribute float aSeed; attribute float aPhase; attribute float aSpeed; attribute float aSize;
      varying float vAlpha;
      void main() {
        float life = fract(uTime * 0.075 * aSpeed + aPhase);
        vec3 p = uOrigin;
        p.y += life * uRise * (0.85 + aSeed * 0.3);
        p.x += sin(uTime * 0.65 + aSeed * 23.0 + life * 4.2) * (0.03 + 0.2 * life) + (aSeed - 0.5) * 0.3 * life;
        p.z += cos(uTime * 0.5 + aSeed * 17.0 + life * 3.4) * (0.025 + 0.16 * life) + (fract(aSeed * 7.31) - 0.5) * 0.3 * life;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float fadeIn = smoothstep(0.0, 0.06, life);
        float fadeOut = 1.0 - smoothstep(0.24, 0.95, life);
        vAlpha = fadeIn * fadeOut;
        float sz = aSize * (0.42 + 2.1 * life);
        gl_PointSize = sz * uPixelRatio * (76.0 / max(1.0, -mv.z));
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor; uniform float uOpacity; uniform float uStrength;
      varying float vAlpha;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float a = smoothstep(0.5, 0.02, d);
        a = a * a * 0.82 + a * 0.1;
        float al = a * vAlpha * uOpacity * uStrength;
        if (al < 0.002) discard;
        gl_FragColor = vec4(uColor, al);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    toneMapped: false,
    fog: false,
  })
  const points = new THREE.Points(geo, mat)
  points.frustumCulled = false
  points.renderOrder = 12
  return { points, mat }
}

/* ---------------- drifting haze sheets ---------------- */
export function createHaze() {
  const group = new THREE.Group()
  const mats = []
  const mk = (w, h, pos, rot, opts) => {
    const geo = new THREE.PlaneGeometry(w, h)
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0.82, 0.88, 0.95) },
        uOpacity: { value: opts.opacity },
        uSeed: { value: opts.seed || 0 },
        uDir: { value: opts.dir || new THREE.Vector2(0.03, -0.045) },
        uScale: { value: opts.scale || 2.2 },
        uEdge: { value: opts.edge || new THREE.Vector2(0.34, 0.38) },
        uFade: { value: opts.fade || 0.0 }, // 0 = radial oval fade, 1 = bottom-up fade
      },
      vertexShader: /* glsl */`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */`
        uniform float uTime, uOpacity, uSeed, uScale, uFade;
        uniform vec2 uDir, uEdge;
        uniform vec3 uColor;
        varying vec2 vUv;
        ${NOISE_GLSL}
        void main() {
          vec2 p = vUv * uScale + vec2(uSeed * 3.1 + uTime * uDir.x, uTime * uDir.y + uSeed);
          float n = fbm(p + 0.6 * vec2(fbm(p * 1.4), fbm(p * 1.4 + 5.2)));
          n = smoothstep(0.34, 0.86, n);
          vec2 q = (vUv - 0.5) * 2.0;
          float radial = 1.0 - smoothstep(uEdge.x, uEdge.y, length(q * vec2(0.9, 1.0)));
          float climb = smoothstep(0.0, 0.22, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
          float fade = mix(radial, climb, uFade);
          float a = n * fade * uOpacity;
          gl_FragColor = vec4(uColor, a);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false,
      fog: false,
    })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(pos[0], pos[1], pos[2])
    mesh.rotation.set(rot[0], rot[1], rot[2])
    mesh.renderOrder = 7
    mesh.frustumCulled = false
    group.add(mesh)
    mats.push(mat)
    return mesh
  }
  // low mist lying over the counter around the machine
  mk(20, 13, [0.4, 0.32, 0.6], [-Math.PI / 2, 0, 0], { opacity: 0.085, seed: 1.3, scale: 1.9, edge: [0.42, 0.98], dir: [0.012, 0.02] })
  // rising curtain beside the steam wand (front-right)
  mk(4.4, 4.4, [3.2, 1.9, 2.2], [0, 0.82, 0], { opacity: 0.07, seed: 4.1, scale: 1.5, fade: 1.0, dir: [0.02, -0.11] })
  // soft veil behind the machine
  mk(17, 7.5, [-0.4, 3.1, -5.6], [0, 0, 0], { opacity: 0.06, seed: 7.7, scale: 2.4, edge: [0.3, 0.92], dir: [-0.01, -0.03] })
  group.renderOrder = 7
  return { group, mats }
}

/* ---------------- overhead light shafts ---------------- */
export function createShafts() {
  const group = new THREE.Group()
  const mk = (topR, bottomR, H, pos, rot) => {
    const geo = new THREE.CylinderGeometry(topR, bottomR, H, 40, 1, true)
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0.82, 0.88, 0.98) },
        uOpacity: { value: 0.04 },
        uSeed: { value: Math.random() * 10 },
      },
      vertexShader: /* glsl */`
        varying vec3 vN; varying vec3 vV; varying vec2 vUv;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */`
        uniform float uTime; uniform float uOpacity; uniform vec3 uColor; uniform float uSeed;
        varying vec3 vN; varying vec3 vV; varying vec2 vUv;
        ${NOISE_GLSL}
        void main() {
          float fres = pow(clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), 2.1);
          float vFade = smoothstep(0.02, 0.3, vUv.y) * (1.0 - smoothstep(0.78, 1.0, vUv.y));
          float mist = 0.68 + 0.32 * vnoise(vec2(vUv.x * 6.0 + uSeed + uTime * 0.03, vUv.y * 2.4 - uTime * 0.045));
          float a = uOpacity * fres * vFade * mist;
          gl_FragColor = vec4(uColor * a, a);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false,
      fog: false,
    })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(pos[0], pos[1], pos[2])
    mesh.rotation.set(rot[0], rot[1], rot[2])
    mesh.renderOrder = 8
    mesh.frustumCulled = false
    group.add(mesh)
    return mat
  }
  const mats = [
    mk(0.7, 3.4, 8.4, [-0.4, 5.1, 0.4], [0.03, 0, 0.06]),
    mk(0.5, 2.6, 8.4, [1.6, 5.1, -1.0], [0.04, 0, -0.08]),
  ]
  group.renderOrder = 8
  return { group, mats }
}
