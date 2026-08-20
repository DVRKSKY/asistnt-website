<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { NotePlacement } from '../lib/tourSteps'

defineProps<{
  visible: boolean
  noteKey: string
  placement?: NotePlacement
}>()

const { t } = useI18n()
</script>

<template>
  <p
    class="handwriting-note pointer-events-none absolute z-20 max-w-[10rem] text-[1.2rem] leading-tight text-[var(--accent-soft)] transition-all duration-500 sm:max-w-[12rem] sm:text-[1.4rem]"
    :class="[
      placement === 'topRight' && 'top-[11%] right-[6%] rotate-[3deg]',
      placement === 'midRight' && 'top-[36%] right-[6%] rotate-[2deg]',
      placement === 'bottomBlank' && 'bottom-[14%] left-[10%] rotate-[2deg]',
      visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95',
    ]"
  >
    {{ t(noteKey) }}
  </p>
</template>

<style scoped>
.handwriting-note {
  font-family: 'Caveat', cursive;
  transform-origin: center;
}
</style>
