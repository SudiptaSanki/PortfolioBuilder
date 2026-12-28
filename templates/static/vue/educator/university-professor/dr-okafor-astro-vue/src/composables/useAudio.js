import { ref } from 'vue'

// Opt-in Web Audio radio-pulsar telemetry bed: a 62 Hz pulsar thump amplitude-
// modulated at 1.4 Hz, a band-passed radio hiss with a slow sweeping filter, and
// a quiet 174 Hz carrier drone. No audio files, no autoplay: the single
// AudioContext is created only when the reader presses the Pulsar button and is
// closed again on toggle-off. UI controls add short synthesised blips.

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

function noiseBuffer(ac, seconds) {
  const len = Math.max(1, Math.floor(ac.sampleRate * seconds))
  const buf = ac.createBuffer(1, len, ac.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
  return buf
}

function buildGraph(ac) {
  master = ac.createGain()
  master.gain.setValueAtTime(0.0001, ac.currentTime)
  master.connect(ac.destination)

  // 1 · Pulsar thump — 62 Hz sine amplitude-modulated by a 1.4 Hz LFO
  const pulseOsc = ac.createOscillator()
  pulseOsc.type = 'sine'
  pulseOsc.frequency.value = 62
  const pulseGain = ac.createGain()
  pulseGain.gain.value = 0.075
  pulseOsc.connect(pulseGain).connect(master)
  pulseOsc.start()

  const pulseLfo = ac.createOscillator()
  pulseLfo.type = 'sine'
  pulseLfo.frequency.value = 1.4
  const pulseLfoGain = ac.createGain()
  pulseLfoGain.gain.value = 0.075
  pulseLfo.connect(pulseLfoGain).connect(pulseGain.gain)
  pulseLfo.start()

  // 2 · Radio hiss — white noise through a band-pass filter that drifts slowly
  const noise = ac.createBufferSource()
  noise.buffer = noiseBuffer(ac, 4)
  noise.loop = true
  const band = ac.createBiquadFilter()
  band.type = 'bandpass'
  band.frequency.value = 920
  band.Q.value = 0.9
  const noiseGain = ac.createGain()
  noiseGain.gain.value = 0.022
  noise.connect(band).connect(noiseGain).connect(master)
  noise.start()

  const bandLfo = ac.createOscillator()
  bandLfo.type = 'sine'
  bandLfo.frequency.value = 0.11
  const bandLfoGain = ac.createGain()
  bandLfoGain.gain.value = 240
  bandLfo.connect(bandLfoGain).connect(band.frequency)
  bandLfo.start()

  // 3 · Carrier drone — a quiet 174 Hz tone with a 0.06 Hz octave wobble
  const carrier = ac.createOscillator()
  carrier.type = 'sine'
  carrier.frequency.value = 174
  const carrierGain = ac.createGain()
  carrierGain.gain.value = 0.014
  carrier.connect(carrierGain).connect(master)
  carrier.start()

  const carLfo = ac.createOscillator()
  carLfo.type = 'sine'
  carLfo.frequency.value = 0.06
  const carLfoGain = ac.createGain()
  carLfoGain.gain.value = 0.008
  carLfo.connect(carLfoGain).connect(carrierGain.gain)
  carLfo.start()

  nodes = { pulseOsc, pulseLfo, noise, bandLfo, carrier, carLfo }
  master.gain.exponentialRampToValueAtTime(0.85, ac.currentTime + 0.5)
}

function teardownGraph(ac) {
  try {
    const m = master
    const n = nodes
    if (m) {
      m.gain.cancelScheduledValues(ac.currentTime)
      m.gain.setValueAtTime(Math.max(0.0001, m.gain.value), ac.currentTime)
      m.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.2)
    }
    nodes = null
    master = null
    // Release the audio device once the fade has finished; the ctx === ac guard
    // stops a late timeout from closing a context the reader just re-opened.
    setTimeout(() => {
      try {
        if (n) {
          Object.values(n).forEach((node) => {
            try {
              node.stop()
            } catch {
              /* already stopped */
            }
          })
        }
        if (m) m.disconnect()
        if (ctx === ac) {
          ctx = null
          if (ac.state !== 'closed') ac.close().catch(() => {})
        }
      } catch {
        /* already closed */
      }
    }, 280)
  } catch {
    /* noop */
  }
}

function onePip(ac, dest, at, freq, gainValue, dur, type = 'sine') {
  const osc = ac.createOscillator()
  osc.type = type
  osc.frequency.setValueAtTime(freq * 1.06, at)
  osc.frequency.exponentialRampToValueAtTime(freq, at + 0.05)
  const g = ac.createGain()
  g.gain.setValueAtTime(0.0001, at)
  g.gain.exponentialRampToValueAtTime(gainValue, at + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur)
  osc.connect(g).connect(dest)
  osc.start(at)
  osc.stop(at + dur + 0.04)
}

export function playBlip(freq = 880, vel = 1) {
  if (!enabled.value || !master) return
  try {
    const ac = ctx
    if (!ac) return
    if (ac.state === 'suspended') ac.resume()
    onePip(ac, master, ac.currentTime + 0.005, freq, 0.06 * vel, 0.11)
  } catch {
    /* silent */
  }
}

export function playPing(vel = 1) {
  if (!enabled.value || !master) return
  try {
    const ac = ctx
    if (!ac) return
    if (ac.state === 'suspended') ac.resume()
    const t = ac.currentTime + 0.02
    onePip(ac, master, t, 1320, 0.14 * vel, 0.5)
    onePip(ac, master, t + 0.18, 1320, 0.05 * vel, 0.55)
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
      onePip(ac, master, ac.currentTime + 0.05, 1320, 0.12, 0.42)
      return true
    }
    const ac = ctx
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
  return { enabled, toggle, playBlip, playPing }
}
