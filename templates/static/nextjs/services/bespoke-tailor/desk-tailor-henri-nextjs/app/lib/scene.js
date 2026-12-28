// Assembles the whole 3D tailor's cutting table from procedural textures:
// charcoal wool baize, the linen-bound swatch book with six turning cloth swatches,
// heavy nickel shears + chalk block, the manila pattern card + coiled tape measure,
// the brass spool tray + burgundy silk lining, the stamped fitting ticket + pencil,
// and the supporting decor (yardstick, folded remnant, pincushion, horn buttons, chalk marks).
import * as THREE from 'three';
import { LAYOUT, propsLayout } from './layout.js';
import { toTexture, downscale, makeCanvas, roundRect, addGrain, hexA } from './canvas.js';
import * as Table from './texTable.js';
import * as Book from './texBook.js';
import * as Pattern from './texPattern.js';
import * as Spools from './texSpools.js';
import * as Ticket from './texTicket.js';
import { SWATCHES, PALETTE } from '../data/content.js';

const DEG = Math.PI / 180;

function roundedRectShape(w, d, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -d / 2;
  const rr = Math.min(r, w / 2, d / 2);
  s.moveTo(x + rr, y);
  s.lineTo(x + w - rr, y);
  s.quadraticCurveTo(x + w, y, x + w, y + rr);
  s.lineTo(x + w, y + d - rr);
  s.quadraticCurveTo(x + w, y + d, x + w - rr, y + d);
  s.lineTo(x + rr, y + d);
  s.quadraticCurveTo(x, y + d, x, y + d - rr);
  s.lineTo(x, y + rr);
  s.quadraticCurveTo(x, y, x + rr, y);
  return s;
}

// Rounded-rect slab lying flat from y=0 up to y=t.
function slabGeo(w, d, r, t, curveSegments = 8) {
  const g = new THREE.ExtrudeGeometry(roundedRectShape(w, d, r), { depth: t, bevelEnabled: false, curveSegments });
  g.rotateX(-Math.PI / 2);
  return g;
}

function flatPlane(w, d, mat, y = 0) {
  const g = new THREE.PlaneGeometry(w, d);
  g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, mat);
  m.position.y = y;
  m.receiveShadow = true;
  return m;
}

// Invisible-but-raycastable hit volume.
function hitBox(w, h, d, hitName, view) {
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
  );
  m.userData.hit = hitName;
  m.userData.view = view;
  m.renderOrder = -2;
  return m;
}

// Soft studio environment (cool sky gradient + window panel + a warm low bounce) so
// nickel, brass and velvet pick up real reflections instead of going flat.
export function buildEnvironment(renderer) {
  const envScene = new THREE.Scene();
  const sphere = new THREE.SphereGeometry(24, 32, 20);
  const pos = sphere.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const top = new THREE.Color(0xe4eaf2);
  const mid = new THREE.Color(0x4e5763);
  const bot = new THREE.Color(0x111317);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i += 1) {
    const y = pos.getY(i) / 24;
    if (y >= 0) tmp.copy(mid).lerp(top, Math.pow(y, 0.7));
    else tmp.copy(mid).lerp(bot, Math.pow(-y, 0.55));
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }
  sphere.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const sky = new THREE.Mesh(sphere, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }));
  envScene.add(sky);

  const panel = (x, y, z, w, h, color) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  };
  panel(-9, 13, -6, 10, 7, new THREE.Color(3.5, 3.6, 3.9));   // tall showroom window, cool
  panel(11, 8, 5, 7, 5, new THREE.Color(0.9, 0.95, 1.05));
  panel(1, 16, 8, 6, 3, new THREE.Color(0.62, 0.64, 0.68));
  panel(-10, 5, 6, 5, 4, new THREE.Color(0.8, 0.62, 0.45));   // warm shop-light bounce

  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  sphere.dispose();
  return rt.texture;
}

