<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter, useRoute } from 'vue-router'
import Button from '@/components/common/Button.vue'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

const handleLogout = () => {
  authStore.logout()
  router.push('/admin')
}

const goBack = () => {
  router.push('/admin/dashboard')
}

const showBackButton = computed(() => {
  return route.path !== '/admin/dashboard'
})
</script>

<template>
  <nav class="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex items-center space-x-4">
          <Button
            v-if="showBackButton"
            @click="goBack"
            variant="outline"
            size="sm"
          >
            <svg class="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver
          </Button>
          <router-link 
            to="/admin/dashboard" 
            class="text-2xl font-script text-accent-600"
          >
            Panel Administrativo
          </router-link>
        </div>
        <div class="flex items-center space-x-4">
          <Button
            @click="handleLogout"
            variant="outline"
            size="sm"
          >
            <svg class="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Cerrar sesión
          </Button>
        </div>
      </div>
    </div>
  </nav>
</template>