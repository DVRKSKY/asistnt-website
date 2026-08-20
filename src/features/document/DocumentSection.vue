<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useTemplateRef,
  watch,
} from 'vue'
import { toCanvas } from 'html-to-image'
import { useI18n } from 'vue-i18n'
import ChatBubble from '../chat/components/ChatBubble.vue'
import {
  CHAT_MESSAGES,
  getBubbleVisibility,
  getCtaVisibility,
} from '../chat/lib/chatMessages'
import CrumpleCanvas from '../crumple/components/CrumpleCanvas.vue'
import CaseDocument from './components/CaseDocument.vue'
import HandwritingNote from './components/HandwritingNote.vue'
import {
  CRUMPLE_START,
  easeInCubic,
  easeInOutCubic,
  getChatProgress,
  getCrumpleProgress,
  getLiftProgress,
  getTourStepAtProgress,
  lerp,
} from './lib/tourSteps'
import { getSafePixelRatio } from '../../composables/useMotionPrefs'
import { WHATSAPP_URL } from '../../utils/whatsapp'

const props = defineProps<{
  enabled: boolean
}>()

const emit = defineEmits<{
  progress: [value: number]
}>()

const { t } = useI18n()
const trackRef = useTemplateRef<HTMLElement>('trackRef')
const paperRef = useTemplateRef<HTMLElement>('paperRef')
const progress = ref(0)
const captureCanvas = ref<HTMLCanvasElement | null>(null)
const paperAspect = ref(0.72)
const capturing = ref(false)

const liftProgress = computed(() => getLiftProgress(progress.value))
const easedLift = computed(() => easeInOutCubic(liftProgress.value))
const activeStep = computed(() => getTourStepAtProgress(progress.value))
const crumple = computed(() =>
  props.enabled ? getCrumpleProgress(progress.value) : 0,
)
const chat = computed(() =>
  props.enabled ? getChatProgress(progress.value) : 0,
)
const useWebgl = computed(() => crumple.value > 0.001 && !!captureCanvas.value)

const bubbles = computed(() =>
  CHAT_MESSAGES.map((message) => ({
    ...message,
    visibility: getBubbleVisibility(chat.value, message.appearAt),
    text: t(message.textKey),
  })),
)

const ctaVisibility = computed(() => getCtaVisibility(chat.value))

const overlayStyle = computed(() => ({
  opacity: props.enabled ? 1 : 0,
}))

const shellStyle = computed(() => {
  const t = easedLift.value
  const crumpling = crumple.value > 0.001
  return {
    height: crumpling ? '100%' : `${lerp(33, 100, t)}%`,
    alignItems: crumpling || t >= 0.6 ? ('center' as const) : ('flex-start' as const),
    paddingTop: !crumpling && t < 0.6 ? '0.35rem' : '0',
    overflow: crumpling ? ('visible' as const) : ('hidden' as const),
  }
})

const paperStyle = computed(() => {
  const t = easedLift.value
  const c = easeInOutCubic(Math.min(1, crumple.value / 0.55))
  const fall = easeInCubic(Math.min(1, Math.max(0, (crumple.value - 0.4) / 0.45)))
  const fade = Math.min(1, Math.max(0, (crumple.value - 0.72) / 0.28))

  if (crumple.value > 0.001 && !useWebgl.value) {
    const scale = lerp(1, 0.14, c)
    return {
      transform: `perspective(900px) rotateX(${lerp(0, 55, c)}deg) rotateY(${lerp(0, 160, c)}deg) rotateZ(${lerp(0, 220, c)}deg) scale(${scale}) translateY(${fall * 110}vh)`,
      transformOrigin: 'center center',
      width: `min(92vw, ${lerp(22, 34, t)}rem)`,
      maxWidth: `min(92vw, ${lerp(22, 34, t)}rem)`,
      opacity: 1 - fade,
      borderRadius: `${c * 48}%`,
      overflow: 'hidden',
      willChange: 'transform, opacity',
    }
  }

  const rotateX = lerp(37, 0, t)
  const scale = lerp(0.96, 1, t)
  const widthRem = lerp(22, 34, t)

  return {
    transform: `perspective(1200px) rotateX(${rotateX}deg) scale(${scale})`,
    transformOrigin: 'center top',
    width: `min(92vw, ${widthRem}rem)`,
    maxWidth: `min(92vw, ${widthRem}rem)`,
    opacity: useWebgl.value ? 0 : 1,
    willChange: 'transform, opacity',
  }
})

const washStyle = computed(() => {
  if (!props.enabled) return { opacity: 0 }
  const t = Math.min(1, Math.max(0, (progress.value - 0.02) / 0.14))
  const leave = Math.min(1, Math.max(0, (crumple.value - 0.45) / 0.45))
  return {
    opacity: lerp(0, 0.9, t) * (1 - leave),
  }
})

const heroStyle = computed(() => {
  const appear = easeInOutCubic(
    Math.min(1, Math.max(0, (crumple.value - 0.45) / 0.35)),
  )
  return {
    opacity: appear,
    transform: `translateY(${lerp(14, 0, appear)}px)`,
  }
})

const ctaStyle = computed(() => {
  const v = ctaVisibility.value
  return {
    opacity: v,
    transform: `translateY(${lerp(12, 0, v)}px)`,
  }
})

