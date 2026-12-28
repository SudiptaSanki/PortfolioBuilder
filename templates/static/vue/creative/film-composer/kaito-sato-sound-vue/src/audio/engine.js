// Kaito Sato — Web Audio engine for the live 4-stem mixer.
//
// Design rules:
// - NOTHING is created at import or page load. The AudioContext is constructed only when
//   the visitor clicks "Enable Sound", the dock Sound toggle, or any stem pad.
// - Four stems (drums, sub bass, analog synth, tape texture) are synthesised in real time:
//   no audio files, no network requests.
// - Stems share one master chain: sum -> high-pass 24 Hz -> resonant low-pass (the X/Y pad)
//   -> master gain -> analyser -> destination. Each stem has its own pre-master analyser
//   meter, and the master analyser drives the oscilloscope and the 3D sphere.
import { reactive } from 'vue'

export const CUTOFF_MIN = 120
export const CUTOFF_MAX = 9500
export const RES_MIN = 0.7
export const RES_MAX = 17
export const DEFAULT_PAD = { x: 0.75, y: 0.26 }

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const STEM_NAMES = ['drums', 'sub', 'synth', 'tape']
const TRIM = { drums: 0.85, sub: 0.82, synth: 0.62, tape: 0.34 }

export const audio = reactive({
  supported: typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext),
  created: false,
  enabled: false,
  running: false,
  bpm: 112,
  cutoff: CUTOFF_MIN * Math.pow(CUTOFF_MAX / CUTOFF_MIN, DEFAULT_PAD.x),
  resonance: RES_MIN + DEFAULT_PAD.y * (RES_MAX - RES_MIN),
  padX: DEFAULT_PAD.x,
  padY: DEFAULT_PAD.y,
  stems: { drums: false, sub: false, synth: false, tape: false },
  levels: { drums: 0, sub: 0, synth: 0, tape: 0, master: 0 },
  error: '',
})

export const cutoffFromX = (x) => CUTOFF_MIN * Math.pow(CUTOFF_MAX / CUTOFF_MIN, clamp(x, 0, 1))
export const resonanceFromY = (y) => RES_MIN + clamp(y, 0, 1) * (RES_MAX - RES_MIN)
export const xFromCutoff = (hz) =>
  clamp(Math.log(clamp(hz, CUTOFF_MIN, CUTOFF_MAX) / CUTOFF_MIN) / Math.log(CUTOFF_MAX / CUTOFF_MIN), 0, 1)
export const yFromResonance = (q) => clamp((q - RES_MIN) / (RES_MAX - RES_MIN), 0, 1)

let ctx = null
let masterIn = null
let masterFilter = null
let masterGain = null
let masterAnalyser = null
let masterBuf = null
let waveFloat = null
let specByte = null
let stemNodes = {}
let tapeNodes = {}
let synthDelay = null
let noiseBuffer = null
let schedTimer = null
let meterTimer = null
let lastMeterTs = 0
let nextStepTime = 0
let currentStep = 0
let beatOrigin = 0
let masterLevelSmoothed = 0

const stemRms = { drums: 0, sub: 0, synth: 0, tape: 0 }
const stemBuf = new Uint8Array(512)

// --- synthesis helpers -------------------------------------------------------

function makeWhiteNoise(seconds = 1) {
  const len = Math.floor(ctx.sampleRate * seconds)
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < len; i += 1) d[i] = Math.random() * 2 - 1
  return buf
}

function makeTapeBuffer(seconds = 4) {
  const sr = ctx.sampleRate
  const len = Math.floor(sr * seconds)
  const buf = ctx.createBuffer(1, len, sr)
  const d = buf.getChannelData(0)
  let b0 = 0
  let b1 = 0
  let b2 = 0
  let crackle = 0
  for (let i = 0; i < len; i += 1) {
    const white = Math.random() * 2 - 1
    b0 = 0.99765 * b0 + white * 0.099046
    b1 = 0.963 * b1 + white * 0.2965164
    b2 = 0.57 * b2 + white * 1.0526913
    const pink = (b0 + b1 + b2 + white * 0.1848) * 0.16
    const hum = Math.sin((i / sr) * 2 * Math.PI * 50) * 0.008
    if (Math.random() < 0.00016) crackle += (Math.random() * 2 - 1) * 0.6
    crackle *= 0.8
    d[i] = clamp(pink * 0.9 + hum + crackle, -1, 1)
  }
  // short crossfade so the loop seam does not click
  const fade = Math.min(600, Math.floor(len / 8))
  for (let i = 0; i < fade; i += 1) {
    const k = i / fade
    d[i] = d[i] * k + d[len - fade + i] * (1 - k)
  }
  return buf
}

