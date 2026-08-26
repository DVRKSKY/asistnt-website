<script setup lang="ts">
import { Send } from '@lucide/vue'
import gsap from 'gsap'
import { onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { WHATSAPP_URL } from '../../utils/whatsapp'

const { t } = useI18n()

const previewOptions = [
  'optionStatus',
  'optionDocuments',
  'optionNotifications',
  'optionHearing',
] as const

onMounted(() => {
  const timeline = gsap.timeline()

  timeline
    .from('.hero__animate', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.15,
    })
    .from('.chat', {
      y: 50,
      opacity: 0,
      scale: 0.95,
      duration: 1,
      ease: 'power3.out',
    }, '-=0.4')
})
</script>

<template>
  <section class="hero">
    <div class="hero__content">
      <span class="hero__eyebrow hero__animate">{{ t('demo.hero.eyebrow') }}</span>

      <h1 class="hero__title hero__animate">
        {{ t('demo.hero.title') }}
        <span>{{ t('demo.hero.titleHighlight') }}</span>
      </h1>

      <p class="hero__description hero__animate">
        {{ t('demo.hero.description') }}
      </p>

      <a
        class="hero__cta hero__animate"
        :href="WHATSAPP_URL"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ t('demo.hero.cta') }}
      </a>
    </div>

    <div class="hero__visual">
      <div class="chat">
        <div class="chat__header">
          <div class="chat__avatar">A</div>

          <div>
            <strong>{{ t('demo.hero.chat.brand') }}</strong>
            <span>{{ t('demo.hero.chat.role') }}</span>
          </div>

          <span class="chat__status"></span>
        </div>

        <div class="chat__body">
          <div class="message message--bot">
            {{ t('demo.hero.chat.greeting') }}
            <br />
            {{ t('demo.hero.chat.greetingQuestion') }}
          </div>

          <div class="message message--user">
            {{ t('demo.hero.chat.userMessage') }}
          </div>

          <div class="message message--bot">
            {{ t('demo.hero.chat.botPrompt') }}
          </div>

          <div class="chat__options">
            <button
              v-for="option in previewOptions"
              :key="option"
              type="button"
            >
              {{ t(`demo.hero.chat.${option}`) }}
            </button>
          </div>
        </div>

        <div class="chat__input">
          <span>{{ t('demo.hero.chat.inputPlaceholder') }}</span>
          <button
            class="chat__send"
            type="button"
            :aria-label="t('demo.hero.chat.sendAria')"
          >
            <Send :size="16" :stroke-width="1.75" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
