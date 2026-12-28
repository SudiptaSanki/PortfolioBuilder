import { onMounted, onUnmounted } from 'vue'

// Quiet entrance reveal for section heads and editorial blocks.
// Mechanics borrowed from component-packs/2026-12-07-editorial-webgl-and-layout-pack
// (`split-line-clip-reveal`: clip-path + rise, staggered), restyled to plaster
// and reduced to a single 20px lift so it never competes with the plates.
export function useReveal(rootRef) {
  let io = null

  onMounted(() => {
    const root = rootRef.value
    if (!root) return
    const els = Array.from(root.querySelectorAll('[data-reveal]'))
    if (!els.length) return
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    )
    els.forEach((el) => io.observe(el))
  })

  onUnmounted(() => {
    if (io) io.disconnect()
  })
}
