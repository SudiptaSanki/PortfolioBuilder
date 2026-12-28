<script setup>
// Full-bleed Editorial Case Study — a native <dialog> opened with showModal().
// The browser gives us the modal focus trap, inert background and top-layer
// stacking; we add the 320ms enter / 180ms exit scale-fade, Esc close,
// ArrowLeft / ArrowRight paging in place, scroll reset on step and focus
// restore to the opener. overscroll-behavior: contain keeps wheel momentum
// inside the sheet.
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import SheetBar from './SheetBar.vue'
import { PLATES } from '../data/plates.js'

const props = defineProps({
  plate: { type: Object, default: null },
  context: { type: String, default: 'work' },
  reduced: { type: Boolean, default: false },
})
const emit = defineEmits(['close', 'step'])

const dlgRef = ref(null)
const viewPlate = ref(props.plate)
const closing = ref(false)
let opener = null
let closeTimer = 0

const total = String(PLATES.length).padStart(2, '0')
const titleId = computed(() => `case-title-${viewPlate.value ? viewPlate.value.slug : 'plate'}`)

const idx = computed(() => {
  if (!viewPlate.value) return 0
  return Math.max(0, PLATES.findIndex((p) => p.slug === viewPlate.value.slug))
})
const prev = computed(() => PLATES[(idx.value - 1 + PLATES.length) % PLATES.length])
const next = computed(() => PLATES[(idx.value + 1) % PLATES.length])

const meta = computed(() => {
  const p = viewPlate.value
  if (!p) return []
  return [
    { label: 'Year', value: String(p.year), tabular: true },
    { label: 'Discipline', value: p.discipline },
    { label: 'Client', value: p.client },
    { label: 'Location', value: p.location },
    { label: 'Role', value: p.role },
    { label: 'Edition', value: p.edition, tabular: true },
    { label: 'Print', value: p.print, tabular: true },
  ]
})

function openNow() {
  const dlg = dlgRef.value
  if (!dlg || dlg.open) return
  opener = document.activeElement
  closing.value = false
  try {
    dlg.showModal()
  } catch {
    dlg.setAttribute('open', '')
  }
  dlg.scrollTop = 0
}

function closeNative() {
  const dlg = dlgRef.value
  if (!dlg || !dlg.open) return
  window.clearTimeout(closeTimer)
  closing.value = false
  dlg.close()
}

function requestClose() {
  const dlg = dlgRef.value
  if (!dlg || !dlg.open || closing.value) return
  closing.value = true
  window.clearTimeout(closeTimer)
  closeTimer = window.setTimeout(
    () => {
      if (dlg.open) dlg.close()
    },
    props.reduced ? 0 : 180
  )
}

function onCancel(e) {
  e.preventDefault()
  requestClose()
}

function onNativeClose() {
  window.clearTimeout(closeTimer)
  closing.value = false
  const wasOpenPlate = !!props.plate
  if (opener && typeof opener.focus === 'function' && document.contains(opener)) {
    try {
      opener.focus({ preventScroll: true })
    } catch {
      /* opener may be gone after route changes */
    }
  }
  opener = null
  if (wasOpenPlate) emit('close')
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function onKeydown(e) {
  const dlg = dlgRef.value
  if (!dlg || !dlg.open || closing.value) return
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return
  const t = e.target
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return
  if (e.key === 'Tab') {
    // Keep the cycle inside the dialog (showModal already makes the page
    // inert; this also avoids the one Tab stop that lands on <body>).
    const items = Array.from(dlg.querySelectorAll(FOCUSABLE)).filter((el) => {
      if (el.getAttribute('aria-hidden') === 'true') return false
      return el.getClientRects().length > 0
    })
    if (!items.length) {
      e.preventDefault()
      dlg.focus({ preventScroll: true })
      return
    }
    const first = items[0]
    const last = items[items.length - 1]
    const active = document.activeElement
    if (e.shiftKey) {
      if (active === first || active === dlg || !dlg.contains(active)) {
        e.preventDefault()
        last.focus()
      }
    } else if (active === last || active === dlg || !dlg.contains(active)) {
      e.preventDefault()
      first.focus()
    }
    return
  }
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    emit('step', 1)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    emit('step', -1)
  }
}

