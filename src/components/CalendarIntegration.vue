<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  event: {
    title: string
    description: string
    location: string
    startDate: string
    endDate: string
  }
}>()

const googleCalendarUrl = computed(() => {
  const start = new Date(props.event.startDate)
  const end = new Date(props.event.endDate)
  
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: props.event.title,
    details: props.event.description,
    location: props.event.location,
    dates: `${start.toISOString().replace(/[-:]/g, '').split('.')[0]}Z/${end.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
})

const outlookCalendarUrl = computed(() => {
  const start = new Date(props.event.startDate)
  const end = new Date(props.event.endDate)
  
  const params = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: props.event.title,
    body: props.event.description,
    location: props.event.location,
    startdt: start.toISOString(),
    enddt: end.toISOString()
  })

  return `https://outlook.office.com/calendar/0/deeplink/compose?${params.toString()}`
})

const downloadIcs = () => {
  const start = new Date(props.event.startDate)
  const end = new Date(props.event.endDate)
  
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `SUMMARY:${props.event.title}`,
    `DTSTART:${start.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTEND:${end.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DESCRIPTION:${props.event.description}`,
    `LOCATION:${props.event.location}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\n')

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', 'event.ics')
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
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
        class="btn-calendar btn-google"
      >
        <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.56 10.25l-9.56-7.56-9.56 7.56L4 11.81l8-6.32 8 6.32zm-9.56 1.75L3.44 4.44L2 5.5l10 7.87 10-7.87-1.44-1.06z"/>
        </svg>
        Google Calendar
      </a>
      <a
        :href="outlookCalendarUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-calendar btn-outlook"
      >
        <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 3H2a2 2 0 00-2 2v14a2 2 0 002 2h20a2 2 0 002-2V5a2 2 0 00-2-2zm0 16H2V5h20v14z"/>
        </svg>
        Outlook Calendar
      </a>
      <button
        @click="downloadIcs"
        class="btn-calendar btn-ics"
      >
        <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
        </svg>
        Descargar .ics
      </button>
    </div>
  </div>
</template>