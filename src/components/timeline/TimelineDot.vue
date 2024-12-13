<script setup lang="ts">
defineProps<{
  icon: string
}>()
</script>

<template>
  <div 
    class="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
  >
    <div class="w-12 h-12 rounded-full bg-gradient-to-br from-pink-100 to-pink-200 border-4 border-white shadow-md flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
      <svg 
        class="w-5 h-5 text-pink-500" 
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