const capturePaper = async () => {
  const paper = paperRef.value
  if (!paper || capturing.value || captureCanvas.value) return

  const rect = paper.getBoundingClientRect()
  if (rect.width < 8) return

  capturing.value = true
  try {
    await nextTick()
    paperAspect.value = rect.width / Math.max(rect.height, 1)

    const canvas = await toCanvas(paper, {
      pixelRatio: getSafePixelRatio(2),
      cacheBust: true,
      backgroundColor: '#f4f1ea',
      skipFonts: true,
    })
    if (canvas.width > 0 && canvas.height > 0) {
      captureCanvas.value = canvas
    }
  } catch {
    // Fallback: CSS crumple path without WebGL texture.
  } finally {
    capturing.value = false
  }
}

let trackStart = 0
let trackSpan = 0

const measureTrack = () => {
  const track = trackRef.value
  if (!track) {
    trackStart = 0
    trackSpan = 0
    return
  }
  const height = track.offsetHeight
  if (height <= 0) {
    trackStart = 0
    trackSpan = 0
    return
  }
  trackStart = track.offsetTop
  trackSpan = height - window.innerHeight
}

const updateProgress = () => {
  if (!props.enabled) {
    progress.value = 0
    emit('progress', 0)
    return
  }

  if (trackSpan <= 0) {
    progress.value = 0
    emit('progress', 0)
    return
  }

  const next = Math.min(1, Math.max(0, (window.scrollY - trackStart) / trackSpan))
  progress.value = next
  emit('progress', next)
}

const onResize = () => {
  measureTrack()
  updateProgress()
}

onMounted(() => {
  measureTrack()
  updateProgress()
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('resize', onResize)
})

watch(
  () => props.enabled,
  (on) => {
    if (!on) {
      captureCanvas.value = null
    }
    requestAnimationFrame(() => {
      measureTrack()
      updateProgress()
    })
  },
)

watch(
  () => progress.value,
  (value) => {
    if (props.enabled && value >= CRUMPLE_START - 0.06) {
      void capturePaper()
    }
    if (value < CRUMPLE_START - 0.08) {
      captureCanvas.value = null
    }
  },
)
</script>

<template>
  <div class="relative">
    <div
      ref="trackRef"
      class="w-full"
      :class="enabled ? 'h-[400vh]' : 'h-0'"
      aria-hidden="true"
    />

    <div
      class="pointer-events-none fixed inset-0 z-20"
      :style="overlayStyle"
      :aria-hidden="!enabled"
      :inert="!enabled"
    >
      <div
        class="document-wash pointer-events-none absolute inset-0"
        :style="washStyle"
        aria-hidden="true"
      />

      <div
        class="absolute inset-x-0 bottom-0 z-10 flex justify-center px-3 sm:px-6"
        :class="crumple > 0.001 ? 'overflow-visible' : 'overflow-hidden'"
        :style="shellStyle"
      >
        <div ref="paperRef" class="relative" :style="paperStyle">
          <CaseDocument
            :active-target="crumple > 0.02 ? 'none' : activeStep.target"
            :compact="easedLift < 0.4"
          />

          <HandwritingNote
            v-if="activeStep.noteKey && crumple < 0.02"
            :key="activeStep.id"
            :visible="true"
            :note-key="activeStep.noteKey"
            :placement="activeStep.notePlacement"
          />
        </div>
      </div>

      <div
        v-if="useWebgl"
        class="absolute inset-0 z-20"
      >
        <CrumpleCanvas
          :progress="crumple"
          :active="useWebgl"
          :texture-source="captureCanvas"
          :paper-aspect="paperAspect"
        />
      </div>

      <div
        class="absolute inset-0 z-30 flex items-center justify-center px-5 sm:px-8"
        :style="heroStyle"
      >
        <div class="flex w-full max-w-md flex-col items-center">
          <p
            class="mb-3 text-[11px] font-medium tracking-[0.22em] text-[var(--accent)] uppercase"
          >
            {{ t('crumple.tagline') }}
          </p>
          <h2
            class="max-w-[16rem] text-center text-[2rem] leading-[1.1] font-semibold tracking-tight text-white sm:max-w-md sm:text-[2.75rem]"
          >
            {{ t('crumple.title') }}
          </h2>
          <p class="mt-3 max-w-xs text-center text-[0.95rem] leading-relaxed text-white/65 sm:text-base">
            {{ t('crumple.subtitle') }}
          </p>

          <div class="mt-11 flex w-full flex-col gap-3.5 sm:mt-12">
            <ChatBubble
              v-for="bubble in bubbles"
              :key="bubble.id"
              :side="bubble.side"
              :text="bubble.text"
              :visibility="bubble.visibility"
            />
          </div>

          <div
            class="pointer-events-auto mt-9"
            :style="ctaStyle"
          >
            <a
              :href="WHATSAPP_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center rounded-full bg-[#25d366] px-7 py-3 text-[0.95rem] font-semibold tracking-wide text-[#054640] shadow-[0_10px_30px_rgba(37,211,102,0.28)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-soft)]"
              :tabindex="ctaVisibility > 0.4 ? 0 : -1"
              :aria-hidden="ctaVisibility <= 0.4"
            >
              {{ t('chat.cta') }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.document-wash {
  background:
    radial-gradient(
      ellipse 42% 38% at 50% 8%,
      rgba(255, 255, 255, 0.12),
      transparent 70%
    ),
    radial-gradient(
      ellipse 58% 72% at 50% 38%,
      rgba(255, 243, 224, 0.08),
      transparent 74%
    ),
    #050505;
}
</style>
