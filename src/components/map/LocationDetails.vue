<script setup lang="ts">
import { computed } from 'vue'
import type { Location } from '@/types/location'
import { useMapStore } from '@/stores/map'

const props = defineProps<{
  location: Location
}>()

const mapStore = useMapStore()

const directionsUrl = computed(() => {
  return props.location.mapsUrl || mapStore.getDirectionsUrl(
    props.location.coordinates.lat,
    props.location.coordinates.lng,
    props.location.name
  )
})

const openDirections = () => {
  window.open(directionsUrl.value, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <div class="text-center space-y-2">
    <h3 class="text-lg font-medium text-gray-900">{{ location.name }}</h3>
    <p class="text-gray-600">{{ location.address }}</p>
    <button
      @click="openDirections"
      class="inline-flex items-center px-6 py-2 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 transform hover:scale-[1.02] transition-all duration-200"
      type="button"
      rel="noopener noreferrer"
    >
      <svg class="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path 
          stroke-linecap="round" 
          stroke-linejoin="round" 
          stroke-width="2" 
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path 
          stroke-linecap="round" 
          stroke-linejoin="round" 
          stroke-width="2" 
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
      Cómo llegar
    </button>
  </div>
</template>