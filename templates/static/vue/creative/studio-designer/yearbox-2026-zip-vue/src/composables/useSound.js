import { ref } from 'vue'

// Yearbox — tiny optional Web Audio synth. STRICTLY MUTED ON LOAD: no
// AudioContext is created until the visitor presses the sound toggle in the
// header. Every sound is a short, soft sine/triangle blip or a band-passed
// noise sweep (the zipper), so nothing loops or gets in the way.

let ctx = null
let master = null
let noiseBuf = null

function ensureCtx() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    return ctx
  }
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  try {
    ctx = new AC()
  } catch (e) {
    ctx = null
    return null
  }
  master = ctx.createGain()
  master.gain.value = 0.5
  master.connect(ctx.destination)
  const len = Math.floor(ctx.sampleRate * 0.4)
  noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = noiseBuf.getChannelData(0)
  for (let i = 0; i < len; i += 1) data[i] = Math.random() * 2 - 1
  return ctx
}

function tone(freq, { dur = 0.08, type = 'sine', gain = 0.1, when = 0, glide = 0 } = {}) {
  if (!ctx || !master) return
  const t0 = ctx.currentTime + when
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  if (glide) osc.frequency.exponentialRampToValueAtTime(glide, t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.014)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(g)
  g.connect(master)
  osc.start(t0)
  osc.stop(t0 + dur + 0.04)
}

function noise({ dur = 0.14, gain = 0.05, from = 1600, to = 3800, q = 1.6, when = 0 } = {}) {
  if (!ctx || !master || !noiseBuf) return
  const t0 = ctx.currentTime + when
  const src = ctx.createBufferSource()
  src.buffer = noiseBuf
  const bp = ctx.createBiquadFilter()
  bp.type = 'bandpass'
  bp.Q.value = q
  bp.frequency.setValueAtTime(from, t0)
  bp.frequency.exponentialRampToValueAtTime(to, t0 + dur)
  const g = ctx.createGain()
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  src.connect(bp)
  bp.connect(g)
  g.connect(master)
  src.start(t0, Math.random() * 0.2)
  src.stop(t0 + dur + 0.03)
}

const SOUNDS = {
  click() {
    tone(720, { dur: 0.055, type: 'triangle', gain: 0.085 })
    tone(1080, { dur: 0.04, type: 'sine', gain: 0.04, when: 0.012 })
  },
  toggle() {
    tone(560, { dur: 0.07, type: 'sine', gain: 0.08 })
    tone(840, { dur: 0.09, type: 'sine', gain: 0.07, when: 0.06 })
  },
  zip() {
    noise({ dur: 0.11, gain: 0.05, from: 1700, to: 3600, q: 2.4 })
  },
  pop() {
    tone(380, { dur: 0.14, type: 'sine', gain: 0.09, glide: 760 })
    noise({ dur: 0.08, gain: 0.03, from: 900, to: 2200, q: 1.2 })
  },
  tick() {
    tone(880, { dur: 0.05, type: 'sine', gain: 0.055 })
  },
  open() {
    tone(523.25, { dur: 0.16, type: 'sine', gain: 0.075 })
    tone(783.99, { dur: 0.22, type: 'sine', gain: 0.06, when: 0.07 })
  },
  close() {
    tone(659.25, { dur: 0.09, type: 'sine', gain: 0.06 })
    tone(440, { dur: 0.13, type: 'sine', gain: 0.05, when: 0.05 })
  },
  success() {
    tone(523.25, { dur: 0.18, type: 'sine', gain: 0.07 })
    tone(659.25, { dur: 0.18, type: 'sine', gain: 0.065, when: 0.09 })
    tone(783.99, { dur: 0.28, type: 'sine', gain: 0.06, when: 0.18 })
  },
  error() {
    tone(220, { dur: 0.14, type: 'triangle', gain: 0.07 })
    tone(196, { dur: 0.16, type: 'triangle', gain: 0.055, when: 0.09 })
  },
}

export function useSound() {
  const soundOn = ref(false)

  function play(name) {
    if (!soundOn.value) return
    const fn = SOUNDS[name]
    if (!fn) return
    if (!ensureCtx()) return
    try {
      fn()
    } catch (e) {
      /* audio is a nicety — never break the page for it */
    }
  }

  function setSound(on) {
    soundOn.value = !!on
    if (soundOn.value) {
      ensureCtx()
      try {
        SOUNDS.toggle()
      } catch (e) {
        /* ignore */
      }
    }
  }

  return { soundOn, setSound, play }
}
