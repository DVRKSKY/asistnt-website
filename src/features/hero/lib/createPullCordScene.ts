import * as THREE from 'three'
import { getSafePixelRatio } from '../../../composables/useMotionPrefs'

export type PullCordSceneApi = {
  setSize: (width: number, height: number) => void
  setLightOriginFromScreen: (clientX: number, clientY: number) => void
  /** Reordena ancla, luz y cuerda tras un resize / cambio de breakpoint */
  resyncLayout: (options?: { snapRope?: boolean }) => void
  dispose: () => void
  setEnabled: (enabled: boolean) => void
}

export type PullCordSceneOptions = {
  canvas: HTMLCanvasElement
  onLightOn: () => void
  /** Restores an already-lit lamp when returning from another route. */
  initialLit?: boolean
}

type RopePoint = {
  pos: THREE.Vector3
  prev: THREE.Vector3
  pinned: boolean
}

const SEGMENT_COUNT = 12
const SEGMENT_LENGTH = 0.115
const GRAVITY = -0.0045
const DAMPING = 0.92
const CONSTRAINT_ITERATIONS = 12
const PULL_THRESHOLD = 0.26

export function createPullCordScene({
  canvas,
  onLightOn,
  initialLit = false,
}: PullCordSceneOptions): PullCordSceneApi {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(getSafePixelRatio(2))
  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100)
  camera.position.set(0, 0.15, 3.2)

  const ambient = new THREE.AmbientLight(0xffffff, 0.35)
  scene.add(ambient)

  const keyLight = new THREE.DirectionalLight(0xffffff, 0.4)
  keyLight.position.set(0.4, 2, 2)
  scene.add(keyLight)

  const lightOrigin = new THREE.Vector3(0, 1.55, 0)
  const pullAnchor = new THREE.Vector3(0, 1.62, -0.02)

  const spot = new THREE.SpotLight(0xfff6e8, 0, 12, Math.PI / 7.2, 0.62, 1.15)
  spot.position.copy(lightOrigin)
  spot.target.position.set(0, -1.7, 0)
  scene.add(spot)
  scene.add(spot.target)

  const coneHeight = 3.15
  const coneGeo = new THREE.CylinderGeometry(0.008, 1.05, coneHeight, 48, 1, true)
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xffe8c8,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const lightCone = new THREE.Mesh(coneGeo, coneMat)
  lightCone.position.set(0, lightOrigin.y - coneHeight / 2, 0)
  scene.add(lightCone)

  // Solo el núcleo del bombillo (sin glow esférico que dibuja circunferencia)
  const bulbCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.038, 24, 24),
    new THREE.MeshBasicMaterial({
      color: 0xfff8e8,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    }),
  )
  bulbCore.position.copy(lightOrigin)
  scene.add(bulbCore)

  const points: RopePoint[] = []
  for (let i = 0; i < SEGMENT_COUNT; i++) {
    const y = pullAnchor.y - i * SEGMENT_LENGTH
    points.push({
      pos: new THREE.Vector3(pullAnchor.x, y, pullAnchor.z),
      prev: new THREE.Vector3(pullAnchor.x, y, pullAnchor.z),
      pinned: i === 0,
    })
  }
  let restTipY = pullAnchor.y - (SEGMENT_COUNT - 1) * SEGMENT_LENGTH

  const ropePositions = new Float32Array(SEGMENT_COUNT * 3)
  const ropeGeo = new THREE.BufferGeometry()
  ropeGeo.setAttribute('position', new THREE.BufferAttribute(ropePositions, 3))
  const ropeMat = new THREE.LineBasicMaterial({
    color: 0xd8d8d8,
    transparent: true,
    opacity: 0.95,
  })
  const ropeLine = new THREE.Line(ropeGeo, ropeMat)
  scene.add(ropeLine)

  const handle = new THREE.Mesh(
    new THREE.SphereGeometry(0.028, 24, 24),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 1,
    }),
  )
  scene.add(handle)

  const hitTarget = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 16, 16),
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    }),
  )
  scene.add(hitTarget)

  const raycaster = new THREE.Raycaster()
  const pointerNdc = new THREE.Vector2()
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
  const hitPoint = new THREE.Vector3()
  const originPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)

  let dragging = false
  let lightOn = initialLit
  let lightProgress = initialLit ? 1 : 0
  let cordFade = initialLit ? 1 : 0
  let enabled = true
  let frameId = 0
  let idlePhase = 0
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches

  const syncLightMeshes = () => {
    spot.position.copy(lightOrigin)
    bulbCore.position.copy(lightOrigin)
    lightCone.position.set(
      lightOrigin.x,
      lightOrigin.y - coneHeight / 2,
      lightOrigin.z,
    )
  }

  const syncPullFromLight = (snapRope = false) => {
    pullAnchor.set(lightOrigin.x, lightOrigin.y + 0.1, lightOrigin.z - 0.03)
    points[0].pos.copy(pullAnchor)
    points[0].prev.copy(pullAnchor)
    restTipY = pullAnchor.y - (SEGMENT_COUNT - 1) * SEGMENT_LENGTH
    dragPlane.constant = -pullAnchor.z

    if (snapRope && !dragging) {
      for (let i = 1; i < points.length; i++) {
        const y = pullAnchor.y - i * SEGMENT_LENGTH
        points[i].pos.set(pullAnchor.x, y, pullAnchor.z)
        points[i].prev.copy(points[i].pos)
      }
      syncRopeGeometry()
    }
  }

  const cordGroupVisible = (opacity: number) => {
    ropeMat.opacity = opacity * 0.95
    handle.visible = opacity > 0.02
    ropeLine.visible = opacity > 0.02
    hitTarget.visible = opacity > 0.5
    ;(handle.material as THREE.MeshBasicMaterial).opacity = opacity
  }

  const syncRopeGeometry = () => {
    for (let i = 0; i < points.length; i++) {
      const p = points[i].pos
      ropePositions[i * 3] = p.x
      ropePositions[i * 3 + 1] = p.y
      ropePositions[i * 3 + 2] = p.z
    }
    ropeGeo.attributes.position.needsUpdate = true
    ropeGeo.computeBoundingSphere()

    const tip = points[points.length - 1].pos
    handle.position.copy(tip)
    hitTarget.position.copy(tip)
  }

  const settleTowardRest = (amount: number) => {
    for (let i = 1; i < points.length; i++) {
      const targetY = pullAnchor.y - i * SEGMENT_LENGTH
      const point = points[i]
      point.pos.x += (pullAnchor.x - point.pos.x) * amount
      point.pos.y += (targetY - point.pos.y) * amount
      point.pos.z += (pullAnchor.z - point.pos.z) * amount
      point.prev.lerp(point.pos, amount)
    }
  }

  const applyPhysics = () => {
    if (lightOn && cordFade >= 1) return

    idlePhase += 0.01
    const idleSway =
      lightOn || dragging || reducedMotion
        ? 0
        : Math.sin(idlePhase) * 0.0005

    for (let i = 0; i < points.length; i++) {
      const point = points[i]
      if (point.pinned) {
        point.pos.copy(pullAnchor)
        point.prev.copy(pullAnchor)
        continue
      }
      if (dragging && i === points.length - 1) continue

      const { pos, prev } = point
      const vx = (pos.x - prev.x) * DAMPING
      const vy = (pos.y - prev.y) * DAMPING
      const vz = (pos.z - prev.z) * DAMPING

      prev.copy(pos)
      pos.x += vx + idleSway
      pos.y += vy + GRAVITY
      pos.z += vz
    }

    for (let n = 0; n < CONSTRAINT_ITERATIONS; n++) {
      points[0].pos.copy(pullAnchor)

      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i]
        const b = points[i + 1]
        const dx = b.pos.x - a.pos.x
        const dy = b.pos.y - a.pos.y
        const dz = b.pos.z - a.pos.z
        const dist = Math.hypot(dx, dy, dz) || 0.0001
        const diff = (dist - SEGMENT_LENGTH) / dist
        const ox = dx * diff * 0.5
        const oy = dy * diff * 0.5
        const oz = dz * diff * 0.5

        if (!a.pinned) {
          a.pos.x += ox
          a.pos.y += oy
          a.pos.z += oz
        } else {
          b.pos.x -= ox * 2
          b.pos.y -= oy * 2
          b.pos.z -= oz * 2
          continue
        }

        if (!(dragging && i + 1 === points.length - 1)) {
          b.pos.x -= ox
          b.pos.y -= oy
          b.pos.z -= oz
        }
      }

      if (dragging) {
        const tip = points[points.length - 1]
        tip.pos.x += (pullAnchor.x - tip.pos.x) * 0.4
        tip.pos.z = pullAnchor.z
      }
    }

    if (!dragging) {
      settleTowardRest(lightOn ? 0.1 : 0.05)
    }
  }

  const updateLight = () => {
    if (lightOn) {
      lightProgress = Math.min(1, lightProgress + 0.045)
      cordFade = Math.min(1, cordFade + 0.08)
    }

    const t = lightProgress
    syncLightMeshes()
    spot.intensity = THREE.MathUtils.lerp(0, 30, t)
    coneMat.opacity = THREE.MathUtils.lerp(0, 0.14, t)
    ;(bulbCore.material as THREE.MeshBasicMaterial).opacity =
      THREE.MathUtils.lerp(0, 1, t)

    cordGroupVisible(1 - cordFade)
  }

  const tryActivateLight = () => {
    if (lightOn) return
    const tipY = points[points.length - 1].pos.y
    const pulled = restTipY - tipY
    if (pulled >= PULL_THRESHOLD) {
      lightOn = true
      dragging = false
      onLightOn()
    }
  }

  // Cache canvas box so pointer / light mapping does not force layout every call.
  let canvasRect = { left: 0, top: 0, width: 1, height: 1 }
  const refreshCanvasRect = () => {
    const rect = canvas.getBoundingClientRect()
    canvasRect = {
      left: rect.left,
      top: rect.top,
      width: Math.max(1, rect.width),
      height: Math.max(1, rect.height),
    }
  }
  refreshCanvasRect()

  const getPointerNdc = (clientX: number, clientY: number) => {
    pointerNdc.x = ((clientX - canvasRect.left) / canvasRect.width) * 2 - 1
    pointerNdc.y = -((clientY - canvasRect.top) / canvasRect.height) * 2 + 1
  }

  const screenToWorld = (clientX: number, clientY: number, target: THREE.Vector3) => {
    getPointerNdc(clientX, clientY)
    raycaster.setFromCamera(pointerNdc, camera)
    if (raycaster.ray.intersectPlane(originPlane, target)) {
      return true
    }
    return false
  }

  const moveTipToPointer = (clientX: number, clientY: number) => {
    if (!screenToWorld(clientX, clientY, hitPoint)) return

    const tip = points[points.length - 1]
    tip.pos.x = THREE.MathUtils.lerp(tip.pos.x, pullAnchor.x, 0.65)
    tip.pos.y = THREE.MathUtils.clamp(
      hitPoint.y,
      restTipY - 0.55,
      restTipY + 0.04,
    )
    tip.pos.z = pullAnchor.z
    tip.prev.copy(tip.pos)
    tryActivateLight()
  }

  const isPullTargetHit = () =>
    raycaster.intersectObjects([hitTarget, handle], true).length > 0

  const onPointerDown = (event: PointerEvent) => {
    if (!enabled || lightOn) return
    event.preventDefault()
    getPointerNdc(event.clientX, event.clientY)
    raycaster.setFromCamera(pointerNdc, camera)
    if (!isPullTargetHit()) return
    dragging = true
    canvas.setPointerCapture(event.pointerId)
    moveTipToPointer(event.clientX, event.clientY)
  }

  const onPointerMove = (event: PointerEvent) => {
    if (!dragging) return
    event.preventDefault()
    moveTipToPointer(event.clientX, event.clientY)
  }

  const onPointerUp = (event: PointerEvent) => {
    if (!dragging) return
    event.preventDefault()
    dragging = false
    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId)
    }
    tryActivateLight()
  }

  canvas.style.touchAction = 'none'
  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointercancel', onPointerUp)

  const animate = () => {
    frameId = requestAnimationFrame(animate)
    if (document.hidden) return

    applyPhysics()
    syncRopeGeometry()
    updateLight()
    renderer.render(scene, camera)
  }

  const setSize = (w: number, h: number) => {
    const nextWidth = Math.max(1, w)
    const nextHeight = Math.max(1, h)
    const isPortrait = nextHeight >= nextWidth

    // Read layout before touching the canvas buffer (avoids forced reflow).
    refreshCanvasRect()

    camera.aspect = nextWidth / nextHeight
    camera.fov = isPortrait ? 48 : 42
    camera.position.set(0, isPortrait ? 0.1 : 0.2, isPortrait ? 3.15 : 3.3)
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(getSafePixelRatio(2))
    renderer.setSize(nextWidth, nextHeight, false)
    // Update anchor only — never snap the rope here (resize would kill the pull).
    syncPullFromLight(false)
  }

  const setLightOriginFromScreen = (clientX: number, clientY: number) => {
    if (!screenToWorld(clientX, clientY, hitPoint)) return
    lightOrigin.copy(hitPoint)
    syncLightMeshes()
    syncPullFromLight(false)
  }

  const resyncLayout = (options?: { snapRope?: boolean }) => {
    syncLightMeshes()
    syncPullFromLight(options?.snapRope ?? false)
  }

  const dispose = () => {
    cancelAnimationFrame(frameId)
    frameId = 0
    canvas.removeEventListener('pointerdown', onPointerDown)
    canvas.removeEventListener('pointermove', onPointerMove)
    canvas.removeEventListener('pointerup', onPointerUp)
    canvas.removeEventListener('pointercancel', onPointerUp)

    coneGeo.dispose()
    coneMat.dispose()
    bulbCore.geometry.dispose()
    ;(bulbCore.material as THREE.Material).dispose()
    ropeGeo.dispose()
    ropeMat.dispose()
    handle.geometry.dispose()
    ;(handle.material as THREE.Material).dispose()
    hitTarget.geometry.dispose()
    ;(hitTarget.material as THREE.Material).dispose()
    renderer.dispose()
  }

  syncRopeGeometry()
  if (initialLit) {
    cordGroupVisible(0)
    syncLightMeshes()
    spot.intensity = 30
    coneMat.opacity = 0.14
    ;(bulbCore.material as THREE.MeshBasicMaterial).opacity = 1
  } else {
    // Ensure the pull handle is hittable from the first frame.
    cordGroupVisible(1)
    syncLightMeshes()
  }

  animate()

  return {
    setSize,
    setLightOriginFromScreen,
    resyncLayout,
    dispose,
    setEnabled: (value: boolean) => {
      enabled = value
    },
  }
}
