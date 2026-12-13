/* Kaze Sound Lab — module catalogue */
import { $, $$, on, toast, initShell, wireDialog, openDialog, closeDialog, prefersReduced } from './site.js';

initShell();

const TYPE_LABEL = { vco: 'Oscillator', filter: 'Filter', env: 'Envelope', spatial: 'Spatial', util: 'Utility' };
const TYPE_SHORT = { vco: 'VCO', filter: 'Filter', env: 'Envelope', spatial: 'Spatial', util: 'Utility' };

const GLYPH = {
  vco: '<path d="M0 9c3-8 6-8 9 0s6 8 9 0 6-8 9 0" stroke-linecap="round"/>',
  filter: '<path d="M1 4h10c3 0 4 11 7 11h14" stroke-linecap="round"/><path d="M1 4h10" opacity=".4"/>',
  env: '<path d="M0 16V6h6l4 8h5V9h18" stroke-linejoin="round"/>',
  spatial: '<circle cx="17" cy="9" r="6.4"/><circle cx="17" cy="9" r="1.4" fill="currentColor" stroke="none"/><path d="M17 1v3M17 14v3M9 9h2M23 9h2" stroke-linecap="round"/>',
  util: '<path d="M0 13V5h8v8h9V5h9v8h7" stroke-linejoin="round"/>'
};

