<script setup lang="ts">
import Timeline from "../timeline/Timeline.vue";

defineProps<{
  schedule: Array<{
    time: string;
    title: string;
    description: string;
    icon?: string;
  }>;
}>();
</script>

<template>
  <section class="py-12 bg-background-50 relative overflow-hidden">
    <div class="max-w-4xl mx-auto px-4 w-3/5">
      <h2 class="text-4xl font-script text-center mb-12 text-gray-800">
        Itinerario
      </h2>

      <!-- Timeline -->
      <Timeline :items="schedule" />
    </div>

    <!-- Decorative Elements -->
    <div class="absolute top-0 left-0 w-48 h-48 opacity-20 -z-10">
      <img src="/images/floral-corner-1.svg" alt="" class="w-full h-full" />
    </div>
    <div
      class="absolute bottom-0 right-0 w-48 h-48 opacity-20 rotate-180 -z-10"
    >
      <img src="/images/floral-corner-1.svg" alt="" class="w-full h-full" />
    </div>
  </section>
</template>

<style scoped>
.font-script {
  font-family: "Great Vibes", cursive;
}
</style>
