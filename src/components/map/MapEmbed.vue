<script setup lang="ts">
import { computed, ref } from "vue";
import type { Location } from "@/types/location";
import { useMapStore } from "@/stores/map";
import StaticMap from "./StaticMap.vue";

const props = defineProps<{
  location: Location;
}>();

const mapStore = useMapStore();
const hasEmbedError = ref(false);

const embedUrl = computed(() => {
  return mapStore.getEmbedUrl(props.location.mapsCodePlus);
});

const handleMapError = (error) => {
  hasEmbedError.value = true;
  mapStore.handleMapError();
};
</script>

<template>
  <div class="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-md">
    <template v-if="!hasEmbedError">
      <iframe
        width="100%"
        height="100%"
        style="border: 0"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        :src="embedUrl"
        class="w-full"
        allow="fullscreen"
        crossorigin="anonymous"
        @error="handleMapError"
        fetchpriority="low"
      >
        <p>Tu navegador no soporta iframes.</p>
      </iframe>
    </template>

    <StaticMap v-else :location="location" :alt="`Mapa de ${location.name}`" />
  </div>
</template>
