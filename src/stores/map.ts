import { defineStore } from "pinia";
import { ref } from "vue";
import {
  generateDirectionsUrl,
  generateEmbedUrl,
  generateStaticMapUrl,
} from "@/utils/maps";

export const useMapStore = defineStore("map", () => {
  const isEmbedAvailable = ref(true);
  const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const getEmbedUrl = (mapsCodePlus: string): string => {
    return generateEmbedUrl(GOOGLE_MAPS_API_KEY, mapsCodePlus);
  };

  const getStaticMapUrl = (
    lat: number | string,
    lng: number | string
  ): string => {
    return generateStaticMapUrl(GOOGLE_MAPS_API_KEY, lat, lng);
  };

  const getDirectionsUrl = (
    lat: number | string,
    lng: number | string,
    name: string
  ): string => {
    return generateDirectionsUrl(lat, lng, name);
  };

  const handleMapError = () => {
    isEmbedAvailable.value = false;
    console.warn("Map embed failed, falling back to static map");
  };

  return {
    isEmbedAvailable,
    getEmbedUrl,
    getStaticMapUrl,
    getDirectionsUrl,
    handleMapError,
  };
});