const DATA = [
  { id:'vco-2', code:'VCO-2', name:'Nagi', type:'vco', hp:18, hi:20, hpw:0.8, price:64000, knobs:[['Freq',-52],['Fine',-18],['FM',34],['Shape',-8]], jacks:['Sine','Tri','FM','Sync','1V/Oct'], blurb:'Triangle core with an octave switch. Fine tune is a 14-turn trim, so pitch holds after a van ride.' },
  { id:'vco-1', code:'VCO-1', name:'Kumo', type:'vco', hp:12, hi:16, hpw:0.6, price:48000, knobs:[['Freq',-46],['Fine',-12],['PWM',24]], jacks:['Saw','Sub','PW','1V/Oct'], blurb:'Saw core and a sub one octave down. Tracks four octaves without a drift.' },
  { id:'co-3', code:'CO-3', name:'Ryu', type:'vco', hp:22, hi:18, hpw:1.2, price:92000, knobs:[['Freq',-50],['Ratio',12],['Fold',38],['Cross',-20]], jacks:['Out','Fold','Mod','Sync'], blurb:'Two cores, a folder and cross modulation on one panel. Loud when you want it.' },
  { id:'wt-2', code:'WT-2', name:'Kasumi', type:'vco', hp:16, hi:20, hpw:1.0, price:74000, knobs:[['Bank',-34],['Tune',-8],['Scan',44]], jacks:['Out','Scan','1V/Oct','Trig'], blurb:'Sixty-four tables and a slow bank scan. No screen, no menu, one bank knob.' },
  { id:'ns-1', code:'NS-1', name:'Yuki', type:'vco', hp:8, hi:22, hpw:0.5, price:26000, knobs:[['Colour',18],['Level',-22]], jacks:['White','Pink','Red'], blurb:'White, pink and a filtered red. The red output is the one to patch into a field recorder.' },
  { id:'vco-6', code:'VCO-6', name:'Hoshi', type:'vco', hp:14, hi:24, hpw:0.9, price:56000, knobs:[['Spread',28],['Tune',-16],['Phase',-40]], jacks:['A','B','C','D'], blurb:'Six sine phases with a spread control. Built for drones and slow chords.' },
  { id:'dco-2', code:'DCO-2', name:'Nami', type:'vco', hp:12, hi:18, hpw:0.7, price:52000, knobs:[['Freq',-44],['Fine',-6],['Shape',30]], jacks:['Out','Sub','FM'], blurb:'Digitally clocked, analogue output. Stays in tune at 96 kHz.' },
  { id:'osc-4', code:'OSC-4', name:'Tsuki', type:'vco', hp:20, hi:20, hpw:1.1, price:82000, knobs:[['Tune',-28],['Chord',22],['Detune',-2],['Level',14]], jacks:['Out','Chord','Gate','1V/Oct'], blurb:'Four oscillators with chord memory. Store four intervals and recall them with a gate.' },

  { id:'tf-4', code:'TF-4', name:'Tide', type:'filter', hp:14, hi:16, hpw:3.2, price:58000, knobs:[['Cutoff',38],['Reso',-14],['Morph',52],['Drive',6]], jacks:['LP','BP','HP','CV','In'], blurb:'Low, band and high pass at once. Resonance stays musical past the usual howl.' },
  { id:'lpg-2', code:'LPG-2', name:'Hana', type:'filter', hp:10, hi:12, hpw:2.0, price:44000, knobs:[['Level',-18],['Decay',26],['Colour',-6]], jacks:['In','Strike','Out'], blurb:'Low-pass gate with a vactrol that opens slowly. Percussion with a tail.' },
  { id:'svf-1', code:'SVF-1', name:'Sora', type:'filter', hp:8, hi:18, hpw:2.4, price:38000, knobs:[['Cutoff',32],['Reso',-24],['CV',12]], jacks:['LP','BP','HP','CV'], blurb:'Twelve dB state variable, clean resonance, no colour until you drive it.' },
  { id:'bq-4', code:'BQ-4', name:'Mori', type:'filter', hp:12, hi:14, hpw:3.6, price:46000, knobs:[['Cutoff',40],['Width',-10],['Link',18]], jacks:['L','R','CV','In'], blurb:'Two biquads, linked or split. Stereo filtering without a second module.' },
  { id:'fb-2', code:'FB-2', name:'Ishi', type:'filter', hp:10, hi:10, hpw:1.6, price:42000, knobs:[['Band A',-30],['Band B',8],['Trim',30]], jacks:['In','Out','Send'], blurb:'Six fixed bands with no voltage control. A tone shaper, not a sweep.' },
  { id:'hp-3', code:'HP-3', name:'Kawa', type:'filter', hp:8, hi:20, hpw:4.0, price:34000, knobs:[['Cutoff',24],['Reso',-16]], jacks:['In','HP','CV'], blurb:'Twenty-four dB high pass with a soft knee. Cuts the room out of a field recording.' },
  { id:'tr-2', code:'TR-2', name:'Kaze', type:'filter', hp:6, hi:22, hpw:1.4, price:24000, knobs:[['Tilt',-4]], jacks:['In','Out'], blurb:'One knob from dark to bright. The first module in most of our racks.' },

  { id:'env-8', code:'ENV-8', name:'Shizuku', type:'env', hp:10, hi:6, hpw:0.4, price:42000, knobs:[['Time',-22],['Curve',18],['Loop',-44],['Level',10]], jacks:['Gate','Trig','Out','Inv','Loop'], blurb:'Eight stages you draw by hand, then loop from any point.' },
  { id:'ad-2', code:'AD-2', name:'Take', type:'env', hp:6, hi:5, hpw:0.3, price:22000, knobs:[['Attack',-36],['Decay',22]], jacks:['Gate','Out'], blurb:'Snappy AD with a log or linear switch. Forty years of drum machines in 6 HP.' },
  { id:'adsr-4', code:'ADSR-4', name:'Matsu', type:'env', hp:8, hi:6, hpw:0.4, price:32000, knobs:[['A',-42],['D',-16],['S',20],['R',44]], jacks:['Gate','Out','Inv'], blurb:'Four stages and a release that runs to forty seconds. For pads and long tails.' },
  { id:'fn-3', code:'FN-3', name:'Oto', type:'env', hp:10, hi:8, hpw:0.4, price:40000, knobs:[['Rise',-28],['Fall',24],['Shape',-2]], jacks:['Trig','Out','EOC'], blurb:'Rise and fall, loops as an LFO. The switch between one shot and cycle is a button.' },
  { id:'seq-8', code:'SEQ-8', name:'Sakura', type:'env', hp:16, hi:4, hpw:0.2, price:68000, knobs:[['Rate',-18],['Gate',22],['Steps',40]], jacks:['Clock','CV','Gate','Reset'], blurb:'Eight steps, two rows, ratchets per step. Saves to a card.' },

  { id:'sp-1', code:'SP-1', name:'Field', type:'spatial', hp:16, hi:12, hpw:1.0, price:78000, knobs:[['Azimuth',62],['Distance',-26],['Room',20],['Width',-6]], jacks:['FL','FR','RL','RR','In'], blurb:'Room-model panner with four speaker outs. Shows distance in metres.' },
  { id:'pan-4', code:'PAN-4', name:'Orbit', type:'spatial', hp:8, hi:12, hpw:0.8, price:36000, knobs:[['Speed',44],['Depth',-12],['Shape',28],['Gain',2]], jacks:['X','Y','In','Shape'], blurb:'Joystick panner with an orbit speed. Let go and it keeps circling.' },
  { id:'sp-2', code:'SP-2', name:'Hikari', type:'spatial', hp:12, hi:10, hpw:0.9, price:58000, knobs:[['Width',30],['Mono',-20],['Tilt',8]], jacks:['L','R','In'], blurb:'Stereo widener that folds back to mono without a hole in the middle.' },
  { id:'sp-3', code:'SP-3', name:'Umi', type:'spatial', hp:14, hi:11, hpw:1.2, price:62000, knobs:[['Depth',40],['Height',-14],['Spread',18]], jacks:['1','2','3','4','In'], blurb:'Eight-channel distance panner for installations and small halls.' },
  { id:'vb-1', code:'VB-1', name:'Tori', type:'spatial', hp:10, hi:14, hpw:0.7, price:48000, knobs:[['Elevation',-34],['Height',26],['Level',-4]], jacks:['Top','Mid','Low','In'], blurb:'Vertical panning for height arrays. Four outs, one elevation control.' },
  { id:'sp-5', code:'SP-5', name:'Yugiri', type:'spatial', hp:18, hi:18, hpw:1.0, price:88000, knobs:[['Order',-24],['Rotate',36],['Tilt',-8]], jacks:['W','X','Y','Z','B-format'], blurb:'Ambisonic encoder, first to third order. B-format out on a DB25.' },

  { id:'vca-6', code:'VCA-6', name:'Kiri', type:'util', hp:12, hi:30, hpw:0.3, price:46000, knobs:[['Ch 1',-30],['Ch 2',12],['Ch 3',40],['Mix',-4]], jacks:['In 1','In 2','CV','Mix','Out'], blurb:'Four clean VCAs and a mix out. Exponential response, nothing clips.' },
  { id:'mix-8', code:'MIX-8', name:'Ne', type:'util', hp:16, hi:30, hpw:0.3, price:52000, knobs:[['Ch 1',-16],['Ch 4',10],['Master',30],['Phones',-6]], jacks:['1','2','3','4','L','R'], blurb:'Eight-channel summing with a stereo bus and a headphone amp.' },
  { id:'lfo-4', code:'LFO-4', name:'Ao', type:'util', hp:8, hi:1, hpw:0.9, price:28000, knobs:[['Rate',-38],['Depth',18],['Shape',44]], jacks:['A','B','C','D'], blurb:'Four LFOs, free or synced. Each channel keeps its own shape.' },
  { id:'clk-2', code:'CLK-2', name:'Gin', type:'util', hp:6, hi:2, hpw:0.2, price:24000, knobs:[['Rate',12],['Swing',-20]], jacks:['Clock','Reset','Div'], blurb:'Master clock and divider from 1 to 24 ppqn. One button, no menu.' },
  { id:'midi-1', code:'MIDI-1', name:'Tetsu', type:'util', hp:10, hi:12, hpw:0.3, price:38000, knobs:[['Voice',-10],['Glide',16]], jacks:['CV 1','CV 2','Gate','Clock'], blurb:'USB MIDI to CV with four voice outputs and a clock thru.' },
  { id:'sh-2', code:'S&H-2', name:'Kuro', type:'util', hp:6, hi:8, hpw:0.4, price:22000, knobs:[['Slew',-18],['Level',22]], jacks:['In','Trig','Out','Noise'], blurb:'Sample and hold with noise and a slew. The wobble module.' },
  { id:'att-4', code:'ATT-4', name:'Shiro', type:'util', hp:6, hi:30, hpw:0.2, price:18000, knobs:[['1',-24],['2',6],['3',30],['4',-2]], jacks:['In 1','In 2','Out 1','Out 2'], blurb:'Four attenuverters in 6 HP. Every rack needs a row of them.' },
  { id:'psu-3', code:'PSU-3', name:'Kin', type:'util', hp:12, hi:30, hpw:0.1, price:36000, knobs:[['Volts',-4],['Limit',18]], jacks:['+12','-12','+5','GND'], blurb:'Linear supply, three amps on +12 V. Quiet enough to sit in the chamber.' }
];

