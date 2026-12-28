<script setup>
import { ref, computed, nextTick } from 'vue'
import { COMMISSIONS } from '../data/practice.js'

const emit = defineEmits(['closed'])

const dlg = ref(null)
const index = ref(0)
const current = computed(() => COMMISSIONS[index.value])
const pad2 = (n) => String(n).padStart(2, '0')

function show(i) {
  index.value = i
  const el = dlg.value
  if (!el) return
  if (!el.open) {
    el.showModal()
    document.body.classList.add('modal-open')
  }
  nextTick(() => {
    const panel = el.querySelector('.sheet__panel')
    if (panel) el.scrollTop = 0
  })
}

function close() {
  dlg.value?.close()
}

function onClose() {
  document.body.classList.remove('modal-open')
  emit('closed')
}

function step(dir) {
  index.value = (index.value + dir + COMMISSIONS.length) % COMMISSIONS.length
  const el = dlg.value
  if (el) el.scrollTop = 0
}

function onKeydown(e) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    step(1)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    step(-1)
  }
}

// native <dialog> gives Escape for free; a click on the ::backdrop reports the dialog itself as target
function onBackdrop(e) {
  if (e.target === dlg.value) close()
}

defineExpose({ show, close })
</script>

<template>
  <dialog
    ref="dlg"
    class="modal sheet"
    aria-labelledby="sheet-title"
    @close="onClose"
    @keydown="onKeydown"
    @click="onBackdrop"
  >
    <div v-if="current" class="sheet__panel">
      <header class="sheet__head">
        <div>
          <p class="sheet__kicker mono">
            Technical sheet · {{ current.ref }} / {{ pad2(COMMISSIONS.length) }} · {{ current.categoryLabel }}
          </p>
          <h2 id="sheet-title" class="sheet__title">{{ current.title }}</h2>
          <p class="sheet__place mono">{{ current.place }} · {{ current.year }} · {{ current.sector }}</p>
        </div>
        <button class="modal__close" type="button" aria-label="Close technical sheet" @click="close">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M1.5 1.5l13 13M14.5 1.5l-13 13" stroke="currentColor" stroke-width="1.6" />
          </svg>
        </button>
      </header>

      <div class="sheet__body">
        <figure class="sheet__figure">
          <img :src="current.image" width="1100" height="733" :alt="current.imageAlt" />
          <figcaption class="mono">
            Plate {{ current.ref }} · Pexels {{ current.photoId }} · {{ current.photoBy }}
          </figcaption>
        </figure>

        <div class="sheet__facts">
          <dl class="sheet__spec">
            <div class="sheet__spec-row">
              <dt class="mono">Client sector</dt>
              <dd>{{ current.sheet.client }}</dd>
            </div>
            <div class="sheet__spec-row">
              <dt class="mono">Span / load</dt>
              <dd>{{ current.sheet.spanLoad }}</dd>
            </div>
            <div class="sheet__spec-row">
              <dt class="mono">Code standard</dt>
              <dd>{{ current.sheet.code }}</dd>
            </div>
          </dl>
          <div class="sheet__outcome">
            <span class="mono">Outcome</span>
            <p>{{ current.sheet.outcome }}</p>
          </div>
        </div>
      </div>

      <div class="sheet__notes">
        <div>
          <h3 class="mono">The challenge</h3>
          <p>{{ current.sheet.challenge }}</p>
        </div>
        <div>
          <h3 class="mono">My role</h3>
          <p>{{ current.sheet.role }}</p>
        </div>
      </div>

      <div class="sheet__cols">
        <div>
          <h3 class="mono">Key findings</h3>
          <ul class="sheet__findings">
            <li v-for="f in current.sheet.findings" :key="f">
              <span aria-hidden="true"></span>{{ f }}
            </li>
          </ul>
        </div>
        <div>
          <h3 class="mono">Results</h3>
          <dl class="sheet__results">
            <div v-for="r in current.sheet.results" :key="r.label" class="sheet__result">
              <dd>{{ r.value }}</dd>
              <dt>{{ r.label }}</dt>
            </div>
          </dl>
        </div>
      </div>

      <footer class="sheet__foot">
        <button class="sheet__nav" type="button" @click="step(-1)">
          <span aria-hidden="true">←</span> Previous
        </button>
        <p class="sheet__counter mono" aria-live="polite">
          {{ pad2(index + 1) }} / {{ pad2(COMMISSIONS.length) }} · arrow keys browse
        </p>
        <button class="sheet__nav" type="button" @click="step(1)">
          Next <span aria-hidden="true">→</span>
        </button>
      </footer>
    </div>
  </dialog>
</template>
