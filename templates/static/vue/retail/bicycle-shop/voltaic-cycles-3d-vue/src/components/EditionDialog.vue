<script setup>
// Geometry & Component Spec Sheet — native <dialog> with Previous / Next,
// arrow-key navigation, Escape / backdrop close and a cross-link to inquiry.
import { ref, computed, watch, nextTick } from 'vue'
import { EDITIONS } from '../data/platform.js'
import EditionDrawing from './EditionDrawing.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  index: { type: Number, default: 0 },
})
const emit = defineEmits(['update:open', 'update:index', 'test-ride'])

const dialogEl = ref(null)
const closeBtn = ref(null)
const ed = computed(() => EDITIONS[Math.max(0, Math.min(EDITIONS.length - 1, props.index))] || EDITIONS[0])
const pad2 = (n) => String(n + 1).padStart(2, '0')

function syncModalClass() {
  const anyOpen = !!document.querySelector('dialog[open]')
  document.documentElement.classList.toggle('modal-open', anyOpen)
}

function openDialog() {
  const d = dialogEl.value
  if (!d) return
  if (!d.open) {
    try {
      d.showModal()
    } catch (_) {
      d.setAttribute('open', '')
    }
  }
  document.documentElement.classList.add('modal-open')
  nextTick(() => closeBtn.value?.focus({ preventScroll: true }))
}

function closeDialog() {
  const d = dialogEl.value
  if (!d) return
  if (d.open) {
    if (typeof d.close === 'function') d.close()
    else d.removeAttribute('open')
  }
  emit('update:open', false)
  setTimeout(syncModalClass, 30)
}

function onNativeClose() {
  if (props.open) emit('update:open', false)
  setTimeout(syncModalClass, 30)
}

function onBackdrop(e) {
  if (e.target === dialogEl.value) closeDialog()
}

function step(dir) {
  const n = EDITIONS.length
  emit('update:index', (props.index + dir + n) % n)
}

function goTestRide() {
  closeDialog()
  emit('test-ride', { edition: ed.value.id })
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) nextTick(openDialog)
    else {
      const d = dialogEl.value
      if (d?.open) {
        if (typeof d.close === 'function') d.close()
        else d.removeAttribute('open')
      }
      setTimeout(syncModalClass, 30)
    }
  }
)
</script>

<template>
  <dialog
    ref="dialogEl"
    class="sheet"
    aria-labelledby="sheet-title"
    @click="onBackdrop"
    @cancel.prevent="closeDialog"
    @close="onNativeClose"
    @keydown.left.prevent="step(-1)"
    @keydown.right.prevent="step(1)"
  >
    <div class="sheet__inner" :style="{ '--ed-accent': ed.accent }">
      <header class="sheet__head">
        <div class="sheet__head-left">
          <p class="mono sheet__kicker">GEOMETRY &amp; COMPONENT SPEC SHEET</p>
          <h2 id="sheet-title" class="sheet__title">{{ ed.name }} <span class="mono">{{ ed.index }} / 03</span></h2>
        </div>
        <button ref="closeBtn" class="icon-btn sheet__close" type="button" aria-label="Close spec sheet" @click="closeDialog">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 1l12 12M13 1 1 13" stroke="currentColor" stroke-width="1.6" />
          </svg>
        </button>
      </header>

      <div :key="ed.id" class="sheet__body">
        <div class="sheet__intro">
          <p class="sheet__tag">{{ ed.tagline }}</p>
          <p class="sheet__desc">{{ ed.description }}</p>
          <div class="sheet__drawing">
            <EditionDrawing :edition="ed" compact />
          </div>
          <ul class="sheet__highlights">
            <li v-for="h in ed.highlights" :key="h">{{ h }}</li>
          </ul>
          <div class="sheet__price-row">
            <div>
              <span class="mono sheet__price-label">RETAIL</span>
              <strong class="sheet__price">{{ ed.price }}</strong>
            </div>
            <button class="btn btn--volt" type="button" data-sheet-ride @click="goTestRide">
              Book a test ride <span class="btn__arr" aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div class="sheet__tables">
          <section class="sheet__block" aria-label="Geometry">
            <h3 class="mono sheet__block-title">GEOMETRY · SIZE M</h3>
            <dl class="geo">
              <div v-for="row in ed.geometry" :key="row[0]" class="geo__row">
                <dt>{{ row[0] }}</dt>
                <dd class="mono">{{ row[1] }}</dd>
              </div>
            </dl>
          </section>

          <section class="sheet__block" aria-label="Components">
            <h3 class="mono sheet__block-title">COMPONENT SPECIFICATION</h3>
            <dl class="comp">
              <div v-for="row in ed.components" :key="row[0]" class="comp__row">
                <dt class="mono">{{ row[0].toUpperCase() }}</dt>
                <dd>{{ row[1] }}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>

      <footer class="sheet__foot">
        <div class="sheet__pager">
          <button class="icon-btn" type="button" aria-label="Previous edition" data-ctl="sheet-prev" @click="step(-1)">
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
              <path d="M17 6H1M6 1 1 6l5 5" stroke="currentColor" stroke-width="1.6" />
            </svg>
          </button>
          <span class="mono sheet__count">{{ pad2(index) }} / 03</span>
          <button class="icon-btn" type="button" aria-label="Next edition" data-ctl="sheet-next" @click="step(1)">
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
              <path d="M1 6h16M12 1l5 5-5 5" stroke="currentColor" stroke-width="1.6" />
            </svg>
          </button>
        </div>
        <p class="mono sheet__note">SAMPLE GEOMETRY &amp; DEMO PRICING · USE ← → TO STEP EDITIONS · ESC TO CLOSE</p>
      </footer>
    </div>
  </dialog>
</template>
