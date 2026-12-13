/* Hesperia Geothermal — background-less cutout drawings
   Sixteen transparent SVG parts: rotors, wellheads, heat exchangers.
   Each returns inline SVG in a 400 x 300 box; no background rect. */

const ns = 'http://www.w3.org/2000/svg';

const p = (d, cls = 'ln') => `<path class="${cls}" d="${d}"/>`;
const c = (cx, cy, r, cls = 'ln') => `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${r}"/>`;
const r = (x, y, w, h, cls = 'ln', rx = 0) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const tip = (x1, y1, x2, y2, cls = 'ln2') => p(`M${x1} ${y1}L${x2} ${y2}`, cls);

function polar(cx, cy, rad, a) {
  return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
}

function bladeRing(cx, cy, r1, r2, count, cls = 'ln2', curve = 0.12) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const [x1, y1] = polar(cx, cy, r1, a);
    const [x2, y2] = polar(cx, cy, r2, a + curve);
    out += p(`M${x1.toFixed(1)} ${y1.toFixed(1)}Q${((x1 + x2) / 2 + curve * 30).toFixed(1)} ${((y1 + y2) / 2 - curve * 30).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, cls);
  }
  return out;
}

function handwheel(cx, cy, rad, cls = 'hot') {
  return `<g class="wheel">${c(cx, cy, rad, cls)}${p(`M${cx} ${cy - rad}v${rad * 2}M${cx - rad} ${cy}h${rad * 2}`, cls)}<circle cx="${cx}" cy="${cy}" r="3" class="hotf"/></g>`;
}

function boltRow(x1, y, x2, step = 11) {
  let out = '';
  for (let x = x1; x <= x2; x += step) out += `<circle cx="${x}" cy="${y}" r="1.4" class="bf"/>`;
  return out;
}

function frame() {
  return `<g class="reg" aria-hidden="true">
    <path d="M14 26v-12h12M374 14h12v12M386 274v12h-12M26 286H14v-12"/>
    <path d="M200 12v6M200 282v6M12 150h6M382 150h6" class="lnf"/>
  </g>`;
}

/* ---------------- rotors ---------------- */
function curtisWheel() {
  let o = c(206, 150, 104, 'ln') + c(206, 150, 98, 'ln2') + c(206, 150, 66, 'ln');
  o += bladeRing(206, 150, 70, 96, 44, 'ln2', 0.06);
  o += bladeRing(206, 150, 34, 62, 30, 'ln2', 0.12);
  o += c(206, 150, 26, 'ln') + c(206, 150, 11, 'fd');
  o += r(52, 142, 60, 16, 'ln', 2) + r(46, 138, 8, 24, 'ln2', 1);
  o += p('M206 46v208', 'lnf') + p('M100 150h214', 'lnf');
  o += p('M206 62a88 88 0 0 1 0 176', 'hot2');
  o += p('M232 150h46', 'cool2');
  return o;
}

function reactionDrum() {
  let o = r(78, 118, 244, 64, 'ln', 6) + r(86, 126, 228, 48, 'ln2', 4);
  for (let i = 0; i < 4; i++) {
    const x = 96 + i * 54;
    for (let b = 0; b < 9; b++) o += p(`M${x + b * 5.4} 128c1.8 12 1.8 32 0 44`, 'ln2');
    o += r(x - 4, 124, 3, 52, 'ln');
  }
  o += p('M86 136h228M86 164h228', 'hot2');
  o += r(40, 142, 40, 16, 'ln', 2) + r(318, 142, 40, 16, 'ln', 2);
  o += c(58, 150, 9, 'ln2') + c(342, 150, 9, 'ln2');
  o += p('M78 112l18-16M78 188l18 16M322 112l-18-16M322 188l-18 16', 'lnf');
  o += r(188, 106, 24, 88, 'ln2', 3);
  return o;
}

function radialInflow() {
  let o = c(200, 150, 100, 'ln') + c(200, 150, 92, 'ln2') + c(200, 150, 30, 'ln');
  let blades = '';
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const a2 = a + 0.55;
    const [x1, y1] = polar(200, 150, 34, a);
    const [x2, y2] = polar(200, 150, 90, a2);
    const [cxp, cyp] = polar(200, 150, 62, a + 0.18);
    blades += p(`M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cxp.toFixed(1)} ${cyp.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, 'ln2');
  }
  o += blades;
  o += c(200, 150, 14, 'fd') + c(200, 150, 14, 'ln');
  o += p('M200 50v-16M200 250v16M100 150H84M300 150h16', 'lnf');
  o += p('M130 80q70-40 140 0', 'hot2');
  o += p('M120 214h60', 'cool');
  o += c(322, 150, 8, 'ln2');
  return o;
}

