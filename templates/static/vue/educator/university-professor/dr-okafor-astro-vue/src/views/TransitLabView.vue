<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { LIMITS, ATMOS, LIGHTS, SCENARIOS, worldModel, fmt } from '../lib/habitability'
import { PHOTOS } from '../data/photos'
import { useAudio } from '../composables/useAudio'
import { useReducedMotion } from '../composables/useReducedMotion'

const mass = ref(1.0)
const period = ref(365)
const atmo = ref('terran')
const light = ref('high')

const { playBlip } = useAudio()
const { reduced } = useReducedMotion()

const ATMO_BY = Object.fromEntries(ATMOS.map((a) => [a.id, a]))
const LIGHT_BY = Object.fromEntries(LIGHTS.map((l) => [l.id, l]))

const model = computed(() => worldModel({ mass: mass.value, period: period.value, atmo: atmo.value }))
const air = computed(() => ATMO_BY[atmo.value] || ATMOS[0])
const activeLight = computed(() => LIGHT_BY[light.value] || LIGHTS[0])

function setScenario(s) {
  mass.value = s.mass
  period.value = s.period
  atmo.value = s.atmo
  playBlip(760, 0.6)
}

function isScenario(s) {
  return (
    Math.abs(Number(mass.value) - s.mass) < 0.005 &&
    Number(period.value) === s.period &&
    atmo.value === s.atmo
  )
}

function setAtmo(id) {
  atmo.value = id
  playBlip(680, 0.6)
}

function setLight(id) {
  light.value = id
  playBlip(id === 'char' ? 430 : 600, 0.6)
}

/* ---------- orbit bench canvas ---------- */

const cv = ref(null)
const wrap = ref(null)
let W = 0
let H = 0
let dpr = 1
let ro = null
let io = null
let rafLoop = null
let visible = true
let phase = 0.31
let lastTick = 0

const clamp01 = (v) => Math.max(0, Math.min(1, v))

function curveAt(p) {
  // normalised light curve: baseline 1, gaussian dip centred on phase 0.25
  const m = model.value
  const depthVis = 0.16 + 0.5 * Math.min(1, Math.pow(m.depthPpm / 15000, 0.45))
  const d = (p - 0.25) / 0.052
  const dip = Math.exp(-0.5 * d * d)
  const noise = Math.sin(p * 37) * 0.012 + Math.sin(p * 91 + 1.3) * 0.008
  return 1 - depthVis * dip + noise * 0.4
}

