<script setup lang="ts">
import ConfettiExplosion from "@/components/common/ConfettiExplosion.vue";

defineProps<{
  willAttend: boolean;
}>();
</script>

<template>
  <div class="text-center">
    <ConfettiExplosion :active="willAttend" />
    <div class="text-7xl mb-6">{{ willAttend ? "🎉" : "💌" }}</div>
    <h2 class="text-4xl font-script mb-4">¡Gracias por confirmar!</h2>
    <p class="text-gray-600 mb-8 font-serif text-lg">
      {{
        willAttend
          ? "¡Nos llena de alegría saber que nos acompañarás en este día tan especial!"
          : "Lamentamos que no puedas acompañarnos. ¡Te tendremos presente en nuestro día especial!"
      }}
    </p>
    <div class="space-x-4">
      <router-link
        :to="`/invitacion/${$route.params.code}`"
        class="inline-block bg-gradient-to-r from-accent-400 to-accent-500 text-white px-8 py-3 rounded-xl hover:from-accent-500 hover:to-accent-600 transition-colors transform hover:scale-[1.02] transition-transform duration-200 shadow-md hover:shadow-lg"
      >
        Volver a la invitación
      </router-link>
      <router-link
        to="/"
        class="my-3 inline-block bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 px-8 py-3 rounded-xl hover:from-gray-200 hover:to-gray-300 transition-colors transform hover:scale-[1.02] transition-transform duration-200 shadow-md hover:shadow-lg"
      >
        Ir al inicio
      </router-link>
    </div>
  </div>
</template>
