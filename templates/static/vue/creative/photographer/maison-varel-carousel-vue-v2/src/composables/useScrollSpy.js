import { ref, onMounted, onUnmounted } from 'vue'

// Scroll-spy for the sticky header: reports which section currently sits under
// the header line. Reads DOM positions on rAF-throttled scroll/resize so the
// active link always matches what the visitor is actually looking at.
export function useScrollSpy(ids, { offset = () => 78 } = {}) {
  const active = ref(ids[0])
  let ticking = false
  let raf = 0
  let observer = null

  function measure() {
    ticking = false
    const doc = document.documentElement
    const max = doc.scrollHeight - window.innerHeight
    const y = window.scrollY || doc.scrollTop || 0
    if (max > 0 && y >= max - 2) {
      active.value = ids[ids.length - 1]
      return
    }
    const line = offset() + 8
    let cur = ids[0]
    for (const id of ids) {
      const el = document.getElementById(id)
      if (!el) continue
      const top = el.getBoundingClientRect().top
      if (top - line <= 0) cur = id
    }
    active.value = cur
  }

  function requestMeasure() {
    if (ticking) return
    ticking = true
    raf = requestAnimationFrame(measure)
  }

  onMounted(() => {
    window.addEventListener('scroll', requestMeasure, { passive: true })
    window.addEventListener('resize', requestMeasure)
    requestMeasure()
    // Re-measure once fonts and images settle.
    window.setTimeout(requestMeasure, 400)
    window.setTimeout(requestMeasure, 1200)
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      observer = new ResizeObserver(requestMeasure)
      observer.observe(document.body)
    }
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', requestMeasure)
    window.removeEventListener('resize', requestMeasure)
    cancelAnimationFrame(raf)
    if (observer) observer.disconnect()
  })

  return { active, requestMeasure }
}
