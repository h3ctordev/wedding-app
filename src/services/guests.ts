import ApiClient from "@/utils/api";
import type { Guest } from "@/types/guest";

const api = new ApiClient({ baseURL: import.meta.env.VITE_API_URL as string });

export const GuestService = {
  async getAll(): Promise<Guest[]> {
    try {
      const response = await api.get<Guest[]>("/guests");
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getByCode(code: string): Promise<Guest> {
    const response = await api.get<Guest>(`/guests/${code}`);
    return response.data;
  },

  async create(
    guest: Omit<Guest, "id" | "code" | "createdAt" | "updatedAt">
  ): Promise<Guest> {
    const response = await api.post<Guest>("/guests", guest);
    return response.data;
  },

  async update(code: string, guest: Partial<Guest>): Promise<Guest> {
    try {
      const response = await api.patch<Guest>(`/guests/${code}`, guest);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async updateRsvp(code: string, guest: Partial<Guest>): Promise<Guest> {
    try {
      const response = await api.patch<Guest>(`/guests/confirm/${code}`, guest);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async delete(code: string): Promise<void> {
    await api.delete(`/guests/${code}`);
  },
};