function teslaStack() {
  let o = r(70, 60, 260, 180, 'ln', 10);
  for (let i = 0; i < 6; i++) {
    const rad = 34 + i * 18;
    o += c(190, 150, rad, i === 0 ? 'ln' : 'ln2');
  }
  o += p('M190 84a66 66 0 1 1-1 0', 'lnf');
  o += p('M190 100a50 50 0 1 0 1 0', 'lnf');
  o += p('M190 116a34 34 0 1 1-1 0', 'lnf');
  o += c(190, 150, 12, 'fd') + c(190, 150, 12, 'ln');
  o += r(236, 90, 54, 14, 'ln', 2) + r(78, 196, 70, 14, 'ln', 2);
  o += p('M190 150h96', 'cool2');
  o += p('M336 150h30M64 150H34', 'ln2');
  o += p('M96 118v-20h40v20', 'ln2');
  o += `<g>${c(300, 70, 7, 'ln2')}${p('M300 63v-6M300 77v6M293 70h-6M307 70h6', 'lnf')}</g>`;
  return o;
}

function lpBladeRing() {
  let o = c(200, 156, 104, 'ln') + c(200, 156, 66, 'ln') + c(200, 156, 58, 'ln2');
  o += bladeRing(200, 156, 66, 100, 30, 'ln2', 0.22);
  o += c(200, 156, 22, 'fd') + c(200, 156, 22, 'ln');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.1;
    const [x, y] = polar(200, 156, 34, a);
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" class="lnf"/>`;
  }
  o += p('M200 52v-22M200 260v18', 'ln2');
  o += p('M96 156H58M342 156h40', 'ln2');
  o += p('M74 214a130 130 0 0 0 252 0', 'ln2');
  o += p('M64 230a140 140 0 0 0 272 0', 'lnf');
  o += p('M126 116a74 74 0 0 1 148 0', 'hot2');
  return o;
}

function integralDisc() {
  let o = c(200, 152, 92, 'ln') + c(200, 152, 84, 'ln2');
  let slots = '';
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const [x1, y1] = polar(200, 152, 84, a);
    const [x2, y2] = polar(200, 152, 96, a);
    slots += p(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, 'ln2');
    const [x3, y3] = polar(200, 152, 96, a + 0.1);
    slots += p(`M${x2.toFixed(1)} ${y2.toFixed(1)}L${x3.toFixed(1)} ${y3.toFixed(1)}`, 'lnf');
  }
  o += slots;
  o += c(200, 152, 30, 'ln') + c(200, 152, 22, 'fd');
  for (let i = 0; i < 8; i++) {
    const [x, y] = polar(200, 152, 54, (i / 8) * Math.PI * 2 + 0.2);
    o += c(x.toFixed(1), y.toFixed(1), 8.5, 'ln2');
  }
  o += r(200, 144, 78, 16, 'ln2', 2) + r(276, 138, 10, 28, 'ln', 1);
  o += p('M200 60a92 92 0 0 1 0 184', 'hot2');
  o += p('M92 152H58M108 92L84 68M300 92l24-24', 'lnf');
  return o;
}

/* ---------------- wellheads ---------------- */
function dualMaster() {
  let o = r(176, 54, 48, 206, 'ln', 3) + r(186, 60, 28, 194, 'fd');
  o += r(158, 84, 84, 14, 'ln', 2) + r(166, 132, 68, 14, 'ln', 2) + r(150, 196, 100, 14, 'ln', 2) + r(140, 236, 120, 16, 'ln', 2);
  o += boltRow(162, 91, 238, 10) + boltRow(170, 139, 230, 10) + boltRow(156, 203, 244, 11) + boltRow(146, 244, 254, 12);
  o += r(168, 104, 64, 26, 'ln', 2) + r(182, 110, 36, 14, 'fd');
  o += p('M168 117h-26M142 108v18', 'ln2') + handwheel(130, 117, 15);
  o += r(168, 168, 64, 24, 'ln', 2) + r(182, 173, 36, 14, 'fd');
  o += p('M232 180h26M258 171v18', 'ln2') + handwheel(270, 180, 13);
  o += r(224, 60, 56, 20, 'ln', 2);
  o += c(292, 112, 10, 'ln2') + p('M292 112l6-5M292 104v-6', 'lnf');
  o += p('M176 70c-14 0-14 14 0 14', 'ln2');
  o += r(160, 252, 80, 22, 'ln', 2);
  o += p('M200 252v14M188 266h24', 'ln2');
  return o;
}

