<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { STEMS, PAD_PRESETS } from '../data/content.js'
import {
  audio,
  toggleSound,
  toggleStem,
  setPad,
  resetPad,
  sampleWaveform,
} from '../audio/engine.js'
import { buildCurvePath, formatHz } from '../audio/filterCurve.js'

const padEl = ref(null)
const scopeCanvas = ref(null)
const dragging = ref(false)

const curvePath = computed(() => buildCurvePath(audio.cutoff, audio.resonance, 300, 120, 84))
const cutoffLabel = computed(() => formatHz(audio.cutoff))
const resLabel = computed(() => `${audio.resonance.toFixed(1)} Q`)
const padValueText = computed(
  () => `Cut-off ${cutoffLabel.value}, resonance ${audio.resonance.toFixed(1)} Q. Use arrow keys to adjust.`
)
const statusLabel = computed(() => (audio.enabled ? 'ENGINE LIVE' : 'STANDBY'))

function isPreset(p) {
  return Math.abs(audio.padX - p.x) < 0.035 && Math.abs(audio.padY - p.y) < 0.035
}

const mood = computed(() => {
  const c = audio.cutoff
  const q = audio.resonance
  let base = 'OPEN AIR'
  if (c < 850) base = 'SUBMERGED'
  else if (c < 2600) base = 'DEEP CUT'
  else if (c < 5600) base = 'WARM PASS'
  if (q > 10.5) return `${base} · PEAKING`
  if (q > 6.5) return `${base} · RESONANT`
  return `${base} · SOFT`
})

const moodNote = computed(() => {
  if (audio.cutoff < 850) return 'Low-pass closes around the sub. Only the bottom octave survives.'
  if (audio.cutoff < 2600) return 'Upper harmonics fall away; synth arps turn into dark felt.'
  if (audio.cutoff < 5600) return 'Tape hiss and hats sit just inside the pass band.'
  return 'The full spectrum is open — hats, air and resonance peak cut through.'
})

const masterDbText = computed(() => {
  if (!audio.enabled || audio.levels.master <= 0.0005) return '−∞ dB'
  const db = 20 * Math.log10(Math.max(audio.levels.master / 3, 0.0005))
  return `−${Math.abs(db).toFixed(1)} dB`
})

function updatePadFromEvent(e) {
  const el = padEl.value
  if (!el) return
  const r = el.getBoundingClientRect()
  if (!r.width || !r.height) return
  const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
  const y = Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / r.height))
  setPad(x, y)
}

function onPadDown(e) {
  if (e.pointerType === 'mouse' && e.button !== 0) return
  dragging.value = true
  try {
    padEl.value?.setPointerCapture(e.pointerId)
  } catch (_) {}
  updatePadFromEvent(e)
  e.preventDefault()
}
function onPadMove(e) {
  if (!dragging.value) return
  updatePadFromEvent(e)
}
function onPadUp(e) {
  if (!dragging.value) return
  dragging.value = false
  try {
    padEl.value?.releasePointerCapture(e.pointerId)
  } catch (_) {}
}
function onPadKey(e) {
  const step = e.shiftKey ? 0.1 : 0.04
  let x = audio.padX
  let y = audio.padY
  let handled = true
  switch (e.key) {
    case 'ArrowLeft':
      x -= step
      break
    case 'ArrowRight':
      x += step
      break
    case 'ArrowDown':
      y -= step
      break
    case 'ArrowUp':
      y += step
      break
    case 'Home':
      x = 0
      break
    case 'End':
      x = 1
      break
    default:
      handled = false
  }
  if (!handled) return
  e.preventDefault()
  setPad(x, y)
}

// ---- master oscilloscope ----------------------------------------------------
let ctx = null
let raf = 0
let ro = null
let io = null
let visible = true
let reduced = false
let sw = 0
let sh = 0
let sdpr = 1
const scopeData = new Float32Array(256)
let scopeStarted = 0

function resizeScope() {
  const c = scopeCanvas.value
  if (!c) return
  const rect = c.getBoundingClientRect()
  sw = Math.max(2, Math.round(rect.width))
  sh = Math.max(2, Math.round(rect.height))
  sdpr = Math.min(window.devicePixelRatio || 1, 2)
  c.width = Math.round(sw * sdpr)
  c.height = Math.round(sh * sdpr)
  drawScope(reduced ? 0 : (performance.now() - scopeStarted) / 1000)
}

