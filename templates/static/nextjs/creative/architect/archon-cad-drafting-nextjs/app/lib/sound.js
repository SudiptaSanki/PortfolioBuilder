/* Opt-in Web Audio — subtle mechanical drafting-pen / snap ticks.
   Nothing is created until the visitor presses SOUND ON. */

let ctx = null;
let master = null;

export function isSoundOn() {
  return !!ctx;
}

export function enableSound() {
  if (ctx) return;
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
  if (!AC) return;
  try {
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.055;
    master.connect(ctx.destination);
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  } catch (e) {
    ctx = null;
    master = null;
  }
}

export function disableSound() {
  if (!ctx) return;
  try {
    if (master) master.disconnect();
    ctx.close().catch(() => {});
  } catch (e) {
    /* ignore */
  }
  ctx = null;
  master = null;
}

function blip(freq, dur, type, gain, slideTo) {
  if (!ctx || !master || ctx.state === 'closed') return;
  try {
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain || 0.5, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  } catch (e) {
    /* ignore */
  }
}

export const sfx = {
  pen: () => blip(1900, 0.028, 'square', 0.28, 1400),
  snap: () => blip(880, 0.06, 'triangle', 0.7, 520),
  click: () => blip(1320, 0.035, 'square', 0.4, 990),
  apply: () => {
    blip(660, 0.06, 'triangle', 0.6, 880);
    setTimeout(() => blip(1040, 0.07, 'triangle', 0.5, 1320), 70);
  },
};
