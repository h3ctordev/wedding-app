<script setup lang="ts">
import MapIntegration from "@/components/map/MapIntegration.vue";
import MonthCalendar from "@/components/calendar/MonthCalendar.vue";
import AddToCalendar from "@/components/calendar/AddToCalendar.vue";
import type { CalendarEvent } from "@/types/calendar";

const props = defineProps<{
  ceremony: {
    time: string;
    venue: {
      name: string;
      address: string;
      coordinates: {
        lat: number;
        lng: number;
      };
    };
  };
  reception: {
    time: string;
    venue: {
      name: string;
      address: string;
      coordinates: {
        lat: number;
        lng: number;
      };
    };
  };
}>();

const calendarEvent: CalendarEvent = {
  title: "Matimonio Cony y Tito",
  description: `Ceremonia y Recepción en ${props.ceremony.venue.name}`,
  location: props.ceremony.venue.address,
  startDate: props.ceremony.time,
  endDate: new Date(
    new Date(props.ceremony.time).getTime() + 6 * 60 * 60 * 1000
  ).toISOString(),
};
</script>

<template>
  <section class="py-12 bg-white relative overflow-hidden">
    <div class="max-w-4xl mx-auto px-4">
      <h2 class="text-3xl font-script text-center mb-8">Detalles del Evento</h2>

      <!-- Venue Details -->
      <div
        class="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-sm border border-gray-100 mb-8"
      >
        <div class="text-center mb-6">
          <div class="flex items-center justify-center mb-4">
            <svg
              class="w-8 h-8 text-pink-400"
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
          </div>
          <h3 class="text-2xl font-script mb-2">{{ ceremony.venue.name }}</h3>
          <p class="text-gray-600 font-serif">{{ ceremony.venue.address }}</p>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <!-- Ceremony -->
          <div class="text-center">
            <div class="flex items-center justify-center mb-4">
              <svg
                class="w-6 h-6 text-pink-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span class="ml-2 font-serif text-gray-800">Ceremonia</span>
            </div>
            <p class="text-xl font-script text-gray-700">
              {{
                new Date(ceremony.time).toLocaleTimeString("es", {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              }}
            </p>
          </div>

          <!-- Reception -->
          <div class="text-center">
            <div class="flex items-center justify-center mb-4">
              <svg
                class="w-6 h-6 text-pink-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z"
                />
              </svg>
              <span class="ml-2 font-serif text-gray-800">Recepción</span>
            </div>
            <p class="text-xl font-script text-gray-700">
              {{
                new Date(reception.time).toLocaleTimeString("es", {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              }}
            </p>
          </div>
        </div>

        <!-- Map -->
        <div class="mt-6">
          <MapIntegration :location="ceremony.venue" />
        </div>
      </div>

      <!-- Calendar -->
      <div class="mb-8">
        <MonthCalendar :date="ceremony.time" />
      </div>

      <!-- Calendar Integration -->
      <AddToCalendar :event="calendarEvent" />
    </div>

    <!-- Decorative Elements -->
    <div
      class="absolute top-0 left-0 w-40 h-40 opacity-5 transform -translate-x-1/2 -translate-y-1/2"
    >
      <img src="/images/floral-corner-1.svg" alt="" class="w-full h-full" />
    </div>
    <div
      class="absolute bottom-0 right-0 w-40 h-40 opacity-5 transform translate-x-1/2 translate-y-1/2 rotate-180"
    >
      <img src="/images/floral-corner-1.svg" alt="" class="w-full h-full" />
    </div>
  </section>
</template>

<style scoped>
.font-script {
  font-family: "Great Vibes", cursive;
}
</style>
