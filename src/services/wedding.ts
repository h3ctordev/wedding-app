import ApiClient from "@/utils/api";
import type { WeddingData } from "@/types/wedding";

const api = new ApiClient({ baseURL: "http://your-api-url.com" });

export const WeddingService = {
  async getData(): Promise<WeddingData> {
    const response = await api.get<WeddingData>("/wedding");
    return response.data;
  },

  async updateData(data: Partial<WeddingData>): Promise<WeddingData> {
    const response = await api.put<WeddingData>("/wedding", data);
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
    const response = await api.patch<WeddingData>("/wedding/event", eventData);
    return response.data;
  },
};
