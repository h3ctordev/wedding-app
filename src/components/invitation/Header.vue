<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import CountdownTimer from "../CountdownTimer.vue";

const props = defineProps<{
  names: string;
  date: string;
  guestName: string;
  welcomeMessage: string;
  invitationImage: string;
}>();

const formattedDate = computed(() => {
  return format(new Date(props.date), "d 'de' MMMM 'de' yyyy", { locale: es });
});

const imageRotated = ref(false);
const imageContainer = ref<HTMLElement | null>(null);

onMounted(() => {
  if (!imageContainer.value) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          imageRotated.value = false;
        } else {
          imageRotated.value = true;
        }
      });
    },
    {
      threshold: 0.7,
      rootMargin: "-20% 0px",
    }
  );

  observer.observe(imageContainer.value);
});
</script>

<template>
  <header
    class="relative min-h-screen bg-gradient-to-b from-background-50 to-background flex items-center justify-center py-24"
  >
    <div class="max-w-4xl mx-auto px-4 text-center">
      <!-- Names -->
      <div class="mb-12">
        <h1
          class="text-6xl md:text-8xl font-script mb-4 text-gray-800 leading-tight"
        >
          {{ names }}
        </h1>
        <div
          class="w-32 h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent mx-auto"
        ></div>
      </div>

      <!-- Main Image -->
      <div ref="imageContainer" class="relative mb-16 max-w-lg mx-auto">
        <div
          class="absolute inset-0 border-[3px] border-gray-200/50 rounded-lg transform rotate-3"
        ></div>
        <img
          :src="invitationImage"
          :alt="names"
          class="rounded-lg transform transition-transform duration-700"
          :class="[
            'rotate-0',
            'hover:-rotate-6 md:hover:-rotate-6',
            { '-rotate-6': imageRotated },
          ]"
        />
      </div>

      <!-- Welcome Message -->
      <div class="relative max-w-2xl mx-auto mb-16">
        <div class="absolute -left-8 -top-8 w-16 h-16 opacity-10">
          <img src="/images/floral-corner-1.svg" alt="" class="w-full h-full" />
        </div>
        <div
          class="absolute -right-8 -bottom-8 w-16 h-16 opacity-10 transform rotate-180"
        >
          <img src="/images/floral-corner-1.svg" alt="" class="w-full h-full" />
        </div>
        <p></p>
        <p
          class="text-xl md:text-2xl text-gray-600 font-serif italic leading-relaxed"
        >
          <span class="text-gray-800 font-serif underline font-bold">
            {{ guestName }}</span
          >
          , {{ welcomeMessage }}
        </p>
      </div>

      <!-- Date -->
      <div class="mb-12">
        <p class="text-3xl md:text-4xl font-script text-gray-700">
          {{ formattedDate }}
        </p>
        <div
          class="w-24 h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent mx-auto mt-4"
        ></div>
      </div>

      <!-- Countdown -->
      <CountdownTimer :target-date="date" />
    </div>
  </header>
</template>
