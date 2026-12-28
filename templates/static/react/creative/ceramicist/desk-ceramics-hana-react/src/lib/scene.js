// Builds the whole glaze workbench out of procedural textures: Raw Clay Slate mat, a wooden
// banding wheel carrying six lathe-thrown vessels with live-swapping glaze materials, a walnut
// glaze test-tile board (reduction & oxidation versions), wire clay cutter & wooden ribs,
// a cloth-bound firing notebook that opens flat, a stamped packing tag with wax seal,
// a water bowl, sponge and a small edition price-card stack.
import * as THREE from 'three';
import { LAYOUT, PALETTE, WHEEL, TILEBOARD, NOTEBOOK, propsLayout, tileCenter } from './layout.js';
import { GLAZES } from '../data/profile.js';
import { toTexture, downscale } from './canvas.js';
import { makeDeskTexture } from './texDesk.js';
import * as Props from './texProps.js';
import { makeVesselGeometry, makeRoundedPlate, makeRibGeometry, makeWaxSeal, makeBowlGeometry, VESSEL_HEIGHTS } from './geometry.js';

const UP = new THREE.Vector3(0, 1, 0);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function rod(a, b, rA, rB, mat, radial = 12) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const g = new THREE.CylinderGeometry(rB, rA, len, radial);
  const m = new THREE.Mesh(g, mat);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(UP, dir.normalize());
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function box(w, h, d, mat) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export const HEAD_TOP = 0.82; // world y of the banding-wheel top surface

