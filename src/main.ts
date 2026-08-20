import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { i18n, syncDocumentLocale } from './i18n'
import { initAnalytics } from './lib/firebase'
import { router } from './router'

const app = createApp(App)
app.use(i18n)
app.use(router)
syncDocumentLocale()
app.mount('#app')

void initAnalytics()
