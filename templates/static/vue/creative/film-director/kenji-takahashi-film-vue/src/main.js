import { createApp } from 'vue'
import App from './App.vue'
import reveal from './directives/reveal.js'
import './assets/fonts.css'
import './styles/base.css'
import './styles/hero.css'
import './styles/header.css'
import './styles/films.css'
import './styles/festivals.css'
import './styles/kit.css'
import './styles/footer.css'
import './styles/dialogs.css'
import './styles/cursor.css'

// The production build emits its CSS as a <link> appended after the module
// script tag. Wait for every stylesheet to load, then for the inlined variable
// fonts to decode, before mounting, so the first painted frame already uses
// Big Shoulders / Pinyon / Instrument metrics. No fallback swap, no layout shift.
function whenStylesReady() {
  const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
  if (!links.length) return Promise.resolve()
  return Promise.all(
    links.map((link) => {
      if (link.sheet) return Promise.resolve()
      return new Promise((resolve) => {
        link.addEventListener('load', resolve, { once: true })
        link.addEventListener('error', resolve, { once: true })
      })
    })
  )
}

const faces = [
  '800 96px "Big Shoulders Display"',
  '400 64px "Pinyon Script"',
  'italic 400 28px "Instrument Serif"',
  '400 16px "Instrument Serif"',
  '400 16px "Instrument Sans"',
  '700 16px "Instrument Sans"',
  'italic 400 16px "Instrument Sans"',
  '500 10px "JetBrains Mono"',
]

function boot() {
  const app = createApp(App)
  app.directive('reveal', reveal)
  app.mount('#app')
}

if (typeof document !== 'undefined' && document.fonts && document.fonts.load) {
  const ready = whenStylesReady().then(() => {
    const loads = faces.map((f) => document.fonts.load(f).catch(() => null))
    return Promise.all(loads).then(() => document.fonts.ready)
  })
  Promise.race([ready, new Promise((resolve) => setTimeout(resolve, 2400))]).then(boot, boot)
} else {
  whenStylesReady().then(boot, boot)
}