function drawScope(ts) {
  if (!ctx || sw < 2) return
  const t = ts
  ctx.setTransform(sdpr, 0, 0, sdpr, 0, 0)
  ctx.clearRect(0, 0, sw, sh)
  // graticule
  ctx.lineWidth = 1
  ctx.strokeStyle = 'rgba(244,244,245,0.07)'
  const vcols = 12
  for (let i = 1; i < vcols; i += 1) {
    const x = Math.round((i / vcols) * sw) + 0.5
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, sh)
    ctx.stroke()
  }
  for (let i = 1; i < 4; i += 1) {
    const y = Math.round((i / 4) * sh) + 0.5
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(sw, y)
    ctx.stroke()
  }
  ctx.strokeStyle = 'rgba(34,211,238,0.16)'
  ctx.beginPath()
  ctx.moveTo(0, Math.round(sh / 2) + 0.5)
  ctx.lineTo(sw, Math.round(sh / 2) + 0.5)
  ctx.stroke()

  const active = audio.enabled && sampleWaveform(scopeData)
  const pts = []
  const n = 180
  for (let i = 0; i <= n; i += 1) {
    const u = i / n
    let v
    if (active) {
      const idx = Math.floor(u * (scopeData.length - 1))
      v = Math.max(-1, Math.min(1, scopeData[idx] * 2.1))
    } else {
      v =
        Math.sin(u * Math.PI * 2 * 5 + t * 3.1) * 0.5 +
        Math.sin(u * Math.PI * 2 * 11 - t * 1.7) * 0.11 +
        Math.sin(u * Math.PI * 2 * 2 + t * 0.8) * 0.12
    }
    pts.push([u * sw, sh / 2 - v * sh * 0.4])
  }
  const stroke = ctx.createLinearGradient(0, 0, sw, 0)
  stroke.addColorStop(0, '#8B5CF6')
  stroke.addColorStop(0.55, '#22D3EE')
  stroke.addColorStop(1, '#22D3EE')
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.beginPath()
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])))
  ctx.strokeStyle = 'rgba(34,211,238,0.16)'
  ctx.lineWidth = 7
  ctx.stroke()
  ctx.strokeStyle = stroke
  ctx.lineWidth = 2
  ctx.stroke()

  // ghost second trace (slower phase echo)
  ctx.beginPath()
  for (let i = 0; i <= n; i += 1) {
    const u = i / n
    const idx = (Math.floor(u * (scopeData.length - 1)) + 17) % scopeData.length
    const v = active
      ? Math.max(-1, Math.min(1, scopeData[idx] * 1.4))
      : Math.sin(u * Math.PI * 2 * 5 + t * 3.1 + 0.7) * 0.36
    const x = u * sw
    const y = sh / 2 - v * sh * 0.4
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.strokeStyle = 'rgba(139,92,246,0.34)'
  ctx.lineWidth = 1.2
  ctx.stroke()
}

function scopeLoop(ts) {
  raf = requestAnimationFrame(scopeLoop)
  if (!visible || document.hidden) return
  drawScope((ts - scopeStarted) / 1000)
}

onMounted(() => {
  const c = scopeCanvas.value
  if (!c) return
  ctx = c.getContext('2d')
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  scopeStarted = performance.now()
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(resizeScope)
    ro.observe(c)
  }
  window.addEventListener('resize', resizeScope)
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
      },
      { rootMargin: '8% 0px' }
    )
    io.observe(c)
  }
  resizeScope()
  if (!reduced) raf = requestAnimationFrame(scopeLoop)
  else drawScope(0)
})

onBeforeUnmount(() => {
  if (raf) cancelAnimationFrame(raf)
  if (ro) ro.disconnect()
  if (io) io.disconnect()
  window.removeEventListener('resize', resizeScope)
})
</script>

