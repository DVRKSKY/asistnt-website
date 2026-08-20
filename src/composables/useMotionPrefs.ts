import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/** Cap devicePixelRatio for WebGL on constrained devices. */
export function getSafePixelRatio(max = 2): number {
  const dpr = window.devicePixelRatio || 1
  const isMobile = window.matchMedia('(max-width: 767px)').matches
  return Math.min(dpr, isMobile ? Math.min(max, 1.5) : max)
}

export function usePrefersReducedMotion(): Ref<boolean> {
  const prefersReducedMotion = ref(false)
  let media: MediaQueryList | null = null

  const sync = () => {
    prefersReducedMotion.value = media?.matches ?? false
  }

  onMounted(() => {
    media = window.matchMedia('(prefers-reduced-motion: reduce)')
    sync()
    media.addEventListener('change', sync)
  })

  onBeforeUnmount(() => {
    media?.removeEventListener('change', sync)
  })

  return prefersReducedMotion
}
