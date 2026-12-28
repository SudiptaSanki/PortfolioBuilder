import { onMounted, onUnmounted, nextTick } from 'vue'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

// Keyboard focus trap for full-screen sheets (case study, About, Contact).
// • focuses the sheet root on mount (the root has tabindex="-1" and no ring)
// • keeps Tab / Shift+Tab inside the sheet
// • calls onEscape on Escape
// • restores focus to the element that opened the sheet on unmount
export function useFocusTrap(rootRef, { onEscape } = {}) {
  let previous = null

  function onKeydown(e) {
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      if (onEscape) onEscape()
      return
    }
    if (e.key !== 'Tab') return
    const root = rootRef.value
    if (!root) return
    const items = Array.from(root.querySelectorAll(FOCUSABLE)).filter((el) => {
      if (el.hasAttribute('disabled')) return false
      if (el.getAttribute('aria-hidden') === 'true') return false
      const rects = el.getClientRects()
      return rects.length > 0
    })
    if (!items.length) {
      e.preventDefault()
      root.focus({ preventScroll: true })
      return
    }
    const first = items[0]
    const last = items[items.length - 1]
    const active = document.activeElement
    if (e.shiftKey) {
      if (active === first || active === root || !root.contains(active)) {
        e.preventDefault()
        last.focus()
      }
    } else if (active === last) {
      e.preventDefault()
      first.focus()
    }
  }

  onMounted(() => {
    previous = document.activeElement
    document.addEventListener('keydown', onKeydown, true)
    nextTick(() => {
      const root = rootRef.value
      if (root) root.focus({ preventScroll: true })
    })
  })

  onUnmounted(() => {
    document.removeEventListener('keydown', onKeydown, true)
    if (previous && typeof previous.focus === 'function') {
      try {
        previous.focus({ preventScroll: true })
      } catch {
        /* element may be gone after navigation */
      }
    }
  })
}
