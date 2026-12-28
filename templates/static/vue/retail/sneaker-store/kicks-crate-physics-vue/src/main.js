import { createApp } from 'vue'
import App from './App.vue'
import './assets/fonts.css'
import './styles/base.css'
import './styles/header.css'
import './styles/preloader.css'
import './styles/shutter.css'
import './styles/floor.css'
import './styles/sections.css'
import './styles/overlays.css'

// v-reveal — transform/opacity-only scroll entrance (Zero-CLS).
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
      { threshold: 0.06, rootMargin: '0px 0px -5% 0px' }
    )
    io.observe(el)
    el._revealIo = io
  },
  unmounted(el) {
    el._revealIo?.disconnect()
  },
}

// Zero-CLS boot: decode the self-hosted WOFF2 faces (inline data URIs) before
// first mount so layout is measured once, with final metrics.
async function boot() {
  try {
    await Promise.all([
      document.fonts.load('400 16px Anton'),
      document.fonts.load('400 16px "Space Grotesk"'),
      document.fonts.load('500 16px "Space Grotesk"'),
      document.fonts.load('600 16px "Space Grotesk"'),
      document.fonts.load('700 16px "Space Grotesk"'),
      document.fonts.load('400 12px "JetBrains Mono"'),
      document.fonts.load('700 12px "JetBrains Mono"'),
      document.fonts.load('800 12px "JetBrains Mono"'),
    ])
    await document.fonts.ready
  } catch (_) {}
  createApp(App).directive('reveal', reveal).mount('#app')
}

boot()
