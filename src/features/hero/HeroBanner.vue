<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import HeroCopy from './components/HeroCopy.vue'
import PullCordCanvas from './components/PullCordCanvas.vue'
import ScrollHint from './components/ScrollHint.vue'

const props = defineProps<{
  isLightOn: boolean
  /** 1 = sharp & visible, 0 = blurred away */
  heroFocus?: number
  lampOpacity?: number
}>()

const emit = defineEmits<{
  lightOn: []
}>()

const { t } = useI18n()

const focus = computed(() => props.heroFocus ?? 1)
const lampOpacity = computed(() => props.lampOpacity ?? 1)

const lampLayerStyle = computed(() => ({
  opacity: lampOpacity.value,
  filter: `blur(${(1 - lampOpacity.value) * 6}px)`,
  transition: 'opacity 80ms linear, filter 80ms linear',
}))

const copyLayerStyle = computed(() => ({
  opacity: focus.value,
  filter: `blur(${(1 - focus.value) * 10}px)`,
  transform: `scale(${0.985 + focus.value * 0.015})`,
  transition: 'opacity 80ms linear, filter 80ms linear, transform 80ms linear',
}))

const handleLightOn = () => {
  emit('lightOn')
}
</script>

<template>
  <section
    id="inicio"
    class="relative z-10 min-h-dvh w-full overflow-hidden bg-[#050505] text-white select-none"
  >
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_42%_38%_at_50%_8%,rgba(255,255,255,0.1),transparent_70%)]"
      :style="lampLayerStyle"
      aria-hidden="true"
    />

    <div
      class="pointer-events-none relative z-[25] flex min-h-dvh flex-col items-center justify-center pt-24 pb-[46%] md:pt-16 md:pb-[32%] lg:pt-12 lg:pb-[28%]"
      :style="copyLayerStyle"
    >
      <div class="flex w-full flex-col items-center md:translate-y-16 lg:translate-y-20">
        <HeroCopy :visible="isLightOn" />

        <p
          class="mt-10 w-full text-center text-[10px] tracking-[0.28em] text-white/70 uppercase transition-opacity duration-500"
          :class="isLightOn ? 'opacity-0' : 'opacity-100'"
        >
          {{ t('hero.pullHint') }}
        </p>
      </div>
    </div>

    <ScrollHint :visible="isLightOn && focus > 0.55" />

    <PullCordCanvas
      class="z-30"
      :class="lampOpacity < 0.05 ? 'pointer-events-none' : ''"
      :style="lampLayerStyle"
      :initial-lit="isLightOn"
      @light-on="handleLightOn"
    />
  </section>
</template>