const state = { type: 'all', cutoff: 0, hpw: 0, page: 1, per: 9 };
const grid = $('[data-grid]');
const pager = $('[data-pager]');
const pagerStatus = $('[data-pager-status]');
const listCount = $('[data-list-count]');
const filterCount = $('[data-filter-count]');
const cutoff = $('[data-cutoff]');
const hpw = $('[data-hpw]');
const sheet = $('[data-sheet]') || document.getElementById('patch-sheet');
wireDialog(sheet);

function matches(m) {
  if (state.type !== 'all' && m.type !== state.type) return false;
  if (state.cutoff > 0 && m.hi < state.cutoff) return false;
  if (state.hpw > 0 && m.hpw < state.hpw) return false;
  return true;
}
function result() { return DATA.filter(matches); }
function pages(total) { return Math.max(1, Math.ceil(total / state.per)); }

function skeleton(n = 6) {
  return Array.from({ length: n }, () => `
    <article class="mod-card skel" aria-hidden="true">
      <div class="mc-top"><span class="sk sk-glyph"></span><span class="sk" style="width:44px;height:9px"></span></div>
      <div class="sk sk-name"></div>
      <div class="sk sk-line" style="width:90%"></div>
      <div class="sk sk-line" style="width:74%"></div>
      <div class="sk-spec"><span></span><span></span><span></span></div>
      <div class="sk-foot"><span></span><span></span></div>
    </article>`).join('');
}

