<script setup lang="ts">
// import { getTimelineIcon } from '@/utils/timeline'
import * as Icon from "@tabler/icons-vue";
defineProps<{
  time: string;
  title: string;
  description: string;
  icon: string;
  isFirst: boolean;
  isLast: boolean;
}>();
</script>

<template>
  <div class="flex items-start gap-4 group">
    <!-- Icon -->
    <div
      class="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-accent-100 to-accent-200 border-2 border-white shadow-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-md"
    >
      <component
        :is="Icon[icon as keyof typeof Icon]"
        size="18"
        color="#b54d2f"
        stroke-width="2"
      ></component>
    </div>

    <!-- Content -->
    <div class="flex-1">
      <div class="flex items-center text-accent-900 mb-1">
        <span class="text-lg font-serif">{{ time }}</span>
      </div>

      <h3 class="text-base font-serif font-medium mb-1 text-gray-800">
        {{ title }}
      </h3>
      <p class="text-gray-600 font-serif leading-relaxed text-sm">
        {{ description }}
      </p>
    </div>
  </div>
</template>
