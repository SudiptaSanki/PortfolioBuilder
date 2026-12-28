// Sola Coco — procedural Three.js hero:
// a slim 330 ml aluminum can with a baked, live-swapping canvas label, ringed
// by glassy electric-cyan splash ribbons, a rising splash crown and a field of
// orbiting droplets. Three flavors swap the label art and glow accent; pointer
// tilt, scroll-driven spin and splash expansion run without ever hijacking
// the wheel. No external models, textures, images, fonts or CDN calls.

import * as THREE from 'three'
import { FLAVORS, FLAVOR_BY_ID } from '../data/catalog.js'

const DEG15 = Math.tan(THREE.MathUtils.degToRad(15))
const CAN_R = 0.95
const CAN_H = 3.1
const LABEL_R = 0.956
const LABEL_Y0 = 0.3
const LABEL_H = 2.44
const CAN_CY = CAN_H / 2

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------

function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function roundRect(g, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2)
  g.beginPath()
  g.moveTo(x + rr, y)
  g.lineTo(x + w - rr, y)
  g.quadraticCurveTo(x + w, y, x + w, y + rr)
  g.lineTo(x + w, y + h - rr)
  g.quadraticCurveTo(x + w, y + h, x + w - rr, y + h)
  g.lineTo(x + rr, y + h)
  g.quadraticCurveTo(x, y + h, x, y + h - rr)
  g.lineTo(x, y + rr)
  g.quadraticCurveTo(x, y, x + rr, y)
  g.closePath()
}

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  const rr = Math.min(r, w / 2, h / 2)
  s.moveTo(x + rr, y)
  s.lineTo(x + w - rr, y)
  s.quadraticCurveTo(x + w, y, x + w, y + rr)
  s.lineTo(x + w, y + h - rr)
  s.quadraticCurveTo(x + w, y + h, x + w - rr, y + h)
  s.lineTo(x + rr, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - rr)
  s.lineTo(x, y + rr)
  s.quadraticCurveTo(x, y, x + rr, y)
  return s
}

function wrapText(g, text, x, y, maxW, lineH) {
  const words = text.split(' ')
  let line = ''
  let yy = y
  for (let i = 0; i < words.length; i += 1) {
    const test = line ? line + ' ' + words[i] : words[i]
    if (g.measureText(test).width > maxW && line) {
      g.fillText(line, x, yy)
      line = words[i]
      yy += lineH
    } else {
      line = test
    }
  }
  if (line) {
    g.fillText(line, x, yy)
    yy += lineH
  }
  return yy
}

function hashCanvas(canvas) {
  const g = canvas.getContext('2d')
  const d = g.getImageData(0, 0, canvas.width, canvas.height).data
  let h = 2166136261
  for (let i = 0; i < d.length; i += 997) {
    h ^= d[i]
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0).toString(16)
}

// ---------------------------------------------------------------------------
// Canvas label — 2048 x 800, wraps the can. u = 0.5 is the front (+Z).
// ---------------------------------------------------------------------------

