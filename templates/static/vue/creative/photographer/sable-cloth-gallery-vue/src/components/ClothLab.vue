<script setup>
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useReducedMotion } from '../composables/useReducedMotion'
import { playPull, playTick } from '../composables/useAudio'

const { reduced } = useReducedMotion()

const DEFAULTS = { tension: 68, density: 22, mesh: 156, viscosity: 6, pressure: 62, ink: 'violet' }
const state = reactive({ ...DEFAULTS })

const PULL_MS = 1050

const pulling = ref(false)
const pulled = ref(true)

const canvasRef = ref(null)
const wrapRef = ref(null)
let ctx = null
let inkCanvas = null
let inkCtx = null
let cssW = 0
let cssH = 0
let dpr = 1
let raf = 0
let ro = null
let io = null
let visible = true
let pullStart = 0
let lastT = 0

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

// ---- Derived readings ------------------------------------------------------
const deposit = computed(() => {
  const openness = 52 - ((state.mesh - 48) / 257) * 34
  return (0.35 + (openness / 100) * 0.65) * (7 + (state.pressure / 100) * 19) * (0.55 + state.viscosity / 18)
})
const openness = computed(() => Math.round(52 - ((state.mesh - 48) / 257) * 34))
const tensionN = computed(() => (6 + (state.tension / 100) * 34).toFixed(1))
const deflection = computed(() => (Math.pow(1 - state.tension / 100, 1.4) * 6.5 + 0.25).toFixed(1))
const lpi = computed(() => Math.round(28 + state.mesh / 9))

const status = computed(() => {
  const d = deposit.value
  if (d > 15) {
    return {
      key: 'flood',
      label: 'Flooded',
      text: 'Ink pools under the screen and halos past the edge. Ease the pressure, thin the ink, or move up to a finer mesh.',
    }
  }
  if (d < 4) {
    return {
      key: 'starve',
      label: 'Starved',
      text: 'The screen is starving — dots break up and the cloth shows through. Drop the mesh count or add a little pressure.',
    }
  }
  if (state.tension < 32) {
    return {
      key: 'slack',
      label: 'Slack cloth',
      text: `Deposit is even at ${d.toFixed(1)} g/m², but the cloth is slack at ${tensionN.value} N/cm: the screen will stick and the edge will smear. Lift tension past 40 N/cm.`,
    }
  }
  return {
    key: 'clean',
    label: 'Clean pull',
    text: `Even deposit at ${d.toFixed(1)} g/m² with a holdable edge. ${lpi.value} lpi dots stand apart at ${deflection.value} mm deflection — ready for the rack.`,
  }
})

const summary = computed(
  () =>
    `Simulated cloth at ${state.tension} percent tension (${tensionN.value} newtons per centimetre), ${state.density} threads per centimetre, ${state.mesh} mesh screen, ink deposit ${deposit.value.toFixed(1)} grams per square metre. Status: ${status.value.label}.`
)

const PRESETS = [
  { id: 'silk', name: 'Silk 305', set: { tension: 86, density: 34, mesh: 305, viscosity: 4, pressure: 48, ink: 'violet' } },
  { id: 'rag', name: 'Cotton rag', set: { tension: 68, density: 22, mesh: 156, viscosity: 6, pressure: 62, ink: 'violet' } },
  { id: 'open', name: 'Open weave', set: { tension: 36, density: 10, mesh: 62, viscosity: 5, pressure: 58, ink: 'lime' } },
  { id: 'heavy', name: 'Heavy ink', set: { tension: 54, density: 18, mesh: 86, viscosity: 10, pressure: 96, ink: 'split' } },
]

const activePreset = computed(() => {
  const hit = PRESETS.find((p) => Object.keys(p.set).every((k) => p.set[k] === state[k]))
  return hit ? hit.id : ''
})

const SLIDERS = [
  { key: 'tension', label: 'Cloth tension', min: 0, max: 100, step: 1, unit: '' },
  { key: 'density', label: 'Threads per cm', min: 8, max: 40, step: 1, unit: '' },
  { key: 'mesh', label: 'Mesh count', min: 48, max: 305, step: 1, unit: '' },
  { key: 'viscosity', label: 'Ink viscosity', min: 1, max: 10, step: 1, unit: '' },
  { key: 'pressure', label: 'Squeegee pressure', min: 0, max: 100, step: 1, unit: '' },
]

const INKS = [
  { id: 'violet', name: 'Electric violet', swatch: '#8B5CF6' },
  { id: 'lime', name: 'Acid lime', swatch: '#84CC16' },
  { id: 'split', name: 'Split fountain', swatch: 'linear-gradient(90deg,#8B5CF6,#84CC16)' },
]

