<template>
  <div
    class="min-h-screen flex flex-col items-center justify-center bg-background"
  >
    <h1 class="text-6xl font-bold text-accent-500">404</h1>
    <p class="text-2xl mt-4">Página no encontrada</p>
    <router-link to="/" class="mt-6 text-accent-500 hover:underline">
      Volver al inicio
    </router-link>
  </div>
</template>

<script setup lang="ts">
// Puedes agregar cualquier lógica adicional aquí si es necesario
</script>

<style scoped>
.bg-background {
  background-color: #f8f9fa; /* Ajusta el color de fondo según tu diseño */
}
.text-accent-500 {
  color: #ff6b6b; /* Ajusta el color de acento según tu diseño */
}
</style>
