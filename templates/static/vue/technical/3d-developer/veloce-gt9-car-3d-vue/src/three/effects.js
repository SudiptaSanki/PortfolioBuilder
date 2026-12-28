// Veloce GT-9 — atmospheric shader systems:
//   • volumetric overhead light-shaft cones (GLSL, additive, Fresnel edge-softening, mist noise)
//   • toggleable LED headlight beam cones
//   • 380-mote GPU dust particle field (THREE.Points + custom vertex drift)
//   • wind-tunnel airflow streamlines (THREE.LineSegments, shader-animated around the body)
import * as THREE from 'three'

const NOISE_GLSL = /* glsl */`
  float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
`

/* ---------------- volumetric overhead shafts ---------------- */
export function createShafts() {
  const group = new THREE.Group()
  const mk = (topR, bottomR, H, pos, rot) => {
    const geo = new THREE.CylinderGeometry(topR, bottomR, H, 40, 1, true)
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0.82, 0.9, 1.0) },
        uOpacity: { value: 0.05 },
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
          float fres = pow(clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), 1.9);
          float vFade = smoothstep(0.02, 0.26, vUv.y) * (1.0 - smoothstep(0.82, 1.0, vUv.y));
          float mist = 0.68 + 0.32 * vnoise(vec2(vUv.x * 7.0 + uSeed + uTime * 0.035, vUv.y * 2.6 - uTime * 0.05));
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
    mk(0.55, 2.7, 7.2, [-1.7, 3.55, 0.9], [0.05, 0, 0.1]),
    mk(0.42, 2.2, 7.2, [1.9, 3.6, -0.8], [0.04, 0, -0.12]),
    mk(0.36, 1.9, 7.2, [-0.3, 3.6, -2.4], [-0.1, 0, 0.04]),
  ]
  group.renderOrder = 8
  return { group, mats }
}

/* ---------------- headlight LED beam cones ---------------- */
export function createBeams() {
  const group = new THREE.Group()
  const mats = []
  for (const sx of [1, -1]) {
    const geo = new THREE.CylinderGeometry(1.05, 0.045, 6.6, 30, 1, true)
    geo.translate(0, 3.3, 0)
    geo.rotateZ(-Math.PI / 2) // axis → +X, narrow end at x = 0
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0.78, 0.9, 1.0) },
        uIntensity: { value: 0.4 },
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
        uniform float uTime; uniform float uIntensity; uniform vec3 uColor;
        varying vec3 vN; varying vec3 vV; varying vec2 vUv;
        ${NOISE_GLSL}
        void main() {
          float edge = pow(clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), 2.4);
          float along = smoothstep(0.0, 0.04, vUv.y) * (1.0 - smoothstep(0.5, 1.0, vUv.y));
          float hot = 1.0 + 2.4 * exp(-vUv.y * 16.0);
          float mist = 0.72 + 0.28 * vnoise(vec2(vUv.x * 10.0 + uTime * 0.06, vUv.y * 7.0 - uTime * 0.24));
          float a = uIntensity * edge * along * hot * mist;
          gl_FragColor = vec4(uColor * a, a);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false,
      fog: false,
    })
    const beam = new THREE.Mesh(geo, mat)
    beam.position.set(2.3, 0.61, sx * 0.56)
    beam.rotation.z = -0.05
    beam.rotation.y = sx * -0.035
    beam.renderOrder = 9
    beam.frustumCulled = false
    group.add(beam)
    mats.push(mat)
  }
  return { group, mats }
}

