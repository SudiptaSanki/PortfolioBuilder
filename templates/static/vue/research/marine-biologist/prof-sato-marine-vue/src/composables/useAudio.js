import { ref } from 'vue'

// Opt-in Web Audio hydrophone desk: a low-passed underwater ambience (brown
// noise + hull drone with a slow swell LFO) and a synthesised sonar ping with
// two echo returns. No audio files, no autoplay: nothing is created until the
// reader presses the Hydrophone button. The context is closed on toggle-off.

const enabled = ref(false)
let ctx = null
let master = null
let nodes = null

function ensureCtx() {
  if (ctx) return ctx
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  ctx = new AC()
  return ctx
}

function brownNoiseBuffer(ac, seconds) {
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

function buildGraph(ac) {
  master = ac.createGain()
  master.gain.setValueAtTime(0.0001, ac.currentTime)
  master.connect(ac.destination)

  // Soft loop crossfade-free brown noise → low-pass 240 Hz = underwater hush
  const noise = ac.createBufferSource()
  noise.buffer = brownNoiseBuffer(ac, 5)
  noise.loop = true
  const lp = ac.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 240
  lp.Q.value = 0.5
  const noiseGain = ac.createGain()
  noiseGain.gain.value = 0.34
  noise.connect(lp).connect(noiseGain).connect(master)
  noise.start()

  // Slow swell LFO breathing the noise gain
  const lfo = ac.createOscillator()
  lfo.frequency.value = 0.085
  const lfoGain = ac.createGain()
  lfoGain.gain.value = 0.12
  lfo.connect(lfoGain).connect(noiseGain.gain)
  lfo.start()

  // Hull drone — low 54 Hz sine, very quiet
  const drone = ac.createOscillator()
  drone.type = 'sine'
  drone.frequency.value = 54
  const droneGain = ac.createGain()
  droneGain.gain.value = 0.045
  drone.connect(droneGain).connect(master)
  drone.start()

  nodes = { noise, lfo, drone }
  master.gain.exponentialRampToValueAtTime(0.85, ac.currentTime + 0.6)
}

function teardownGraph(ac) {
  try {
    const m = master
    const n = nodes
    if (m) {
      m.gain.cancelScheduledValues(ac.currentTime)
      m.gain.setValueAtTime(Math.max(0.0001, m.gain.value), ac.currentTime)
      m.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.22)
    }
    nodes = null
    master = null
    // Release the audio device once the fade has finished; the token guard
    // stops a late timeout from closing a context the reader just re-opened.
    setTimeout(() => {
      try {
        if (n) {
          if (n.noise) n.noise.stop()
          if (n.lfo) n.lfo.stop()
          if (n.drone) n.drone.stop()
        }
        if (m) m.disconnect()
        if (ctx === ac) {
          ctx = null
          if (ac.state !== 'closed') ac.close().catch(() => {})
        }
      } catch {
        /* already stopped */
      }
    }, 300)
  } catch {
    /* noop */
  }
}

function onePing(ac, dest, at, freq, gainValue, dur) {
  const osc = ac.createOscillator()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(freq * 1.09, at)
  osc.frequency.exponentialRampToValueAtTime(freq, at + 0.09)
  const g = ac.createGain()
  g.gain.setValueAtTime(0.0001, at)
  g.gain.exponentialRampToValueAtTime(gainValue, at + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur)
  osc.connect(g).connect(dest)
  osc.start(at)
  osc.stop(at + dur + 0.05)
}

export function playPing(vel = 1) {
  if (!enabled.value) return
  try {
    const ac = ensureCtx()
    if (!ac) return
    if (ac.state === 'suspended') ac.resume()
    const t = ac.currentTime + 0.02
    // Direct return through master plus two slower echoes (seabed + reef wall)
    onePing(ac, master, t, 1180, 0.2 * vel, 0.95)
    onePing(ac, master, t + 0.34, 1120, 0.075 * vel, 0.9)
    onePing(ac, master, t + 0.72, 1070, 0.03 * vel, 0.85)
  } catch {
    /* audio unavailable — stay silent */
  }
}

export function playBlip(freq = 880, vel = 1) {
  if (!enabled.value) return
  try {
    const ac = ensureCtx()
    if (!ac) return
    if (ac.state === 'suspended') ac.resume()
    onePing(ac, master, ac.currentTime + 0.005, freq, 0.07 * vel, 0.14)
  } catch {
    /* silent */
  }
}

function setEnabled(next) {
  try {
    if (next) {
      const ac = ensureCtx()
      if (!ac) return false
      if (ac.state === 'suspended') ac.resume()
      buildGraph(ac)
      enabled.value = true
      playPing(1)
      return true
    }
    const ac = ensureCtx()
    if (ac) teardownGraph(ac)
    enabled.value = false
    return false
  } catch {
    enabled.value = false
    return false
  }
}

export function useAudio() {
  function toggle() {
    return setEnabled(!enabled.value)
  }
  return { enabled, toggle, playPing, playBlip }
}
