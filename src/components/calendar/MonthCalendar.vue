<script setup lang="ts">
import { computed } from 'vue'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns'
import { es } from 'date-fns/locale'

const props = defineProps<{
  date: string
}>()

const eventDate = new Date(props.date)
const monthStart = startOfMonth(eventDate)
const monthEnd = endOfMonth(eventDate)

const days = computed(() => {
  return eachDayOfInterval({ start: monthStart, end: monthEnd })
})

const isEventDay = (date: Date) => {
  return isSameDay(date, eventDate)
}
</script>

<template>
  <div class="transition-all duration-300 group-hover:transform group-hover:scale-[1.02] p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-sm p-4 max-w-sm mx-auto">
    <div class="text-center mb-4">
      <h3 class="text-lg font-medium text-gray-900">
        {{ format(eventDate, 'MMMM yyyy', { locale: es }) }}
      </h3>
    </div>
    
    <div class="grid grid-cols-7 gap-1">
      <!-- Day names -->
      <div
        v-for="day in ['D', 'L', 'M', 'M', 'J', 'V', 'S']"
        :key="day"
        class="text-center text-sm font-medium text-gray-500 py-2"
      >
        {{ day }}
      </div>

      <!-- Empty cells for days before the first of the month -->
      <div
        v-for="_ in monthStart.getDay()"
        :key="'empty-' + _"
        class="text-center py-2"
      ></div>

      <!-- Calendar days -->
      <div
        v-for="day in days"
        :key="day.toISOString()"
        class="text-center py-2"
      >
        <span
          class="inline-flex items-center justify-center w-8 h-8 rounded-full text-sm"
          :class="{
            'bg-accent-100 text-accent-700 font-semibold': isEventDay(day),
            'text-gray-900': !isEventDay(day)
          }"
        >
          {{ format(day, 'd') }}
        </span>
      </div>
    </div>
  </div>
</template>