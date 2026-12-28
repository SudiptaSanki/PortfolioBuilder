import { createApp } from 'vue'
import App from './App.vue'
import './styles/fonts.css'
import './styles/main.css'
import { reveal } from './directives/reveal.js'
import { magnet } from './directives/magnet.js'

const app = createApp(App)
app.directive('reveal', reveal)
app.directive('magnet', magnet)
app.mount('#app')
