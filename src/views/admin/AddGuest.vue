<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useGuestsStore } from '../../stores/guests'

const router = useRouter()
const guestsStore = useGuestsStore()

const form = ref({
  guestName: '',
  type: 'individual',
  maxGuests: 1,
})

const isSubmitting = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true
  
  try {
    guestsStore.addGuest({
      guestName: form.value.guestName,
      type: form.value.type,
      maxGuests: form.value.maxGuests,
      status: 'pending'
    })
    
    router.push('/admin/guests')
  } catch (error) {
    console.error('Error adding guest:', error)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <h1 class="text-2xl font-semibold text-gray-900">Agregar Invitado</h1>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700">
              Nombre del Invitado
            </label>
            <input
              v-model="form.guestName"
              type="text"
              required
              class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">
              Tipo de Invitado
            </label>
            <select
              v-model="form.type"
              class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500"
            >
              <option value="individual">Individual</option>
              <option value="family">Familia</option>
              <option value="friend">Amigo</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">
              Máximo de Invitados
            </label>
            <input
              v-model.number="form.maxGuests"
              type="number"
              min="1"
              required
              class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500"
            />
          </div>

          <div class="flex justify-end space-x-4">
            <router-link
              to="/admin/guests"
              class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Cancelar
            </router-link>
            <button
              type="submit"
              :disabled="isSubmitting"
              class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
            >
              {{ isSubmitting ? 'Guardando...' : 'Guardar' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>