function connectStem(name, node) {
  const s = stemNodes[name]
  if (!s) return
  node.connect(s.gain)
}

function playKick(t, vel = 1) {
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(158, t)
  osc.frequency.exponentialRampToValueAtTime(46, t + 0.13)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(0.95 * vel, t + 0.006)
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3)
  osc.connect(g)
  connectStem('drums', g)
  osc.start(t)
  osc.stop(t + 0.32)
  osc.onended = () => {
    try {
      osc.disconnect()
      g.disconnect()
    } catch (_) {}
  }
}

function playSnare(t, vel = 1) {
  const src = ctx.createBufferSource()
  src.buffer = noiseBuffer
  const bp = ctx.createBiquadFilter()
  bp.type = 'bandpass'
  bp.frequency.value = 1750
  bp.Q.value = 0.75
  const hp = ctx.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = 520
  const g = ctx.createGain()
  g.gain.setValueAtTime(0.42 * vel, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.17)
  src.connect(hp)
  hp.connect(bp)
  bp.connect(g)
  connectStem('drums', g)
  src.start(t, Math.random() * 0.6)
  src.stop(t + 0.2)
  src.onended = () => {
    try {
      src.disconnect()
      hp.disconnect()
      bp.disconnect()
      g.disconnect()
    } catch (_) {}
  }
}

