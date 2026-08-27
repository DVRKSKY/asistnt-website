<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  title: String,
  description: String,
  price: Number,
  discount: Number,
  image: String,
})

const emit = defineEmits(['buy'])
const bought = ref(false)

const discountedPrice = computed(() => {
  return props.price - (props.price * props.discount) / 100
})

const handleClick = () => {
  if (bought.value) return
  bought.value = true
  emit('buy', discountedPrice.value)
}
</script>

<template>
  <div class="product-card-box">
    <div class="product-card">
      <img :src="image" :alt="title" />
      <h2>{{ title }}</h2>
      <p>{{ description }}</p>
      <p class="product-card__price">
        <s v-if="discount"> Precio normal: S/{{ price }}</s>
        <strong>Precio actual: S/ {{ discountedPrice }}</strong>
      </p>
      <p v-if="discount">{{ discount }}% off</p>
      <button
        type="button"
        :disabled="bought"
        @click="handleClick"
      >
        {{ bought ? 'Comprado' : 'Comprar' }}
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../styles/abstracts/mixins' as *;
@use '../styles/abstracts/variables' as *;

.product-card-box {
  @include flex-center;
  width: 100%;
  padding: 4rem 1.5rem;
}

.product-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 300px;
  padding: 20px;
  border: 1px solid $color-border;
  border-radius: 12px;
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.product-card__price {
  display: flex;
  align-items: center;
  gap: 0.75rem;

  s {
    opacity: 0.45;
  }
}

.product-card button {
  margin-top: 0.5rem;
  padding: 0.9rem 1.4rem;
  border: 0;
  border-radius: 999px;
  background: $color-primary;
  color: $color-background;
  font-weight: 600;
  cursor: pointer;
  transition:
    transform 0.25s ease,
    opacity 0.25s ease;
  &:hover:not(:disabled) {
    transform: translateY(-2px);
  }
  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
}
</style>