function card(m) {
  const wide = m.hp >= 16 ? 'Wide' : 'Slim';
  return `
  <article class="mod-card" data-card="${m.id}">
    <div class="mc-top">
      <span class="mc-code">${m.code} / ${String(DATA.indexOf(m) + 1).padStart(2, '0')}</span>
      <svg class="mc-glyph" viewBox="0 0 34 18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2">${GLYPH[m.type]}</svg>
    </div>
    <h3 class="mc-name">${m.name}</h3>
    <span class="mc-type">${TYPE_LABEL[m.type]}</span>
    <p class="mc-blurb">${m.blurb}</p>
    <dl class="mc-specs">
      <div><dt>Width</dt><dd>${m.hp} HP</dd></div>
      <div><dt>Reach</dt><dd>${m.hi} kHz</dd></div>
      <div><dt>HP</dt><dd>${m.hpw.toFixed(1)} oct</dd></div>
    </dl>
    <div class="mc-foot">
      <span class="mc-price">${'¥' + m.price.toLocaleString('en-US')}</span>
      <button class="mc-sheet" type="button" data-sheet-open="${m.id}" aria-label="Open patch sheet for ${m.code} ${m.name}">Patch sheet</button>
    </div>
  </article>`;
}

function emptyState() {
  return `
  <div class="empty" data-empty>
    <svg viewBox="0 0 140 88" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
      <path d="M18 70c0-26 14-40 36-40 20 0 30 12 30 26 0 12-8 20-18 20-8 0-14-5-14-12 0-6 4-10 10-10"/>
      <circle cx="18" cy="70" r="5.5" stroke-dasharray="2 3"/>
      <path d="M96 30l16-10M100 40l18-2M92 20l8-16"/>
      <circle cx="122" cy="18" r="2.4" fill="currentColor" stroke="none"/>
    </svg>
    <h3>Nothing in the rack matches</h3>
    <p>No module here${state.cutoff > 0 ? ' reaches ' + state.cutoff + ' kHz' : ''}${state.hpw > 0 ? (state.cutoff > 0 ? ' and has' : ' has') + ' a ' + state.hpw.toFixed(1) + ' octave high pass' : ''}${state.type !== 'all' ? ' in ' + TYPE_SHORT[state.type] : ''}. Widen the width or lower the ceiling.</p>
    <button class="btn" type="button" data-empty-reset>Reset filters</button>
  </div>`;
}

