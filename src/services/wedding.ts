import ApiClient from "@/utils/api";
import type { WeddingData } from "@/types/wedding";

const api = new ApiClient({ baseURL: import.meta.env.VITE_API_URL as string });

export const WeddingService = {
  async getData(): Promise<WeddingData> {
    const response = await api.get<WeddingData>("/weddings");
    return response.data;
  },

  async getWeddingData(id: string): Promise<WeddingData> {
    const response = await api.get<WeddingData>(`/weddings/${id}`);
    return response.data;
  },

  async updateData(data: Partial<WeddingData>): Promise<WeddingData> {
    const response = await api.put<WeddingData>("/weddings", data);
    return response.data;
  },

  async updateCouple(coupleData: WeddingData["couple"]): Promise<WeddingData> {
    const response = await api.patch<WeddingData>(
      "/wedding/couple",
      coupleData
    );
    return response.data;
  },

  async updateEvent(eventData: WeddingData["event"]): Promise<WeddingData> {
    const response = await api.patch<WeddingData>("/weddings/event", eventData);
    return response.data;
  },
};