function drawFrame(ctx, t) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, W, H)
  const m = model.value
  const narrow = W < 620

  const padTop = 46
  const curveH = narrow ? 70 : 88
  const padBottom = 12
  const plotH = H - padTop - curveH - padBottom - 6
  const cx = narrow ? W * 0.5 : W * 0.46
  const cy = padTop + plotH * 0.5
  const Rmax = Math.min(W * (narrow ? 0.4 : 0.42), plotH * 0.46)
  const aMax = Math.max(m.hzOutO * 1.18, m.a * 1.16, 0.3)
  const s = Rmax / aMax
  const squash = 0.58

  const rInO = m.hzInO * s
  const rOutO = m.hzOutO * s
  const rInC = m.hzInC * s
  const rOutC = m.hzOutC * s
  const rOrb = m.a * s

  /* reticle corner brackets */
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)'
  ctx.lineWidth = 1.4
  const bx0 = 12
  const bx1 = W - 12
  const by0 = 12
  const by1 = H - 12
  const bl = 14
  ;[
    [bx0, by0, 1, 1],
    [bx1, by0, -1, 1],
    [bx0, by1, 1, -1],
    [bx1, by1, -1, -1],
  ].forEach(([x, y, sx, sy]) => {
    ctx.beginPath()
    ctx.moveTo(x + bl * sx, y)
    ctx.lineTo(x, y)
    ctx.lineTo(x, y + bl * sy)
    ctx.stroke()
  })

  /* habitable-zone bands (ellipses) */
  ctx.save()
  // optimistic band
  ctx.beginPath()
  ctx.ellipse(cx, cy, rOutO, rOutO * squash, 0, 0, Math.PI * 2)
  ctx.ellipse(cx, cy, rInO, rInO * squash, 0, 0, Math.PI * 2, true)
  ctx.fillStyle = 'rgba(56, 189, 248, 0.1)'
  ctx.fill('evenodd')
  // conservative band
  ctx.beginPath()
  ctx.ellipse(cx, cy, rOutC, rOutC * squash, 0, 0, Math.PI * 2)
  ctx.ellipse(cx, cy, rInC, rInC * squash, 0, 0, Math.PI * 2, true)
  ctx.fillStyle = 'rgba(56, 189, 248, 0.22)'
  ctx.fill('evenodd')
  ;[rInO, rOutO, rInC, rOutC].forEach((r, i) => {
    ctx.beginPath()
    ctx.ellipse(cx, cy, r, r * squash, 0, 0, Math.PI * 2)
    ctx.strokeStyle = i < 2 ? 'rgba(56, 189, 248, 0.32)' : 'rgba(56, 189, 248, 0.6)'
    ctx.lineWidth = 1
    ctx.stroke()
  })
  ctx.restore()

  /* planetary orbit */
  ctx.save()
  ctx.beginPath()
  ctx.ellipse(cx, cy, rOrb, rOrb * squash, 0, 0, Math.PI * 2)
  ctx.setLineDash([5, 6])
  ctx.strokeStyle = 'rgba(240, 246, 255, 0.55)'
  ctx.lineWidth = 1.2
  ctx.stroke()
  ctx.setLineDash([])

  const inZone = m.zoneKey === 'cons' || m.zoneKey === 'opt-hot' || m.zoneKey === 'opt-cold'
  const pColor = inZone ? '56, 189, 248' : '244, 63, 94'
  const ang = phase * Math.PI * 2 + Math.PI / 2
  const px = cx + Math.cos(ang) * rOrb
  const py = cy + Math.sin(ang) * rOrb * squash

  // trail
  for (let k = 0; k < 14; k++) {
    const a = ang - k * 0.045
    const tx = cx + Math.cos(a) * rOrb
    const ty = cy + Math.sin(a) * rOrb * squash
    ctx.beginPath()
    ctx.arc(tx, ty, 4.2 - k * 0.26, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(${pColor}, ${(0.45 * (1 - k / 14)).toFixed(3)})`
    ctx.fill()
  }

  // planet
  ctx.beginPath()
  ctx.arc(px, py, 6, 0, Math.PI * 2)
  ctx.fillStyle = `rgb(${pColor})`
  ctx.fill()
  ctx.lineWidth = 1.6
  ctx.strokeStyle = 'rgba(240, 246, 255, 0.95)'
  ctx.stroke()
  ctx.restore()

  /* star */
  ctx.save()
  const starR = 7 + Math.min(9, m.Rs * 7)
  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, starR * 3.4)
  glow.addColorStop(0, 'rgba(240, 246, 255, 0.95)')
  glow.addColorStop(0.32, 'rgba(125, 211, 252, 0.55)')
  glow.addColorStop(1, 'rgba(56, 189, 248, 0)')
  ctx.beginPath()
  ctx.arc(cx, cy, starR * 3.4, 0, Math.PI * 2)
  ctx.fillStyle = glow
  ctx.fill()
  ctx.beginPath()
  ctx.arc(cx, cy, starR, 0, Math.PI * 2)
  ctx.fillStyle = '#F0F6FF'
  ctx.fill()
  ctx.restore()

  /* labels */
  ctx.font = narrow
    ? '700 9px "Commit Mono", ui-monospace, monospace'
    : '700 10px "Commit Mono", ui-monospace, monospace'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = 'rgba(56, 189, 248, 0.9)'
  ctx.fillText(narrow ? 'ORBIT BENCH' : 'ORBIT BENCH · FACE-ON VIEW', 20, 26)
  ctx.fillStyle = 'rgba(240, 246, 255, 0.66)'
  ctx.fillText(
    narrow
      ? `M ${fmt(m.M, 2)} M_sun · HZ ${fmt(m.hzInC, 2)}–${fmt(m.hzOutC, 2)} AU · P ${Math.round(m.P)} d`
      : `STAR ${fmt(m.M, 2)} M_sun · HZ ${fmt(m.hzInC, 2)}–${fmt(m.hzOutC, 2)} AU`,
    20,
    41
  )
  ctx.textAlign = 'right'
  if (!narrow) ctx.fillText(`a = ${fmt(m.a, 2)} AU · P = ${Math.round(m.P)} d`, W - 24, 26)
  ctx.fillStyle = inZone ? 'rgba(56, 189, 248, 0.95)' : 'rgba(244, 63, 94, 0.95)'
  ctx.fillText('1.0 R_E world', Math.max(24, px + 12), Math.max(padTop + 12, py - 10))
  ctx.textAlign = 'left'

  /* transit light curve strip */
  const x0 = 18
  const x1 = W - 18
  const stripTop = H - curveH - padBottom - 6
  const baseY = stripTop + curveH * 0.36
  const amp = curveH * 0.44
  ctx.strokeStyle = 'rgba(240, 246, 255, 0.16)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(x0, stripTop)
  ctx.lineTo(x1, stripTop)
  ctx.stroke()

  ctx.beginPath()
  const N = 160
  for (let i = 0; i <= N; i++) {
    const p = i / N
    const y = baseY + (1 - curveAt(p)) * amp
    const x = x0 + p * (x1 - x0)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.9)'
  ctx.lineWidth = 1.6
  ctx.stroke()

  // phase marker
  const ph = ((phase % 1) + 1) % 1
  const mx = x0 + ph * (x1 - x0)
  const my = baseY + (1 - curveAt(ph)) * amp
  ctx.beginPath()
  ctx.moveTo(mx, stripTop + 4)
  ctx.lineTo(mx, stripTop + curveH - 2)
  ctx.strokeStyle = 'rgba(244, 63, 94, 0.7)'
  ctx.lineWidth = 1
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(mx, my, 3.6, 0, Math.PI * 2)
  ctx.fillStyle = 'var(--coral)'
  ctx.fillStyle = '#F43F5E'
  ctx.fill()
  ctx.beginPath()
  ctx.arc(mx, my, 6.4, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(244, 63, 94, 0.6)'
  ctx.lineWidth = 1
  ctx.stroke()

  ctx.font = '700 9.5px "Commit Mono", ui-monospace, monospace'
  ctx.fillStyle = 'rgba(56, 189, 248, 0.9)'
  const mul = (1 / (0.16 + 0.5 * Math.min(1, Math.pow(m.depthPpm / 15000, 0.45)))).toFixed(1)
  ctx.fillText(
    narrow
      ? `LIGHT CURVE · ${Math.round(m.depthPpm)} ppm (×${mul})`
      : `TRANSIT LIGHT CURVE · DEPTH ${Math.round(m.depthPpm)} ppm (drawn ×${mul} for legibility)`,
    x0,
    stripTop + 14
  )
  ctx.fillStyle = 'rgba(240, 246, 255, 0.6)'
  ctx.textAlign = 'right'
  ctx.fillText(narrow ? `PH ${ph.toFixed(2)}` : `PHASE ${ph.toFixed(2)}`, x1, stripTop + 14)
  ctx.textAlign = 'left'
}

function drawStatic() {
  const c = cv.value
  if (!c) return
  const ctx = c.getContext('2d')
  if (!ctx) return
  drawFrame(ctx, 0)
}

function startLoop() {
  if (rafLoop) cancelAnimationFrame(rafLoop)
  rafLoop = null
  if (reduced.value || !visible) {
    drawStatic()
    return
  }
  const loop = (ts) => {
    if (!lastTick || ts - lastTick >= 30) {
      const dt = lastTick ? Math.min(0.12, (ts - lastTick) / 1000) : 0.016
      lastTick = ts
      phase = (phase + dt * 0.055) % 1
      drawStatic()
    }
    rafLoop = requestAnimationFrame(loop)
  }
  rafLoop = requestAnimationFrame(loop)
}

function resizeCanvas() {
  const c = cv.value
  if (!c) return
  const r = c.getBoundingClientRect()
  if (!r.width || !r.height) return
  W = Math.round(r.width)
  H = Math.round(r.height)
  dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  c.width = Math.round(W * dpr)
  c.height = Math.round(H * dpr)
  drawStatic()
}

watch(model, () => {
  if (reduced.value || !visible) drawStatic()
})
watch(reduced, () => startLoop())

onMounted(() => {
  resizeCanvas()
  if (typeof ResizeObserver !== 'undefined' && wrap.value) {
    ro = new ResizeObserver(() => resizeCanvas())
    ro.observe(wrap.value)
  }
  if (typeof IntersectionObserver !== 'undefined' && wrap.value) {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0] ? entries[0].isIntersecting : true
        startLoop()
      },
      { threshold: 0.04 }
    )
    io.observe(wrap.value)
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => drawStatic()).catch(() => {})
  }
  startLoop()
})

onUnmounted(() => {
  if (rafLoop) cancelAnimationFrame(rafLoop)
  if (ro) ro.disconnect()
  if (io) io.disconnect()
})
</script>

<template>
  <div class="view-lab">
    <!-- page hero (plain, no photo — the bench is the hero) -->
    <section class="page-hero lab-hero" aria-labelledby="lab-title">
      <span class="page-hero__veil" aria-hidden="true"></span>
      <div class="shell page-hero__inner">
        <p class="crumb">03 · Transit lab</p>
        <h1 id="lab-title" class="page-title">Exoplanet Transit &amp; Habitable-Zone Lab</h1>
        <p class="page-lede">
          Set the mass of a star, the period of a world and the air in its atmosphere. The bench
          solves Kepler’s third law, the habitable-zone edges, the equilibrium temperature and the
          transit depth on every change — then re-lights the whole room.
        </p>
      </div>
    </section>

    <!-- interactive lab -->
    <section class="lab-sec" :data-light="light" aria-labelledby="bench-title">
      <div class="shell">
        <div class="section-head lab-head">
          <div>
            <p class="eyebrow">Orbit bench</p>
            <h2 id="bench-title" class="section-title">Tune a world. <em>See where it lands.</em></h2>
          </div>
          <p class="lab-light-note mono">LIGHTING PRESET · {{ activeLight.label.toUpperCase() }}</p>
        </div>

        <div class="lab-grid">
          <div class="lab-stage">
            <div ref="wrap" class="orbit-wrap">
              <canvas
                ref="cv"
                class="orbit-canvas"
                role="img"
                aria-label="Orbit bench diagram: the star at centre, the habitable-zone band as two ellipses, the planet on its dashed orbit and a transit light curve along the bottom"
              ></canvas>
            </div>
          </div>

          <div class="lab-controls">
            <div class="ctrl-group">
              <div class="ctrl-head">
                <label class="ctrl-label mono" for="star-mass">STAR MASS</label>
                <output class="ctrl-val mono" for="star-mass">{{ fmt(mass, 2) }} M_sun</output>
              </div>
              <input
                id="star-mass"
                v-model.number="mass"
                class="range"
                type="range"
                :min="LIMITS.massMin"
                :max="LIMITS.massMax"
                :step="LIMITS.massStep"
              />
              <div class="ctrl-scale mono"><span>0.40 · M dwarf</span><span>1.40 · F star</span></div>
            </div>

            <div class="ctrl-group">
              <div class="ctrl-head">
                <label class="ctrl-label mono" for="orbital-period">ORBITAL PERIOD</label>
                <output class="ctrl-val mono" for="orbital-period">{{ period }} d</output>
              </div>
              <input
                id="orbital-period"
                v-model.number="period"
                class="range"
                type="range"
                :min="LIMITS.periodMin"
                :max="LIMITS.periodMax"
                :step="LIMITS.periodStep"
              />
              <div class="ctrl-scale mono"><span>10 d</span><span>400 d</span></div>
            </div>

            <div class="ctrl-group">
              <p class="ctrl-label mono" id="atmo-label">ATMOSPHERIC COMPOSITION</p>
              <div class="opt-grid atmo-grid" role="group" aria-labelledby="atmo-label">
                <button
                  v-for="a in ATMOS"
                  :key="a.id"
                  class="opt-btn"
                  :class="{ 'is-active': atmo === a.id }"
                  type="button"
                  :aria-pressed="atmo === a.id ? 'true' : 'false'"
                  @click="setAtmo(a.id)"
                >
                  <span class="opt-label mono">{{ a.label }}</span>
                  <span class="opt-name">{{ a.name }}</span>
                </button>
              </div>
              <p class="opt-desc">{{ air.blurb }}</p>
            </div>

            <div class="ctrl-group">
              <p class="ctrl-label mono" id="light-label">LIGHTING PRESET</p>
              <div class="opt-grid light-grid" role="group" aria-labelledby="light-label">
                <button
                  v-for="l in LIGHTS"
                  :key="l.id"
                  class="opt-btn opt-btn--light"
                  :class="{ 'is-active': light === l.id }"
                  type="button"
                  :aria-pressed="light === l.id ? 'true' : 'false'"
                  @click="setLight(l.id)"
                >
                  <span class="opt-name">{{ l.label }}</span>
                  <span class="opt-sub">{{ l.note }}</span>
                </button>
              </div>
            </div>

            <div class="ctrl-group ctrl-group--last">
              <p class="ctrl-label mono" id="scenario-label">SCENARIOS</p>
              <div class="scenario-row" role="group" aria-labelledby="scenario-label">
                <button
                  v-for="s in SCENARIOS"
                  :key="s.id"
                  class="chip"
                  :class="{ 'is-active': isScenario(s) }"
                  type="button"
                  :aria-pressed="isScenario(s) ? 'true' : 'false'"
                  @click="setScenario(s)"
                >
                  {{ s.label }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- habitable-zone verdict + biosignature index -->
        <div class="zone-row">
          <p class="zone-banner" :class="`zone--${model.zoneKey}`" role="status" aria-live="polite">
            <span class="zone-k mono">HABITABLE ZONE</span>
            <strong>{{ model.zone }}</strong>
            <span class="zone-sub mono">
              conservative {{ fmt(model.hzInC, 2) }}–{{ fmt(model.hzOutC, 2) }} AU · optimistic
              {{ fmt(model.hzInO, 2) }}–{{ fmt(model.hzOutO, 2) }} AU
            </span>
          </p>
          <div class="bio-meter">
            <div class="bio-head">
              <span class="mono bio-k">BIOSIGNATURE INDEX</span>
              <span class="mono bio-val">{{ model.bio }} / 100 · {{ model.bioLabel }}</span>
            </div>
            <div class="bio-bar" aria-hidden="true"><i :style="{ width: model.bio + '%' }"></i></div>
            <p class="bio-note">
              Base score for {{ air.name }} ({{ air.biosig }}) weighted by surface temperature and
              zone position.
            </p>
          </div>
        </div>

        <!-- live readouts -->
        <div class="readout-grid">
          <div class="readout">
            <span class="readout-k mono">SEMI-MAJOR AXIS</span>
            <span class="readout-v">{{ fmt(model.a, 2) }} <small class="mono">AU</small></span>
          </div>
          <div class="readout">
            <span class="readout-k mono">EQUILIBRIUM TEMP</span>
            <span class="readout-v">{{ Math.round(model.Teq) }} <small class="mono">K</small></span>
          </div>
          <div class="readout">
            <span class="readout-k mono">SURFACE TEMP</span>
            <span class="readout-v">
              {{ model.TsurfC >= 0 ? '+' : '' }}{{ Math.round(model.TsurfC) }} <small class="mono">°C</small>
            </span>
          </div>
          <div class="readout">
            <span class="readout-k mono">TRANSIT DEPTH</span>
            <span class="readout-v">{{ Math.round(model.depthPpm) }} <small class="mono">ppm</small></span>
          </div>
          <div class="readout">
            <span class="readout-k mono">TRANSIT LENGTH</span>
            <span class="readout-v">{{ fmt(model.durHours, 1) }} <small class="mono">h</small></span>
          </div>
          <div class="readout">
            <span class="readout-k mono">ORBITAL SPEED</span>
            <span class="readout-v">{{ fmt(model.vOrb, 1) }} <small class="mono">km/s</small></span>
          </div>
        </div>

        <div class="lab-bands">
          <span class="mono bands-k">DIAGNOSTIC BANDS · {{ air.name.toUpperCase() }}</span>
          <span v-for="b in air.bands" :key="b" class="band-chip mono">{{ b }}</span>
          <span class="bands-caveat mono">TEACHING MODEL · 1-D ENERGY BALANCE · NOT A RETRIEVAL</span>
        </div>
      </div>
    </section>

    <!-- lab notebook -->
    <section class="section section--light on-light notebook" aria-labelledby="notebook-title">
      <div class="shell">
        <div class="section-head">
          <div>
            <p class="eyebrow">Lab notebook</p>
            <h2 id="notebook-title" class="section-title">The arithmetic <em>behind the bench.</em></h2>
          </div>
          <p class="section-lede">
            Everything the orbit bench prints is solved live from three inputs. Here are the three
            equations and the one honest caveat.
          </p>
        </div>

        <div class="notebook-grid">
          <ol class="nb-list">
            <li class="nb-item">
              <span class="nb-no mono">01</span>
              <div>
                <h3 class="nb-h">Where the world orbits</h3>
                <p class="nb-formula mono">a = [ M × (P / 365.25)² ]<sup>1/3</sup> AU</p>
                <p>
                  Kepler’s third law with the period in days and the star mass in solar masses. A
                  365-day orbit around a 1 M_sun star lands at exactly 1.00 AU.
                </p>
              </div>
            </li>
            <li class="nb-item">
              <span class="nb-no mono">02</span>
              <div>
                <h3 class="nb-h">Where liquid water can last</h3>
                <p class="nb-formula mono">L = M<sup>3.5</sup> · HZ edges ∝ sqrt(L)</p>
                <p>
                  A main-sequence star’s luminosity rises steeply with mass, and the habitable zone
                  moves with its square root: 0.95–1.67 AU conservative and 0.75–1.77 AU optimistic
                  for a 1 M_sun star, after Kopparapu et al. (2013).
                </p>
              </div>
            </li>
            <li class="nb-item">
              <span class="nb-no mono">03</span>
              <div>
                <h3 class="nb-h">How hot, and how deep</h3>
                <p class="nb-formula mono">T_eq = T* × sqrt(R* / 2a) × (1 - A)<sup>1/4</sup></p>
                <p>
                  Equilibrium temperature from stellar radius R*, distance a and bond albedo A, then
                  plus the chosen air’s greenhouse offset for a toy surface temperature. Transit
                  depth is simply (R_p / R*)², printed in parts per million for a 1.0 R_earth world.
                </p>
              </div>
            </li>
          </ol>

          <div class="nb-aside">
            <figure class="nb-plate">
              <img
                :src="PHOTOS.labPlate"
                alt="A pink emission nebula surrounded by a dense field of stars"
                width="1200"
                height="1197"
                loading="lazy"
                decoding="async"
              />
              <figcaption class="mono">Plate 06 — Deep-sky teaching frame · Pexels 4994763</figcaption>
            </figure>
            <p class="nb-caveat">
              <strong>Caveat.</strong> The bench is a teaching model, not a retrieval: clouds,
              circulation, tidal locking and stellar activity are left out. A real atmosphere is
              never a single number — that is what Seminars EX-315 and PS-240 are for.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
