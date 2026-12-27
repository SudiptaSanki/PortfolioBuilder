import { ref } from 'vue'

// Opt-in Web Audio sound desk: synthesised typewriter key-click, carriage
// return (key + bell) and page-turn. No audio files, no autoplay: everything
// stays silent until the reader presses the Sound button.

const enabled = ref(false)
let loaded = false
let ctx = null

function readPref() {
  if (loaded) return
  loaded = true
  try {
    enabled.value = localStorage.getItem('alvarez-sound') === 'on'
  } catch {
    enabled.value = false
  }
}

function writePref() {
  try {
    localStorage.setItem('alvarez-sound', enabled.value ? 'on' : 'off')
  } catch {
    /* storage may be blocked — sound still works for this visit */
  }
}

function ensureCtx() {
  if (ctx) return ctx
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  ctx = new AC()
  return ctx
}

function noise(ac, seconds) {
  const len = Math.max(1, Math.floor(ac.sampleRate * seconds))
  const buf = ac.createBuffer(1, len, ac.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) {
    const decay = Math.pow(1 - i / len, 2.2)
    data[i] = (Math.random() * 2 - 1) * decay
  }
  return buf
}

export function playKey(vel = 1) {
  if (!enabled.value) return
  try {
    const ac = ensureCtx()
    if (!ac) return
    if (ac.state === 'suspended') ac.resume()
    const t = ac.currentTime
    // filtered noise strike
    const src = ac.createBufferSource()
    src.buffer = noise(ac, 0.045)
    const bp = ac.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 1800 + Math.random() * 700
    bp.Q.value = 1.3
    const g = ac.createGain()
    g.gain.setValueAtTime(0.2 * vel, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.05)
    src.connect(bp).connect(g).connect(ac.destination)
    src.start(t)
    // low body thock
    const osc = ac.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(170, t)
    osc.frequency.exponentialRampToValueAtTime(72, t + 0.06)
    const g2 = ac.createGain()
    g2.gain.setValueAtTime(0.11 * vel, t)
    g2.gain.exponentialRampToValueAtTime(0.001, t + 0.075)
    osc.connect(g2).connect(ac.destination)
    osc.start(t)
    osc.stop(t + 0.09)
  } catch {
    /* audio unavailable — stay silent */
  }
}

export function playReturn() {
  if (!enabled.value) return
  playKey(1)
  try {
    const ac = ensureCtx()
    if (!ac) return
    const t = ac.currentTime
    setTimeout(() => playKey(0.7), 70)
    // carriage bell
    const osc = ac.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = 1568
    const g = ac.createGain()
    g.gain.setValueAtTime(0.0001, t + 0.09)
    g.gain.exponentialRampToValueAtTime(0.075, t + 0.1)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.62)
    osc.connect(g).connect(ac.destination)
    osc.start(t + 0.09)
    osc.stop(t + 0.66)
  } catch {
    /* silent */
  }
}

export function playPage() {
  if (!enabled.value) return
  try {
    const ac = ensureCtx()
    if (!ac) return
    if (ac.state === 'suspended') ac.resume()
    const t = ac.currentTime
    const src = ac.createBufferSource()
    src.buffer = noise(ac, 0.34)
    const bp = ac.createBiquadFilter()
    bp.type = 'bandpass'
    bp.Q.value = 0.7
    bp.frequency.setValueAtTime(700, t)
    bp.frequency.exponentialRampToValueAtTime(2600, t + 0.16)
    bp.frequency.exponentialRampToValueAtTime(850, t + 0.34)
    const g = ac.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.08)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35)
    src.connect(bp).connect(g).connect(ac.destination)
    src.start(t)
  } catch {
    /* silent */
  }
}

export function useAudio() {
  readPref()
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
      playReturn()
    }
  }
  return { enabled, toggle, playKey, playReturn, playPage }
}
