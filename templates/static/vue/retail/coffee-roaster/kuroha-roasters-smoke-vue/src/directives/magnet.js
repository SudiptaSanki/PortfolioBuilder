// v-magnet directive: a restrained magnetic pull for primary buttons and nav links.
// Re-implemented from the pointer-spring idea in component-packs/2026-12-05-portfolio-motion-effects
// (effect 08, follow-text). The pack itself was read only and left untouched; this is a tiny
// directive with no per-letter DOM and no ribbon.
// Only runs on fine, hover-capable pointers and never under prefers-reduced-motion.
// Usage: v-magnet or v-magnet="[0.22, 6]" or v-magnet="{ strength: 0.22, maxPull: 6 }"
export const magnet = {
  mounted(el, binding) {
    if (typeof window === 'undefined') return
    let strength = 0.18
    let maxPull = 5
    if (Array.isArray(binding.value)) {
      strength = binding.value[0] ?? strength
      maxPull = binding.value[1] ?? maxPull
    } else if (binding.value && typeof binding.value === 'object') {
      strength = binding.value.strength ?? strength
      maxPull = binding.value.maxPull ?? maxPull
    }
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduced.matches) return

    let rect = null
    const enter = () => {
      rect = el.getBoundingClientRect()
    }
    const move = (ev) => {
      if (!rect) rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = Math.max(-maxPull, Math.min(maxPull, (ev.clientX - cx) * strength))
      const dy = Math.max(-maxPull, Math.min(maxPull, (ev.clientY - cy) * strength))
      el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`
    }
    const leave = () => {
      rect = null
      el.style.transform = ''
    }
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('blur', leave)
    el.__magnetCleanup = () => {
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      el.removeEventListener('blur', leave)
      el.style.transform = ''
    }
  },
  unmounted(el) {
    if (el.__magnetCleanup) {
      el.__magnetCleanup()
      el.__magnetCleanup = null
    }
  },
}
