<script setup lang="ts">
import gsap from 'gsap'
import { onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const { t } = useI18n()

const steps = [
  { number: '01', key: 'locate' },
  { number: '02', key: 'parties' },
  { number: '03', key: 'access' },
  { number: '04', key: 'choose' },
] as const

onMounted(() => {
  gsap.from('.how-it-works__header', {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.how-it-works__header',
      start: 'top center',
    },
  })

  gsap.to('.steps__progress', {
    height: '100%',
    ease: 'none',
    scrollTrigger: {
      trigger: '.steps',
      start: 'top center',
      end: 'bottom center',
      scrub: true,
    },
  })

  gsap.utils.toArray<HTMLElement>('.step').forEach((step) => {
    gsap.fromTo(
      step,
      {
        x: 80,
        opacity: 0.25,
        scale: 0.95,
      },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: step,
          start: 'top center',
          end: 'center center',
          scrub: true,
        },
      }
    )
  })
})
</script>

<template>
  <section class="how-it-works">
    <div class="how-it-works__header">
      <span class="how-it-works__eyebrow">
        {{ t('demo.howItWorks.eyebrow') }}
      </span>

      <h2>
        {{ t('demo.howItWorks.title') }}
        <span>{{ t('demo.howItWorks.titleHighlight') }}</span>
      </h2>

      <p>
        {{ t('demo.howItWorks.lead') }}
      </p>
    </div>

    <div class="steps">
      <div class="steps__line">
        <div class="steps__progress"></div>
      </div>

      <article
        v-for="step in steps"
        :key="step.key"
        class="step"
      >
        <span class="step__number">{{ step.number }}</span>

        <div class="step__content">
          <h3>{{ t(`demo.howItWorks.steps.${step.key}.title`) }}</h3>
          <p>{{ t(`demo.howItWorks.steps.${step.key}.body`) }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
