import { ref, onMounted, onBeforeUnmount } from 'vue'

export function useReducedMotion() {
  const mq =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null
  const reduced = ref(!!(mq && mq.matches))
  let listener = null
  onMounted(() => {
    if (!mq) return
    listener = () => {
      reduced.value = mq.matches
    }
    mq.addEventListener('change', listener)
  })
  onBeforeUnmount(() => {
    if (mq && listener) mq.removeEventListener('change', listener)
  })
  return reduced
}
