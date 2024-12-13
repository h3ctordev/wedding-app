<script setup lang="ts">
import { computed } from 'vue'
import type { Location } from '@/types/location'
import { useMapStore } from '@/stores/map'

const props = defineProps<{
  location: Location
  alt: string
}>()

const mapStore = useMapStore()

const staticMapUrl = computed(() => {
  return mapStore.getStaticMapUrl(props.location.coordinates.lat, props.location.coordinates.lng)
})
</script>

<template>
  <img
    :src="staticMapUrl"
    :alt="alt"
    class="w-full h-full object-cover"
    crossorigin="anonymous"
    loading="lazy"
    fetchpriority="low"
    referrerpolicy="no-referrer-when-downgrade"
  />
</template>