function slantSpool() {
  let o = p('M96 268L196 96', 'ln') + p('M128 276L216 112', 'ln') + p('M96 268L128 276M196 96L216 112', 'ln2');
  o += p('M108 250l24 10M120 228l24 10M170 152l24 10', 'lnf');
  o += r(184, 40, 56, 120, 'ln', 3) + r(194, 46, 36, 108, 'ln2');
  o += r(166, 66, 92, 14, 'ln', 2) + r(166, 128, 92, 14, 'ln', 2);
  o += boltRow(172, 73, 252, 11) + boltRow(172, 135, 252, 11);
  o += r(180, 86, 64, 38, 'ln2', 2) + p('M212 90v30', 'lnf');
  o += p('M244 105h30M274 96v18', 'ln2') + handwheel(286, 105, 13);
  o += r(200, 26, 24, 16, 'ln2', 2);
  o += c(158, 186, 11, 'ln2') + p('M158 186l7-6M158 177v-6', 'lnf');
  o += p('M96 268c-14 6-24 10-40 10', 'ln2');
  o += p('M236 160c20 4 34 4 52-4', 'cool2');
  return o;
}

function compactHead() {
  let o = r(180, 92, 44, 160, 'ln', 3) + r(190, 98, 24, 148, 'fd');
  o += r(160, 110, 84, 16, 'ln', 2) + r(170, 158, 64, 14, 'ln', 2) + r(152, 218, 100, 18, 'ln', 2);
  o += boltRow(166, 118, 238, 11) + boltRow(176, 165, 228, 11) + boltRow(158, 227, 246, 12);
  o += r(168, 126, 68, 26, 'ln', 2) + r(184, 132, 36, 14, 'fd');
  o += p('M236 139h24M260 130v18', 'ln2') + handwheel(272, 139, 12);
  o += r(192, 74, 20, 18, 'ln2', 2) + r(188, 66, 28, 8, 'ln2', 1);
  o += p('M180 182h-24v34', 'ln2') + r(146, 216, 20, 22, 'ln2', 2);
  o += c(154, 176, 9, 'ln2') + p('M154 176l5-4', 'lnf');
  o += p('M202 252v20M190 272h24', 'ln2');
  return o;
}

function instrumentedSpool() {
  let o = r(172, 62, 56, 200, 'ln', 3) + r(184, 68, 32, 188, 'fd');
  o += r(156, 88, 88, 12, 'ln', 2) + r(156, 148, 88, 12, 'ln', 2) + r(150, 196, 100, 14, 'ln', 2) + r(146, 236, 108, 16, 'ln', 2);
  o += boltRow(162, 94, 238, 10) + boltRow(162, 154, 238, 10) + boltRow(156, 203, 244, 11);
  o += r(168, 106, 64, 34, 'ln', 2) + r(180, 112, 40, 22, 'fd');
  o += p('M232 123h22M254 114v18', 'ln2') + handwheel(266, 123, 12);
  o += p('M172 112h-26M146 112h-18', 'ln2') + c(118, 112, 9, 'ln2');
  o += p('M172 164h-30M142 164h-14', 'ln2') + r(110, 156, 18, 16, 'ln2', 1);
  o += p('M172 176h-48v22', 'lnf');
  o += r(60, 92, 34, 26, 'ln2', 2) + p('M94 105h18', 'cool2');
  o += r(60, 170, 34, 26, 'ln2', 2) + p('M94 183h16', 'cool2');
  o += p('M240 108c16-8 26-8 34-16', 'cool2');
  o += p('M200 262v16M188 278h24', 'ln2');
  return o;
}

