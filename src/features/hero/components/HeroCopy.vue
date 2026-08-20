<script setup lang="ts">
import { useI18n } from 'vue-i18n'

defineProps<{
  visible: boolean
}>()

const { t } = useI18n()
</script>

<template>
  <div
    class="mx-auto flex w-full max-w-[20rem] flex-col items-center px-5 text-center transition-all duration-700 ease-out sm:max-w-[28rem] md:max-w-[34rem]"
    :class="
      visible
        ? 'translate-y-0 opacity-100'
        : 'pointer-events-none translate-y-3 opacity-0'
    "
  >
    <p
      class="mb-4 w-full text-center text-[11px] font-medium tracking-[0.22em] text-[var(--accent)] uppercase"
    >
      {{ t('hero.tagline') }}
    </p>

    <h1
      class="w-full text-center text-[1.85rem] leading-[1.15] font-semibold tracking-tight text-balance text-white sm:text-[2.35rem] sm:leading-[1.12]"
    >
      {{ t('hero.titleBefore') }}
      <span class="text-[var(--accent)]">{{ t('hero.titleHighlight') }}</span>{{ t('hero.titleAfter') }}
    </h1>
    <p class="mt-4 max-w-md text-center text-[0.92rem] leading-relaxed text-white/60 sm:text-[1rem]">
      {{ t('hero.lead') }}
    </p>
  </div>
</template>
