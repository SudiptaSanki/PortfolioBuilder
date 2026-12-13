/* Tactile Synth — index: exploded cutout stage, poly pad, pour meter, notices. */

import { boot, $, $$, clamp, lerp, easeOut, reduceMotion, prefersFine, scrollProgress, toast } from './site.js';
import { mountStage, LAYERS } from './hardware.js';

boot();

/* ============================================================
   1. Scroll-driven exploded cutout instrument
   ============================================================ */

const stage = $('[data-stage]');
const stageOuter = $('[data-stage-outer]');
const partsEl = $('[data-parts]');
const readoutPct = $('[data-readout-pct]');
const stageHint = $('[data-scroll-hint]');

const railOrder = ['plate', 'keys', 'screen', 'encoders', 'pcb', 'power'];

if (stage && stageOuter) {
  mountStage(stage);

  const layers = railOrder.map((key) => {
    const el = stage.querySelector(`[data-layer="${key}"]`);
    const spec = LAYERS.find((l) => l.key === key);
    return { el, spec, idx: LAYERS.findIndex((l) => l.key === key) };
  });

  if (partsEl) {
    partsEl.innerHTML = `<div class="parts-head">Six parts · one screwdriver</div>` + railOrder.map((key) => {
      const L = LAYERS.find((l) => l.key === key);
      return `<div class="part" data-part="${key}">
        <span class="part-dot" aria-hidden="true"></span>
        <div><div class="part-name">${L.name}</div><div class="part-note">${L.note}</div>
        <div class="part-bar"><i></i></div></div>
      </div>`;
    }).join('');
  }
  const partEls = railOrder.map((key) => $(`[data-part="${key}"]`));

  const deck = stage.querySelector('.deck');
  const shell = stage.closest('.stage-sticky');
  let deckW = 900, restFit = 1, explFit = 1;
  let pointer = { x: 0, y: 0 };

  function applyState(p) {
    const tilt = lerp(36, 15, p) + pointer.y * -3.2;
    stage.style.setProperty('--tilt', tilt.toFixed(2) + 'deg');
    stage.style.setProperty('--floor-y', lerp(27, 62, p).toFixed(1) + '%');
    stage.style.setProperty('--floor-o', (0.85 - p * 0.55).toFixed(2));
    shell.style.setProperty('--rail-o', clamp((p - 0.08) / 0.2).toFixed(3));
    shell.style.setProperty('--side-o', clamp((p - 0.02) / 0.18).toFixed(3));

    layers.forEach(({ el, spec, idx }) => {
      const pl = easeOut(clamp((p - idx * 0.022) / 0.82));
      el.style.setProperty('--y', (spec.from.y * pl).toFixed(2));
      el.style.setProperty('--x', ((spec.from.x || 0) * pl).toFixed(2));
      el.style.setProperty('--s', (1 + ((spec.from.s ?? 1) - 1) * pl).toFixed(3));
      el.style.setProperty('--rz', (spec.from.rz * pl).toFixed(2));
      el.style.setProperty('--rx', (spec.from.rx * pl).toFixed(2));
    });

    partEls.forEach((el, i) => {
      const pl = easeOut(clamp((p - layers[i].idx * 0.022) / 0.82));
      if (!el) return;
      el.style.setProperty('--p', pl.toFixed(3));
      el.dataset.lit = pl > 0.55 ? 'true' : 'false';
    });

    stage.dataset.spread = p > 0.46 ? 'true' : 'false';
    if (stageHint) stageHint.style.opacity = p > 0.08 ? '0' : '1';
  }

  // Measure the real footprint of the parts at a given spread, then pick the
  // largest scale that keeps the whole instrument inside the pinned stage.
  function fitFor(p) {
    applyState(p);
    stage.style.setProperty('--fit', '1');
    let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
    layers.forEach(({ el }) => {
      const b = el.getBoundingClientRect();
      left = Math.min(left, b.left); right = Math.max(right, b.right);
      top = Math.min(top, b.top); bottom = Math.max(bottom, b.bottom);
    });
    const view = stage.parentElement;
    const vr = view.getBoundingClientRect();
    const cx = vr.left + vr.width / 2, cy = vr.top + vr.height / 2;
    const halfW = Math.max(right - cx, cx - left, 1);
    const halfH = Math.max(bottom - cy, cy - top, 1);
    const margin = window.innerWidth <= 899 ? 0.92 : 0.97;
    return Math.min(1, (vr.width / 2 * margin) / halfW, (vr.height / 2 * 0.94) / halfH);
  }

  function sizeDeck() {
    const view = stage.parentElement;
    const vw = view.clientWidth;
    const narrow = window.innerWidth <= 899;
    deckW = narrow ? Math.min(vw * 0.94, 620) : Math.min(vw * 0.94, 1260);
    stage.style.setProperty('--deck-w', deckW + 'px');
    stage.style.setProperty('--u', deckW / 1000 + 'px');
    // reset transforms so the measurement is not compounding a previous fit
    restFit = fitFor(0);
    explFit = Math.min(restFit, fitFor(1));
    applyState(0);
    stage.style.setProperty('--fit', restFit.toFixed(4));
  }
  sizeDeck();
  window.addEventListener('resize', sizeDeck);

  if (prefersFine() && !reduceMotion()) {
    stageOuter.addEventListener('pointermove', (e) => {
      const r = stageOuter.getBoundingClientRect();
      pointer.x = clamp((e.clientX - r.left) / r.width, 0, 1) - 0.5;
      pointer.y = clamp((e.clientY - r.top) / r.height, 0, 1) - 0.5;
      stage.style.transform = `rotateZ(${(pointer.x * 1.6).toFixed(2)}deg)`;
    });
    stageOuter.addEventListener('pointerleave', () => { pointer.x = 0; pointer.y = 0; stage.style.transform = ''; });
  }

  let shownPct = -1;
  function frame() {
    const p = reduceMotion() ? 0.42 : easeOut(scrollProgress(stageOuter));
    applyState(p);
    stage.style.setProperty('--fit', lerp(restFit, explFit, p).toFixed(4));
    const pct = Math.round(p * 100);
    if (pct !== shownPct) {
      shownPct = pct;
      if (readoutPct) readoutPct.textContent = pct + '%';
      const head = $('.parts-head');
      if (head) head.textContent = `${Math.round(p * 6)} / 6 parts clear`;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ============================================================
   2. Web Audio poly pad
   ============================================================ */

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const KEYS = ['a', 'w', 's', 'e', 'd', 'f', 't', 'g', 'y', 'h', 'u', 'j'];
const MAX_VOICES = 6;

class PadSynth {
  constructor() {
    this.ctx = null;
    this.voices = [];
    this.wave = 'triangle';
    this.cutoff = 2600;
    this.octave = 4;
    this.hold = false;
    this.onChange = () => {};
  }
  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.55;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }
  freq(note, octave) {
    return 440 * Math.pow(2, (NOTE_NAMES.indexOf(note) + (octave - 4) * 12 - 9) / 12);
  }
  on(note, octave = this.octave) {
    const ctx = this.ensure();
    if (!ctx) return;
    const id = note + octave;
    const existing = this.voices.find((v) => v.id === id);
    if (existing) { this.off(id); }
    if (this.voices.length >= MAX_VOICES) {
      const oldest = this.voices.shift();
      oldest.stop(0.06);
    }
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const f = this.freq(note, octave);
    osc.type = this.wave;
    osc.frequency.value = f;
    sub.type = 'sine';
    sub.frequency.value = f / 2;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.18;
    filter.type = 'lowpass';
    filter.frequency.value = this.cutoff;
    filter.Q.value = 2.2;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.32, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.16, t + 0.24);
    osc.connect(filter);
    sub.connect(subGain).connect(filter);
    filter.connect(gain).connect(this.master);
    osc.start(t); sub.start(t);
    const voice = { id, osc, sub, filter, gain, t };
    voice.stop = (rel = 0.3) => {
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + rel);
      osc.stop(now + rel + 0.02);
      sub.stop(now + rel + 0.02);
    };
    this.voices.push(voice);
    this.onChange();
    return voice;
  }
  off(id) {
    const i = this.voices.findIndex((v) => v.id === id);
    if (i < 0) return;
    const v = this.voices.splice(i, 1)[0];
    v.stop(0.3);
    this.onChange();
  }
  allOff() {
    this.voices.slice().forEach((v) => { v.stop(0.25); });
    this.voices = [];
    this.onChange();
  }
  setWave(w) {
    this.wave = w;
    this.voices.forEach((v) => { v.osc.type = w; });
  }
  setCutoff(v) {
    this.cutoff = v;
    this.voices.forEach((v) => v.filter.frequency.setTargetAtTime(v, this.ctx.currentTime, 0.02));
  }
}

