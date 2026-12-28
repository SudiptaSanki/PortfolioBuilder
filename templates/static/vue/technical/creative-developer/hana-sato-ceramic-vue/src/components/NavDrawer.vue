<script setup>
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { NAV_LINKS, BRAND } from '../data/pieces.js'

const props = defineProps({ open: Boolean })
const emit = defineEmits(['update:open', 'commission'])

const root = ref(null)
let lastFocus = null

function focusables() {
  if (!root.value) return []
  return [...root.value.querySelectorAll('a[href], button:not([disabled])')].filter(
    (el) => el.offsetParent !== null
  )
}

function onKey(e) {
  if (e.key === 'Escape') {
    e.preventDefault()
    close()
    return
  }
  if (e.key === 'Tab') {
    const f = focusables()
    if (!f.length) return
    const first = f[0]
    const last = f[f.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

function close() {
  emit('update:open', false)
}

watch(
  () => props.open,
  async (v) => {
    if (v) {
      lastFocus = document.activeElement
      document.documentElement.classList.add('modal-open')
      document.addEventListener('keydown', onKey)
      await nextTick()
      root.value?.querySelector('.drawer__link')?.focus({ preventScroll: true })
    } else {
      document.removeEventListener('keydown', onKey)
      if (!document.querySelector('dialog[open]')) {
        document.documentElement.classList.remove('modal-open')
      }
      lastFocus?.focus?.({ preventScroll: true })
      lastFocus = null
    }
  }
)

function go(id) {
  const el = document.getElementById(id)
  close()
  if (el) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() => el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }))
  }
}

function commissionFromNav() {
  emit('update:open', false)
  emit('commission')
}

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('modal-open')
})
</script>

<template>
  <div
    v-if="open"
    id="works-drawer"
    ref="root"
    class="drawer is-open"
    role="dialog"
    aria-modal="true"
    aria-label="Works navigation"
  >
    <div class="drawer__top">
      <span class="wordmark" aria-hidden="true">Hana Sato</span>
      <button class="drawer__close" type="button" @click="close">Close</button>
    </div>

    <nav class="drawer__nav" aria-label="Sections">
      <a
        v-for="(l, i) in NAV_LINKS"
        :key="l.id"
        class="drawer__link"
        :href="`#${l.id}`"
        :data-nav="l.id"
        :style="{ '--i': i }"
        @click.prevent="go(l.id)"
      >
        <span class="drawer__num" aria-hidden="true">{{ l.index }}</span>{{ l.label }}
      </a>
      <button
        class="drawer__link drawer__link--commission"
        type="button"
        data-nav="commission"
        :style="{ '--i': NAV_LINKS.length }"
        @click="commissionFromNav"
      >
        <span class="drawer__num" aria-hidden="true">+</span>Commission a piece
      </button>
    </nav>

    <div class="drawer__foot">
      <span>{{ BRAND.place }}</span>
      <a :href="`mailto:${BRAND.email}`">{{ BRAND.email }}</a>
    </div>
  </div>
</template>
