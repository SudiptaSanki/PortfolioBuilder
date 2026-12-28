<script setup>
// Native <dialog> sheet for the six archival dossiers: floor plan, provenance,
// conservation status, works programme and material swatches.
import { ref, computed, watch, nextTick } from 'vue'
import { DOSSIERS, CLUES, ROOMS } from '../data/estate.js'
import FloorPlan from './FloorPlan.vue'
import { X, BookOpen, ArrowUpRight, CalendarRange } from 'lucide-vue-next'

const props = defineProps({ dossierId: { type: String, default: null } })
const emit = defineEmits(['close', 'clue', 'tour'])

const dlg = ref(null)
let openedAt = 0
const dossier = computed(() => (props.dossierId ? DOSSIERS.find((d) => d.id === props.dossierId) : null))
const clue = computed(() => (dossier.value && dossier.value.clue ? CLUES.find((c) => c.id === dossier.value.clue) : null))
const room = computed(() => (dossier.value && dossier.value.room ? ROOMS.find((r) => r.id === dossier.value.room) : null))

watch(() => props.dossierId, async (id) => {
  await nextTick()
  const el = dlg.value
  if (!el) return
  if (id && !el.open) {
    el.showModal()
    openedAt = performance.now()
    el.scrollTop = 0
  } else if (!id && el.open) {
    el.close()
  }
}, { immediate: true })

// Chrome dispatches the native `close` event asynchronously; under load it can arrive
// after the sheet has already been reopened. Only honour it when the dialog is really closed.
function onClose() { if (props.dossierId && dlg.value && !dlg.value.open) emit('close') }
function onDialogClick(e) { if (e.target === dlg.value && performance.now() - openedAt > 400) emit('close') }
</script>

<template>
  <dialog ref="dlg" class="sheet-dialog sheet-dialog--dossier" aria-labelledby="dossier-title" @close="onClose" @click="onDialogClick">
    <div v-if="dossier" class="sheet" tabindex="-1" autofocus>
      <header class="sheet__head">
        <div>
          <p class="sheet__folio">Folio {{ dossier.folio }} <span aria-hidden="true">·</span> {{ dossier.roomLabel }} archival record</p>
          <h2 id="dossier-title" class="sheet__title">{{ dossier.title }}</h2>
          <p class="sheet__meta">Built {{ dossier.built }} <span aria-hidden="true">·</span> {{ dossier.style }}</p>
        </div>
        <button type="button" class="icon-btn" aria-label="Close archival record" @click="emit('close')">
          <X :size="20" :stroke-width="1.75" aria-hidden="true" />
        </button>
      </header>

      <div class="dossier-sheet">
        <div class="dossier-sheet__plan">
          <figure class="plan-figure">
            <FloorPlan :plan="dossier.plan" variant="sheet" />
            <figcaption>{{ dossier.plan.caption }}</figcaption>
          </figure>
          <ul class="plan-notes">
            <li v-for="n in dossier.plan.notes" :key="n">{{ n }}</li>
          </ul>
          <h3 class="block-label">Materials</h3>
          <ul class="swatches">
            <li v-for="m in dossier.materials" :key="m.name" class="swatch">
              <span class="swatch__chip" :style="{ background: m.hex }" aria-hidden="true"></span>
              <span class="swatch__name">{{ m.name }}</span>
              <span class="swatch__hex">{{ m.hex }}</span>
            </li>
          </ul>
        </div>

        <div class="dossier-sheet__text">
          <h3 class="block-label">Provenance</h3>
          <p v-for="(p, i) in dossier.provenance" :key="i" class="prose">{{ p }}</p>

          <div class="status">
            <div class="status__row">
              <h3 class="block-label">Conservation status</h3>
              <span class="status__chip" :class="`tone--${dossier.status.tone}`">
                <span class="status__dot" aria-hidden="true"></span>{{ dossier.status.label }}
              </span>
            </div>
            <div class="meter" role="img" :aria-label="`Restoration programme ${dossier.restoration} percent complete`">
              <span class="meter__fill" :style="{ width: dossier.restoration + '%' }"></span>
            </div>
            <p class="meter__cap">Restoration programme <span>{{ dossier.restoration }}% complete</span></p>
          </div>

          <h3 class="block-label">Works programme</h3>
          <ol class="works">
            <li v-for="w in dossier.programme" :key="w.phase">
              <span class="works__phase">{{ w.phase }}</span>
              <span class="works__state">{{ w.state }}</span>
            </li>
          </ol>
        </div>
      </div>

      <footer class="sheet__foot">
        <button v-if="clue" type="button" class="btn btn--ghost" @click="emit('clue', clue.id)">
          <BookOpen :size="16" :stroke-width="1.75" aria-hidden="true" />
          Ledger note — {{ clue.name }}
          <ArrowUpRight :size="15" :stroke-width="1.75" aria-hidden="true" />
        </button>
        <button type="button" class="btn btn--solid" @click="emit('tour')">
          <CalendarRange :size="16" :stroke-width="1.75" aria-hidden="true" />
          Plan a private tour
        </button>
      </footer>
    </div>
  </dialog>
</template>
