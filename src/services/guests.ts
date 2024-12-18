import { api } from '@/utils/api'
import type { Guest } from '@/types/guest'

export const GuestService = {
  async getAll() {
    const response = await api.get<Guest[]>('/guests')
    return response.data
  },

  async getByCode(code: string) {
    const response = await api.get<Guest>(`/guests/${code}`)
    return response.data
  },

  async create(guest: Omit<Guest, 'id' | 'code' | 'createdAt' | 'updatedAt'>) {
    const response = await api.post<Guest>('/guests', guest)
    return response.data
  },

  async update(code: string, guest: Partial<Guest>) {
    const response = await api.put<Guest>(`/guests/${code}`, guest)
    return response.data
  },

  async delete(code: string) {
    await api.delete(`/guests/${code}`)
  }
}