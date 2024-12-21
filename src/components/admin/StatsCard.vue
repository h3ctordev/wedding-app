<script setup lang="ts">
defineProps<{
  title: string;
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
          <component :is="icon"></component>
          <!-- <svg
            class="h-6 w-6 text-accent-400"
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
          </svg> -->
        </div>
        <div class="ml-5 w-0 flex-1">
          <dl>
            <dt class="text-sm font-medium text-gray-500 truncate">
              {{ title }}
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
