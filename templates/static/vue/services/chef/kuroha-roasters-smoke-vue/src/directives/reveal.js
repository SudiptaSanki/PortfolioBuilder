// v-reveal directive: scroll-reveal on first intersection (transform + opacity only,
// so it never contributes to CLS). Skipped entirely under prefers-reduced-motion.
// Usage: v-reveal or v-reveal="90" (delay in ms) or v-reveal="{ delay: 90 }"
export const reveal = {
  mounted(el, binding) {
    if (typeof window === 'undefined') return
    const opts = typeof binding.value === 'number' ? { delay: binding.value } : binding.value || {}
    const delay = opts.delay ?? 0
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)
    el.classList.add('reveal')

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      el.classList.add('is-in')
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-in')
            io.disconnect()
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )
    io.observe(el)
    el.__revealIO = io
  },
  unmounted(el) {
    if (el.__revealIO) {
      el.__revealIO.disconnect()
      el.__revealIO = null
    }
  },
}
