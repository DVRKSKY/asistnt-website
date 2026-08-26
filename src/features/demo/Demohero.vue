<script setup>
  import gsap from 'gsap'
  import { onMounted } from 'vue'

  onMounted(() => {
    const timeline = gsap.timeline()

    timeline
      .from('.hero__animate', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        stagger: 0.15,
      })
      .from('.chat', {
        y: 50,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: 'power3.out',
      }, '-=0.4')
  })
</script>

<template>
  <section class="hero">
    <div class="hero__content">
      <span class="hero__eyebrow  hero__animate">ASISTNT · CONSULTA JUDICIAL</span>

      <h1 class="hero__title  hero__animate">
        Tu expediente.
        <span>Sin complicaciones.</span>
      </h1>

      <p class="hero__description hero__animate">
        Consulta el estado de tu expediente judicial directamente desde
        WhatsApp, de forma rápida y sencilla.
      </p>

      <button class="hero__cta hero__animate">
        Consultar mi expediente
      </button>
    </div>

    <div class="hero__visual">
      <div class="chat">
        <div class="chat__header">
          <div class="chat__avatar">A</div>

          <div>
            <strong>Asistnt</strong>
            <span>Asistente judicial</span>
          </div>

          <span class="chat__status"></span>
        </div>

        <div class="chat__body">
          <div class="message message--bot">
            Hola 👋
            <br />
            ¿Qué deseas consultar?
          </div>

          <div class="message message--user">
            Estado de mi expediente
          </div>

          <div class="message message--bot">
            Claro. Selecciona una opción:
          </div>

          <div class="chat__options">
            <button>Estado del expediente</button>
            <button>Documentos</button>
            <button>Notificaciones</button>
            <button>Próxima audiencia</button>
          </div>
        </div>

        <div class="chat__input">
          <span>Escribe un mensaje...</span>
          <button>→</button>
        </div>
      </div>
    </div>
  </section>
</template>
<style lang="scss" src="./styles/hero.scss"></style>