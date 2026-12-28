<script setup>
import { ref, computed, nextTick } from 'vue'
import { px } from '../data/photos'
import { openInquiry } from '../composables/useInquiry'
import { useOptics } from '../composables/useOptics'
import { playPull, playTick } from '../composables/useAudio'

const props = defineProps({
  edition: { type: Object, required: true },
})

const { rgb } = useOptics()
const src = computed(() => px(props.edition.pexels, 800))

const flipped = ref(false)
const inqBtn = ref(null)
const backBtn = ref(null)

function flip() {
  flipped.value = !flipped.value
  playPull(0.28)
  nextTick(() => {
    if (flipped.value) {
      if (inqBtn.value) inqBtn.value.focus({ preventScroll: true })
    } else if (backBtn.value) {
      backBtn.value.focus({ preventScroll: true })
    }
  })
}

function flipBack() {
  flipped.value = false
  playTick(0.5)
  nextTick(() => {
    const frontBtn = document.querySelector(`[data-edition-card][data-id="${props.edition.id}"] .ecard-flip-btn`)
    if (frontBtn) frontBtn.focus({ preventScroll: true })
  })
}

function inquire() {
  playTick(0.7)
  openInquiry(props.edition.id)
}
</script>

<template>
  <article class="ecard" :class="{ 'is-flipped': flipped }" data-edition-card :data-id="edition.id" :data-kind="edition.kind">
    <div class="ecard-inner">
      <!-- FRONT -->
      <div
        class="ecard-face ecard-front"
        :inert="flipped ? 'true' : undefined"
        data-card-front
        @click="flip"
      >
        <div class="ecard-art">
          <img class="ecard-img" :src="src" :alt="edition.alt" loading="lazy" decoding="async" draggable="false" />
          <template v-if="rgb">
            <img class="ecard-rgb ecard-rgb--r" :src="src" alt="" aria-hidden="true" draggable="false" data-rgb-ghost />
            <img class="ecard-rgb ecard-rgb--c" :src="src" alt="" aria-hidden="true" draggable="false" data-rgb-ghost />
          </template>
          <span class="halftone" aria-hidden="true"></span>
          <span class="ecard-no">SC–{{ edition.no }}</span>
          <span class="ecard-kind">{{ edition.kindLabel }}</span>
        </div>
        <div class="ecard-front-body">
          <h3 class="ecard-title">{{ edition.title }}</h3>
          <p class="ecard-medium">{{ edition.medium }}</p>
          <p class="ecard-note">{{ edition.note }}</p>
          <div class="ecard-front-foot">
            <span class="ecard-price">${{ edition.price }}</span>
            <button
              ref="backBtn"
              type="button"
              class="ecard-flip-btn"
              :aria-expanded="flipped"
              :aria-label="`Show details for ${edition.title}`"
              data-flip
            >
              Details <span class="ecard-flip-ico" aria-hidden="true">↻</span>
            </button>
          </div>
        </div>
      </div>

      <!-- BACK -->
      <div class="ecard-face ecard-back" :inert="!flipped ? 'true' : undefined" data-card-back>
        <p class="ecard-back-kicker">SC–{{ edition.no }} · {{ edition.kindLabel }} · 2026</p>
        <h3 class="ecard-back-title">{{ edition.title }}</h3>
        <p class="ecard-back-note">{{ edition.note }}</p>

        <dl class="ecard-facts">
          <div><dt>Edition</dt><dd>of {{ edition.editionSize }}</dd></div>
          <div><dt>Sheet</dt><dd>{{ edition.sheet }}</dd></div>
          <div><dt>Ground</dt><dd>{{ edition.ground }}</dd></div>
          <div><dt>Inks</dt><dd>{{ edition.inks.join(', ') }}</dd></div>
        </dl>

        <div class="ecard-back-foot">
          <span class="ecard-price ecard-price--back">${{ edition.price }}</span>
          <div class="ecard-back-btns">
            <button ref="inqBtn" type="button" class="btn btn--lime btn--sm" data-inquire @click="inquire">Inquire</button>
            <button type="button" class="btn btn--ghost btn--sm" data-flip-back @click.stop="flipBack">Back</button>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>