function setPreset(p) {
  Object.assign(state, p.set)
  playTick(0.7)
}

function resetLab() {
  Object.assign(state, DEFAULTS)
  pulled.value = true
  pulling.value = false
  playTick(0.6)
  nextTick(() => rebuild())
}

function setInk(id) {
  state.ink = id
  playTick(0.6)
}

function onSlide() {
  playTick(0.35)
}

// ---- Canvas simulation -----------------------------------------------------
const PAD = 26

function sizeCanvas() {
  const wrap = wrapRef.value
  const c = canvasRef.value
  if (!wrap || !c) return
  const rect = wrap.getBoundingClientRect()
  cssW = Math.max(1, Math.round(rect.width))
  cssH = Math.max(1, Math.round(rect.height))
  dpr = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1)
  c.width = Math.round(cssW * dpr)
  c.height = Math.round(cssH * dpr)
  ctx = c.getContext('2d')
  rebuild()
}

function inkColorAt(u) {
  if (state.ink === 'lime') return [132, 204, 22]
  if (state.ink === 'split') {
    const r = Math.round(139 + (132 - 139) * u)
    const g = Math.round(92 + (204 - 92) * u)
    const b = Math.round(246 + (22 - 246) * u)
    return [r, g, b]
  }
  return [139, 92, 246]
}

