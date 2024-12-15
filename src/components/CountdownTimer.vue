<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { differenceInMilliseconds } from 'date-fns'

interface TimeRemaining {
  days: number
  hours: number
  minutes: number
  seconds: number
}

const props = defineProps<{
  targetDate: string
}>()

const timeRemaining = ref<TimeRemaining>({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0
})

let timer: number

const updateCountdown = () => {
  const diff = differenceInMilliseconds(new Date(props.targetDate), new Date())
  if (diff <= 0) {
    timeRemaining.value = { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)

  timeRemaining.value = { days, hours, minutes, seconds }
}

onMounted(() => {
  updateCountdown()
  timer = setInterval(updateCountdown, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <div class="grid grid-cols-4 gap-4 max-w-xl mx-auto">
    <div class="bg-primary-500/10 backdrop-blur-sm rounded-lg p-4 text-center">
      <span class="block text-3xl font-serif">{{ timeRemaining.days }}</span>
      <span class="text-[10px] sm:text-sm font-serif uppercase tracking-wider">Días</span>
    </div>
    <div class="bg-primary-500/10 backdrop-blur-sm rounded-lg p-4 text-center">
      <span class="block text-3xl font-serif">{{ timeRemaining.hours }}</span>
      <span class="text-[10px] sm:text-sm font-serif uppercase tracking-wider">Horas</span>
    </div>
    <div class="bg-primary-500/10 backdrop-blur-sm rounded-lg p-4 text-center">
      <span class="block text-3xl font-serif">{{ timeRemaining.minutes }}</span>
      <span class="text-[10px] sm:text-sm font-serif uppercase tracking-wider">Min</span>
    </div>
    <div class="bg-primary-500/10 backdrop-blur-sm rounded-lg p-4 text-center">
      <span class="block text-3xl font-serif">{{ timeRemaining.seconds }}</span>
      <span class="text-[10px] sm:text-sm font-serif uppercase tracking-wider">Seg</span>
    </div>
  </div>
</template>