<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import CountdownTimer from '../components/CountdownTimer.vue'
import weddingData from '../mockups/wedding-data.json'

const router = useRouter()

const goToSecretCode = () => {
  const element = document.getElementById('code-section')
  element?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <main class="min-h-screen">
    <!-- Hero Section -->
    <section class="relative h-screen flex items-center justify-center bg-cover bg-center" :style="{ backgroundImage: `url(${weddingData.couple.mainImage})` }">
      <div class="absolute inset-0 bg-black/40 z-10"></div>
      <div class="relative z-20 text-center text-white px-4">
        <h1 class="text-6xl md:text-8xl font-serif mb-6 font-playfair">
          {{ weddingData.couple.names }}
        </h1>
        <p class="text-xl md:text-2xl mb-12 font-light">
          {{ weddingData.couple.welcomeMessage }}
        </p>
        
        <!-- Countdown -->
        <div class="mb-12">
          <CountdownTimer :target-date="weddingData.event.date" />
        </div>

        <button 
          @click="goToSecretCode"
          class="bg-background/20 backdrop-blur-sm text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-background/30 transition-colors border border-background/50"
        >
          Confirmar Asistencia
        </button>
      </div>
    </section>

    <!-- Secret Code Section -->
    <section id="code-section" class="py-20 bg-background">
      <div class="max-w-md mx-auto px-4">
        <h2 class="text-3xl md:text-4xl font-playfair text-center mb-8">Confirma tu Asistencia</h2>
        <div class="bg-gray-50 p-8 rounded-lg shadow-lg">
          <p class="text-gray-600 text-center mb-8">
            Ingresa el código que recibiste en tu invitación para confirmar tu asistencia
          </p>
          <router-link
            to="/codigo"
            class="block w-full bg-accent-500 text-white text-center py-3 rounded-lg hover:bg-accent-600 transition-colors"
          >
            Ingresar Código
          </router-link>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.font-playfair {
  font-family: 'Playfair Display', serif;
}
</style>