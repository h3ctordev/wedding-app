import { defineStore } from 'pinia'
import { ref } from 'vue'
import adminData from '../mockups/admin-data.json'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)
  const user = ref<null | { username: string }>(null)

  const login = async (username: string, password: string) => {
    if (username === adminData.credentials.username && 
        password === adminData.credentials.password) {
      isAuthenticated.value = true
      user.value = { username }
      return true
    }
    return false
  }

  const logout = () => {
    isAuthenticated.value = false
    user.value = null
  }

  return {
    isAuthenticated,
    user,
    login,
    logout
  }
})