<script setup>
import { ref, watch, nextTick } from 'vue'
import { films, studio, navSections } from '../data/content.js'

const props = defineProps({
  open: { type: Boolean, default: false },
})
const emit = defineEmits(['update:open', 'to-section', 'open-film', 'inquiry'])

const dlgEl = ref(null)
const closeBtn = ref(null)

watch(
  () => props.open,
  (v) => {
    const d = dlgEl.value
    if (!d) return
    if (v) {
      if (!d.open) d.showModal()
      nextTick(() => closeBtn.value && closeBtn.value.focus({ preventScroll: true }))
    } else if (d.open) {
      d.close()
    }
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
function goSection(id) {
  close()
  emit('to-section', id)
}
function goFilm(i) {
  close()
  emit('open-film', i)
}
function goInquiry() {
  close()
  emit('inquiry')
}
</script>

<template>
  <dialog ref="dlgEl" class="index-sheet" aria-labelledby="index-sheet-title" @close="onClose" @click="onBackdrop">
    <div class="index-sheet__inner">
      <header class="index-sheet__bar">
        <span class="mark mark--sheet" aria-hidden="true">
          <span class="mark__dot"></span>
          <span class="mark__name">Kenji Takahashi</span>
        </span>
        <button ref="closeBtn" class="sheet-close" type="button" data-cursor="hot" @click="close">
          <span class="sheet-close__x" aria-hidden="true"></span>
          <span>Close</span>
        </button>
      </header>

      <div class="index-sheet__body">
        <nav class="index-sheet__nav" aria-labelledby="index-sheet-title">
          <p class="kicker"><span class="kicker__n">Index</span> Four places</p>
          <h2 id="index-sheet-title" class="sr-only">Site index</h2>
          <ul>
            <li v-for="s in navSections" :key="s.id">
              <button type="button" class="index-sheet__item" data-cursor="hot" @click="goSection(s.id)">
                <span class="index-sheet__n">{{ s.n }}</span>
                <span class="index-sheet__label">{{ s.label }}</span>
                <span class="index-sheet__rule" aria-hidden="true"></span>
              </button>
            </li>
            <li>
              <button type="button" class="index-sheet__item" data-cursor="hot" @click="goInquiry">
                <span class="index-sheet__n">04</span>
                <span class="index-sheet__label">Commission inquiry</span>
                <span class="index-sheet__rule" aria-hidden="true"></span>
              </button>
            </li>
          </ul>
        </nav>

        <aside class="index-sheet__side">
          <div>
            <p class="index-sheet__cap">Films</p>
            <ul class="index-sheet__films">
              <li v-for="(f, i) in films" :key="f.id">
                <button type="button" data-cursor="hot" @click="goFilm(i)">
                  <span class="index-sheet__fn">{{ f.n }}</span>
                  <span class="index-sheet__ft">{{ f.title }}</span>
                  <em>{{ f.year }}</em>
                </button>
              </li>
            </ul>
          </div>
          <div class="index-sheet__contact">
            <p class="index-sheet__cap">Write</p>
            <a :href="`mailto:${studio.email}`" data-cursor="hot">{{ studio.email }}</a>
            <p>Kanazawa, Japan · JST (UTC+9)</p>
          </div>
        </aside>
      </div>

      <p class="index-sheet__script" aria-hidden="true">Quiet frames hold longer.</p>
    </div>
  </dialog>
</template>
