export interface Coordinates {
  lat: number | string;
  lng: number | string;
}

export interface Location {
  name: string;
  address: string;
  coordinates: Coordinates;
  mapsUrl?: string;
  mapsCodePlus?: string;
}

export interface MapConfig {
  apiKey: string;
  defaultZoom: number;
  defaultMapType: string;
}
