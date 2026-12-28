<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { audio, toggleSound, sampleWaveform, sampleSpectrum } from '../audio/engine.js'
import { createAudioScene } from '../three/audioSphere.js'

const canvasEl = ref(null)
const scene = { destroy() {} }
const webglFailed = ref(false)

let waveArr = null
let specArr = null

function getSignal() {
  const active = audio.enabled && sampleWaveform(waveArr)
  let hasSpec = false
  if (active) hasSpec = sampleSpectrum(specArr)
  return { active: active && hasSpec, wave: waveArr, spectrum: specArr }
}

async function onEnable() {
  await toggleSound()
}

onMounted(() => {
  waveArr = new Float32Array(256)
  specArr = new Float32Array(128)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const inst = createAudioScene(canvasEl.value, { reduced: reduce, getSignal })
  if (inst.ok) {
    scene.destroy = inst.destroy
    scene.renderStatic = inst.renderStatic
  } else {
    webglFailed.value = true
  }
})

onBeforeUnmount(() => {
  scene.destroy()
})
</script>

<template>
  <section id="hero" class="hero" aria-labelledby="hero-title">
    <div class="hero__bg" aria-hidden="true">
      <div class="hero__glow hero__glow--violet"></div>
      <div class="hero__glow hero__glow--cyan"></div>
      <canvas ref="canvasEl" class="hero__canvas" data-testid="hero-canvas"></canvas>
      <div v-if="webglFailed" class="hero__orb-fallback"></div>
      <div class="hero__grain"></div>
    </div>

    <div class="hero__inner">
      <div class="hero__top">
        <div class="hero__eyebrow">
          <span class="eyebrow"><i class="live-pip"></i>MODULAR SOUND DESIGNER &amp; FILM COMPOSER</span>
          <span class="eyebrow hero__eyebrow-right">TOKYO / BERLIN · EST. 2013</span>
        </div>
        <h1 id="hero-title" class="hero__wordmark" aria-label="Kaito Sato">
          <span>KAITO</span><span>SATO</span>
        </h1>
        <div class="hero__ruler" aria-hidden="true">
          <span v-for="n in 40" :key="n" :class="{ 'is-major': n % 8 === 1 }"></span>
        </div>
      </div>

      <div class="hero__stage" data-testid="hero-stage">
        <div class="hero__hud hero__hud--left" aria-hidden="true">
          <span class="hud-dot" :class="{ 'is-live': audio.enabled }"></span>
          <span class="hud-k">OSC-1 · 440.0 Hz</span>
          <span class="hud-v" data-testid="hero-hud-state">{{ audio.enabled ? 'ANALYSER LIVE' : 'IDLE CALIBRATION' }}</span>
        </div>
        <div class="hero__hud hero__hud--right" aria-hidden="true">
          <span class="hud-k"><span class="hud-k--long">4 STEMS · 112 BPM</span><span class="hud-k--short">112 BPM</span></span>
          <span class="hud-bars" :class="{ 'is-live': audio.enabled }"><i v-for="n in 5" :key="n" :style="{ animationDelay: n * 0.11 + 's' }"></i></span>
        </div>
        <div class="hero__scrollcue" aria-hidden="true">
          <span class="hero__scrollline"></span>
          Scroll — the console is below
        </div>
      </div>

      <div class="hero__bottom">
        <div class="hero__lead">
          <p class="hero__tagline">Score, texture, and a room that <em>breathes.</em></p>
          <p class="hero__copy">
            I build scores from four stems — pulse, sub, analog synth and tape — for films,
            campaigns and interactive worlds. No sample packs, no filler: every sound here is
            synthesised live in your browser.
          </p>
        </div>

        <div class="hero__actions">
          <button
            class="btn btn--cyan hero__enable"
            :class="{ 'is-on': audio.enabled }"
            type="button"
            :aria-pressed="audio.enabled"
            data-testid="hero-enable-sound"
            @click="onEnable"
          >
            <span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>
            {{ audio.enabled ? 'Sound is On' : 'Enable Sound' }}
          </button>
          <a class="btn btn--ghost" href="#mixer" data-testid="hero-open-mixer">
            Open the mixer
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v11M5 11l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </a>
          <p v-if="audio.error" class="hero__audio-error" role="status">{{ audio.error }}</p>
        </div>

        <dl class="hero__meta">
          <div><dt>24</dt><dd>scored projects</dd></div>
          <div><dt>190+</dt><dd>cues delivered</dd></div>
          <div><dt>9</dt><dd>festival selections</dd></div>
          <div><dt>4</dt><dd>stem studio method</dd></div>
        </dl>
      </div>
    </div>
  </section>
</template>
