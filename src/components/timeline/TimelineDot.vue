<script setup lang="ts">
defineProps<{
  icon: string
  isFirst: boolean
  isLast: boolean
}>()
</script>

<template>
  <div 
    class="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
  >
    <!-- Dot Container -->
    <div 
      class="relative w-10 h-10 rounded-full bg-gradient-to-br from-accent-100 to-accent-200 border-[3px] border-white shadow-md flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
      :class="{
        'before:absolute before:w-1 before:bg-accent-200 before:left-1/2 before:-translate-x-1/2': isFirst || isLast,
        'before:-top-8 before:h-8': isFirst,
        'before:-bottom-8 before:h-8': isLast
      }"
    >
      <!-- Icon -->
      <svg 
        class="w-4 h-4 text-accent-600 transition-transform duration-300 group-hover:scale-110" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
      >
        <path 
          stroke-linecap="round" 
          stroke-linejoin="round" 
          stroke-width="2" 
          :d="icon" 
        />
      </svg>
    </div>
  </div>
</template>