<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import LanguageSwitcher from '../../components/LanguageSwitcher.vue'

export type NavSectionId =
  | 'inicio'
  | 'confianza'
  | 'testimonios'
  | 'asistnt-whatsapp'

const props = defineProps<{
  lightOn?: boolean
}>()

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

const menuOpen = ref(false)
const activeId = ref<NavSectionId>('inicio')
const menuButtonRef = useTemplateRef<HTMLButtonElement>('menuButtonRef')
const closeButtonRef = useTemplateRef<HTMLButtonElement>('closeButtonRef')

const sections = computed(() => {
  const all = [
    { id: 'inicio' as const, labelKey: 'nav.home', hash: '#inicio' },
    { id: 'confianza' as const, labelKey: 'nav.benefits', hash: '#confianza' },
    { id: 'testimonios' as const, labelKey: 'nav.testimonials', hash: '#testimonios' },
    {
      id: 'asistnt-whatsapp' as const,
      labelKey: 'nav.whatsapp',
      hash: '#asistnt-whatsapp',
    },
  ]

  if (props.lightOn || route.path !== '/') return all
  return all.filter((item) => item.id === 'inicio')
})

let observer: IntersectionObserver | null = null

const closeMenu = () => {
  menuOpen.value = false
  void nextTick(() => menuButtonRef.value?.focus())
}

const openMenu = () => {
  menuOpen.value = true
  void nextTick(() => closeButtonRef.value?.focus())
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && menuOpen.value) {
    event.preventDefault()
    closeMenu()
  }
}

const goToSection = async (hash: string, id: NavSectionId) => {
  closeMenu()
  activeId.value = id

  if (route.path !== '/') {
    await router.push({ path: '/', hash })
    return
  }

  const el = document.querySelector(hash)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else {
    window.location.hash = hash
  }
}

const goTerms = async () => {
  closeMenu()
  await router.push('/terminos')
}

const syncObserver = () => {
  observer?.disconnect()
  observer = null

  if (!props.lightOn || route.path !== '/') return

  const ids: NavSectionId[] = [
    'inicio',
    'confianza',
    'testimonios',
    'asistnt-whatsapp',
  ]

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

      const top = visible[0]
      if (!top?.target.id) return
      activeId.value = top.target.id as NavSectionId
    },
    {
      root: null,
      rootMargin: '-28% 0px -48% 0px',
      threshold: [0.08, 0.2, 0.4],
    },
  )

  for (const id of ids) {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  }
}

watch(
  () => [props.lightOn, route.path] as const,
  async () => {
    if (route.path !== '/') {
      activeId.value = 'inicio'
      return
    }
    await new Promise((r) => requestAnimationFrame(() => r(null)))
    syncObserver()
  },
  { immediate: true },
)

watch(menuOpen, (open) => {
  document.documentElement.classList.toggle('menu-open', open)
})

onMounted(() => {
  syncObserver()
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  document.documentElement.classList.remove('menu-open')
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header
    class="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5"
  >
    <div
      class="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/12 bg-black/45 px-3 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:px-4"
    >
      <button
        type="button"
        class="shrink-0 px-1.5 text-[0.95rem] font-semibold tracking-tight text-white"
        @click="goToSection('#inicio', 'inicio')"
      >
        {{ t('common.brand') }}
      </button>

      <nav
        class="hidden min-w-0 flex-1 items-center justify-center gap-1 md:flex"
        :aria-label="t('nav.aria')"
      >
        <button
          v-for="item in sections"
          :key="item.id"
          type="button"
          class="rounded-full px-3 py-1.5 text-[0.82rem] tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-soft)]"
          :class="
            activeId === item.id
              ? 'nav-active text-white'
              : 'font-[inherit] text-white/55 hover:text-white/85'
          "
          @click="goToSection(item.hash, item.id)"
        >
          {{ t(item.labelKey) }}
        </button>
        <button
          type="button"
          class="rounded-full px-3 py-1.5 text-[0.82rem] tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-soft)]"
          :class="
            route.path === '/terminos'
              ? 'nav-active text-white'
              : 'text-white/55 hover:text-white/85'
          "
          @click="goTerms"
        >
          {{ t('nav.terms') }}
        </button>
      </nav>

      <div class="flex items-center gap-2">
        <LanguageSwitcher />

        <button
          ref="menuButtonRef"
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-full md:hidden"
          :aria-label="t('common.openMenu')"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav-dialog"
          @click="openMenu"
        >
          <span class="flex w-5 flex-col gap-1.5">
            <span class="h-px w-full bg-white" />
            <span class="h-px w-full bg-white" />
          </span>
        </button>
      </div>
    </div>
  </header>

  <Teleport to="body">
    <div
      v-if="menuOpen"
      id="mobile-nav-dialog"
      class="fixed inset-0 z-[80] md:hidden"
      role="dialog"
      aria-modal="true"
      :aria-label="t('nav.menuTitle')"
    >
      <button
        type="button"
        class="absolute inset-0 bg-black/75 backdrop-blur-sm"
        :aria-label="t('nav.closeMenu')"
        @click="closeMenu"
      />

      <div
        class="absolute inset-x-4 top-[4.75rem] overflow-hidden rounded-[1.5rem] border border-white/14 bg-[#111]/95 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl"
      >
        <div
          class="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.1] via-white/[0.04] to-transparent"
          aria-hidden="true"
        />

        <div class="relative z-10 flex items-center justify-between px-5 pt-5 pb-2">
          <p class="text-[0.78rem] font-medium tracking-[0.18em] text-white/45 uppercase">
            {{ t('nav.menuTitle') }}
          </p>
          <button
            ref="closeButtonRef"
            type="button"
            class="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/70"
            :aria-label="t('nav.closeMenu')"
            @click="closeMenu"
          >
            <span class="relative block size-3.5" aria-hidden="true">
              <span class="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 rotate-45 bg-white" />
              <span class="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 -rotate-45 bg-white" />
            </span>
          </button>
        </div>

        <nav class="relative z-10 flex flex-col gap-1 px-3 pb-4" :aria-label="t('nav.aria')">
          <button
            v-for="item in sections"
            :key="item.id"
            type="button"
            class="rounded-2xl px-4 py-3.5 text-left text-[1.45rem] leading-none transition-colors"
            :class="
              activeId === item.id
                ? 'nav-active bg-white/[0.06] text-white'
                : 'text-white/55'
            "
            @click="goToSection(item.hash, item.id)"
          >
            {{ t(item.labelKey) }}
          </button>
          <button
            type="button"
            class="rounded-2xl px-4 py-3.5 text-left text-[1.45rem] leading-none transition-colors"
            :class="
              route.path === '/terminos'
                ? 'nav-active bg-white/[0.06] text-white'
                : 'text-white/55'
            "
            @click="goTerms"
          >
            {{ t('nav.terms') }}
          </button>
        </nav>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.nav-active {
  font-family: 'Fraunces', 'Georgia', serif;
  font-weight: 500;
  letter-spacing: -0.02em;
}
</style>
