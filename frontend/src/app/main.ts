import { createApp } from 'vue'
import App from './App.vue'
import { pinia } from './plugins/pinia'
import { setupPrimeVue } from './plugins/primevue'
import { router } from '../router'

import 'primeicons/primeicons.css'
import '../styles/global.css'

const app = createApp(App)

app.use(pinia)
app.use(router)
setupPrimeVue(app)

app.mount('#app')
