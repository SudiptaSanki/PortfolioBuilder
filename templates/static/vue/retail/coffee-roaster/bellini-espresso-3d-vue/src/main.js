import { createApp } from 'vue'
import './assets/fonts.css'
import './styles/base.css'
import './styles/showroom.css'
import './styles/sections.css'
import './styles/drawer.css'
import App from './App.vue'

// Wait (briefly) for the self-hosted data-URI fonts before mounting so the first
// layout is final and CLS stays at 0.
const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()
Promise.race([ready, new Promise((r) => setTimeout(r, 1400))]).then(() => {
  createApp(App).mount('#app')
})
