<script setup>
import gsap from 'gsap'
import { onMounted } from 'vue'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  gsap.from('.how-it-works__header', {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.how-it-works__header',
      start: 'top center',
      markers: true,
    },
  })

  gsap.to('.steps__progress', {
    height: '100%',
    ease: 'none',
    scrollTrigger: {
      trigger: '.steps',
      start: 'top center',
      end: 'bottom center',
      scrub: true,
      markers: true,
    },
  })

  gsap.utils.toArray('.step').forEach((step) => {
    gsap.fromTo(
      step,
      {
        x: 80,
        opacity: 0.25,
        scale: 0.95,
      },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: step,
          start: 'top center',
          end: 'center center',
          scrub: true,
          markers: true,
        },
      }
    )
  })
})
</script>

<template>
  <section class="how-it-works">

    <div class="how-it-works__header">
      <span class="how-it-works__eyebrow">
        CÓMO FUNCIONA
      </span>

      <h2>
        Consulta tu expediente
        <span>en pocos pasos.</span>
      </h2>

      <p>
        Solo necesitas tu número de expediente y los apellidos
        de las partes involucradas.
      </p>
    </div>

    <div class="steps">

      <div class="steps__line">
        <div class="steps__progress"></div>
      </div>

      <article class="step">
        <span class="step__number">01</span>

        <div class="step__content">
          <h3>Ubica tu expediente</h3>
          <p>
            Encuentra el número de expediente de tu caso.
          </p>
        </div>
      </article>

      <article class="step">
        <span class="step__number">02</span>

        <div class="step__content">
          <h3>Ingresa las partes</h3>
          <p>
            Introduce los apellidos de las partes involucradas.
          </p>
        </div>
      </article>

      <article class="step">
        <span class="step__number">03</span>

        <div class="step__content">
          <h3>Accede a la información</h3>
          <p>
            Asistnt consulta la información disponible de tu expediente.
          </p>
        </div>
      </article>

      <article class="step">
        <span class="step__number">04</span>

        <div class="step__content">
          <h3>Elige qué necesitas</h3>
          <p>
            Consulta el estado, documentos, notificaciones o próximas
            actuaciones.
          </p>
        </div>
      </article>

    </div>

  </section>
</template>
<style lang="scss" src="./styles/how-it-works.scss"></style>