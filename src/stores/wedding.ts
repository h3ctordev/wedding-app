import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { WeddingService } from '@/services/wedding'
import type { WeddingData } from '@/types/wedding'
import weddingData from '@/mockups/wedding-data.json'

export const useWeddingStore = defineStore('wedding', () => {
  const data = ref<WeddingData>(weddingData)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const eventDate = computed(() => new Date(data.value.event.date))
  const ceremonyVenue = computed(() => data.value.event.ceremony.venue)
  const receptionVenue = computed(() => data.value.event.reception.venue)

  // Actions
  const fetchWeddingData = async () => {
    isLoading.value = true
    error.value = null

    try {
      const response = await WeddingService.getData()
      data.value = response
    } catch (err) {
      error.value = 'Error fetching wedding data'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const updateWeddingData = async (newData: Partial<WeddingData>) => {
    isLoading.value = true
    error.value = null

    try {
      const response = await WeddingService.updateData(newData)
      data.value = response
    } catch (err) {
      error.value = 'Error updating wedding data'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const updateCouple = async (coupleData: WeddingData['couple']) => {
    isLoading.value = true
    error.value = null

    try {
      const response = await WeddingService.updateCouple(coupleData)
      data.value.couple = response.couple
    } catch (err) {
      error.value = 'Error updating couple data'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const updateEvent = async (eventData: WeddingData['event']) => {
    isLoading.value = true
    error.value = null

    try {
      const response = await WeddingService.updateEvent(eventData)
      data.value.event = response.event
    } catch (err) {
      error.value = 'Error updating event data'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  return {
    // State
    data,
    isLoading,
    error,

    // Getters
    eventDate,
    ceremonyVenue,
    receptionVenue,

    // Actions
    fetchWeddingData,
    updateWeddingData,
    updateCouple,
    updateEvent
  }
})