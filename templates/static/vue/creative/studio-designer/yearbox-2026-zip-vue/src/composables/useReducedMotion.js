import { ref, onMounted, onBeforeUnmount } from 'vue'

// Tracks the user's `prefers-reduced-motion` setting and keeps it in sync if
// they change it while the page is open. The ZipStage switches to a static
// "already unzipped" layout when this is true.
export function useReducedMotion() {
  const reduced = ref(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  let mq = null
  const update = () => {
    reduced.value = !!(mq && mq.matches)
  }
  onMounted(() => {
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
