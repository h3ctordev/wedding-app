export const generateDirectionsUrl = (
  lat: number | string,
  lng: number | string,
  name: string
): string => {
  const query = encodeURIComponent(`${name} @${lat},${lng}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
};

export const generateEmbedUrl = (
  apiKey: string,
  mapsCodePlus: string
): string => {
  const params = new URLSearchParams({
    key: apiKey,
    q: mapsCodePlus,
    zoom: "17",
    maptype: "roadmap",
    language: "es",
    region: "CL",
  });
  return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
};

export const generateStaticMapUrl = (
  apiKey: string,
  lat: number | string,
  lng: number | string
): string => {
  const params = new URLSearchParams({
    center: `${lat},${lng}`,
    zoom: "15",
    size: "600x400",
    key: apiKey,
    markers: `color:red|${lat},${lng}`,
    scale: "2",
    language: "es",
    region: "CL",
  });
  return `https://maps.googleapis.com/maps/api/staticmap?${params.toString()}`;
};

export const validateCoordinates = (
  lat: number | string,
  lng: number | string
): boolean => {
  const latNum = Number(lat);
  const lngNum = Number(lng);
  return (
    !isNaN(latNum) &&
    !isNaN(lngNum) &&
    latNum >= -90 &&
    latNum <= 90 &&
    lngNum >= -180 &&
    lngNum <= 180
  );
};

export const formatCoordinates = (
  lat: number | string,
  lng: number | string
): { lat: number; lng: number } => {
  return {
    lat: Number(lat),
    lng: Number(lng),
  };
};
