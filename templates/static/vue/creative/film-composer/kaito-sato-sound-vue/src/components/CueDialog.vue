<script setup>
import { ref, nextTick } from 'vue'
import WaveformCanvas from './WaveformCanvas.vue'

const emit = defineEmits(['closed', 'request-brief'])

const dlgEl = ref(null)
const current = ref(null)
let returnFocus = null
let handoff = false

function show(cue, triggerEl) {
  current.value = cue
  handoff = false
  returnFocus = triggerEl || (document.activeElement instanceof HTMLElement ? document.activeElement : null)
  nextTick(() => {
    const d = dlgEl.value
    if (!d) return
    if (!d.open) d.showModal()
    document.documentElement.classList.add('modal-open')
  })
}

function close() {
  const d = dlgEl.value
  if (d?.open) d.close()
}

function onClose() {
  const anyOpen = !!document.querySelector('dialog[open]')
  if (!anyOpen) document.documentElement.classList.remove('modal-open')
  if (!handoff) {
    emit('closed')
    const el = returnFocus
    returnFocus = null
    nextTick(() => el?.focus?.())
  } else {
    returnFocus = null
    emit('closed')
  }
}

function onBackdrop(e) {
  if (e.target === dlgEl.value) close()
}

function requestBrief() {
  const cue = current.value
  if (!cue) return
  handoff = true
  const d = dlgEl.value
  if (d?.open) d.close()
  emit('request-brief', cue)
}

function slug(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

defineExpose({ show, close })
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dlgEl"
      class="modal cue-dialog"
      aria-labelledby="cue-dialog-title"
      data-testid="cue-dialog"
      @click="onBackdrop"
      @close="onClose"
    >
      <div v-if="current" class="modal__inner cue-dialog__inner">
        <header class="modal__head">
          <div>
            <span class="eyebrow"><i class="eyebrow__no">{{ current.id }}</i> CUE BREAKDOWN</span>
            <h2 id="cue-dialog-title" class="modal__title">{{ current.title }}</h2>
            <p class="modal__sub">
              {{ current.project }} · {{ current.category }} · {{ current.role }}
              <span class="status-pill" :class="slug(current.status)"><i></i>{{ current.status }}</span>
            </p>
          </div>
          <button type="button" class="modal__close" aria-label="Close cue breakdown" data-testid="cue-dialog-close" @click="close">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
          </button>
        </header>

        <div class="cue-dialog__scope">
          <div class="cue-dialog__scope-head">
            <span>WAVEFORM · {{ current.id }}</span>
            <span>{{ current.length }} · {{ current.bpm }} BPM · {{ current.key }} · {{ current.lufs }}</span>
          </div>
          <WaveformCanvas :seed="current.seed" :label="`Waveform for ${current.title}`" />
        </div>

        <dl class="cue-dialog__stats">
          <div><dt>Role</dt><dd>{{ current.role }}</dd></div>
          <div><dt>Length</dt><dd>{{ current.length }}</dd></div>
          <div><dt>Tempo</dt><dd>{{ current.bpm }} BPM</dd></div>
          <div><dt>Key</dt><dd>{{ current.key }}</dd></div>
          <div><dt>Loudness</dt><dd>{{ current.lufs }}</dd></div>
          <div><dt>Stems</dt><dd>{{ current.stems.length }} delivered</dd></div>
        </dl>

        <div class="cue-dialog__grid">
          <section class="cue-dialog__block cue-dialog__block--wide">
            <h3>Scene &amp; brief</h3>
            <p>{{ current.brief }}</p>
            <p class="cue-dialog__scene"><span>IN PICTURE</span>{{ current.scene }}</p>
          </section>

          <section class="cue-dialog__block">
            <h3>Instrumentation</h3>
            <ul class="chip-list">
              <li v-for="item in current.instrumentation" :key="item">{{ item }}</li>
            </ul>
          </section>

          <section class="cue-dialog__block">
            <h3>Signal chain</h3>
            <ol class="chain-list">
              <li v-for="(step, i) in current.chain" :key="step">
                <span class="chain-list__no">{{ String(i + 1).padStart(2, '0') }}</span>{{ step }}
              </li>
            </ol>
          </section>

          <section class="cue-dialog__block">
            <h3>Stems in this cue</h3>
            <ul class="chip-list chip-list--violet">
              <li v-for="s in current.stems" :key="s">{{ s }}</li>
            </ul>
          </section>

          <section class="cue-dialog__block">
            <h3>Delivered</h3>
            <ul class="check-list">
              <li v-for="d in current.deliverables" :key="d">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
                {{ d }}
              </li>
            </ul>
          </section>

          <section class="cue-dialog__block cue-dialog__block--wide cue-dialog__note">
            <h3>Mix note</h3>
            <p>{{ current.note }}</p>
          </section>
        </div>

        <footer class="modal__foot">
          <button type="button" class="btn btn--ghost btn--sm" data-testid="cue-dialog-dismiss" @click="close">Close</button>
          <button type="button" class="btn btn--cyan btn--sm" data-testid="cue-request-brief" @click="requestBrief">
            Request a brief like this
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
        </footer>
      </div>
    </dialog>
  </Teleport>
</template>
