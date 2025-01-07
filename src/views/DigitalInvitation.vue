<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useWeddingStore } from "@/stores/wedding";
import { useGuestsStore } from "@/stores/guests";
import type { Guest } from "@/types/guest";
import type { ScheduleItem } from "../types/schedule";
import Header from "@/components/invitation/Header.vue";
import EventDetails from "@/components/invitation/EventDetails.vue";
import Schedule from "@/components/invitation/Schedule.vue";
import DressCode from "@/components/invitation/DressCode.vue";
import DressCodeIcon from "@/components/icons/DressCodeIcon.vue";
import Accommodation from "@/components/invitation/Accommodation.vue";
import GiftRegistry from "@/components/invitation/GiftRegistry.vue";

const router = useRouter();
const route = useRoute();
const guestsStore = useGuestsStore();
const weddingStore = useWeddingStore();
const guestInfo = ref<Guest | null>(null);
const weddingData = ref(weddingStore.data);
const activeSection = ref("welcome");
const scheduleItems = ref<ScheduleItem[]>(
  weddingData.value?.event.schedule ?? []
);

const overIcon = ref(false);

onMounted(async () => {
  const code = route.params.code as string;
  const guest = await guestsStore.findGuestByCode(code);
  await weddingStore.fetchWeddingData();
  if (!guest) {
    router.push("/codigo");
    return;
  }

  guestInfo.value = guest;
});

