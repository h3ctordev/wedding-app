<script setup lang="ts">
import { computed, onMounted, onBeforeMount, ref } from "vue";
import { useRouter } from "vue-router";
import CountdownTimer from "../components/CountdownTimer.vue";
import { useGuestsStore } from "@/stores/guests";
import { validateGuestCode } from "@/utils/guest";
import Button from "@/components/common/Button.vue";
import { useToast } from "@/composables/useToast";
import { useWeddingStore } from "@/stores/wedding";

const router = useRouter();
const guestsStore = useGuestsStore();
const weddingStore = useWeddingStore();

const secretCode = ref("");
const error = ref("");
const isLoading = ref(false);
const weddingData = ref({ ...weddingStore.data });

const { addToast } = useToast();

const queryParam = router.currentRoute.value.query.code;
secretCode.value = queryParam as string;

onBeforeMount(async () => {
  await weddingStore.fetchWeddingData();
  if (weddingStore.data) {
    weddingData.value = weddingStore.data;
  }
});

const validateCode = async () => {
  isLoading.value = true;
  error.value = "";

  try {
    const code = secretCode.value.toUpperCase();

    if (!validateGuestCode(code)) {
      error.value = "El código debe tener 6 caracteres alfanuméricos";
      return;
    }

    const guest = await guestsStore.findGuestByCode(code);
    if (guest) {
      await router.push(`/invitacion/${code}`);
    } else {
      error.value =
        "Código no válido. Por favor, verifica e intenta nuevamente.";
    }
  } catch (e) {
    router.push("/");
    error.value = "Ha ocurrido un error. Por favor, intenta nuevamente.";
    addToast(
      "Verifica si el código corresponden a la invitación",
      "error",
      20000
    );
  } finally {
    isLoading.value = false;
  }
};

const goToSecretCode = () => {
  if (queryParam) {
    secretCode.value = queryParam as string;
    validateCode();
  } else {
    const element = document.getElementById("code-section");
    element?.scrollIntoView({ behavior: "smooth" });
  }
};
const isThereCoreQueryParams = computed(
  () => router.currentRoute?.value?.query?.code
);
</script>

<template>
  <main class="min-h-screen">
    <!-- Hero Section -->
    <section
      class="relative h-screen flex items-center justify-center bg-cover bg-center xl:h-[calc(100vh+100px)]"
      :style="{ backgroundImage: `url(${weddingData.couple.mainImage})` }"
    >
      <div class="absolute inset-0 bg-black/40 z-10">
        <div class="flex justify-center m-12 xl:m-5">
          <img
            src="@/assets/cony&tito_landing.png"
            alt="Logo"
            class="h-36 lg:h-48 w-auto"
          />
        </div>
      </div>
      <div class="relative z-20 text-center text-white px-4">
        <h1 class="text-6xl md:text-8xl font-serif mb-6 font-playfair">
          {{ weddingData.couple.names }}
        </h1>
        <p class="text-xl md:text-2xl mb-12 font-light">
          {{ weddingData.couple.welcomeMessage }}
        </p>

        <!-- Countdown -->
        <div class="mb-12">
          <CountdownTimer :target-date="weddingData.event.date" />
        </div>

        <button
          @click="goToSecretCode"
          class="bg-background/20 backdrop-blur-sm text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-background/30 transition-colors border border-background/50"
        >
          Ir a la Invitación
        </button>
      </div>
    </section>

    <section
      id="gift-section"
      class="py-20 bg-background flex items-center justify-center px-5"
    >
      <div class="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h2 class="text-3xl font-serif text-center mb-6">
          Nuestra Lista de Novios
        </h2>
        <p class="text-gray-600 text-center mb-8">
          Ingresa a nuestra lista de novios y regalos.
        </p>
        <div class="flex justify-center">
          <a
            href="https://milistadenovios.cl/lista/conytito"
            target="_blank"
            rel="noopener noreferrer"
            class="px-6 py-3 text-base bg-gradient-to-r from-accent-400 to-accent-500 text-white hover:from-accent-500 hover:to-accent-600 focus:ring-accent-400 inline-flex items-center justify-center font-medium transition-all duration-200 rounded-full shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-offset-2"
          >
            Ver Lista de Novios 🎁
          </a>
        </div>
      </div>
    </section>
    <section
      id="gift-section"
      class="py-20 bg-background flex items-center justify-center px-5"
    >
      <div class="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h2 class="text-3xl font-serif text-center mb-6">
          ¡Queremos ver la boda desde tu perspectiva!
        </h2>
        <p class="text-gray-600 text-center mb-8">
          Comparte tus mejores momentos con nosotros haciendo clic en el botón y
          subiendo tus fotos. Es como una cámara desechable digital, ¡pero
          mejor!
          <br />
          <strong>Tienes 25 fotos, Ocupalas sabiamente</strong>
        </p>
        <div class="flex justify-center">
          <a
            href="https://pov.camera/qr/499CBDAA-0049-416C-AAEE-EF36BE45D050"
            target="_blank"
            rel="noopener noreferrer"
            class="px-6 py-3 text-base bg-gradient-to-r from-accent-400 to-accent-500 text-white hover:from-accent-500 hover:to-accent-600 focus:ring-accent-400 inline-flex items-center justify-center font-medium transition-all duration-200 rounded-full shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-offset-2"
          >
            Ir a la Cámara 📸
          </a>
        </div>
      </div>
    </section>
    <!-- Secret Code Section -->
    <section
      id="code-section"
      class="py-20 bg-background flex items-center justify-center px-5"
    >
      <div class="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h2 class="text-3xl font-serif text-center mb-6">Ingresa tu código</h2>
        <p class="text-gray-600 text-center mb-8">
          Introduce el código que recibiste o has click "Ir a la Invitación"
          para acceder a los detalles del evento
        </p>

        <form @submit.prevent="validateCode" class="space-y-6">
          <div>
            <input
              v-model="secretCode"
              :disabled="isThereCoreQueryParams || isLoading"
              type="text"
              placeholder="Código de invitación"
              minlength="6"
              maxlength="12"
              class="w-full px-4 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-400 outline-none transition-colors uppercase"
              :class="{ 'border-red-300': error }"
            />
            <p v-if="error" class="mt-2 text-red-600 text-sm">{{ error }}</p>
          </div>

          <Button
            type="submit"
            :disabled="isLoading"
            :loading="isLoading"
            variant="primary"
            fullWidth
          >
            Ir a la Invitación
          </Button>
        </form>
      </div>
    </section>
  </main>
</template>

<style scoped>
.font-playfair {
  font-family: "Playfair Display", serif;
}
</style>
