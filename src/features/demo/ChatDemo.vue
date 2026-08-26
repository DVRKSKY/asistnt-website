<script setup>
import gsap from 'gsap'
import { computed, onMounted, ref } from 'vue'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const activeOption = ref(0)

const options = [
  {
    id: '01',
    title: 'Descargar documentos',
    description: 'Accede a las resoluciones y documentos disponibles.',
    detailTitle: 'Tus documentos, a la mano',
    detail:
      'Consulta y descarga las resoluciones y documentos disponibles de tu expediente sin tener que navegar por sistemas complejos.',
    items: [
      'Resoluciones disponibles',
      'Documentos del expediente',
      'Descarga directa',
    ],
  },
  {
    id: '02',
    title: 'Información del caso',
    description: 'Consulta el estado y los últimos movimientos.',
    detailTitle: 'Conoce el estado de tu caso',
    detail:
      'Obtén una vista clara del estado actual de tu expediente y revisa los últimos movimientos registrados.',
    items: [
      'Estado actual',
      'Últimos movimientos',
      'Fechas relevantes',
    ],
  },
  {
    id: '03',
    title: 'Involucrados',
    description: 'Revisa quiénes forman parte del expediente.',
    detailTitle: 'Identifica a los involucrados',
    detail:
      'Consulta de manera sencilla las personas y partes que aparecen registradas dentro del expediente.',
    items: [
      'Partes del proceso',
      'Demandante y demandado',
      'Información disponible',
    ],
  },
  {
    id: '04',
    title: 'Notificaciones',
    description: 'Consulta las novedades de tu expediente.',
    detailTitle: 'No te pierdas ninguna novedad',
    detail:
      'Revisa las notificaciones y actuaciones registradas para mantenerte informado sobre los cambios de tu expediente.',
    items: [
      'Nuevas notificaciones',
      'Actuaciones registradas',
      'Fechas importantes',
    ],
  },
]

const selectedOption = computed(() => options[activeOption.value])

const selectOption = (index) => {
  if (index === activeOption.value) return

  const panel = document.querySelector('.chat-demo__detail')

  gsap.to(panel, {
    opacity: 0,
    x: 20,
    duration: 0.2,
    ease: 'power2.in',
    onComplete: () => {
      activeOption.value = index

      gsap.fromTo(
        panel,
        {
          opacity: 0,
          x: -20,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          ease: 'power2.out',
        }
      )
    },
  })
}

onMounted(() => {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: '.chat-demo',
      start: 'top center',
      toggleActions: 'play none none reverse',
      markers: true,
    },
  })

  timeline
    .from('.chat-demo__window', {
      y: 50,
      opacity: 0,
      scale: 0.97,
      duration: 0.8,
      ease: 'power3.out',
    })
    .from(
      '.chat-demo__header',
      {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
      },
      '-=0.4'
    )
    .from(
      '.chat-demo__message',
      {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.15,
      },
      '-=0.2'
    )
    .from(
      '.chat-demo__option',
      {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.1,
      },
      '-=0.2'
    )
})
</script>

<template>
  <section class="chat-demo">

    <div class="chat-demo__content">

      <div class="chat-demo__window">

        <div class="chat-demo__header">
          <div class="chat-demo__avatar">
            A
          </div>

          <div>
            <strong>Asistnt</strong>
            <span>Tu expediente, a la mano</span>
          </div>

          <div class="chat-demo__status"></div>
        </div>

        <div class="chat-demo__body">

          <div class="chat-demo__message">
            Hola 👋
            <br />
            ¿Qué deseas consultar?
          </div>

          <div class="chat-demo__message">
            Tengo la información de tu expediente lista.
          </div>

          <div class="chat-demo__options">

            <button
              v-for="(option, index) in options"
              :key="option.id"
              class="chat-demo__option"
              :class="{ 'chat-demo__option--active': activeOption === index }"
              @click="selectOption(index)"
            >
              <span class="chat-demo__icon">
                {{ option.id }}
              </span>

              <span class="chat-demo__option-content">
                <strong>{{ option.title }}</strong>
                <small>{{ option.description }}</small>
              </span>

              <span class="chat-demo__arrow">
                →
              </span>
            </button>

          </div>

        </div>

        <div class="chat-demo__input">
          <span>Selecciona una opción para continuar...</span>
        </div>

      </div>

      <div class="chat-demo__detail">

        <span class="chat-demo__detail-label">
          {{ selectedOption.id }}
        </span>

        <h2>
          {{ selectedOption.detailTitle }}
        </h2>

        <p>
          {{ selectedOption.detail }}
        </p>

        <ul>
          <li
            v-for="item in selectedOption.items"
            :key="item"
          >
            <span>✓</span>
            {{ item }}
          </li>
        </ul>

      </div>

    </div>

  </section>
</template>
<style lang="scss" src="./styles/chat-demo.scss"></style>