import { createApp } from 'vue'
import App from './App.vue'
import './assets/fonts.css'
import './styles/base.css'
import './styles/header.css'
import './styles/hero.css'
import './styles/credentials.css'
import './styles/services.css'
import './styles/commissions.css'
import './styles/voice.css'
import './styles/closing.css'
import './styles/dialogs.css'

// Hold the app's first paint until the self-hosted WOFF2 faces are ready:
// the data-URI fonts decode asynchronously and swapping from the fallback face
// would shift hero text (layout shift). The blueprint preloader stays visible.
const root = document.documentElement
const markReady = () => root.classList.add('fonts-ready')
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(markReady).catch(markReady)
  window.setTimeout(markReady, 1400)
} else {
  markReady()
}

createApp(App).mount('#app')
