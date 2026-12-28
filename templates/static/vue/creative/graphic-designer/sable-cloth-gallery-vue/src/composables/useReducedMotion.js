import { ref, onMounted, onUnmounted } from 'vue'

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
  onUnmounted(() => {
    if (!mq) return
    if (mq.removeEventListener) mq.removeEventListener('change', update)
    else if (mq.removeListener) mq.removeListener(update)
  })
  return { reduced }
}
