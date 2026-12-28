<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Sprout, Flame, Coffee, RotateCw } from 'lucide-vue-next'
import { PILLARS } from '../data/site.js'
import { registerDebug } from '../lib/debug.js'

const ICONS = { sprout: Sprout, flame: Flame, coffee: Coffee }
const ITEMS = PILLARS.map((p) => ({ ...p, Icon: ICONS[p.icon] }))

// locked: flipped by click / keyboard / tap, stays until toggled again.
// hovering: temporary hover flip for fine pointers only.
const locked = ref([false, false, false])
const hovering = ref([false, false, false])
let canHover = false
let hq = null
let unreg = null

const isFlipped = (i) => locked.value[i] || hovering.value[i]

function syncHover() {
  canHover = hq.matches
  if (!canHover) hovering.value = [false, false, false]
}

onMounted(() => {
  hq = window.matchMedia('(hover: hover) and (pointer: fine)')
  syncHover()
  hq.addEventListener('change', syncHover)
  unreg = registerDebug('craft', () => ({
    craftFlipped: ITEMS.map((_, i) => isFlipped(i)),
    craftLocked: [...locked.value],
  }))
})

onBeforeUnmount(() => {
  if (hq) hq.removeEventListener('change', syncHover)
  if (unreg) unreg()
})

function onEnter(i) {
  if (canHover && !locked.value[i]) hovering.value[i] = true
}

function onLeave(i) {
  hovering.value[i] = false
}

function toggle(i) {
  // Click locks the card flipped (even if it is already flipped by hover),
  // and a second click unlocks it. Hover alone never edits the lock.
  const next = !locked.value[i]
  locked.value[i] = next
  hovering.value[i] = false
}
</script>

<template>
  <section id="craft" class="section craft" aria-labelledby="craft-title">
    <div class="wrap">
      <header class="section__head" v-reveal>
        <h2 id="craft-title" class="section__title">Sourced, roasted, poured</h2>
        <p class="section__lede">
          The whole bar rests on these three. Flip a card to see how each one is done.
        </p>
      </header>

      <ul class="craft__grid">
        <li v-for="(p, i) in ITEMS" :key="p.id" class="craft__cell" v-reveal="70 + i * 110">
          <div
            :class="['flip', isFlipped(i) && 'is-flipped']"
            :data-pillar="p.id"
            @pointerenter="onEnter(i)"
            @pointerleave="onLeave(i)"
          >
            <button
              class="flip__btn"
              type="button"
              :aria-pressed="isFlipped(i)"
              :aria-label="`${p.title}, flip the card for the method`"
              @click="toggle(i)"
            >
              <span class="sr-only">{{ p.title }}, flip the card for the method</span>
            </button>
            <div class="flip__inner">
              <div class="flip__face flip__front" :aria-hidden="isFlipped(i)">
                <span class="flip__ghost" lang="ja" aria-hidden="true">{{ p.jp }}</span>
                <span class="flip__icon"><component :is="p.Icon" :size="24" :stroke-width="1.75" /></span>
                <div class="flip__front-copy">
                  <span class="flip__jp" lang="ja">{{ p.jp }}</span>
                  <h3 class="flip__title">{{ p.title }}</h3>
                  <p class="flip__lead">{{ p.lead }}</p>
                </div>
                <span class="flip__cue">
                  Flip for the method
                  <RotateCw :size="14" :stroke-width="1.75" />
                </span>
              </div>
              <div class="flip__face flip__back" :aria-hidden="!isFlipped(i)">
                <img class="flip__img" :src="p.photo" :alt="p.alt" width="900" height="1125" decoding="async" />
                <div class="flip__back-shade" aria-hidden="true"></div>
                <div class="flip__back-copy">
                  <span class="flip__back-jp" lang="ja">{{ p.jp }}</span>
                  <p class="flip__body">{{ p.body }}</p>
                  <dl class="flip__specs">
                    <div v-for="[k, v] in p.specs" :key="k">
                      <dt>{{ k }}</dt>
                      <dd>{{ v }}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
