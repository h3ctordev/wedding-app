<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import guestsData from '../mockups/guests-data.json'
import VueConfetti from 'vue-confetti-explosion'

const router = useRouter()
const route = useRoute()

const guestInfo = ref<any>(null)
const form = ref({
  willAttend: true,
  hasCompanion: false,
  companionName: '',
  dietaryRestrictions: '',
  additionalNotes: ''
})

const isSubmitting = ref(false)
const submitted = ref(false)
const showConfetti = ref(false)

onMounted(() => {
  const code = route.params.code as string
  const guest = guestsData.secretCodes[code as keyof typeof guestsData.secretCodes]
  
  if (!guest) {
    router.push('/codigo')
    return
  }
  
  guestInfo.value = guest
  form.value.hasCompanion = guest.hasCompanion
})

const handleSubmit = async () => {
  isSubmitting.value = true
  
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    submitted.value = true
    
    if (form.value.willAttend) {
      showConfetti.value = true
    }
  } catch (error) {
    console.error('Error submitting form:', error)
  } finally {
    isSubmitting.value = false
  }
}

const returnToInvitation = () => {
  router.push(`/invitacion/${route.params.code}`)
}
</script>

<template>
  <div v-if="guestInfo" class="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4">
    <div class="max-w-2xl mx-auto">
      <!-- Return Button -->
      <button
        @click="returnToInvitation"
        class="mb-6 inline-flex items-center text-gray-600 hover:text-pink-600 transition-colors group"
      >
        <svg 
          class="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Volver a la invitación
      </button>

      <div v-if="!submitted" class="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h2 class="text-4xl font-script text-center mb-2">Confirma tu Asistencia</h2>
        <p class="text-center text-gray-600 mb-8 font-serif italic">
          Tu presencia hará este día aún más especial
        </p>
        
        <form @submit.prevent="handleSubmit" class="space-y-8">
          <!-- Attendance -->
          <div class="bg-gray-50 p-6 rounded-xl">
            <label class="block text-gray-800 font-medium mb-4 text-center text-lg">
              ¿Nos acompañarás en este día tan especial?
            </label>
            <div class="flex justify-center gap-6">
              <label class="flex items-center space-x-3 cursor-pointer group">
                <input
                  type="radio"
                  v-model="form.willAttend"
                  :value="true"
                  class="form-radio text-pink-500 focus:ring-pink-400"
                />
                <span class="text-gray-700 group-hover:text-pink-600 transition-colors">
                  Sí, con mucha alegría
                </span>
              </label>
              <label class="flex items-center space-x-3 cursor-pointer group">
                <input
                  type="radio"
                  v-model="form.willAttend"
                  :value="false"
                  class="form-radio text-gray-400 focus:ring-gray-300"
                />
                <span class="text-gray-700 group-hover:text-gray-900 transition-colors">
                  Lo siento, no podré asistir
                </span>
              </label>
            </div>
          </div>

          <template v-if="form.willAttend">
            <!-- Companion -->
            <div v-if="guestInfo.hasCompanion" class="bg-gray-50 p-6 rounded-xl">
              <label class="block text-gray-800 font-medium mb-4 text-center text-lg">
                ¿Vendrás con acompañante?
              </label>
              <div class="flex justify-center gap-6">
                <label class="flex items-center space-x-3 cursor-pointer group">
                  <input
                    type="radio"
                    v-model="form.hasCompanion"
                    :value="true"
                    class="form-radio text-pink-500 focus:ring-pink-400"
                  />
                  <span class="text-gray-700 group-hover:text-pink-600 transition-colors">Sí</span>
                </label>
                <label class="flex items-center space-x-3 cursor-pointer group">
                  <input
                    type="radio"
                    v-model="form.hasCompanion"
                    :value="false"
                    class="form-radio text-gray-400 focus:ring-gray-300"
                  />
                  <span class="text-gray-700 group-hover:text-gray-900 transition-colors">No</span>
                </label>
              </div>
            </div>

            <!-- Companion Name -->
            <div v-if="form.hasCompanion" class="space-y-2">
              <label class="block text-gray-700 font-medium text-center">
                Nombre de tu acompañante
              </label>
              <input
                v-model="form.companionName"
                type="text"
                class="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-200 focus:border-pink-300 transition-colors"
                placeholder="Escribe el nombre de tu acompañante"
              />
            </div>

            <!-- Dietary Restrictions -->
            <div class="space-y-2">
              <label class="block text-gray-700 font-medium text-center">
                ¿Tienes alguna restricción alimentaria?
              </label>
              <textarea
                v-model="form.dietaryRestrictions"
                rows="3"
                class="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-200 focus:border-pink-300 transition-colors"
                placeholder="Cuéntanos si tienes alguna alergia o restricción alimentaria"
              ></textarea>
            </div>
          </template>

          <!-- Additional Notes -->
          <div class="space-y-2">
            <label class="block text-gray-700 font-medium text-center">
              Notas adicionales
            </label>
            <textarea
              v-model="form.additionalNotes"
              rows="3"
              class="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-200 focus:border-pink-300 transition-colors"
              placeholder="¿Algo más que debamos saber?"
            ></textarea>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="isSubmitting"
            class="w-full bg-gradient-to-r from-pink-400 to-pink-500 text-white py-4 rounded-xl font-medium hover:from-pink-500 hover:to-pink-600 transition-colors disabled:opacity-50 transform hover:scale-[1.02] transition-transform duration-200 shadow-md hover:shadow-lg"
          >
            <span v-if="isSubmitting" class="flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Enviando...
            </span>
            <span v-else>
              Confirmar Asistencia
            </span>
          </button>
        </form>
      </div>

      <!-- Success Message -->
      <div v-else class="bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100">
        <VueConfetti v-if="showConfetti" />
        <div class="text-7xl mb-6">{{ form.willAttend ? '🎉' : '💌' }}</div>
        <h2 class="text-4xl font-script mb-4">¡Gracias por confirmar!</h2>
        <p class="text-gray-600 mb-8 font-serif text-lg">
          {{ form.willAttend 
            ? '¡Nos llena de alegría saber que nos acompañarás en este día tan especial!' 
            : 'Lamentamos que no puedas acompañarnos. ¡Te tendremos presente en nuestro día especial!' }}
        </p>
        <div class="space-x-4">
          <router-link
            :to="`/invitacion/${route.params.code}`"
            class="inline-block bg-gradient-to-r from-pink-400 to-pink-500 text-white px-8 py-3 rounded-xl hover:from-pink-500 hover:to-pink-600 transition-colors transform hover:scale-[1.02] transition-transform duration-200 shadow-md hover:shadow-lg"
          >
            Volver a la invitación
          </router-link>
          <router-link
            to="/"
            class="inline-block bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 px-8 py-3 rounded-xl hover:from-gray-200 hover:to-gray-300 transition-colors transform hover:scale-[1.02] transition-transform duration-200 shadow-md hover:shadow-lg"
          >
            Ir al inicio
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.font-script {
  font-family: 'Great Vibes', cursive;
}
</style>