<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import { WHATSAPP_URL } from '../../utils/whatsapp'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative z-30 border-t border-white/10 bg-[#050505] px-5 pt-10 pb-8 sm:px-8 sm:pt-12">
    <div class="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-12">
      <div>
        <p class="text-xl font-semibold tracking-tight text-white">
          {{ t('footer.brand') }}
        </p>
        <p class="mt-2 max-w-xs text-sm leading-relaxed text-white/50">
          {{ t('footer.tagline') }}
        </p>
      </div>

      <div>
        <p class="text-[11px] font-semibold tracking-[0.16em] text-white/40 uppercase">
          {{ t('footer.product') }}
        </p>
        <ul class="mt-4 space-y-2.5 text-sm text-white/70">
          <li>
            <a
              :href="WHATSAPP_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="transition-colors hover:text-white"
            >
              {{ t('footer.productWhatsapp') }}
            </a>
          </li>
          <li>
            <a href="#confianza" class="transition-colors hover:text-white">
              {{ t('footer.productHow') }}
            </a>
          </li>
        </ul>
      </div>

      <div>
        <p class="text-[11px] font-semibold tracking-[0.16em] text-white/40 uppercase">
          {{ t('footer.legal') }}
        </p>
        <ul class="mt-4 space-y-2.5 text-sm text-white/70">
          <li>
            <RouterLink
              to="/terminos#privacidad"
              class="transition-colors hover:text-white"
            >
              {{ t('footer.privacy') }}
            </RouterLink>
          </li>
          <li>
            <RouterLink to="/terminos" class="transition-colors hover:text-white">
              {{ t('footer.terms') }}
            </RouterLink>
          </li>
          <li>
            <a
              :href="WHATSAPP_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="transition-colors hover:text-white"
            >
              {{ t('footer.contact') }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="mx-auto mt-8 flex max-w-6xl flex-col gap-2 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
      <p class="text-xs text-white/35">
        © {{ year }} {{ t('footer.brand') }}. {{ t('footer.rights') }}
      </p>
      <p class="text-xs tracking-[0.14em] text-white/30 uppercase">
        {{ t('footer.tagline') }}
      </p>
    </div>
  </footer>
</template>