const sections = [
  { id: "welcome", name: "Bienvenida", icon: "M12 6v6m0 0v6m0-6h6m-6 0H6" },
  {
    id: "details",
    name: "Detalles",
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    id: "schedule",
    name: "Itinerario",
    icon: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  },
  {
    id: "dress-code",
    name: "Vestimenta",
    on: {
      mouseover: () => (overIcon.value = true),
      mouseleave: () => (overIcon.value = false),
    },
    icon: "M8 199.507812 240.816406 C 200.515625 244.097656 198.757812 247.640625 195.503906 248.765625 L 185.6875 252.21875 C 156.542969 262.5 157.121094 262.5 127.976562 252.21875 C 125.039062 250.808594 115.769531 249.195312 114.558594 245.597656 C 113.839844 244.15625 113.636719 242.457031 114.15625 240.816406 C 117.007812 231.574219 119.859375 224.113281 122.765625 218.007812 C 125.675781 211.960938 128.667969 207.238281 131.894531 203.4375 C 136.445312 197.738281 136.097656 187.515625 135.667969 180.371094 C 139.753906 181.207031 144.074219 180.71875 148.105469 179.453125 C 148.941406 179.191406 149.375 178.300781 149.113281 177.492188 C 148.855469 176.65625 147.960938 176.226562 147.15625 176.484375 C 128.207031 183.484375 117.640625 161.484375 125.300781 146.421875 C 128.640625 142.964844 132.730469 144.636719 138.921875 147.140625 C 144.132812 149.53125 149.605469 153.21875 153.230469 157.105469 C 154.558594 158.660156 156.859375 159.148438 158.703125 158.316406 C 164.089844 153.648438 170.421875 148.292969 177.738281 145.875 C 182.605469 144.292969 185.597656 143.542969 188.304688 146.394531 C 195.996094 161.425781 185.398438 183.484375 166.449219 176.457031 C 165.613281 176.199219 164.75 176.65625 164.492188 177.464844 C 164.234375 178.300781 164.691406 179.164062 165.5 179.421875 C 169.53125 180.691406 173.851562 181.179688 177.941406 180.34375 C 177.652344 184.460938 177.535156 189.242188 178.113281 193.53125 C 178.628906 200.328125 182.058594 203.613281 185.542969 208.535156 C 191.992188 218.585938 195.246094 227.425781 199.507812 240.816406 Z M 192.828125 164.910156 C 191.1875 171.1875 187.296875 176.945312 181.195312 179.394531 C 180.15625 188.695312 180.675781 199.148438 187.644531 206 L 216.726562 206 L 216.726562 190.710938 C 215.546875 190.277344 214.480469 189.644531 213.5625 188.722656 Z M 192.625 147.890625 C 193.835938 152.007812 194.179688 156.617188 193.605469 161.023438 L 215.808594 186.5625 C 216.09375 186.851562 216.410156 187.082031 216.726562 187.285156 L 216.726562 160.386719 C 212.640625 156.210938 207.832031 150.195312 204.171875 144.953125 C 200.804688 146.710938 196.484375 149.359375 192.625 147.890625 Z M 188.710938 125.6875 L 188.710938 138.503906 C 188.59375 142.015625 191.617188 145.011719 195.042969 145.15625 C 198.125 145.355469 204.921875 140.777344 208.089844 139.480469 C 204.949219 135.394531 204.949219 128.796875 208.089844 124.738281 L 198.296875 119.785156 C 194.125 117.453125 188.535156 120.878906 188.710938 125.6875 Z M 177.621094 142.648438 C 180.847656 141.585938 183.8125 141.152344 186.058594 141.585938 C 185.742188 140.632812 185.597656 139.597656 185.597656 138.53125 L 185.597656 125.6875 C 185.542969 121.6875 188.019531 118.144531 191.703125 116.648438 C 191.445312 116.648438 191.1875 116.703125 190.925781 116.789062 L 181.078125 119.902344 C 178.3125 120.820312 175.375 122.089844 175.289062 125.285156 C 175.289062 126.78125 175.289062 138.15625 175.289062 139.941406 Z M 210.335938 122.347656 C 214.625 118.605469 221.996094 118.605469 226.261719 122.347656 C 227.957031 121.601562 237.519531 116.359375 239.160156 116.15625 C 239.363281 114.257812 237.921875 112.5 235.964844 112.5 L 200.632812 112.5 C 198.671875 112.5 197.234375 114.226562 197.433594 116.15625 C 198.210938 116.328125 198.988281 116.617188 199.738281 116.992188 Z M 218.109375 122.636719 C 205.8125 123.066406 206.015625 141.355469 218.3125 141.527344 C 230.839844 141.296875 230.636719 122.609375 218.109375 122.636719 Z M 226.261719 141.84375 C 224.101562 143.628906 221.308594 144.695312 218.3125 144.695312 C 215.289062 144.695312 212.523438 143.628906 210.335938 141.871094 L 206.996094 143.570312 C 210.394531 148.410156 214.511719 153.5625 218.3125 157.539062 C 222.832031 152.84375 225.800781 148.640625 229.226562 143.371094 Z M 230.894531 132.082031 C 230.894531 134.847656 230.003906 137.378906 228.507812 139.453125 C 230.78125 140.605469 235.992188 143.226562 238.296875 144.40625 C 242.472656 146.710938 248.085938 143.285156 247.886719 138.503906 L 247.886719 125.6875 C 247.886719 123.296875 246.761719 121.3125 244.746094 120.042969 C 240.226562 116.820312 233.601562 122.664062 228.507812 124.710938 C 230.003906 126.78125 230.894531 129.347656 230.894531 132.082031 Z M 261.332031 125.285156 C 261.246094 122.089844 258.308594 120.820312 255.546875 119.902344 C 255.285156 119.871094 244.917969 116.417969 244.917969 116.648438 C 248.605469 118.144531 251.054688 121.714844 251.023438 125.6875 L 251.023438 138.503906 C 251.167969 143.628906 246.734375 148.121094 241.695312 148.265625 C 238.671875 148.640625 234.667969 145.988281 232.046875 144.75 C 228.277344 150.570312 224.964844 155.234375 219.894531 160.386719 L 219.894531 187.3125 C 220.242188 187.109375 220.558594 186.851562 220.847656 186.5625 L 261.332031 139.914062 C 261.332031 138.101562 261.332031 126.8125 261.332031 125.285156 Z M 219.867188 190.738281 L 219.867188 206.03125 L 256.238281 206.03125 C 259.058594 206.03125 261.332031 203.726562 261.363281 200.933594 L 261.363281 144.695312 L 223.0625 188.753906 C 222.140625 189.644531 221.046875 190.335938 219.867188 190.738281 Z M 219.867188 190.738281",
  },
  {
    id: "accommodation",
    name: "Hospedaje",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  },
  {
    id: "gifts",
    name: "Regalos",
    icon: "M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z",
  },
  { id: "rsvp", name: "Confirmación", icon: "M5 13l4 4L19 7" },
];

const scrollToSection = (sectionId: string) => {
  activeSection.value = sectionId;
  const element = document.getElementById(sectionId);
  element?.scrollIntoView({ behavior: "smooth" });
};

