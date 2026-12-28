<template>
  <dialog
    ref="dlg"
    class="case-dialog"
    :class="{ 'is-closing': closing }"
    aria-labelledby="case-title"
    data-testid="case-dialog"
    @cancel.prevent="requestClose"
    @click="onBackdrop"
    @close="onNativeClose"
  >
    <article v-if="project" :key="project.id" class="case">
      <header class="case__top">
        <p class="case__eyebrow">
          <span>{{ project.category }}</span>
          <span class="case__slash">/</span>
          <span>{{ project.year }}</span>
          <span class="case__slash">/</span>
          <span>Plate {{ project.index }} of 08</span>
        </p>
        <button
          ref="closeBtn"
          type="button"
          class="icon-btn"
          aria-label="Close case study"
          data-testid="dialog-close"
          @click="requestClose"
        >
          <X :size="20" :stroke-width="1.75" aria-hidden="true" />
        </button>
      </header>

      <div class="case__layout">
        <figure class="case__figure">
          <div class="case__art"><PlateArt :project="project" /></div>
          <figcaption>Made with {{ project.client }}</figcaption>
        </figure>

        <div class="case__content">
          <h2 id="case-title" class="case__title">{{ project.title }}</h2>
          <p class="case__headline">{{ project.headline }}</p>
          <p v-for="(para, i) in project.body" :key="i" class="case__para">{{ para }}</p>

          <dl class="case__metrics">
            <div v-for="m in project.metrics" :key="m.label" class="case__metric">
              <dt>{{ m.label }}</dt>
              <dd>{{ m.value }}</dd>
            </div>
          </dl>

          <div class="case__deliverables">
            <h3>Deliverables</h3>
            <ul>
              <li v-for="d in project.deliverables" :key="d">
                <Check :size="16" :stroke-width="2" aria-hidden="true" />
                <span>{{ d }}</span>
              </li>
            </ul>
          </div>

          <p class="case__role"><span class="case__role-label">Role</span> {{ project.role }}</p>
        </div>
      </div>

      <footer class="case__nav">
        <button type="button" class="case__nav-btn" data-testid="dialog-prev" @click="prev">
          <ArrowLeft :size="18" :stroke-width="1.75" aria-hidden="true" />
          <span class="case__nav-text">
            <span class="case__nav-dir">Previous</span>
            <span class="case__nav-name">{{ prevProject.title }}</span>
          </span>
        </button>
        <button
          type="button"
          class="case__nav-btn case__nav-btn--next"
          data-testid="dialog-next"
          @click="next"
        >
          <span class="case__nav-text">
            <span class="case__nav-dir">Next</span>
            <span class="case__nav-name">{{ nextProject.title }}</span>
          </span>
          <ArrowRight :size="18" :stroke-width="1.75" aria-hidden="true" />
        </button>
      </footer>
    </article>
  </dialog>
</template>

<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { X, ArrowLeft, ArrowRight, Check } from 'lucide-vue-next'
import PlateArt from './PlateArt.vue'

const props = defineProps({
  index: { type: Number, default: -1 },
  projects: { type: Array, required: true },
  reducedMotion: { type: Boolean, default: false },
})
const emit = defineEmits(['close', 'update:index'])

const dlg = ref(null)
const closeBtn = ref(null)
const closing = ref(false)
let timer = 0
let programmaticClose = false

const count = computed(() => props.projects.length)
const project = computed(() =>
  props.index >= 0 && props.index < count.value ? props.projects[props.index] : null,
)
const prevProject = computed(() =>
  props.projects[(props.index - 1 + count.value) % count.value],
)
const nextProject = computed(() => props.projects[(props.index + 1) % count.value])

function resetScroll() {
  const d = dlg.value
  if (d) d.scrollTop = 0
}

function openDialog() {
  const d = dlg.value
  if (!d) return
  closing.value = false
  if (!d.open) {
    d.showModal()
    document.documentElement.classList.add('is-dialog-open')
  }
  resetScroll()
  requestAnimationFrame(() => {
    if (closeBtn.value) closeBtn.value.focus({ preventScroll: true })
  })
}

function finishClose() {
  const d = dlg.value
  closing.value = false
  if (!d) return
  if (d.open) d.close()
  document.documentElement.classList.remove('is-dialog-open')
  programmaticClose = true
  emit('close')
  programmaticClose = false
}

function requestClose() {
  if (closing.value) return
  if (props.reducedMotion) {
    finishClose()
    return
  }
  closing.value = true
  clearTimeout(timer)
  timer = setTimeout(finishClose, 170)
}

function onBackdrop(e) {
  if (e.target === dlg.value) requestClose()
}

function onNativeClose() {
  document.documentElement.classList.remove('is-dialog-open')
  if (!programmaticClose && props.index >= 0) emit('close')
}

function prev() {
  if (props.index < 0) return
  emit('update:index', (props.index - 1 + count.value) % count.value)
}
function next() {
  if (props.index < 0) return
  emit('update:index', (props.index + 1) % count.value)
}

function onKey(e) {
  const d = dlg.value
  if (!d || !d.open) return
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    next()
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    prev()
  }
}

watch(
  () => props.index,
  (v) => {
    if (v >= 0) openDialog()
    else if (dlg.value && dlg.value.open) {
      programmaticClose = true
      dlg.value.close()
      document.documentElement.classList.remove('is-dialog-open')
      programmaticClose = false
    }
  },
)

watch(
  () => props.index,
  () => {
    if (props.index >= 0 && dlg.value && dlg.value.open) resetScroll()
  },
)

if (typeof window !== 'undefined') {
  window.addEventListener('keydown', onKey)
}
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  clearTimeout(timer)
  document.documentElement.classList.remove('is-dialog-open')
})
</script>
