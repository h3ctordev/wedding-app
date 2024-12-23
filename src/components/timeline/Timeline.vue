<script setup lang="ts">
import TimelineItem from "./TimelineItem.vue";
import type { TimelineEvent } from "@/types/timeline";

const props = defineProps<{
  items: TimelineEvent[];
}>();
</script>

<template>
  <div class="relative max-w-2xl mx-auto">
    <!-- Timeline Items -->
    <div class="space-y-8">
      <TimelineItem
        v-for="(item, index) in items"
        :key="index"
        :time="item.time"
        :title="item.title"
        :description="item.description"
        :icon="item.icon"
        :is-first="index === 0"
        :is-last="index === items.length - 1"
      />
    </div>
  </div>
</template>
