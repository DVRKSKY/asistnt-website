<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { setLocale, type AppLocale } from '../i18n'
import SiteFooter from '../features/cta/SiteFooter.vue'
import Benefits from '../features/demo/Benefits.vue'
import ChatDemo from '../features/demo/ChatDemo.vue'
import Demohero from '../features/demo/Demohero.vue'
import HowItWorks from '../features/demo/HowItWorks.vue'
import '../features/demo/styles/index.scss'

const { t, locale } = useI18n()
const currentLocale = computed(() => locale.value as AppLocale)

const switchLocale = (next: AppLocale) => {
  if (next === currentLocale.value) return
  setLocale(next)
}
</script>

<template>
  <main class="demo-page">
    <div
      class="demo-page__locale"
      role="group"
      :aria-label="t('common.language')"
    >
      <button
        type="button"
        :class="{ 'is-active': currentLocale === 'es' }"
        :aria-pressed="currentLocale === 'es'"
        @click="switchLocale('es')"
      >
        {{ t('common.langEs') }}
      </button>
      <button
        type="button"
        :class="{ 'is-active': currentLocale === 'en' }"
        :aria-pressed="currentLocale === 'en'"
        @click="switchLocale('en')"
      >
        {{ t('common.langEn') }}
      </button>
    </div>

    <Demohero />
    <HowItWorks />
    <ChatDemo />
    <Benefits />
    <SiteFooter />
  </main>
</template>
