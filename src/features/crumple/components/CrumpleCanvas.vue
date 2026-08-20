<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef, watch } from 'vue'
import { createCrumpleScene, type CrumpleSceneApi } from '../lib/createCrumpleScene'

const props = defineProps<{
  progress: number
  active: boolean
  textureSource: HTMLCanvasElement | HTMLImageElement | null
  paperAspect: number
}>()

const rootRef = useTemplateRef<HTMLElement>('rootRef')
const canvasRef = useTemplateRef<HTMLCanvasElement>('canvasRef')

let sceneApi: CrumpleSceneApi | null = null
let resizeObserver: ResizeObserver | null = null

const syncSize = () => {
  const root = rootRef.value
  if (!root || !sceneApi) return
  sceneApi.setSize(root.clientWidth, root.clientHeight)
}

onMounted(() => {
  const canvas = canvasRef.value
  const root = rootRef.value
  if (!canvas || !root) return

  sceneApi = createCrumpleScene({ canvas })
  sceneApi.setPaperAspect(props.paperAspect)
  if (props.textureSource) {
    sceneApi.setPaperTexture(props.textureSource)
  }
  sceneApi.setProgress(props.progress)
  syncSize()

  resizeObserver = new ResizeObserver(() => {
    syncSize()
  })
  resizeObserver.observe(root)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  sceneApi?.dispose()
  sceneApi = null
})

watch(
  () => props.progress,
  (value) => {
    sceneApi?.setProgress(value)
  },
)

watch(
  () => props.textureSource,
  (source) => {
    if (source) sceneApi?.setPaperTexture(source)
  },
)

watch(
  () => props.paperAspect,
  (aspect) => {
    sceneApi?.setPaperAspect(aspect)
  },
)

watch(
  () => props.active,
  (active) => {
    if (active) syncSize()
  },
)
</script>

<template>
  <div ref="rootRef" class="absolute inset-0">
    <canvas
      ref="canvasRef"
      class="absolute inset-0 block h-full w-full"
      aria-hidden="true"
    />
  </div>
</template>
