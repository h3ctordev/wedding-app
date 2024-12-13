<script setup lang="ts">
import { computed } from 'vue'
import type { CalendarEvent } from '@/types/calendar'
import { generateGoogleCalendarUrl, generateOutlookCalendarUrl, generateIcsFile } from '@/utils/calendar'

const props = defineProps<{
  event: CalendarEvent
}>()

const googleCalendarUrl = computed(() => generateGoogleCalendarUrl(props.event))
const outlookCalendarUrl = computed(() => generateOutlookCalendarUrl(props.event))

const downloadIcs = () => {
  generateIcsFile(props.event)
}
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <h3 class="text-2xl font-script text-gray-700 mb-4">Agregar a Calendario</h3>
    <div class="flex flex-wrap justify-center gap-4">
      <a
        :href="googleCalendarUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center px-6 py-3 rounded-lg text-white bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-[1.02]"
      >
        <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.5 3h-15A2.5 2.5 0 002 5.5v13A2.5 2.5 0 004.5 21h15a2.5 2.5 0 002.5-2.5v-13A2.5 2.5 0 0019.5 3zm-15-1h15A3.5 3.5 0 0123 5.5v13a3.5 3.5 0 01-3.5 3.5h-15A3.5 3.5 0 011 18.5v-13A3.5 3.5 0 014.5 2z"/>
          <path d="M12 7v10M7 12h10"/>
        </svg>
        Google Calendar
      </a>
      
      <a
        :href="outlookCalendarUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center px-6 py-3 rounded-lg text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-[1.02]"
      >
        <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.179 4.885l-7.679-4.45a1.5 1.5 0 00-1.5 0l-7.679 4.45A1.5 1.5 0 003.5 6.205v11.59a1.5 1.5 0 00.821 1.32l7.679 4.45a1.5 1.5 0 001.5 0l7.679-4.45a1.5 1.5 0 00.821-1.32V6.205a1.5 1.5 0 00-.821-1.32zM12 3.14l6.432 3.732-6.432 3.732-6.432-3.732L12 3.14z"/>
        </svg>
        Outlook Calendar
      </a>
      
      <button
        @click="downloadIcs"
        class="inline-flex items-center px-6 py-3 rounded-lg text-white bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-[1.02]"
      >
        <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
        </svg>
        Descargar .ics
      </button>
    </div>
  </div>
</template>