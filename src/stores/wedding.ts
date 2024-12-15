import { defineStore } from 'pinia'
import { ref } from 'vue'
import weddingData from '@/mockups/wedding-data.json'

export const useWeddingStore = defineStore('wedding', () => {
  const data = ref(weddingData)

  const updateWeddingData = (newData: typeof weddingData) => {
    data.value = newData
  }

  const updateCouple = (coupleData: typeof weddingData.couple) => {
    data.value.couple = coupleData
  }

  const updateEvent = (eventData: typeof weddingData.event) => {
    data.value.event = eventData
  }

  return {
    data,
    updateWeddingData,
    updateCouple,
    updateEvent
  }
})