export async function buildScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#12100d');
  scene.fog = null;

  const hitMeshes = [];
  const hits = { wheel: [], tiles: [], tools: [], notebook: [], tag: [] };
  const tag = (obj, kind) => {
    obj.traverse((o) => {
      if (o.isMesh) {
        o.userData.hit = kind;
        hitMeshes.push(o);
        hits[kind].push(o);
      }
    });
    return obj;
  };

  /* ------------------------------------------------------------ textures */
  const deskTex = toTexture(downscale(makeDeskTexture(), 0.92), { anisotropy: 8 });
  const walnutTex = toTexture(Props.makeWalnutTex(), { repeat: true, anisotropy: 4 });
  const wheelTopTex = toTexture(Props.makeWheelTopTex(), { anisotropy: 8 });
  const tileTexRed = toTexture(downscale(Props.makeTileBoard('red'), 0.9), { anisotropy: 8 });
  const tileTexOx = toTexture(downscale(Props.makeTileBoard('ox'), 0.9), { anisotropy: 8 });
  const coverTex = toTexture(downscale(Props.makeNotebookCover(), 0.85), { anisotropy: 8 });
  const insideTex = toTexture(downscale(Props.makeNotebookInside(), 0.85), { anisotropy: 8 });
  insideTex.center.set(0.5, 0.5);
  insideTex.rotation = Math.PI;
  const pageTex = {
    exhibitions: toTexture(downscale(Props.makeNotebookPage('exhibitions'), 0.8), { anisotropy: 8 }),
    stockists: toTexture(downscale(Props.makeNotebookPage('stockists'), 0.8), { anisotropy: 8 }),
    press: toTexture(downscale(Props.makeNotebookPage('press'), 0.8), { anisotropy: 8 }),
  };
  const tagTex = toTexture(downscale(Props.makePackingTag(), 0.82), { anisotropy: 8 });
  const smallTagTex = toTexture(Props.makeSmallTag(), { anisotropy: 4 });
  const cardTopTex = toTexture(downscale(Props.makeCardTop(), 0.72), { anisotropy: 8 });
  const firingCardTex = toTexture(Props.makeFiringCardTex(), { anisotropy: 4 });
  const waxTex = toTexture(Props.makeWaxTex(), { anisotropy: 4 });
  const spongeTex = toTexture(Props.makeSpongeTex(), { anisotropy: 4 });
  const glazeTex = [0, 1, 2, 3, 4, 5].map((i) => toTexture(downscale(Props.makeVesselGlaze(i), 0.8), { anisotropy: 8 }));

  /* ----------------------------------------------------------- materials */
  const M = {
    desk: new THREE.MeshStandardMaterial({ map: deskTex, roughness: 0.92, metalness: 0.0 }),
    walnut: new THREE.MeshStandardMaterial({ color: '#d9c4ae', map: walnutTex, roughness: 0.7, metalness: 0.03 }),
    walnutDark: new THREE.MeshStandardMaterial({ color: '#8f7762', map: walnutTex, roughness: 0.78, metalness: 0.03 }),
    walnutLight: new THREE.MeshStandardMaterial({ color: '#eedcc4', map: walnutTex, roughness: 0.64, metalness: 0.03 }),
    steel: new THREE.MeshStandardMaterial({ color: '#a9afb2', roughness: 0.34, metalness: 0.86 }),
    steelWire: new THREE.MeshStandardMaterial({ color: '#c9cdd0', roughness: 0.28, metalness: 0.9 }),
    brass: new THREE.MeshStandardMaterial({ color: '#c2a25f', roughness: 0.36, metalness: 0.8 }),
    stoneware: new THREE.MeshStandardMaterial({ color: '#8d7a66', roughness: 0.9, metalness: 0 }),
    clayDark: new THREE.MeshStandardMaterial({ color: '#5c4d40', roughness: 0.95, metalness: 0 }),
    bisque: new THREE.MeshStandardMaterial({ color: '#cbbda9', roughness: 0.95, metalness: 0 }),
    porcelain: new THREE.MeshStandardMaterial({ color: '#eceeeb', roughness: 0.9, metalness: 0 }),
    cloth: new THREE.MeshStandardMaterial({ color: '#6E2E2A', roughness: 0.92, metalness: 0 }),
    clothEdge: new THREE.MeshStandardMaterial({ color: '#5a2623', roughness: 0.92, metalness: 0 }),
    strap: new THREE.MeshStandardMaterial({ color: '#7D9B91', roughness: 0.8, metalness: 0.02 }),
    wax: new THREE.MeshStandardMaterial({ color: '#6E2A27', roughness: 0.42, metalness: 0.05 }),
    waxTop: new THREE.MeshStandardMaterial({ map: waxTex, roughness: 0.4, metalness: 0.06 }),
    twine: new THREE.MeshStandardMaterial({ color: '#c8b48f', roughness: 0.92 }),
    water: new THREE.MeshPhysicalMaterial({ color: '#5f7f7c', roughness: 0.08, metalness: 0.0, transparent: true, opacity: 0.78, clearcoat: 1, clearcoatRoughness: 0.05 }),
    sponge: new THREE.MeshStandardMaterial({ map: spongeTex, roughness: 0.96 })
  };

  // live-swapping glaze materials for the six vessels
  const glazeMats = VESSELS_GLZ().map((cfg) => new THREE.MeshPhysicalMaterial({
    map: glazeTex[cfg.i],
    roughness: cfg.rough,
    metalness: 0.0,
    clearcoat: cfg.coat,
    clearcoatRoughness: cfg.cr,
    sheen: cfg.sheen || 0,
    sheenColor: new THREE.Color(cfg.sheenColor || '#ffffff'),
    side: THREE.DoubleSide,
    envMapIntensity: 0.5,
  }));

  /* ------------------------------------------------------------- the desk */
  const desk = new THREE.Mesh(new THREE.PlaneGeometry(22.4, 14.9), M.desk);
  desk.rotation.x = -Math.PI / 2;
  desk.receiveShadow = true;
  scene.add(desk);

  /* ------------------------------------------------------- card stack */
  const cards = new THREE.Group();
  {
    const n = 4;
    for (let i = 0; i < n; i += 1) {
      const top = i === n - 1;
      const p = box(1.12, 0.014, 1.52, top ? new THREE.MeshStandardMaterial({ map: cardTopTex, roughness: 0.86 }) : M.porcelain);
      p.position.set(0.02 * i, 0.012 + i * 0.016, -0.015 * i);
      p.rotation.y = 0.03 * i;
      cards.add(p);
    }
  }
  cards.position.set(LAYOUT.cards.x, 0.004, LAYOUT.cards.z);
  cards.rotation.y = LAYOUT.cards.rotY;
  scene.add(cards);

  /* --------------------------------------------------- water bowl & sponge */
  const bowlGroup = new THREE.Group();
  {
    const bowl = new THREE.Mesh(makeBowlGeometry(56), M.stoneware);
    bowl.castShadow = true;
    bowl.receiveShadow = true;
    bowl.position.y = 0.0;
    const water = new THREE.Mesh(new THREE.CircleGeometry(0.735, 48), M.water);
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.44;
    water.receiveShadow = true;
    // clay slip settling in the water — a soft pale disc
    const slime = new THREE.Mesh(new THREE.CircleGeometry(0.5, 36), new THREE.MeshStandardMaterial({ color: '#b9a88f', roughness: 0.9, transparent: true, opacity: 0.42 }));
    slime.rotation.x = -Math.PI / 2;
    slime.position.set(0.08, 0.445, 0.05);
    bowlGroup.add(bowl, water, slime);

    const sponge = box(0.66, 0.2, 0.44, M.sponge);
    sponge.position.set(0.92, 0.11, 0.5);
    sponge.rotation.y = 0.28;
    bowlGroup.add(sponge);
  }
  bowlGroup.position.set(LAYOUT.bowl.x, 0.004, LAYOUT.bowl.z);
  scene.add(bowlGroup);

  /* --------------------------------------- wire clay cutter & wooden ribs */
  const toolsGroup = new THREE.Group();
  {
    // wire cutter: two turned handles bridged by a taut steel wire
    const cutter = new THREE.Group();
    const hA = rod(V3(-0.95, 0.1, -0.52), V3(0.72, 0.1, -0.52), 0.085, 0.085, M.walnutLight, 18);
    const hB = rod(V3(-0.95, 0.1, 0.52), V3(0.72, 0.1, 0.52), 0.085, 0.085, M.walnutLight, 18);
    const knobA = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 12), M.walnutLight);
    knobA.position.set(-0.98, 0.1, -0.52);
    knobA.castShadow = true;
    const knobB = knobA.clone();
    knobB.position.set(-0.98, 0.1, 0.52);
    const ferA = rod(V3(0.6, 0.1, -0.52), V3(0.82, 0.1, -0.52), 0.098, 0.098, M.brass, 18);
    const ferB = rod(V3(0.6, 0.1, 0.52), V3(0.82, 0.1, 0.52), 0.098, 0.098, M.brass, 18);
    const wire = rod(V3(0.72, 0.1, -0.52), V3(0.72, 0.1, 0.52), 0.016, 0.016, M.steelWire, 8);
    cutter.add(hA, hB, knobA, knobB, ferA, ferB, wire);
    cutter.position.set(0.62, 0.0, -0.42);
    cutter.rotation.y = 0.1;
    toolsGroup.add(cutter);

    // two wooden ribs (kidney / teardrop)
    const rib1 = new THREE.Mesh(makeRibGeometry(1.5, 0.7, 0.07), M.walnutLight);
    rib1.castShadow = true;
    rib1.receiveShadow = true;
    rib1.position.set(-0.72, 0.02, 0.62);
    rib1.rotation.y = -0.42;
    const rib2 = new THREE.Mesh(makeRibGeometry(1.2, 0.56, 0.06), M.walnutDark);
    rib2.castShadow = true;
    rib2.position.set(0.62, 0.02, 0.86);
    rib2.rotation.y = 2.3;
    toolsGroup.add(rib1, rib2);

    // trimming loop tool: turned handle + steel loop
    const handle = rod(V3(0, 0.075, 0), V3(1.06, 0.075, 0), 0.07, 0.054, M.walnut, 14);
    const neck = rod(V3(1.06, 0.075, 0), V3(1.34, 0.075, 0), 0.03, 0.026, M.steel, 10);
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 8, 22), M.steel);
    loop.position.set(1.4, 0.075, 0);
    loop.rotation.x = Math.PI / 2;
    loop.scale.set(1.5, 0.85, 1);
    const loopTool = new THREE.Group();
    loopTool.add(handle, neck, loop);
    loopTool.position.set(-1.72, 0.03, 0.06);
    loopTool.rotation.y = 1.02;
    toolsGroup.add(loopTool);
  }
  toolsGroup.position.set(LAYOUT.tools.x, 0.004, LAYOUT.tools.z);
  toolsGroup.rotation.y = LAYOUT.tools.rotY;
  tag(toolsGroup, 'tools');
  scene.add(toolsGroup);

  /* --------------------------------------------- glaze test-tile board */
  const tileGroup = new THREE.Group();
  const tileMat = new THREE.MeshStandardMaterial({ map: tileTexRed, roughness: 0.52, metalness: 0.06 });
  let tileCursor;
  {
    const frame = new THREE.Mesh(makeRoundedPlate(TILEBOARD.w + 0.32, TILEBOARD.d + 0.32, 0.14, 0.055), M.walnutDark);
    frame.position.y = 0.0;
    frame.castShadow = true;
    frame.receiveShadow = true;
    const board = new THREE.Mesh(makeRoundedPlate(TILEBOARD.w, TILEBOARD.d, 0.08, 0.05), [tileMat, M.walnutDark]);
    board.position.y = 0.12;
    board.castShadow = true;
    board.receiveShadow = true;
    tileGroup.add(frame, board);

    // brass corner screws
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const s = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 18), M.brass);
        s.position.set(sx * (TILEBOARD.w / 2 + 0.07), 0.135, sz * (TILEBOARD.d / 2 + 0.07));
        tileGroup.add(s);
      }
    }
    // a little brass label clip at the bottom edge
    const clip = box(0.62, 0.05, 0.14, M.brass);
    clip.position.set(0, 0.135, TILEBOARD.d / 2 + 0.1);
    tileGroup.add(clip);

    // sliding brass selection frame over the chosen tile
    tileCursor = new THREE.Group();
    const fw = 0.76;
    const fh = 0.34;
    const t = 0.03;
    const top = box(fw, 0.022, t, M.brass);
    top.position.set(0, 0, -fh / 2);
    const bot = box(fw, 0.022, t, M.brass);
    bot.position.set(0, 0, fh / 2);
    const lft = box(t, 0.022, fh, M.brass);
    lft.position.set(-fw / 2, 0, 0);
    const rgt = box(t, 0.022, fh, M.brass);
    rgt.position.set(fw / 2, 0, 0);
    tileCursor.add(top, bot, lft, rgt);
    tileCursor.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
    const c0 = tileCenter(0);
    tileCursor.position.set(c0.x, 0.25, c0.z - 0.04);
    tileGroup.add(tileCursor);
  }
  tileGroup.position.set(LAYOUT.tiles.x, 0.004, LAYOUT.tiles.z);
  tileGroup.rotation.y = LAYOUT.tiles.rotY;
  tag(tileGroup, 'tiles');
  // the sliding cursor must not steal picks from the board — remove from pick list
  tileCursor.traverse((o) => {
    if (o.isMesh) {
      const idx = hitMeshes.indexOf(o);
      if (idx >= 0) hitMeshes.splice(idx, 1);
      delete o.userData.hit;
    }
  });
  scene.add(tileGroup);

  /* ------------------------------------- banding wheel + thrown vessels */
  const wheelGroup = new THREE.Group();
  const wheelHead = new THREE.Group();
  const vessels = [];
  const vesselGroup = new THREE.Group();
  {
    // base disc, steel thrust ring, pedestal
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.66, 1.74, 0.12, 64), M.walnutDark);
    base.position.y = 0.06;
    base.castShadow = true;
    base.receiveShadow = true;
    const thrust = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.045, 12, 48), M.steel);
    thrust.rotation.x = Math.PI / 2;
    thrust.position.y = 0.14;
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.46, 0.28, 40), M.walnut);
    pedestal.position.y = 0.27;
    pedestal.castShadow = true;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.04, 10, 40), M.brass);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.16;
    wheelGroup.add(base, thrust, pedestal, collar);

    // rotating head
    const headY = HEAD_TOP - 0.22;
    const head = new THREE.Mesh(new THREE.CylinderGeometry(WHEEL.headR, WHEEL.headR, 0.44, 72), M.walnut);
    head.position.y = headY;
    head.castShadow = true;
    head.receiveShadow = true;
    const lipTop = new THREE.Mesh(new THREE.TorusGeometry(WHEEL.headR - 0.02, 0.055, 10, 72), M.walnut);
    lipTop.rotation.x = Math.PI / 2;
    lipTop.position.y = HEAD_TOP - 0.03;
    const topFace = new THREE.Mesh(new THREE.CircleGeometry(WHEEL.headR - 0.01, 72), new THREE.MeshStandardMaterial({ map: wheelTopTex, roughness: 0.72, metalness: 0.02 }));
    topFace.rotation.x = -Math.PI / 2;
    topFace.position.y = HEAD_TOP + 0.002;
    topFace.receiveShadow = true;
    // brass bat pin so the rotation reads
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.05, 16), M.brass);
    pin.position.set(1.12, HEAD_TOP + 0.03, 0);
    pin.castShadow = true;
    const slipArc = new THREE.Mesh(new THREE.RingGeometry(0.86, 0.98, 48, 1, 0.5, 1.2), new THREE.MeshStandardMaterial({ color: '#7D9B91', roughness: 0.5, transparent: true, opacity: 0.42 }));
    slipArc.rotation.x = -Math.PI / 2;
    slipArc.position.y = HEAD_TOP + 0.004;
    wheelHead.add(head, lipTop, topFace, pin, slipArc);
    wheelHead.position.y = 0;
    wheelGroup.add(wheelHead);

    // vessels sit on the head; the whole group turns with the banding wheel
    vesselGroup.position.y = HEAD_TOP + 0.004;
    for (let i = 0; i < 6; i += 1) {
      const geo = makeVesselGeometry(i, 72);
      const mesh = new THREE.Mesh(geo, glazeMats[i]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.visible = i === 0;
      mesh.userData.vessel = i;
      vesselGroup.add(mesh);
      vessels.push(mesh);
    }
    wheelGroup.add(vesselGroup);
  }
  wheelGroup.position.set(LAYOUT.wheel.x, 0.004, LAYOUT.wheel.z);
  tag(wheelGroup, 'wheel');
  scene.add(wheelGroup);

  /* -------------------------------------------- cloth-bound firing notebook */
  const notebookGroup = new THREE.Group();
  let coverPivot;
  let pageMat;
  {
    const nb = NOTEBOOK;
    const back = box(nb.w + 0.06, 0.045, nb.d + 0.06, M.clothEdge);
    back.position.y = 0.024;
    const pages = box(nb.w - 0.12, nb.pagesT, nb.d - 0.1, M.porcelain);
    pages.position.y = 0.046 + nb.pagesT / 2;
    const edgeL = box(0.012, nb.pagesT - 0.02, nb.d - 0.14, M.porcelain);
    edgeL.position.set(-(nb.w - 0.12) / 2 - 0.004, 0.046 + nb.pagesT / 2, 0);
    pageMat = new THREE.MeshStandardMaterial({ map: pageTex.exhibitions, roughness: 0.93, metalness: 0 });
    const pagePlane = new THREE.Mesh(new THREE.PlaneGeometry(nb.w - 0.14, nb.d - 0.12), pageMat);
    pagePlane.rotation.x = -Math.PI / 2;
    pagePlane.position.y = 0.046 + nb.pagesT + 0.003;
    pagePlane.receiveShadow = true;
    notebookGroup.add(back, pages, edgeL, pagePlane);

    coverPivot = new THREE.Group();
    coverPivot.position.set(-(nb.w + 0.06) / 2, nb.coverPivotY, 0);
    const cover = new THREE.Mesh(
      new THREE.BoxGeometry(nb.w + 0.06, nb.coverT, nb.d + 0.06),
      [M.clothEdge, M.clothEdge, new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.92 }), new THREE.MeshStandardMaterial({ map: insideTex, roughness: 0.92 }), M.clothEdge, M.clothEdge]
    );
    cover.position.set((nb.w + 0.06) / 2, 0, 0);
    cover.castShadow = true;
    cover.receiveShadow = true;
    // celadon elastic strap + ribbon marker
    const strap = box(0.13, 0.012, nb.d + 0.08, M.strap);
    strap.position.set((nb.w + 0.06) / 2 + 0.78, nb.coverT / 2 + 0.008, 0);
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, nb.d + 0.04, 12), M.clothEdge);
    hinge.rotation.x = Math.PI / 2;
    hinge.position.set(0.0, -nb.coverPivotY + 0.06, 0);
    // brass corner protectors on the cover
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cp = box(0.24, 0.02, 0.24, M.brass);
        cp.position.set((nb.w + 0.06) / 2 + sx * ((nb.w + 0.06) / 2 - 0.12), nb.coverT / 2 + 0.006, sz * ((nb.d + 0.06) / 2 - 0.12));
        coverPivot.add(cp);
      }
    }
    coverPivot.add(cover, strap, hinge);
    notebookGroup.add(coverPivot);
    const ribbon = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 1.45), new THREE.MeshStandardMaterial({ color: '#7D9B91', roughness: 0.8, side: THREE.DoubleSide }));
    ribbon.rotation.x = -Math.PI / 2;
    ribbon.position.set(1.13, 0.046 + nb.pagesT + 0.006, 1.72);
    notebookGroup.add(ribbon);
  }
  notebookGroup.position.set(LAYOUT.notebook.x, 0.004, LAYOUT.notebook.z);
  notebookGroup.rotation.y = LAYOUT.notebook.rotY;
  tag(notebookGroup, 'notebook');
  scene.add(notebookGroup);

  /* -------------------------------------------- packing tag & wax seal */
  const tagGroup = new THREE.Group();
  {
    const plate = new THREE.Mesh(
      makeRoundedPlate(2.36, 1.68, 0.1, 0.05),
      [new THREE.MeshStandardMaterial({ map: tagTex, roughness: 0.9 }), M.bisque]
    );
    plate.position.set(-0.2, 0.0, 0.0);
    plate.castShadow = true;
    plate.receiveShadow = true;
    // brass eyelet on the left of the card
    const eyelet = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 10, 26), M.brass);
    eyelet.position.set(-1.16, 0.075, 0.0);
    eyelet.rotation.x = Math.PI / 2;

    // wax seal pressed to the right of the card
    const seal = new THREE.Mesh(makeWaxSeal(0.44, 0.11, 3), M.wax);
    seal.position.set(1.42, 0.06, 0.32);
    seal.castShadow = true;
    seal.receiveShadow = true;
    const sealTop = new THREE.Mesh(new THREE.CircleGeometry(0.33, 36), M.waxTop);
    sealTop.rotation.x = -Math.PI / 2;
    sealTop.position.set(1.39, 0.121, 0.30);
    sealTop.receiveShadow = true;

    // twine: eyelet → loop past the small tag → over to the seal
    const curve = new THREE.CatmullRomCurve3([
      V3(-1.16, 0.06, 0.0), V3(-1.42, 0.05, 0.24), V3(-1.62, 0.045, 0.42), V3(-1.9, 0.045, 0.5), V3(-2.08, 0.04, 0.28), V3(-1.86, 0.045, 0.06),
    ]);
    const twine1 = new THREE.Mesh(new THREE.TubeGeometry(curve, 26, 0.018, 6, false), M.twine);
    twine1.castShadow = true;
    const curve2 = new THREE.CatmullRomCurve3([
      V3(1.0, 0.05, 0.24), V3(1.03, 0.08, 0.37), V3(1.07, 0.06, 0.43), V3(1.15, 0.085, 0.37),
    ]);
    const twine2 = new THREE.Mesh(new THREE.TubeGeometry(curve2, 16, 0.018, 6, false), M.twine);
    twine2.castShadow = true;

    const small = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.56), new THREE.MeshStandardMaterial({ map: smallTagTex, roughness: 0.9, side: THREE.DoubleSide }));
    small.rotation.x = -Math.PI / 2;
    small.rotation.z = 0.18;
    small.position.set(-1.92, 0.022, 0.38);
    small.receiveShadow = true;

    tagGroup.add(plate, eyelet, seal, sealTop, twine1, twine2, small);
  }
  tagGroup.position.set(LAYOUT.tag.x, 0.006, LAYOUT.tag.z);
  tagGroup.rotation.y = LAYOUT.tag.rotY;
  tag(tagGroup, 'tag');
  scene.add(tagGroup);

  /* --------------------------------------------------------------- lights */
  const hemi = new THREE.HemisphereLight(0xe7ece8, 0x35312b, 1.22);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfff5e6, 2.25);
  key.position.set(-7.5, 13.5, 7.0);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -11.5;
  key.shadow.camera.right = 11.5;
  key.shadow.camera.top = 9.5;
  key.shadow.camera.bottom = -9.5;
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 42;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  key.shadow.radius = 3;
  scene.add(key);
  scene.add(key.target);
  key.target.position.set(0, 0, 0);

  const fill = new THREE.DirectionalLight(0xc9dcda, 0.52);
  fill.position.set(9, 7, 8);
  scene.add(fill);
  scene.add(fill.target);
  fill.target.position.set(0, 0, 0);

  const rim = new THREE.DirectionalLight(0xf1e9d8, 0.26);
  rim.position.set(0.5, 5, -11);
  scene.add(rim);
  scene.add(rim.target);
  rim.target.position.set(0, 0, 0);

  // warm kiln ember glow (off in oxidation, breathing in reduction)
  const kilnPoint = new THREE.PointLight(0xff8a3d, 0, 26, 1.5);
  kilnPoint.position.set(2.0, 3.4, -1.4);
  scene.add(kilnPoint);
  const kilnPointB = new THREE.PointLight(0xff6a2a, 0, 18, 1.6);
  kilnPointB.position.set(-4.2, 2.6, 1.0);
  scene.add(kilnPointB);

  scene.updateMatrixWorld(true);

  return {
    scene,
    hitMeshes,
    hits,
    parts: {
      desk, cards, bowlGroup,
      toolsGroup,
      tileGroup, tileMat, tileCursor, tileTexRed, tileTexOx,
      wheelGroup, wheelHead, vesselGroup, vessels, glazeMats,
      notebookGroup, coverPivot, pageMat, pageTex,
      tagGroup,
    },
    lights: { hemi, key, fill, rim, kilnPoint, kilnPointB },
    hl: (() => {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.0, 64), new THREE.MeshBasicMaterial({ color: '#bfd2cc', transparent: true, opacity: 0, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      ring.renderOrder = 1;
      scene.add(ring);
      return ring;
    })(),
  };
}

// physical material presets for the six vessels (order = VESSELS index)
function VESSELS_GLZ() {
  return [
    { i: 0, rough: 0.18, coat: 1.0, cr: 0.08 },              // celadon crackle
    { i: 1, rough: 0.55, coat: 0.28, cr: 0.5, sheen: 0.4, sheenColor: '#ffd9b8' }, // ash shino
    { i: 2, rough: 0.14, coat: 0.9, cr: 0.1 },               // iron tenmoku
    { i: 3, rough: 0.16, coat: 1.0, cr: 0.08 },              // copper oxblood
    { i: 4, rough: 0.22, coat: 0.85, cr: 0.12 },             // cobalt slip
    { i: 5, rough: 0.94, coat: 0.0, cr: 0.9 },               // raw bisque
  ];
}
