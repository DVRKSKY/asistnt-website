<script setup>
  import gsap from 'gsap'
  import { onMounted } from 'vue'
  import { ScrollTrigger } from 'gsap/ScrollTrigger'

  gsap.registerPlugin(ScrollTrigger)

  onMounted(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: '.benefits',
        start: 'top center',
        toggleActions: 'play none none reverse',
        markers: true,
      },
    })

    timeline
      .from('.benefits__header', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      })
      .from(
        '.benefit',
        {
          y: 60,
          opacity: 0,
          scale: 0.95,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.15,
        },
        '-=0.3'
      )
      .from(
        '.benefits__cta',
        {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.2'
      )
  })
</script>
<template>
  <section class="benefits">

    <div class="benefits__header">

      <span class="benefits__eyebrow">
        ¿POR QUÉ ASISTNT?
      </span>

      <h2>
        Información judicial
        <span>sin complicaciones.</span>
      </h2>

      <p>
        Todo lo que necesitas para mantenerte informado sobre tu expediente,
        desde un solo lugar.
      </p>

    </div>

    <div class="benefits__grid">

      <article class="benefit">

        <span class="benefit__number">
          01
        </span>

        <div class="benefit__icon">
          24/7
        </div>

        <h3>
          Disponible siempre
        </h3>

        <p>
          Consulta la información de tu expediente cuando lo necesites,
          sin depender de horarios de atención.
        </p>

      </article>

      <article class="benefit">

        <span class="benefit__number">
          02
        </span>

        <div class="benefit__icon">
          ⚡
        </div>

        <h3>
          Información inmediata
        </h3>

        <p>
          Obtén la información disponible de tu expediente directamente
          desde WhatsApp, sin procesos complicados.
        </p>

      </article>

      <article class="benefit">

        <span class="benefit__number">
          03
        </span>

        <div class="benefit__icon">
          ✓
        </div>

        <h3>
          Información confiable
        </h3>

        <p>
          La información se obtiene directamente de las fuentes oficiales
          del sistema judicial.
        </p>

      </article>

    </div>

    <div class="benefits__cta">

      <h3>
        ¿Listo para consultar tu expediente?
      </h3>

      <p>
        Empieza tu consulta de forma rápida y sencilla.
      </p>

      <button>
        Consultar mi expediente
        <span>→</span>
      </button>

    </div>

  </section>
</template>
<style lang="scss" src="./styles/benefits.scss"></style>