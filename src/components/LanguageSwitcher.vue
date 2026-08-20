<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { setLocale, type AppLocale } from '../i18n'

const { t, locale } = useI18n()

const currentLocale = computed(() => locale.value as AppLocale)

const switchLocale = (next: AppLocale) => {
  if (next === currentLocale.value) return
  setLocale(next)
}
</script>

<template>
  <div
    class="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/30 px-1.5 py-1 backdrop-blur-sm"
    role="group"
    :aria-label="t('common.language')"
  >
    <button
      type="button"
      class="rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] transition-colors"
      :class="
        currentLocale === 'es'
          ? 'bg-white text-black'
          : 'text-white/65 hover:text-white'
      "
      :aria-pressed="currentLocale === 'es'"
      @click="switchLocale('es')"
    >
      {{ t('common.langEs') }}
    </button>
    <button
      type="button"
      class="rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] transition-colors"
      :class="
        currentLocale === 'en'
          ? 'bg-white text-black'
          : 'text-white/65 hover:text-white'
      "
      :aria-pressed="currentLocale === 'en'"
      @click="switchLocale('en')"
    >
      {{ t('common.langEn') }}
    </button>
  </div>
</template>
