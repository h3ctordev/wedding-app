import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import guestsData from '../mockups/guests-data.json'

interface Guest {
  code: string
  guestName: string
  type: string
  maxGuests: number
  status?: 'pending' | 'confirmed' | 'declined'
  companions?: string[]
  dietaryRestrictions?: string
}

export const useGuestsStore = defineStore('guests', () => {
  const guests = ref<Record<string, Guest>>(guestsData.secretCodes)
  const confirmedGuests = ref(guestsData.confirmedGuests)

  const totalGuests = computed(() => Object.keys(guests.value).length)
  const confirmedCount = computed(() => confirmedGuests.value.length)
  const pendingCount = computed(() => {
    return Object.values(guests.value).filter(guest => guest.status === 'pending').length
  })
  const declinedCount = computed(() => {
    return Object.values(guests.value).filter(guest => guest.status === 'declined').length
  })
  const dietaryRestrictionsCount = computed(() => {
    return Object.values(guests.value).filter(guest => guest.dietaryRestrictions).length
  })

  const addGuest = (guest: Omit<Guest, 'code'>) => {
    const code = generateCode()
    guests.value[code] = { ...guest, code }
  }

  const updateGuest = (code: string, data: Partial<Guest>) => {
    if (guests.value[code]) {
      guests.value[code] = { ...guests.value[code], ...data }
    }
  }

  const removeGuest = (code: string) => {
    delete guests.value[code]
  }

  const generateCode = () => {
    const prefix = Math.random().toString(36).substring(2, 5).toUpperCase()
    const numbers = Math.random().toString().substring(2, 5)
    return `${prefix}${numbers}`
  }

  return {
    guests,
    confirmedGuests,
    totalGuests,
    confirmedCount,
    pendingCount,
    declinedCount,
    dietaryRestrictionsCount,
    addGuest,
    updateGuest,
    removeGuest
  }
})