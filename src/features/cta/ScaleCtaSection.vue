<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import ctaDesktop from '../../assets/cta.webp'
import ctaMobile from '../../assets/cta-mobile.webp'
import { WHATSAPP_URL } from '../../utils/whatsapp'

const { t } = useI18n()
</script>

<template>
  <section
    id="asistnt-whatsapp"
    class="relative z-30 bg-[#050505]"
  >
    <div class="mx-auto flex max-w-5xl flex-col items-stretch px-5 pt-12 sm:items-center sm:px-8 sm:pt-16 lg:pt-20">
      <div class="relative z-10 w-full max-w-xl text-start sm:text-center">
        <h2 class="text-[2rem] leading-[1.1] font-semibold tracking-tight text-white sm:text-[2.5rem] lg:text-[2.85rem]">
          {{ t('scaleCta.title') }}
        </h2>
        <p class="mt-3 max-w-md text-[1rem] leading-relaxed text-white/60 sm:mx-auto sm:mt-4 sm:text-lg">
          {{ t('scaleCta.subtitle') }}
        </p>

        <div class="mt-7 flex justify-start sm:mt-8 sm:justify-center">
          <a
            :href="WHATSAPP_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3 text-[0.95rem] font-semibold tracking-wide text-[var(--accent-ink)] shadow-[0_12px_32px_rgba(201,162,39,0.35)] transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] sm:px-8 sm:py-3.5 sm:text-[1rem]"
          >
            {{ t('scaleCta.cta') }}
          </a>
        </div>
      </div>

      <div class="mt-8 flex w-full justify-center sm:mt-10 lg:mt-12">
        <picture>
          <source :srcset="ctaDesktop" media="(min-width: 768px)" type="image/webp" />
          <img
            :src="ctaMobile"
            :alt="t('scaleCta.imageAlt')"
            width="768"
            height="960"
            loading="lazy"
            decoding="async"
            class="h-auto w-full max-w-md object-contain object-bottom sm:max-w-2xl lg:max-w-3xl"
            draggable="false"
          />
        </picture>
      </div>
    </div>
  </section>
</template>
