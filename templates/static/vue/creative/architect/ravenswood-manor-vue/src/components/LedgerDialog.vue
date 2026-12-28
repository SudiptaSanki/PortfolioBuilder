<script setup>
// Native <dialog> sheet for the ledger clue behind each glowing brass artifact.
import { ref, computed, watch, nextTick } from 'vue'
import { CLUES, DOSSIERS, ROOMS } from '../data/estate.js'
import { X, BookOpen, ArrowUpRight } from 'lucide-vue-next'

const props = defineProps({ clueId: { type: String, default: null } })
const emit = defineEmits(['close', 'dossier'])

const dlg = ref(null)
let openedAt = 0
const clue = computed(() => (props.clueId ? CLUES.find((c) => c.id === props.clueId) : null))
const room = computed(() => (clue.value ? ROOMS.find((r) => r.id === clue.value.room) : null))
const dossier = computed(() => (clue.value ? DOSSIERS.find((d) => d.id === clue.value.dossier) : null))

watch(() => props.clueId, async (id) => {
  await nextTick()
  const el = dlg.value
  if (!el) return
  if (id && !el.open) {
    if (dlg.value) el.showModal()
    openedAt = performance.now()
    el.scrollTop = 0
  } else if (!id && el.open) {
    el.close()
  }
}, { immediate: true })

// Chrome dispatches the native `close` event asynchronously; under load it can arrive
// after the sheet has already been reopened. Only honour it when the dialog is really closed.
function onClose() { if (props.clueId && dlg.value && !dlg.value.open) emit('close') }
function onDialogClick(e) { if (e.target === dlg.value && performance.now() - openedAt > 400) emit('close') }
</script>

<template>
  <dialog ref="dlg" class="sheet-dialog sheet-dialog--ledger" aria-labelledby="ledger-title" @close="onClose" @click="onDialogClick">
    <div v-if="clue" class="sheet" tabindex="-1" autofocus>
      <header class="sheet__head">
        <div>
          <p class="sheet__folio">{{ clue.folio }}<span v-if="room"> · {{ room.proper }}</span></p>
          <h2 id="ledger-title" class="sheet__title">{{ clue.name }}</h2>
          <p class="sheet__meta">{{ clue.material }}</p>
        </div>
        <button type="button" class="icon-btn" aria-label="Close ledger note" @click="emit('close')">
          <X :size="20" :stroke-width="1.75" aria-hidden="true" />
        </button>
      </header>

      <blockquote class="ledger-quote">
        <p v-for="(line, i) in clue.lines" :key="i">{{ line }}</p>
        <footer>Transcribed from the ledger in the archive office</footer>
      </blockquote>

      <div class="ledger-reading">
        <h3 class="ledger-reading__label">Conservator’s reading</h3>
        <p>{{ clue.reading }}</p>
      </div>

      <footer class="sheet__foot">
        <button v-if="dossier" type="button" class="btn btn--ghost" @click="emit('dossier', dossier.id)">
          <BookOpen :size="16" :stroke-width="1.75" aria-hidden="true" />
          Folio {{ dossier.folio }} — {{ dossier.title }}
          <ArrowUpRight :size="15" :stroke-width="1.75" aria-hidden="true" />
        </button>
        <button type="button" class="btn btn--solid" @click="emit('close')">Back to the hall</button>
      </footer>
    </div>
  </dialog>
</template>
