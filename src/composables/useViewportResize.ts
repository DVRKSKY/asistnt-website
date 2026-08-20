import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  type Ref,
} from 'vue'

export type ViewportInfo = {
  width: number
  height: number
  isMobile: boolean
  breakpointChanged: boolean
}

type UseViewportResizeOptions = {
  mobileMaxWidth?: number
  debounceMs?: number
}

export function useViewportResize(
  onLayoutChange: (info: ViewportInfo) => void,
  options: UseViewportResizeOptions = {},
): {
  width: Ref<number>
  height: Ref<number>
  isMobile: Ref<boolean>
  syncNow: () => void
} {
  const mobileMaxWidth = options.mobileMaxWidth ?? 767
  const debounceMs = options.debounceMs ?? 60

  const width = ref(0)
  const height = ref(0)
  const isMobile = computed(() => width.value > 0 && width.value <= mobileMaxWidth)

  let lastIsMobile: boolean | null = null
  let debounceTimer: ReturnType<typeof setTimeout> | null = null
  let rafOuter = 0
  let rafInner = 0

  const readViewport = () => {
    width.value = window.innerWidth
    height.value = window.innerHeight
  }

  const emitLayoutChange = () => {
    readViewport()
    const nextIsMobile = width.value <= mobileMaxWidth
    const breakpointChanged =
      lastIsMobile !== null && lastIsMobile !== nextIsMobile
    lastIsMobile = nextIsMobile

    cancelAnimationFrame(rafOuter)
    cancelAnimationFrame(rafInner)
    rafOuter = requestAnimationFrame(() => {
      rafInner = requestAnimationFrame(() => {
        onLayoutChange({
          width: width.value,
          height: height.value,
          isMobile: nextIsMobile,
          breakpointChanged,
        })
      })
    })
  }

  const scheduleLayoutChange = () => {
    if (debounceTimer !== null) clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      debounceTimer = null
      emitLayoutChange()
    }, debounceMs)
  }

  const syncNow = () => {
    if (debounceTimer !== null) {
      clearTimeout(debounceTimer)
      debounceTimer = null
    }
    emitLayoutChange()
  }

  onMounted(() => {
    readViewport()
    lastIsMobile = width.value <= mobileMaxWidth
    emitLayoutChange()

    window.addEventListener('resize', scheduleLayoutChange, { passive: true })
    window.visualViewport?.addEventListener('resize', scheduleLayoutChange)
    window.visualViewport?.addEventListener('scroll', scheduleLayoutChange)
  })

  onBeforeUnmount(() => {
    if (debounceTimer !== null) clearTimeout(debounceTimer)
    cancelAnimationFrame(rafOuter)
    cancelAnimationFrame(rafInner)
    window.removeEventListener('resize', scheduleLayoutChange)
    window.visualViewport?.removeEventListener('resize', scheduleLayoutChange)
    window.visualViewport?.removeEventListener('scroll', scheduleLayoutChange)
  })

  return {
    width,
    height,
    isMobile,
    syncNow,
  }
}
