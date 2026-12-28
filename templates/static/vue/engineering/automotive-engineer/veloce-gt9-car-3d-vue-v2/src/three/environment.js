// Veloce GT-9 — procedural automotive cyclorama HDRI.
// A miniature studio scene (neutral grey dome, long overhead strip tubes set wide
// of the car so highlights land on shoulders and hood edges, warm front kicker,
// cool side reflection panels, dim floor bounce) is captured once with
// PMREMGenerator.fromScene(envScene, 0.02) so the curved fastback fenders pick up
// crisp liquid-horizon studio reflections as the camera orbits. No .hdr fetch.
import * as THREE from 'three'

export function buildStudioEnv(renderer) {
  const envScene = new THREE.Scene()
  envScene.background = new THREE.Color(0x030405)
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

  // Studio shell — neutral cool-grey dome so the paint keeps its own colour
  panel(36, 36, [0.15, 0.16, 0.18], [0, 9.6, 0], [Math.PI / 2, 0, 0]) // ceiling
  panel(36, 36, [0.07, 0.074, 0.084], [0, -1.4, 0], [-Math.PI / 2, 0, 0]) // floor bounce
  panel(36, 15, [0.095, 0.1, 0.115], [0, 4.2, -11], [0, 0, 0]) // back wall
  panel(36, 15, [0.12, 0.115, 0.11], [0, 4.2, 11], [0, Math.PI, 0]) // front wall (slightly warm)
  panel(15, 36, [0.085, 0.092, 0.11], [11.5, 4.2, 0], [0, -Math.PI / 2, 0]) // right wall
  panel(15, 36, [0.085, 0.092, 0.11], [-11.5, 4.2, 0], [0, Math.PI / 2, 0]) // left wall

  // Signature long overhead strip tubes, set wide of the body so highlights fall
  // along the shoulder line, hood crease and roof rails rather than mid-door.
  const tubeZ = [-4.5, -2.75, 2.75, 4.5]
  for (const z of tubeZ) {
    panel(24, 0.34, [2.45, 2.5, 2.62], [0, 8.3, z], [Math.PI / 2, 0, 0])
  }
  // Slender bright core tubes just outside the beltline
  for (const z of [-1.55, 1.55]) {
    panel(19, 0.13, [3.5, 3.6, 3.8], [0, 8.45, z], [Math.PI / 2, 0, 0])
  }
  // Cross tubes (along Z) closing the overhead grid ahead of and behind the car
  for (const x of [-6.8, 6.8]) {
    panel(0.18, 10.5, [2.1, 2.2, 2.42], [x, 8.2, 0], [Math.PI / 2, 0, 0])
  }
  // Warm front kicker (low golden light ahead of the nose)
  panel(7.5, 3.6, [2.25, 1.28, 0.62], [10.5, 2.3, 0], [0, -Math.PI / 2, 0])
  panel(5.0, 0.4, [2.9, 1.7, 0.9], [10.2, 6.0, 0], [0, -Math.PI / 2, 0])
  // Cool side reflection panels
  panel(15, 2.6, [0.68, 0.96, 1.4], [0, 2.5, 10.2], [0, Math.PI, 0])
  panel(15, 2.6, [0.42, 0.62, 0.98], [0, 2.5, -10.2], [0, 0, 0])
  // Low horizon glints near the floor on each side
  panel(16, 0.22, [0.72, 0.86, 1.12], [0, 0.75, 8.6], [0, Math.PI, 0])
  panel(16, 0.22, [0.45, 0.58, 0.82], [0, 0.75, -8.6], [0, 0, 0])
  // Rear strip: slim cool light above the tail
  panel(0.28, 8.2, [1.4, 1.52, 1.76], [-10.4, 5.4, 0], [0, Math.PI / 2, 0])
  panel(7.0, 1.6, [0.3, 0.38, 0.52], [-10.4, 1.8, 0], [0, Math.PI / 2, 0])

  const pmrem = new THREE.PMREMGenerator(renderer)
  const rt = pmrem.fromScene(envScene, 0.02, 0.1, 100)
  pmrem.dispose()
  for (const d of disposables) d.dispose()

  return rt
}
