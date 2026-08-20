<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { TESTIMONIALS } from './lib/testimonials'

const { t } = useI18n()
const activeIndex = ref(0)

const active = computed(() => TESTIMONIALS[activeIndex.value])

const goPrev = () => {
  activeIndex.value =
    (activeIndex.value - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
}

const goNext = () => {
  activeIndex.value = (activeIndex.value + 1) % TESTIMONIALS.length
}

const cardOffset = (index: number) => {
  const total = TESTIMONIALS.length
  let delta = index - activeIndex.value
  if (delta > total / 2) delta -= total
  if (delta < -total / 2) delta += total
  return delta
}
</script>

<template>
  <section
    id="testimonios"
    class="relative z-30 overflow-hidden bg-[#050505] px-5 py-16 sm:px-8 sm:py-20"
  >
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        class="absolute top-[10%] right-[-8%] h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.18)_0%,transparent_70%)] blur-3xl"
      />
      <div
        class="absolute bottom-[5%] left-[-10%] h-[16rem] w-[16rem] rounded-full bg-[radial-gradient(circle,rgba(100,60,35,0.22)_0%,transparent_70%)] blur-3xl"
      />
    </div>

    <div class="relative mx-auto max-w-3xl text-start sm:text-center">
      <p class="text-[11px] font-medium tracking-[0.22em] text-[var(--accent)] uppercase">
        {{ t('testimonials.eyebrow') }}
      </p>
      <h2 class="mt-3 text-[2rem] leading-[1.12] font-semibold tracking-tight text-white sm:text-[2.5rem]">
        {{ t('testimonials.title') }}
      </h2>
      <p class="mt-3 max-w-xl text-[0.98rem] leading-relaxed text-white/55 sm:mx-auto sm:text-base">
        {{ t('testimonials.lead') }}
      </p>
    </div>

    <div class="relative mx-auto mt-12 max-w-lg sm:mt-14">
      <div class="relative flex h-[24rem] items-center justify-center sm:h-[22rem]">
        <article
          v-for="(item, index) in TESTIMONIALS"
          :key="item.id"
          class="testimonial-card absolute w-[min(100%,22rem)] overflow-hidden rounded-[1.35rem] border border-white/14 px-5 py-5 backdrop-blur-xl transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none sm:px-6 sm:py-6"
          :style="{
            transform: `translateX(${cardOffset(index) * 72}%) scale(${cardOffset(index) === 0 ? 1 : 0.9})`,
            opacity: Math.abs(cardOffset(index)) > 1 ? 0 : cardOffset(index) === 0 ? 1 : 0.35,
            zIndex: cardOffset(index) === 0 ? 20 : 10 - Math.abs(cardOffset(index)),
            pointerEvents: cardOffset(index) === 0 ? 'auto' : 'none',
          }"
        >
          <div
            class="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] via-white/[0.05] to-white/[0.02]"
            aria-hidden="true"
          />

          <div class="relative z-10">
            <div class="mb-5 flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span
                  class="grid size-6 place-items-center rounded-full bg-white/10 text-[0.65rem] font-semibold tracking-wide text-white/80"
                  aria-hidden="true"
                >
                  A
                </span>
                <span class="text-[0.78rem] font-medium tracking-wide text-white/70">
                  {{ t('common.brand') }}
                </span>
              </div>
              <span class="size-1.5 rounded-full bg-white/35" aria-hidden="true" />
            </div>

            <p class="testimonial-quote min-h-[7rem] text-[1.15rem] leading-snug text-white sm:text-[1.25rem]">
              {{ t(item.quoteKey) }}
            </p>

            <div class="mt-6 flex items-center gap-3 pt-1">
              <span
                class="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[0.8rem] font-semibold tracking-wide text-[var(--accent-ink)]"
              >
                {{ item.initials }}
              </span>
              <div class="min-w-0 text-left">
                <p class="truncate text-[0.95rem] font-semibold text-white">
                  {{ item.name }}
                </p>
                <p class="truncate text-[0.8rem] text-white/45">
                  {{ t(item.roleKey) }}
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>

      <div class="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          class="flex size-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/30 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-soft)]"
          :aria-label="t('testimonials.prev')"
          @click="goPrev"
        >
          <ChevronLeft class="size-5" :stroke-width="1.75" />
        </button>
        <button
          type="button"
          class="flex size-11 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] transition-transform hover:scale-[1.04] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-soft)]"
          :aria-label="t('testimonials.next')"
          @click="goNext"
        >
          <ChevronRight class="size-5" :stroke-width="1.75" />
        </button>
      </div>

      <p class="sr-only">
        {{ active.name }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.testimonial-card {
  box-shadow:
    0 18px 50px rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.045);
}

.testimonial-quote {
  font-family: 'Fraunces', 'Georgia', serif;
  font-weight: 500;
  letter-spacing: -0.02em;
}
</style>
