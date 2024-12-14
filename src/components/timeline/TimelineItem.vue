<script setup lang="ts">
import TimelineDot from './TimelineDot.vue'
import TimelineContent from './TimelineContent.vue'
import { getTimelineIcon } from '@/utils/timeline'

defineProps<{
  time: string
  title: string
  description: string
  position: 'left' | 'right'
  isFirst: boolean
  isLast: boolean
}>()
</script>

<template>
  <div 
    class="relative group flex md:grid md:grid-cols-2 gap-4 items-center"
    :class="[
      position === 'right' ? 'md:text-left' : 'md:text-right',
      'hover:z-10'
    ]"
  >
    <!-- Timeline Dot - Hidden on Mobile -->
    <TimelineDot 
      :icon="getTimelineIcon(title)"
      :is-first="isFirst"
      :is-last="isLast"
      class="hidden md:block"
    />

    <!-- Content - Full Width on Mobile -->
    <TimelineContent
      :time="time"
      :title="title"
      :description="description"
      :position="position"
      class="w-full md:w-auto"
    />
  </div>
</template>