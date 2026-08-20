import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { i18n, syncDocumentLocale } from './i18n'
import { router } from './router'

const app = createApp(App)
app.use(i18n)
app.use(router)
syncDocumentLocale()
app.mount('#app')

const loadAnalytics = () => {
  void import('./lib/firebase').then(({ initAnalytics }) => {
    void initAnalytics()
  })
}

if (typeof window.requestIdleCallback === 'function') {
  window.requestIdleCallback(loadAnalytics, { timeout: 3500 })
} else {
  window.setTimeout(loadAnalytics, 1)
}
