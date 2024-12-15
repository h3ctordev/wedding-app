<script setup lang="ts">
import { ref } from 'vue'
import { useWeddingStore } from '@/stores/wedding'
import AdminHeader from '@/components/admin/AdminHeader.vue'
import AdminBreadcrumbs from '@/components/admin/AdminBreadcrumbs.vue'
import Button from '@/components/common/Button.vue'

// ... rest of the script remains the same ...
</script>

<template>
  <div class="min-h-screen bg-background">
    <AdminHeader />

    <main class="py-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Add breadcrumbs -->
        <div class="mb-6">
          <AdminBreadcrumbs />
        </div>

        <!-- Rest of the template remains the same -->
      </div>
    </main>
  </div>
</template>