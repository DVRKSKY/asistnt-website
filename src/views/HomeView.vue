<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ScaleCtaSection from '../features/cta/ScaleCtaSection.vue'
import SiteFooter from '../features/cta/SiteFooter.vue'
import DocumentSection from '../features/document/DocumentSection.vue'
import {
  getHeroFocus,
  getLampFade,
} from '../features/document/lib/tourSteps'
import GuideSection from '../features/guide/GuideSection.vue'
import HeroBanner from '../features/hero/HeroBanner.vue'
import SiteNav from '../features/nav/SiteNav.vue'
import TestimonialsSection from '../features/testimonials/TestimonialsSection.vue'
import {
  readHomeScrollY,
  readLightOn,
  writeHomeScrollY,
  writeLightOn,
} from '../utils/sessionState'

const route = useRoute()
const isLightOn = ref(readLightOn())
const tourProgress = ref(0)
const restoredScroll = readHomeScrollY()

const lampOpacity = computed(() =>
  isLightOn.value ? getLampFade(tourProgress.value) : 1,
)

const heroFocus = computed(() =>
  isLightOn.value ? getHeroFocus(tourProgress.value) : 1,
)

const handleLightOn = () => {
  isLightOn.value = true
  writeLightOn(true)
}

const handleTourProgress = (value: number) => {
  tourProgress.value = value
}

const syncScrollLock = (locked: boolean) => {
  const root = document.documentElement
  if (locked) {
    root.classList.add('scroll-locked')
    root.scrollTop = 0
    window.scrollTo(0, 0)
  } else {
    root.classList.remove('scroll-locked')
  }
}

let scrollPersistRaf = 0

const persistScroll = () => {
  if (!isLightOn.value) return
  if (scrollPersistRaf) return
  scrollPersistRaf = requestAnimationFrame(() => {
    scrollPersistRaf = 0
    writeHomeScrollY(window.scrollY)
  })
}

const restoreScrollPosition = async () => {
  if (!isLightOn.value || restoredScroll <= 0 || route.hash) return
  await nextTick()
  await nextTick()
  requestAnimationFrame(() => {
    window.scrollTo({ top: restoredScroll, behavior: 'auto' })
    window.dispatchEvent(new Event('scroll'))
  })
}

watch(
  isLightOn,
  (on) => {
    syncScrollLock(!on)
    writeLightOn(on)
  },
  { immediate: true },
)

onMounted(() => {
  window.addEventListener('scroll', persistScroll, { passive: true })
  void restoreScrollPosition()
})

onBeforeUnmount(() => {
  if (scrollPersistRaf) cancelAnimationFrame(scrollPersistRaf)
  writeHomeScrollY(window.scrollY)
  syncScrollLock(false)
  window.removeEventListener('scroll', persistScroll)
})
</script>

<template>
  <main class="relative bg-[#050505]">
    <SiteNav :light-on="isLightOn" />

    <HeroBanner
      :is-light-on="isLightOn"
      :hero-focus="heroFocus"
      :lamp-opacity="lampOpacity"
      @light-on="handleLightOn"
    />

    <DocumentSection
      :enabled="isLightOn"
      @progress="handleTourProgress"
    />

    <GuideSection />
    <TestimonialsSection />
    <ScaleCtaSection />
    <SiteFooter />
  </main>
</template>
