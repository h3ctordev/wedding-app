export const generateGoogleCalendarUrl = (event: {
  title: string
  description: string
  location: string
  startDate: string
  endDate: string
}): string => {
  const start = new Date(event.startDate)
  const end = new Date(event.endDate)
  
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    details: event.description,
    location: event.location,
    dates: `${start.toISOString().replace(/[-:]/g, '').split('.')[0]}Z/${end.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export const generateOutlookCalendarUrl = (event: {
  title: string
  description: string
  location: string
  startDate: string
  endDate: string
}): string => {
  const start = new Date(event.startDate)
  const end = new Date(event.endDate)
  
  const params = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: event.title,
    body: event.description,
    location: event.location,
    startdt: start.toISOString(),
    enddt: end.toISOString()
  })

  return `https://outlook.office.com/calendar/0/deeplink/compose?${params.toString()}`
}

export const generateIcsFile = (event: {
  title: string
  description: string
  location: string
  startDate: string
  endDate: string
}): void => {
  const start = new Date(event.startDate)
  const end = new Date(event.endDate)
  
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `SUMMARY:${event.title}`,
    `DTSTART:${start.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTEND:${end.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DESCRIPTION:${event.description}`,
    `LOCATION:${event.location}`,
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