const ceremonyFormat = computed(() => {
  if (!weddingData.value) {
    return {
      time: "",
      venue: {
        name: "",
        address: "",
        coordinates: {
          lat: 0,
          lng: 0,
        },
      },
    };
  }
  return {
    ...weddingData.value.event.ceremony,
    venue: {
      ...weddingData.value.event.ceremony.venue,
      coordinates: {
        lat: Number(weddingData.value.event.ceremony.venue.coordinates.lat),
        lng: Number(weddingData.value.event.ceremony.venue.coordinates.lng),
      },
    },
  };
});

const receptionFormat = computed(() => {
  if (!weddingData.value) {
    return {
      time: "",
      venue: {
        name: "",
        address: "",
        coordinates: {
          lat: 0,
          lng: 0,
        },
      },
    };
  }
  return {
    ...weddingData.value.event.reception,
    venue: {
      ...weddingData.value.event.reception.venue,
      coordinates: {
        lat: Number(weddingData.value.event.reception.venue.coordinates.lat),
        lng: Number(weddingData.value.event.reception.venue.coordinates.lng),
      },
    },
  };
});

const guestFirstName = computed(() => {
  return guestInfo.value?.name.split(" ")[0] ?? "Estimado/a";
});
</script>

<template>
  <div v-if="guestInfo" class="min-h-screen bg-background">
    <!-- Navigation -->
    <nav
      class="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm z-50 shadow-sm"
    >
      <div class="max-w-6xl mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <span class="text-xl font-playfair">{{
            weddingData?.couple?.names
          }}</span>
          <div class="hidden md:flex space-x-4">
            <button
              v-for="section in sections"
              :key="section.id"
              @click="scrollToSection(section.id)"
              class="px-3 py-2 text-sm font-medium text-gray-700 hover:text-accent-600 transition-colors flex items-center space-x-2"
              :class="{ 'text-accent-600': activeSection === section.id }"
              v-on="section.on"
            >
              <dress-code-icon
                v-if="section.id === 'dress-code'"
                class="w-10 h-10"
                :hover="overIcon"
              />
              <svg
                v-else
                class="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  :d="section.icon"
                />
              </svg>
              <span>{{ section.name }}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Content sections remain the same -->
    <div class="relative z-10">
      <section id="welcome">
        <Header
          :names="weddingData?.couple?.names ?? ''"
          :guest-name="guestFirstName"
          :date="weddingData?.event?.date ?? ''"
          :welcome-message="weddingData?.couple?.welcomeMessage ?? ''"
          :invitation-image="weddingData?.couple?.invitationImage ?? ''"
        />
      </section>

      <!-- Event Details Section -->
      <section id="details">
        <EventDetails :ceremony="ceremonyFormat" :reception="receptionFormat" />
      </section>

      <!-- Schedule Section -->
      <section id="schedule">
        <Schedule :schedule="scheduleItems" />
      </section>

      <!-- Dress Code Section -->
      <section id="dress-code">
        <DressCode
          :dress-code="{
            ...weddingData?.event?.dressCode,
            styles: weddingData?.event?.dressCode?.styles ?? [],
            notes: weddingData?.event?.dressCode?.notes ?? [],
          }"
        />
      </section>

      <!-- Gift Registry Section -->
      <section id="gifts">
        <GiftRegistry
          :gift-list-url="weddingData?.event?.giftListUrl ?? ''"
          :bank-info="
            weddingData?.event?.bankInfo ?? {
              bankName: '',
              accountHolder: '',
              rut: '',
              accountType: '',
              accountNumber: '',
            }
          "
        />
      </section>

      <!-- Accommodation Section -->
      <section id="accommodation">
        <Accommodation
          :hotels="
            weddingData?.event?.hotels.map((hotel) => ({
              ...hotel,
              coordinates: {
                lat: Number(hotel.coordinates.lat),
                lng: Number(hotel.coordinates.lng),
              },
            })) ?? []
          "
        />
      </section>

      <!-- RSVP Section -->
      <section id="rsvp" class="py-16 bg-white relative">
        <div class="max-w-4xl mx-auto px-4 text-center">
          <h2 class="text-3xl font-playfair mb-12">Confirma tu Asistencia</h2>
          <div
            class="bg-background-50 p-8 rounded-lg shadow-lg max-w-md mx-auto"
          >
            <router-link
              :to="`/confirmar/${route.params.code}`"
              class="block w-full bg-gradient-to-r from-accent-400 to-accent-500 text-white py-3 rounded-full hover:from-accent-500 hover:to-accent-600 transition-colors transform hover:scale-[1.02] duration-200 shadow-md hover:shadow-lg"
            >
              Confirmar Asistencia
            </router-link>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
