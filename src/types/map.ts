export interface MapConfig {
  apiKey: string
  defaultZoom: number
  defaultMapType: string
  language: string
}

export interface MapOptions {
  zoom?: number
  mapType?: string
  language?: string
  scale?: number
}

export interface StaticMapOptions extends MapOptions {
  width?: number
  height?: number
  markerColor?: string
}