<template>
  <section id="mixer" class="mixer section" aria-labelledby="mixer-title">
    <div class="mixer__backdrop" aria-hidden="true"></div>
    <div class="container">
      <header class="section-head reveal">
        <div class="section-head__left">
          <span class="eyebrow"><i class="eyebrow__no">01</i> PLAY THE ROOM · LIVE CONSOLE</span>
          <h2 id="mixer-title" class="section-title">Four stems. Two hands.<br /><span class="grad">One filter.</span></h2>
        </div>
        <div class="section-head__right">
          <p>
            This is not a video of a mixer. Every voice is generated live in the Web Audio engine —
            toggle a channel, drag the X/Y pad, and watch the 3D sphere and meters follow.
          </p>
          <div class="mixer__status">
            <span class="mixer__status-pill" :class="{ 'is-live': audio.enabled }" data-testid="mixer-status">
              <i :class="{ 'is-live': audio.enabled }"></i>{{ statusLabel }}
            </span>
            <button type="button" class="mixer__power" :class="{ 'is-on': audio.enabled }" :aria-pressed="audio.enabled" data-testid="mixer-power" @click="toggleSound()">
              {{ audio.enabled ? 'Mute all' : 'Enable sound' }}
            </button>
          </div>
        </div>
      </header>

      <div class="mixer__console reveal" data-testid="mixer-console" style="--i: 1">
        <div class="mixer__left">
          <div class="mixer__block-head">
            <span class="mono-label">4-STEM MIXER</span>
            <span class="mono-label mono-label--dim">KICK · SUB · SAW · TAPE</span>
          </div>
          <div class="stems" role="group" aria-label="Four stem channels">
            <article
              v-for="s in STEMS"
              :key="s.id"
              class="stem"
              :class="{ 'is-on': audio.stems[s.id], 'is-live': audio.enabled && audio.stems[s.id] }"
              :data-testid="'stem-' + s.id"
            >
              <div class="stem__top">
                <span class="stem__idx">{{ s.index }}</span>
                <span class="stem__state">{{ audio.enabled && audio.stems[s.id] ? 'ON' : 'OFF' }}</span>
              </div>

              <div class="stem__body">
                <button
                  class="stem__pad"
                  type="button"
                  role="switch"
                  :aria-checked="!!audio.stems[s.id]"
                  :aria-label="s.name + ' stem'"
                  :data-testid="'stem-toggle-' + s.id"
                  @click="toggleStem(s.id)"
                >
                  <span class="stem__icon" aria-hidden="true">
                    <svg v-if="s.id === 'drums'" viewBox="0 0 32 32">
                      <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="1.6" />
                      <circle cx="16" cy="16" r="3.2" fill="currentColor" />
                      <path d="M16 2v5M16 25v5M2 16h5M25 16h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
                    </svg>
                    <svg v-else-if="s.id === 'sub'" viewBox="0 0 32 32">
                      <path d="M2 16c2.5-9 5-9 7.5 0s5 9 7.5 0 5-9 7.5 0 3.4 9 5.5 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                      <path d="M2 26h28" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 3" />
                    </svg>
                    <svg v-else-if="s.id === 'synth'" viewBox="0 0 32 32">
                      <path d="M2 24L11 8v16L20 8v16L29 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    <svg v-else viewBox="0 0 32 32">
                      <circle cx="10.5" cy="16" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6" />
                      <circle cx="21.5" cy="16" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6" />
                      <circle cx="10.5" cy="16" r="1.6" fill="currentColor" />
                      <circle cx="21.5" cy="16" r="1.6" fill="currentColor" />
                      <path d="M8 16h16" stroke="currentColor" stroke-width="1.2" />
                    </svg>
                  </span>
                  <span class="stem__name">{{ s.name }}</span>
                  <span class="stem__spec">{{ s.spec }}</span>
                  <span class="stem__led" aria-hidden="true"></span>
                </button>

                <div
                  class="stem__meter"
                  :data-testid="'meter-' + s.id"
                  :data-level="audio.levels[s.id]"
                  role="meter"
                  :aria-label="s.name + ' output level'"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  :aria-valuenow="Math.round(audio.levels[s.id] * 100)"
                >
                  <span class="stem__meter-fill" :style="{ transform: `scaleY(${Math.max(0.025, audio.levels[s.id])})` }"></span>
                  <span class="stem__meter-leds" aria-hidden="true"></span>
                </div>
              </div>

              <p class="stem__detail">{{ s.detail }}</p>
              <div class="stem__foot">
                <span>TRIM {{ s.trim }}</span>
                <span>{{ audio.enabled && audio.stems[s.id] ? 'SIGNAL' : 'MUTED' }}</span>
              </div>
            </article>
          </div>
        </div>

        <div class="mixer__right">
          <div class="mixer__block-head">
            <span class="mono-label">X / Y FILTER PAD</span>
            <span class="mono-label mono-label--dim">DRAG · CLICK · ARROW KEYS</span>
          </div>

          <div class="pad">
            <div class="pad__presets" role="group" aria-label="Filter pad presets">
              <button
                v-for="p in PAD_PRESETS"
                :key="p.id"
                type="button"
                class="chip"
                :class="{ 'is-active': isPreset(p) }"
                :aria-pressed="isPreset(p)"
                :data-testid="'preset-' + p.id"
                @click="setPad(p.x, p.y)"
              >
                {{ p.label }}
              </button>
              <button type="button" class="chip chip--ghost" data-testid="pad-reset" @click="resetPad">Reset</button>
            </div>

            <div class="pad__body">
              <div
                ref="padEl"
                class="xy-pad"
                :class="{ 'is-dragging': dragging }"
                tabindex="0"
                role="slider"
                aria-label="X/Y filter pad: left and right arrows change cut-off, up and down arrows change resonance"
                :aria-valuetext="padValueText"
                :aria-valuenow="Math.round(audio.padX * 100)"
                aria-valuemin="0"
                aria-valuemax="100"
                data-testid="xy-pad"
                :data-cutoff="Math.round(audio.cutoff)"
                :data-resonance="audio.resonance.toFixed(2)"
                @pointerdown="onPadDown"
                @pointermove="onPadMove"
                @pointerup="onPadUp"
                @pointercancel="onPadUp"
                @keydown="onPadKey"
              >
                <span class="xy-pad__grid" aria-hidden="true"></span>
                <svg class="xy-pad__curve" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="xyCurve" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stop-color="#8B5CF6" />
                      <stop offset="0.55" stop-color="#22D3EE" />
                      <stop offset="1" stop-color="#F4F4F5" />
                    </linearGradient>
                    <linearGradient id="xyFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stop-color="#22D3EE" stop-opacity=".42" />
                      <stop offset="1" stop-color="#22D3EE" stop-opacity="0" />
                    </linearGradient>
                  </defs>
                  <path :d="`${curvePath} L300,120 L0,120 Z`" fill="url(#xyFill)" opacity=".55" />
                  <path :d="curvePath" fill="none" stroke="url(#xyCurve)" stroke-width="2.6" vector-effect="non-scaling-stroke" />
                </svg>

                <span class="xy-pad__cross xy-pad__cross--v" :style="{ left: audio.padX * 100 + '%' }" aria-hidden="true"></span>
                <span class="xy-pad__cross xy-pad__cross--h" :style="{ bottom: audio.padY * 100 + '%' }" aria-hidden="true"></span>

                <span class="xy-pad__thumb" :style="{ left: audio.padX * 100 + '%', bottom: audio.padY * 100 + '%' }" aria-hidden="true">
                  <i></i>
                </span>

                <span class="xy-pad__axis xy-pad__axis--x" aria-hidden="true">CUT-OFF →</span>
                <span class="xy-pad__axis xy-pad__axis--y" aria-hidden="true">← RESONANCE</span>
                <span class="xy-pad__corner xy-pad__corner--bl" aria-hidden="true">120 Hz</span>
                <span class="xy-pad__corner xy-pad__corner--br" aria-hidden="true">9.5 kHz</span>
                <span class="xy-pad__corner xy-pad__corner--tl" aria-hidden="true">17 Q</span>
                <span class="xy-pad__corner xy-pad__corner--tr" aria-hidden="true">0.7 Q</span>
              </div>

              <div class="pad__readouts">
                <div class="readout">
                  <span class="readout__k">CUT-OFF</span>
                  <strong class="readout__v" data-testid="cutoff-readout">{{ cutoffLabel }}</strong>
                  <span class="readout__s">LOW-PASS · 12 dB/OCT</span>
                </div>
                <div class="readout">
                  <span class="readout__k">RESONANCE</span>
                  <strong class="readout__v" data-testid="res-readout">{{ resLabel }}</strong>
                  <span class="readout__s">Q · FEEDBACK PEAK</span>
                </div>
                <div class="readout readout--mood">
                  <span class="readout__k">FILTER MOOD</span>
                  <strong class="readout__v" data-testid="mood-readout">{{ mood }}</strong>
                  <span class="readout__s">{{ moodNote }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="mixer__scope" data-testid="mixer-scope">
          <div class="mixer__scope-head">
            <span class="scope-title"><i class="scope-dot" :class="{ 'is-live': audio.enabled }"></i>MASTER OUT · OSCILLOSCOPE</span>
            <span class="scope-meta">
              <b data-testid="master-db">{{ masterDbText }}</b>
              <span>D MINOR</span>
              <span>112.0 BPM</span>
              <span>440.0 Hz</span>
            </span>
          </div>
          <div class="mixer__scope-screen">
            <canvas ref="scopeCanvas" class="mixer__scope-canvas" aria-label="Master output oscilloscope"></canvas>
            <span v-if="!audio.enabled" class="mixer__scope-hint">STANDBY — tap a stem pad or press Enable Sound</span>
            <span v-else class="mixer__scope-hint mixer__scope-hint--live">LIVE · 4-STEM BUS → LOW-PASS → OUT</span>
          </div>
          <div class="mixer__master-meter" aria-hidden="true">
            <span :style="{ transform: `scaleX(${Math.max(0.008, audio.levels.master)})` }"></span>
          </div>
        </div>
      </div>

      <p v-if="audio.error" class="mixer__error" role="status">{{ audio.error }}</p>
    </div>
  </section>
</template>
