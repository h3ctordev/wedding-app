<script setup lang="ts">
import TimelineDot from './TimelineDot.vue'
import { getTimelineIcon } from '@/utils/timeline'

defineProps<{
  time: string
  title: string
  description: string
  position: 'left' | 'right'
}>()
</script>

<template>
  <div 
    class="relative group md:grid md:grid-cols-2 gap-6 items-center"
    :class="position === 'right' ? 'md:text-left' : 'md:text-right'"
  >
    <!-- Timeline Dot -->
    <TimelineDot :icon="getTimelineIcon(title)" />

    <!-- Content -->
    <div 
      class="transition-all duration-300 group-hover:transform group-hover:scale-[1.02] p-4"
      :class="[
        position === 'right' ? 'md:col-start-2' : 'md:col-start-1',
        'relative z-10'
      ]"
    >
      <!-- Time -->
      <div 
        class="flex items-center mb-2 text-pink-600"
        :class="position === 'right' ? 'justify-start' : 'md:justify-end'"
      >
        <span class="text-2xl font-script">{{ time }}</span>
      </div>

      <!-- Title & Description -->
      <div>
        <h3 class="text-xl font-serif font-medium mb-1 text-gray-800">{{ title }}</h3>
        <p class="text-gray-600 font-serif leading-relaxed">{{ description }}</p>
      </div>

      <!-- Decorative Line -->
      <div 
        class="mt-3 w-16 h-0.5 bg-gradient-to-r from-transparent via-pink-200 to-transparent"
        :class="position === 'right' ? 'ml-0' : 'md:ml-auto'"
      ></div>
    </div>
  </div>
</template>