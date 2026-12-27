import { ref } from 'vue'

// Opt-in Web Audio sound desk for chambers: a gentle gavel tap on key actions
// and a low chambers room-tone (filtered brown noise with a slow swell). No
// audio files, no autoplay — everything stays silent until the reader presses
// the Sound button, and the choice is remembered in localStorage.

const enabled = ref(false)
let loaded = false
let ctx = null
let tone = null // { src, gain, lfo, lfoGain }

function readPref() {
  if (loaded) return
  loaded = true
  try {
    enabled.value = localStorage.getItem('kestrel-sound') === 'on'
  } catch {
    enabled.value = false
  }
}

function writePref() {
  try {
    localStorage.setItem('kestrel-sound', enabled.value ? 'on' : 'off')
  } catch {
    /* storage may be blocked — sound still works for this visit */
  }
  try {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.sound = enabled.value ? 'on' : 'off'
    }
  } catch {
    /* noop */
  }
}

function ensureCtx() {
  if (ctx) return ctx
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  ctx = new AC()
  return ctx
}

function noiseBuffer(ac, seconds) {
  const len = Math.max(1, Math.floor(ac.sampleRate * seconds))
  const buf = ac.createBuffer(1, len, ac.sampleRate)
  const data = buf.getChannelData(0)
  // Brownish noise: integrate white noise with a leak so the tone sits low.
  let last = 0
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1
    last = (last + 0.02 * white) / 1.02
    data[i] = last * 3.2
  }
  return buf
}

function startRoomTone() {
  if (tone) return
  try {
    const ac = ensureCtx()
    if (!ac) return
    if (ac.state === 'suspended') ac.resume()
    const src = ac.createBufferSource()
    src.buffer = noiseBuffer(ac, 4)
    src.loop = true
    const lp = ac.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 420
    lp.Q.value = 0.35
    const gain = ac.createGain()
    gain.gain.setValueAtTime(0.0001, ac.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.035, ac.currentTime + 1.6)
    // slow swell — a quiet hall breathing
    const lfo = ac.createOscillator()
    lfo.frequency.value = 0.07
    const lfoGain = ac.createGain()
    lfoGain.gain.value = 0.012
    lfo.connect(lfoGain).connect(gain.gain)
    src.connect(lp).connect(gain).connect(ac.destination)
    src.start()
    lfo.start()
    tone = { src, gain, lfo, lfoGain, lp }
  } catch {
    tone = null
  }
}

function stopRoomTone() {
  if (!tone) return
  try {
    const { src, gain, lfo } = tone
    const ac = ctx
    if (ac) {
      gain.gain.cancelScheduledValues(ac.currentTime)
      gain.gain.setTargetAtTime(0.0001, ac.currentTime, 0.12)
    }
    setTimeout(() => {
      try {
        src.stop()
        lfo.stop()
      } catch {
        /* already stopped */
      }
    }, 420)
  } catch {
    /* noop */
  }
  tone = null
}

// A soft wooden gavel tap: low body thock plus a short filtered knock.
export function playGavel(vel = 1) {
  if (!enabled.value) return
  try {
    const ac = ensureCtx()
    if (!ac) return
    if (ac.state === 'suspended') ac.resume()
    const t = ac.currentTime

    const osc = ac.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(150, t)
    osc.frequency.exponentialRampToValueAtTime(62, t + 0.09)
    const g1 = ac.createGain()
    g1.gain.setValueAtTime(0.0001, t)
    g1.gain.exponentialRampToValueAtTime(0.16 * vel, t + 0.006)
    g1.gain.exponentialRampToValueAtTime(0.0008, t + 0.16)
    osc.connect(g1).connect(ac.destination)
    osc.start(t)
    osc.stop(t + 0.19)

    const src = ac.createBufferSource()
    const len = Math.max(1, Math.floor(ac.sampleRate * 0.05))
    const buf = ac.createBuffer(1, len, ac.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4)
    src.buffer = buf
    const bp = ac.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 760
    bp.Q.value = 1.1
    const g2 = ac.createGain()
    g2.gain.setValueAtTime(0.11 * vel, t)
    g2.gain.exponentialRampToValueAtTime(0.0006, t + 0.055)
    src.connect(bp).connect(g2).connect(ac.destination)
    src.start(t)
  } catch {
    /* audio unavailable — stay silent */
  }
}

// A quieter tick for chips, tabs and accordion toggles.
export function playTick(vel = 0.6) {
  if (!enabled.value) return
  try {
    const ac = ensureCtx()
    if (!ac) return
    if (ac.state === 'suspended') ac.resume()
    const t = ac.currentTime
    const src = ac.createBufferSource()
    const len = Math.max(1, Math.floor(ac.sampleRate * 0.018))
    const buf = ac.createBuffer(1, len, ac.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len)
    src.buffer = buf
    const hp = ac.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 1200
    const g = ac.createGain()
    g.gain.setValueAtTime(0.05 * vel, t)
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.02)
    src.connect(hp).connect(g).connect(ac.destination)
    src.start(t)
  } catch {
    /* silent */
  }
}

export function useAudio() {
  readPref()
  try {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.sound = enabled.value ? 'on' : 'off'
    }
  } catch {
    /* noop */
  }

  function toggle() {
    readPref()
    enabled.value = !enabled.value
    writePref()
    if (enabled.value) {
      try {
        const ac = ensureCtx()
        if (ac && ac.state === 'suspended') ac.resume()
      } catch {
        /* noop */
      }
      startRoomTone()
      playGavel(0.9)
    } else {
      stopRoomTone()
    }
  }

  return { enabled, toggle, playGavel, playTick }
}