function drawLabel(flavor) {
  const W = 2048
  const H = 800
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d')

  // base gradient
  const bg = g.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, flavor.labelTop)
  bg.addColorStop(0.5, flavor.labelMid)
  bg.addColorStop(1, flavor.labelDeep)
  g.fillStyle = bg
  g.fillRect(0, 0, W, H)

  // sunlit bloom behind the wordmark
  const sun = g.createRadialGradient(1024, 340, 30, 1024, 340, 560)
  sun.addColorStop(0, 'rgba(255,255,255,0.26)')
  sun.addColorStop(0.55, 'rgba(255,255,255,0.07)')
  sun.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = sun
  g.fillRect(0, 0, W, H)

  // periodic wave bands — seamless across the back seam (x = 0 / W)
  const wave = (y0, amp, cycles, phase, fill) => {
    g.beginPath()
    g.moveTo(0, H)
    for (let x = 0; x <= W; x += 8) {
      const a = (x / W) * Math.PI * 2
      const y = y0 + amp * Math.sin(a * cycles + phase) + amp * 0.34 * Math.sin(a * cycles * 2 + phase * 1.7)
      g.lineTo(x, y)
    }
    g.lineTo(W, H)
    g.closePath()
    g.fillStyle = fill
    g.fill()
  }
  wave(548, 44, 2, 0.7, flavor.waveA)
  wave(612, 36, 3, 2.3, flavor.waveB)
  wave(690, 28, 2, 4.1, flavor.waveA)

  // drip / bubble ring of tiny dots near the base (periodic)
  g.fillStyle = 'rgba(255,255,255,0.30)'
  for (let i = 0; i < 46; i += 1) {
    const x = ((i + 0.5) / 46) * W
    const y = 742 + Math.sin(i * 2.3) * 16
    const r = 3 + ((i * 7) % 5)
    g.beginPath()
    g.arc(x, y, r, 0, Math.PI * 2)
    g.fill()
  }

  // trim stripes
  g.fillStyle = flavor.stripe
  g.fillRect(0, 0, W, 15)
  g.fillRect(0, H - 15, W, 15)

  // ---- front composition ----
  g.textAlign = 'center'
  g.textBaseline = 'alphabetic'

  g.save()
  g.globalAlpha = 0.88
  g.fillStyle = flavor.labelInk
  g.font = '600 28px "Instrument Sans", sans-serif'
  g.letterSpacing = '9px'
  g.fillText('COLD-PRESSED GREEN COCONUT WATER', 1024, 106)
  g.restore()

  g.fillStyle = flavor.labelInk
  g.font = '800 176px "Bricolage Grotesque", "Instrument Sans", sans-serif'
  g.letterSpacing = '-5px'
  g.fillText('SOLA', 1024, 298)
  g.fillText('COCO', 1024, 448)
  g.letterSpacing = '0px'

  // flavor pill
  const pillText = flavor.fullName.toUpperCase()
  g.font = '700 40px "Instrument Sans", sans-serif'
  g.letterSpacing = '5px'
  const tw = g.measureText(pillText).width
  const pw = tw + 76
  const ph = 68
  const py = 506
  roundRect(g, 1024 - pw / 2, py, pw, ph, ph / 2)
  g.fillStyle = flavor.pillBg
  g.fill()
  g.fillStyle = flavor.pillInk
  g.textBaseline = 'middle'
  g.fillText(pillText, 1024 + 3, py + ph / 2 + 2)
  g.letterSpacing = '0px'
  g.textBaseline = 'alphabetic'

  g.save()
  g.globalAlpha = 0.94
  g.fillStyle = flavor.labelInk
  g.font = '500 27px "Instrument Sans", sans-serif'
  g.fillText('Pressed green coconuts. Nothing else.', 1024, 640)
  g.restore()

  g.save()
  g.globalAlpha = 0.86
  g.fillStyle = flavor.labelInk
  g.font = '600 27px "Instrument Sans", sans-serif'
  g.letterSpacing = '5px'
  g.fillText('330 ML', 1024, 726)
  g.restore()

  // ---- back-of-can copy (split across the seam at x = 0 / W) ----
  g.textAlign = 'left'
  g.save()
  g.globalAlpha = 0.86
  g.fillStyle = flavor.labelInk
  g.font = '600 23px "Instrument Sans", sans-serif'
  g.letterSpacing = '4px'
  g.fillText('INGREDIENTS', 46, 250)
  g.letterSpacing = '0px'
  g.font = '500 23px "Instrument Sans", sans-serif'
  let y = wrapText(g, flavor.ingredients.join(' '), 46, 290, 560, 34)
  g.fillText('SHAKE GENTLY. SERVE CHILLED.', 46, y + 22)
  g.restore()
  g.save()
  g.globalAlpha = 0.86
  g.fillStyle = flavor.labelInk
  g.font = '500 23px "Instrument Sans", sans-serif'
  y = wrapText(g, flavor.serve, 46, y + 76, 560, 34)
  g.restore()

  g.textAlign = 'right'
  g.save()
  g.globalAlpha = 0.8
  g.fillStyle = flavor.labelInk
  g.font = '600 23px "Instrument Sans", sans-serif'
  g.letterSpacing = '4px'
  g.fillText('SOLA COCO', W - 46, 250)
  g.letterSpacing = '0px'
  g.font = '500 23px "Instrument Sans", sans-serif'
  g.fillText('Cold-pressed at Veppal Grove', W - 46, 290)
  g.fillText('on the Konkan coast.', W - 46, 324)
  g.fillText('A fictional brand — demo label.', W - 46, 398)
  g.fillText('330 ml · 0 g added sugar', W - 46, 432)
  g.restore()

  return c
}

function makeLabelTexture(canvas, maxAniso) {
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = THREE.RepeatWrapping
  tex.offset.x = 0.5 // put canvas centre (front art) on +Z
  tex.anisotropy = Math.min(8, maxAniso || 1)
  tex.needsUpdate = true
  return tex
}

function radialTexture(stops, size = 256) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  for (const [o, col] of stops) grd.addColorStop(o, col)
  g.fillStyle = grd
  g.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

// ---------------------------------------------------------------------------
// Studio environment (PMREM) — bright sunlit sky, cyan + lime kickers
// ---------------------------------------------------------------------------

function buildEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = new THREE.Scene()
  env.background = new THREE.Color(0x6fc1de)
  const mats = []
  const geos = []
  const add = (w, h, color, mult, pos, rot) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(mult),
      side: THREE.DoubleSide,
    })
    const geo = new THREE.PlaneGeometry(w, h)
    const m = new THREE.Mesh(geo, mat)
    m.position.set(pos[0], pos[1], pos[2])
    m.rotation.set(rot[0], rot[1], rot[2])
    env.add(m)
    mats.push(mat)
    geos.push(geo)
  }
  // overhead sun softbox
  add(20, 10, 0xffffff, 3.4, [0, 12, 3], [Math.PI / 2, 0, 0])
  // big front key (camera side) so the label stays bright
  add(12, 9, 0xffffff, 1.5, [-1, 3.4, 12], [0, Math.PI, 0])
  // left white strip
  add(7, 12, 0xeaf9ff, 2.2, [-12, 3.5, 4], [0, Math.PI / 2.1, 0])
  // right cyan wall
  add(8, 12, 0x00a8e8, 2.6, [12, 3, 3], [0, -Math.PI / 2.2, 0])
  // low lime zing bounce
  add(11, 5, 0xc7f464, 1.4, [2, -3.5, 7], [-Math.PI / 2.6, 0, 0])
  // back sky glow
  add(12, 9, 0xbfeeff, 2.0, [0, 4, -12], [0, 0, 0])
  const rt = pmrem.fromScene(env, 0.035)
  mats.forEach((m) => m.dispose())
  geos.forEach((g) => g.dispose())
  pmrem.dispose()
  return rt.texture
}

// ---------------------------------------------------------------------------
// Camera framing per aspect bucket (world units: can 1.9 wide x 3.1 tall)
// ---------------------------------------------------------------------------

