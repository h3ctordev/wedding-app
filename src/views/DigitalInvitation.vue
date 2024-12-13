<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Header from '../components/invitation/Header.vue'
import EventDetails from '../components/invitation/EventDetails.vue'
import Schedule from '../components/invitation/Schedule.vue'
import DressCode from '../components/invitation/DressCode.vue'
import Accommodation from '../components/invitation/Accommodation.vue'
import GiftRegistry from '../components/invitation/GiftRegistry.vue'
import weddingData from '../mockups/wedding-data.json'
import guestsData from '../mockups/guests-data.json'

const router = useRouter()
const route = useRoute()
const guestInfo = ref<any>(null)
const activeSection = ref('welcome')

const sections = [
  { id: 'welcome', name: 'Bienvenida', icon: 'M12 6v6m0 0v6m0-6h6m-6 0H6' },
  { id: 'details', name: 'Detalles', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { id: 'schedule', name: 'Itinerario', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
  { id: 'dress-code', name: 'Vestimenta', icon: 'M21 15.5458C20.4771 15.5458 19.9542 15.6972 19.4313 16C18.3854 16.6056 17.3396 17.2113 16.2938 17.8169C15.2479 18.4225 14.2021 19.0282 13.1563 19.6338C12.1104 20.2394 11.0646 20.8451 10.0188 21.4507C9.49583 21.7535 8.97292 21.9049 8.45 21.9049C7.92708 21.9049 7.40417 21.7535 6.88125 21.4507C5.83542 20.8451 4.78958 20.2394 3.74375 19.6338C2.69792 19.0282 1.65208 18.4225 0.606248 17.8169C0.0833316 17.5141 -0.177082 17.0599 -0.177082 16.4542C-0.177082 15.8486 0.0833316 15.3944 0.606248 15.0916L19.4313 4.33803C19.9542 4.03521 20.4771 3.88381 21 3.88381C21.5229 3.88381 22.0458 4.03521 22.5688 4.33803L41.3938 15.0916C41.9167 15.3944 42.1771 15.8486 42.1771 16.4542C42.1771 17.0599 41.9167 17.5141 41.3938 17.8169C40.3479 18.4225 39.3021 19.0282 38.2563 19.6338C37.2104 20.2394 36.1646 20.8451 35.1188 21.4507C34.5958 21.7535 34.0729 21.9049 33.55 21.9049C33.0271 21.9049 32.5042 21.7535 31.9813 21.4507C30.9354 20.8451 29.8896 20.2394 28.8438 19.6338C27.7979 19.0282 26.7521 18.4225 25.7063 17.8169C24.6604 17.2113 23.6146 16.6056 22.5688 16C22.0458 15.6972 21.5229 15.5458 21 15.5458Z' },
  { id: 'accommodation', name: 'Hospedaje', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { id: 'gifts', name: 'Mesa de Regalos', icon: 'M20 7h-7m0 0V3m0 4v4m0-4H6m7 14H6m7 0h7m-7 0v-4' },
  { id: 'rsvp', name: 'Confirmación', icon: 'M5 13l4 4L19 7' }
]

onMounted(() => {
  const code = route.params.code as string
  const guest = guestsData.secretCodes[code]
  
  if (!guest) {
    router.push('/codigo')
    return
  }
  
  guestInfo.value = guest
})

const scrollToSection = (sectionId: string) => {
  activeSection.value = sectionId
  const element = document.getElementById(sectionId)
  element?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div v-if="guestInfo" class="min-h-screen bg-gradient-to-b from-gray-50 to-white">
    <!-- Navigation -->
    <nav class="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm z-50 shadow-sm">
      <div class="max-w-6xl mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <span class="text-xl font-playfair">{{ weddingData.couple.names }}</span>
          <div class="hidden md:flex space-x-4">
            <button
              v-for="section in sections"
              :key="section.id"
              @click="scrollToSection(section.id)"
              class="px-3 py-2 text-sm font-medium text-gray-700 hover:text-pink-600 transition-colors flex items-center space-x-2"
              :class="{ 'text-pink-600': activeSection === section.id }"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="section.icon" />
              </svg>
              <span>{{ section.name }}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Decorative Background Elements -->
    <div class="fixed inset-0 pointer-events-none z-100">
      <div class="absolute top-0 left-0 w-full h-full ">
        <img src="/images/floral-corner-1.svg" alt="" class="w-full h-full" />
      </div>
      <div class="absolute top-0 right-0 w-full h-full opacity-8 transform rotate-90">
        <img src="/images/floral-corner-1.svg" alt="" class="w-full h-full" />
      </div>
      <div class="absolute bottom-0 left-0 w-full h-full opacity-8 transform -rotate-90">
        <img src="/images/floral-corner-1.svg" alt="" class="w-full h-full" />
      </div>
      <div class="absolute bottom-0 right-0 w-full h-full opacity-8 transform rotate-180">
        <img src="/images/floral-corner-1.svg" alt="" class="w-full h-full" />
      </div>
    </div>

    <!-- Content Sections -->
    <div class="relative z-10">
      <!-- Header Section -->
      <section id="welcome">
        <Header
          :names="weddingData.couple.names"
          :date="weddingData.event.date"
          :welcome-message="weddingData.couple.welcomeMessage"
          :invitation-image="weddingData.couple.invitationImage"
        />
      </section>

      <!-- Event Details Section -->
      <section id="details">
        <EventDetails
          :ceremony="weddingData.event.ceremony"
          :reception="weddingData.event.reception"
        />
      </section>

      <!-- Schedule Section -->
      <section id="schedule">
        <Schedule :schedule="weddingData.event.schedule" />
      </section>

      <!-- Dress Code Section -->
      <section id="dress-code">
        <DressCode :dress-code="weddingData.event.dressCode" />
      </section>

      <!-- Accommodation Section -->
      <section id="accommodation">
        <Accommodation :hotels="weddingData.event.hotels" />
      </section>

      <!-- Gift Registry Section -->
      <section id="gifts">
        <GiftRegistry
          :registries="weddingData.event.giftRegistries"
          :bank-info="weddingData.event.bankInfo"
        />
      </section>

      <!-- RSVP Section -->
      <section id="rsvp" class="py-16 bg-white relative">
        <div class="max-w-4xl mx-auto px-4 text-center">
          <h2 class="text-3xl font-playfair mb-12">Confirma tu Asistencia</h2>
          <div class="bg-gray-50 p-8 rounded-lg shadow-lg max-w-md mx-auto">
            <router-link
              :to="`/confirmar/${route.params.code}`"
              class="block w-full bg-gradient-to-r from-pink-400 to-pink-500 text-white py-3 rounded-lg hover:from-pink-500 hover:to-pink-600 transition-colors transform hover:scale-[1.02] duration-200 shadow-md hover:shadow-lg"
            >
              Confirmar Asistencia
            </router-link>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.font-playfair {
  font-family: 'Playfair Display', serif;
}
</style>