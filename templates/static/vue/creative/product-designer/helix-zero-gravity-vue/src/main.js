import { createApp } from 'vue'
import './assets/fonts.css'
import './styles/base.css'
import './styles/sections.css'
import './styles/dialog.css'
import App from './App.vue'

// The three families are inlined in fonts.css as data URIs. Waiting for them
// before the first mount means the hero is painted once, with final metrics,
// so the display headline never re-wraps after paint (zero font-swap CLS).
function boot() {
  const fonts = document.fonts
  const ready = fonts
    ? Promise.allSettled([
        fonts.load('800 24px Syne'),
        fonts.load('400 16px "Hanken Grotesk"'),
        fonts.load('500 14px "DM Mono"'),
      ])
    : Promise.resolve()
  const timer = new Promise((resolve) => setTimeout(resolve, 900))
  Promise.race([ready, timer]).finally(() => {
    createApp(App).mount('#app')
  })
}
boot()
