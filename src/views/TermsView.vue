<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import SiteNav from '../features/nav/SiteNav.vue'
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '../utils/whatsapp'

const { t } = useI18n()

const sections = [
  { id: 'servicio', titleKey: 'terms.serviceTitle', bodyKey: 'terms.serviceBody' },
  { id: 'cuidado', titleKey: 'terms.careTitle', bodyKey: 'terms.careBody' },
  { id: 'privacidad', titleKey: 'terms.privacyTitle', bodyKey: 'terms.privacyBody' },
  { id: 'costos', titleKey: 'terms.costsTitle', bodyKey: 'terms.costsBody' },
] as const
</script>

<template>
  <main class="min-h-dvh bg-[#050505] px-5 pt-28 pb-16 text-white sm:px-8 sm:pt-32">
    <SiteNav />

    <div class="mx-auto max-w-2xl">
      <RouterLink
        to="/"
        class="text-sm text-white/50 transition-colors hover:text-white"
      >
        ← {{ t('terms.back') }}
      </RouterLink>

      <p class="mt-10 text-[11px] font-medium tracking-[0.22em] text-[var(--accent)] uppercase">
        {{ t('common.brand') }}
      </p>
      <h1 class="mt-3 text-[2rem] font-semibold tracking-tight sm:text-[2.4rem]">
        {{ t('terms.title') }}
      </h1>
      <p class="mt-2 text-[0.82rem] text-white/40">
        {{ t('terms.updated') }}
      </p>
      <p class="mt-6 text-[0.98rem] leading-relaxed text-white/65">
        {{ t('terms.intro') }}
      </p>

      <div class="mt-10 space-y-8">
        <section
          v-for="section in sections"
          :id="section.id"
          :key="section.titleKey"
        >
          <h2 class="text-[1.15rem] font-semibold tracking-tight text-white">
            {{ t(section.titleKey) }}
          </h2>
          <p class="mt-2.5 text-[0.95rem] leading-relaxed text-white/60">
            {{ t(section.bodyKey) }}
          </p>
        </section>

        <section id="contacto">
          <h2 class="text-[1.15rem] font-semibold tracking-tight text-white">
            {{ t('terms.contactTitle') }}
          </h2>
          <p class="mt-2.5 text-[0.95rem] leading-relaxed text-white/60">
            {{ t('terms.contactBody', { phone: WHATSAPP_DISPLAY }) }}
          </p>
          <a
            :href="WHATSAPP_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-5 inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2.5 text-[0.9rem] font-semibold tracking-wide text-[#1a1408] shadow-[0_10px_28px_rgba(201,162,39,0.3)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            {{ t('terms.contactCta') }}
          </a>
        </section>
      </div>
    </div>
  </main>
</template>
