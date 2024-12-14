<script setup lang="ts">
import TimelineItem from './TimelineItem.vue'
import type { TimelineEvent } from '@/types/timeline'

defineProps<{
  items: TimelineEvent[]
}>()
</script>

<template>
  <div class="relative max-w-3xl mx-auto">
    <!-- Vertical Line - Hidden on Mobile -->
    <div 
      class="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-accent-200 to-transparent transform -translate-x-1/2 hidden md:block"
      aria-hidden="true"
    ></div>

    <!-- Timeline Items -->
    <div class="space-y-4 md:space-y-8 relative">
      <TimelineItem
        v-for="(item, index) in items"
        :key="index"
        :time="item.time"
        :title="item.title"
        :description="item.description"
        :position="index % 2 === 0 ? 'right' : 'left'"
        :is-first="index === 0"
        :is-last="index === items.length - 1"
      />
    </div>
  </div>
</template>