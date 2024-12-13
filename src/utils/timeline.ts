export const getTimelineIcon = (title: string): string => {
  const lowerTitle = title.toLowerCase()
  
  if (lowerTitle.includes('recepción')) {
    return 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
  }
  
  if (lowerTitle.includes('ceremonia')) {
    return 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
  }
  
  if (lowerTitle.includes('cóctel')) {
    return 'M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7'
  }
  
  if (lowerTitle.includes('cena')) {
    return 'M3 3h18v18H3V3zm15 3h-3v3h3V6zm0 5h-3v3h3v-3zm0 5h-3v3h3v-3zM9 6H6v3h3V6zm0 5H6v3h3v-3zm0 5H6v3h3v-3z'
  }
  
  if (lowerTitle.includes('fiesta') || lowerTitle.includes('baile')) {
    return 'M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
  }
  
  return 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
}