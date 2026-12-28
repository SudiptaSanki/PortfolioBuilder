<script setup>
import { ref, onBeforeUnmount } from 'vue'
import { studio, kit } from '../data/content.js'
import { buildKitText } from '../data/kitText.js'

const emit = defineEmits(['inquiry'])

const downloaded = ref(false)
const copied = ref(false)
let dlTimer = 0
let cpTimer = 0

function downloadKit() {
  const text = buildKitText()
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'kenji-takahashi-screening-kit.txt'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
  downloaded.value = true
  clearTimeout(dlTimer)
  dlTimer = setTimeout(() => (downloaded.value = false), 3200)
}

async function copyEmail() {
  let ok = false
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(studio.email)
      ok = true
    }
  } catch (e) {
    ok = false
  }
  if (!ok) {
    try {
      const ta = document.createElement('textarea')
      ta.value = studio.email
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      ok = document.execCommand('copy')
      ta.remove()
    } catch (e) {
      ok = false
    }
  }
  if (ok) {
    copied.value = true
    clearTimeout(cpTimer)
    cpTimer = setTimeout(() => (copied.value = false), 3200)
  } else {
    // last resort: open the mail client with the address
    window.location.href = `mailto:${studio.email}`
  }
}

onBeforeUnmount(() => {
  clearTimeout(dlTimer)
  clearTimeout(cpTimer)
})

</script>

<template>
  <section id="kit" class="section kit" aria-labelledby="kit-title">
    <div class="kit__grid">
      <div class="kit__intro" v-reveal>
        <p class="kicker"><span class="kicker__n">03</span> Screening kit</p>
        <h2 id="kit-title" class="sec-title">What a <em>projectionist</em> asks for</h2>
        <p class="kit__lede">
          Formats, subtitles and press files for festivals, cinemas and film societies. Write with the venue, the dates and the expected audience, and I will reply with a screening copy and a fee note.
        </p>

        <div class="kit__actions">
          <button class="link-action" type="button" data-cursor="hot" @click="downloadKit">
            {{ downloaded ? 'Saved · screening-kit.txt' : 'Download screening kit (.txt)' }}
          </button>
          <button class="link-action" type="button" data-cursor="hot" @click="copyEmail">
            {{ copied ? `Copied · ${studio.email}` : 'Copy booking address' }}
          </button>
        </div>

        <div class="kit__cta">
          <p class="kit__cta-cap">New work, commissions, collaborations</p>
          <button class="btn-solid" type="button" data-cursor="hot" @click="emit('inquiry')">
            Start a commission inquiry
          </button>
        </div>
      </div>

      <div class="kit__specs" v-reveal="120">
        <div v-for="group in kit" :key="group.label" class="kit__group">
          <h3 class="kit__label">{{ group.label }}</h3>
          <ul class="kit__items">
            <li v-for="item in group.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
