<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import guestsData from '../mockups/guests-data.json'

const router = useRouter()
const secretCode = ref('')
const error = ref('')
const isLoading = ref(false)

const validateCode = async () => {
  isLoading.value = true
  error.value = ''
  
  try {
    const code = secretCode.value.toUpperCase()
    const guestInfo = guestsData.secretCodes[code as keyof typeof guestsData.secretCodes]
    
    if (guestInfo) {
      await router.push(`/invitacion/${code}`)
    } else {
      error.value = 'Código no válido. Por favor, verifica e intenta nuevamente.'
    }
  } catch (e) {
    error.value = 'Ha ocurrido un error. Por favor, intenta nuevamente.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center px-4">
    <div class="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
      <h2 class="text-3xl font-serif text-center mb-6">Ingresa tu código</h2>
      <p class="text-gray-600 text-center mb-8">
        Introduce el código que recibiste en tu invitación para acceder a los detalles del evento
      </p>
      
      <form @submit.prevent="validateCode" class="space-y-6">
        <div>
          <input
            v-model="secretCode"
            type="text"
            placeholder="Código de invitación"
            class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-200 focus:border-pink-400 outline-none transition-colors"
            :class="{ 'border-red-300': error }"
          />
          <p v-if="error" class="mt-2 text-red-600 text-sm">{{ error }}</p>
        </div>
        
        <button
          type="submit"
          :disabled="isLoading || !secretCode"
          class="w-full bg-pink-500 text-white py-3 rounded-lg font-medium hover:bg-pink-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ isLoading ? 'Verificando...' : 'Continuar' }}
        </button>
      </form>
    </div>
  </div>
</template>