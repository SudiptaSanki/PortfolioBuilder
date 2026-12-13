/* Bay three: induction crucible, suspended bell, resonant ring ripples */
import * as THREE from '../vendor/three.module.min.js';

const canvas = document.getElementById('foundry-canvas');
const section = document.getElementById('foundry');

if (canvas && section) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    section.classList.add('foundry--no3d');
    renderer = null;
  }

  if (renderer) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070A0F);
    scene.fog = new THREE.Fog(0x070A0F, 9, 20);

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    camera.position.set(0, 1.3, 6.9);
    camera.lookAt(0.15, 0.05, 0);

    /* --- environment: a cool bay with one warm door --- */
    const ec = document.createElement('canvas');
    ec.width = 64; ec.height = 32;
    const eg = ec.getContext('2d');
    const grad = eg.createLinearGradient(0, 0, 0, 32);
    grad.addColorStop(0, '#C8D9EA');
    grad.addColorStop(0.38, '#39485A');
    grad.addColorStop(0.62, '#131B25');
    grad.addColorStop(1, '#6A441C');
    eg.fillStyle = grad;
    eg.fillRect(0, 0, 64, 32);
    const warm = eg.createRadialGradient(12, 27, 1, 12, 27, 13);
    warm.addColorStop(0, '#FFC978');
    warm.addColorStop(0.5, 'rgba(180,110,40,0.35)');
    warm.addColorStop(1, 'rgba(20,20,20,0)');
    eg.fillStyle = warm;
    eg.fillRect(0, 0, 64, 32);
    const et = new THREE.CanvasTexture(ec);
    et.mapping = THREE.EquirectangularReflectionMapping;
    et.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromEquirectangular(et).texture;

    /* --- world --- */
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(14, 64),
      new THREE.MeshStandardMaterial({ color: 0x0B1016, roughness: 0.94, metalness: 0.12 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.62;
    scene.add(floor);

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(1.6, 48),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.5 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.scale.set(1, 0.55, 1);
    shadow.position.set(0, -1.6, 0.1);
    scene.add(shadow);

    const rings = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const r = 2.4 + i * 1.5;
      const g = new THREE.RingGeometry(r, r + 0.012, 96);
      const m = new THREE.MeshBasicMaterial({ color: 0x1F4A40, transparent: true, opacity: 0.5 - i * 0.12, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(g, m);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = -1.615;
      rings.add(ring);
    }
    scene.add(rings);

    /* --- bell --- */
    const profile = [
      [0.02, 1.38], [0.12, 1.37], [0.20, 1.33], [0.26, 1.24], [0.36, 1.14],
      [0.46, 1.04], [0.51, 0.92], [0.52, 0.80], [0.50, 0.64], [0.47, 0.48],
      [0.45, 0.34], [0.46, 0.20], [0.51, 0.02], [0.60, -0.22], [0.72, -0.54],
      [0.85, -0.84], [0.96, -1.02], [1.04, -1.10],
      [0.965, -1.08], [0.95, -1.00], [0.86, -0.82], [0.72, -0.50],
      [0.60, -0.18], [0.52, 0.05], [0.47, 0.22], [0.45, 0.34], [0.45, 0.48],
      [0.47, 0.64], [0.49, 0.80], [0.48, 0.92], [0.43, 1.04], [0.33, 1.13],
      [0.24, 1.21], [0.13, 1.27], [0.02, 1.28]
    ].map((p) => new THREE.Vector2(p[0], p[1]));

    const bellGroup = new THREE.Group();
    const bellGeo = new THREE.LatheGeometry(profile, 128);
    const bellMat = new THREE.MeshStandardMaterial({
      color: 0xB07A3C, metalness: 1, roughness: 0.33, envMapIntensity: 1.3,
      side: THREE.DoubleSide, emissive: 0xFF7A18, emissiveIntensity: 0
    });
    const bell = new THREE.Mesh(bellGeo, bellMat);
    bellGroup.add(bell);

    const mouth = new THREE.Mesh(
      new THREE.CircleGeometry(0.93, 64),
      new THREE.MeshStandardMaterial({ color: 0x120A04, roughness: 0.85, metalness: 0.35, side: THREE.DoubleSide })
    );
    mouth.rotation.x = -Math.PI / 2;
    mouth.position.y = -1.075;
    bellGroup.add(mouth);

    const lipRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.985, 0.04, 10, 96),
      new THREE.MeshStandardMaterial({ color: 0xC08A48, metalness: 1, roughness: 0.28 })
    );
    lipRing.rotation.x = Math.PI / 2;
    lipRing.position.y = -1.085;
    bellGroup.add(lipRing);

    const loopMat = new THREE.MeshStandardMaterial({ color: 0x8A5E2E, metalness: 1, roughness: 0.4 });
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.4;
      const t = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.017, 8, 18), loopMat);
      t.position.set(Math.cos(a) * 0.2, 1.28, Math.sin(a) * 0.2);
      t.rotation.y = -a;
      bellGroup.add(t);
    }

    const chains = new THREE.Group();
    const chainMat = new THREE.MeshStandardMaterial({ color: 0x95A3B5, metalness: 0.95, roughness: 0.45 });
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.62, 6), chainMat);
      c.position.set(Math.cos(a) * 0.19, 1.66, Math.sin(a) * 0.19);
      chains.add(c);
    }
    bellGroup.add(chains);

    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(2.9, 0.13, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x2A3543, metalness: 0.8, roughness: 0.5 })
    );
    beam.position.y = 2.02;
    const beamGroup = new THREE.Group();
    beamGroup.add(beam);
    scene.add(beamGroup);
    scene.add(bellGroup);

    /* --- crucible --- */
    const crucible = new THREE.Group();
    const vesselGeo = new THREE.LatheGeometry([
      [0.02, 0.02], [0.50, 0.00], [0.53, -0.06], [0.50, -0.44],
      [0.40, -0.72], [0.32, -0.82], [0.28, -0.8], [0.36, -0.62],
      [0.44, -0.34], [0.45, -0.06], [0.02, -0.04]
    ].map((p) => new THREE.Vector2(p[0], p[1])), 64);
    const vessel = new THREE.Mesh(vesselGeo, new THREE.MeshStandardMaterial({
      color: 0x232A34, metalness: 0.85, roughness: 0.52, side: THREE.DoubleSide
    }));
    crucible.add(vessel);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(0.505, 0.035, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0x3A4452, metalness: 0.9, roughness: 0.4 })
    );
    rim.rotation.x = Math.PI / 2;
    crucible.add(rim);

    const coilMat = new THREE.MeshStandardMaterial({ color: 0x5A3A18, emissive: 0xFF7A18, emissiveIntensity: 0.6, metalness: 0.9, roughness: 0.5 });
    for (let i = 0; i < 2; i++) {
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.465 + i * 0.01, 0.022, 8, 48), coilMat);
      coil.rotation.x = Math.PI / 2;
      coil.position.y = -0.24 - i * 0.16;
      crucible.add(coil);
    }
    const rimGlow = new THREE.MeshStandardMaterial({ color: 0x2A1A08, emissive: 0xFFA53C, emissiveIntensity: 1.4, metalness: 0.5, roughness: 0.6 });
    const rimRing = new THREE.Mesh(new THREE.TorusGeometry(0.478, 0.012, 8, 48), rimGlow);
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.y = 0.012;
    crucible.add(rimRing);

    const meltMat = new THREE.MeshStandardMaterial({
      color: 0x2A0F02, emissive: 0xFF8A1E, emissiveIntensity: 2.2, roughness: 0.35, metalness: 0.2
    });
    const melt = new THREE.Mesh(new THREE.CircleGeometry(0.455, 48), meltMat);
    melt.rotation.x = -Math.PI / 2;
    melt.position.y = 0.005;
    crucible.add(melt);

    const lipAnchor = new THREE.Object3D();
    lipAnchor.position.set(0.5, -0.02, 0);
    crucible.add(lipAnchor);

    const cruciblePivot = new THREE.Group();
    cruciblePivot.add(crucible);
    scene.add(cruciblePivot);

    /* --- mould --- */
    const mould = new THREE.Group();
    const mouldRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.84, 0.11, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0x463724, roughness: 0.92, metalness: 0.08 })
    );
    mouldRing.rotation.x = Math.PI / 2;
    mouldRing.position.y = -1.46;
    mould.add(mouldRing);
    const mouldGlowMat = new THREE.MeshStandardMaterial({ color: 0x1A0E03, emissive: 0xFF7A18, emissiveIntensity: 0 });
    const mouldGlow = new THREE.Mesh(new THREE.CircleGeometry(0.78, 48), mouldGlowMat);
    mouldGlow.rotation.x = -Math.PI / 2;
    mouldGlow.position.y = -1.455;
    mould.add(mouldGlow);
    mould.position.set(-1.05, 0, 0.85);
    scene.add(mould);

    /* --- pour stream --- */
    const streamMat = new THREE.MeshStandardMaterial({
      color: 0x4A2004, emissive: 0xFF8A1E, emissiveIntensity: 1.7, roughness: 0.25, metalness: 0.3
    });
    const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.034, 1, 10), streamMat);
    stream.visible = false;
    scene.add(stream);

    /* --- sparks --- */
    const COUNT = 260;
    const positions = new Float32Array(COUNT * 3);
    const vel = new Float32Array(COUNT * 3);
    const life = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3 + 1] = -30;
      life[i] = 0;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const sparkMat = new THREE.PointsMaterial({
      color: 0xFFB25A, size: 0.032, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    sparkGeo.setDrawRange(0, COUNT);
    scene.add(sparks);
    let sparkCursor = 0;

    /* --- ripples --- */
    const ripples = [];
    const rippleGeo = new THREE.RingGeometry(0.97, 1.0, 72);
    for (let i = 0; i < 4; i++) {
      const m = new THREE.MeshBasicMaterial({
        color: i % 2 ? 0x10B981 : 0x7FE3C0, transparent: true, opacity: 0, side: THREE.DoubleSide
      });
      const r = new THREE.Mesh(rippleGeo, m);
      r.rotation.x = -Math.PI / 2;
      r.visible = false;
      scene.add(r);
      ripples.push({ mesh: r, t: 0, live: false });
    }

    /* --- lights --- */
    scene.add(new THREE.HemisphereLight(0xA8C0DA, 0x05080C, 0.5));
    const key = new THREE.DirectionalLight(0xFFE6C6, 2.1);
    key.position.set(3.6, 4.6, 3.4);
    scene.add(key);
    const rimLight = new THREE.DirectionalLight(0x9BE7FF, 1.0);
    rimLight.position.set(-4.2, 2.2, -3.4);
    scene.add(rimLight);
    const foundryGlow = new THREE.PointLight(0xFF9E2C, 2.4, 7, 2);
    scene.add(foundryGlow);
    const coolFill = new THREE.PointLight(0x10B981, 0.9, 8, 2);
    coolFill.position.set(2.4, -0.6, 2.6);
    scene.add(coolFill);

    /* --- layout --- */
    let portrait = false;
    function layout() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      portrait = camera.aspect < 0.9;
      if (portrait) {
        camera.fov = 40;
        camera.position.set(0.2, 1.35, 9.6);
        bellGroup.position.set(0.05, 0.15, 0);
        cruciblePivot.position.set(-0.92, -0.18, 0.2);
        beamGroup.position.set(0.05, 0.15, 0);
        mould.position.set(-0.62, 0, 0.5);
        rings.scale.setScalar(0.8);
      } else {
        camera.fov = 38;
        camera.position.set(0, 1.3, 6.9);
        bellGroup.position.set(0.36, 0.12, 0);
        cruciblePivot.position.set(-2.05, 0.42, 0.15);
        beamGroup.position.set(0.36, 0.12, 0);
        mould.position.set(-1.05, 0, 0.85);
        rings.scale.setScalar(1);
      }
      camera.updateProjectionMatrix();
      camera.lookAt(0.18, 0.15, 0);
      renderer.render(scene, camera);
    }
    layout();
    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(canvas.parentElement);
    window.addEventListener('resize', layout);

    /* --- state --- */
    let progress = 0;
    let bellGlow = 0;
    let pour = 0;
    let sway = 0;
    let swingT = 0;
    let last = performance.now();
    let visible = true;
    let dirty = true;
    let pourToasted = false;
    let filledToasted = false;

    const gaugeValue = document.getElementById('gauge-value');
    const gaugeFill = document.getElementById('gauge-fill');
    const gaugeState = document.getElementById('gauge-state');

    function readScroll() {
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const raw = total > 0 ? -rect.top / total : 0;
      progress = Math.max(0, Math.min(1, raw));
      dirty = true;
    }
    window.addEventListener('scroll', readScroll, { passive: true });
    readScroll();

    function ease(x) { return x * x * (3 - 2 * x); }

    function spawnSparks(count, origin) {
      for (let i = 0; i < count; i++) {
        const idx = sparkCursor % COUNT;
        sparkCursor++;
        positions[idx * 3] = origin.x + (Math.random() - 0.5) * 0.18;
        positions[idx * 3 + 1] = origin.y + (Math.random() - 0.5) * 0.1;
        positions[idx * 3 + 2] = origin.z + (Math.random() - 0.5) * 0.18;
        vel[idx * 3] = (Math.random() - 0.5) * 1.1;
        vel[idx * 3 + 1] = 0.8 + Math.random() * 1.9;
        vel[idx * 3 + 2] = (Math.random() - 0.5) * 1.1;
        life[idx] = 0.7 + Math.random() * 0.9;
      }
    }

    function fireRipples() {
      for (let i = 0; i < ripples.length; i++) {
        const r = ripples[i];
        r.live = true;
        r.t = -i * 0.13;
        r.mesh.visible = true;
        r.mesh.position.set(bellGroup.position.x, bellGroup.position.y - 1.16, bellGroup.position.z);
        r.mesh.scale.setScalar(1);
        r.mesh.material.opacity = 0;
      }
      sway = 0.055;
    }

    window.addEventListener('mb:strike', fireRipples);
    const strikeBtn = document.querySelector('.foundry__controls [data-strike]');
    if (strikeBtn) strikeBtn.addEventListener('click', fireRipples);

    const worldLip = new THREE.Vector3();
    const worldMould = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);

    function update(dt, now) {
      const heat = Math.min(1, progress / 0.62);
      const tilt = ease(Math.max(0, Math.min(1, (progress - 0.52) / 0.2)));
      pour = Math.max(0, Math.min(1, (progress - 0.6) / 0.22));

      /* crucible tilt and stream */
      cruciblePivot.rotation.z = -tilt * 0.62;
      meltMat.emissiveIntensity = 1.6 + heat * 2.6 + tilt * 1.4;
      foundryGlow.position.copy(cruciblePivot.position).add(new THREE.Vector3(0, 0.1, 0));
      foundryGlow.intensity = 1.8 + heat * 4.2 + tilt * 2.4;

      if (pour > 0.03) {
        lipAnchor.getWorldPosition(worldLip);
        worldMould.set(mould.position.x, -1.32, mould.position.z);
        stream.visible = true;
        const mid = worldLip.clone().add(worldMould).multiplyScalar(0.5);
        stream.position.copy(mid);
        const dir = worldMould.clone().sub(worldLip);
        const len = dir.length();
        stream.scale.set(1 + pour * 0.4, Math.max(0.001, len), 1 + pour * 0.4);
        stream.quaternion.setFromUnitVectors(up, dir.normalize());
        streamMat.emissiveIntensity = 1.4 + pour * 1.2;
        if (!reduce && Math.random() < 0.9) spawnSparks(3, worldLip);
      } else {
        stream.visible = false;
      }

      mouldGlowMat.emissiveIntensity = pour * 1.1;

      /* bell heat: cast, then cool */
      bellGlow = pour > 0 ? Math.max(0, pour - Math.max(0, progress - 0.92) * 6) : 0;
      bellMat.emissiveIntensity = bellGlow * 0.32;

      /* sway */
      swingT += dt;
      const swayZ = reduce ? 0 : sway * Math.sin(swingT * 4.2);
      bellGroup.rotation.z = swayZ;
      if (!reduce) sway *= 0.995;

      /* sparks */
      for (let i = 0; i < COUNT; i++) {
        if (life[i] > 0) {
          life[i] -= dt;
          vel[i * 3 + 1] -= 3.2 * dt;
          positions[i * 3] += vel[i * 3] * dt;
          positions[i * 3 + 1] += vel[i * 3 + 1] * dt;
          positions[i * 3 + 2] += vel[i * 3 + 2] * dt;
          if (life[i] <= 0) positions[i * 3 + 1] = -30;
        }
      }
      sparkGeo.attributes.position.needsUpdate = true;
      sparkMat.opacity = 0.45 + pour * 0.5;

      /* ripples */
      for (let i = 0; i < ripples.length; i++) {
        const r = ripples[i];
        if (!r.live) continue;
        r.t += dt;
        if (r.t < 0) { r.mesh.material.opacity = 0; continue; }
        const k = r.t / 1.9;
        if (k >= 1) {
          r.live = false;
          r.mesh.visible = false;
          continue;
        }
        const s = 1 + k * 2.6;
        r.mesh.scale.setScalar(s);
        r.mesh.material.opacity = (1 - k) * 0.55;
      }

      /* camera life */
      const driftX = reduce ? 0 : Math.sin(now * 0.00013) * 0.16;
      camera.position.x = (portrait ? 0.06 : 0) + driftX;
      camera.position.z = (portrait ? 9.6 : 6.9) - progress * (portrait ? 0.6 : 0.45);
      camera.position.y = (portrait ? 1.35 : 1.3) + (reduce ? 0 : Math.sin(now * 0.00021) * 0.05);
      camera.lookAt(0.15, 0.05 - progress * 0.1, 0);

      /* gauge */
      const temp = Math.round(20 + 1130 * Math.min(1, progress / 0.62));
      if (gaugeValue) gaugeValue.textContent = String(temp);
      if (gaugeFill) gaugeFill.style.width = Math.max(1.7, (temp - 20) / 1130 * 100) + '%';
      if (gaugeState) {
        gaugeState.textContent = progress < 0.12 ? 'Cold charge'
          : progress < 0.42 ? 'Induction coil on'
            : progress < 0.56 ? 'Holding 1,150 °C'
              : progress < 0.66 ? 'Tilting the crucible'
                : progress < 0.9 ? 'Pouring' : 'Mould filled';
      }
      if (progress > 0.62 && !pourToasted) {
        pourToasted = true;
        if (window.MBToast) window.MBToast('Pour started', '1,150 °C · stream 38 mm · mould at 180 °C', 'amber');
      }
      if (progress > 0.9 && !filledToasted) {
        filledToasted = true;
        fireRipples();
        if (window.MBToast) window.MBToast('Mould filled', 'Bay three logged · cooling begins');
      }
      if (progress < 0.5) {
        pourToasted = false;
        filledToasted = false;
      }
    }

    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (reduce && !dirty) return;
      update(dt, now);
      renderer.render(scene, camera);
      dirty = false;
    }
    requestAnimationFrame(frame);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        dirty = true;
      }, { threshold: 0.01 }).observe(section);
    }
    document.addEventListener('visibilitychange', function () { dirty = true; });
  }
}
