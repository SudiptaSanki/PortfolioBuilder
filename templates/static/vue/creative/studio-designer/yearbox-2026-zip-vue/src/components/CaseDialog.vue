<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { X, ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { releases, categoryClass } from '../data/releases'
import CardArt from './CardArt.vue'

const props = defineProps({
  index: { type: Number, default: -1 },
})
const emit = defineEmits(['close', 'change', 'sound'])

const N = releases.length
const dlg = ref(null)
const scroller = ref(null)
const release = computed(() => (props.index >= 0 ? releases[props.index] : null))
const prev = computed(() => (props.index >= 0 ? releases[(props.index + N - 1) % N] : null))
const next = computed(() => (props.index >= 0 ? releases[(props.index + 1) % N] : null))

let closeTimer = 0

function prefersReduced() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function openDialog() {
  const el = dlg.value
  if (!el) return
  clearTimeout(closeTimer)
  el.classList.remove('is-closing')
  // Origin-aware open: the sheet grows from the card / row that was just clicked.
  const t = document.activeElement
  if (t && t !== document.body && typeof t.getBoundingClientRect === 'function') {
    const r = t.getBoundingClientRect()
    const ox = Math.min(90, Math.max(10, ((r.left + r.width / 2) / window.innerWidth) * 100))
    const oy = Math.min(90, Math.max(10, ((r.top + r.height / 2) / window.innerHeight) * 100))
    el.style.transformOrigin = `${ox.toFixed(1)}% ${oy.toFixed(1)}%`
  } else {
    el.style.transformOrigin = '50% 50%'
  }
  el.showModal()
  document.documentElement.classList.add('modal-open')
  if (scroller.value) scroller.value.scrollTop = 0
  emit('sound', 'open')
}

watch(
  () => props.index,
  (val) => {
    const el = dlg.value
    if (!el) return
    if (val >= 0) {
      if (!el.open) openDialog()
      else if (scroller.value) scroller.value.scrollTop = 0
      // gentle content swap so prev/next feels like turning a page
      el.classList.remove('is-swap')
      // eslint-disable-next-line no-unused-expressions
      void el.offsetWidth
      el.classList.add('is-swap')
    } else if (el.open) {
      el.classList.add('is-closing')
      const delay = prefersReduced() ? 0 : 165
      closeTimer = setTimeout(() => {
        if (el.open) el.close()
      }, delay)
    }
  }
)

function requestClose() {
  emit('close')
}

function onCancel(e) {
  e.preventDefault()
  emit('close')
}

function onBackdrop(e) {
  if (e.target === dlg.value) emit('close')
}

function onNativeClose() {
  document.documentElement.classList.remove('modal-open')
  if (dlg.value) dlg.value.classList.remove('is-closing')
  emit('sound', 'close')
  if (props.index >= 0) emit('close')
}

function go(dir) {
  if (props.index < 0) return
  const target = (props.index + dir + N) % N
  emit('sound', 'click')
  emit('change', target)
}

function onKey(e) {
  if (e.key === 'ArrowLeft') {
    e.preventDefault()
    go(-1)
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    go(1)
  }
}

onBeforeUnmount(() => clearTimeout(closeTimer))
</script>

<template>
  <dialog
    ref="dlg"
    class="sheet"
    aria-labelledby="sheet-title"
    @cancel="onCancel"
    @close="onNativeClose"
    @click="onBackdrop"
    @keydown="onKey"
  >
    <button class="sheet__close" type="button" aria-label="Close case study" @click="requestClose">
      <X :size="20" :stroke-width="2" aria-hidden="true" />
    </button>

    <div v-if="release" ref="scroller" class="sheet__scroll">
      <article class="sheet__article">
        <div :key="release.id" class="sheet__body">
          <header class="sheet__head">
            <p class="sheet__kicker">
              <span class="sheet__month">{{ release.month }} 2026</span>
              <span class="sheet__dot" aria-hidden="true"></span>
              <span class="sheet__cat" :class="categoryClass(release.category)"><i aria-hidden="true"></i>{{ release.category }}</span>
            </p>
            <h2 id="sheet-title" class="sheet__title">{{ release.title }}</h2>
            <p class="sheet__tag">{{ release.tagline }}</p>
          </header>

          <figure class="sheet__art">
            <CardArt :name="release.art" />
          </figure>

          <div class="sheet__cols">
            <div class="sheet__main">
              <p v-for="(para, i) in release.body" :key="i" class="sheet__p">{{ para }}</p>

              <h3 class="sheet__h3">Deliverables</h3>
              <ul class="deliv">
                <li v-for="d in release.deliverables" :key="d">{{ d }}</li>
              </ul>
            </div>

            <aside class="sheet__side">
              <div class="outcome">
                <span class="outcome__k">Outcome</span>
                <p class="outcome__t">{{ release.outcome }}</p>
                <div class="outcome__m">
                  <span v-for="m in release.metrics" :key="m.l">
                    <b>{{ m.v }}</b>
                    <i>{{ m.l }}</i>
                  </span>
                </div>
              </div>

              <dl class="facts">
                <div><dt>Client</dt><dd>{{ release.client }}</dd></div>
                <div><dt>Role</dt><dd>{{ release.role }}</dd></div>
                <div><dt>Timeline</dt><dd>{{ release.timeline }}</dd></div>
                <div><dt>Team</dt><dd>{{ release.team }}</dd></div>
              </dl>

              <div class="palette">
                <span class="palette__k">Palette chip</span>
                <ul class="palette__list">
                  <li v-for="c in release.palette" :key="c.n">
                    <span class="swatch" :style="{ background: c.c }" aria-hidden="true"></span>
                    <span class="palette__n">{{ c.n }}</span>
                    <span class="palette__hex">{{ c.c }}</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>

        <footer class="sheet__foot">
          <button class="sheet__nav sheet__nav--prev" type="button" :aria-label="`Previous release: ${prev.title}`" @click="go(-1)">
            <ArrowLeft :size="17" :stroke-width="2" aria-hidden="true" />
            <span><i>Previous</i><b>{{ prev.m }} — {{ prev.title }}</b></span>
          </button>
          <span class="sheet__pos" aria-hidden="true">{{ String(release.n).padStart(2, '0') }} / 12</span>
          <button class="sheet__nav sheet__nav--next" type="button" :aria-label="`Next release: ${next.title}`" @click="go(1)">
            <span><i>Next</i><b>{{ next.m }} — {{ next.title }}</b></span>
            <ArrowRight :size="17" :stroke-width="2" aria-hidden="true" />
          </button>
        </footer>
      </article>
    </div>
  </dialog>
</template>
