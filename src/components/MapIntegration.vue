<script setup lang="ts">
import type { Location } from "@/types/location";
import MapEmbed from "./map/MapEmbed.vue";
import LocationDetails from "./map/LocationDetails.vue";

defineProps<{
  location: Location;
}>();
</script>

<template>
  <div class="space-y-6">
    <MapEmbed :location="location" />
    <LocationDetails :location="location" />
  </div>
</template>
