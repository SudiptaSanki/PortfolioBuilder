import { ref, onMounted, onUnmounted } from 'vue'

// Tracks prefers-reduced-motion: reduce reactively. Every motion-heavy part of
// the build (the carousel spring, plate entrance, hover flatten and the Three.js
// atmosphere loop) reads this ref and snaps instead of animating when true.
export function useReducedMotion() {
  const reduced = ref(false)
  let mql = null
  const apply = () => {
    reduced.value = !!(mql && mql.matches)
  }
  onMounted(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    apply()
    if (mql.addEventListener) mql.addEventListener('change', apply)
    else if (mql.addListener) mql.addListener(apply)
  })
  onUnmounted(() => {
    if (!mql) return
    if (mql.removeEventListener) mql.removeEventListener('change', apply)
    else if (mql.removeListener) mql.removeListener(apply)
  })
  return reduced
}