function reinjectionTree() {
  let o = r(170, 48, 60, 212, 'ln', 3) + r(182, 54, 36, 200, 'fd');
  o += r(148, 76, 104, 16, 'ln', 2) + r(148, 140, 104, 16, 'ln', 2) + r(140, 208, 120, 20, 'ln', 2);
  o += boltRow(154, 84, 246, 12) + boltRow(154, 148, 246, 12) + boltRow(146, 218, 254, 13);
  o += r(160, 94, 80, 30, 'ln', 2) + r(178, 100, 44, 18, 'fd');
  o += p('M160 109H132M132 98v22', 'ln2') + handwheel(120, 109, 15);
  o += r(160, 156, 80, 30, 'ln', 2) + r(178, 162, 44, 18, 'fd');
  o += p('M240 171h28M268 160v22', 'ln2') + handwheel(280, 171, 14);
  o += p('M230 58h52v46h-14', 'ln2') + r(268, 104, 20, 22, 'ln2', 2);
  o += p('M200 228v26M258 228v26', 'ln2');
  o += c(304, 92, 9, 'ln2') + p('M304 92l5-5', 'lnf');
  o += p('M148 120c-16 2-24 8-30 18', 'lnf');
  return o;
}

/* ---------------- heat exchangers ---------------- */
function shellTube() {
  let o = r(76, 104, 236, 96, 'ln', 6) + r(84, 112, 220, 80, 'ln2', 4);
  for (let i = 0; i < 16; i++) {
    const col = i % 8;
    const row = Math.floor(i / 8);
    o += c(104 + col * 12, 132 + row * 26, 4.6, 'ln2');
  }
  o += p('M196 112v80M206 112v80', 'lnf');
  o += p('M96 200v22M292 200v22', 'ln2') + p('M84 222h24M280 222h24', 'ln2');
  o += r(88, 214, 20, 8, 'ln2', 1) + r(288, 214, 20, 8, 'ln2', 1);
  o += r(150, 82, 22, 22, 'ln2', 2) + r(240, 82, 22, 22, 'ln2', 2);
  o += p('M312 152h22M332 142v20', 'ln2') + c(342, 152, 7, 'ln2');
  o += p('M196 112V92M216 112V92', 'cool2');
  o += p('M104 132h-28v-18', 'cool');
  o += p('M160 60h80M160 56v8M240 56v8', 'lnf');
  o += c(160, 60, 2, 'ln2') + c(240, 60, 2, 'ln2');
  return o;
}

function platePack() {
  let o = r(96, 62, 208, 178, 'ln', 3);
  o += r(104, 70, 192, 162, 'ln2', 2);
  let plates = '';
  for (let i = 0; i < 9; i++) {
    const x = 122 + i * 19;
    plates += p(`M${x} 82l12 138`, 'ln2');
  }
  o += plates;
  o += p('M118 78h164M118 224h164', 'ln2');
  o += p('M110 96h-34M110 206h-34', 'ln2') + p('M76 86v20M76 196v20', 'ln2');
  o += p('M300 96h28M300 206h28', 'ln2');
  o += r(120, 50, 12, 12, 'ln2', 1) + r(268, 50, 12, 12, 'ln2', 1);
  o += r(120, 240, 12, 12, 'ln2', 1) + r(268, 240, 12, 12, 'ln2', 1);
  o += p('M174 62V40M226 62V40M174 240v22M226 240v22', 'lnf');
  o += p('M174 40h52M174 262h52', 'lnf');
  o += p('M90 148h-20M90 138v20', 'cool2');
  o += p('M310 148h20M310 138v20', 'hot2');
  return o;
}

function spiralExchanger() {
  let o = c(200, 150, 96, 'ln') + c(200, 150, 88, 'ln2');
  let path1 = '', path2 = '';
  for (let i = 0; i <= 100; i++) {
    const t = i / 100;
    const a = t * Math.PI * 4.4;
    const rad = 12 + t * 72;
    const [x, y] = polar(200, 150, rad, a);
    path1 += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    const [x2, y2] = polar(200, 150, rad, a + Math.PI);
    path2 += (i ? 'L' : 'M') + x2.toFixed(1) + ' ' + y2.toFixed(1);
  }
  o += p(path1, 'cool') + p(path2, 'hot2');
  o += c(200, 150, 12, 'ln2');
  o += r(184, 40, 32, 18, 'ln2', 2) + r(184, 242, 32, 18, 'ln2', 2);
  o += p('M284 96l24-16v-20', 'ln2') + p('M308 60h18', 'ln2');
  o += p('M116 204l-24 16v20', 'ln2') + p('M92 240H74', 'ln2');
  o += p('M200 54V34M200 246v20', 'lnf');
  o += p('M104 150H80M296 150h24', 'lnf');
  return o;
}

