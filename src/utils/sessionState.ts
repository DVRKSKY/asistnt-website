const LIGHT_KEY = 'asistnt:lightOn'
const SCROLL_KEY = 'asistnt:homeScrollY'

export const readLightOn = (): boolean =>
  sessionStorage.getItem(LIGHT_KEY) === '1'

export const writeLightOn = (on: boolean) => {
  sessionStorage.setItem(LIGHT_KEY, on ? '1' : '0')
}

export const readHomeScrollY = (): number => {
  const raw = sessionStorage.getItem(SCROLL_KEY)
  const value = raw ? Number(raw) : 0
  return Number.isFinite(value) && value > 0 ? value : 0
}

export const writeHomeScrollY = (y: number) => {
  sessionStorage.setItem(SCROLL_KEY, String(Math.max(0, Math.round(y))))
}
