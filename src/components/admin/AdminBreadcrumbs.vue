<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const breadcrumbs = computed(() => {
  const paths = route.path.split('/').filter(Boolean)
  return paths.map((path, index) => ({
    name: path.charAt(0).toUpperCase() + path.slice(1),
    path: '/' + paths.slice(0, index + 1).join('/'),
    isLast: index === paths.length - 1
  }))
})
</script>

<template>
  <nav class="flex" aria-label="Breadcrumb">
    <ol class="flex items-center space-x-4">
      <li v-for="(crumb, index) in breadcrumbs" :key="crumb.path">
        <div class="flex items-center">
          <svg
            v-if="index > 0"
            class="flex-shrink-0 h-5 w-5 text-gray-400"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
          </svg>
          <router-link
            v-if="!crumb.isLast"
            :to="crumb.path"
            class="ml-4 text-sm font-medium text-accent-600 hover:text-accent-700"
          >
            {{ crumb.name }}
          </router-link>
          <span
            v-else
            class="ml-4 text-sm font-medium text-gray-500"
            aria-current="page"
          >
            {{ crumb.name }}
          </span>
        </div>
      </li>
    </ol>
  </nav>
</template>