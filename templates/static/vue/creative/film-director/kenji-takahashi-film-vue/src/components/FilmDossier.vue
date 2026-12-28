<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { films } from '../data/content.js'

const props = defineProps({
  open: { type: Boolean, default: false },
  index: { type: Number, default: 0 },
  total: { type: Number, default: films.length },
})
const emit = defineEmits(['update:open', 'navigate'])

const dlgEl = ref(null)
const scrollEl = ref(null)
const closeBtn = ref(null)

const film = computed(() => films[props.index] || films[0])
const prev = computed(() => films[(props.index - 1 + films.length) % films.length])
const next = computed(() => films[(props.index + 1) % films.length])
const countLabel = computed(() => String(props.total).padStart(2, '0'))

watch(
  () => props.open,
  (v) => {
    const d = dlgEl.value
    if (!d) return
    if (v) {
      if (!d.open) d.showModal()
      nextTick(() => {
        if (scrollEl.value) scrollEl.value.scrollTop = 0
        if (closeBtn.value) closeBtn.value.focus({ preventScroll: true })
      })
    } else if (d.open) {
      d.close()
    }
  }
)

watch(
  () => props.index,
  () => {
    if (props.open && scrollEl.value) scrollEl.value.scrollTop = 0
  }
)

function close() {
  const d = dlgEl.value
  if (d && d.open) d.close()
}
function onClose() {
  emit('update:open', false)
}
function onBackdrop(e) {
  if (e.target === dlgEl.value) close()
}
function go(dir) {
  emit('navigate', (props.index + dir + films.length) % films.length)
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
</script>

<template>
  <dialog
    ref="dlgEl"
    class="sheet dossier"
    aria-labelledby="dossier-title"
    @close="onClose"
    @click="onBackdrop"
    @keydown="onKey"
  >
    <div ref="scrollEl" class="sheet__scroll">
      <span class="dlg-corner dlg-corner--tl" aria-hidden="true"></span>
      <span class="dlg-corner dlg-corner--tr" aria-hidden="true"></span>
      <span class="dlg-corner dlg-corner--bl" aria-hidden="true"></span>
      <span class="dlg-corner dlg-corner--br" aria-hidden="true"></span>

      <header class="sheet__bar">
        <button ref="closeBtn" class="sheet-close" type="button" data-cursor="hot" @click="close">
          <span class="sheet-close__x" aria-hidden="true"></span>
          <span>Back to films</span>
        </button>
        <span class="sheet__count">Film {{ film.n }} / {{ countLabel }}</span>
      </header>

      <figure class="dossier__fig">
        <img :src="film.still" :alt="film.stillAlt" width="900" height="563" />
        <figcaption>
          <span>{{ film.frameNote }}</span>
          <span>{{ film.title }} · production still</span>
        </figcaption>
      </figure>

      <div class="dossier__head">
        <p class="kicker">
          <span class="kicker__n">{{ film.year }}</span>
          {{ film.runtime }} · {{ film.ratio }} · {{ film.format }}
        </p>
        <h2 id="dossier-title" class="dossier__title">{{ film.title }}</h2>
        <p class="dossier__meta">{{ film.language }} · {{ film.sound }}</p>
      </div>

      <div class="dossier__body">
        <div class="dossier__main">
          <p v-for="(para, i) in film.synopsis" :key="i" class="dossier__p">{{ para }}</p>
          <blockquote class="dossier__note">
            <span class="dossier__note-cap">Director's note</span>
            <p>{{ film.note }}</p>
          </blockquote>
        </div>

        <aside class="dossier__side">
          <div class="dossier__block">
            <h3 class="dossier__cap">Festivals</h3>
            <ul class="dossier__fests">
              <li v-for="f in film.festivals" :key="f.name">
                <span class="dossier__fest-name">{{ f.name }}</span>
                <span class="dossier__fest-sec">
                  {{ f.section }}<em v-if="f.award"> · {{ f.award }}</em>
                </span>
              </li>
            </ul>
          </div>
          <div class="dossier__block">
            <h3 class="dossier__cap">Credits</h3>
            <dl class="dossier__credits">
              <div v-for="credit in film.credits" :key="credit[0]" class="dossier__credit">
                <dt>{{ credit[0] }}</dt>
                <dd>{{ credit[1] }}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      <footer class="dossier__nav">
        <button class="dossier__step" type="button" data-cursor="hot" @click="go(-1)">
          <span class="dossier__step-cap">Previous film</span>
          <span class="dossier__step-title">{{ prev.title }}</span>
        </button>
        <button class="dossier__step dossier__step--next" type="button" data-cursor="hot" @click="go(1)">
          <span class="dossier__step-cap">Next film</span>
          <span class="dossier__step-title">{{ next.title }}</span>
        </button>
      </footer>
    </div>
  </dialog>
</template>
