<script setup>
// Lean Drop Spec Drawer — opens when a merch object is clicked/tapped (not dragged).
// Edition, materials, sizing, availability, stockist city, price + bag inquiry.
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import MerchArt from './MerchArt.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  item: { type: Object, default: null },
  inBag: { type: Boolean, default: false },
  index: { type: Number, default: 0 },
  total: { type: Number, default: 14 },
})
const emit = defineEmits(['close', 'toggle-bag', 'ask'])

const closeBtn = ref(null)
let lastFocus = null

const onKey = (e) => {
  if (e.key === 'Escape' && props.open) {
    e.preventDefault()
    emit('close')
  }
}

watch(
  () => props.open,
  async (open) => {
    document.documentElement.classList.toggle('drawer-open', open)
    if (open) {
      lastFocus = document.activeElement
      window.addEventListener('keydown', onKey)
      await nextTick()
      closeBtn.value?.focus()
    } else {
      window.removeEventListener('keydown', onKey)
      if (lastFocus && lastFocus.focus) lastFocus.focus()
      lastFocus = null
    }
  }
)

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('drawer-open')
})
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="open && item" class="drawer-root" @click.self="emit('close')">
        <aside
          class="drawer"
          role="dialog"
          aria-modal="true"
          :aria-label="`${item.name} — drop spec`"
          :style="{ '--accent': item.accent }"
        >
          <header class="drawer__bar">
            <span class="drawer__kicker">{{ item.spec.kicker }}</span>
            <span class="drawer__index">{{ String(index + 1).padStart(2, '0') }} / {{ total }}</span>
            <button ref="closeBtn" type="button" class="drawer__close" aria-label="Close drop spec drawer" @click="emit('close')">
              <span aria-hidden="true">×</span>
            </button>
          </header>

          <div class="drawer__scroll">
            <div class="drawer__art">
              <MerchArt :kind="item.id" />
              <span class="drawer__cat">{{ item.categoryLabel }}</span>
            </div>

            <h2 class="drawer__name">{{ item.name }}</h2>
            <p class="drawer__blurb">{{ item.spec.blurb }}</p>

            <dl class="drawer__specs">
              <div class="drawer__row">
                <dt>EDITION</dt>
                <dd>{{ item.spec.edition }}</dd>
              </div>
              <div class="drawer__row">
                <dt>MATERIALS</dt>
                <dd>{{ item.spec.materials }}</dd>
              </div>
              <div class="drawer__row">
                <dt>SIZING / FIT</dt>
                <dd>{{ item.spec.sizing }}</dd>
              </div>
              <div class="drawer__row">
                <dt>AVAILABILITY</dt>
                <dd>{{ item.spec.availability }}</dd>
              </div>
              <div class="drawer__row">
                <dt>STOCKIST CITY</dt>
                <dd>{{ item.spec.stockist }}</dd>
              </div>
              <div class="drawer__row drawer__row--price">
                <dt>PRICE</dt>
                <dd>{{ item.spec.price }}</dd>
              </div>
            </dl>
          </div>

          <footer class="drawer__foot">
            <button
              type="button"
              class="btn drawer__add"
              :class="inBag ? 'btn--cyan' : 'btn--acid'"
              :aria-pressed="inBag"
              @click="emit('toggle-bag', item.id)"
            >
              {{ inBag ? 'IN BAG ✓ — TAP TO REMOVE' : item.spec.action.toUpperCase() }}
            </button>
            <button type="button" class="drawer__ask" @click="emit('ask', item.id)">
              ASK ABOUT THIS DROP →
            </button>
            <p class="drawer__note">Demo catalogue — nothing is charged or reserved.</p>
          </footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>