function cameraConfig(vw, vh) {
  const aspect = vw / Math.max(1, vh)
  if (aspect < 0.82) {
    // portrait phone — tall can centred under the headline
    const visW = 3.15
    return { fov: 30, dist: visW / (2 * DEG15 * aspect), elev: 0.1, screenY: 0.62, screenX: 0.5 }
  }
  if (aspect >= 2.0 || vh < 480) {
    // short landscape phone — copy left, can right
    const visH = 5.1
    return { fov: 30, dist: visH / (2 * DEG15), elev: 0.1, screenY: 0.53, screenX: 0.7 }
  }
  if (aspect < 1.25) {
    const visW = 4.5
    return { fov: 30, dist: visW / (2 * DEG15 * aspect), elev: 0.11, screenY: 0.62, screenX: 0.5 }
  }
  const visH = 6.9
  return { fov: 30, dist: visH / (2 * DEG15), elev: 0.115, screenY: 0.66, screenX: 0.5 }
}

// ---------------------------------------------------------------------------
// Splash geometry builders
// ---------------------------------------------------------------------------

function ribbonGeometry(points, { width = 0.5, twist = 1.2, segments = 150, bulge = 0.24, taperPow = 0.72 } = {}) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
    false,
    'catmullrom',
    0.5
  )
  const positions = []
  const uvs = []
  const indices = []
  const UP = new THREE.Vector3(0, 1, 0)
  const P = new THREE.Vector3()
  const T = new THREE.Vector3()
  const N = new THREE.Vector3()
  const B = new THREE.Vector3()
  const Wd = new THREE.Vector3()
  const Nd = new THREE.Vector3()
  const tmp = new THREE.Vector3()

  for (let i = 0; i <= segments; i += 1) {
    const s = i / segments
    curve.getPointAt(s, P)
    curve.getTangentAt(s, T)
    N.crossVectors(T, UP)
    if (N.lengthSq() < 1e-6) N.set(1, 0, 0)
    N.normalize()
    B.crossVectors(N, T).normalize()
    const ang = twist * s * Math.PI * 1.6
    Wd.copy(N).multiplyScalar(Math.cos(ang)).addScaledVector(B, Math.sin(ang))
    Nd.crossVectors(T, Wd).normalize()
    const hw = width * 0.5 * Math.pow(Math.max(0.0, Math.sin(Math.PI * s)), taperPow) + 0.004
    for (let k = -1; k <= 1; k += 1) {
      tmp.copy(P)
      if (k === 0) {
        tmp.addScaledVector(Nd, bulge * hw)
      } else {
        tmp.addScaledVector(Wd, k * hw)
      }
      positions.push(tmp.x, tmp.y, tmp.z)
      uvs.push(s, (k + 1) / 2)
    }
  }
  for (let i = 0; i < segments; i += 1) {
    for (let k = 0; k < 2; k += 1) {
      const a = i * 3 + k
      const b = a + 1
      const c = a + 3
      const d = c + 1
      indices.push(a, c, b, b, c, d)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

function crownGeometry({ inner = 1.05, outer = 2.55, segments = 132, rows = 10, lobes = 5, height = 0.6, phase = 0.55 } = {}) {
  const positions = []
  const uvs = []
  const indices = []
  for (let j = 0; j <= rows; j += 1) {
    const f = j / rows
    const r = inner + (outer - inner) * Math.pow(f, 0.86)
    const rise = Math.sin(f * Math.PI * 0.66) * (1 - 0.22 * f)
    for (let i = 0; i <= segments; i += 1) {
      const th = (i / segments) * Math.PI * 2
      const crest = Math.pow(Math.max(0, Math.sin(lobes * th + phase)), 2.4)
      const crest2 = Math.pow(Math.max(0, Math.sin(lobes * th * 2 + 1.9)), 3.2) * 0.35
      const y = 0.015 + height * (crest + crest2) * rise
      positions.push(Math.sin(th) * r, y, Math.cos(th) * r)
      uvs.push(i / segments, f)
    }
  }
  const stride = segments + 1
  for (let j = 0; j < rows; j += 1) {
    for (let i = 0; i < segments; i += 1) {
      const a = j * stride + i
      const b = a + 1
      const c = a + stride
      const d = c + 1
      indices.push(a, c, b, b, c, d)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

// ---------------------------------------------------------------------------
// Engine
// ---------------------------------------------------------------------------

export function createSolacocoHero({ canvas, stageEl, reducedMotion = false, initialFlavor = 'raw' } = {}) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    })
  } catch (err) {
    return { api: null, dispose() {}, error: err }
  }

  const gl = renderer.getContext()
  let rendererName = 'webgl'
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    if (ext) rendererName = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || 'webgl')
  } catch (err) {
    /* ignore */
  }
  const softGL = /swiftshader|llvmpipe|software|basic render/i.test(rendererName)
  const ambientOn = !softGL && !reducedMotion

  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.94
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.shadowMap.enabled = false

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 140)
  scene.environment = buildEnvironment(renderer)
  scene.environmentIntensity = 0.5

  // ----- lights -----
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.05)
  keyLight.position.set(-5.5, 9.5, 7)
  scene.add(keyLight)
  const rimLight = new THREE.DirectionalLight(0x9fe4ff, 1.0)
  rimLight.position.set(7, 5, -7)
  scene.add(rimLight)
  const fillLight = new THREE.DirectionalLight(0xfff6d8, 0.3)
  fillLight.position.set(0, 2, 10)
  scene.add(fillLight)
  const hemi = new THREE.HemisphereLight(0xf2fbff, 0x7ecbe4, 0.34)
  scene.add(hemi)
  const glowLight = new THREE.PointLight(0x00a8e8, 3.2, 9, 2)
  glowLight.position.set(0, 1.6, 2.4)
  scene.add(glowLight)

  // ----- radial textures -----
  const glowTex = radialTexture([
    [0, 'rgba(255,255,255,0.95)'],
    [0.42, 'rgba(255,255,255,0.55)'],
    [1, 'rgba(255,255,255,0)'],
  ])
  const shadowTex = radialTexture([
    [0, 'rgba(4,38,58,0.62)'],
    [0.5, 'rgba(4,38,58,0.34)'],
    [1, 'rgba(4,38,58,0)'],
  ])
  const sparkTex = radialTexture([
    [0, 'rgba(255,255,255,1)'],
    [0.35, 'rgba(255,255,255,0.75)'],
    [1, 'rgba(255,255,255,0)'],
  ])

  // =========================================================================
  // CAN
  // =========================================================================
  const canRig = new THREE.Group() // bob + tilt
  canRig.position.y = 0
  scene.add(canRig)
  const canGroup = new THREE.Group() // yaw spin
  canRig.add(canGroup)

  const aluMat = new THREE.MeshStandardMaterial({
    color: 0xe3eaef,
    metalness: 0.94,
    roughness: 0.24,
    envMapIntensity: 1.5,
  })
  const aluDimMat = new THREE.MeshStandardMaterial({
    color: 0xb9c9d4,
    metalness: 0.92,
    roughness: 0.38,
    envMapIntensity: 1.3,
  })

  // body — lathe profile: base dome → straight wall → tapered neck → rolled rim
  {
    const profile = [
      [0.0, 0.014],
      [0.7, 0.014],
      [0.8, 0.04],
      [0.875, 0.08],
      [0.926, 0.16],
      [CAN_R, 0.27],
      [CAN_R, 2.72],
      [0.94, 2.85],
      [0.905, 2.95],
      [0.855, 3.03],
      [0.805, 3.08],
      [0.82, 3.1],
      [0.834, 3.118],
      [0.834, 3.134],
      [0.795, 3.142],
      [0.774, 3.128],
      [0.77, 3.07],
      [0.77, 3.05],
    ]
    const pts = profile.map(([r, y]) => new THREE.Vector2(r, y))
    const geo = new THREE.LatheGeometry(pts, 112)
    const mesh = new THREE.Mesh(geo, aluMat)
    canGroup.add(mesh)
  }

  // lid plate + rim ring
  {
    const lidGeo = new THREE.CircleGeometry(0.772, 72)
    lidGeo.rotateX(-Math.PI / 2)
    const lid = new THREE.Mesh(lidGeo, aluDimMat)
    lid.position.y = 3.05
    canGroup.add(lid)

    const rimGeo = new THREE.TorusGeometry(0.806, 0.016, 10, 112)
    rimGeo.rotateX(Math.PI / 2)
    const rim = new THREE.Mesh(rimGeo, aluMat)
    rim.position.y = 3.134
    canGroup.add(rim)

    // recessed score plate
    const plateGeo = new THREE.CircleGeometry(0.36, 48)
    plateGeo.rotateX(-Math.PI / 2)
    plateGeo.scale(1, 1, 0.74)
    const plate = new THREE.Mesh(plateGeo, aluDimMat)
    plate.position.set(0, 3.053, -0.04)
    canGroup.add(plate)
  }

  // pull tab
  {
    const tabShape = roundedRectShape(0.3, 0.62, 0.15)
    const hole = new THREE.Path()
    hole.absellipse(0, 0.1, 0.085, 0.15, 0, Math.PI * 2, true)
    tabShape.holes.push(hole)
    const tabGeo = new THREE.ExtrudeGeometry(tabShape, {
      depth: 0.024,
      steps: 1,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
      curveSegments: 10,
    })
    tabGeo.rotateX(-Math.PI / 2)
    const tab = new THREE.Mesh(tabGeo, aluMat)
    tab.position.set(0.02, 3.058, 0.06)
    tab.rotation.y = -0.42
    canGroup.add(tab)

    const rivetGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.036, 24)
    const rivet = new THREE.Mesh(rivetGeo, aluDimMat)
    rivet.position.set(0.02, 3.062, 0.07)
    canGroup.add(rivet)
  }

  // label band (canvas texture, swapped per flavor)
  const labelCanvases = {}
  const labelTextures = {}
  const labelHashes = {}
  const maxAniso = renderer.capabilities.getMaxAnisotropy()
  FLAVORS.forEach((f) => {
    const cv = drawLabel(f)
    labelCanvases[f.id] = cv
    labelTextures[f.id] = makeLabelTexture(cv, maxAniso)
    labelHashes[f.id] = hashCanvas(cv)
  })

  const labelMat = new THREE.MeshPhysicalMaterial({
    map: labelTextures[initialFlavor] || labelTextures.raw,
    roughness: 0.62,
    metalness: 0.0,
    clearcoat: 0.16,
    clearcoatRoughness: 0.4,
    envMapIntensity: 0.32,
  })
  {
    const geo = new THREE.CylinderGeometry(LABEL_R, LABEL_R, LABEL_H, 128, 1, true)
    const label = new THREE.Mesh(geo, labelMat)
    label.position.y = LABEL_Y0 + LABEL_H / 2
    label.renderOrder = 1
    canGroup.add(label)
  }

  // condensation beads clinging to the label and shoulder
  {
    const N = 84
    const rnd = mulberry32(20261225)
    const geo = new THREE.IcosahedronGeometry(1, 1)
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xf2fbff,
      roughness: 0.04,
      metalness: 0,
      transparent: true,
      opacity: 0.46,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.5,
      depthWrite: false,
    })
    const beads = new THREE.InstancedMesh(geo, mat, N)
    beads.renderOrder = 4
    const dummy = new THREE.Object3D()
    for (let i = 0; i < N; i += 1) {
      const th = rnd() * Math.PI * 2
      const y = 0.36 + rnd() * 2.55
      const r = y < 0.3 ? 0.93 : y > 2.74 ? 0.9 : LABEL_R
      const size = 0.009 + Math.pow(rnd(), 2.6) * 0.022
      dummy.position.set(Math.sin(th) * (r + 0.004), y, Math.cos(th) * (r + 0.004))
      dummy.rotation.set(rnd() * 2, rnd() * 2, rnd() * 2)
      dummy.scale.set(size, size * (1.25 + rnd() * 0.5), size)
      dummy.updateMatrix()
      beads.setMatrixAt(i, dummy.matrix)
    }
    beads.instanceMatrix.needsUpdate = true
    canGroup.add(beads)
  }

  // =========================================================================
  // SPLASH — ribbons + crown + pool + droplets
  // =========================================================================
  const splash = new THREE.Group()
  scene.add(splash)

  const ribbonMat = new THREE.MeshPhysicalMaterial({
    color: 0x00a8e8,
    roughness: 0.12,
    metalness: 0.0,
    transparent: true,
    opacity: 0.7,
    clearcoat: 0.55,
    clearcoatRoughness: 0.12,
    envMapIntensity: 0.95,
    emissive: 0x00a8e8,
    emissiveIntensity: 0.34,
    side: THREE.DoubleSide,
    depthWrite: false,
  })
  const ribbonMatThin = ribbonMat.clone()
  ribbonMatThin.opacity = 0.46
  ribbonMatThin.emissiveIntensity = 0.26
  ribbonMatThin.envMapIntensity = 1.15

  const RIBBONS = [
    {
      pts: [
        [-3.35, 0.12, -0.35],
        [-2.95, 1.0, 0.15],
        [-2.15, 2.15, 0.45],
        [-0.78, 3.24, -0.1],
        [0.95, 3.44, -0.5],
        [2.5, 2.86, -0.62],
        [3.32, 1.72, -0.42],
        [3.72, 0.85, 0.02],
      ],
      opt: { width: 0.88, twist: 0.55, bulge: 0.3, segments: 170 },
      mat: ribbonMat,
      phase: 0.0,
      swayY: 0.07,
    },
    {
      pts: [
        [-3.0, 0.5, 0.72],
        [-2.2, 0.22, 1.28],
        [-1.0, 0.16, 1.45],
        [0.3, 0.2, 1.5],
        [1.6, 0.42, 1.36],
        [2.6, 0.95, 0.92],
        [3.15, 1.75, 0.4],
      ],
      opt: { width: 0.56, twist: 0.6, bulge: 0.26, segments: 150 },
      mat: ribbonMat,
      phase: 1.7,
      swayY: 0.05,
    },
    {
      pts: [
        [1.68, 0.18, 0.92],
        [2.62, 1.05, 0.88],
        [2.42, 2.15, 0.3],
        [3.0, 3.0, -0.28],
        [3.72, 3.34, 0.22],
      ],
      opt: { width: 0.46, twist: 1.9, bulge: 0.3, segments: 140 },
      mat: ribbonMat,
      phase: 3.1,
      swayY: 0.11,
    },
    {
      pts: [
        [-3.38, 2.6, 0.36],
        [-2.72, 1.9, 0.98],
        [-2.62, 1.1, 1.16],
        [-3.02, 0.5, 0.66],
      ],
      opt: { width: 0.42, twist: 1.5, bulge: 0.28, segments: 110 },
      mat: ribbonMatThin,
      phase: 4.4,
      swayY: 0.12,
    },
    {
      pts: [
        [-1.05, 3.26, 0.5],
        [-0.38, 3.54, 0.9],
        [0.46, 3.48, 0.86],
        [1.02, 3.12, 0.46],
      ],
      opt: { width: 0.36, twist: 0.9, bulge: 0.26, segments: 80 },
      mat: ribbonMatThin,
      phase: 5.3,
      swayY: 0.09,
    },
  ]

  const ribbonMeshes = RIBBONS.map((rb) => {
    const mesh = new THREE.Mesh(ribbonGeometry(rb.pts, rb.opt), rb.mat)
    mesh.renderOrder = 2
    mesh.userData = { phase: rb.phase, swayY: rb.swayY, baseY: 0 }
    splash.add(mesh)
    return mesh
  })

  // splash crown rising around the base
  const crownMat = ribbonMatThin.clone()
  crownMat.opacity = 0.52
  crownMat.emissiveIntensity = 0.3
  const crown = new THREE.Mesh(crownGeometry(), crownMat)
  crown.renderOrder = 3
  splash.add(crown)

  // floor: contact shadow + accent glow pool
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  })
  {
    const geo = new THREE.PlaneGeometry(4.6, 2.7)
    geo.rotateX(-Math.PI / 2)
    const m = new THREE.Mesh(geo, shadowMat)
    m.position.set(0, 0.004, 0.05)
    m.renderOrder = 0
    scene.add(m)
  }
  const glowMat = new THREE.MeshBasicMaterial({
    map: glowTex,
    color: 0x00a8e8,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  const glowDisc = (() => {
    const geo = new THREE.PlaneGeometry(8.4, 4.6)
    geo.rotateX(-Math.PI / 2)
    const m = new THREE.Mesh(geo, glowMat)
    m.position.set(0, 0.01, 0.1)
    m.renderOrder = 1
    scene.add(m)
    return m
  })()
  void glowDisc

  // droplets — glass beads orbiting the can
  const DROPLETS = 92
  const dropletMat = new THREE.MeshPhysicalMaterial({
    color: 0xc9f0ff,
    roughness: 0.05,
    metalness: 0,
    transparent: true,
    opacity: 0.38,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.1,
    depthWrite: false,
  })
  const dropletGeo = new THREE.IcosahedronGeometry(1, 1)
  const droplets = new THREE.InstancedMesh(dropletGeo, dropletMat, DROPLETS)
  droplets.renderOrder = 5
  droplets.frustumCulled = false
  splash.add(droplets)
  const dropData = []
  {
    const rnd = mulberry32(77123)
    for (let i = 0; i < DROPLETS; i += 1) {
      const ang = rnd() * Math.PI * 2
      const r = 1.28 + Math.pow(rnd(), 1.25) * 2.5
      const y = 0.18 + rnd() * 3.5
      dropData.push({
        ang,
        r,
        y,
        size: 0.012 + Math.pow(rnd(), 2.3) * 0.036,
        stretch: 1 + rnd() * 0.9,
        orbit: (0.05 + rnd() * 0.16) * (rnd() > 0.5 ? 1 : -1),
        bobAmp: 0.04 + rnd() * 0.12,
        ph: rnd() * Math.PI * 2,
        twinkle: 0.6 + rnd() * 1.2,
      })
    }
  }

  // sparkles — tiny additive points of light catching the splash
  const SPARKS = 30
  const sparkMat = new THREE.MeshBasicMaterial({
    map: sparkTex,
    color: 0xffffff,
    transparent: true,
    opacity: 0.62,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  })
  const sparks = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), sparkMat, SPARKS)
  sparks.renderOrder = 6
  sparks.frustumCulled = false
  splash.add(sparks)
  const sparkData = []
  {
    const rnd = mulberry32(5150)
    for (let i = 0; i < SPARKS; i += 1) {
      sparkData.push({
        ang: rnd() * Math.PI * 2,
        r: 1.5 + rnd() * 2.4,
        y: 0.3 + rnd() * 3.3,
        size: 0.05 + rnd() * 0.1,
        ph: rnd() * Math.PI * 2,
        speed: 0.5 + rnd() * 0.9,
      })
    }
  }

  // =========================================================================
  // State
  // =========================================================================
  const state = {
    flavor: FLAVOR_BY_ID[initialFlavor] ? initialFlavor : 'raw',
    time: 0,
    pointer: { x: 0, y: 0, tx: 0, ty: 0 },
    scroll: 0,
    spin: 0,
    spinRemaining: 0,
    spinTotal: 1,
    spinDir: 1,
    frames: 0,
    loops: 0,
    visible: true,
    width: 1,
    height: 1,
    aspect: 1,
    interactions: 0,
    labelVersion: 1,
    label: FLAVOR_BY_ID[initialFlavor] ? initialFlavor : 'raw',
    cfg: null,
    camBase: new THREE.Vector3(),
    target: new THREE.Vector3(),
  }
  const accent = new THREE.Color(FLAVOR_BY_ID[state.flavor].accent)
  const accentTarget = accent.clone()

  let disposed = false
  let raf = 0
  let lastT = 0
  let pendingRender = true
  let scrollDirty = false

  function markDirty() {
    pendingRender = true
  }

  function applyCamera(dt) {
    const p = state.pointer
    const k = dt > 0 ? 1 - Math.exp(-dt * 6) : 1
    p.x += (p.tx - p.x) * k
    p.y += (p.ty - p.y) * k
    const px = reducedMotion ? 0 : p.x
    const py = reducedMotion ? 0 : p.y
    const drift = ambientOn ? Math.sin(state.time * 0.35) * 0.06 : 0
    camera.position.set(state.camBase.x - px * 0.32 + drift, state.camBase.y + py * 0.14, state.camBase.z)
    camera.lookAt(state.target)
  }

  function setCameraConfig() {
    const cfg = cameraConfig(state.width, state.height)
    state.cfg = cfg
    camera.fov = cfg.fov
    camera.aspect = state.aspect
    camera.updateProjectionMatrix()
    const visH = 2 * cfg.dist * DEG15
    const visW = visH * state.aspect
    const tx = (0.5 - cfg.screenX) * visW
    const ty = CAN_CY + (cfg.screenY - 0.5) * visH
    state.target.set(tx, ty, 0)
    state.camBase.set(tx, ty + cfg.dist * Math.sin(cfg.elev), cfg.dist * Math.cos(cfg.elev))
    applyCamera(0)
  }

  function resize() {
    const rect = canvas.getBoundingClientRect()
    const w = Math.max(1, Math.round(rect.width))
    const h = Math.max(1, Math.round(rect.height))
    state.width = w
    state.height = h
    state.aspect = w / h
    const dpr = softGL ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h, false)
    setCameraConfig()
    markDirty()
    requestFrame(true)
  }

  function readScroll() {
    if (!stageEl) return 0
    const rect = stageEl.getBoundingClientRect()
    const p = -rect.top / Math.max(1, rect.height)
    return Math.max(0, Math.min(1.15, p))
  }

  const dummy = new THREE.Object3D()
  const tmpCol = new THREE.Color()

  function update(dt) {
    const p = state.pointer
    const camMoving = Math.abs(p.tx - p.x) > 0.001 || Math.abs(p.ty - p.y) > 0.001
    const colMoving = Math.abs(accent.r - accentTarget.r) + Math.abs(accent.g - accentTarget.g) + Math.abs(accent.b - accentTarget.b) > 0.0025

    if (ambientOn) state.time += dt

    // scroll progress → yaw, splash expansion (disabled under reduced motion)
    const target = reducedMotion ? 0 : readScroll()
    const scrollMoving = Math.abs(target - state.scroll) > 0.0008
    if (reducedMotion) state.scroll = 0
    else state.scroll += (target - state.scroll) * (1 - Math.exp(-dt * 9))

    // accent blend
    accent.lerp(accentTarget, 1 - Math.exp(-dt * 6.5))

    // flavor-swap spin
    let spinMoving = false
    if (state.spinRemaining > 0.0001) {
      const ratio = state.spinRemaining / state.spinTotal
      const step = Math.min(state.spinRemaining, dt * 9 * Math.max(0.22, ratio))
      state.spinRemaining -= step
      state.spin += step * state.spinDir
      spinMoving = true
      if (state.spinRemaining <= 0.0001) state.spinRemaining = 0
    }

    // can yaw + tilt
    const sway = ambientOn ? Math.sin(state.time * 0.42) * 0.44 : 0
    const pointerYaw = reducedMotion ? 0 : p.x * 0.42
    canGroup.rotation.y = sway + pointerYaw + state.scroll * 2.1 + state.spin
    const bob = ambientOn ? Math.sin(state.time * 1.05) * 0.05 : 0
    canRig.position.y = bob + state.scroll * 0.1
    canRig.rotation.x = reducedMotion ? 0 : p.y * 0.055
    canRig.rotation.z = reducedMotion ? 0 : -p.x * 0.045

    // splash rig
    const pulse = ambientOn ? 1 + Math.sin(state.time * 1.35) * 0.012 : 1
    const sScale = (1 + state.scroll * 0.3) * pulse
    splash.scale.setScalar(sScale)
    splash.rotation.y = (ambientOn ? Math.sin(state.time * 0.21) * 0.16 : 0) + state.scroll * 0.85

    // ribbons sway
    for (let i = 0; i < ribbonMeshes.length; i += 1) {
      const m = ribbonMeshes[i]
      const u = m.userData
      if (ambientOn) {
        m.rotation.y = Math.sin(state.time * 0.55 + u.phase) * u.swayY
        m.position.y = Math.sin(state.time * 0.8 + u.phase * 1.3) * 0.07
      } else {
        m.rotation.y = 0
        m.position.y = 0
      }
    }

    // droplets orbit
    for (let i = 0; i < DROPLETS; i += 1) {
      const d = dropData[i]
      const t = state.time
      const ang = d.ang + (ambientOn ? t * d.orbit : 0) + state.scroll * 0.9
      const rr = d.r * (1 + state.scroll * 0.2) * (ambientOn ? 1 + Math.sin(t * 0.8 + d.ph) * 0.05 : 1)
      const y = d.y + (ambientOn ? Math.sin(t * 1.15 + d.ph) * d.bobAmp : 0) + state.scroll * 0.35
      dummy.position.set(Math.sin(ang) * rr, y, Math.cos(ang) * rr * 0.88)
      dummy.rotation.set(t * 0.5 + d.ph, ang, 0)
      const s = d.size
      dummy.scale.set(s, s * d.stretch, s)
      dummy.updateMatrix()
      droplets.setMatrixAt(i, dummy.matrix)
    }
    droplets.instanceMatrix.needsUpdate = true

    // sparkles billboard toward camera
    for (let i = 0; i < SPARKS; i += 1) {
      const s = sparkData[i]
      const t = state.time
      const ang = s.ang + state.scroll * 0.9 + (ambientOn ? t * 0.05 : 0)
      const rr = s.r * (1 + state.scroll * 0.2)
      const tw = ambientOn ? 0.45 + 0.55 * Math.abs(Math.sin(t * s.speed + s.ph)) : 0.7
      const px = Math.sin(ang) * rr
      const pz = Math.cos(ang) * rr * 0.88
      dummy.position.set(px, s.y + state.scroll * 0.35, pz)
      dummy.rotation.set(0, Math.atan2(camera.position.x - px, camera.position.z - pz), 0)
      dummy.scale.setScalar(s.size * tw)
      dummy.updateMatrix()
      sparks.setMatrixAt(i, dummy.matrix)
    }
    sparks.instanceMatrix.needsUpdate = true

    // accent-driven materials
    ribbonMat.color.copy(accent)
    ribbonMat.emissive.copy(accent)
    ribbonMatThin.color.copy(accent)
    ribbonMatThin.emissive.copy(accent)
    crownMat.color.copy(accent)
    crownMat.emissive.copy(accent)
    glowMat.color.copy(accent)
    glowLight.color.copy(accent)
    glowLight.intensity = 3.2 + (ambientOn ? Math.sin(state.time * 1.35) * 0.7 : 0)
    sparkMat.color.copy(accent).lerp(tmpCol.set(0xffffff), 0.55)

    applyCamera(dt)

    return camMoving || colMoving || scrollMoving || spinMoving || scrollDirty
  }

  function renderOnce() {
    renderer.render(scene, camera)
    state.frames += 1
  }

  function shouldContinue() {
    if (disposed || !state.visible) return false
    if (document.hidden) return false
    if (reducedMotion) return false
    return true
  }

  function frame(now) {
    raf = 0
    if (disposed || !state.visible) return
    state.loops += 1
    // Software GL paints slowly; let animation keep real-time pace there so a
    // flavor swap still settles within a second or two on CPU rasterisers.
    const dt = Math.min(softGL ? 0.4 : 0.05, Math.max(0.0005, (now - lastT) / 1000 || 0.016))
    lastT = now
    scrollDirty = false
    const active = update(dt)
    if (!softGL || active || pendingRender) {
      renderOnce()
      pendingRender = false
    }
    if (shouldContinue()) raf = requestAnimationFrame(frame)
  }

  function requestFrame(force = false) {
    if (disposed) return
    if (!force && raf) return
    if (!state.visible) return
    if (reducedMotion) {
      if (!raf) {
        lastT = performance.now()
        raf = requestAnimationFrame(frame)
      }
      return
    }
    if (!raf) {
      lastT = performance.now()
      raf = requestAnimationFrame(frame)
    }
  }

  // ----- listeners -----
  const onPointerMove = (e) => {
    if (reducedMotion || e.pointerType === 'touch') return
    state.pointer.tx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1))
    state.pointer.ty = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1))
    requestFrame(true)
  }
  const onPointerLeave = () => {
    state.pointer.tx = 0
    state.pointer.ty = 0
    requestFrame(true)
  }
  const onScroll = () => {
    scrollDirty = true
    markDirty()
    requestFrame(true)
  }
  const onVis = () => {
    if (!document.hidden) requestFrame(true)
  }
  const onWinResize = () => resize()

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('pointerleave', onPointerLeave)
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('visibilitychange', onVis)
  window.addEventListener('resize', onWinResize)

  let io = null
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          state.visible = en.isIntersecting
          if (state.visible) requestFrame(true)
        }
      },
      { threshold: 0.01 }
    )
    io.observe(canvas)
  }
  let ro = null
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(() => resize())
    ro.observe(canvas)
  }

  // ----- public API -----
  function setFlavor(id) {
    const f = FLAVOR_BY_ID[id]
    if (!f) return false
    if (state.flavor !== id) {
      state.flavor = id
      accentTarget.set(f.accent)
      labelMat.map = labelTextures[id]
      labelMat.needsUpdate = true
      state.label = id
      state.labelVersion += 1
      state.interactions += 1
      // quick turntable spin so the new label art turns to the front
      state.spinRemaining = Math.PI * 2
      state.spinTotal = Math.PI * 2
      state.spinDir = 1
      if (stageEl) stageEl.style.setProperty('--glow', f.accent)
      if (reducedMotion) {
        accent.copy(accentTarget)
        state.spinRemaining = 0
      }
    }
    markDirty()
    requestFrame(true)
    return true
  }

  function setPointer(x, y) {
    if (reducedMotion) return
    state.pointer.tx = Math.max(-1, Math.min(1, x))
    state.pointer.ty = Math.max(-1, Math.min(1, y))
    markDirty()
    requestFrame(true)
  }

  function getDebug() {
    return {
      webgl: true,
      softGL,
      ambientOn,
      renderer: rendererName,
      flavor: state.flavor,
      label: state.label,
      labelVersion: state.labelVersion,
      labelHash: labelHashes[state.label] || '',
      labelHashes,
      accent: '#' + accent.getHexString(),
      accentTarget: '#' + accentTarget.getHexString(),
      interactions: state.interactions,
      spinTurns: Number((state.spin / (Math.PI * 2)).toFixed(3)),
      spinning: state.spinRemaining > 0.001,
      yaw: Number(canGroup.rotation.y.toFixed(3)),
      scroll: Number(state.scroll.toFixed(3)),
      splashScale: Number(splash.scale.x.toFixed(3)),
      splashRot: Number(splash.rotation.y.toFixed(3)),
      ribbons: ribbonMeshes.length,
      droplets: DROPLETS,
      sparks: SPARKS,
      frames: state.frames,
      loops: state.loops,
      visible: state.visible,
      reducedMotion,
      width: state.width,
      height: state.height,
      aspect: Number(state.aspect.toFixed(3)),
      camera: {
        x: Number(camera.position.x.toFixed(3)),
        y: Number(camera.position.y.toFixed(3)),
        z: Number(camera.position.z.toFixed(3)),
        fov: camera.fov,
      },
      pointer: {
        x: Number(state.pointer.x.toFixed(3)),
        y: Number(state.pointer.y.toFixed(3)),
        tx: Number(state.pointer.tx.toFixed(3)),
        ty: Number(state.pointer.ty.toFixed(3)),
      },
    }
  }

  function getLabelDataUrl(id) {
    const cv = labelCanvases[id]
    return cv ? cv.toDataURL('image/png') : ''
  }

  function renderNow() {
    update(0)
    renderOnce()
    pendingRender = false
  }

  function dispose() {
    disposed = true
    if (raf) cancelAnimationFrame(raf)
    if (io) io.disconnect()
    if (ro) ro.disconnect()
    window.removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('pointerleave', onPointerLeave)
    window.removeEventListener('scroll', onScroll)
    document.removeEventListener('visibilitychange', onVis)
    window.removeEventListener('resize', onWinResize)
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose()
      if (o.material) {
        const ms = Array.isArray(o.material) ? o.material : [o.material]
        ms.forEach((m) => {
          if (m.map && m.map !== glowTex && m.map !== shadowTex && m.map !== sparkTex) m.map.dispose()
          m.dispose()
        })
      }
    })
    glowTex.dispose()
    shadowTex.dispose()
    sparkTex.dispose()
    Object.values(labelTextures).forEach((t) => t.dispose())
    if (scene.environment) scene.environment.dispose()
    renderer.dispose()
  }

  // initial sizing + first render
  resize()
  setFlavor(state.flavor)
  if (stageEl) stageEl.style.setProperty('--glow', FLAVOR_BY_ID[state.flavor].accent)

  const api = {
    getDebug,
    setFlavor,
    setPointer,
    getLabelDataUrl,
    renderNow,
    dispose,
  }

  return { api, dispose: api.dispose }
}
