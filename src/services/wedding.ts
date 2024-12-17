import { api } from "@/utils/api";
import type { WeddingData } from "@/types/wedding";

export const WeddingService = {
  async getData() {
    const response = await api.get<WeddingData>("/wedding");
    return response.data;
  },

  async updateData(data: Partial<WeddingData>) {
    const response = await api.put<WeddingData>("/wedding", data);
    return response.data;
  },

  async updateCouple(coupleData: WeddingData["couple"]) {
    const response = await api.patch<WeddingData>(
      "/wedding/couple",
      coupleData
    );
    return response.data;
  },

  async updateEvent(eventData: WeddingData["event"]) {
    const response = await api.patch<WeddingData>("/wedding/event", eventData);
    return response.data;
  },
};
