// Solstice Interactive — interactive 3D gallery.

const PROJECTS = [
  {
    id: 'halo',
    name: 'Halo One',
    desc: 'A speaker you can walk around before you buy it. The mesh is the production CAD, simplified to 240k triangles for the browser.',
    tags: ['WebGL', 'Configurator', '2026'],
    note: 'Drag the model to orbit · 60 fps target · 1.1 MB payload',
    shape: 'knot',
    color: 0x5346f5,
    metalness: 0.95,
    roughness: 0.16,
    env: 1.5,
  },
  {
    id: 'northbound',
    name: 'Northbound',
    desc: 'A jacket configurator for a Norwegian outdoor brand. Twelve shells, four zip colours, one scene that runs on the shop floor tablet.',
    tags: ['Configurator', 'Retail', '2025'],
    note: 'Drag the model to orbit · 6,400 combinations · 820 KB payload',
    shape: 'ico',
    color: 0xf0a25f,
    metalness: 0.15,
    roughness: 0.55,
    env: 1,
  },
  {
    id: 'aster',
    name: 'Aster Home',
    desc: 'Furniture placed in a real room, at real scale. The client scans their room, the scene matches the lighting and drops the chair in.',
    tags: ['AR', 'Furniture', '2025'],
    note: 'Drag the model to orbit · AR fallback to stills · 640 KB payload',
    shape: 'box',
    color: 0xc9efd9,
    metalness: 0.05,
    roughness: 0.25,
    env: 1.2,
  },
  {
    id: 'kiln',
    name: 'Kiln 02',
    desc: 'A ceramics viewer where the glaze is a physical material, not a photo. Rotate the bowl and the highlight moves across the rim.',
    tags: ['Materials', 'Craft', '2024'],
    note: 'Drag the model to orbit · clearcoat + transmission · 480 KB payload',
    shape: 'sphere',
    color: 0xe7dac6,
    metalness: 0.02,
    roughness: 0.32,
    env: 1.1,
  },
  {
    id: 'pollen',
    name: 'Pollen Index',
    desc: 'A data sculpture for a seed bank. Each point is a species, plotted by region and year. The wireframe is the readable layer.',
    tags: ['Data', 'Spatial', '2024'],
    note: 'Drag the model to orbit · 12,000 plotted species · 1.4 MB payload',
    shape: 'dodeca',
    color: 0x5346f5,
    metalness: 0.2,
    roughness: 0.4,
    env: 1.2,
    wireframe: true,
  },
  {
    id: 'sable',
    name: 'Sable Twin',
    desc: 'A product twin for a headphones brand. The same model drives the configurator, the launch film and the repair guide.',
    tags: ['Product twin', 'WebGL', '2023'],
    note: 'Drag the model to orbit · one model, three outputs · 1.2 MB payload',
    shape: 'capsule',
    color: 0xdfe2ea,
    metalness: 1,
    roughness: 0.12,
    env: 1.6,
  },
];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function envTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#fdfbf7');
  g.addColorStop(0.45, '#dcd6ef');
  g.addColorStop(0.7, '#c7c1e6');
  g.addColorStop(1, '#5f5a78');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 512);
  const blob = (x, y, r, color, a) => {
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, color);
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.globalAlpha = a;
    ctx.fillStyle = rg;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.globalAlpha = 1;
  };
  blob(230, 110, 220, '#ffffff', 1);
  blob(770, 80, 180, '#fff0d8', 1);
  blob(500, 360, 250, '#b7a9ff', 0.6);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function shadowTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 118);
  g.addColorStop(0, 'rgba(30,26,60,0.4)');
  g.addColorStop(0.6, 'rgba(30,26,60,0.12)');
  g.addColorStop(1, 'rgba(30,26,60,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

async function boot() {
  const canvas = document.getElementById('galleryCanvas');
  if (!canvas) return;
  const wrap = canvas.closest('.gallery-canvas-wrap');
  const items = $$('.gallery-item');
  const nameEl = $('#galName');
  const descEl = $('#galDesc');
  const tagsEl = $('#galTags');
  const noteEl = $('#galNote');
  const countEl = $('#galCount');
  const badgeEl = $('#galBadge');

  let index = 0;

  const paintInfo = () => {
    const p = PROJECTS[index];
    if (nameEl) nameEl.textContent = p.name;
    if (descEl) descEl.textContent = p.desc;
    if (tagsEl) tagsEl.innerHTML = p.tags.map((t) => `<span class="tag">${t}</span>`).join('');
    if (noteEl) noteEl.textContent = p.note;
    if (countEl) countEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
    if (badgeEl) badgeEl.textContent = `Realtime · ${p.name}`;
    items.forEach((item, i) => {
      const on = i === index;
      item.classList.toggle('is-on', on);
      item.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  };

  let THREE;
  try {
    THREE = await import('https://cdn.jsdelivr.net/npm/three@0.166.1/build/three.module.js');
  } catch (err) {
    wrap && wrap.classList.add('is-fallback');
    window.__gallery = { ready: true, mode: 'fallback', select: (i) => { index = i; paintInfo(); } };
    items.forEach((item, i) => item.addEventListener('click', () => { index = i; paintInfo(); }));
    paintInfo();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (err) {
    wrap && wrap.classList.add('is-fallback');
    window.__gallery = { ready: true, mode: 'fallback', select: () => {} };
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  camera.position.set(3.2, 1.35, 8.7);
  camera.lookAt(0, 0.1, 0);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = envTexture(THREE);
  const envRT = pmrem.fromEquirectangular(envTex);
  scene.environment = envRT.texture;
  envTex.dispose();
  pmrem.dispose();

  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 3);
  key.position.set(4, 6, 5);
  const fill = new THREE.DirectionalLight(0x8f86ff, 1.5);
  fill.position.set(-5, 2, 4);
  const rim = new THREE.DirectionalLight(0xf0a25f, 2.2);
  rim.position.set(-2, -1, -5);
  scene.add(key, fill, rim);

  const holder = new THREE.Group();
  scene.add(holder);
  let current = null;
  let spawn = 0;

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 6),
    new THREE.MeshBasicMaterial({ map: shadowTexture(THREE), transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -2;
  scene.add(shadow);

  const ringMat = new THREE.MeshBasicMaterial({ color: 0x5346f5, transparent: true, opacity: 0.28 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.006, 6, 160), ringMat);
  ring.rotation.x = Math.PI / 2.1;
  scene.add(ring);

  function geometryFor(shape) {
    switch (shape) {
      case 'knot':
        return new THREE.TorusKnotGeometry(1.15, 0.36, 180, 32);
      case 'ico':
        return new THREE.IcosahedronGeometry(1.7, 1);
      case 'box':
        return new THREE.BoxGeometry(2.1, 1.4, 1.2, 4, 4, 4);
      case 'sphere':
        return new THREE.SphereGeometry(1.55, 64, 64);
      case 'dodeca':
        return new THREE.DodecahedronGeometry(1.75, 0);
      default:
        return new THREE.CapsuleGeometry(0.9, 1.5, 24, 64);
    }
  }

  function build(i) {
    const p = PROJECTS[i];
    if (current) {
      holder.remove(current);
      current.geometry.dispose();
      if (Array.isArray(current.material)) current.material.forEach((m) => m.dispose());
      else current.material.dispose();
    }
    const geo = geometryFor(p.shape);
    const mat = new THREE.MeshPhysicalMaterial({
      color: p.color,
      metalness: p.metalness,
      roughness: p.roughness,
      envMapIntensity: p.env,
      clearcoat: 0.4,
      clearcoatRoughness: 0.3,
      flatShading: p.shape === 'ico',
      wireframe: !!p.wireframe,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.set(0.2, 0.4, 0);
    holder.add(mesh);
    current = mesh;
    spawn = 0;
    ringMat.color.setHex(p.color);
  }

  let yaw = 0;
  let pitch = 0;
  let targetYaw = 0;
  let targetPitch = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    targetYaw += (e.clientX - lastX) * 0.008;
    targetPitch = Math.max(-0.7, Math.min(0.7, targetPitch + (e.clientY - lastY) * 0.005));
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener('pointerup', () => (dragging = false));

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(1, r.width);
    const h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 520 ? 44 : 34;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);

  function select(i) {
    index = (i + PROJECTS.length) % PROJECTS.length;
    build(index);
    paintInfo();
  }

  items.forEach((item, i) => {
    item.addEventListener('click', () => select(i));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        items[(i + 1) % items.length].focus();
        select(i + 1);
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        items[(i - 1 + items.length) % items.length].focus();
        select(i - 1);
      }
    });
  });

  $('#galPrev') && $('#galPrev').addEventListener('click', () => select(index - 1));
  $('#galNext') && $('#galNext').addEventListener('click', () => select(index + 1));

  let visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => entries.forEach((e) => (visible = e.isIntersecting)), { threshold: 0.02 }).observe(canvas);
  }

  const clock = new THREE.Clock();
  let frames = 0;

  const render = () => {
    requestAnimationFrame(render);
    if (!visible) return;
    const t = clock.getElapsedTime();
    spawn += (1 - spawn) * 0.08;
    yaw += (targetYaw - yaw) * 0.08;
    pitch += (targetPitch - pitch) * 0.08;

    holder.rotation.y = yaw + t * 0.16;
    holder.rotation.x = pitch * 0.5;
    holder.position.y = Math.sin(t * 0.7) * 0.06;
    if (current) {
      current.rotation.x = 0.1 + Math.sin(t * 0.4) * 0.08;
      current.scale.setScalar(0.86 + spawn * 0.14);
    }
    ring.rotation.z = t * 0.12;

    camera.position.y = 1.5 + Math.sin(t * 0.35) * 0.12;
    camera.lookAt(0, 0.1, 0);

    renderer.render(scene, camera);
    frames += 1;
    if (frames === 2) {
      canvas.classList.add('is-live');
      window.__gallery = {
        ready: true,
        mode: 'webgl',
        drawCalls: renderer.info.render.calls,
        get index() {
          return index;
        },
        get count() {
          return PROJECTS.length;
        },
        get project() {
          return PROJECTS[index].id;
        },
        select,
      };
    }
  };

  build(0);
  paintInfo();
  render();
}

boot();
