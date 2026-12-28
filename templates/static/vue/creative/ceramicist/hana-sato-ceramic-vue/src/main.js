import { createApp } from 'vue'
import App from './App.vue'
import './assets/fonts.css'
import './styles/base.css'
import './styles/header.css'
import './styles/hero.css'
import './styles/sections.css'
import './styles/dialogs.css'

// v-reveal — transform/opacity-only scroll entrance (Zero-CLS).
// Usage: v-reveal or v-reveal="120" (stagger delay in ms).
const reveal = {
  mounted(el, binding) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.setAttribute('data-reveal', '')
    if (typeof binding.value === 'number') el.style.setProperty('--rd', `${binding.value}ms`)
    if (reduced || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-in')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            el.classList.add('is-in')
            io.unobserve(el)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    )
    io.observe(el)
    el._revealIo = io
  },
  unmounted(el) {
    el._revealIo?.disconnect()
  },
}

// Zero-CLS boot: wait for the self-hosted WOFF2 faces (inline data URIs) to
// decode before the first mount so layout is measured once, with final metrics.
async function boot() {
  try {
    await Promise.all([
      document.fonts.load('400 16px Newsreader'),
      document.fonts.load('400 16px Switzer'),
      document.fonts.load('500 16px Switzer'),
      document.fonts.load('600 16px Switzer'),
    ])
    await document.fonts.ready
  } catch (_) {}
  createApp(App).directive('reveal', reveal).mount('#app')
}

boot()
