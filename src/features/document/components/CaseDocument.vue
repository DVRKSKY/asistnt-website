<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { DocumentTourTarget } from '../lib/tourSteps'

const props = withDefaults(
  defineProps<{
    activeTarget?: DocumentTourTarget
    compact?: boolean
  }>(),
  {
    activeTarget: 'none',
    compact: false,
  },
)

const { t } = useI18n()

const isActive = (target: DocumentTourTarget) => props.activeTarget === target
</script>

<template>
  <article
    class="case-document relative w-full rounded-[2px] bg-[#f4f1ea] text-neutral-800 shadow-[0_22px_55px_rgba(0,0,0,0.45)]"
    :class="compact ? 'px-5 pt-5 pb-10' : 'px-6 pt-7 pb-14 sm:px-8 sm:pt-9 sm:pb-16'"
  >
    <div class="mb-4 flex items-start justify-between gap-3">
      <div>
        <p
          class="font-bold tracking-[0.14em] text-neutral-900 uppercase drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]"
          :class="compact ? 'text-[13px]' : 'text-[14px] sm:text-[15px]'"
        >
          {{ t('expediente.title') }}
        </p>
        <p class="mt-1 font-mono text-[10px] tracking-wide text-neutral-600 sm:text-[11px]">
          {{ t('expediente.caseNumber') }}
        </p>
      </div>

      <div
        class="flex shrink-0 items-center justify-center rounded-full border border-neutral-400/70 text-[7px] leading-tight font-semibold tracking-wider text-neutral-500 uppercase"
        :class="compact ? 'size-12' : 'size-14 text-[8px]'"
      >
        {{ t('expediente.sealLine1') }}
        <br />
        {{ t('expediente.sealLine2') }}
      </div>
    </div>

    <span
      class="mb-5 inline-flex rounded-full bg-neutral-200 px-2.5 py-1 text-[9px] font-semibold tracking-[0.12em] text-neutral-600 uppercase"
    >
      {{ t('expediente.status') }}
    </span>

    <dl
      class="space-y-3.5 text-left leading-snug text-neutral-700"
      :class="compact ? 'text-[11px]' : 'text-[12px] sm:text-[13px] sm:space-y-4'"
    >
      <div
        data-tour-target="lastMovement"
        class="tour-field relative -mx-1.5 rounded-sm px-1.5 py-1"
        :class="isActive('lastMovement') ? 'tour-field--active' : ''"
      >
        <dt class="font-semibold tracking-[0.08em] text-neutral-500 uppercase">
          {{ t('expediente.lastMovementLabel') }}
        </dt>
        <dd class="mt-0.5">{{ t('expediente.lastMovementValue') }}</dd>
      </div>

      <div
        data-tour-target="court"
        class="tour-field relative -mx-1.5 rounded-sm px-1.5 py-1"
        :class="isActive('court') ? 'tour-field--active' : ''"
      >
        <dt class="font-semibold tracking-[0.08em] text-neutral-500 uppercase">
          {{ t('expediente.courtLabel') }}
        </dt>
        <dd class="mt-0.5">{{ t('expediente.courtValue') }}</dd>
      </div>

      <div>
        <dt class="font-semibold tracking-[0.08em] text-neutral-500 uppercase">
          {{ t('expediente.matterLabel') }}
        </dt>
        <dd class="mt-0.5">{{ t('expediente.matterValue') }}</dd>
      </div>

      <div>
        <dt class="font-semibold tracking-[0.08em] text-neutral-500 uppercase">
          {{ t('expediente.partiesLabel') }}
        </dt>
        <dd class="mt-0.5">{{ t('expediente.partiesValue') }}</dd>
      </div>

      <div
        data-tour-target="summary"
        class="tour-field relative -mx-1.5 rounded-sm px-1.5 py-1"
        :class="isActive('summary') ? 'tour-field--active' : ''"
      >
        <dt class="font-semibold tracking-[0.08em] text-neutral-500 uppercase">
          {{ t('expediente.summaryLabel') }}
        </dt>
        <dd class="mt-0.5">{{ t('expediente.summaryValue') }}</dd>
      </div>
    </dl>

    <div
      class="mt-5 space-y-2.5 text-left leading-relaxed text-neutral-600"
      :class="compact ? 'text-[10px]' : 'text-[11px] sm:text-[12px]'"
    >
      <p>{{ t('expediente.bodyP1') }}</p>
      <p>{{ t('expediente.bodyP2') }}</p>
      <p>{{ t('expediente.bodyP3') }}</p>
      <p>{{ t('expediente.bodyP4') }}</p>
      <p>{{ t('expediente.bodyP5') }}</p>
      <p>{{ t('expediente.bodyP6') }}</p>
    </div>
  </article>
</template>

<style scoped>
.case-document::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.35), transparent 28%),
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 11px,
      rgba(0, 0, 0, 0.015) 12px
    );
  pointer-events: none;
  border-radius: inherit;
}

/* Highlighter mark over active tour field */
.tour-field--active::before {
  content: '';
  position: absolute;
  z-index: 0;
  left: -2%;
  right: -3%;
  top: 8%;
  bottom: 4%;
  background: linear-gradient(
    100deg,
    rgba(250, 204, 21, 0.15) 0%,
    rgba(250, 204, 21, 0.62) 35%,
    rgba(253, 224, 71, 0.5) 70%,
    rgba(250, 204, 21, 0.22) 100%
  );
  mix-blend-mode: multiply;
  opacity: 0.9;
  transform: rotate(-1.1deg) skewX(-1.5deg);
  border-radius: 40% 12% 35% 18% / 55% 20% 48% 25%;
  clip-path: polygon(
    0% 22%,
    3% 10%,
    9% 16%,
    16% 6%,
    27% 14%,
    38% 5%,
    52% 15%,
    64% 7%,
    76% 17%,
    88% 8%,
    100% 19%,
    99% 72%,
    91% 86%,
    79% 78%,
    67% 90%,
    54% 80%,
    41% 91%,
    28% 79%,
    14% 88%,
    0% 74%
  );
  box-shadow: inset 0 -1px 0 rgba(202, 138, 4, 0.25);
}

.tour-field--active > * {
  position: relative;
  z-index: 1;
}
</style>
