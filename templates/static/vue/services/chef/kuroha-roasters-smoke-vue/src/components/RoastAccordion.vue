<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { ROASTS, ROASTS_FOOTNOTE } from '../data/site.js'
import { registerDebug } from '../lib/debug.js'

const active = ref(0)
const listEl = ref(null)
const isDesktop = ref(true)
let canHover = false
let mq = null
let hq = null
let unreg = null

function sync() {
  isDesktop.value = mq.matches
  canHover = hq.matches
}

onMounted(() => {
  mq = window.matchMedia('(min-width: 880px)')
  hq = window.matchMedia('(hover: hover)')
  sync()
  mq.addEventListener('change', sync)
  hq.addEventListener('change', sync)

  unreg = registerDebug('roast', () => ({
    roastIndex: active.value,
    roastActive: ROASTS[active.value]?.id ?? null,
    roastDesktop: isDesktop.value,
    roastCount: ROASTS.length,
  }))
})

onBeforeUnmount(() => {
  if (mq) mq.removeEventListener('change', sync)
  if (hq) hq.removeEventListener('change', sync)
  if (unreg) unreg()
})

function onHover(i) {
  // Hover expands only on hover-capable desktop pointers; touch uses tap.
  if (canHover && isDesktop.value) active.value = i
}

function onPick(i) {
  if (isDesktop.value) {
    active.value = i
  } else {
    active.value = active.value === i ? -1 : i
  }
}

function onFocus(ev, i) {
  // Keyboard focus expands; mouse/touch focus does not fight with click toggling.
  try {
    if (ev.target.matches(':focus-visible')) active.value = i
  } catch (err) {
    /* no-op */
  }
}

function onKey(ev) {
  const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End']
  if (!keys.includes(ev.key)) return
  ev.preventDefault()
  const n = ROASTS.length
  let next = active.value < 0 ? 0 : active.value
  if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') next = (next + 1) % n
  else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') next = (next - 1 + n) % n
  else if (ev.key === 'Home') next = 0
  else if (ev.key === 'End') next = n - 1
  active.value = next
  const hits = listEl.value?.querySelectorAll('.roast__hit')
  hits?.[next]?.focus()
}
</script>

<template>
  <section id="roasts" class="section roasts" aria-labelledby="roasts-title">
    <div class="wrap">
      <header class="section__head" v-reveal>
        <h2 id="roasts-title" class="section__title">The roast list</h2>
        <p class="section__lede">
          Five single origins and the house blend, roasted Tuesday and Friday. The list moves with the harvest.
        </p>
      </header>

      <ul ref="listEl" class="roasts__list" v-reveal="90">
        <li
          v-for="(roast, i) in ROASTS"
          :key="roast.id"
          :class="['roast', active === i && 'is-open']"
          :data-roast="roast.id"
        >
          <div class="roast__bg">
            <img :src="roast.photo" :alt="roast.alt" width="1400" height="900" decoding="async" />
          </div>
          <div class="roast__shade" aria-hidden="true"></div>

          <button
            class="roast__hit"
            type="button"
            :aria-expanded="active === i"
            :aria-controls="`roast-${roast.id}`"
            @mouseenter="onHover(i)"
            @click="onPick(i)"
            @keydown="onKey"
            @focus="onFocus($event, i)"
          >
            <span class="sr-only">{{ roast.name }}, ${{ roast.price }} AUD. {{ roast.note }}.</span>
          </button>

          <div class="roast__head" aria-hidden="true">
            <span class="roast__head-name">{{ roast.name }}</span>
            <span class="roast__head-price">${{ roast.price }}</span>
            <span class="roast__chev"><ChevronDown :size="18" :stroke-width="1.75" /></span>
          </div>

          <div class="roast__rail" aria-hidden="true">
            <span class="roast__rail-name">{{ roast.name }}</span>
            <span class="roast__rail-price">${{ roast.price }}</span>
          </div>

          <div class="roast__panel" :id="`roast-${roast.id}`" :aria-hidden="active !== i">
            <div class="roast__panel-inner">
              <figure class="roast__figure" aria-hidden="true">
                <img :src="roast.photo" alt="" width="1400" height="900" decoding="async" />
              </figure>
              <div class="roast__body">
                <p class="roast__note">{{ roast.note }}</p>
                <h3 class="roast__name">{{ roast.name }}</h3>
                <p class="roast__desc">{{ roast.desc }}</p>
                <p class="roast__tasting">{{ roast.tasting }}</p>
                <dl class="roast__meta">
                  <div v-for="[k, v] in roast.meta" :key="k">
                    <dt>{{ k }}</dt>
                    <dd>{{ v }}</dd>
                  </div>
                </dl>
                <p class="roast__price">
                  <span>${{ roast.price }}</span>
                  <small>AUD</small>
                  <em>{{ roast.bag }} bag</em>
                </p>
              </div>
            </div>
          </div>
        </li>
      </ul>

      <p class="roasts__foot" v-reveal="120">{{ ROASTS_FOOTNOTE }}</p>
    </div>
  </section>
</template>
