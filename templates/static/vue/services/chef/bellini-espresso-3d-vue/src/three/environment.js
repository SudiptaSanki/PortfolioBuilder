// Bellini Brass — procedural studio HDRI (PMREMGenerator, no .hdr fetch).
// A miniature light tent captured once with PMREMGenerator.fromScene():
// slate dome, long ceiling softboxes, two tall side strip lights (they draw the vertical
// highlight bands down the brushed steel and copper), a warm brass kicker at front-right,
// a cool fill panel at the back-left and a dim counter bounce. The machine picks these
// up in every metal, glass and clear-coated finish as the camera orbits.
import * as THREE from 'three'

export function buildStudioEnv(renderer) {
  const envScene = new THREE.Scene()
  envScene.background = new THREE.Color(0x0a0c10)
  const disposables = []

  const panel = (w, h, rgb, pos, rot) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(rgb[0], rgb[1], rgb[2]),
      side: THREE.DoubleSide,
      toneMapped: false,
      fog: false,
    })
    const geo = new THREE.PlaneGeometry(w, h)
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(pos[0], pos[1], pos[2])
    mesh.rotation.set(rot[0], rot[1], rot[2])
    envScene.add(mesh)
    disposables.push(geo, mat)
  }

  // Tent shell — cool slate walls, slightly lifted ceiling
  panel(40, 40, [0.16, 0.175, 0.2], [0, 11, 0], [Math.PI / 2, 0, 0]) // ceiling
  panel(40, 40, [0.075, 0.082, 0.095], [0, -1.6, 0], [-Math.PI / 2, 0, 0]) // counter bounce
  panel(40, 16, [0.1, 0.108, 0.125], [0, 4.6, -12], [0, 0, 0]) // back wall
  panel(40, 16, [0.13, 0.125, 0.12], [0, 4.6, 12], [0, Math.PI, 0]) // front wall (a touch warm)
  panel(16, 40, [0.09, 0.1, 0.12], [12.5, 4.6, 0], [0, -Math.PI / 2, 0]) // right wall
  panel(16, 40, [0.09, 0.1, 0.12], [-12.5, 4.6, 0], [0, Math.PI / 2, 0]) // left wall

  // Long overhead softboxes — wide grids that fall across the top panel and the rounded shoulders
  for (const z of [-4.8, -2.4, 0.6, 3.2]) {
    panel(15, 0.5, [2.2, 2.3, 2.45], [0.6, 10.2, z], [Math.PI / 2, 0, 0])
  }
  for (const z of [-3.4, 1.9]) {
    panel(9.5, 0.16, [3.4, 3.55, 3.75], [0.2, 10.4, z], [Math.PI / 2, 0, 0])
  }
  // Cross strips running front-to-back over the machine
  for (const x of [-5.6, 5.2]) {
    panel(0.22, 11, [1.9, 2.0, 2.25], [x, 10.0, 0.4], [Math.PI / 2, 0, 0])
  }

  // Tall side strip lights — vertical highlight bands down the brushed flanks
  panel(0.42, 9.0, [2.9, 3.0, 3.15], [11.4, 5.2, 1.2], [0, -Math.PI / 2, 0])
  panel(0.3, 8.0, [2.3, 2.45, 2.7], [-11.4, 5.0, 0.6], [0, Math.PI / 2, 0])
  panel(5.6, 2.0, [0.55, 0.66, 0.86], [11.4, 3.0, -5.6], [0, -Math.PI / 2, 0]) // cool side panel
  panel(5.2, 2.4, [0.4, 0.5, 0.72], [-11.4, 3.2, -4.6], [0, Math.PI / 2, 0])

  // Warm brass kicker at front-right — the light that makes copper and brass sing
  panel(6.4, 3.4, [2.45, 1.5, 0.74], [9.6, 2.6, 8.4], [0, -Math.PI * 0.72, 0])
  panel(4.2, 0.42, [3.1, 1.95, 1.0], [9.2, 6.4, 8.0], [0, -Math.PI * 0.72, 0])
  // Cool front-left fill — keeps the left flank from going dead
  panel(7.5, 3.0, [0.72, 0.9, 1.24], [-8.6, 3.4, 9.2], [0, Math.PI * 0.7, 0])
  // Slim horizon glints near counter level, front and back
  panel(14, 0.24, [0.68, 0.8, 1.04], [0, 0.85, 10.2], [0, Math.PI, 0])
  panel(14, 0.24, [0.5, 0.62, 0.86], [0, 0.85, -10.2], [0, 0, 0])
  // Back rim strip above the rear edge
  panel(6.5, 0.34, [1.5, 1.65, 1.95], [0, 7.6, -10.4], [0, 0, 0])

  const pmrem = new THREE.PMREMGenerator(renderer)
  const rt = pmrem.fromScene(envScene, 0.02, 0.1, 100)
  pmrem.dispose()
  for (const d of disposables) d.dispose()

  return rt
}
