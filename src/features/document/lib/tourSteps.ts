export type DocumentTourTarget =
  | 'lastMovement'
  | 'court'
  | 'summary'
  | 'none'

export type NotePlacement = 'topRight' | 'midRight' | 'bottomBlank'

export type DocumentTourStep = {
  id: string
  start: number
  end: number
  target: DocumentTourTarget
  noteKey?:
    | 'document.notes.lastMovement'
    | 'document.notes.court'
    | 'document.notes.summary'
  notePlacement?: NotePlacement
}

/** Tour → crumple → chat, same scroll track. */
export const CRUMPLE_START = 0.58
export const CHAT_START = 0.76

export const DOCUMENT_TOUR_STEPS: DocumentTourStep[] = [
  {
    id: 'lift',
    start: 0,
    end: 0.18,
    target: 'none',
  },
  {
    id: 'lastMovement',
    start: 0.18,
    end: 0.34,
    target: 'lastMovement',
    noteKey: 'document.notes.lastMovement',
    notePlacement: 'topRight',
  },
  {
    id: 'court',
    start: 0.34,
    end: 0.48,
    target: 'court',
    noteKey: 'document.notes.court',
    notePlacement: 'midRight',
  },
  {
    id: 'summary',
    start: 0.48,
    end: CRUMPLE_START,
    target: 'summary',
    noteKey: 'document.notes.summary',
    notePlacement: 'bottomBlank',
  },
]

export function getTourStepAtProgress(progress: number): DocumentTourStep {
  const p = Math.min(CRUMPLE_START - 0.0001, Math.max(0, progress))
  return (
    DOCUMENT_TOUR_STEPS.find((step) => p >= step.start && p < step.end) ??
    DOCUMENT_TOUR_STEPS[DOCUMENT_TOUR_STEPS.length - 1]
  )
}

export function getLiftProgress(progress: number): number {
  const liftEnd = DOCUMENT_TOUR_STEPS[0].end
  return Math.min(1, Math.max(0, progress / liftEnd))
}

export function getCrumpleProgress(progress: number): number {
  if (progress <= CRUMPLE_START) return 0
  if (progress >= CHAT_START) return 1
  return (progress - CRUMPLE_START) / (CHAT_START - CRUMPLE_START)
}

export function getChatProgress(progress: number): number {
  if (progress <= CHAT_START) return 0
  return Math.min(1, (progress - CHAT_START) / (1 - CHAT_START))
}

export function easeOutCubic(t: number): number {
  const x = Math.min(1, Math.max(0, t))
  return 1 - (1 - x) ** 3
}

export function easeInOutCubic(t: number): number {
  const x = Math.min(1, Math.max(0, t))
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2
}

export function easeInCubic(t: number): number {
  const x = Math.min(1, Math.max(0, t))
  return x * x * x
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function getLampFade(progress: number): number {
  const tour = Math.min(progress, CRUMPLE_START) / CRUMPLE_START
  return Math.max(0, 1 - tour / 0.22)
}

export function getHeroFocus(progress: number): number {
  const tour = Math.min(progress, CRUMPLE_START) / CRUMPLE_START
  return Math.max(0, 1 - tour / 0.32)
}
