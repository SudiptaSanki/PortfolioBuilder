import { ref } from 'vue'

// Opt-in Web Audio press-roller sound desk for Sable & Cloth.
// Nothing is created or played until the visitor presses "Press sound": no
// autoplay, no audio files. The room tone is synthesised — brown-noise roller
// rumble through a low-pass, a slow 0.65 Hz press chug on a low sine, and a soft
// mechanical thump on each cycle. A squeegee swish plays on "Pull a print" or a
// card flip, and a small tick on toggles. The on/off choice is remembered.
const enabled = ref(false)
let loaded = false
let ctx = null
let tone = null // { src, lp, gain, hum, humGain, lfo, lfoGain, thumpTimer }
let chugTimer = null

function readPref() {
  if (loaded) return
  loaded = true
  try {
    enabled.value = localStorage.getItem('sable-press-sound') === 'on'
  } catch {
    enabled.value = false
  }
}

function writePref() {
  try {
    localStorage.setItem('sable-press-sound', enabled.value ? 'on' : 'off')
  } catch {
    /* storage may be blocked — sound still works for this visit */
  }
  try {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.sound = enabled.value ? 'on' : 'off'
    }
  } catch {
    /* ignore */
  }
}

function ensureCtx() {
  if (ctx) return ctx
  const AC = typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : null
  if (!AC) return null
  ctx = new AC()
  return ctx
}

function brownNoise(ac, seconds) {
  const len = Math.max(1, Math.floor(ac.sampleRate * seconds))
  const buf = ac.createBuffer(1, len, ac.sampleRate)
  const data = buf.getChannelData(0)
  let last = 0
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1
    last = (last + 0.02 * white) / 1.02
    data[i] = last * 3.2
  }
  return buf
}

function thump(ac, vel = 1) {
  try {
    const t = ac.currentTime
    const osc = ac.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(92, t)
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.11)
    const g = ac.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.05 * vel, t + 0.008)
    g.gain.exponentialRampToValueAtTime(0.0006, t + 0.19)
    osc.connect(g).connect(ac.destination)
    osc.start(t)
    osc.stop(t + 0.21)
  } catch {
    /* silent */
  }
}

function startPressTone() {
  if (tone) return
  try {
    const ac = ensureCtx()
    if (!ac) return
    if (ac.state === 'suspended') ac.resume()

    const src = ac.createBufferSource()
    src.buffer = brownNoise(ac, 4)
    src.loop = true

    const lp = ac.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 240
    lp.Q.value = 0.4

    const gain = ac.createGain()
    gain.gain.setValueAtTime(0.0001, ac.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.045, ac.currentTime + 1.4)

    // The press chug: a low sine whose gain breathes with a 0.65 Hz LFO.
    const hum = ac.createOscillator()
    hum.type = 'sine'
    hum.frequency.value = 58
    const humGain = ac.createGain()
    humGain.gain.value = 0.018
    const lfo = ac.createOscillator()
    lfo.frequency.value = 0.65
    const lfoGain = ac.createGain()
    lfoGain.gain.value = 0.016
    lfo.connect(lfoGain).connect(humGain.gain)

    src.connect(lp).connect(gain).connect(ac.destination)
    hum.connect(humGain).connect(ac.destination)
    src.start()
    hum.start()
    lfo.start()

    // A soft thump every cycle — about 0.77 s at 0.65 Hz, on the eighth beat.
    let beat = 0
    chugTimer = setInterval(() => {
      if (!enabled.value || !ctx) return
      beat += 1
      if (beat % 8 === 0) thump(ctx, 0.9)
    }, 380)

    tone = { src, lp, gain, hum, humGain, lfo, lfoGain }
  } catch {
    tone = null
  }
}

function stopPressTone() {
  if (chugTimer) {
    clearInterval(chugTimer)
    chugTimer = null
  }
  if (!tone) return
  try {
    const { src, hum, lfo, gain } = tone
    const ac = ctx
    if (ac) {
      gain.gain.cancelScheduledValues(ac.currentTime)
      gain.gain.setTargetAtTime(0.0001, ac.currentTime, 0.12)
    }
    setTimeout(() => {
      try {
        src.stop()
        hum.stop()
        lfo.stop()
      } catch {
        /* already stopped */
      }
    }, 420)
  } catch {
    /* ignore */
  }
  tone = null
}

// The squeegee swish: band-passed noise sweeping down in pitch as the blade crosses.
export function playPull(vel = 1) {
  if (!enabled.value) return
  try {
    const ac = ensureCtx()
    if (!ac) return
    if (ac.state === 'suspended') ac.resume()
    const t = ac.currentTime
    const dur = 0.66
    const len = Math.max(1, Math.floor(ac.sampleRate * dur))
    const buf = ac.createBuffer(1, len, ac.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < len; i++) {
      const p = i / len
      data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * p) * (1 - 0.45 * p)
    }
    const src = ac.createBufferSource()
    src.buffer = buf
    const bp = ac.createBiquadFilter()
    bp.type = 'bandpass'
    bp.Q.value = 1.4
    bp.frequency.setValueAtTime(1150, t)
    bp.frequency.exponentialRampToValueAtTime(360, t + dur)
    const g = ac.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.11 * vel, t + 0.06)
    g.gain.exponentialRampToValueAtTime(0.0006, t + dur)
    src.connect(bp).connect(g).connect(ac.destination)
    src.start(t)
    src.stop(t + dur + 0.05)
  } catch {
    /* silent */
  }
}

export function playTick(vel = 0.6) {
  if (!enabled.value) return
  try {
    const ac = ensureCtx()
    if (!ac) return
    if (ac.state === 'suspended') ac.resume()
    const t = ac.currentTime
    const src = ac.createBufferSource()
    const len = Math.max(1, Math.floor(ac.sampleRate * 0.02))
    const buf = ac.createBuffer(1, len, ac.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len)
    src.buffer = buf
    const hp = ac.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 1400
    const g = ac.createGain()
    g.gain.setValueAtTime(0.045 * vel, t)
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.022)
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
    /* ignore */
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
        /* ignore */
      }
      startPressTone()
      playPull(0.8)
    } else {
      stopPressTone()
    }
  }

  return { enabled, toggle, playPull, playTick }
}
