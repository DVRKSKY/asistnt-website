<script setup lang="ts">
import {
  Bell,
  Check,
  ChevronRight,
  ClipboardList,
  FileText,
  Users,
} from '@lucide/vue'
import gsap from 'gsap'
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const { t } = useI18n()

const activeOption = ref(0)

const options = [
  {
    id: '01',
    key: 'documents',
    icon: FileText,
    itemKeys: ['resolutions', 'files', 'download'],
  },
  {
    id: '02',
    key: 'caseInfo',
    icon: ClipboardList,
    itemKeys: ['status', 'movements', 'dates'],
  },
  {
    id: '03',
    key: 'parties',
    icon: Users,
    itemKeys: ['parties', 'roles', 'available'],
  },
  {
    id: '04',
    key: 'notifications',
    icon: Bell,
    itemKeys: ['new', 'acts', 'dates'],
  },
] as const

const selectedOption = computed(() => options[activeOption.value])

const selectOption = (index: number) => {
  if (index === activeOption.value) return

  const panel = document.querySelector('.chat-demo__detail')

  gsap.to(panel, {
    opacity: 0,
    x: 20,
    duration: 0.2,
    ease: 'power2.in',
    onComplete: () => {
      activeOption.value = index

      gsap.fromTo(
        panel,
        {
          opacity: 0,
          x: -20,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          ease: 'power2.out',
        }
      )
    },
  })
}

onMounted(() => {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: '.chat-demo',
      start: 'top center',
      toggleActions: 'play none none reverse',
    },
  })

  timeline
    .from('.chat-demo__window', {
      y: 50,
      opacity: 0,
      scale: 0.97,
      duration: 0.8,
      ease: 'power3.out',
    })
    .from(
      '.chat-demo__header',
      {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
      },
      '-=0.4'
    )
    .from(
      '.chat-demo__message',
      {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.15,
      },
      '-=0.2'
    )
    .from(
      '.chat-demo__option',
      {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.1,
      },
      '-=0.2'
    )
})
</script>

<template>
  <section class="chat-demo">
    <div class="chat-demo__content">
      <div class="chat-demo__window">
        <div class="chat-demo__header">
          <div class="chat-demo__avatar">
            A
          </div>

          <div>
            <strong>{{ t('common.brand') }}</strong>
            <span>{{ t('demo.chatDemo.headerSubtitle') }}</span>
          </div>

          <div class="chat-demo__status"></div>
        </div>

        <div class="chat-demo__body">
          <div class="chat-demo__message">
            {{ t('demo.chatDemo.greeting') }}
            <br />
            {{ t('demo.chatDemo.greetingQuestion') }}
          </div>

          <div class="chat-demo__message">
            {{ t('demo.chatDemo.ready') }}
          </div>

          <div class="chat-demo__options">
            <button
              v-for="(option, index) in options"
              :key="option.id"
              type="button"
              class="chat-demo__option"
              :class="{ 'chat-demo__option--active': activeOption === index }"
              @click="selectOption(index)"
            >
              <span class="chat-demo__icon">
                <component
                  :is="option.icon"
                  :size="18"
                  :stroke-width="1.75"
                />
              </span>

              <span class="chat-demo__option-content">
                <strong>{{ t(`demo.chatDemo.options.${option.key}.title`) }}</strong>
                <small>{{ t(`demo.chatDemo.options.${option.key}.description`) }}</small>
              </span>

              <ChevronRight
                class="chat-demo__arrow"
                :size="18"
                :stroke-width="1.75"
              />
            </button>
          </div>
        </div>

        <div class="chat-demo__input">
          <span>{{ t('demo.chatDemo.inputHint') }}</span>
        </div>
      </div>

      <div class="chat-demo__detail">
        <span class="chat-demo__detail-label">
          <component
            :is="selectedOption.icon"
            :size="18"
            :stroke-width="1.75"
          />
        </span>

        <h2>
          {{ t(`demo.chatDemo.options.${selectedOption.key}.detailTitle`) }}
        </h2>

        <p>
          {{ t(`demo.chatDemo.options.${selectedOption.key}.detail`) }}
        </p>

        <ul>
          <li
            v-for="itemKey in selectedOption.itemKeys"
            :key="itemKey"
          >
            <span>
              <Check :size="12" :stroke-width="2.5" />
            </span>
            {{ t(`demo.chatDemo.options.${selectedOption.key}.items.${itemKey}`) }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
