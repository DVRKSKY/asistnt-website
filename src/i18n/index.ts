import { createI18n } from 'vue-i18n'
import en from './locales/en'
import es from './locales/es'
import { applyPageMeta } from '../composables/usePageMeta'
import { OG_IMAGE_URL } from '../utils/site'

export const SUPPORTED_LOCALES = ['es', 'en'] as const
export type AppLocale = (typeof SUPPORTED_LOCALES)[number]

const STORAGE_KEY = 'asistnt-locale'

function resolveInitialLocale(): AppLocale {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'es' || saved === 'en') return saved

  const browser = navigator.language.toLowerCase()
  return browser.startsWith('en') ? 'en' : 'es'
}

export const i18n = createI18n({
  legacy: false,
  locale: resolveInitialLocale(),
  fallbackLocale: 'es',
  messages: {
    es,
    en,
  },
})

export function setLocale(locale: AppLocale) {
  i18n.global.locale.value = locale
  localStorage.setItem(STORAGE_KEY, locale)
  document.documentElement.lang = locale
  syncDocumentLocale()
}

export function syncDocumentLocale() {
  const locale = i18n.global.locale.value as AppLocale
  document.documentElement.lang = locale

  const path = window.location.pathname
  if (path.startsWith('/terminos')) {
    applyPageMeta({
      title: String(i18n.global.t('terms.metaTitle')),
      description: String(i18n.global.t('terms.metaDescription')),
      path: '/terminos',
      image: OG_IMAGE_URL,
    })
    return
  }

  if (path.startsWith('/demo')) {
    applyPageMeta({
      title: String(i18n.global.t('demo.meta.title')),
      description: String(i18n.global.t('demo.meta.description')),
      path: '/demo',
      image: OG_IMAGE_URL,
    })
    return
  }

  applyPageMeta({
    title: String(i18n.global.t('meta.title')),
    description: String(i18n.global.t('meta.description')),
    path: '/',
    image: OG_IMAGE_URL,
  })
}
