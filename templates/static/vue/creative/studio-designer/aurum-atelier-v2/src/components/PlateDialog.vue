<script setup>
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue'

const props = defineProps({
  plates: { type: Array, required: true },
  index: { type: Number, default: null },
})

const emit = defineEmits(['update:index'])
const dialogEl = ref(null)
const closeBtn = ref(null)
let trigger = null

const active = computed(() => (props.index === null ? null : props.plates[props.index] || null))
const pad = (n) => String(n).padStart(2, '0')

function openDialog() {
  const d = dialogEl.value
  if (!d) return
  if (d.open) return
  trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
  document.documentElement.classList.add('is-modal-open')
  d.showModal()
  nextTick(() => {
    if (closeBtn.value) closeBtn.value.focus({ preventScroll: true })
  })
}

function closeDialog() {
  if (props.index !== null) emit('update:index', null)
}

function step(dir) {
  if (props.index === null) return
  const n = props.plates.length
  emit('update:index', (props.index + dir + n) % n)
}

function onNativeClose() {
  document.documentElement.classList.remove('is-modal-open')
  if (props.index !== null) emit('update:index', null)
  if (trigger && document.contains(trigger)) {
    trigger.focus({ preventScroll: true })
  }
  trigger = null
}

function onBackdropClick(e) {
  if (e.target === dialogEl.value) closeDialog()
}

function onDialogKey(e) {
  if (e.key === 'ArrowLeft') {
    e.preventDefault()
    step(-1)
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    step(1)
  }
}

watch(
  () => props.index,
  async (val) => {
    if (val !== null) {
      await nextTick()
      openDialog()
    } else {
      const d = dialogEl.value
      if (d && d.open) d.close()
    }
  },
)

onBeforeUnmount(() => {
  document.documentElement.classList.remove('is-modal-open')
})
</script>

<template>
  <dialog
    ref="dialogEl"
    class="plate-dialog"
    aria-labelledby="plate-dialog-title"
    @close="onNativeClose"
    @click="onBackdropClick"
    @keydown="onDialogKey"
  >
    <div v-if="active" class="dialog-shell">
      <button ref="closeBtn" type="button" class="dialog-close" @click="closeDialog">
        Close <span aria-hidden="true">✕</span>
      </button>

      <figure class="dialog-media" :style="{ '--pos': active.position }">
        <img
          :src="active.img"
          :alt="active.alt"
          :width="active.width"
          :height="active.height"
          draggable="false"
          decoding="sync"
        />
      </figure>

      <div class="dialog-body">
        <p class="eyebrow dialog-eyebrow">
          <span class="eyebrow-rule" aria-hidden="true"></span>
          Plate {{ active.id }} / {{ pad(plates.length) }}
        </p>
        <h3 id="plate-dialog-title" class="dialog-title">{{ active.title }}</h3>
        <p class="dialog-note">{{ active.note }}</p>

        <dl class="dialog-facts">
          <div>
            <dt>Year</dt>
            <dd>{{ active.year }}</dd>
          </div>
          <div>
            <dt>Material</dt>
            <dd>{{ active.material }}</dd>
          </div>
          <div>
            <dt>Stone</dt>
            <dd>{{ active.stone }}</dd>
          </div>
          <div>
            <dt>Size</dt>
            <dd>{{ active.size }}</dd>
          </div>
          <div>
            <dt>Edition</dt>
            <dd>{{ active.edition }}</dd>
          </div>
        </dl>

        <div class="dialog-nav">
          <button type="button" class="dbtn dbtn--ghost" @click="step(-1)">
            <span aria-hidden="true">←</span> Prev
          </button>
          <span class="dialog-count" aria-hidden="true">{{ pad(index + 1) }} <i>/</i> {{ pad(plates.length) }}</span>
          <button type="button" class="dbtn dbtn--sapphire" @click="step(1)">
            Next <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  </dialog>
</template>
