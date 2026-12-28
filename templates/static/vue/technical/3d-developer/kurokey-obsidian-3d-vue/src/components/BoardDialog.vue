<script setup>
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { X, Check, ArrowRight } from 'lucide-vue-next'
import EditionLayout from './EditionLayout.vue'

const props = defineProps({
  board: { type: Object, default: null },
})
const emit = defineEmits(['close', 'commission'])

const dialogEl = ref(null)

watch(
  () => props.board,
  async (b) => {
    const d = dialogEl.value
    if (!d) return
    if (b) {
      await nextTick()
      if (!d.open) {
        d.showModal()
        document.documentElement.classList.add('modal-open')
      }
    } else if (d.open) {
      d.close()
    }
  }
)

function onBackdrop(e) {
  if (e.target === dialogEl.value) emit('close')
}

function onClose() {
  document.documentElement.classList.remove('modal-open')
  emit('close')
}

function commission() {
  if (props.board) emit('commission', props.board.id)
}

onBeforeUnmount(() => {
  document.documentElement.classList.remove('modal-open')
  if (dialogEl.value && dialogEl.value.open) dialogEl.value.close()
})
</script>

<template>
  <dialog ref="dialogEl" class="spec-dialog" aria-labelledby="spec-title" @close="onClose" @click="onBackdrop">
    <div v-if="board" class="spec-dialog__inner">
      <header class="spec-dialog__top">
        <div>
          <p class="spec-dialog__kicker mono">{{ board.specs.Layout }}</p>
          <h3 id="spec-title" class="spec-dialog__title">{{ board.name }}</h3>
        </div>
        <button type="button" class="icon-btn" aria-label="Close spec sheet" @click="emit('close')">
          <X :size="22" :stroke-width="1.75" aria-hidden="true" />
        </button>
      </header>

      <div class="spec-dialog__art" :style="{ '--edition-accent': board.accent }">
        <EditionLayout :layout-key="board.layoutKey" />
      </div>

      <p class="spec-dialog__blurb">{{ board.blurb }}</p>

      <dl class="spec-dialog__grid">
        <div v-for="(value, key) in board.specs" :key="key" class="spec-dialog__row">
          <dt>{{ key }}</dt>
          <dd>{{ value }}</dd>
        </div>
      </dl>

      <div class="spec-dialog__cols">
        <div>
          <h4 class="spec-dialog__sub">Who it suits</h4>
          <p class="spec-dialog__body">{{ board.goodFor }}</p>
        </div>
        <div>
          <h4 class="spec-dialog__sub">In the box</h4>
          <ul class="spec-dialog__list">
            <li v-for="item in board.includes" :key="item">
              <Check :size="15" :stroke-width="2" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>

      <footer class="spec-dialog__foot">
        <div class="spec-dialog__price">
          <span class="spec-dialog__price-label">From</span>
          <span class="spec-dialog__price-num mono">${{ board.price }}</span>
          <span class="spec-dialog__price-note">Lead time {{ board.specs.Lead.toLowerCase() }}</span>
        </div>
        <button type="button" class="btn btn--primary" @click="commission">
          Commission this board
          <ArrowRight :size="17" :stroke-width="2" aria-hidden="true" />
        </button>
      </footer>
      <p class="spec-dialog__fineprint">No payment now. We confirm finish, switch stock and lead time by email before a slot is booked.</p>
    </div>
  </dialog>
</template>
