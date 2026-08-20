<script setup lang="ts">
import { useI18n } from 'vue-i18n'

defineProps<{
  visible: boolean
}>()

const { t } = useI18n()
</script>

<template>
  <div
    class="pointer-events-none absolute inset-x-0 bottom-[42%] z-30 flex flex-col items-center gap-1 transition-opacity duration-700 md:bottom-[36%] lg:bottom-[34%]"
    :class="visible ? 'opacity-90 delay-300' : 'opacity-0'"
  >
    <svg
      class="size-4 animate-bounce text-white/80 motion-reduce:animate-none"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <p class="text-[9px] tracking-[0.22em] text-white/75 uppercase">
      {{ t('hero.scrollHint') }}
    </p>
  </div>
</template>
