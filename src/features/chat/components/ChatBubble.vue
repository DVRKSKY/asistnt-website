<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ChatSide } from '../lib/chatMessages'

const props = defineProps<{
  side: ChatSide
  text: string
  visibility: number
}>()

const { t } = useI18n()

const bubbleStyle = computed(() => {
  const v = Math.min(1, Math.max(0, props.visibility))
  // Derecha: entra de derecha → izquierda. Izquierda: de izquierda → derecha.
  const fromX = props.side === 'right' ? 96 : -96
  return {
    opacity: v,
    transform: `translate3d(${(1 - v) * fromX}px, 0, 0)`,
  }
})
</script>

<template>
  <div
    class="flex w-full items-end gap-2 will-change-transform"
    :class="side === 'right' ? 'justify-end' : 'justify-start'"
    :style="bubbleStyle"
  >
    <div
      class="relative max-w-[85%] px-3.5 py-2.5 text-left text-[0.92rem] leading-snug sm:max-w-[78%] sm:text-[0.98rem]"
      :class="
        side === 'right'
          ? 'rounded-[18px] rounded-br-[5px] bg-[#005c4b] text-[#e9edef]'
          : 'rounded-[18px] rounded-bl-[5px] bg-[#202c33] text-[#e9edef]'
      "
    >
      <p class="whitespace-pre-wrap">{{ text }}</p>
      <span
        class="mt-1 block text-right text-[10px] tracking-wide"
        :class="side === 'right' ? 'text-white/45' : 'text-white/40'"
      >
        {{ t('chat.time') }}
      </span>
    </div>
  </div>
</template>