export async function buildScene(renderer) {
  const P = propsLayout(false);

  /* ------------------------------------------------------------- textures */
  const txTable = toTexture(downscale(Table.buildTable(), 0.8), { repeat: true, anisotropy: 8 });
  txTable.repeat.set(7, 7);
  const txChalk = toTexture(Table.buildChalkMarks(), { anisotropy: 4 });
  const txYard = toTexture(Table.buildYardstick(), { anisotropy: 8 });
  const txBrushed = toTexture(Table.buildBrushed(), { data: true });
  txBrushed.wrapS = THREE.RepeatWrapping;
  txBrushed.wrapT = THREE.RepeatWrapping;
  txBrushed.repeat.set(3, 3);
  const txHerringTile = toTexture(Table.buildHerringboneCloth('#3A3F47', '#30343B', 512), { repeat: true, anisotropy: 8 });
  txHerringTile.repeat.set(0.8, 0.8);
  const txHoundTile = toTexture(Table.buildHoundstoothCloth('#22252B', '#C7A43A', 512), { repeat: true, anisotropy: 8 });
  txHoundTile.repeat.set(0.8, 0.8);

  const txCover = toTexture(downscale(Book.buildCover(), 0.72), { anisotropy: 8 });
  const txInner = toTexture(downscale(Book.buildInnerPage(), 0.72), { anisotropy: 8 });
  const txEnd = toTexture(downscale(Book.buildEndpaper(), 0.72), { anisotropy: 8 });
  const txSwFronts = SWATCHES.map((_, i) => toTexture(downscale(Book.buildSwatchFront(i), 0.72), { anisotropy: 8 }));
  const txSwBacks = SWATCHES.map((_, i) => toTexture(downscale(Book.buildSwatchBack(i), 0.6), { anisotropy: 4 }));

  const txPattern = toTexture(downscale(Pattern.buildPatternCard(), 0.86), { anisotropy: 8 });
  const txTape = toTexture(Pattern.buildTape(), { anisotropy: 8 });
  const txTapeTail = toTexture(Pattern.buildTape(), { anisotropy: 4 });
  txTapeTail.wrapS = THREE.RepeatWrapping;
  txTapeTail.repeat.set(2, 1);

  const txThreadBurg = toTexture(Spools.buildThread('#9A3950', '#4E1624'), { anisotropy: 4 });
  const txThreadGold = toTexture(Spools.buildThread('#E3C255', '#7C6018'), { anisotropy: 4 });
  const txThreadSlate = toTexture(Spools.buildThread('#5A636F', '#262B32'), { anisotropy: 4 });
  const txThreadIce = toTexture(Spools.buildThread('#D5DCE4', '#6E7884'), { anisotropy: 4 });
  const txWood = toTexture(Spools.buildWood(), { anisotropy: 4 });
  const txSilk = toTexture(Spools.buildSilkHem(), { anisotropy: 8 });

  const txTicket = toTexture(downscale(Ticket.buildTicket(), 0.86), { anisotropy: 8 });

  /* ------------------------------------------------------------ materials */
  const matTable = new THREE.MeshStandardMaterial({ map: txTable, roughness: 0.97, metalness: 0.0, bumpMap: txTable, bumpScale: 0.4 });
  const matChalkDecal = new THREE.MeshStandardMaterial({
    map: txChalk, transparent: true, depthWrite: false, roughness: 0.98, opacity: 0.9,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  const matClothDark = new THREE.MeshStandardMaterial({ color: 0x23262c, roughness: 0.9 });
  const matCardEdge = new THREE.MeshStandardMaterial({ color: 0xd9dee5, roughness: 0.9 });
  const matGiltEdge = new THREE.MeshStandardMaterial({ color: 0xcabf9d, metalness: 0.55, roughness: 0.42 });
  const matManilaSide = new THREE.MeshStandardMaterial({ color: 0xb1945d, roughness: 0.92 });
  const matNickel = new THREE.MeshStandardMaterial({ color: 0xb8c0c8, metalness: 0.96, roughness: 0.2, bumpMap: txBrushed, bumpScale: 0.06, side: THREE.DoubleSide });
  const matNickelDark = new THREE.MeshStandardMaterial({ color: 0x848d96, metalness: 0.92, roughness: 0.32 });
  const matBrass = new THREE.MeshStandardMaterial({ color: 0xc9a64b, metalness: 0.92, roughness: 0.3, bumpMap: txBrushed, bumpScale: 0.18 });
  const matBrassHi = new THREE.MeshStandardMaterial({ color: 0xdcbb6a, metalness: 0.94, roughness: 0.22 });
  const matBrassDark = new THREE.MeshStandardMaterial({ color: 0x8d6f2e, metalness: 0.9, roughness: 0.42 });
  const matGold = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.28 });
  const matChalk = new THREE.MeshStandardMaterial({ color: 0xeef0f3, roughness: 0.98 });
  const matEbony = new THREE.MeshStandardMaterial({ color: 0x17191d, roughness: 0.42, metalness: 0.05 });
  const matWood = new THREE.MeshStandardMaterial({ map: txWood, roughness: 0.62 });
  const matMapleSide = new THREE.MeshStandardMaterial({ color: 0xa5804c, roughness: 0.62 });
  const matSilk = new THREE.MeshPhysicalMaterial({
    map: txSilk, roughness: 0.36, metalness: 0.04, sheen: 0.55, sheenColor: new THREE.Color(0x9c4359), sheenRoughness: 0.34, side: THREE.DoubleSide,
  });
  const matRibbon = new THREE.MeshStandardMaterial({ color: 0x7a283b, roughness: 0.5, metalness: 0.05 });
  const matPincushion = new THREE.MeshStandardMaterial({ color: 0x2b3038, roughness: 0.98, bumpMap: txTable, bumpScale: 0.5 });
  const matButton = new THREE.MeshStandardMaterial({ color: 0x3a3f47, roughness: 0.38, metalness: 0.06 });
  const matTape = new THREE.MeshStandardMaterial({ map: txTape, roughness: 0.55, metalness: 0.04, emissive: 0x4a3a10, emissiveIntensity: 0.6 });
  const matTapeTail = new THREE.MeshStandardMaterial({ map: txTapeTail, roughness: 0.55, metalness: 0.04, emissive: 0x4a3a10, emissiveIntensity: 0.6 });
  const matPaper = (map, extra = {}) => new THREE.MeshStandardMaterial({ map, roughness: 0.9, metalness: 0.0, ...extra });

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PALETTE.charcoal);
  scene.environment = buildEnvironment(renderer);
  scene.environmentIntensity = 1.0;

  const hitMeshes = [];

  /* ------------------------------------------------------------- the table */
  const tableGeo = new THREE.PlaneGeometry(90, 90);
  tableGeo.rotateX(-Math.PI / 2);
  const table = new THREE.Mesh(tableGeo, matTable);
  table.receiveShadow = true;
  table.name = 'table';
  scene.add(table);

  // tailor's chalk pattern marks, laid on the baize
  const decalL = flatPlane(4.4, 5.5, matChalkDecal, 0.012);
  decalL.receiveShadow = false;
  const decalR = flatPlane(3.6, 4.5, matChalkDecal, 0.012);
  decalR.receiveShadow = false;
  decalR.scale.x = -1;
  scene.add(decalL, decalR);

  /* ------------------------------------------------------------- swatch book */
  const Bk = LAYOUT.book;
  const bookGroup = new THREE.Group();
  bookGroup.position.set(P.book.x, 0, P.book.z);
  bookGroup.rotation.y = P.book.yaw;
  scene.add(bookGroup);

  const baseBoard = new THREE.Mesh(slabGeo(Bk.w, Bk.d, 0.09, Bk.t), matClothDark);
  baseBoard.position.y = 0.006;
  baseBoard.castShadow = true;
  baseBoard.receiveShadow = true;
  bookGroup.add(baseBoard);

  const pageBlock = new THREE.Mesh(slabGeo(Bk.w - 0.16, Bk.d - 0.16, 0.05, 0.22), matGiltEdge);
  pageBlock.position.y = 0.075;
  pageBlock.castShadow = true;
  pageBlock.receiveShadow = true;
  bookGroup.add(pageBlock);

  const innerPage = flatPlane(Bk.w - 0.16, Bk.d - 0.16, matPaper(txInner, { alphaTest: 0, roughness: 0.96 }), 0.2975);
  bookGroup.add(innerPage);

  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, Bk.d - 0.02, 20), matClothDark);
  spine.rotation.x = Math.PI / 2;
  spine.position.set(-Bk.w / 2 + 0.012, 0.2, 0);
  spine.castShadow = true;
  bookGroup.add(spine);
  for (const hz of [-2.1, 2.1]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.122, 0.02, 8, 24), matGold);
    band.position.set(-Bk.w / 2 + 0.012, 0.2, hz);
    bookGroup.add(band);
  }

  // brass rivet that binds the swatch stack
  const rivet = new THREE.Group();
  rivet.position.set(Bk.hingeX, 0.3, Bk.hingeZ);
  const rivetBase = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.055, 24), matBrass);
  rivetBase.position.y = 0.027;
  const rivetCap = new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), matBrassHi);
  rivetCap.position.y = 0.055;
  rivetCap.scale.y = 0.55;
  rivet.add(rivetBase, rivetCap);
  bookGroup.add(rivet);

  // hinged cover
  const coverPivot = new THREE.Group();
  coverPivot.position.set(-Bk.w / 2 + 0.02, 0.485, 0);
  bookGroup.add(coverPivot);
  const coverSlab = new THREE.Mesh(slabGeo(Bk.coverW, Bk.coverD, 0.09, Bk.coverT), [matClothDark, matClothDark]);
  coverSlab.position.set(Bk.coverW / 2 - 0.015, 0.004, 0);
  coverSlab.castShadow = true;
  coverSlab.receiveShadow = true;
  coverPivot.add(coverSlab);
  const coverTop = flatPlane(Bk.coverW - 0.012, Bk.coverD - 0.012, matPaper(txCover, { alphaTest: 0, roughness: 0.82 }), 0.056);
  coverTop.position.x = Bk.coverW / 2 - 0.015;
  coverPivot.add(coverTop);
  const endGeo = new THREE.PlaneGeometry(Bk.coverW - 0.06, Bk.coverD - 0.06);
  endGeo.rotateY(Math.PI);
  endGeo.rotateX(-Math.PI / 2);
  const endpaper = new THREE.Mesh(endGeo, matPaper(txEnd, { alphaTest: 0, roughness: 0.86, side: THREE.DoubleSide }));
  endpaper.position.set(Bk.coverW / 2 - 0.015, 0.0025, 0);
  coverPivot.add(endpaper);
  for (const hz of [-1.9, 1.9]) {
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.42, 14), matBrassHi);
    hinge.rotation.x = Math.PI / 2;
    hinge.position.set(0.01, 0.03, hz);
    hinge.castShadow = true;
    coverPivot.add(hinge);
  }

  // six swatch pages, hinged at the spine edge like leaves of a swatch book
  const swatchPivots = [];
  const swatchMeshes = [];
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0xd4dae2, roughness: 0.9 });
  SWATCHES.forEach((sw, j) => {
    const piv = new THREE.Group();
    piv.position.set(Bk.hingeX, Bk.stackY0 + (SWATCHES.length - 1 - j) * Bk.stackStep, Bk.hingeZ);
    const front = new THREE.MeshStandardMaterial({ map: txSwFronts[j], roughness: 0.9 });
    const back = new THREE.MeshStandardMaterial({ map: txSwBacks[j], roughness: 0.92 });
    const geo = new THREE.BoxGeometry(Bk.swW, Bk.swT, Bk.swD);
    geo.translate(Bk.swW / 2, Bk.swT / 2, 0);
    const mesh = new THREE.Mesh(geo, [edgeMat, edgeMat, front, back, edgeMat, edgeMat]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.hit = 'swatch';
    mesh.userData.index = j;
    mesh.userData.view = 'book';
    piv.add(mesh);
    bookGroup.add(piv);
    swatchPivots.push(piv);
    swatchMeshes.push(mesh);
    hitMeshes.push(mesh);
  });

  const bookHit = hitBox(Bk.w + 0.26, 1.1, Bk.d + 0.26, 'book', 'desk');
  bookHit.position.y = 0.55;
  bookGroup.add(bookHit);
  hitMeshes.push(bookHit);

  /* ---------------------------------------- heavy nickel shears & chalk block */
  const Sh = LAYOUT.shears;
  const shearsGroup = new THREE.Group();
  shearsGroup.position.set(P.shears.x, 0, P.shears.z);
  shearsGroup.rotation.y = P.shears.yaw;
  scene.add(shearsGroup);

  const matBlade = new THREE.MeshStandardMaterial({ color: 0xc4ccd4, metalness: 0.97, roughness: 0.16, bumpMap: txBrushed, bumpScale: 0.05, side: THREE.DoubleSide });

  function makeArm(side) {
    const arm = new THREE.Group();
    // blade: a long tapered shear from the pivot to the point
    const s = new THREE.Shape();
    s.moveTo(0.02, 0.25 * side);
    s.lineTo(1.85, 0.2 * side);
    s.lineTo(2.62, 0.03 * side);
    s.lineTo(1.85, -0.03 * side);
    s.lineTo(0.02, -0.12 * side);
    s.closePath();
    const bg = new THREE.ExtrudeGeometry(s, { depth: 0.062, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 });
    bg.rotateX(Math.PI / 2);
    const blade = new THREE.Mesh(bg, matBlade);
    blade.position.y = 0.07;
    blade.castShadow = true;
    blade.receiveShadow = true;
    arm.add(blade);

    // shank from the pivot out to the bow
    const a = new THREE.Vector3(-0.12, 0, 0.06 * side);
    const b = new THREE.Vector3(-1.42, 0, 0.56 * side);
    const dir = b.clone().sub(a);
    const len = dir.length();
    const shank = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, len, 6, 16), matBlade);
    shank.position.set((a.x + b.x) / 2, 0.035, (a.z + b.z) / 2);
    shank.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    shank.castShadow = true;
    arm.add(shank);

    // bow (finger loop), ebonised and a little elongated
    const bowPivot = new THREE.Group();
    bowPivot.position.set(-1.84, 0.052, 0.62 * side);
    bowPivot.rotation.y = 0.2 * side;
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.085, 12, 44), matEbony);
    bow.rotation.x = Math.PI / 2;
    bow.scale.set(1.2, 1, 1);
    bow.castShadow = true;
    bowPivot.add(bow);
    arm.add(bowPivot);

    if (side === 1) {
      // a burgundy silk ribbon knotted on one bow
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), matRibbon);
      knot.position.set(-1.84, 0.115, 0.62 + 0.34 * 0.9);
      arm.add(knot);
      const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.016, 0.44), matRibbon);
      t1.position.set(-1.95, 0.02, 1.1);
      t1.rotation.y = 0.42;
      const t2 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.016, 0.4), matRibbon);
      t2.position.set(-1.69, 0.02, 1.08);
      t2.rotation.y = -0.3;
      t1.castShadow = true;
      t2.castShadow = true;
      arm.add(t1, t2);
    }
    return arm;
  }

  const armA = makeArm(1);
  const armB = makeArm(-1);
  shearsGroup.add(armA, armB);

  // pivot screw
  const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.17, 28), matBrassDark);
  screw.position.y = 0.085;
  screw.castShadow = true;
  shearsGroup.add(screw);
  const screwCap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 18), matNickelDark);
  screwCap.position.y = 0.182;
  shearsGroup.add(screwCap);
  const screwSlot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.014, 0.024), matEbony);
  screwSlot.position.y = 0.2;
  screwSlot.rotation.y = 0.5;
  shearsGroup.add(screwSlot);

  // tailor's chalk block, sitting just beside the shears
  const chalkGroup = new THREE.Group();
  chalkGroup.position.set(1.36, 0, -0.98);
  chalkGroup.rotation.y = 0.34;
  shearsGroup.add(chalkGroup);
  const chalkMain = new THREE.Mesh(slabGeo(1.05, 0.6, 0.1, 0.4), matChalk);
  chalkMain.castShadow = true;
  chalkMain.receiveShadow = true;
  chalkGroup.add(chalkMain);
  const chalkBevel = new THREE.Mesh(slabGeo(0.86, 0.44, 0.08, 0.05), matChalk);
  chalkBevel.position.set(-0.04, 0.4, 0.02);
  chalkBevel.rotation.y = 0.04;
  chalkBevel.castShadow = true;
  chalkGroup.add(chalkBevel);
  const chalkDust = flatPlane(1.5, 1.0, new THREE.MeshStandardMaterial({ map: txChalk, transparent: true, depthWrite: false, opacity: 0.55, roughness: 1 }), 0.012);
  chalkDust.receiveShadow = false;
  chalkDust.position.set(0.1, 0.012, 0.05);
  chalkGroup.add(chalkDust);

  const shearsHit = hitBox(4.9, 1.1, 2.75, 'shears', 'desk');
  shearsHit.position.set(0.22, 0.55, 0.2);
  shearsGroup.add(shearsHit);
  hitMeshes.push(shearsHit);

  /* --------------------------------------- manila pattern card + tape measure */
  const Pt = LAYOUT.pattern;
  const patternGroup = new THREE.Group();
  patternGroup.position.set(P.pattern.x, 0, P.pattern.z);
  patternGroup.rotation.y = P.pattern.yaw;
  scene.add(patternGroup);

  const card1 = new THREE.Mesh(slabGeo(Pt.w, Pt.d, 0.05, 0.035), matManilaSide);
  card1.position.y = 0.004;
  card1.rotation.y = 0.06;
  card1.castShadow = true;
  card1.receiveShadow = true;
  patternGroup.add(card1);
  const card2 = new THREE.Mesh(slabGeo(Pt.w2, Pt.d2, 0.05, 0.04), matManilaSide);
  card2.position.y = 0.034;
  card2.rotation.y = -0.05;
  card2.castShadow = true;
  card2.receiveShadow = true;
  patternGroup.add(card2);
  const patternTop = flatPlane(Pt.w2 - 0.02, Pt.d2 - 0.02, matPaper(txPattern, { alphaTest: 0, roughness: 0.9 }), 0.0765);
  patternTop.rotation.y = -0.05;
  patternGroup.add(patternTop);

  // coiled yellow tape measure — two flat loops plus a loose tail
  const coilA = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.075, 12, 72), matTape);
  coilA.rotation.x = Math.PI / 2;
  coilA.scale.set(1, 0.55, 1);
  coilA.position.set(0.86, 0.112, 1.14);
  coilA.castShadow = true;
  patternGroup.add(coilA);
  const coilB = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.075, 12, 64), matTape);
  coilB.rotation.x = Math.PI / 2;
  coilB.scale.set(1, 0.55, 1);
  coilB.position.set(0.8, 0.19, 1.08);
  coilB.castShadow = true;
  patternGroup.add(coilB);

  const tailPts = [
    [0.34, 0.09, 1.42], [-0.08, 0.085, 1.72], [-0.66, 0.085, 1.8], [-1.2, 0.085, 1.58],
    [-1.56, 0.085, 1.1], [-1.74, 0.085, 0.52], [-1.62, 0.085, 0.04],
  ].map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const tailCurve = new THREE.CatmullRomCurve3(tailPts);
  const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 90, 0.07, 8, false), matTapeTail);
  tail.scale.y = 0.52;
  tail.castShadow = true;
  patternGroup.add(tail);

  const patternHit = hitBox(3.35, 1.3, 4.1, 'pattern', 'desk');
  patternHit.position.set(0.04, 0.6, 0.1);
  patternGroup.add(patternHit);
  hitMeshes.push(patternHit);

  /* ----------------------------------------- brass spool tray & silk lining */
  const Tr = LAYOUT.tray;
  const spoolsGroup = new THREE.Group();
  spoolsGroup.position.set(P.spools.x, 0, P.spools.z);
  spoolsGroup.rotation.y = P.spools.yaw;
  scene.add(spoolsGroup);

  const trayBase = new THREE.Mesh(new THREE.CylinderGeometry(Tr.r, Tr.r - 0.07, Tr.h, 64), matBrass);
  trayBase.position.y = 0.052;
  trayBase.castShadow = true;
  trayBase.receiveShadow = true;
  spoolsGroup.add(trayBase);
  const trayRim = new THREE.Mesh(new THREE.TorusGeometry(Tr.r - 0.02, 0.06, 12, 72), matBrassHi);
  trayRim.rotation.x = Math.PI / 2;
  trayRim.position.y = 0.112;
  trayRim.castShadow = true;
  spoolsGroup.add(trayRim);
  const trayFloor = new THREE.Mesh(new THREE.CircleGeometry(Tr.r - 0.1, 48), new THREE.MeshStandardMaterial({ color: 0xbb9642, metalness: 0.9, roughness: 0.46, bumpMap: txBrushed, bumpScale: 0.3 }));
  trayFloor.rotation.x = -Math.PI / 2;
  trayFloor.position.y = 0.104;
  trayFloor.receiveShadow = true;
  spoolsGroup.add(trayFloor);

  function makeSpool(x, z, h, threadTex, rot) {
    const g = new THREE.Group();
    g.position.set(x, 0.1, z);
    g.rotation.y = rot;
    const flangeB = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.255, 0.055, 36), matWood);
    flangeB.position.y = 0.028;
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, h, 36), new THREE.MeshStandardMaterial({ map: threadTex, roughness: 0.62, metalness: 0.04 }));
    barrel.position.y = 0.055 + h / 2;
    const flangeT = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.235, 0.055, 36), matWood);
    flangeT.position.y = 0.055 + h + 0.027;
    const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 16), matEbony);
    hole.position.y = 0.055 + h + 0.056;
    [flangeB, barrel, flangeT].forEach((m) => { m.castShadow = true; m.receiveShadow = true; });
    g.add(flangeB, barrel, flangeT, hole);
    return g;
  }
  spoolsGroup.add(makeSpool(-0.46, -0.34, 0.6, txThreadBurg, 0.4));
  spoolsGroup.add(makeSpool(0.32, -0.46, 0.72, txThreadGold, 1.2));
  spoolsGroup.add(makeSpool(-0.16, 0.5, 0.54, txThreadSlate, 2.1));
  spoolsGroup.add(makeSpool(0.54, 0.2, 0.64, txThreadIce, 0.9));

  // burgundy silk lining, draped beside the tray
  const silkGeo = new THREE.PlaneGeometry(2.5, 2.15, 44, 38);
  silkGeo.rotateX(-Math.PI / 2);
  {
    const pos = silkGeo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const dampX = 1 - Math.pow(Math.abs(x) / 1.25, 4);
      const dampZ = 1 - Math.pow(Math.abs(z) / 1.075, 4);
      const w1 = Math.sin(x * 2.1 + z * 1.3 + 0.4) * 0.5;
      const w2 = Math.sin(z * 3.0 - x * 0.9 + 1.1) * 0.36;
      const w3 = Math.sin((x + z) * 4.2) * 0.14;
      pos.setY(i, 0.045 + (w1 + w2 + w3 + 0.5) * 0.045 * Math.max(0, dampX * dampZ));
    }
    silkGeo.computeVertexNormals();
  }
  const silkMesh = new THREE.Mesh(silkGeo, matSilk);
  silkMesh.position.set(1.34, 0.012, 1.02);
  silkMesh.rotation.y = 0.38;
  silkMesh.castShadow = true;
  silkMesh.receiveShadow = true;
  spoolsGroup.add(silkMesh);

  const spoolsHit = hitBox(4.7, 1.3, 4.1, 'spools', 'desk');
  spoolsHit.position.set(0.42, 0.6, 0.36);
  spoolsGroup.add(spoolsHit);
  hitMeshes.push(spoolsHit);

  /* ------------------------------------- stamped fitting ticket & pencil */
  const Tk = LAYOUT.ticket;
  const ticketGroup = new THREE.Group();
  ticketGroup.position.set(P.ticket.x, 0, P.ticket.z);
  ticketGroup.rotation.y = P.ticket.yaw;
  scene.add(ticketGroup);

  const ticketSlab = new THREE.Mesh(slabGeo(Tk.w, Tk.d, 0.04, 0.026), matCardEdge);
  ticketSlab.position.y = 0.004;
  ticketSlab.castShadow = true;
  ticketSlab.receiveShadow = true;
  ticketGroup.add(ticketSlab);
  const ticketTop = flatPlane(Tk.w - 0.01, Tk.d - 0.01, matPaper(txTicket, { alphaTest: 0, roughness: 0.92 }), 0.0335);
  ticketGroup.add(ticketTop);

  // a charcoal pencil resting across the ticket's corner
  const pencilGroup = new THREE.Group();
  pencilGroup.position.set(0.22, 0.05, 0.34);
  pencilGroup.rotation.y = 0.32;
  const pBody = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 2.0, 6), matEbony);
  pBody.rotation.z = Math.PI / 2;
  pBody.castShadow = true;
  const pBand = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.14, 6), matGold);
  pBand.rotation.z = Math.PI / 2;
  pBand.position.x = -0.84;
  const pFerrule = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 12), matBrass);
  pFerrule.rotation.z = Math.PI / 2;
  pFerrule.position.x = -1.04;
  const pCone = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.26, 6), matMapleSide);
  pCone.rotation.z = -Math.PI / 2;
  pCone.position.x = 1.12;
  pCone.castShadow = true;
  const pTip = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.08, 6), matEbony);
  pTip.rotation.z = -Math.PI / 2;
  pTip.position.x = 1.285;
  pencilGroup.add(pBody, pBand, pFerrule, pCone, pTip);
  ticketGroup.add(pencilGroup);

  const ticketHit = hitBox(3.1, 1.0, 2.0, 'ticket', 'desk');
  ticketHit.position.set(0, 0.5, 0.05);
  ticketGroup.add(ticketHit);
  hitMeshes.push(ticketHit);

  /* ------------------------------------------------------------- decor */
  // maple yardstick along the top of the table
  const yardGroup = new THREE.Group();
  yardGroup.position.set(P.yard.x, 0, P.yard.z);
  yardGroup.rotation.y = P.yard.yaw;
  scene.add(yardGroup);
  const yardSlab = new THREE.Mesh(slabGeo(7.2, 0.42, 0.05, 0.055), matMapleSide);
  yardSlab.position.y = 0.004;
  yardSlab.castShadow = true;
  yardSlab.receiveShadow = true;
  yardGroup.add(yardSlab);
  const yardTop = flatPlane(7.19, 0.41, matPaper(txYard, { alphaTest: 0, roughness: 0.6 }), 0.0605);
  yardTop.castShadow = false;
  yardGroup.add(yardTop);

  // folded cloth remnant: slate herringbone under a gold houndstooth
  const remnantGroup = new THREE.Group();
  remnantGroup.position.set(P.remnant.x, 0, P.remnant.z);
  remnantGroup.rotation.y = P.remnant.yaw;
  scene.add(remnantGroup);
  const remA = new THREE.Mesh(slabGeo(2.55, 1.18, 0.05, 0.14), [new THREE.MeshStandardMaterial({ map: txHoundTile, roughness: 0.92 }), matClothDark]);
  remA.position.y = 0.004;
  remA.rotation.y = 0.04;
  remA.castShadow = true;
  remA.receiveShadow = true;
  remnantGroup.add(remA);
  const remB = new THREE.Mesh(slabGeo(2.32, 1.02, 0.05, 0.13), [new THREE.MeshStandardMaterial({ map: txHerringTile, roughness: 0.92 }), matClothDark]);
  remB.position.set(0.06, 0.144, 0.02);
  remB.rotation.y = -0.07;
  remB.castShadow = true;
  remB.receiveShadow = true;
  remnantGroup.add(remB);

  // charcoal wool pincushion with nickel pins
  const pincushionGroup = new THREE.Group();
  pincushionGroup.position.set(P.pincushion.x, 0, P.pincushion.z);
  scene.add(pincushionGroup);
  const pinBase = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.68, 0.09, 44), matWood);
  pinBase.position.y = 0.045;
  pinBase.castShadow = true;
  pinBase.receiveShadow = true;
  pincushionGroup.add(pinBase);
  const pinDome = new THREE.Mesh(new THREE.SphereGeometry(0.6, 36, 20, 0, Math.PI * 2, 0, Math.PI / 2), matPincushion);
  pinDome.scale.set(1, 0.74, 1);
  pinDome.position.y = 0.086;
  pinDome.castShadow = true;
  pinDome.receiveShadow = true;
  pincushionGroup.add(pinDome);
  const pinDefs = [
    [0.16, 0.12, 0.3, 'b'], [-0.2, 0.1, 0.34, 'n'], [0.05, -0.2, 0.28, 'n'], [-0.12, -0.18, 0.36, 'n'],
    [0.3, -0.04, 0.24, 'n'], [-0.3, 0.02, 0.3, 'n'], [0.02, 0.26, 0.2, 'g'],
  ];
  pinDefs.forEach(([x, z, tilt, kind]) => {
    const d = new THREE.Vector3(x * tilt, 1, z * tilt).normalize();
    const len = 0.38 + Math.abs(x) * 0.3;
    const g = new THREE.Group();
    g.position.set(x, 0.3 + (1 - Math.hypot(x, z) * 1.2) * 0.15, z);
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, len, 8), matNickel);
    shaft.position.y = len / 2;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 10), kind === 'b' ? matRibbon : kind === 'g' ? matGold : matNickelDark);
    head.position.y = len;
    shaft.castShadow = true;
    head.castShadow = true;
    g.add(shaft, head);
    pincushionGroup.add(g);
  });

  // horn buttons
  const buttonsGroup = new THREE.Group();
  buttonsGroup.position.set(P.buttons.x, 0, P.buttons.z);
  scene.add(buttonsGroup);
  [[0, 0, 0.2], [0.46, 0.2, 1.4], [-0.08, 0.46, 2.6]].forEach(([bx, bz, rot]) => {
    const b = new THREE.Group();
    b.position.set(bx, 0.012, bz);
    b.rotation.y = rot;
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.05, 30), matButton);
    disc.position.y = 0.025;
    disc.castShadow = true;
    disc.receiveShadow = true;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 30), matButton);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.054;
    b.add(disc, rim);
    for (const [hx, hz] of [[-0.05, -0.05], [0.05, -0.05], [-0.05, 0.05], [0.05, 0.05]]) {
      const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.012, 10), matEbony);
      hole.position.set(hx, 0.052, hz);
      b.add(hole);
    }
    buttonsGroup.add(b);
  });

  /* ------------------------------------------------------------- lights */
  const hemi = new THREE.HemisphereLight(0xe8eef5, 0x23262c, 0.95);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xf3f6fb, 2.35);
  key.position.set(-6.5, 16, -4.5);
  key.target.position.set(0, 0, 0.6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -13;
  key.shadow.camera.right = 13;
  key.shadow.camera.top = 12;
  key.shadow.camera.bottom = -12;
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 40;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  scene.add(key);
  scene.add(key.target);

  const fill = new THREE.DirectionalLight(0xcfd8e6, 0.42);
  fill.position.set(9, 9, 7);
  scene.add(fill);

  const rimLight = new THREE.DirectionalLight(0xe8e2d0, 0.32);
  rimLight.position.set(2, 5, -12);
  scene.add(rimLight);

  const glow = new THREE.PointLight(0xffb066, 0, 13, 2);
  glow.position.set(P.shears.x + 0.4, 3.4, P.shears.z + 0.8);
  scene.add(glow);

  /* ------------------------------------------------------------- result */
  return {
    scene,
    hitMeshes,
    light: { hemi, key, fill, rim: rimLight, glow },
    group: {
      decalL, decalR,
      bookGroup, coverPivot, swatchPivots, rivet,
      shearsGroup, armA, armB, chalkGroup,
      patternGroup, coilA, coilB, tail,
      spoolsGroup, trayBase, silkMesh,
      ticketGroup, pencilGroup,
      yardGroup, remnantGroup, pincushionGroup, buttonsGroup,
    },
    mesh: { swatchMeshes, coverTop, endpaper, innerPage, ticketTop, patternTop, silkMesh },
    data: { swatchCount: SWATCHES.length },
  };
}
