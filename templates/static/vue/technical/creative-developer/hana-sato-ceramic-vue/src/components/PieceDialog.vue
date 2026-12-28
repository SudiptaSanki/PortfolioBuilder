<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { formatPrice, glazeById } from '../data/pieces.js'

const props = defineProps({
  open: Boolean,
  piece: { type: Object, default: null },
})
const emit = defineEmits(['update:open', 'commission'])

const dlg = ref(null)
const glaze = computed(() => glazeById(props.piece?.glaze))
let lastFocus = null
let skipRestore = false
let downOutside = false

watch(
  () => props.open,
  async (v) => {
    if (v) {
      if (!props.piece) return
      lastFocus = document.activeElement
      document.documentElement.classList.add('modal-open')
      await nextTick()
      if (dlg.value && !dlg.value.open) dlg.value.showModal()
      dlg.value?.querySelector('.modal__close')?.focus({ preventScroll: true })
    } else if (dlg.value?.open) {
      dlg.value.close()
    }
  }
)

function requestClose() {
  if (dlg.value?.open) dlg.value.close()
}

function onClose() {
  if (!document.querySelector('dialog[open]')) {
    document.documentElement.classList.remove('modal-open')
  }
  emit('update:open', false)
  if (!skipRestore) lastFocus?.focus?.({ preventScroll: true })
  skipRestore = false
  lastFocus = null
}

function onCancel(e) {
  e.preventDefault()
  requestClose()
}

function onPointerDown(e) {
  downOutside = e.target === dlg.value
}

function onClick(e) {
  if (e.target === dlg.value && downOutside) requestClose()
  downOutside = false
}

function commission() {
  skipRestore = true
  const id = props.piece?.id
  requestClose()
  emit('commission', { pieceId: id })
}
</script>

<template>
  <dialog
    ref="dlg"
    class="modal dossier-modal"
    aria-labelledby="dossier-title"
    @close="onClose"
    @cancel="onCancel"
    @pointerdown="onPointerDown"
    @click="onClick"
  >
    <article v-if="piece" class="modal__card dossier" role="document">
      <header class="modal__top">
        <div>
          <p class="eyebrow"><span class="eyebrow__rule"></span>Edition Index · No. {{ piece.numeral }}</p>
          <h2 id="dossier-title" class="modal__title">{{ piece.name }}</h2>
          <p class="modal__sub">
            <span>{{ piece.meaning }}</span>
            <span class="sep" aria-hidden="true">·</span>
            <span>{{ piece.form }}</span>
            <span class="sep" aria-hidden="true">·</span>
            <span class="modal__sub-glaze">
              <span class="glaze-dot" :style="{ '--dot': glaze.swatch }" aria-hidden="true"></span>
              {{ glaze.name }}
            </span>
          </p>
        </div>
        <button class="modal__close" type="button" aria-label="Close piece record" @click="requestClose">×</button>
      </header>

      <p class="modal__blurb">{{ piece.blurb }}</p>

      <dl class="specs">
        <div><dt>Dimensions</dt><dd>{{ piece.dims }}</dd></div>
        <div><dt>Firing</dt><dd>{{ piece.firing }}</dd></div>
        <div><dt>Clay body</dt><dd>{{ piece.clay }}</dd></div>
        <div><dt>Weight</dt><dd>{{ piece.weight }}</dd></div>
        <div><dt>Edition</dt><dd>{{ piece.edition }}</dd></div>
        <div><dt>Fired</dt><dd>{{ piece.fired }}</dd></div>
        <div><dt>Glaze</dt><dd>{{ glaze.name }}</dd></div>
        <div class="specs__price"><dt>Price</dt><dd>{{ formatPrice(piece.price) }}</dd></div>
      </dl>

      <div class="modal__actions">
        <button class="btn" type="button" data-cta="commission-piece" @click="commission">
          Commission a piece like this
        </button>
        <button class="btn btn--ghost" type="button" @click="requestClose">Close</button>
      </div>
      <p class="modal__fine">Sample record for this template. No purchase is made here.</p>
    </article>
  </dialog>
</template>
