<script setup lang="ts">
import AdminHeader from '@/components/admin/AdminHeader.vue'
import AdminBreadcrumbs from '@/components/admin/AdminBreadcrumbs.vue'
import WeddingForm from '@/components/admin/wedding/WeddingForm.vue'
</script>

<template>
  <div class="min-h-screen bg-background">
    <AdminHeader />

    <main class="py-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-6">
          <AdminBreadcrumbs />
        </div>

        <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-accent-100">
          <h2 class="text-2xl font-script text-accent-600 mb-6">
            Datos de la Boda
          </h2>

          <WeddingForm />
        </div>
      </div>
    </main>
  </div>
</template>