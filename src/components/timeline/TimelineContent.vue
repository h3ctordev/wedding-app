<script setup lang="ts">
defineProps<{
  time: string
  title: string
  description: string
  position: 'left' | 'right'
}>()
</script>

<template>
  <div 
    class="transition-all duration-300 group-hover:transform group-hover:scale-[1.02] p-4 bg-white/50 backdrop-blur-sm rounded-2xl shadow-sm border border-accent-100/20 w-full"
    :class="[
      position === 'right' ? 'md:col-start-2' : 'md:col-start-1',
      'relative'
    ]"
  >
    <!-- Time -->
    <div 
      class="flex items-center mb-2 text-accent-600 "
      :class="[
        'justify-start',
        position === 'right' ? '' : 'md:justify-end'
      ]"
    >
      <span class="text-xl font-script font-black">{{ time }}</span>
    </div>

    <!-- Title & Description -->
    <div :class="[
      'text-left',
      position === 'right' ? '' : 'md:text-right'
    ]">
      <h3 class="text-lg font-serif font-medium mb-1 text-gray-800">{{ title }}</h3>
      <p class="text-gray-600 font-serif leading-relaxed text-sm">{{ description }}</p>
    </div>

    <!-- Decorative Line -->
    <div 
      class="mt-3 w-12 h-0.5 bg-gradient-to-r from-transparent via-accent-200 to-transparent opacity-50"
      :class="[
        'ml-0',
        position === 'right' ? '' : 'md:ml-auto'
      ]"
    ></div>
  </div>
</template>