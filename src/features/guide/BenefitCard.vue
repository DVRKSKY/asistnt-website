<script setup lang="ts">
import { useI18n } from 'vue-i18n'

export type BenefitCardModel =
  | {
      id: string
      kind: 'metric'
      labelKey: string
      valueKey: string
      noteKey: string
    }
  | {
      id: string
      kind: 'story'
      titleKey: string
      bodyKey: string
      step: number
    }
  | {
      id: string
      kind: 'status'
      labelKey: string
      valueKey: string
      statusKey: string
    }

withDefaults(
  defineProps<{
    card: BenefitCardModel
    density?: 'compact' | 'comfortable'
    steps?: number
  }>(),
  {
    density: 'comfortable',
    steps: 6,
  },
)

const { t } = useI18n()
</script>

<template>
  <article
    class="benefit-card relative overflow-hidden border border-white/14 backdrop-blur-xl"
    :class="
      density === 'compact'
        ? 'rounded-[1.1rem] px-3 py-3.5'
        : 'w-[19.5rem] shrink-0 rounded-[1.35rem] px-6 py-6'
    "
  >
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] via-white/[0.05] to-white/[0.02]"
      aria-hidden="true"
    />

    <div class="relative z-10">
      <div
        class="flex items-center justify-between gap-3"
        :class="density === 'compact' ? 'mb-3' : 'mb-5'"
      >
        <div class="flex items-center gap-1.5 sm:gap-2">
          <span
            class="grid place-items-center rounded-full bg-white/10 font-semibold tracking-wide text-white/80"
            :class="
              density === 'compact'
                ? 'size-5 text-[0.55rem]'
                : 'size-6 text-[0.65rem]'
            "
            aria-hidden="true"
          >
            A
          </span>
          <span
            class="font-medium tracking-wide"
            :class="
              density === 'compact'
                ? 'text-[0.65rem] text-white/60'
                : 'text-[0.78rem] text-white/70'
            "
          >
            {{ t('common.brand') }}
          </span>
        </div>
        <span
          v-if="density === 'comfortable'"
          class="size-1.5 rounded-full bg-white/35"
          aria-hidden="true"
        />
      </div>

      <template v-if="card.kind === 'metric'">
        <p
          class="tracking-wide"
          :class="
            density === 'compact'
              ? 'text-[0.68rem] text-white/50'
              : 'text-[0.82rem] text-white/55'
          "
        >
          {{ t(card.labelKey) }}
        </p>
        <p
          class="benefit-display leading-tight text-white"
          :class="
            density === 'compact'
              ? 'mt-1.5 text-[1.05rem]'
              : 'mt-3 text-[1.8rem]'
          "
        >
          {{ t(card.valueKey) }}
        </p>
        <p
          :class="
            density === 'compact'
              ? 'mt-2 text-[0.72rem] leading-snug text-white/50'
              : 'mt-3 text-[0.9rem] leading-relaxed text-white/55'
          "
        >
          {{ t(card.noteKey) }}
        </p>
      </template>

      <template v-else-if="card.kind === 'story'">
        <h3
          class="benefit-display leading-[1.15] text-white"
          :class="density === 'compact' ? 'text-[1.02rem]' : 'text-[1.7rem]'"
        >
          {{ t(card.titleKey) }}
        </h3>
        <p
          :class="
            density === 'compact'
              ? 'mt-2 text-[0.72rem] leading-snug text-white/50'
              : 'mt-3 text-[0.92rem] leading-relaxed text-white/55'
          "
        >
          {{ t(card.bodyKey) }}
        </p>
        <div
          v-if="density === 'comfortable'"
          class="mt-6 flex items-center gap-1.5"
          aria-hidden="true"
        >
          <span
            v-for="n in steps"
            :key="n"
            class="h-[2px] rounded-full"
            :class="n === card.step ? 'w-5 bg-white' : 'w-3 bg-white/30'"
          />
        </div>
      </template>

      <template v-else>
        <p
          class="tracking-wide"
          :class="
            density === 'compact'
              ? 'text-[0.68rem] text-white/50'
              : 'text-[0.82rem] text-white/55'
          "
        >
          {{ t(card.labelKey) }}
        </p>
        <p
          class="benefit-display leading-tight text-white"
          :class="
            density === 'compact'
              ? 'mt-1.5 text-[1.1rem]'
              : 'mt-3 text-[1.85rem]'
          "
        >
          {{ t(card.valueKey) }}
        </p>
        <div
          class="inline-flex items-center gap-1.5"
          :class="density === 'compact' ? 'mt-2.5' : 'mt-4 gap-2'"
        >
          <span
            class="rounded-full bg-emerald-400"
            :class="density === 'compact' ? 'size-1.5' : 'size-2'"
            aria-hidden="true"
          />
          <span
            class="font-medium"
            :class="
              density === 'compact'
                ? 'text-[0.72rem] text-white/75'
                : 'text-[0.88rem] text-white/80'
            "
          >
            {{ t(card.statusKey) }}
          </span>
        </div>
      </template>
    </div>
  </article>
</template>

<style scoped>
.benefit-card {
  box-shadow:
    0 18px 50px rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.045);
}

.benefit-display {
  font-family: 'Fraunces', 'Georgia', serif;
  font-weight: 500;
  letter-spacing: -0.02em;
}
</style>
