import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Guest, GuestStatus } from '@/types/guest'
import guestsData from '@/mockups/guests-data.json'
import { generateGuestCode } from '@/utils/guest'

export const useGuestsStore = defineStore('guests', () => {
  const guests = ref<Guest[]>(guestsData.guests)

  // Getters
  const totalGuests = computed(() => guests.value.length)
  
  const confirmedCount = computed(() => 
    guests.value.filter(guest => guest.status === 'confirmed').length
  )
  
  const pendingCount = computed(() => 
    guests.value.filter(guest => guest.status === 'pending').length
  )
  
  const declinedCount = computed(() => 
    guests.value.filter(guest => guest.status === 'declined').length
  )
  
  const dietaryRestrictionsCount = computed(() => 
    guests.value.filter(guest => guest.dietaryRestrictions).length
  )

  // Actions
  const findGuestByCode = (code: string): Guest | undefined => {
    return guests.value.find(guest => guest.code === code)
  }

  const addGuest = (guestData: Omit<Guest, 'id' | 'code' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString()
    const newGuest: Guest = {
      id: crypto.randomUUID(),
      code: generateGuestCode(),
      createdAt: now,
      updatedAt: now,
      ...guestData
    }
    guests.value.push(newGuest)
    return newGuest
  }

  const updateGuest = (code: string, data: Partial<Guest>) => {
    const index = guests.value.findIndex(guest => guest.code === code)
    if (index !== -1) {
      guests.value[index] = {
        ...guests.value[index],
        ...data,
        updatedAt: new Date().toISOString()
      }
      return guests.value[index]
    }
    return undefined
  }

  const updateGuestStatus = (code: string, status: GuestStatus) => {
    return updateGuest(code, { status })
  }

  const removeGuest = (code: string) => {
    const index = guests.value.findIndex(guest => guest.code === code)
    if (index !== -1) {
      guests.value.splice(index, 1)
      return true
    }
    return false
  }

  return {
    guests,
    totalGuests,
    confirmedCount,
    pendingCount,
    declinedCount,
    dietaryRestrictionsCount,
    findGuestByCode,
    addGuest,
    updateGuest,
    updateGuestStatus,
    removeGuest
  }
})