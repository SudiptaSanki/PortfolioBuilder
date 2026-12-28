<script setup>
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { X } from 'lucide-vue-next'
import CanArt from './CanArt.vue'

const props = defineProps({
  flavor: { type: Object, default: null },
})
const emit = defineEmits(['close', 'order'])

const dialogEl = ref(null)

watch(
  () => props.flavor,
  async (f) => {
    const d = dialogEl.value
    if (!d) return
    if (f) {
      await nextTick()
      if (!d.open) {
        d.showModal()
        document.documentElement.classList.add('modal-open')
      }
      const inner = d.querySelector('.sheet__inner')
      if (inner) inner.scrollTop = 0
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

function order() {
  if (props.flavor) emit('order', props.flavor.id)
}

onBeforeUnmount(() => {
  document.documentElement.classList.remove('modal-open')
  if (dialogEl.value && dialogEl.value.open) dialogEl.value.close()
})
</script>

<template>
  <dialog ref="dialogEl" class="sheet" aria-labelledby="flavor-dialog-title" @close="onClose" @click="onBackdrop">
    <div
      v-if="flavor"
      class="sheet__inner"
      :style="{ '--fd-bg': flavor.cardBg, '--fd-accent': flavor.accent, '--fd-deep': flavor.accentDeep }"
    >
      <header class="sheet__top">
        <div>
          <p class="sheet__kicker">Sola Coco, 330 ml can</p>
          <h3 id="flavor-dialog-title" class="sheet__title">{{ flavor.fullName }}</h3>
        </div>
        <button type="button" class="icon-btn" aria-label="Close nutrition sheet" @click="emit('close')">
          <X :size="22" :stroke-width="1.9" aria-hidden="true" />
        </button>
      </header>

      <div class="sheet__hero">
        <div class="sheet__art">
          <CanArt :flavor="flavor" />
        </div>
        <div class="sheet__intro">
          <p class="sheet__tag">{{ flavor.tagline }}</p>
          <p class="sheet__blurb">{{ flavor.blurb }}</p>
          <p class="sheet__notes">{{ flavor.notes }}</p>
          <dl class="sheet__stats">
            <div>
              <dt>Energy</dt>
              <dd>{{ flavor.facts.kcal }} kcal</dd>
            </div>
            <div>
              <dt>Potassium</dt>
              <dd>{{ flavor.facts.potassium }} mg</dd>
            </div>
            <div>
              <dt>Sugars</dt>
              <dd>{{ flavor.facts.sugar }}</dd>
            </div>
            <div>
              <dt>Added sugar</dt>
              <dd>{{ flavor.facts.addedSugar }}</dd>
            </div>
          </dl>
        </div>
      </div>

      <section class="sheet__block">
        <h4 class="sheet__sub">Ingredients</h4>
        <p class="sheet__body">{{ flavor.ingredients.join(' ') }}</p>
      </section>

      <section class="sheet__block">
        <h4 class="sheet__sub">Nutrition</h4>
        <table class="ntable">
          <thead>
            <tr>
              <th scope="col">Typical values</th>
              <th scope="col">Per 330 ml can</th>
              <th scope="col">Per 100 ml</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in flavor.nutrition" :key="row[0]">
              <th scope="row">{{ row[0] }}</th>
              <td>{{ row[1] }}</td>
              <td>{{ row[2] }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <div class="sheet__cols">
        <div>
          <h4 class="sheet__sub">Best served</h4>
          <p class="sheet__body">{{ flavor.serve }}</p>
        </div>
        <div>
          <h4 class="sheet__sub">Who it suits</h4>
          <p class="sheet__body">{{ flavor.bestFor }}</p>
        </div>
      </div>

      <p class="sheet__fine">{{ flavor.allergen }} Sample nutrition data, written for this template.</p>

      <footer class="sheet__foot">
        <div>
          <p class="sheet__price">$14 for a 4-pack</p>
          <p class="sheet__price-note">$3.50 a can. Chilled delivery $4.</p>
        </div>
        <button type="button" class="btn btn--primary" @click="order">Order a 4-pack of {{ flavor.name }}</button>
      </footer>
    </div>
  </dialog>
</template>