const padRoot = $('[data-pad]');
if (padRoot) {
  const synth = new PadSynth();
  const keyEls = $$('.key', padRoot);
  const voiceRow = $('[data-voices]', padRoot);
  const chordOut = $('[data-chord]', padRoot);
  const tapNote = $('[data-tap-note]', padRoot);
  const octaveOut = $('[data-octave]', padRoot);
  const enabled = new Set();

  const noteFor = (el) => {
    const n = el.dataset.note;
    return { note: n, octave: Number(el.dataset.oct) };
  };

  function render() {
    const lit = synth.voices.map((v) => v.id);
    keyEls.forEach((el) => {
      const id = el.dataset.note + el.dataset.oct;
      el.dataset.down = lit.includes(id) ? 'true' : 'false';
    });
    if (voiceRow) voiceRow.querySelectorAll('i').forEach((d, i) => { d.dataset.on = i < synth.voices.length ? 'true' : 'false'; });
    if (chordOut) {
      const names = synth.voices.map((v) => v.id.replace(/(\d)$/, ''));
      chordOut.textContent = names.length ? names.join(' · ') : 'no notes held';
    }
    if (tapNote) tapNote.dataset.live = synth.voices.length ? 'true' : 'false';
    $$('[data-wave]', padRoot).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.wave === synth.wave)));
    if (octaveOut) octaveOut.textContent = 'C' + synth.octave;
    keyEls.forEach((el) => { el.dataset.oct = synth.octave; el.querySelector('.k-note').textContent = el.dataset.note + synth.octave; });
  }

  function press(el) {
    synth.ensure();
    const { note, octave } = noteFor(el);
    synth.on(note, octave);
    render();
  }
  function release(el) {
    if (synth.hold) return;
    const { note, octave } = noteFor(el);
    synth.off(note + octave);
    render();
  }

  keyEls.forEach((el) => {
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      el.setPointerCapture?.(e.pointerId);
      enabled.add(el);
      press(el);
    });
    el.addEventListener('pointerup', () => { enabled.delete(el); release(el); });
    el.addEventListener('pointercancel', () => { enabled.delete(el); release(el); });
    el.addEventListener('pointerleave', (e) => {
      if (e.buttons) { enabled.delete(el); release(el); }
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(el); }
    });
    el.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') release(el); });
  });

  document.addEventListener('keydown', (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/input|textarea|select/i.test(document.activeElement?.tagName || '')) return;
    const i = KEYS.indexOf(e.key.toLowerCase());
    if (i < 0) return;
    const el = keyEls[i];
    if (!el) return;
    e.preventDefault();
    el.dataset.kb = 'true';
    press(el);
  });
  document.addEventListener('keyup', (e) => {
    const i = KEYS.indexOf(e.key.toLowerCase());
    if (i < 0) return;
    const el = keyEls[i];
    if (!el) return;
    delete el.dataset.kb;
    release(el);
  });

  $$('[data-wave]', padRoot).forEach((b) => b.addEventListener('click', () => { synth.setWave(b.dataset.wave); render(); }));

  const cutoff = $('[data-cutoff]', padRoot);
  if (cutoff) {
    const paint = () => {
      const v = Number(cutoff.value);
      cutoff.style.setProperty('--fill', ((v - 200) / 7800 * 100).toFixed(1) + '%');
      $('[data-cutoff-out]', padRoot).textContent = v >= 1000 ? (v / 1000).toFixed(1) + ' kHz' : v + ' Hz';
    };
    cutoff.addEventListener('input', () => { synth.setCutoff(Number(cutoff.value)); paint(); });
    paint();
  }

  $('[data-oct-down]', padRoot)?.addEventListener('click', () => {
    synth.octave = Math.max(2, synth.octave - 1);
    synth.allOff(); render();
  });
  $('[data-oct-up]', padRoot)?.addEventListener('click', () => {
    synth.octave = Math.min(6, synth.octave + 1);
    synth.allOff(); render();
  });
  const hold = $('[data-hold]', padRoot);
  hold?.addEventListener('click', () => {
    synth.hold = !synth.hold;
    hold.setAttribute('aria-pressed', String(synth.hold));
    if (!synth.hold) synth.allOff();
    render();
  });
  const panic = $('[data-panic]', padRoot);
  panic?.addEventListener('click', () => { synth.allOff(); render(); });

  render();
  window.__synth = synth;
}

