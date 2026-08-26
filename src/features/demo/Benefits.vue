<script setup lang="ts">
import { ArrowRight, Clock, ShieldCheck, Zap } from '@lucide/vue'
import gsap from 'gsap'
import { onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import alwaysOnImage from './assets/benefit-always-on.jpg'
import immediateImage from './assets/benefit-immediate.jpg'
import reliableImage from './assets/benefit-reliable.jpg'
import { WHATSAPP_URL } from '../../utils/whatsapp'

gsap.registerPlugin(ScrollTrigger)

const { t } = useI18n()

const items = [
  {
    number: '01',
    key: 'alwaysOn',
    icon: Clock,
    image: alwaysOnImage,
  },
  {
    number: '02',
    key: 'immediate',
    icon: Zap,
    image: immediateImage,
  },
  {
    number: '03',
    key: 'reliable',
    icon: ShieldCheck,
    image: reliableImage,
  },
] as const

onMounted(() => {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: '.benefits',
      start: 'top center',
      toggleActions: 'play none none reverse',
    },
  })

  timeline
    .from('.benefits__header', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
    })
    .from(
      '.benefit',
      {
        y: 60,
        opacity: 0,
        scale: 0.95,
        duration: 0.7,
        ease: 'power2.out',
        stagger: 0.15,
      },
      '-=0.3'
    )
    .from(
      '.benefits__cta',
      {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      },
      '-=0.2'
    )
})
</script>

<template>
  <section class="benefits">
    <div class="benefits__header">
      <span class="benefits__eyebrow">
        {{ t('demo.benefits.eyebrow') }}
      </span>

      <h2>
        {{ t('demo.benefits.title') }}
        <span>{{ t('demo.benefits.titleHighlight') }}</span>
      </h2>

      <p>
        {{ t('demo.benefits.lead') }}
      </p>
    </div>

    <div class="benefits__grid">
      <article
        v-for="item in items"
        :key="item.key"
        class="benefit"
      >
        <div class="benefit__media">
          <img
            :src="item.image"
            :alt="t(`demo.benefits.items.${item.key}.imageAlt`)"
            width="600"
            height="400"
            loading="lazy"
            decoding="async"
          />
          <span class="benefit__number">
            {{ item.number }}
          </span>
        </div>

        <div class="benefit__icon">
          <component
            :is="item.icon"
            :size="22"
            :stroke-width="1.75"
          />
        </div>

        <div class="benefit__body">
          <h3>
            {{ t(`demo.benefits.items.${item.key}.title`) }}
          </h3>

          <p>
            {{ t(`demo.benefits.items.${item.key}.body`) }}
          </p>
        </div>
      </article>
    </div>

    <div class="benefits__cta">
      <h3>
        {{ t('demo.benefits.ctaTitle') }}
      </h3>

      <p>
        {{ t('demo.benefits.ctaLead') }}
      </p>

      <a
        :href="WHATSAPP_URL"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ t('demo.benefits.ctaButton') }}
        <ArrowRight :size="18" :stroke-width="1.75" />
      </a>
    </div>
  </section>
</template>
