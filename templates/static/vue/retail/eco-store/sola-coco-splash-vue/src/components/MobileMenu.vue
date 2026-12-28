<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'
import { X } from 'lucide-vue-next'
import { NAV_LINKS, CONTACT_EMAIL } from '../data/catalog.js'

const props = defineProps({
  open: { type: Boolean, default: false },
})
const emit = defineEmits(['close'])

const dialogEl = ref(null)

watch(
  () => props.open,
  (isOpen) => {
    const d = dialogEl.value
    if (!d) return
    if (isOpen) {
      if (!d.open) d.showModal()
    } else if (d.open) {
      d.close()
    }
  }
)

let pendingHref = null

function onBackdrop(e) {
  if (e.target === dialogEl.value) emit('close')
}

function onClose() {
  emit('close')
  const href = pendingHref
  pendingHref = null
  if (!href) return
  window.requestAnimationFrame(() => {
    const el = document.getElementById(href.slice(1))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    if (window.history && window.history.replaceState) window.history.replaceState(null, '', href)
  })
}

function go(e, href) {
  e.preventDefault()
  pendingHref = href
  emit('close')
}

onBeforeUnmount(() => {
  if (dialogEl.value && dialogEl.value.open) dialogEl.value.close()
})
</script>

<template>
  <dialog ref="dialogEl" class="menu-sheet" aria-label="Site menu" @close="onClose" @click="onBackdrop">
    <div class="menu-sheet__inner">
      <div class="menu-sheet__top">
        <span class="menu-sheet__brand">Sola Coco</span>
        <button type="button" class="icon-btn" aria-label="Close menu" @click="emit('close')">
          <X :size="22" :stroke-width="1.9" aria-hidden="true" />
        </button>
      </div>

      <nav class="menu-sheet__nav" aria-label="Sections">
        <a
          v-for="link in NAV_LINKS"
          :key="link.href"
          :href="link.href"
          class="menu-sheet__link"
          @click="go($event, link.href)"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="menu-sheet__foot">
        <p>Cold-pressed green coconut water, canned the morning it’s picked.</p>
        <a :href="`mailto:${CONTACT_EMAIL}`" class="menu-sheet__mail">{{ CONTACT_EMAIL }}</a>
      </div>
    </div>
  </dialog>
</template>