watch(
  () => props.plate,
  (p) => {
    if (p) {
      viewPlate.value = p
      if (closing.value) {
        window.clearTimeout(closeTimer)
        closing.value = false
      }
      const dlg = dlgRef.value
      if (dlg && dlg.open) {
        dlg.scrollTop = 0
      } else {
        openNow()
      }
    } else {
      closeNative()
    }
  }
)

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  if (props.plate) openNow()
})
onUnmounted(() => {
  window.clearTimeout(closeTimer)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <dialog
    ref="dlgRef"
    class="case-dialog"
    :class="{ 'is-closing': closing }"
    :aria-labelledby="titleId"
    tabindex="-1"
    autofocus
    @cancel="onCancel"
    @close="onNativeClose"
  >
    <template v-if="viewPlate">
      <SheetBar
        :label="`Plate ${viewPlate.no} / ${total}`"
        :context="context === 'index' ? 'Index' : context === 'about' ? 'About' : 'Work'"
        close-label="Close case study"
        @close="requestClose"
      />

      <article class="case-article">
        <figure class="case-hero">
          <img
            :src="viewPlate.image"
            :alt="viewPlate.alt"
            :style="{ objectPosition: viewPlate.heroPosition }"
            draggable="false"
          />
        </figure>

        <div class="case-wrap">
          <header class="case-head">
            <p class="case-kicker">
              <span class="tabular">Plate {{ viewPlate.no }} of {{ total }}</span>
              <span class="case-kicker-rule" aria-hidden="true"></span>
              <span>{{ viewPlate.discipline }}</span>
            </p>
            <h2 :id="titleId" class="case-title">{{ viewPlate.title }}</h2>
            <p class="case-summary">{{ viewPlate.summary }}</p>
          </header>

          <div class="case-grid">
            <dl class="case-meta" aria-label="Plate details">
              <div v-for="row in meta" :key="row.label" class="meta-row">
                <dt>{{ row.label }}</dt>
                <dd :class="{ tabular: row.tabular }">{{ row.value }}</dd>
              </div>
            </dl>

            <div class="case-essay">
              <p class="case-lede">{{ viewPlate.lede }}</p>
              <p v-for="(para, i) in viewPlate.body" :key="i">{{ para }}</p>

              <h3 class="case-sub">Approach</h3>
              <ul class="case-approach">
                <li v-for="point in viewPlate.approach" :key="point">{{ point }}</li>
              </ul>

              <dl class="case-credits">
                <div v-for="c in viewPlate.credits" :key="c.label" class="credit-row">
                  <dt>{{ c.label }}</dt>
                  <dd>{{ c.value }}</dd>
                </div>
              </dl>

              <p class="case-credit-line">
                Photograph by {{ viewPlate.source.photographer }} (Pexels). Sample project content written for this
                portfolio template.
              </p>
            </div>
          </div>
        </div>

        <nav class="case-pager" aria-label="More plates">
          <button type="button" class="pager-btn pager-prev" @click="emit('step', -1)">
            <span class="pager-thumb" aria-hidden="true">
              <img :src="prev.image" alt="" :style="{ objectPosition: prev.cardPosition }" draggable="false" />
            </span>
            <span class="pager-copy">
              <span class="pager-label"><ArrowLeft :size="15" :stroke-width="1.5" aria-hidden="true" />Previous plate</span>
              <span class="pager-title">{{ prev.title }}</span>
              <span class="pager-meta">
                <span class="tabular">{{ prev.no }} / {{ total }}</span>
                <span class="tabular">{{ prev.year }}</span>
              </span>
            </span>
          </button>

          <button type="button" class="pager-btn pager-next" @click="emit('step', 1)">
            <span class="pager-copy pager-copy-right">
              <span class="pager-label">Next plate<ArrowRight :size="15" :stroke-width="1.5" aria-hidden="true" /></span>
              <span class="pager-title">{{ next.title }}</span>
              <span class="pager-meta">
                <span class="tabular">{{ next.no }} / {{ total }}</span>
                <span class="tabular">{{ next.year }}</span>
              </span>
            </span>
            <span class="pager-thumb" aria-hidden="true">
              <img :src="next.image" alt="" :style="{ objectPosition: next.cardPosition }" draggable="false" />
            </span>
          </button>
        </nav>
      </article>
    </template>
  </dialog>
</template>
