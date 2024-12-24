<script setup lang="ts">
import MapIntegration from "../MapIntegration.vue";

const props = defineProps<{
  hotels: Array<{
    name: string;
    address: string;
    phone: string;
    website: string;
    mapsCodePlus?: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    priceRange: string;
  }>;
}>();

interface Coordinates {
  lat: number;
  lng: number;
}

interface Hotel {
  name: string;
  address: string;
  phone: string;
  website: string;
  mapsCodePlus?: string;
  coordinates: Coordinates;
  priceRange: string;
}

const goToWhatsappChat = (phone: string): string =>
  `https://api.whatsapp.com/send?phone=${phone.replace(/ /g, "")}`;
</script>

<template>
  <section class="py-16 bg-background-50">
    <div class="max-w-4xl mx-auto px-4 w-full md:w-1/2">
      <h2 class="text-3xl font-playfair text-center mb-2">Hospedaje</h2>
      <p class="text-lg text-gray-600 mb-10 text-center">
        La celebracion sera en <strong>Hotel Almacruz</strong>. Si necssitas
        hospedaje puedes preguntar por tarifas especiales para los invitados a
        la celebración.
      </p>
      <div class="grid gap-6">
        <div
          v-for="hotel in hotels"
          :key="hotel.name"
          class="bg-white rounded-lg shadow-sm p-6"
        >
          <h3 class="text-xl font-medium mb-4">{{ hotel.name }}</h3>

          <div class="space-y-3 mb-4">
            <div class="flex items-start">
              <svg
                class="h-5 w-5 text-gray-400 mr-2 mt-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <p class="text-gray-600">{{ hotel.address }}</p>
            </div>

            <div class="flex items-center">
              <svg
                class="h-5 w-5 text-gray-400 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <a
                :href="goToWhatsappChat(hotel.phone)"
                target="_blank"
                class="text-gray-600 hover:text-gray-900"
              >
                +{{ hotel.phone }}
              </a>
            </div>

            <div class="flex items-center">
              <svg
                class="h-5 w-5 text-gray-400 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                />
              </svg>
              <a
                :href="hotel.website"
                target="_blank"
                rel="noopener noreferrer"
                class="text-gray-600 hover:text-gray-900"
              >
                Visitar sitio web
              </a>
            </div>

            <p class="text-sm text-gray-500">
              Rango de precios: {{ hotel.priceRange }}
            </p>
          </div>

          <!-- <MapIntegration
            :location="{
              name: hotel.name,
              address: hotel.address,
              mapsCodePlus: hotel.mapsCodePlus,
              coordinates: {
                lat: Number(hotel.coordinates.lat),
                lng: Number(hotel.coordinates.lng),
              },
            }"
          /> -->
        </div>
      </div>
    </div>
  </section>
</template>
