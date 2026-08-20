<script setup lang="ts">
import {
  onBeforeUnmount,
  onMounted,
  ref,
  useTemplateRef,
  watch,
} from 'vue'
import { useI18n } from 'vue-i18n'
import { usePrefersReducedMotion } from '../../composables/useMotionPrefs'
import BenefitCard, { type BenefitCardModel } from './BenefitCard.vue'

const { t } = useI18n()
const prefersReducedMotion = usePrefersReducedMotion()

const cards: BenefitCardModel[] = [
  {
    id: 'speed',
    kind: 'metric',
    labelKey: 'trust.cards.speed.label',
    valueKey: 'trust.cards.speed.value',
    noteKey: 'trust.cards.speed.note',
  },
  {
    id: 'clarity',
    kind: 'story',
    titleKey: 'trust.cards.clarity.title',
    bodyKey: 'trust.cards.clarity.body',
    step: 1,
  },
  {
    id: 'whatsapp',
    kind: 'status',
    labelKey: 'trust.cards.whatsapp.label',
    valueKey: 'trust.cards.whatsapp.value',
    statusKey: 'trust.cards.whatsapp.status',
  },
  {
    id: 'ease',
    kind: 'story',
    titleKey: 'trust.cards.ease.title',
    bodyKey: 'trust.cards.ease.body',
    step: 2,
  },
  {
    id: 'privacy',
    kind: 'status',
    labelKey: 'trust.cards.privacy.label',
    valueKey: 'trust.cards.privacy.value',
    statusKey: 'trust.cards.privacy.status',
  },
  {
    id: 'noPortal',
    kind: 'story',
    titleKey: 'trust.cards.noPortal.title',
    bodyKey: 'trust.cards.noPortal.body',
    step: 3,
  },
]

const railRef = useTemplateRef<HTMLElement>('railRef')
const loopRef = useTemplateRef<HTMLElement>('loopRef')
const isDesktop = ref(false)

let rafId = 0
let offset = 0
let loopWidth = 0
const SPEED = 0.55

const syncDesktop = () => {
  isDesktop.value = window.matchMedia('(min-width: 640px)').matches
}

const measureLoop = () => {
  loopWidth = loopRef.value?.offsetWidth ?? 0
}

const stopTicker = () => {
  cancelAnimationFrame(rafId)
  rafId = 0
}

const tick = () => {
  const rail = railRef.value
  if (rail && isDesktop.value && !prefersReducedMotion.value) {
    offset += SPEED
    if (loopWidth > 0 && offset >= loopWidth) {
      offset -= loopWidth
    }
    rail.style.transform = `translate3d(${-offset}px, 0, 0)`
  }
  rafId = requestAnimationFrame(tick)
}

const syncTicker = () => {
  stopTicker()
  measureLoop()
  if (isDesktop.value && !prefersReducedMotion.value) {
    rafId = requestAnimationFrame(tick)
  } else if (railRef.value) {
    railRef.value.style.transform = 'translate3d(0, 0, 0)'
    offset = 0
  }
}

const onResize = () => {
  syncDesktop()
  measureLoop()
}

watch([isDesktop, prefersReducedMotion], syncTicker)

onMounted(() => {
  syncDesktop()
  window.addEventListener('resize', onResize, { passive: true })
  syncTicker()
})

onBeforeUnmount(() => {
  stopTicker()
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <section
    id="confianza"
    class="benefits relative z-30 overflow-hidden bg-[#050505] py-16 sm:py-20 lg:py-24"
  >
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        class="absolute top-[-10%] left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.28)_0%,transparent_68%)] blur-2xl"
      />
      <div
        class="absolute right-[-12%] bottom-[8%] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(120,70,40,0.22)_0%,transparent_70%)] blur-3xl"
      />
      <div
        class="absolute bottom-[20%] left-[-10%] h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle,rgba(80,50,30,0.3)_0%,transparent_70%)] blur-3xl"
      />
    </div>

    <div class="relative mx-auto max-w-6xl px-5 sm:px-8">
      <div class="max-w-xl text-start sm:mx-auto sm:text-center">
        <p class="text-[11px] font-medium tracking-[0.22em] text-[var(--accent)] uppercase">
          {{ t('trust.eyebrow') }}
        </p>
        <h2 class="mt-3 text-[2rem] leading-[1.12] font-semibold tracking-tight text-white sm:text-[2.55rem]">
          {{ t('trust.title') }}
        </h2>
        <p class="mt-3 text-[0.98rem] leading-relaxed text-white/55 sm:text-base">
          {{ t('trust.lead') }}
        </p>
      </div>

      <div class="mt-10 grid grid-cols-2 gap-2.5 sm:hidden">
        <BenefitCard
          v-for="card in cards"
          :key="card.id"
          :card="card"
          density="compact"
        />
      </div>
    </div>

    <div class="benefits-track mt-12 hidden sm:block" aria-hidden="true">
      <div ref="railRef" class="flex w-max px-8 will-change-transform">
        <div ref="loopRef" class="flex gap-4 pr-4">
          <BenefitCard
            v-for="card in cards"
            :key="`a-${card.id}`"
            :card="card"
          />
        </div>
        <div class="flex gap-4 pr-4">
          <BenefitCard
            v-for="card in cards"
            :key="`b-${card.id}`"
            :card="card"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.benefits-track {
  overflow: hidden;
  pointer-events: none;
}
</style>