function serpentineCoil() {
  let o = r(66, 74, 268, 156, 'ln', 4) + r(74, 82, 252, 140, 'ln2', 2);
  let coil = 'M96 100h196a10 10 0 0 1 0 20H96a10 10 0 0 1 0 20h196a10 10 0 0 1 0 20H96a10 10 0 0 1 0 20h196a10 10 0 0 1 0 20H96a10 10 0 0 1 0 20h196';
  o += p(coil, 'cool');
  for (let i = 0; i < 16; i++) o += p(`M${90 + i * 15} 88v128`, 'lnf');
  o += p('M96 100H66V64h24', 'ln2') + p('M292 220h26v36h-24', 'ln2');
  o += p('M80 74v-18M306 74v-18', 'ln2');
  o += r(74, 44, 12, 12, 'ln2', 1) + r(300, 44, 12, 12, 'ln2', 1);
  o += p('M200 74V52M188 52h24', 'lnf');
  o += `<g>${c(302, 190, 8, 'ln2')}${p('M302 190l5-4', 'lnf')}</g>`;
  return o;
}

function airCooled() {
  let o = p('M74 236L188 82l18 2', 'ln') + p('M326 236L212 82l-18 2', 'ln');
  o += p('M74 236h252', 'ln2') + p('M92 236l100-152M308 236L208 84', 'ln2');
  o += p('M120 206h160M140 162h120M160 120h80', 'lnf');
  o += c(140, 176, 34, 'ln2') + c(260, 176, 34, 'ln2');
  let fans = '';
  for (const [cx, cy] of [[140, 176], [260, 176]]) {
    fans += c(cx, cy, 8, 'ln2') + c(cx, cy, 34, 'ln');
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const [x, y] = polar(cx, cy, 24, a);
      fans += p(`M${cx} ${cy}Q${x} ${y} ${(x + cx) / 2} ${(y + cy) / 2}`, 'ln2');
    }
  }
  o += fans;
  o += p('M200 82V52h48', 'ln2') + r(248, 42, 56, 20, 'ln2', 2);
  o += p('M200 52h-30', 'hot2');
  o += p('M62 236h276', 'ln2');
  o += p('M98 262h64M172 262h64M246 262h64', 'lnf');
  return o;
}

