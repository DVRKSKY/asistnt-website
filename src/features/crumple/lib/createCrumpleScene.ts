import * as THREE from 'three'
import { getSafePixelRatio } from '../../../composables/useMotionPrefs'

export type CrumpleSceneApi = {
  setSize: (width: number, height: number) => void
  setProgress: (progress: number) => void
  setPaperTexture: (source: HTMLCanvasElement | HTMLImageElement) => void
  setPaperAspect: (aspect: number) => void
  dispose: () => void
}

export type CrumpleSceneOptions = {
  canvas: HTMLCanvasElement
}

function easeInOutCubic(t: number): number {
  const x = Math.min(1, Math.max(0, t))
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2
}

function easeInCubic(t: number): number {
  const x = Math.min(1, Math.max(0, t))
  return x * x * x
}

function hash(n: number): number {
  const s = Math.sin(n * 127.1) * 43758.5453
  return s - Math.floor(s)
}

function noise2(x: number, y: number): number {
  const i = Math.floor(x)
  const j = Math.floor(y)
  const fx = x - i
  const fy = y - j
  const a = hash(i + j * 57)
  const b = hash(i + 1 + j * 57)
  const c = hash(i + (j + 1) * 57)
  const d = hash(i + 1 + (j + 1) * 57)
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  return (
    a * (1 - ux) * (1 - uy) +
    b * ux * (1 - uy) +
    c * (1 - ux) * uy +
    d * ux * uy
  )
}

export function createCrumpleScene({
  canvas,
}: CrumpleSceneOptions): CrumpleSceneApi {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(getSafePixelRatio(2))
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40)
  camera.position.set(0, 0.05, 3.6)

  const ambient = new THREE.AmbientLight(0xffffff, 1.05)
  scene.add(ambient)

  const key = new THREE.DirectionalLight(0xffffff, 0.45)
  key.position.set(0.5, 1.6, 2.2)
  scene.add(key)

  let paperW = 1.45
  let paperH = 1.95
  const segments = 64
  let geometry = new THREE.PlaneGeometry(paperW, paperH, segments, segments)
  let position = geometry.attributes.position as THREE.BufferAttribute
  let original = new Float32Array(position.array.length)
  original.set(position.array as Float32Array)

  let crumpled = new Float32Array(position.array.length)
  const ballRadius = 0.26

  const rebuildTargets = () => {
    for (let i = 0; i < position.count; i++) {
      const ix = i * 3
      const x = original[ix]
      const y = original[ix + 1]
      const nx = x / (paperW * 0.5)
      const ny = y / (paperH * 0.5)

      const theta = (nx * 0.5 + 0.5) * Math.PI * 2
      const phi = (ny * 0.5 + 0.5) * Math.PI

      const n1 = noise2(nx * 3.2 + 2.1, ny * 3.2 + 0.7)
      const n2 = noise2(nx * 7.1 - 1.3, ny * 6.4 + 4.2)
      const n3 = noise2(nx * 12.0 + 0.4, ny * 11.0 - 2.8)
      const wrinkle = (n1 * 0.55 + n2 * 0.3 + n3 * 0.15 - 0.5) * 0.15

      const r = ballRadius + wrinkle
      crumpled[ix] = r * Math.sin(phi) * Math.cos(theta)
      crumpled[ix + 1] = r * Math.cos(phi)
      crumpled[ix + 2] = r * Math.sin(phi) * Math.sin(theta) + wrinkle * 0.35
    }
  }

  rebuildTargets()

  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.78,
    metalness: 0.02,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 1,
    map: null,
  })

  const paper = new THREE.Mesh(geometry, material)
  paper.rotation.x = -0.02
  scene.add(paper)

  let progress = 0
  let raf = 0
  let disposed = false
  let texture: THREE.CanvasTexture | THREE.Texture | null = null

  const applyMorph = () => {
    const crumple = easeInOutCubic(Math.min(1, progress / 0.5))
    const fall = easeInCubic(Math.min(1, Math.max(0, (progress - 0.42) / 0.42)))
    const fade = Math.min(1, Math.max(0, (progress - 0.7) / 0.3))
    const spin = crumple * Math.PI * 1.2 + fall * Math.PI * 2.4

    for (let i = 0; i < position.count; i++) {
      const ix = i * 3
      const ox = original[ix]
      const oy = original[ix + 1]
      const oz = original[ix + 2]
      const cx = crumpled[ix]
      const cy = crumpled[ix + 1]
      const cz = crumpled[ix + 2]

      const n = noise2(ox * 4.2, oy * 4.2)
      const midZ = (n - 0.5) * 0.2 * crumple
      const pull = 1 - crumple * 0.12

      position.array[ix] = ox * pull * (1 - crumple) + cx * crumple
      position.array[ix + 1] =
        oy * pull * (1 - crumple) + cy * crumple - fall * 3.6
      position.array[ix + 2] =
        oz * (1 - crumple) + midZ * (1 - crumple) + cz * crumple
    }

    position.needsUpdate = true
    geometry.computeVertexNormals()

    paper.rotation.z = spin * 0.4
    paper.rotation.y = spin * 0.25
    paper.rotation.x = -0.02 - crumple * 0.4 + fall * 0.55
    material.opacity = 1 - fade
    paper.visible = fade < 0.98
  }

  const render = () => {
    if (disposed) return
    applyMorph()
    renderer.render(scene, camera)
  }

  const setSize = (width: number, height: number) => {
    if (width <= 0 || height <= 0) return
    renderer.setPixelRatio(getSafePixelRatio(2))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    render()
  }

  const setPaperAspect = (aspect: number) => {
    const safe = Math.max(0.45, Math.min(1.2, aspect))
    paperW = 1.55
    paperH = paperW / safe

    geometry.dispose()
    geometry = new THREE.PlaneGeometry(paperW, paperH, segments, segments)
    position = geometry.attributes.position as THREE.BufferAttribute
    original = new Float32Array(position.array.length)
    original.set(position.array as Float32Array)
    crumpled = new Float32Array(position.array.length)
    rebuildTargets()
    paper.geometry = geometry
    render()
  }

  const setPaperTexture = (source: HTMLCanvasElement | HTMLImageElement) => {
    if (texture) {
      texture.dispose()
      texture = null
    }

    if (source instanceof HTMLCanvasElement) {
      texture = new THREE.CanvasTexture(source)
    } else {
      texture = new THREE.Texture(source)
      texture.needsUpdate = true
    }

    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    material.map = texture
    material.needsUpdate = true
    render()
  }

  const setProgress = (next: number) => {
    progress = Math.min(1, Math.max(0, next))
    if (!raf) {
      raf = requestAnimationFrame(() => {
        raf = 0
        render()
      })
    }
  }

  const dispose = () => {
    disposed = true
    if (raf) cancelAnimationFrame(raf)
    geometry.dispose()
    material.dispose()
    texture?.dispose()
    renderer.dispose()
  }

  render()

  return { setSize, setProgress, setPaperTexture, setPaperAspect, dispose }
}
