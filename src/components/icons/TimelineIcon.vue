<script setup lang="ts">
defineProps<{
  path: string
  class?: string
}>()
</script>

<template>
  <svg 
    :class="class" 
    fill="none" 
    viewBox="0 0 20 20" 
    stroke="currentColor"
  >
    <path 
      stroke-linecap="round" 
      stroke-linejoin="round" 
      stroke-width="2" 
      :d="path" 
    />
  </svg>
</template>