function buildInkLayer() {
  if (!inkCanvas) return
  inkCanvas.width = Math.round(cssW * dpr)
  inkCanvas.height = Math.round(cssH * dpr)
  inkCtx = inkCanvas.getContext('2d')
  inkCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
  inkCtx.clearRect(0, 0, cssW, cssH)

  const w = cssW
  const h = cssH
  if (w < 4 || h < 4) return
  const cw = w - PAD * 2
  const ch = h - PAD * 2

  const pitch = clamp(22 - ((state.mesh - 48) / 257) * 14, 7.5, 22) // finer mesh → finer dot
  const d = deposit.value
  const coverage = clamp(d / 18, 0.06, 1)
  const baseR = pitch * 0.46 * (0.18 + coverage * 0.58)
  const rowStep = pitch * 0.866

  inkCtx.save()
  inkCtx.beginPath()
  inkCtx.rect(PAD + 1, PAD + 1, cw - 2, ch - 2)
  inkCtx.clip()

  let row = 0
  for (let y = PAD - rowStep; y < h - PAD + rowStep; y += rowStep, row++) {
    const offset = (row % 2) * (pitch / 2)
    for (let x = PAD - pitch + offset; x < w - PAD + pitch; x += pitch) {
      const u = clamp((x - PAD) / cw, 0, 1)
      const v = clamp((y - PAD) / ch, 0, 1)
      // sparse scatter when the deposit is low (starved screen)
      const hsh = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1
      if (hsh > 0.25 + coverage * 1.05) continue
      // pressure is heavier in the centre pass; tension sags dots toward the slack edge
      const sag = (1 - state.tension / 100) * 5
      const yy = y + Math.sin(u * Math.PI) * sag * 0.4
      const r = baseR * (0.72 + 0.42 * Math.abs(Math.sin(x * 0.031 + y * 0.047 + state.pressure * 0.05)))
      const [cr, cg, cb] = inkColorAt(u)
      inkCtx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${0.88})`
      inkCtx.beginPath()
      inkCtx.arc(x, yy, Math.max(0.7, r), 0, Math.PI * 2)
      inkCtx.fill()
    }
  }
  inkCtx.restore()
}

function drawScene(t, progress) {
  if (!ctx) return
  const w = cssW
  const h = cssH
  if (w < 4 || h < 4) return
  const cw = w - PAD * 2
  const ch = h - PAD * 2

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)

  // dark table
  ctx.fillStyle = '#0c1022'
  ctx.fillRect(0, 0, w, h)

  // soft cloth bed
  ctx.fillStyle = '#131936'
  ctx.fillRect(PAD, PAD, cw, ch)

  const taut = state.tension / 100
  const sag = 1 - taut
  const ampX = 0.4 + sag * 11
  const ampY = 0.6 + sag * 15

  const cols = Math.round(24 + ((state.density - 8) / 32) * 42) // 24 … 66
  const rows = Math.max(10, Math.round(cols * (ch / cw) * 0.86))

  // warp threads (vertical)
  for (let c = 0; c <= cols; c++) {
    const u = c / cols
    const baseX = PAD + u * cw
    ctx.beginPath()
    for (let y = 0; y <= ch; y += 9) {
      const v = y / ch
      const env = Math.sin(Math.PI * v)
      const x =
        baseX +
        Math.sin(v * 5.4 + t * 0.65 + u * 5.2) * ampX * env +
        Math.cos(u * 3.4 + t * 0.4) * ampX * 0.35 * env
      const yy = PAD + y
      if (y === 0) ctx.moveTo(x, yy)
      else ctx.lineTo(x, yy)
    }
    const accent = c % 7 === 0
    const marker = c === 6
    ctx.strokeStyle = accent
      ? 'rgba(139, 92, 246, 0.72)'
      : marker
        ? 'rgba(132, 204, 22, 0.78)'
        : 'rgba(248, 250, 252, 0.23)'
    ctx.lineWidth = accent || marker ? 1.35 : 1
    ctx.stroke()
  }

  // weft threads (horizontal)
  for (let r = 0; r <= rows; r++) {
    const v = r / rows
    const baseY = PAD + v * ch
    ctx.beginPath()
    for (let x = 0; x <= cw; x += 9) {
      const u = x / cw
      const env = Math.sin(Math.PI * u)
      const y = baseY + Math.sin(u * 4.8 + t * 0.58 + v * 6.4) * ampY * env
      const xx = PAD + x
      if (x === 0) ctx.moveTo(xx, y)
      else ctx.lineTo(xx, y)
    }
    const marker = r === 3
    ctx.strokeStyle = marker ? 'rgba(132, 204, 22, 0.62)' : 'rgba(248, 250, 252, 0.16)'
    ctx.lineWidth = marker ? 1.25 : 1
    ctx.stroke()
  }

  // selvedge frame — two hairlines only, no box
  ctx.strokeStyle = 'rgba(139, 92, 246, 0.45)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(PAD, PAD + 8)
  ctx.lineTo(PAD, PAD)
  ctx.lineTo(PAD + 14, PAD)
  ctx.moveTo(w - PAD - 14, PAD)
  ctx.lineTo(w - PAD, PAD)
  ctx.lineTo(w - PAD, PAD + 8)
  ctx.stroke()

  // ink halftone, revealed left → right by the squeegee pass
  if ((pulled.value || pulling.value) && inkCanvas && progress > 0) {
    ctx.save()
    if (progress < 1) {
      ctx.beginPath()
      ctx.rect(0, 0, PAD + progress * (cw + 14), h)
      ctx.clip()
    }
    ctx.drawImage(inkCanvas, 0, 0, w, h)
    ctx.restore()
  }

  // the squeegee blade while a pull is in flight
  if (pulling.value && progress < 1) {
    const sx = PAD + progress * cw
    ctx.fillStyle = 'rgba(248, 250, 252, 0.94)'
    ctx.fillRect(sx - 8, PAD - 8, 16, ch + 16)
    ctx.fillStyle = '#8B5CF6'
    ctx.fillRect(sx - 8, PAD - 8, 4, ch + 16)
    ctx.fillStyle = '#84CC16'
    ctx.fillRect(sx + 5, PAD - 8, 3, ch + 16)
  }

  // caption ticks
  ctx.fillStyle = 'rgba(248, 250, 252, 0.5)'
  ctx.font = '600 10px "Commit Mono", monospace'
  ctx.fillText(`${state.density} THR/CM`, PAD, h - 9)
  ctx.fillText(`${state.mesh} MESH · ${lpi.value} LPI`, w - PAD - 122, h - 9)
}

function rebuild() {
  if (cssW < 4) return
  buildInkLayer()
  drawScene(reduced.value ? 0 : lastT, pulling.value ? pullProgress() : pulled.value ? 1 : 0)
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

function pullProgress() {
  if (!pulling.value) return pulled.value ? 1 : 0
  const p = clamp((performance.now() - pullStart) / PULL_MS, 0, 1)
  return easeInOutCubic(p)
}

function tick(now) {
  raf = requestAnimationFrame(tick)
  if (reduced.value) return
  const dt = Math.min(0.05, lastT ? (now - lastT) / 1000 : 0.016)
  lastT = now
  // A pull always runs to completion even if the canvas scrolled out of view.
  if (pulling.value) {
    const p = clamp((now - pullStart) / PULL_MS, 0, 1)
    if (p >= 1) {
      pulling.value = false
      pulled.value = true
      drawScene(now / 1000, 1)
      return
    }
    if (visible && !document.hidden) drawScene(now / 1000, easeInOutCubic(p))
    return
  }
  if (!visible || document.hidden) return
  drawScene(now / 1000, pulled.value ? 1 : 0)
}

function pullPrint() {
  if (pulling.value) return
  playPull(1)
  pulled.value = false
  if (reduced.value) {
    pulled.value = true
    buildInkLayer()
    drawScene(0, 1)
    return
  }
  pulling.value = true
  pullStart = performance.now()
  buildInkLayer()
}

watch(
  () => [state.tension, state.density, state.mesh, state.viscosity, state.pressure, state.ink],
  () => {
    rebuild()
  }
)

watch(reduced, (r) => {
  if (r) {
    pulling.value = false
    pulled.value = true
    nextTick(() => rebuild())
  }
})

onMounted(() => {
  inkCanvas = document.createElement('canvas')
  sizeCanvas()
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => sizeCanvas())
    if (wrapRef.value) ro.observe(wrapRef.value)
  }
  if (typeof IntersectionObserver !== 'undefined' && wrapRef.value) {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0] ? entries[0].isIntersecting : true
      },
      { threshold: 0.02 }
    )
    io.observe(wrapRef.value)
  }
  raf = requestAnimationFrame(tick)
})

onUnmounted(() => {
  cancelAnimationFrame(raf)
  if (ro) ro.disconnect()
  if (io) io.disconnect()
})
</script>

<template>
  <div class="lab" data-lab>
    <div class="lab-stage-col">
      <div ref="wrapRef" class="lab-wrap" data-lab-wrap>
        <canvas
          ref="canvasRef"
          class="lab-canvas"
          role="img"
          :aria-label="summary"
          data-lab-canvas
        ></canvas>
        <span v-if="!reduced" class="lab-tag" aria-hidden="true">live simulation · 4-colour station</span>
      </div>

      <div class="lab-status" :class="`is-${status.key}`" role="status" aria-live="polite" data-lab-status :data-key="status.key">
        <span class="lab-status-label">{{ status.label }}</span>
        <span class="lab-status-text">{{ status.text }}</span>
      </div>
    </div>

    <div class="lab-controls">
      <div class="lab-presets" role="group" aria-label="Lab presets">
        <button
          v-for="p in PRESETS"
          :key="p.id"
          type="button"
          class="lab-preset"
          :class="{ 'is-on': activePreset === p.id }"
          :aria-pressed="activePreset === p.id"
          :data-preset="p.id"
          @click="setPreset(p)"
        >{{ p.name }}</button>
      </div>

      <div class="lab-sliders">
        <label v-for="s in SLIDERS" :key="s.key" class="lab-slider">
          <span class="lab-slider-top">
            <span class="lab-slider-name">{{ s.label }}</span>
            <output class="lab-slider-val" :for="`lab-${s.key}`" :data-slider-val="s.key">{{ state[s.key] }}</output>
          </span>
          <input
            :id="`lab-${s.key}`"
            v-model.number="state[s.key]"
            type="range"
            :min="s.min"
            :max="s.max"
            :step="s.step"
            :name="s.key"
            :style="{ '--fill': `${((state[s.key] - s.min) / (s.max - s.min)) * 100}%` }"
            :data-slider="s.key"
            @input="onSlide"
          />
        </label>
      </div>

      <div class="lab-ink-row">
        <span class="lab-ink-label" id="lab-ink-label">Ink</span>
        <div class="lab-inks" role="radiogroup" aria-labelledby="lab-ink-label">
          <button
            v-for="k in INKS"
            :key="k.id"
            type="button"
            role="radio"
            class="lab-ink"
            :class="{ 'is-on': state.ink === k.id }"
            :aria-checked="state.ink === k.id"
            :data-ink="k.id"
            @click="setInk(k.id)"
          >
            <span class="lab-ink-swatch" :style="{ background: k.swatch }" aria-hidden="true"></span>
            <span class="lab-ink-name">{{ k.name }}</span>
          </button>
        </div>
      </div>

      <div class="lab-actions">
        <button type="button" class="btn btn--lime lab-pull" :disabled="pulling" data-pull @click="pullPrint">
          {{ pulling ? 'Pulling…' : 'Pull a print' }}
        </button>
        <button type="button" class="btn btn--ghost" data-lab-reset @click="resetLab">Reset lab</button>
      </div>

      <dl class="lab-read" aria-label="Live readouts">
        <div>
          <dt>Thread tension</dt>
          <dd><b data-read="tension">{{ tensionN }}</b> N/cm</dd>
        </div>
        <div>
          <dt>Deflection</dt>
          <dd><b data-read="deflection">{{ deflection }}</b> mm</dd>
        </div>
        <div>
          <dt>Mesh openness</dt>
          <dd><b data-read="openness">{{ openness }}</b> %</dd>
        </div>
        <div>
          <dt>Ink deposit</dt>
          <dd><b data-read="deposit">{{ deposit.toFixed(1) }}</b> g/m²</dd>
        </div>
        <div>
          <dt>Screen ruling</dt>
          <dd><b data-read="lpi">{{ lpi }}</b> lpi</dd>
        </div>
      </dl>
    </div>
  </div>
</template>