/* ============================================================
   3. Pour scroll — cell charge + gain ladder
   ============================================================ */

const pourOuter = $('[data-pour]');
if (pourOuter) {
  const battery = $('.battery-fill', pourOuter);
  const pctOut = $('[data-charge]', pourOuter);
  const hoursOut = $('[data-hours]', pourOuter);
  const gainOut = $('[data-gain]', pourOuter);
  const segs = $$('.meter i', pourOuter);
  let last = -1;
  const tick = () => {
    const p = reduceMotion() ? 0.78 : easeOut(scrollProgress(pourOuter));
    if (Math.abs(p - last) > 0.001) {
      last = p;
      if (battery) battery.style.setProperty('--charge', p.toFixed(4));
      if (pctOut) pctOut.textContent = Math.round(p * 100) + '%';
      if (hoursOut) hoursOut.textContent = (p * 18.4).toFixed(1) + ' h';
      if (gainOut) gainOut.textContent = (p <= 0 ? -60 : lerp(-60, 0, p)).toFixed(0) + ' dB';
      const lit = Math.round(p * segs.length);
      segs.forEach((s, i) => { s.dataset.lit = i < lit ? 'true' : 'false'; });
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ============================================================
   4. Firmware + MIDI toasts
   ============================================================ */

const fwBtn = $('[data-check-fw]');
if (fwBtn) {
  let n = 0;
  fwBtn.addEventListener('click', () => {
    n++;
    fwBtn.setAttribute('aria-busy', 'true');
    setTimeout(() => {
      fwBtn.removeAttribute('aria-busy');
      if (n === 1) toast({ title: 'Firmware 2.4.1 is current', msg: '158 modules · checked over USB-C just now' });
      else if (n === 2) toast({ title: 'No update queued', msg: '2.4.2 is in beta with the workshop — you will get it when it is stable.', tone: 'lime' });
      else toast({ title: 'You are up to date', msg: 'Panel revision C · 14 Jul 2026' });
    }, 620);
  });
}
const midiBtn = $('[data-scan-midi]');
if (midiBtn) {
  midiBtn.addEventListener('click', () => {
    midiBtn.setAttribute('aria-busy', 'true');
    setTimeout(() => {
      midiBtn.removeAttribute('aria-busy');
      toast({ title: 'Two MIDI devices found', msg: 'ESI M4U · 4 ports, OP-1 · clock in' });
    }, 900);
  });
}