/* ---------------- catalogue ---------------- */
export const PARTS = [
  {
    code: 'R-01', name: 'Curtis two-row wheel', cat: 'rotors', tags: ['HP', 'impulse'],
    spec: 'Ø 1,240 mm · 3,000 rpm', material: 'Forged 12Cr steel', mass: '1.94 t',
    blurb: 'First stage of Unit 3. Two rows of buckets on one wheel take the 142 bar steam off the nozzle bank and drop it to 46 bar before anything else moves.',
    art: curtisWheel
  },
  {
    code: 'R-02', name: 'Reaction drum, 4-stage', cat: 'rotors', tags: ['reaction', 'drum'],
    spec: 'Ø 980 mm · 4 stages', material: '12CrNiMoV', mass: '2.31 t',
    blurb: 'A welded drum with four reaction rows. The pressure falls across the rotor instead of the nozzles, which keeps the blade tips cool at part load.',
    art: reactionDrum
  },
  {
    code: 'R-03', name: 'Radial inflow wheel', cat: 'rotors', tags: ['radial', 'inflow'],
    spec: 'Ø 860 mm · 6,800 rpm', material: 'Ti-6Al-4V', mass: '0.62 t',
    blurb: 'The brine-side expander wheel for the binary loop. Fourteen backswept blades, cast in titanium so the last 12 % of the enthalpy curve does not eat it.',
    art: radialInflow
  },
  {
    code: 'R-04', name: 'Tesla disc stack', cat: 'rotors', tags: ['disc', 'boundary'],
    spec: '6 discs · 0.9 mm gap', material: '316L stainless', mass: '0.41 t',
    blurb: 'Our test stack for low-pressure condensate. Smooth discs, no blades; the boundary layer does the work and the seals stay clean.',
    art: teslaStack
  },
  {
    code: 'R-05', name: 'LP last-stage blade ring', cat: 'rotors', tags: ['LP', 'last stage'],
    spec: 'Ø 2,640 mm · 1,500 rpm', material: 'Ti-6Al-4V', mass: '3.08 t',
    blurb: 'The longest blades we run, and the ones we watch. Thirty twisted blades on a fir-tree root; tip clearance is measured every 500 hours.',
    art: lpBladeRing
  },
  {
    code: 'R-06', name: 'Integral disc rotor', cat: 'rotors', tags: ['integral', 'fir-tree'],
    spec: 'Ø 1,100 mm · 5,100 rpm', material: 'Forged 12Cr steel', mass: '1.47 t',
    blurb: 'Disc and shaft cut from one forging, so there is no keyway to fret. Twenty-eight fir-tree slots around the rim, balanced to 0.4 g·mm.',
    art: integralDisc
  },
  {
    code: 'W-01', name: 'Dual-master wellhead', cat: 'wellheads', tags: ['dual master', '142 bar'],
    spec: '142 bar · 337 °C', material: 'A182 F22', mass: '4.6 t',
    blurb: 'The standard HE string head: two independent master valves, a 13-5/8 in casing flange and a side outlet for the separator. Both masters are tested monthly.',
    art: dualMaster
  },
  {
    code: 'W-02', name: 'Slant entry spool', cat: 'wellheads', tags: ['slant', 'spool'],
    spec: '38° entry · 142 bar', material: 'A182 F22', mass: '2.9 t',
    blurb: 'For the deviated strings. The spool lands at 38° so the drill string can be pulled without moving the head. The bend is the part we inspect most.',
    art: slantSpool
  },
  {
    code: 'W-03', name: 'Compact single-bore head', cat: 'wellheads', tags: ['single bore', 'monobore'],
    spec: '2-9/16 in bore · 100 bar', material: 'A350 LF2', mass: '1.8 t',
    blurb: 'A monobore head for the observation wells. One valve, one gauge, no side outlets: it exists to tell us what the field is doing, not to produce.',
    art: compactHead
  },
  {
    code: 'W-04', name: 'Instrumented expansion spool', cat: 'wellheads', tags: ['instrumented', 'spool'],
    spec: '3 taps · 142 bar', material: 'A182 F22', mass: '3.3 t',
    blurb: 'Fits between the master valves and the flowline. Three taps for pressure, temperature and enthalpy, with the transmitters mounted where a technician can reach them in a storm.',
    art: instrumentedSpool
  },
  {
    code: 'W-05', name: 'Reinjection tree', cat: 'wellheads', tags: ['reinjection', 'tree'],
    spec: '64 bar · 210 °C', material: 'A182 F22', mass: '5.1 t',
    blurb: 'The return head on RI-02. Larger bore than a producer, both valves on the same side, and a bypass so we can switch wells without shutting the header.',
    art: reinjectionTree
  },
  {
    code: 'H-01', name: 'Shell & tube condenser', cat: 'exchangers', tags: ['shell', 'tube'],
    spec: '1,840 m² · 24 bar', material: '316L tubes / CS shell', mass: '38 t',
    blurb: 'Six-pass horizontal condenser after the LP stage. Titanium tubes in a carbon steel shell, 2,140 of them, replaced in pairs on a 40,000-hour cycle.',
    art: shellTube
  },
  {
    code: 'H-02', name: 'Plate pack exchanger', cat: 'exchangers', tags: ['plate', 'compact'],
    spec: '420 m² · 16 bar', material: '316L plates', mass: '6.4 t',
    blurb: 'The brine-to-binary loop exchanger. Nine plate pairs on a bolted frame; it comes apart on the deck for cleaning and goes back together in a morning.',
    art: platePack
  },
  {
    code: 'H-03', name: 'Spiral exchanger', cat: 'exchangers', tags: ['spiral', 'fouling'],
    spec: '260 m² · 10 bar', material: '316L', mass: '3.7 t',
    blurb: 'For the dirty side of the condensate. A single spiral channel has no dead corners, so silica scales in sheets we can wash out instead of packing a tube.',
    art: spiralExchanger
  },
  {
    code: 'H-04', name: 'Serpentine coil bundle', cat: 'exchangers', tags: ['coil', 'condensate'],
    spec: '6 passes · 18 bar', material: 'Duplex 2205', mass: '2.2 t',
    blurb: 'The coil inside the vacuum condenser. Six passes, finned on the air side, duplex tube so the condensate stays clean of iron.',
    art: serpentineCoil
  },
  {
    code: 'H-05', name: 'Air-cooled condenser', cat: 'exchangers', tags: ['air', 'dry'],
    spec: '2 fans · 9.4 MWth', material: 'Aluminium fins', mass: '24 t',
    blurb: 'The dry tower that carries the plant when the cooling water is too warm to help. Two fans, A-frame bundle, and a louvre bank that closes before the frost.',
    art: airCooled
  }
];
