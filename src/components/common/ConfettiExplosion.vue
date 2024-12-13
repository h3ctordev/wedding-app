<script setup lang="ts">
import VueConfettiExplosion from 'vue-confetti-explosion'

defineProps<{
  active?: boolean
}>()
</script>

<template>
  <VueConfettiExplosion v-if="active" />
</template>