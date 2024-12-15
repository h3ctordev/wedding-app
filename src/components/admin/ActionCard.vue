<script setup lang="ts">
defineProps<{
  title: string
  description: string
  to: string
}>()
</script>

<template>
  <router-link
    :to="to"
    class="relative rounded-2xl bg-white/80 backdrop-blur-sm px-6 py-5 shadow-sm border border-accent-100 flex items-center space-x-3 hover:border-accent-200 transition-all duration-200 transform hover:scale-[1.02]"
  >
    <div class="flex-1 min-w-0">
      <span class="absolute inset-0" aria-hidden="true"></span>
      <p class="text-lg font-serif text-accent-600">
        {{ title }}
      </p>
      <p class="text-sm text-gray-500">
        {{ description }}
      </p>
    </div>
  </router-link>
</template>