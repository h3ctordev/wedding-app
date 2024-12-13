<script setup lang="ts">
import TimelineItem from './TimelineItem.vue'
import type { TimelineEvent } from '@/types/timeline'

defineProps<{
  items: TimelineEvent[]
}>()
</script>

<template>
  <div class="relative max-w-5xl mx-auto">
    <!-- Vertical Line -->
    <div class="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-pink-200 to-transparent transform -translate-x-1/2"></div>

    <!-- Timeline Items -->
    <div class="space-y-12">
      <TimelineItem
        v-for="(item, index) in items"
        :key="index"
        :time="item.time"
        :title="item.title"
        :description="item.description"
        :position="index % 2 === 0 ? 'right' : 'left'"
      />
    </div>
  </div>
</template>