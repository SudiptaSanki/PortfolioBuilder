import { createApp } from 'vue'
import App from './App.vue'

import './assets/fonts.css'
import './styles/base.css'
import './styles/stage.css'
import './styles/sections.css'
import './styles/dialog.css'

const app = createApp(App)

// v-reveal — light editorial entrance for the sections below the stage.
// Pure opacity + translateY (no layout change → zero CLS), skipped entirely for
// prefers-reduced-motion visitors. Optional value = stagger delay in ms.
const reduceNow = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
let observer = null
function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          observer.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
  )
  return observer
}

app.directive('reveal', {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    if (reduceNow() || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-in')
      return
    }
    getObserver().observe(el)
  },
  unmounted(el) {
    if (observer) observer.unobserve(el)
  },
})

app.mount('#app')
