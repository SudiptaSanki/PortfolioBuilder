// Lumen Atelier — procedural photographic studio environment.
// Each look builds a small light-tight studio out of emissive softboxes, strips
// and bounce cards, then PMREMGenerator bakes it into a prefiltered HDRI cube.
// No .hdr file is fetched; every preset is generated on the GPU in ~15 ms.

import * as THREE from 'three';

function rgbColor(arr, mul = 1) {
  return new THREE.Color(arr[0] * mul, arr[1] * mul, arr[2] * mul);
}

export function buildStudioEnvScene(look) {
  const scene = new THREE.Scene();
  const env = look.env;
  const disposables = [];

  const bag = (geometry, material, pos, rot) => {
    disposables.push(geometry, material);
    const m = new THREE.Mesh(geometry, material);
    if (pos) m.position.set(pos[0], pos[1], pos[2]);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    scene.add(m);
    return m;
  };

  const panel = (w, h, rgb, mul, pos, rot) => {
    const g = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      color: rgbColor(rgb, mul),
      side: THREE.DoubleSide,
      toneMapped: false,
      fog: false,
    });
    return bag(g, mat, pos, rot);
  };

  // 1. dark studio dome (slight tint so shadows carry the look's color)
  {
    const g = new THREE.SphereGeometry(42, 28, 16);
    const mat = new THREE.MeshBasicMaterial({
      color: rgbColor(env.dome, 1),
      side: THREE.BackSide,
      toneMapped: false,
      fog: false,
    });
    bag(g, mat);
  }

  // 2. floor bounce disc
  panel(70, 70, env.bounce, 1, [0, -11, 0], [-Math.PI / 2, 0, 0]);

  // 3. overhead key softbox: three nested diffusion layers (halo / mid / core)
  panel(22, 13, env.key, env.key[3] * 0.12, [1.4, 10.5, 1.2], [Math.PI / 2, 0, 0.05]);
  panel(13, 7.6, env.key, env.key[3] * 0.36, [1.4, 10.6, 1.2], [Math.PI / 2, 0, 0.05]);
  panel(8.4, 4.9, env.key, env.key[3] * 1.0, [1.4, 10.7, 1.2], [Math.PI / 2, 0, 0.05]);

  // 4. cool side strip (camera left)
  panel(7.5, 13, env.rim, env.rim[3] * 0.2, [-13.2, 4.6, 3.0], [0, Math.PI / 2, 0]);
  panel(2.3, 11.5, env.rim, env.rim[3] * 1.0, [-12.4, 4.8, 3.0], [0, Math.PI / 2, 0]);

  // 5. warm accent strip (camera right)
  panel(6.5, 12, env.accent, env.accent[3] * 0.2, [13.2, 4.2, -0.4], [0, -Math.PI / 2, 0]);
  panel(1.9, 10.5, env.accent, env.accent[3] * 1.0, [12.4, 4.4, -0.4], [0, -Math.PI / 2, 0]);

  // 6. back horizon wash + crisp strip (gives the cards a rim outline)
  panel(30, 5.4, env.fill, env.fill[3] * 0.5, [0, 4.0, -15], [0, 0, 0]);
  panel(21, 0.9, env.fill, env.fill[3] * 1.3, [0, 3.0, -14.2], [0, 0, 0]);

  // 7. soft front fill behind the camera (keeps art legible when orbiting)
  panel(24, 10, env.fill, env.fill[3] * 0.42, [0, 3.2, 17], [0, Math.PI, 0]);

  // 8. scattered small hard sources: crisp foil glints as cards rotate
  const glints = [
    { az: -1.2, el: 0.62, w: 1.5, h: 3.0, rgb: env.rim, mul: env.rim[3] * 1.6 },
    { az: -0.45, el: 0.86, w: 1.7, h: 2.3, rgb: env.key, mul: env.key[3] * 0.85 },
    { az: 0.32, el: 0.7, w: 1.1, h: 3.4, rgb: env.key, mul: env.key[3] * 0.7 },
    { az: 1.05, el: 0.56, w: 1.4, h: 2.8, rgb: env.accent, mul: env.accent[3] * 1.5 },
    { az: 2.45, el: 0.48, w: 1.8, h: 2.2, rgb: env.rim, mul: env.rim[3] * 1.1 },
    { az: -2.5, el: 0.5, w: 1.8, h: 2.4, rgb: env.accent, mul: env.accent[3] * 1.1 },
    { az: -0.9, el: 0.18, w: 5.0, h: 0.5, rgb: env.key, mul: env.key[3] * 0.55 },
    { az: 0.95, el: 0.2, w: 4.4, h: 0.45, rgb: env.rim, mul: env.rim[3] * 0.7 },
  ];
  glints.forEach((g) => {
    const dist = 13.5;
    const x = Math.sin(g.az) * Math.cos(g.el) * dist;
    const y = Math.sin(g.el) * dist + 2.0;
    const z = Math.cos(g.az) * Math.cos(g.el) * dist;
    const m = panel(g.w, g.h, g.rgb, g.mul, [x, y, z], null);
    m.lookAt(0, 1.5, 0);
  });

  return {
    scene,
    dispose() {
      disposables.forEach((d) => d.dispose && d.dispose());
      scene.clear();
    },
  };
}

export function bakeStudioEnv(renderer, look) {
  const built = buildStudioEnvScene(look);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(built.scene, 0.04, 0.1, 90);
  pmrem.dispose();
  built.dispose();
  return rt;
}
