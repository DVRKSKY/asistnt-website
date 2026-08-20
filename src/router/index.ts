import { createRouter, createWebHistory } from 'vue-router'
import { syncDocumentLocale } from '../i18n'
import { readHomeScrollY, readLightOn } from '../utils/sessionState'
import HomeView from '../views/HomeView.vue'
import TermsView from '../views/TermsView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { page: 'home' },
    },
    {
      path: '/terminos',
      name: 'terms',
      component: TermsView,
      meta: { page: 'terms' },
    },
  ],
  scrollBehavior(to, from) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 88,
      }
    }

    if (to.name === 'home' && from.name === 'terms' && readLightOn()) {
      const y = readHomeScrollY()
      if (y > 0) return false
    }

    return { top: 0 }
  },
})

router.afterEach(() => {
  syncDocumentLocale()
})
