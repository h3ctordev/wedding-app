import ApiClient from "@/utils/api";
import type { Guest } from "@/types/guest";

const api = new ApiClient({ baseURL: import.meta.env.VITE_API_URL });

export const GuestService = {
  async getAll() {
    const response = await api.get<Guest[]>("/guests");
    return response.data;
  },

  async getByCode(code: string) {
    try {
      const response = await api.get<Guest>(`/guests/${code}`);
      console.log({ response: response.data });
      return response.data;
    } catch (error) {
      console.error(error);
      return null;
    }
  },

  async create(guest: Omit<Guest, "id" | "code" | "createdAt" | "updatedAt">) {
    const response = await api.post<Guest>("/guests", guest);
    return response.data;
  },

  async update(id: string, guest: Partial<Guest>) {
    const response = await api.put<Guest>(`/guests/${id}`, guest);
    return response.data;
  },

  async updateRsvp(code: string, guest: Partial<Guest>) {
    const response = await api.patch<Guest>(`/guests/confirm/${code}`, guest);
    return response.data;
  },

  async delete(code: string) {
    try {
      await api.delete(`/guests/${code}`);
    } catch (error) {
      console.error(error);
    }
  },
};
