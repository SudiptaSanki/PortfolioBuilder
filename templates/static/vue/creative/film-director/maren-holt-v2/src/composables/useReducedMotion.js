import { ref, onMounted, onBeforeUnmount } from 'vue'

// Tracks prefers-reduced-motion: reduce and keeps the ref live when the user
// flips the OS setting while the page is open.
export function useReducedMotion() {
  const reduced = ref(false)
  let mq = null
  const update = () => {
    reduced.value = mq ? mq.matches : false
  }
  onMounted(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    update()
    if (mq.addEventListener) mq.addEventListener('change', update)
    else if (mq.addListener) mq.addListener(update)
  })
  onBeforeUnmount(() => {
    if (!mq) return
    if (mq.removeEventListener) mq.removeEventListener('change', update)
    else if (mq.removeListener) mq.removeListener(update)
  })
  return reduced
}
