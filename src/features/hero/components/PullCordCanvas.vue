<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useViewportResize } from '../../../composables/useViewportResize'
import lampImage from '../../../assets/hero-lamp.png'
import { createPullCordScene, type PullCordSceneApi } from '../lib/createPullCordScene'

defineOptions({ inheritAttrs: false })

const props = defineProps<{
  initialLit?: boolean
}>()

const emit = defineEmits<{
  lightOn: []
}>()

const { t } = useI18n()
const canvasRef = useTemplateRef<HTMLCanvasElement>('canvasRef')
const rootRef = useTemplateRef<HTMLElement>('rootRef')
const lampRef = useTemplateRef<HTMLImageElement>('lampRef')
const isLit = ref(props.initialLit ?? false)

let sceneApi: PullCordSceneApi | null = null
let resizeObserver: ResizeObserver | null = null

const LIGHT_OFFSET_FROM_BOTTOM_PX = 4

const syncSceneToDom = async (forceSnap = false) => {
  const root = rootRef.value
  const lamp = lampRef.value
  if (!root || !sceneApi) return

  await nextTick()

  const { clientWidth, clientHeight } = root
  sceneApi.setSize(clientWidth, clientHeight)

  if (lamp) {
    const rect = lamp.getBoundingClientRect()
    if (rect.width > 0 && rect.height > 0) {
      const originX = rect.left + rect.width / 2
      const originY = rect.bottom - LIGHT_OFFSET_FROM_BOTTOM_PX
      sceneApi.setLightOriginFromScreen(originX, originY)
    }
  }

  // Only hard-snap the rope on mount / lamp load / breakpoint change.
  // Continuous resize snaps were cancelling the pull interaction.
  if (forceSnap) {
    sceneApi.resyncLayout({ snapRope: !isLit.value })
  }
}

const onLampLoad = () => {
  void syncSceneToDom(true)
}

const { syncNow } = useViewportResize((info) => {
  void syncSceneToDom(info.breakpointChanged)
})

watch(
  () => props.initialLit,
  (lit) => {
    if (lit) isLit.value = true
  },
)

onMounted(async () => {
  const canvas = canvasRef.value
  const root = rootRef.value
  if (!canvas || !root) return

  sceneApi = createPullCordScene({
    canvas,
    initialLit: props.initialLit ?? false,
    onLightOn: () => {
      isLit.value = true
      emit('lightOn')
    },
  })

  await nextTick()
  await syncSceneToDom(true)

  resizeObserver = new ResizeObserver(() => {
    void syncSceneToDom(false)
  })
  resizeObserver.observe(root)

  lampRef.value?.addEventListener('load', onLampLoad)
})

onBeforeUnmount(() => {
  lampRef.value?.removeEventListener('load', onLampLoad)
  resizeObserver?.disconnect()
  sceneApi?.dispose()
  sceneApi = null
})

defineExpose({
  resync: () => {
    syncNow()
    void syncSceneToDom(true)
  },
})
</script>

<template>
  <div
    ref="rootRef"
    class="absolute inset-0"
    v-bind="$attrs"
  >
    <canvas
      ref="canvasRef"
      class="absolute inset-0 z-10 block h-full w-full touch-none"
      :class="isLit ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing'"
      :aria-label="t('hero.pullAria')"
      :aria-hidden="isLit"
    />

    <img
      ref="lampRef"
      :src="lampImage"
      alt=""
      class="pointer-events-none absolute top-[-0.2rem] left-1/2 z-30 h-auto w-[min(25vw,6.9rem)] -translate-x-1/2 select-none sm:top-[-0.35rem] sm:w-[6.3rem]"
      width="110"
      height="160"
      decoding="async"
      draggable="false"
    />
  </div>
</template>