function playHat(t, open = false, vel = 1) {
  const src = ctx.createBufferSource()
  src.buffer = noiseBuffer
  const hp = ctx.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = 7600
  const g = ctx.createGain()
  const dur = open ? 0.16 : 0.045
  g.gain.setValueAtTime((open ? 0.17 : 0.12) * vel, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  src.connect(hp)
  hp.connect(g)
  connectStem('drums', g)
  src.start(t, Math.random() * 0.7)
  src.stop(t + dur + 0.02)
  src.onended = () => {
    try {
      src.disconnect()
      hp.disconnect()
      g.disconnect()
    } catch (_) {}
  }
}

function playSub(t, freq, durSec) {
  const osc = ctx.createOscillator()
  const osc2 = ctx.createOscillator()
  const lp = ctx.createBiquadFilter()
  const g = ctx.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(freq, t)
  osc2.type = 'sine'
  osc2.frequency.setValueAtTime(freq, t)
  lp.type = 'lowpass'
  lp.frequency.setValueAtTime(240, t)
  lp.Q.value = 0.6
  g.gain.setValueAtTime(0.0001, t)
  g.gain.linearRampToValueAtTime(0.6, t + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t + durSec)
  osc.connect(lp)
  osc2.connect(lp)
  lp.connect(g)
  connectStem('sub', g)
  osc.start(t)
  osc2.start(t)
  osc.stop(t + durSec + 0.03)
  osc2.stop(t + durSec + 0.03)
  osc.onended = () => {
    try {
      osc.disconnect()
      osc2.disconnect()
      lp.disconnect()
      g.disconnect()
    } catch (_) {}
  }
}

function playSynth(t, freq, durSec) {
  const o1 = ctx.createOscillator()
  const o2 = ctx.createOscillator()
  const lp = ctx.createBiquadFilter()
  const g = ctx.createGain()
  o1.type = 'sawtooth'
  o2.type = 'sawtooth'
  o1.frequency.setValueAtTime(freq, t)
  o2.frequency.setValueAtTime(freq, t)
  o1.detune.setValueAtTime(-5, t)
  o2.detune.setValueAtTime(6, t)
  lp.type = 'lowpass'
  lp.frequency.setValueAtTime(2300, t)
  lp.Q.value = 1.1
  g.gain.setValueAtTime(0.0001, t)
  g.gain.linearRampToValueAtTime(0.16, t + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t + durSec)
  o1.connect(lp)
  o2.connect(lp)
  lp.connect(g)
  connectStem('synth', g)
  if (synthDelay) g.connect(synthDelay)
  o1.start(t)
  o2.start(t)
  o1.stop(t + durSec + 0.04)
  o2.stop(t + durSec + 0.04)
  o1.onended = () => {
    try {
      o1.disconnect()
      o2.disconnect()
      lp.disconnect()
      g.disconnect()
    } catch (_) {}
  }
}

// 32-step (two-bar) patterns, 16th-note grid at 112 BPM.
const KICK_STEPS = [0, 6, 8, 14, 16, 22, 24, 30]
const SNARE_STEPS = [4, 12, 20, 28]
const OPEN_HAT_STEPS = [10, 26]
const SUB_NOTES = [
  [0, 73.42, 5],
  [6, 73.42, 2],
  [8, 87.31, 2],
  [12, 65.41, 3],
  [16, 73.42, 4],
  [22, 65.41, 3],
  [26, 98.0, 2],
  [29, 87.31, 2],
]
const MELODY = [
  293.66, 0, 440.0, 0, 349.23, 0, 523.25, 0, 659.25, 0, 523.25, 440.0, 349.23, 0, 0, 0,
  293.66, 0, 440.0, 0, 349.23, 0, 523.25, 0, 659.25, 0, 587.33, 523.25, 349.23, 0, 0, 0,
]

function scheduleStep(step, t) {
  const stepDur = 60 / audio.bpm / 4
  if (KICK_STEPS.includes(step)) playKick(t, step === 0 || step === 16 ? 1 : 0.82)
  if (SNARE_STEPS.includes(step)) playSnare(t, step === 12 || step === 28 ? 1 : 0.8)
  if (step % 2 === 0) playHat(t, OPEN_HAT_STEPS.includes(step), step % 4 === 0 ? 1 : 0.72)
  else if (step === 7 || step === 15 || step === 23 || step === 31) playHat(t, false, 0.5)
  for (const [start, freq, steps] of SUB_NOTES) {
    if (start === step) playSub(t, freq, steps * stepDur * 0.92)
  }
  if (MELODY[step]) playSynth(t, MELODY[step], 0.4)
}

function scheduleTick() {
  if (!ctx || ctx.state !== 'running' || !isActive()) return
  const stepDur = 60 / audio.bpm / 4
  if (nextStepTime < ctx.currentTime - 0.2) nextStepTime = ctx.currentTime + 0.05
  while (nextStepTime < ctx.currentTime + 0.14) {
    scheduleStep(currentStep, nextStepTime)
    nextStepTime += stepDur
    currentStep = (currentStep + 1) % 32
  }
}

function isActive() {
  return audio.enabled && STEM_NAMES.some((n) => audio.stems[n])
}

// --- graph -------------------------------------------------------------------

function ensureGraph() {
  const AC = window.AudioContext || window.webkitAudioContext
  ctx = new AC({ latencyHint: 'interactive' })

  masterIn = ctx.createGain()
  masterIn.gain.value = 1
  const hp = ctx.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = 24
  hp.Q.value = 0.5
  masterFilter = ctx.createBiquadFilter()
  masterFilter.type = 'lowpass'
  masterFilter.frequency.value = audio.cutoff
  // Web Audio interprets BiquadFilterNode.Q in dB for low-pass filters; the pad stores
  // linear Q (0.7-17), so convert so the drawn RBJ curve matches what is heard.
  masterFilter.Q.value = 20 * Math.log10(Math.max(audio.resonance, 0.0001))
  masterGain = ctx.createGain()
  masterGain.gain.value = 0
  masterAnalyser = ctx.createAnalyser()
  masterAnalyser.fftSize = 2048
  masterAnalyser.smoothingTimeConstant = 0.82
  masterBuf = new Uint8Array(masterAnalyser.fftSize)
  waveFloat = new Float32Array(masterAnalyser.fftSize)
  specByte = new Uint8Array(masterAnalyser.frequencyBinCount)

  masterIn.connect(hp)
  hp.connect(masterFilter)
  masterFilter.connect(masterGain)
  masterGain.connect(masterAnalyser)
  masterAnalyser.connect(ctx.destination)

  // per-stem gain -> analyser -> master sum
  stemNodes = {}
  for (const name of STEM_NAMES) {
    const gain = ctx.createGain()
    gain.gain.value = 0
    const analyser = ctx.createAnalyser()
    analyser.fftSize = 512
    analyser.smoothingTimeConstant = 0.6
    gain.connect(analyser)
    analyser.connect(masterIn)
    stemNodes[name] = { gain, analyser }
  }

  noiseBuffer = makeWhiteNoise(1)

  // Tape texture stem: looping pink-noise / crackle bed with wow & flutter on playbackRate
  const tapeSrc = ctx.createBufferSource()
  tapeSrc.buffer = makeTapeBuffer(4)
  tapeSrc.loop = true
  tapeSrc.playbackRate.value = 1
  const tapeHP = ctx.createBiquadFilter()
  tapeHP.type = 'highpass'
  tapeHP.frequency.value = 150
  const tapeLP = ctx.createBiquadFilter()
  tapeLP.type = 'lowpass'
  tapeLP.frequency.value = 4200
  const tapeTrim = ctx.createGain()
  tapeTrim.gain.value = 1.25
  tapeSrc.connect(tapeHP)
  tapeHP.connect(tapeLP)
  tapeLP.connect(tapeTrim)
  connectStem('tape', tapeTrim)
  const wow = ctx.createOscillator()
  wow.type = 'sine'
  wow.frequency.value = 0.33
  const wowGain = ctx.createGain()
  wowGain.gain.value = 0.012
  wow.connect(wowGain)
  wowGain.connect(tapeSrc.playbackRate)
  const flutter = ctx.createOscillator()
  flutter.type = 'sine'
  flutter.frequency.value = 5.6
  const flutterGain = ctx.createGain()
  flutterGain.gain.value = 0.0035
  flutter.connect(flutterGain)
  flutterGain.connect(tapeSrc.playbackRate)
  // second, brighter hiss layer for air
  const hissSrc = ctx.createBufferSource()
  hissSrc.buffer = noiseBuffer
  hissSrc.loop = true
  const hissHP = ctx.createBiquadFilter()
  hissHP.type = 'highpass'
  hissHP.frequency.value = 5200
  const hissGain = ctx.createGain()
  hissGain.gain.value = 0.045
  hissSrc.connect(hissHP)
  hissHP.connect(hissGain)
  connectStem('tape', hissGain)

  // Synth stem: slow detuned pad through a delay (arp notes are scheduled into synthDelay too)
  const padMix = ctx.createGain()
  padMix.gain.value = 0.22
  const padLP = ctx.createBiquadFilter()
  padLP.type = 'lowpass'
  padLP.frequency.value = 760
  padLP.Q.value = 0.8
  const padGain = ctx.createGain()
  padGain.gain.value = 0.34
  const padFreqs = [146.83, 220.0, 349.23, 293.66]
  const padDetunes = [-8, 6, -5, 4]
  const padOscs = padFreqs.map((f, i) => {
    const o = ctx.createOscillator()
    o.type = i === 3 ? 'triangle' : 'sawtooth'
    o.frequency.value = f
    o.detune.value = padDetunes[i]
    o.connect(padMix)
    o.start(0)
    return o
  })
  padMix.connect(padLP)
  padLP.connect(padGain)
  connectStem('synth', padGain)

  synthDelay = ctx.createDelay(1.0)
  synthDelay.delayTime.value = (60 / audio.bpm) * 0.75
  const fb = ctx.createGain()
  fb.gain.value = 0.27
  const wet = ctx.createGain()
  wet.gain.value = 0.24
  synthDelay.connect(fb)
  fb.connect(synthDelay)
  synthDelay.connect(wet)
  connectStem('synth', wet)

  tapeNodes = { tapeSrc, wow, flutter, hissSrc, padOscs }
  tapeSrc.start(0)
  hissSrc.start(0)
  wow.start(0)
  flutter.start(0)

  audio.created = true
  audio.error = ''
  beatOrigin = ctx.currentTime
  nextStepTime = ctx.currentTime + 0.08
  currentStep = 0
  if (schedTimer) clearInterval(schedTimer)
  schedTimer = setInterval(scheduleTick, 25)
  startMeterLoop()
}

async function resumeContext() {
  if (!ctx) return
  try {
    if (ctx.state !== 'running') await ctx.resume()
    audio.running = ctx.state === 'running'
  } catch (e) {
    audio.error = 'The browser could not start audio on this device.'
  }
}

function rampMaster(target) {
  if (!masterGain || !ctx) return
  const now = ctx.currentTime
  masterGain.gain.cancelScheduledValues(now)
  masterGain.gain.setTargetAtTime(target, now, 0.035)
}

function applyStemGains() {
  if (!ctx) return
  const now = ctx.currentTime
  for (const name of STEM_NAMES) {
    const node = stemNodes[name]
    if (!node) continue
    const target = audio.enabled && audio.stems[name] ? TRIM[name] : 0
    node.gain.gain.cancelScheduledValues(now)
    node.gain.gain.setTargetAtTime(target, now, 0.03)
  }
}

// --- public controls ---------------------------------------------------------

export async function setSound(on) {
  if (!audio.supported) {
    audio.error = 'Web Audio is not available in this browser.'
    return
  }
  try {
    if (on) {
      if (!ctx) ensureGraph()
      await resumeContext()
      if (!audio.enabled) {
        audio.enabled = true
        // turning on with no stems selected -> play the full four-stem mix
        if (!STEM_NAMES.some((n) => audio.stems[n])) {
          for (const n of STEM_NAMES) audio.stems[n] = true
        }
        nextStepTime = ctx.currentTime + 0.06
        currentStep = 0
        beatOrigin = nextStepTime
      }
      rampMaster(0.85)
      applyStemGains()
    } else {
      audio.enabled = false
      for (const n of STEM_NAMES) audio.stems[n] = false
      rampMaster(0)
      applyStemGains()
    }
  } catch (e) {
    console.error('[kaito-audio] could not start', e)
    audio.error = 'Audio could not start. Check that this tab is allowed to play sound.'
    audio.enabled = false
  }
}

export function toggleSound() {
  return setSound(!audio.enabled)
}

export async function toggleStem(name) {
  if (!STEM_NAMES.includes(name)) return
  if (!audio.supported) {
    audio.error = 'Web Audio is not available in this browser.'
    return
  }
  try {
    if (!ctx) ensureGraph()
    if (!audio.enabled) {
      await resumeContext()
      audio.enabled = true
      for (const n of STEM_NAMES) audio.stems[n] = n === name
      nextStepTime = ctx.currentTime + 0.06
      currentStep = 0
      beatOrigin = nextStepTime
      rampMaster(0.85)
      applyStemGains()
      return
    }
    await resumeContext()
    audio.stems[name] = !audio.stems[name]
    if (!STEM_NAMES.some((n) => audio.stems[n])) {
      audio.enabled = false
      rampMaster(0)
    }
    applyStemGains()
  } catch (e) {
    console.error('[kaito-audio] could not toggle stem', e)
    audio.error = 'Audio could not start. Check that this tab is allowed to play sound.'
  }
}

export function setPad(x, y) {
  const nx = clamp(Number.isFinite(x) ? x : audio.padX, 0, 1)
  const ny = clamp(Number.isFinite(y) ? y : audio.padY, 0, 1)
  audio.padX = nx
  audio.padY = ny
  audio.cutoff = cutoffFromX(nx)
  audio.resonance = resonanceFromY(ny)
  if (ctx && masterFilter) {
    const now = ctx.currentTime
    masterFilter.frequency.setTargetAtTime(audio.cutoff, now, 0.02)
    masterFilter.Q.setTargetAtTime(20 * Math.log10(Math.max(audio.resonance, 0.0001)), now, 0.02)
  }
}

export function resetPad() {
  setPad(DEFAULT_PAD.x, DEFAULT_PAD.y)
}

// --- meters & visual sampling ------------------------------------------------

function startMeterLoop() {
  if (meterTimer) return
  lastMeterTs = performance.now()
  // A timer (not rAF) keeps meter decay reliable even when WebGL rendering is slow.
  meterTimer = setInterval(sampleMeters, 50)
}

function sampleMeters() {
  if (!ctx) return
  const now = performance.now()
  const dt = Math.min(0.25, Math.max(0.02, (now - lastMeterTs) / 1000))
  lastMeterTs = now
  const active = audio.enabled && ctx.state === 'running'
  const tau = active ? 0.15 : 0.055
  const release = Math.exp(-dt / tau)
  for (const name of STEM_NAMES) {
    let target = 0
    if (active && audio.stems[name] && stemNodes[name]) {
      stemNodes[name].analyser.getByteTimeDomainData(stemBuf)
      let sum = 0
      for (let i = 0; i < stemBuf.length; i += 1) {
        const v = (stemBuf[i] - 128) / 128
        sum += v * v
      }
      const rms = Math.sqrt(sum / stemBuf.length)
      target = clamp(rms * 3.6, 0, 1)
    }
    const prev = stemRms[name]
    const next = target > prev ? prev + (target - prev) * Math.min(1, dt * 16) : prev * release
    stemRms[name] = next < 0.0005 ? 0 : next
    audio.levels[name] = Math.round(stemRms[name] * 1000) / 1000
  }
  let mTarget = 0
  if (active) {
    masterAnalyser.getByteTimeDomainData(masterBuf)
    let sum = 0
    for (let i = 0; i < masterBuf.length; i += 1) {
      const v = (masterBuf[i] - 128) / 128
      sum += v * v
    }
    mTarget = clamp(Math.sqrt(sum / masterBuf.length) * 3.0, 0, 1)
  }
  const mPrev = masterLevelSmoothed
  const mNext = mTarget > mPrev ? mPrev + (mTarget - mPrev) * Math.min(1, dt * 14) : mPrev * release
  masterLevelSmoothed = mNext < 0.0005 ? 0 : mNext
  audio.levels.master = Math.round(masterLevelSmoothed * 1000) / 1000
}

export function sampleWaveform(out) {
  if (!ctx || !masterAnalyser || !audio.enabled || ctx.state !== 'running') return false
  masterAnalyser.getFloatTimeDomainData(waveFloat)
  const n = out.length
  const stride = waveFloat.length / n
  for (let i = 0; i < n; i += 1) out[i] = waveFloat[Math.floor(i * stride)]
  return true
}

export function sampleSpectrum(out) {
  if (!ctx || !masterAnalyser || !audio.enabled || ctx.state !== 'running') return false
  masterAnalyser.getByteFrequencyData(specByte)
  const n = out.length
  const maxBin = Math.min(specByte.length, 320)
  for (let i = 0; i < n; i += 1) {
    const bin = Math.floor((i / n) * maxBin)
    out[i] = specByte[bin] / 255
  }
  return true
}

export function getBeatPulse() {
  if (!ctx || !audio.enabled || ctx.state !== 'running') return 0
  const beat = 60 / audio.bpm
  const elapsed = Math.max(0, ctx.currentTime - beatOrigin)
  const phase = (elapsed % beat) / beat
  return 1 - phase
}

export function destroyEngine() {
  if (schedTimer) {
    clearInterval(schedTimer)
    schedTimer = null
  }
  if (meterTimer) {
    clearInterval(meterTimer)
    meterTimer = null
  }
  if (ctx) {
    try {
      ctx.close()
    } catch (_) {}
  }
  ctx = null
  masterIn = null
  masterFilter = null
  masterGain = null
  masterAnalyser = null
  stemNodes = {}
  tapeNodes = {}
  synthDelay = null
  audio.created = false
  audio.enabled = false
  audio.running = false
  for (const n of STEM_NAMES) {
    audio.stems[n] = false
    audio.levels[n] = 0
  }
  audio.levels.master = 0
}