function buildPager(total) {
  const totalPages = pages(total);
  const cur = Math.min(state.page, totalPages);
  let html = `<button class="pg pg--wide" type="button" data-page-nav="prev" ${cur === 1 ? 'disabled' : ''}>Prev</button>`;
  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="pg" type="button" data-page="${i}" ${i === cur ? 'aria-current="true"' : ''} aria-label="Page ${i}">${String(i).padStart(2, '0')}</button>`;
  }
  html += `<button class="pg pg--wide" type="button" data-page-nav="next" ${cur === totalPages ? 'disabled' : ''}>Next</button>`;
  pager.innerHTML = html;
}

function renderGrid() {
  const list = result();
  const total = list.length;
  const totalPages = pages(total);
  state.page = Math.min(state.page, totalPages);
  const start = (state.page - 1) * state.per;
  const slice = list.slice(start, start + state.per);

  if (!total) {
    grid.innerHTML = emptyState();
    pager.style.display = 'none';
    pagerStatus.textContent = 'No modules match';
    listCount.textContent = '0 modules';
    filterCount.textContent = '0 in list';
    const reset = grid.querySelector('[data-empty-reset]');
    on(reset, 'click', resetAll);
    return;
  }

  pager.style.display = '';
  grid.innerHTML = slice.map(card).join('');
  buildPager(total);
  pagerStatus.textContent = `Page ${state.page} of ${totalPages} · ${slice.length} of ${total}`;
  listCount.textContent = `${total} module${total === 1 ? '' : 's'} · page ${state.page}`;
  filterCount.textContent = `${total} in list`;

  $$('[data-sheet-open]', grid).forEach((b) => on(b, 'click', () => openSheet(b.dataset.sheetOpen)));
  $$('[data-page]', pager).forEach((b) => on(b, 'click', () => goPage(Number(b.dataset.page))));
  $$('[data-page-nav]', pager).forEach((b) => on(b, 'click', () => goPage(state.page + (b.dataset.pageNav === 'next' ? 1 : -1))));
}

let token = 0;
function load(delay = 380) {
  const my = ++token;
  grid.innerHTML = skeleton(6);
  if (pager) pager.style.display = '';
  setTimeout(() => { if (my === token) renderGrid(); }, delay);
}

function goPage(n) {
  const totalPages = pages(result().length);
  state.page = Math.min(Math.max(1, n), totalPages);
  renderGrid();
  const top = grid.getBoundingClientRect().top;
  if (top < 0) window.scrollTo({ top: window.scrollY + top - 84, behavior: prefersReduced() ? 'auto' : 'smooth' });
}

/* filters */
function paintRanges() {
  [cutoff, hpw].forEach((el) => {
    const min = Number(el.min), max = Number(el.max);
    el.style.setProperty('--p', (((Number(el.value) - min) / (max - min)) * 100).toFixed(1) + '%');
  });
  $('[data-cutoff-out]').textContent = state.cutoff > 0 ? state.cutoff + ' kHz' : 'Off';
  $('[data-hp-out]').textContent = state.hpw > 0 ? state.hpw.toFixed(1) + ' oct' : 'Any';
  $('[data-type-out]').textContent = state.type === 'all' ? 'All' : TYPE_SHORT[state.type];
}
paintRanges();

$$('[data-type]').forEach((b) => on(b, 'click', () => {
  state.type = b.dataset.type;
  state.page = 1;
  $$('[data-type]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
  paintRanges();
  load(340);
  filterCount.textContent = result().length + ' in list';
}));

on(cutoff, 'input', () => { state.cutoff = Number(cutoff.value); state.page = 1; paintRanges(); load(340); });
on(hpw, 'input', () => { state.hpw = Number(hpw.value); state.page = 1; paintRanges(); load(340); });

function resetAll() {
  state.type = 'all'; state.cutoff = 0; state.hpw = 0; state.page = 1;
  cutoff.value = '0'; hpw.value = '0';
  $$('[data-type]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.type === 'all' ? 'true' : 'false'));
  paintRanges();
  load(300);
}
on($('[data-reset-filters]'), 'click', resetAll);

/* patch sheet dialog */
let sheetModule = null;
function openSheet(id) {
  const m = DATA.find((d) => d.id === id);
  if (!m) return;
  sheetModule = m;
  $('[data-sheet-name]').textContent = m.code + ' ' + m.name;
  $('[data-sheet-type]').textContent = TYPE_LABEL[m.type];
  $('[data-sheet-blurb]').textContent = m.blurb;
  $('[data-sheet-code]').textContent = m.code;
  const fp = $('[data-sheet-faceplate]');
  fp.querySelector('.fp-code').textContent = 'KAZE / ' + m.code;
  fp.querySelector('.fp-name').textContent = m.name;
  fp.querySelector('.fp-type').textContent = TYPE_LABEL[m.type] + ' · rev C';
  fp.querySelector('.knobs').innerHTML = m.knobs.map(([label, a]) =>
    `<div class="knob"><span class="knob-disc" style="--a:${a}deg"></span><span>${label}</span></div>`).join('');
  fp.querySelector('.jacks').innerHTML = m.jacks.map((j) =>
    `<span class="jack"><i></i><span>${j}</span></span>`).join('');
  $('[data-sheet-spec]').innerHTML = `
    <div><dt>Width</dt><dd>${m.hp} HP</dd></div>
    <div><dt>Depth</dt><dd>${m.hp >= 16 ? '42 mm' : '32 mm'}</dd></div>
    <div><dt>Current</dt><dd>+12 V ${40 + m.hp * 3} mA</dd></div>
    <div><dt>Top end</dt><dd>${m.hi} kHz</dd></div>
    <div><dt>Price</dt><dd>¥${m.price.toLocaleString('en-US')}</dd></div>`;
  $('[data-sheet-ports]').innerHTML = m.jacks.map((j) => `<span>${j}</span>`).join('');
  openDialog(sheet);
  const closeAt = $('.sheet-close');
  if (closeAt) setTimeout(() => closeAt.focus({ preventScroll: true }), 40);
}

$$('[data-sheet-open]').forEach((b) => on(b, 'click', () => openSheet(b.dataset.sheetOpen)));
on($('[data-open-sample]'), 'click', () => openSheet('vco-2'));

function rackList() {
  try { const a = JSON.parse(localStorage.getItem('kaze.rack.v1') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
const addBtn = $('[data-sheet-add]');
on(addBtn, 'click', () => {
  if (!sheetModule) return;
  const list = rackList();
  if (list.includes(sheetModule.id)) {
    toast({ code: 'Rack', title: 'Already on the list', body: sheetModule.code + ' ' + sheetModule.name + ' is already in the rack saved by this browser.', ms: 3200 });
    return;
  }
  list.push(sheetModule.id);
  try { localStorage.setItem('kaze.rack.v1', JSON.stringify(list)); } catch (e) {}
  toast({ code: 'Rack ' + String(list.length).padStart(2, '0'), title: sheetModule.code + ' ' + sheetModule.name + ' added', body: 'The booking form starts from these modules. ' + list.length + ' in the rack, saved here only.', ms: 4200 });
});

load(560);