/* ---------------- dust motes (380 GPU points) ---------------- */
export function createDust(count = 380) {
  const pos = new Float32Array(count * 3)
  const seed = new Float32Array(count)
  const size = new Float32Array(count)
  let s = 1337
  const rnd = () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
  for (let i = 0; i < count; i += 1) {
    // Bias the cloud toward the overhead shafts and the space above the car
    const x = (rnd() - 0.5) * 11.5
    const y = 0.2 + Math.pow(rnd(), 1.25) * 4.9
    const z = (rnd() - 0.5) * 8.6
    pos[i * 3] = x
    pos[i * 3 + 1] = y
    pos[i * 3 + 2] = z
    seed[i] = rnd() * 100
    size[i] = 1.15 + rnd() * 2.0
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(0.86, 0.9, 0.95) },
      uOpacity: { value: 0.5 },
      uPixelRatio: { value: 1 },
    },
    vertexShader: /* glsl */`
      uniform float uTime; uniform float uPixelRatio;
      attribute float aSeed; attribute float aSize;
      varying float vTw;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.11 + aSeed * 31.0) * 0.45 + sin(uTime * 0.05 + aSeed * 11.0) * 0.22;
        p.y += sin(uTime * 0.17 + aSeed * 23.0) * 0.3 + cos(uTime * 0.07 + aSeed * 7.0) * 0.12;
        p.z += cos(uTime * 0.09 + aSeed * 17.0) * 0.4;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        vTw = 0.5 + 0.5 * sin(uTime * 0.85 + aSeed * 47.0);
        gl_PointSize = aSize * uPixelRatio * (54.0 / max(0.8, -mv.z));
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor; uniform float uOpacity;
      varying float vTw;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float a = smoothstep(0.5, 0.04, d);
        a = a * a;
        float al = a * uOpacity * (0.35 + 0.65 * vTw);
        gl_FragColor = vec4(uColor * al, al);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    fog: false,
  })
  const points = new THREE.Points(geo, mat)
  points.frustumCulled = false
  points.renderOrder = 10
  return { points, mat }
}

/* ---------------- wind-tunnel airflow streamlines ---------------- */
export function createStreaks(count = 64) {
  const pos = new Float32Array(count * 2 * 3) // placeholder positions (shader-driven)
  const aLane = new Float32Array(count * 2)
  const aHeight = new Float32Array(count * 2)
  const aPhase = new Float32Array(count * 2)
  const aSpeed = new Float32Array(count * 2)
  const aLen = new Float32Array(count * 2)
  const aEnd = new Float32Array(count * 2)
  let s = 9001
  const rnd = () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
  for (let i = 0; i < count; i += 1) {
    const lane = ((i % 12) / 11 - 0.5) * 2.5 + (rnd() - 0.5) * 0.14
    const hgt = 0.05 + rnd() * 0.62
    const ph = rnd()
    const spd = 0.65 + rnd() * 0.75
    const len = 0.32 + rnd() * 0.55
    for (let k = 0; k < 2; k += 1) {
      const o = i * 2 + k
      aLane[o] = lane
      aHeight[o] = hgt
      aPhase[o] = ph
      aSpeed[o] = spd
      aLen[o] = len
      aEnd[o] = k // 0 = head, 1 = tail
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('aLane', new THREE.BufferAttribute(aLane, 1))
  geo.setAttribute('aHeight', new THREE.BufferAttribute(aHeight, 1))
  geo.setAttribute('aPhase', new THREE.BufferAttribute(aPhase, 1))
  geo.setAttribute('aSpeed', new THREE.BufferAttribute(aSpeed, 1))
  geo.setAttribute('aLen', new THREE.BufferAttribute(aLen, 1))
  geo.setAttribute('aEnd', new THREE.BufferAttribute(aEnd, 1))
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(0.56, 0.76, 0.92) },
      uAmount: { value: 0 },
    },
    vertexShader: /* glsl */`
      uniform float uTime;
      attribute float aLane; attribute float aHeight; attribute float aPhase;
      attribute float aSpeed; attribute float aLen; attribute float aEnd;
      varying float vAlpha;
      float bodyBase(float x) {
        float env = exp(-pow((x + 0.05) / 1.95, 2.0));
        return 0.26 + 0.62 * env;
      }
      float bodyMask(float x) {
        return exp(-pow((x + 0.05) / 1.95, 2.0));
      }
      void main() {
        float s = fract(uTime * aSpeed * 0.19 + aPhase);
        float xHead = mix(3.6, -4.6, s);
        float x = xHead + aEnd * aLen;
        float env = bodyMask(x);
        float laneSpread = 0.26 + 0.46 * env;
        float z = aLane * laneSpread;
        float y = bodyBase(x) + 0.035 + aHeight * (0.12 + 0.78 * env);
        // slight swirl over the shoulders
        z += 0.05 * sin(x * 1.6 + aPhase * 12.0) * env;
        vec4 mv = modelViewMatrix * vec4(x, y, z, 1.0);
        gl_Position = projectionMatrix * mv;
        float fade = smoothstep(0.0, 0.08, s) * (1.0 - smoothstep(0.72, 1.0, s));
        vAlpha = fade * (aEnd > 0.5 ? 0.05 : 0.62);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor; uniform float uAmount;
      varying float vAlpha;
      void main() {
        float a = vAlpha * uAmount;
        gl_FragColor = vec4(uColor * a, a);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    fog: false,
  })
  const lines = new THREE.LineSegments(geo, mat)
  lines.frustumCulled = false
  lines.renderOrder = 11
  return { lines, mat }
}
