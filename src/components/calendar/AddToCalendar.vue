<template>
  <div class="flex flex-col items-center gap-4">
    <h3 class="text-2xl font-script text-gray-700 mb-4">Agregar a Calendario</h3>
    
    <!-- Calendar Buttons Container -->
    <div class="w-full max-w-2xl space-y-4">
      <!-- Top Row Buttons -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <!-- Google Calendar -->
        <Button
          @click="openGoogleCalendar"
          variant="primary"
          fullWidth
        >
          <svg class="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Google Calendar
        </Button>

        <!-- Apple Calendar -->
        <Button
          @click="downloadIcs"
          variant="primary"
          fullWidth
        >
          <svg class="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Apple Calendar
        </Button>

        <!-- Outlook Calendar -->
        <Button
          @click="openOutlookCalendar"
          variant="primary"
          fullWidth
        >
          <svg class="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Outlook Calendar
        </Button>
      </div>

      <!-- Bottom Download Button -->
      <Button
        @click="downloadIcs"
        variant="outline"
        fullWidth
      >
        <svg class="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Descargar .ics
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { generateGoogleCalendarUrl, generateOutlookCalendarUrl, generateIcsFile } from '@/utils/calendar'
import Button from '@/components/common/Button.vue'
import type { CalendarEvent } from '@/types/calendar'

const props = defineProps<{
  event: CalendarEvent
}>()

const openGoogleCalendar = () => {
  window.open(generateGoogleCalendarUrl(props.event), '_blank')
}

const openOutlookCalendar = () => {
  window.open(generateOutlookCalendarUrl(props.event), '_blank')
}

const downloadIcs = () => {
  generateIcsFile(props.event)
}
</script>