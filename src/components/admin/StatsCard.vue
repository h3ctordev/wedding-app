<script setup lang="ts">
import * as Icon from "@tabler/icons-vue";
defineProps<{
  title: string;
  subtitle?: string;
  value: number | string;
  icon: string | object;
}>();
</script>

<template>
  <div
    class="bg-white/80 backdrop-blur-sm overflow-hidden rounded-2xl shadow-sm border border-accent-100"
  >
    <div class="p-5">
      <div class="flex items-center">
        <div class="flex-shrink-0">
          <component
            :is="Icon[icon as keyof typeof Icon]"
            size="24"
            color="#b54d2f"
            stroke-width="2"
          ></component>
        </div>
        <div class="ml-5 w-0 flex-1">
          <dl>
            <dt class="text-sm font-medium text-gray-500 truncate">
              {{ title }}
            </dt>
            <dt v-if="subtitle" class="text-xs font-light text-gray-400">
              {{ subtitle }}
            </dt>
            <dd class="text-lg font-serif font-semibold text-accent-600">
              {{ value }}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  </div>
</template>
